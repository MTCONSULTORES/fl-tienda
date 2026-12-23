/* FL Indumentaria · AVISO «CABA te llega mañana 24» + reloj de la moto en las fiestas (22-dic-2026), por Tag Manager.
   - Franja fina pegada al menú (acompaña al bajar): mié 23 09:00 → jue 24 09:00. Se prende y se apaga SOLA.
   - Cartel de la moto en la ficha: mié 23 09:00 → vie 25 23:59 (el 24 la moto entrega sólo en CABA; el 25 es feriado).
   Sólo textos: no toca precios, carrito ni compra. ?flnavhora=2026-12-23T10:00 lo prueba en otra hora. ES5. */
(function (w, d) {
  if (w.FLNAV24) return;
  var P = w.FLNAV24 = { v: '1.0.0', err: [] };
  function ar(dia, h) { return Date.UTC(2026, 11, dia, h + 3); }   // hora de Argentina
  var A = ar(23, 9), B = ar(24, 0), C = ar(24, 9), Z = ar(26, 0), DESF = 0;
  var m = /[?&]flnavhora=([^&#]+)/.exec(location.search);
  if (m) { var f = Date.parse(decodeURIComponent(m[1]) + '-03:00'); if (!isNaN(f)) DESF = f - new Date().getTime(); }
  function ya() { return new Date().getTime() + DESF; }
  if (ya() >= Z) return;
  function css() {
    if (d.getElementById('fln24-css')) return;
    var s = d.createElement('style'); s.id = 'fln24-css';
    s.textContent = '#fln24{height:30px;display:flex;align-items:center;justify-content:center;background:#4a0b07;color:#F2EDE4;border-top:1px solid rgba(255,255,255,.12);font-size:12.5px;line-height:1;font-weight:500;letter-spacing:.01em;white-space:nowrap;overflow:hidden}' +
      '#fln24 b{font-weight:800}#fln24 .k{font:700 10.5px/1 "Geist Mono",ui-monospace,Menlo,monospace;letter-spacing:.14em}#fln24 i{width:1px;height:11px;background:currentColor;opacity:.35;margin:0 9px}' +
      '@media (max-width:350px){#fln24{font-size:11px}#fln24 i{margin:0 6px}}@media (min-width:768px){#fln24{height:32px;font-size:13.5px}}' +
      'html.fln24-m #flmoto[role="status"]{display:none!important}' +
      '#fln24m{margin:6px 0 16px;border:1.5px solid #111;border-radius:6px;background:#fff;color:#111;display:flex;align-items:center;gap:12px;padding:12px;font-family:inherit}' +
      '#fln24m .n{flex:0 0 62px;height:62px;border-radius:50%;background:#e6e0d5;font:400 25px/62px Anton,Impact,sans-serif;text-align:center}#fln24m.si .n{background:#FFD400}' +
      '#fln24m .x{font-size:14px;line-height:1.35}#fln24m .r{display:block;font:400 21px/1.15 Anton,Impact,sans-serif;color:#E3311D;margin:2px 0}#fln24m small{display:block;color:#555;font-size:11.5px;margin-top:4px}';
    (d.head || d.documentElement).appendChild(s);
  }
  function franja(t) {
    var e = d.getElementById('fln24'), h = d.querySelector('header.js-head-main'), q = t >= A && t < B ? 1 : t >= B && t < C ? 2 : 0;
    if (!q) { if (e) e.parentNode.removeChild(e); return; }
    if (!h) return;
    if (!e) { e = d.createElement('div'); e.id = 'fln24'; e.setAttribute('role', 'note'); }
    if (e.parentNode !== h) h.appendChild(e);
    if (e.__q !== q) { e.__q = q; e.innerHTML = '<span class="k">CABA</span><i></i><span>' + (q === 1 ? 'Comprá hoy y <b>te llega mañana 24</b>' : 'Comprá antes de las 9 y <b>te llega hoy</b>') + '</span>'; }
  }
  function moto(t) {
    var v = d.getElementById('flmoto'), e = d.getElementById('fln24m'), q = '', l, i, x;
    if (v && !v.hidden && v.getAttribute('role') === 'status' && t >= A && t < Z) {
      l = d.querySelectorAll('#product-shipping-container .js-shipping-list-item');
      for (i = 0; i < l.length && !q; i++) { x = l[i].textContent || ''; if (/motomensaj/i.test(x)) q = /solo en CABA/i.test(x) ? 'fuera' : 'caba'; }
      // en CABA, el jueves 24 antes de las 9 el reloj de siempre ya está bien («te llega HOY»)
      if (q === 'caba') q = t < B ? 'man' : t < C ? '' : 'lun';
    }
    d.documentElement.className = d.documentElement.className.replace(/ ?\bfln24-m\b/g, '') + (q ? ' fln24-m' : '');
    if (!q) { if (e) e.parentNode.removeChild(e); return; }
    if (!e) { e = d.createElement('div'); e.id = 'fln24m'; e.setAttribute('role', 'note'); }
    if (e.nextSibling !== v) v.parentNode.insertBefore(e, v);
    if (e.__q === q) return;
    e.__q = q; e.className = q === 'man' ? 'si' : '';
    e.innerHTML = '<span class="n">' + (q === 'man' ? '24' : '28') + '</span><div class="x">Pedilo ahora y<span class="r">' + (q === 'man' ? 'TE LLEGA MAÑANA 24' : 'TE LLEGA EL LUNES 28') + '</span>por moto' +
      (q === 'man' ? ', antes de Nochebuena<small>CABA · comprando antes de las 9 del jueves 24</small>' :
        '<small>' + (q === 'fuera' ? 'El 24 la moto entrega solo en CABA y el 25 es feriado' : 'El viernes 25 es feriado y no hay entregas') + '</small>') + '</div>';
  }
  function paso() {
    var t = ya();
    try { css(); franja(t); moto(t); } catch (x) { if (P.err.length < 10) P.err.push(String(x)); }
    if (t >= Z) clearInterval(tic);
  }
  var tic = setInterval(paso, 500); paso();
})(window, document);
