/* Fills in legal business details from config.js on every page. No need to edit. */
(function () {
  var c = window.WT_CONFIG || {}, L = c.legal || {};
  var v = function (x) { return (x || '').trim(); };
  var brand = "What's Tappenin'?";
  var type = v(L.businessType), owner = v(L.ownerName), co = v(L.companyName), num = v(L.companyNumber),
      addr = v(L.address), vat = v(L.vatNumber), ico = v(L.icoNumber), email = v(c.contactEmail), phone = v(c.phone);
  var validEmail = /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/.test(email);

  var who = '', complete = false;
  if (type === 'limited_company' && co && num && addr) {
    who = brand + ' is a trading name of ' + co + ', a company registered in Northern Ireland (company number ' + num + '). Registered office: ' + addr + '.';
    complete = true;
  } else if ((type === 'sole_trader' || type === 'partnership') && owner && addr) {
    who = brand + ' is the trading name of ' + owner + (type === 'sole_trader' ? ', a sole trader' : ', a partnership') + ' based in Northern Ireland. Business address: ' + addr + '.';
    complete = true;
  }
  var extras = [];
  if (validEmail) extras.push('Email: ' + email);
  if (phone) extras.push('Tel: ' + phone);
  if (vat) extras.push('VAT number: ' + vat);
  if (ico) extras.push('ICO registration: ' + ico);

  // Sole trader shown by trading name only, if no owner name is set.
  if (!complete && (type === 'sole_trader' || type === 'partnership') && !owner && addr) {
    who = brand + ', ' + addr + '.';
    complete = true;
  }
  var controller = complete
    ? (type === 'limited_company' ? co + ' (trading as ' + brand + '), ' + addr : (owner ? owner + ' (trading as ' + brand + '), ' : brand + ', ') + addr)
    : '';

  var fills = {
    controller: controller,
    email: validEmail ? email : '',
    address: addr,
    ico: ico,
    formProvider: v(L.formProvider),
    marketingProvider: v(L.marketingProvider),
    policyDate: v(L.policyDate)
  };

  document.querySelectorAll('[data-legal="identity"]').forEach(function (el) {
    if (complete) {
      var esc = function (t) { return String(t).replace(/[&<>"']/g, function (ch) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]; }); };
      var parts = extras.map(function (x) {
        return x.indexOf('Email: ') === 0 ? 'Email: <a href="mailto:' + esc(email) + '">' + esc(email) + '</a>' : esc(x);
      });
      el.innerHTML = esc(who) + (parts.length ? ' ' + parts.join(' · ') : '');
      el.classList.remove('legal-missing');
    } else {
      el.textContent = 'Legal business details (name, address and registration) must be added in config.js before launch.';
      el.classList.add('legal-missing');
    }
  });
  document.querySelectorAll('[data-fill]').forEach(function (el) {
    var val = fills[el.getAttribute('data-fill')];
    if (val) { el.textContent = val; el.classList.remove('legal-missing'); }
    else el.classList.add('legal-missing');
  });
  document.querySelectorAll('[data-if]').forEach(function (el) {
    if (!fills[el.getAttribute('data-if')]) el.hidden = true;
  });
  document.querySelectorAll('[data-setup-note]').forEach(function (el) {
    el.hidden = complete && validEmail && !!fills.policyDate;
  });
})();
