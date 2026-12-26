(() => {
  const WEBSITE_ID = '4adb76f1-32af-43d9-ac91-0e335a04bf03';
  const SCRIPT_URL = 'https://cloud.umami.is/script.js';
  const ACQ_KEY = 'rowmend_acquisition_v2';
  const OPT_OUT_KEY = 'rowmend_analytics_optout_v1';
  const queue = [];
  const pageContext = {};
  const CONTEXT_VALUES = {
    dataset_origin: ['demo', 'user_file', 'unknown'],
    source_dataset_origin: ['demo', 'user_file', 'unknown'],
    target_dataset_origin: ['demo', 'user_file', 'unknown'],
    project_origin: ['demo', 'user_created', 'imported', 'existing', 'unknown']
  };

  function cleanCampaignValue(value) {
    return String(value || '').trim().replace(/[^a-zA-Z0-9._ -]/g, '_').slice(0, 80);
  }

  function acquisitionContext() {
    try {
      const params = new URLSearchParams(window.location.search);
      const incoming = {
        acq_source: cleanCampaignValue(params.get('utm_source')),
        acq_medium: cleanCampaignValue(params.get('utm_medium')),
        acq_campaign: cleanCampaignValue(params.get('utm_campaign')),
        acq_content: cleanCampaignValue(params.get('utm_content')),
        acq_term: cleanCampaignValue(params.get('utm_term')),
        landing_path: window.location.pathname.slice(0, 120)
      };
      const hasCampaign = incoming.acq_source || incoming.acq_medium ||
        incoming.acq_campaign || incoming.acq_content || incoming.acq_term;
      const saved = JSON.parse(sessionStorage.getItem(ACQ_KEY) || 'null');
      if (saved && typeof saved === 'object') return saved;
      if (hasCampaign) {
        sessionStorage.setItem(ACQ_KEY, JSON.stringify(incoming));
        return incoming;
      }
      return {};
    } catch {
      return {};
    }
  }

  function applyOptOutPreference() {
    try {
      const preference = new URLSearchParams(window.location.search).get('rm_analytics');
      if (preference === 'off') localStorage.setItem(OPT_OUT_KEY, '1');
      if (preference === 'on') localStorage.removeItem(OPT_OUT_KEY);
    } catch {
      // Analytics preference storage is optional; tracking remains disabled if checks fail.
    }
  }

  function isLikelyAutomated() {
    const nav = window.navigator || {};
    const userAgent = String(nav.userAgent || '');
    return nav.webdriver === true ||
      /bot|crawler|spider|slurp|headless|phantom|selenium|playwright|puppeteer|lighthouse|pagespeed|prerender/i.test(userAgent) ||
      document.prerendering === true;
  }

  function isLocalOrPreviewHost() {
    const host = String(window.location.hostname || '').toLowerCase();
    return host === 'localhost' || host === '127.0.0.1' || host === '::1' ||
      host.endsWith('.localhost') || host.startsWith('deploy-preview-') ||
      host.includes('--rowmend.netlify.app');
  }

  function trackingAllowed() {
    try {
      const nav = window.navigator || {};
      const doNotTrack = nav.doNotTrack === '1' || nav.doNotTrack === 'yes' ||
        window.doNotTrack === '1';
      const globalPrivacyControl = nav.globalPrivacyControl === true;
      return localStorage.getItem(OPT_OUT_KEY) !== '1' &&
        !doNotTrack && !globalPrivacyControl &&
        !isLikelyAutomated() && !isLocalOrPreviewHost();
    } catch {
      return false;
    }
  }

  applyOptOutPreference();
  const enabled = trackingAllowed();
  const campaign = enabled ? acquisitionContext() : {};

  function setContext(properties = {}) {
    Object.entries(properties || {}).forEach(([key, value]) => {
      const allowed = CONTEXT_VALUES[key];
      if (allowed && allowed.includes(value)) pageContext[key] = value;
    });
  }

  function eventProperties(eventName, properties) {
    const props = properties && typeof properties === 'object' ? properties : {};
    const isDemo = props.demo === true || props.source === 'demo' ||
      props.dataset_origin === 'demo' || pageContext.dataset_origin === 'demo' ||
      pageContext.source_dataset_origin === 'demo' || pageContext.target_dataset_origin === 'demo' ||
      /(^|_)demo(_|$)/i.test(String(eventName || ''));
    return {
      ...campaign,
      ...pageContext,
      ...props,
      analytics_schema: '2',
      is_demo: isDemo || pageContext.dataset_origin === 'demo'
    };
  }

  function flushQueue() {
    if (!enabled || !window.umami?.track) return;
    while (queue.length) {
      const item = queue.shift();
      window.umami.track(item.eventName, eventProperties(item.eventName, item.properties));
    }
  }

  function loadUmami() {
    if (!enabled || document.querySelector('script[data-rowmend-analytics="umami"]')) return;
    const script = document.createElement('script');
    script.defer = true;
    script.src = SCRIPT_URL;
    script.dataset.websiteId = WEBSITE_ID;
    script.dataset.rowmendAnalytics = 'umami';
    script.addEventListener('load', flushQueue);
    document.head.appendChild(script);
  }

  function track(eventName, properties) {
    if (!enabled || !eventName) return false;
    const payload = properties || {};
    if (window.umami?.track) {
      window.umami.track(eventName, eventProperties(eventName, payload));
      return true;
    }
    if (queue.length < 100) queue.push({ eventName, properties: payload });
    return false;
  }

  window.RowMendAnalytics = {
    track,
    setContext,
    isEnabled: () => enabled
  };

  loadUmami();
})();