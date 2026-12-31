(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.RowMendSmartMapping = api;
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  const GROUPS = [
    ['id','identifier','record id','customer id','client id','customer code','client code','customer number','client number','vendor id','supplier id','supplier code','supplier_code','codice cliente','codice fornitore','codice vendor','codice'],
    ['company name','company','business name','legal name','company legal name','ragione sociale','denominazione','nome azienda','societa','società'],
    ['vat number','vat','vat id','tax id','tax number','taxpayer id','partita iva','p iva','codice fiscale iva'],
    ['email','e mail','email address','contact email','email contact','e mail address','posta elettronica','indirizzo email','email contatto'],
    ['phone','telephone','phone number','mobile','telephone number','telefono','cellulare','numero telefono'],
    ['start date','effective date','valid from','date start','data inizio','data decorrenza','inizio validita'],
    ['end date','expiry date','valid to','date end','data fine','data scadenza','fine validita'],
    ['first name','given name','nome','nome proprio'],
    ['last name','surname','family name','cognome'],
    ['address','street address','billing address','indirizzo','indirizzo sede'],
    ['postal code','zip code','postcode','cap'],
    ['city','town','locality','citta','comune'],
    ['country','country code','nazione','paese'],
    ['iban','bank account','account iban','coordinate bancarie'],
    ['currency','currency code','valuta'],
    ['status','state','record status','stato'],
    ['description','details','note','descrizione']
  ];

  function normalize(value) {
    return String(value == null ? '' : value)
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .toLowerCase().replace(/&/g, ' and ')
      .replace(/[^a-z0-9]+/g, ' ').trim().replace(/\s+/g, ' ');
  }

  function compact(value) { return normalize(value).replace(/\s/g, ''); }

  const aliasIndex = new Map();
  GROUPS.forEach((group, index) => group.forEach(alias => aliasIndex.set(normalize(alias), index)));

  function tokens(value) {
    return normalize(value).split(' ').filter(token => token.length > 1);
  }

  function similarity(left, right) {
    const a = new Set(tokens(left));
    const b = new Set(tokens(right));
    if (!a.size || !b.size) return 0;
    let intersection = 0;
    a.forEach(token => { if (b.has(token)) intersection++; });
    const jaccard = intersection / (a.size + b.size - intersection);
    const containment = intersection / Math.min(a.size, b.size);
    const compactA = compact(left);
    const compactB = compact(right);
    const prefix = compactA && compactB && (compactA.includes(compactB) || compactB.includes(compactA)) ? 0.12 : 0;
    return Math.min(0.9, Math.max(jaccard, containment * 0.78) + prefix);
  }

  function score(source, target) {
    if (!normalize(source) || !normalize(target)) return { value: 0, reason: 'Empty column header cannot be mapped safely' };
    if (String(source) === String(target)) return { value: 1, reason: 'Exact column name' };
    const a = compact(source);
    const b = compact(target);
    if (a && a === b) return { value: 0.98, reason: 'Same name after case, spacing and punctuation normalization' };
    const sourceGroup = aliasIndex.get(normalize(source));
    const targetGroup = aliasIndex.get(normalize(target));
    if (sourceGroup !== undefined && sourceGroup === targetGroup) {
      return { value: 0.94, reason: 'Known Italian/English field synonym' };
    }
    const similarityScore = similarity(source, target);
    if (similarityScore >= 0.68) return {
      value: Math.min(0.86, 0.62 + similarityScore * 0.24),
      reason: 'Similar column wording; manual confirmation recommended'
    };
    return { value: similarityScore * 0.5, reason: 'No reliable semantic match' };
  }

  function suggestMappings(sourceColumns, targetColumns) {
    const candidates = sourceColumns.map(sourceColumn => ({
      sourceColumn,
      candidates: targetColumns.map(targetColumn => {
        const match = score(sourceColumn, targetColumn);
        return { targetColumn, confidence: Math.round(match.value * 100), reason: match.reason };
      }).sort((a, b) => b.confidence - a.confidence)
    }));

    const proposals = candidates.map(item => {
      const first = item.candidates[0];
      const second = item.candidates[1];
      if (!first || first.confidence < 78) return {
        sourceColumn: item.sourceColumn, targetColumn: '', compare: false,
        confidence: first ? first.confidence : 0, reason: 'No sufficiently reliable match',
        status: 'unmapped', candidates: item.candidates.slice(0, 3)
      };
      if (second && first.confidence - second.confidence < 12) return {
        sourceColumn: item.sourceColumn, targetColumn: '', compare: false,
        confidence: first.confidence, reason: 'Ambiguous: multiple target columns are similarly plausible',
        status: 'ambiguous', candidates: item.candidates.slice(0, 3)
      };
      const exact = first.confidence >= 98;
      return {
        sourceColumn: item.sourceColumn, targetColumn: first.targetColumn,
        compare: exact, confidence: first.confidence, reason: first.reason,
        status: exact ? 'exact' : first.confidence >= 90 ? 'suggested' : 'review',
        candidates: item.candidates.slice(0, 3)
      };
    });

    const assigned = new Map();
    proposals.filter(item => item.targetColumn).forEach(item => {
      if (!assigned.has(item.targetColumn)) assigned.set(item.targetColumn, []);
      assigned.get(item.targetColumn).push(item);
    });
    assigned.forEach(items => {
      if (items.length < 2) return;
      items.sort((a, b) => b.confidence - a.confidence);
      items.slice(1).forEach(item => {
        item.targetColumn = '';
        item.compare = false;
        item.status = 'ambiguous';
        item.reason = 'Target already assigned to a higher-confidence source column';
      });
    });
    return proposals;
  }

  function autoMapColumns(sourceColumns, targetColumns) {
    return suggestMappings(sourceColumns, targetColumns);
  }

  function getUnmappedTargets(targetColumns, mappings) {
    const assigned = new Set((mappings || []).map(item => item.targetColumn).filter(Boolean));
    return targetColumns.filter(column => !assigned.has(column));
  }

  return { normalize, score, suggestMappings, autoMapColumns, getUnmappedTargets };
});
