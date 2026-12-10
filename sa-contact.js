/* sa-contact.js — diagnosis request. Posts to window.SA_LEAD_ENDPOINT.
   data-page, data-msg, data-title-en/es, data-sub-en/es, data-textarea="on", data-asset="on" */
(function () {
  var script = document.currentScript;
  var d = script.dataset;
  var page = d.page || (location.pathname.split('/').pop() || 'index.html');
  var msg = d.msg || 'Solicitud de diagnóstico piloto';
  var textarea = d.textarea === 'on';
  var assetOn = d.asset === 'on';
  var uid = 'sa' + Math.floor(Math.random() * 1e6);

  var assets = [
    { v: 'canal', en: 'Canal or irrigation association', es: 'Canal o comunidad de regantes' },
    { v: 'red', en: 'Water network', es: 'Red de agua' },
    { v: 'energia', en: 'Off-grid energy site', es: 'Sitio de energía aislado' },
    { v: 'agro', en: 'Farm (vineyard, fruit, banana)', es: 'Finca (viña, fruta, plátano)' },
    { v: 'otro', en: 'Other asset', es: 'Otro activo' }
  ];

  var t = {
    en: {
      title: d.titleEn || 'Request a pilot diagnosis',
      sub: d.subEn || 'Email and asset type. We reply within one working day. Pilot terms are agreed in the conversation, not on this page.',
      email: 'Email',
      asset: 'Asset',
      assetPh: 'Choose the asset',
      msg: 'What you cannot see',
      msgPh: 'Which asset, and what you cannot see (optional)',
      btn: 'Request the diagnosis',
      sending: 'Sending…',
      privacy: 'I agree to the <a href="privacy.html">privacy policy</a>',
      tyTitle: 'Diagnosis requested.',
      tySub: 'We reply within one working day.',
      errEmail: 'Enter a valid email before sending.',
      errAsset: 'Choose the type of asset.',
      errConsent: 'Accept the privacy policy to send the request.'
    },
    es: {
      title: d.titleEs || 'Pide un diagnóstico piloto',
      sub: d.subEs || 'Correo y tipo de activo. Respondemos en un día laborable. Las condiciones del piloto se acuerdan en la conversación, no en esta página.',
      email: 'Correo',
      asset: 'Activo',
      assetPh: 'Elige el activo',
      msg: 'Qué no estás viendo',
      msgPh: 'Qué activo es y qué no estás viendo (opcional)',
      btn: 'Pedir el diagnóstico',
      sending: 'Enviando…',
      privacy: 'Acepto la <a href="privacy.html">política de privacidad</a>',
      tyTitle: 'Diagnóstico pedido.',
      tySub: 'Respondemos en un día laborable.',
      errEmail: 'Escribe un correo válido antes de enviar.',
      errAsset: 'Elige el tipo de activo.',
      errConsent: 'Acepta la política de privacidad para enviar la solicitud.'
    }
  };

  function pair(key) {
    return '<span data-lang="en">' + t.en[key] + '</span><span data-lang="es">' + t.es[key] + '</span>';
  }

  var assetField = '';
  if (assetOn) {
    var opts = '<option value="">' + t.es.assetPh + '</option>' +
      assets.map(function (a) {
        return '<option value="' + a.v + '">' + a.es + '</option>';
      }).join('');
    assetField =
      '<label class="field" for="' + uid + '-asset">' +
        '<span class="field-name">' + pair('asset') + '</span>' +
        '<select class="asset-select" id="' + uid + '-asset" data-role="asset" required>' + opts + '</select>' +
      '</label>';
  }

  var html = '<section class="sa-contact" id="diagnostico">' +
    '<div class="card">' +
      '<img class="screw screw-tl" src="img/screw.png" alt="" width="18" height="18" />' +
      '<img class="screw screw-tr" src="img/screw.png" alt="" width="18" height="18" />' +
      '<h2 class="magnet-title">' + pair('title') + '</h2>' +
      '<p class="magnet-sub">' + pair('sub') + '</p>' +
      '<div class="email-wrap" data-role="form">' +
        '<label class="field" for="' + uid + '-email">' +
          '<span class="field-name">' + pair('email') + '</span>' +
          '<input class="email-input" id="' + uid + '-email" type="email" data-role="email" autocomplete="email" inputmode="email" required />' +
        '</label>' +
        assetField +
        (textarea
          ? '<label class="field" for="' + uid + '-msg"><span class="field-name">' + pair('msg') + '</span>' +
            '<textarea class="msg-input" id="' + uid + '-msg" data-role="usermsg" data-ph-en="' + t.en.msgPh + '" data-ph-es="' + t.es.msgPh + '"></textarea></label>'
          : '') +
        '<div class="privacy-checkbox">' +
          '<input type="checkbox" id="' + uid + '-consent" data-role="consent" />' +
          '<label for="' + uid + '-consent">' + pair('privacy') + '</label>' +
        '</div>' +
        '<p class="form-error" data-role="error" role="alert" hidden></p>' +
        '<button class="cta-btn" type="button" data-role="submit">' + pair('btn') + '</button>' +
      '</div>' +
      '<div class="thankyou" data-role="thankyou" hidden>' +
        '<p class="thankyou-title">' + pair('tyTitle') + '</p>' +
        '<p class="thankyou-sub">' + pair('tySub') + '</p>' +
      '</div>' +
    '</div>' +
  '</section>';

  script.insertAdjacentHTML('beforebegin', html);

  var root = script.previousElementSibling;
  var form = root.querySelector('[data-role="form"]');
  var emailEl = root.querySelector('[data-role="email"]');
  var assetEl = root.querySelector('[data-role="asset"]');
  var userMsg = root.querySelector('[data-role="usermsg"]');
  var consent = root.querySelector('[data-role="consent"]');
  var btn = root.querySelector('[data-role="submit"]');
  var thankyou = root.querySelector('[data-role="thankyou"]');
  var errorEl = root.querySelector('[data-role="error"]');

  function lang() {
    return (window.SA && SA.getLang && SA.getLang() === 'en') ? 'en' : 'es';
  }

  function showError(text, el) {
    errorEl.hidden = false;
    errorEl.textContent = text;
    root.querySelectorAll('.is-invalid').forEach(function (n) { n.classList.remove('is-invalid'); });
    if (el) {
      el.classList.add('is-invalid');
      el.focus();
    }
  }

  function clearError() {
    errorEl.hidden = true;
    errorEl.textContent = '';
    root.querySelectorAll('.is-invalid').forEach(function (n) { n.classList.remove('is-invalid'); });
  }

  function fillAsset() {
    if (!assetEl) return;
    var l = lang();
    var current = assetEl.value;
    var ph = document.createElement('option');
    assetEl.innerHTML = '';
    ph.value = '';
    ph.textContent = t[l].assetPh;
    assetEl.appendChild(ph);
    assets.forEach(function (a) {
      var o = document.createElement('option');
      o.value = a.v;
      o.textContent = a[l];
      assetEl.appendChild(o);
    });
    assetEl.value = current;
  }

  function applyPh() {
    if (!userMsg) return;
    userMsg.placeholder = userMsg.dataset[lang() === 'en' ? 'phEn' : 'phEs'];
  }

  fillAsset();
  applyPh();
  document.addEventListener('sa-lang', function () {
    fillAsset();
    applyPh();
  });

  function submit() {
    var l = lang();
    clearError();
    if (!consent.checked) { showError(t[l].errConsent, consent); return; }
    var email = emailEl.value.trim();
    if (!email || email.indexOf('@') === -1 || email.indexOf('.') === -1) {
      showError(t[l].errEmail, emailEl);
      return;
    }
    if (assetEl && !assetEl.value) { showError(t[l].errAsset, assetEl); return; }

    if (window.SA && SA.saveLead) SA.saveLead(email);
    btn.disabled = true;
    btn.textContent = t[l].sending;

    var note = userMsg && userMsg.value.trim() ? userMsg.value.trim() : '';
    var assetLabel = '';
    if (assetEl && assetEl.value) {
      var found = assets.filter(function (a) { return a.v === assetEl.value; })[0];
      assetLabel = found ? found.es + ' / ' + found.en : assetEl.value;
    }
    var composed = msg + (assetLabel ? ' | activo: ' + assetLabel : '') + (note ? ' | ' + note : '');

    var body = new FormData();
    body.append('email', email);
    body.append('lang', l);
    body.append('message', composed);
    body.append('page', page);
    if (assetEl && assetEl.value) body.append('asset', assetEl.value);

    var endpoint = window.SA_LEAD_ENDPOINT;
    var sent = endpoint
      ? fetch(endpoint, { method: 'POST', mode: 'no-cors', body: body }).catch(function () {})
      : Promise.resolve();

    sent.then(function () {
      form.hidden = true;
      thankyou.hidden = false;
    });
  }

  btn.addEventListener('click', submit);
  emailEl.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); submit(); }
  });
})();
