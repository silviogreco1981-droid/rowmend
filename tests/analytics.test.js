'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '..', 'analytics.js'), 'utf8');

function createStorage(initial = {}) {
  const values = new Map(Object.entries(initial));
  return {
    getItem: key => values.has(key) ? values.get(key) : null,
    setItem: (key, value) => values.set(key, String(value)),
    removeItem: key => values.delete(key)
  };
}

function boot(options = {}) {
  const events = [];
  const scripts = [];
  const localStorage = createStorage(options.localStorage);
  const sessionStorage = createStorage(options.sessionStorage);
  const document = {
    prerendering: options.prerendering === true,
    querySelector: () => null,
    createElement: () => ({
      dataset: {},
      listeners: {},
      addEventListener(name, callback) { this.listeners[name] = callback; }
    }),
    head: { appendChild: script => scripts.push(script) }
  };
  const window = {
    location: {
      hostname: options.hostname || 'rowmend.netlify.app',
      search: options.search || '',
      pathname: options.pathname || '/'
    },
    navigator: {
      userAgent: options.userAgent || 'Mozilla/5.0 Chrome/120.0',
      ...(options.navigator || {})
    },
    localStorage,
    sessionStorage,
    umami: options.umami === false ? undefined : {
      track: (name, properties) => events.push({ name, properties })
    }
  };
  vm.runInNewContext(source, {
    window,
    document,
    URLSearchParams,
    localStorage,
    sessionStorage
  });
  return { window, events, scripts, localStorage, sessionStorage };
}

{
  const app = boot({
    search: '?utm_source=newsletter&utm_medium=email&utm_campaign=pilot&utm_content=cta_top&utm_term=csv_import'
  });
  app.window.RowMendAnalytics.track('dataset_loaded', { area:'workflow_runner' });
  assert.equal(app.events.length, 1);
  assert.equal(app.events[0].properties.acq_source, 'newsletter');
  assert.equal(app.events[0].properties.acq_content, 'cta_top');
  assert.equal(app.events[0].properties.acq_term, 'csv_import');
  assert.equal(app.events[0].properties.analytics_schema, '2');
}

{
  const app = boot();
  app.window.RowMendAnalytics.setContext({ dataset_origin:'demo' });
  app.window.RowMendAnalytics.track('workflow_run_completed');
  assert.equal(app.events[0].properties.dataset_origin, 'demo');
  assert.equal(app.events[0].properties.is_demo, true);

  app.window.RowMendAnalytics.setContext({ dataset_origin:'user_file' });
  app.window.RowMendAnalytics.track('workflow_run_completed');
  assert.equal(app.events[1].properties.dataset_origin, 'user_file');
  assert.equal(app.events[1].properties.is_demo, false);
}

{
  const app = boot({ search:'?rm_analytics=off' });
  app.window.RowMendAnalytics.track('page_test');
  assert.equal(app.window.RowMendAnalytics.isEnabled(), false);
  assert.equal(app.events.length, 0);
  assert.equal(app.scripts.length, 0);
  assert.equal(app.localStorage.getItem('rowmend_analytics_optout_v1'), '1');
}

{
  const app = boot({ localStorage:{ rowmend_analytics_optout_v1:'1' }, search:'?rm_analytics=on' });
  assert.equal(app.window.RowMendAnalytics.isEnabled(), true);
  assert.equal(app.localStorage.getItem('rowmend_analytics_optout_v1'), null);
}

for (const options of [
  { hostname:'localhost' },
  { hostname:'deploy-preview-123--rowmend.netlify.app' },
  { hostname:'feature-branch--rowmend.netlify.app' },
  { navigator:{ webdriver:true } },
  { userAgent:'Googlebot/2.1' },
  { navigator:{ doNotTrack:'1' } },
  { navigator:{ globalPrivacyControl:true } },
  { prerendering:true }
]) {
  const app = boot(options);
  assert.equal(app.window.RowMendAnalytics.isEnabled(), false, JSON.stringify(options));
  assert.equal(app.scripts.length, 0, JSON.stringify(options));
}

console.log('RowMend analytics tests passed.');
