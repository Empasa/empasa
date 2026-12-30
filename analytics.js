// PostHog, cookieless: nothing is stored in the visitor's browser, so there is no cookie banner.
// Organization "Empasa.io", project 426395 (EU). The project setting "Cookieless tracking" must stay on,
// or every event is discarded. Texts and attributes are masked: clicks are told apart by
// data-ph-capture-attribute-cta. contact-form.js sends "contact_submitted" when a message was sent.
(function () {
  if (location.hostname !== 'empasa.io') return;

  // Open https://empasa.io/?internal=1 once in our own browsers: their visits are not counted.
  try {
    if (/[?&]internal=1/.test(location.search)) localStorage.setItem('empasa_internal', '1');
    if (localStorage.getItem('empasa_internal') === '1') return;
  } catch (e) { /* storage blocked: count the visit */ }

  /* PostHog loader (official snippet, unchanged) */
  !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="init capture register register_once register_for_session unregister unregister_for_session getFeatureFlag getFeatureFlagPayload isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey getNextSurveyStep identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException loadToolbar get_property getSessionProperty createPersonProfile opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing debug".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);

  window.posthog.init('phc_xi6rfyr2NnF822JzrUgtCAumZ2vHjwdcNdsd9ksBETiZ', {
    api_host: 'https://eu.i.posthog.com',
    cookieless_mode: 'always',
    person_profiles: 'never',
    capture_pageview: true,
    capture_pageleave: true,
    mask_all_text: true,
    mask_all_element_attributes: true,
    disable_session_recording: true,
    disable_surveys: true,
    advanced_disable_feature_flags: true
  });
})();
