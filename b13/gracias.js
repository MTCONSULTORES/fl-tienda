/* FL Indumentaria · recuadro en la página de COMPRA TERMINADA de Tiendanube · bermuda de regalo (compras del 10 al 16-dic-2026 y VUELTA del 19 al 23-dic) y CAJA SORPRESA (17 al 19-dic).
   2.1.0 (19-dic): la bermuda de la segunda vuelta (pedidos desde la #12982) tiene hasta el dom 27-dic 23:59; la de la primera, como antes, hasta el dom 20.
   Va en Configuración › Códigos externos › Códigos de conversión › «Página de finalización» y «Página de seguimiento».
   · Pedido con el renglón «Bermuda de regalo»: el recuadro de siempre, hasta el dom 20-dic 23:59 (1.ª vuelta) o el dom 27-dic 23:59 (2.ª vuelta, desde la #12982). Prueba: ?flber
   · Si no, del jue 17-dic 00:00 al dom 27-dic 23:59: le pregunta al servidor de la caja (fl-caja.vercel.app) si esta compra tiene caja y muestra
     el botón con el link que ya reconoce la compra. Si la página está apagada, no aparece. Prueba: ?flcaja (y ?flcaja=espera) */
(function () {
  var w = window, d = document; if (w.__flGracias) return; w.__flGracias = '2.1.0';
  var FIN = Date.parse('2026-12-21T00:00:00-03:00'), FIN2 = Date.parse('2026-12-28T00:00:00-03:00'), DESDE2 = 12982, PRUEBA = /[?&]flber\b/.test(location.search);
  var CAJA_DE = Date.parse('2026-12-17T00:00:00-03:00'), CAJA_A = Date.parse('2026-12-28T00:00:00-03:00'), SITIO = 'https://fl-caja.vercel.app', PC = /[?&]flcaja(=espera)?(&|$)/.exec(location.search);
  var LL = /\/success\/(\d{1,15})\/([0-9a-f]{40})(?![0-9a-z])/i.exec(location.pathname), EST = PC ? (PC[1] ? 'sin_pagar' : 'ok') : '', PEDI = 0, OTRA = 0;
  if (!/\/checkout\//.test(location.pathname)) return;
  var deBermuda = function () { return Date.now() < FIN2 || PRUEBA; }, deCaja = function () { return !PRUEBA && (PC || (Date.now() >= CAJA_DE && Date.now() < CAJA_A)); };
  if (!deBermuda() && !deCaja()) return;
  var BO = '#6E120C', CR = '#F2EDE4', RJ = '#E3311D';
  function url(s) { return 'url("data:image/svg+xml,' + encodeURIComponent(s.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ')) + '")'; }
  var GUIR = (function () {
    var col = ['#FF4A2E', '#FFC24A', '#46C27A', '#FFF1C9'], xs = [36, 84, 156, 204], f = '';
    for (var i = 0; i < 4; i++) { var x = xs[i], y = 13;
      f += '<circle cx="' + x + '" cy="' + (y + 12) + '" r="11" fill="' + col[i] + '" fill-opacity=".3"/><rect x="' + (x - 2.5) + '" y="' + (y - 1) + '" width="5" height="6" rx="1" fill="#2B2A26"/>' +
        '<path d="M' + x + ' ' + (y + 4) + 'C' + (x + 6) + ' ' + (y + 6) + ' ' + (x + 6) + ' ' + (y + 15) + ' ' + x + ' ' + (y + 20) + 'C' + (x - 6) + ' ' + (y + 15) + ' ' + (x - 6) + ' ' + (y + 6) + ' ' + x + ' ' + (y + 4) + 'Z" fill="' + col[i] + '"/>'; }
    return url('<svg width="240" height="44" viewBox="0 0 240 44"><path d="M0 3Q60 27 120 3Q180 27 240 3" stroke="#1A0503" stroke-width="2" fill="none"/>' + f + '</svg>');
  })();
  var CAJA = '<svg viewBox="0 0 200 190" width="100%" aria-hidden="true"><ellipse cx="100" cy="180" rx="78" ry="8" fill="#000" opacity=".28"/>' +
    '<rect x="30" y="80" width="140" height="98" fill="' + CR + '"/><rect x="30" y="80" width="140" height="10" fill="#C9A47E" opacity=".45"/><rect x="87" y="80" width="26" height="98" fill="' + RJ + '"/>' +
    '<g class="flgt"><rect x="20" y="52" width="160" height="32" rx="3" fill="#FFFDF4"/><rect x="87" y="52" width="26" height="32" fill="#FF4A2E"/>' +
    '<path d="M100 52C78 8 34 14 42 38C47 54 80 54 100 52ZM100 52C122 8 166 14 158 38C153 54 120 54 100 52Z" fill="none" stroke="' + RJ + '" stroke-width="11" stroke-linejoin="round"/><circle cx="100" cy="50" r="10" fill="#FF4A2E"/></g></svg>';
  var CSS = '#flgr{box-sizing:border-box;position:relative;width:100%;margin:14px 0 22px;padding:52px 22px 26px;border-radius:6px;color:' + CR + ';font-family:"Helvetica Neue",Helvetica,Arial,sans-serif;text-align:center;overflow:hidden;' +
    'background:' + GUIR + ' 50% 0/196px 36px repeat-x,radial-gradient(rgba(242,237,228,.28) 1.4px,transparent 1.8px) 0 0/18px 18px,radial-gradient(120% 120% at 50% 0,#8E1D14 0,' + BO + ' 55%,#520A06 100%)}' +
    '#flgr *{box-sizing:border-box}#flgr .c{width:118px;margin:0 auto 6px}#flgr .flgt{transform-origin:100px 84px;animation:flgt 4s ease-in-out infinite}' +
    '@keyframes flgt{0%,62%,100%{transform:none}68%{transform:translateY(-9px) rotate(-5deg)}76%{transform:translateY(-9px) rotate(4deg)}84%{transform:none}}' +
    '#flgr h2{margin:0;font:400 38px/1.06 Anton,Impact,"Arial Narrow",sans-serif;letter-spacing:.01em;text-transform:uppercase;color:' + CR + '}' +
    '#flgr p{margin:10px auto 0;max-width:430px;font-size:17px;line-height:1.42;font-weight:600;color:' + CR + '}' +
    '#flgr ol{margin:8px auto 0;padding:0 0 0 22px;max-width:430px;text-align:left;font-size:16px;line-height:1.4;font-weight:500;color:' + CR + '}#flgr li{margin:4px 0;padding-left:3px}' +
    '#flgr a{display:block;max-width:360px;margin:18px auto 0;padding:17px 18px;border-radius:5px;background:' + RJ + ';color:#fff;font-size:18px;line-height:1.2;font-weight:800;text-decoration:none;box-shadow:0 10px 24px rgba(0,0,0,.35)}' +
    '#flgr a:hover,#flgr a:focus-visible{background:#FF4A2E}#flgr a:focus-visible{outline:3px solid #FFF1C9;outline-offset:3px}#flgr small{display:block;margin:14px auto 0;max-width:430px;font-size:14px;line-height:1.4;color:' + CR + ';opacity:.92}' +
    '@media(max-width:767px){#flgr.esp{padding:46px 18px 20px}#flgr.esp .c{display:none}#flgr.esp ol{font-size:15px;margin-top:6px}#flgr.esp h2{font-size:33px}#flgr.esp p{margin-top:7px;font-size:15px}#flgr.esp a{margin-top:13px;padding:15px}#flgr.esp small{display:none}}' +
    '@media(min-width:768px){#flgr{display:grid;grid-template-columns:190px 1fr;column-gap:34px;align-items:center;text-align:left;padding:58px 44px 34px}#flgr .c{width:100%;margin:0}#flgr h2{font-size:50px}#flgr p,#flgr small,#flgr ol{margin-left:0;max-width:600px}#flgr a{display:inline-block;max-width:none;padding:17px 38px}}' +
    '@media(prefers-reduced-motion:reduce){#flgr .flgt{animation:none}}';
  var WA = 'https://wa.me/5491131205269?text=';
  function espera(b, o) {   // sin pago no hay nada para elegir: en vez del botón de elegir, los pasos y el del comprobante
    b.className = o.esp ? 'esp' : 'pend';
    b.querySelector('p').textContent = 'Para elegirla, tu compra tiene que estar paga:';
    var l = d.createElement('ol'), a = b.querySelector('a'), sm = b.querySelector('small');
    ['Hacé la transferencia' + (o.esp ? ' (los datos están más abajo).' : '.'), 'Mandanos el comprobante por WhatsApp.', 'Aprobamos tu orden y te pasamos por WhatsApp el link para elegir el modelo y el talle.'].forEach(function (x) {
      var li = d.createElement('li'); li.textContent = x; l.appendChild(li); });
    a.parentNode.insertBefore(l, a); a.textContent = 'Enviar el comprobante';
    a.href = WA + encodeURIComponent('Hola! Te mando el comprobante de la transferencia de mi orden #' + o.n + '.');
    if (sm && o.esp) sm.parentNode.removeChild(sm);   // transferencia: el recuadro queda bajo, no tapa los datos
    else if (sm) sm.textContent = 'Si pagás en efectivo al recibir, te pasamos el link por WhatsApp cuando confirmemos tu pedido.';
  }
  function datos() {
    var t = d.body ? d.body.textContent : '', m = /Orden:?\s*(?:N[°º]\s*)?#\s*(\d{3,9})/i.exec(t) || /#\s*(\d{3,9})/.exec(d.title || '');
    var filas = [].map.call(d.querySelectorAll('[id^="cart-details"],.table-product-name,[class*="product-name"]'), function (e) { return e.textContent; }).join(' ');
    return { n: m && m[1], si: /bermuda de regalo/i.test(filas), no: /pedido cancelado/i.test(t), pend: /en espera de pago/i.test(t), esp: /en espera de pago/i.test(t) && /cvu|cbu|alias|transferencia/i.test(t) && !/contraentrega/i.test(t) };
  }
  function donde() {   // arriba de todo: antes del mensaje de agradecimiento, debajo de «Orden: #…»
    var x, r = d.createTreeWalker(d.body, NodeFilter.SHOW_TEXT);
    while ((x = r.nextNode())) if (/Orden:?\s*#?\s*\d*/i.test(x.nodeValue) && /^\s*Orden/i.test(x.nodeValue)) {
      var e = x.parentElement; if (!e.getClientRects().length) continue;
      var tope = e; while (tope.parentElement && tope.parentElement !== d.body && tope.parentElement.textContent.replace(/\s+/g, '').length <= 22) tope = tope.parentElement;
      return tope;
    }
    return null;
  }
  /* ---------- CAJA SORPRESA ---------- */
  function preguntar() {   // sin cookies y sin ningún dato del cliente: sólo el id y la clave que ya están en la dirección
    if (!LL || PC || !w.fetch || PEDI > 11 || Date.now() < OTRA) return; PEDI++; OTRA = Date.now() + 10000;
    fetch(SITIO + '/api/caja/compra', { method: 'POST', credentials: 'omit', referrerPolicy: 'no-referrer', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ pedidoId: +LL[1], clave: LL[2].toLowerCase() }) })
      .then(function (r) { return r.json(); }).then(function (r) { EST = r.estado || ''; if (EST !== 'sin_pagar' && EST !== 'temporal') OTRA = Infinity; try { poner(); } catch (e) { w.__flGraciasErr = String(e); } }, function () { if (PEDI > 1) EST = 'neutro'; });   // sin conexión dos veces: texto que no promete de más
  }
  function linkCaja() { return SITIO + '/?' + (LL ? 'p=' + encodeURIComponent('/success/' + LL[1] + '/' + LL[2]) : 'orden=' + datos().n); }
  function pintarCaja(b, o) {   // ok = lista para abrir · abierta = ya la abrió · sin_pagar = los pasos
    var sp = EST === 'sin_pagar', ab = EST === 'abierta', ne = EST === 'neutro';
    b.setAttribute('data-e', EST); b.className = sp ? (o.esp ? 'esp' : 'pend') : '';
    b.innerHTML = '<div class="c">' + CAJA + '</div><div><h2>' + (ab ? 'Ya abriste tu caja sorpresa' : ne ? 'Caja sorpresa' : 'Tenés una caja sorpresa') + '</h2><p>' +
      (sp ? 'Para abrirla, tu compra tiene que estar paga:' : ab ? 'Podés volver a ver tu regalo o corregir tus talles cuando quieras.' : ne ? 'Si tu compra es de $50.000 o más y ya está paga, abrila y descubrí qué regalo te llevás.' : 'Abrila y descubrí qué regalo te llevás. Ya reconocimos tu compra: no tenés que escribir ningún dato.') + '</p>' +
      (sp ? '<ol><li>Hacé la transferencia' + (o.esp ? ' (los datos están más abajo).' : '.') + '</li><li>Mandanos el comprobante por WhatsApp.</li><li>Aprobamos tu orden y te mandamos por WhatsApp el link para abrirla.</li></ol>' : '') +
      '<a target="_blank" rel="noopener">' + (sp ? 'Enviar el comprobante' : ab ? 'Ver mi regalo' : 'Abrir mi caja sorpresa') + '</a>' +
      (sp && o.esp ? '' : '<small>' + (sp ? 'Si pagás en efectivo al recibir, te mandamos el link por WhatsApp cuando confirmemos tu pedido.' : 'Una caja por cliente. Abrila antes de que salga tu pedido, porque el regalo viaja adentro.') + '</small>') + '</div>';
    b.querySelector('a').href = sp ? WA + encodeURIComponent('Hola! Te mando el comprobante de la transferencia de mi orden #' + o.n + '.') : linkCaja();
  }
  function ponerCaja(o, ya) {
    if (!deCaja() || o.no || !o.n) return;
    if (!/^(ok|abierta|sin_pagar|neutro)$/.test(EST)) { preguntar(); return; }
    if (ya) { if (ya.getAttribute('data-e') !== EST || (ya.className === 'pend' && o.esp)) pintarCaja(ya, o); }
    else { var a = donde(); if (!a) return; estilo(); var b = d.createElement('section'); b.id = 'flgr'; b.setAttribute('aria-label', 'Tu caja sorpresa'); pintarCaja(b, o); a.parentNode.insertBefore(b, a.nextSibling); }
    if (EST === 'sin_pagar') preguntar();   // si el pago se acredita con la página abierta, cambia solo
  }
  function estilo() {
    if (d.getElementById('flgr-css')) return;
    var s = d.createElement('style'); s.id = 'flgr-css'; s.textContent = CSS; d.head.appendChild(s);
    var l = d.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Anton&display=swap'; d.head.appendChild(l);
  }
  function poner() {
    var o = datos(), ya = d.getElementById('flgr');
    if (!PRUEBA && (PC || !o.si || (ya && ya.hasAttribute('data-e')))) return ponerCaja(o, ya);
    if (!deBermuda()) return;
    if (ya) { if (o.pend && !ya.className) espera(ya, o); return true; }   // el aviso de pago puede cargar después
    if (!o.n || !(PRUEBA || (o.si && !o.no))) return false;
    var r2 = PRUEBA || +o.n >= DESDE2; if (Date.now() >= (r2 ? FIN2 : FIN) && !PRUEBA) return false;   // 1.ª vuelta: hasta el dom 20; 2.ª: hasta el dom 27
    var a = donde(); if (!a) return false;
    estilo();
    var b = d.createElement('section'); b.id = 'flgr'; b.setAttribute('aria-label', 'Tu bermuda de regalo');
    b.innerHTML = '<div class="c">' + CAJA + '</div><div><h2>Te ganaste una bermuda de regalo</h2><p>Elegí ahora el modelo y el talle. Tu pedido sale apenas la elijas.</p>' +
      '<a href="https://fl-regalo.vercel.app/?orden=' + o.n + '" target="_blank" rel="noopener">Elegir mi bermuda</a><small>Tu número de orden es ' + o.n + '. Tenés tiempo hasta el ' + (r2 ? 'domingo 27' : 'domingo 20') + ' de diciembre.</small></div>';
    if (o.pend) espera(b, o);
    a.parentNode.insertBefore(b, a.nextSibling); return true;
  }
  var veces = 0, t = setInterval(function () { try { poner(); } catch (e) { w.__flGraciasErr = String(e); } if (++veces > (deCaja() ? 280 : 90)) clearInterval(t); }, 500);   // 45 s: la página se rearma sola al cargar (con la caja, 140 s: puede acreditarse el pago)
  try { poner(); } catch (e) { w.__flGraciasErr = String(e); }
})();
