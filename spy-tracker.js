(function(){
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('admin') === 'david') {
      localStorage.setItem('tecno_spy_admin_excluded', 'true');
      return;
    }
    if (localStorage.getItem('tecno_spy_admin_excluded') === 'true') return;
    const SB_URL = 'https://qadtcdbahcuxeopmtumr.supabase.co';
    const SB_KEY = 'sb_publishable_8XBtjJOua1lGpj75u32miw_gJm6rdfE';
    const siteId = window.SPY_SITE_ID || 'neurofast-ai-playstore';
    const siteName = window.SPY_SITE_NAME || 'NeuroFast AI — Play Store Subscription App';
    const siteCat = window.SPY_SITE_CATEGORY || 'saas';
    let vid = localStorage.getItem('tecno_spy_vid');
    if (!vid) { vid = 'v_' + Math.random().toString(36).slice(2) + Date.now().toString(36); localStorage.setItem('tecno_spy_vid', vid); }
    fetch(SB_URL + '/rest/v1/web_spy_sites', {
      method: 'POST',
      headers: {'Content-Type':'application/json','apikey':SB_KEY,'Authorization':'Bearer '+SB_KEY,'Prefer':'resolution=merge-duplicates'},
      body: JSON.stringify({site_id: siteId, site_name: siteName, site_url: window.location.origin + window.location.pathname, category: siteCat, description: 'App Play Store Suscripción: Ayuno + Escáner IA Macros + Dopamina TDAH'})
    }).catch(()=>{});
  } catch(e){}
})();