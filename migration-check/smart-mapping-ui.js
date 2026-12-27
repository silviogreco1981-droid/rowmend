(() => {
  'use strict';
  const core = window.RowMendMigration;
  const smart = window.RowMendSmartMapping;
  if (!core || !smart) return;

  core.autoMapColumns = smart.autoMapColumns;
  let latestMappings = [];
  const originalAutoMap = core.autoMapColumns;
  core.autoMapColumns = function (sourceColumns, targetColumns) {
    latestMappings = originalAutoMap(sourceColumns, targetColumns);
    return latestMappings.map(item => ({
      sourceColumn: item.sourceColumn,
      targetColumn: item.targetColumn,
      compare: item.compare,
      role: 'value',
      confidence: item.confidence,
      reason: item.reason,
      status: item.status,
      candidates: item.candidates
    }));
  };

  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, ch =>
      ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[ch]));
  }

  function decorate() {
    const wrap = document.getElementById('mappingWrap');
    if (!wrap || !wrap.querySelector('[data-map-index]')) return;
    wrap.querySelectorAll('[data-map-index]').forEach(row => {
      const index = Number(row.dataset.mapIndex);
      const item = latestMappings[index];
      if (!item) return;
      const selectedTarget = row.querySelector('[data-role="target"]')?.value || '';
      if (selectedTarget !== item.targetColumn) {
        item.targetColumn = selectedTarget;
        item.status = selectedTarget ? 'manual' : 'unmapped';
        item.reason = selectedTarget ? 'Selected in the current project mapping' : 'No target selected';
      }
      let note = row.querySelector('.smart-map-note');
      if (!note) {
        note = document.createElement('small');
        note.className = 'smart-map-note';
        row.appendChild(note);
      }
      note.className = 'smart-map-note ' + item.status;
      note.textContent = item.targetColumn
        ? (item.status === 'manual' ? 'Manual selection' : item.confidence + '% · ' + item.reason)
        : item.status === 'ambiguous'
          ? 'Review · ' + item.reason
          : 'Unmapped · ' + item.reason;
    });
    const existing = wrap.querySelector('.smart-map-summary');
    if (existing) existing.remove();
    const targetColumns = window.__rowMendLastTargetColumns || [];
    const unmapped = smart.getUnmappedTargets(targetColumns, latestMappings);
    const summary = document.createElement('div');
    summary.className = 'smart-map-summary';
    const ambiguous = latestMappings.filter(item => item.status === 'ambiguous').length;
    const review = latestMappings.filter(item => item.status === 'review').length;
    summary.innerHTML = '<strong>Mapping suggestions</strong><span>' +
      latestMappings.filter(item => item.targetColumn).length + ' of ' + latestMappings.length +
      ' source columns mapped · ' + ambiguous + ' ambiguous · ' + review + ' to review</span>' +
      (unmapped.length ? '<small>Target fields without a source: ' + unmapped.map(escapeHtml).join(', ') + '</small>' :
        '<small>All target fields have a source mapping.</small>');
    wrap.appendChild(summary);
  }

  const observer = new MutationObserver(() => {\n    observer.disconnect();\n    decorate();\n    const wrap = document.getElementById('mappingWrap');\n    if (wrap) observer.observe(wrap, { childList: true, subtree: true });\n  });
  const start = () => {
    const wrap = document.getElementById('mappingWrap');
    if (!wrap) return;
    observer.observe(wrap, { childList: true, subtree: true });
    wrap.addEventListener('change', event => {
      const row = event.target.closest('[data-map-index]');
      if (!row || !event.target.matches('[data-role="target"]')) return;
      const item = latestMappings[Number(row.dataset.mapIndex)];
      if (!item) return;
      item.targetColumn = event.target.value;
      item.status = event.target.value ? 'manual' : 'unmapped';
      item.reason = event.target.value ? 'Manually selected by user' : 'No target selected';
      decorate();
    });
    const original = core.autoMapColumns;
    core.autoMapColumns = function (sourceColumns, targetColumns) {
      window.__rowMendLastTargetColumns = targetColumns.slice();
      return original(sourceColumns, targetColumns);
    };
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
