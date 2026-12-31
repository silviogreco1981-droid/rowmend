const assert = require('assert');
const smart = require('../smart-mapping-core.js');

function mapped(source, target) {
  return smart.suggestMappings([source], [target])[0];
}

assert.strictEqual(mapped('Customer ID', 'customer_id').status, 'exact');
assert.strictEqual(mapped('Customer Code', 'client_id').targetColumn, 'client_id');
assert.strictEqual(mapped('Customer Code', 'client_id').compare, false);
assert.strictEqual(mapped('VAT Number', 'Partita IVA').targetColumn, 'Partita IVA');
assert.strictEqual(mapped('VAT Number', 'Partita IVA').compare, false);
assert.strictEqual(mapped('Company Name', 'Ragione Sociale').status, 'suggested');
assert.strictEqual(mapped('E-mail', 'email').targetColumn, 'email');
assert.strictEqual(mapped('Start Date', 'Data Inizio').targetColumn, 'Data Inizio');
assert.strictEqual(mapped('Start Date', 'Data Inizio').compare, false);
assert.strictEqual(mapped('', '').status, 'unmapped');

const scenario = smart.suggestMappings(
  ['supplier_code','ragione_sociale','partita_iva','email_contatto','data_inizio','mystery'],
  ['vendor_id','Company Name','VAT Number','contact_email','start_date','notes']
);
assert.strictEqual(scenario[0].targetColumn, 'vendor_id');
assert.strictEqual(scenario[1].targetColumn, 'Company Name');
assert.strictEqual(scenario[2].targetColumn, 'VAT Number');
assert.strictEqual(scenario[3].targetColumn, 'contact_email');
assert.strictEqual(scenario[4].targetColumn, 'start_date');
assert.strictEqual(scenario[5].targetColumn, '');
assert.strictEqual(scenario[5].status, 'unmapped');

const ambiguous = smart.suggestMappings(['name'], ['first_name','last_name']);
assert.strictEqual(ambiguous[0].targetColumn, '');
assert.strictEqual(ambiguous[0].status, 'ambiguous');

const collisions = smart.suggestMappings(['email','e mail'], ['email']);
assert.strictEqual(collisions.filter(item => item.targetColumn === 'email').length, 1);

assert.deepStrictEqual(
  smart.getUnmappedTargets(['id','email','status'], [{targetColumn:'id'}]),
  ['email','status']
);

const migration = require('../migration-core.js');
const integrationMappings = smart.autoMapColumns(['ID','Company Name'], ['id','Ragione Sociale']);
const sourceRows = [{ ID:'V-100', 'Company Name':'Acme Srl' }];
const targetRows = [{ id:'V-100', 'Ragione Sociale':'Different Srl' }];
const safeComparison = migration.compareDatasets({
  sourceRows, targetRows,
  keyMappings: [integrationMappings[0]],
  columnMappings: integrationMappings
});
assert.strictEqual(safeComparison.summary.changed, 0,
  'Unconfirmed synonym suggestions must not be compared automatically');
integrationMappings[1].compare = true;
const confirmedComparison = migration.compareDatasets({
  sourceRows, targetRows,
  keyMappings: [integrationMappings[0]],
  columnMappings: integrationMappings
});
assert.strictEqual(confirmedComparison.summary.changed, 1,
  'A manually confirmed synonym mapping must be compared');

console.log('Smart mapping tests passed');
