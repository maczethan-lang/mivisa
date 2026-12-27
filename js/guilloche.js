/* Patrón de seguridad MYS.
   Se calcula con el lugar que ocupan las siglas en el abecedario español:
   M = 13 pétalos, Y = 26 ondas, S = 20 líneas entrelazadas.
   Uso: <canvas data-guilloche="roseta" data-color="#4B0F24"></canvas>
        <canvas data-guilloche="banda"  data-color="#4B0F24"></canvas> */
(function () {
  var M = 13, Y = 26, S = 20, TAU = Math.PI * 2;

  function anillo(ctx, cx, cy, radio, onda, ancho, fase) {
    for (var k = 0; k < S; k++) {
      ctx.beginPath();
      for (var i = 0; i <= 1560; i++) {
        var t = (i / 1560) * TAU;
        var r = radio + onda * Math.cos(M * t) +
                ancho * (0.62 + 0.38 * Math.cos(M * t)) * Math.sin(Y * t + fase + (k * TAU) / S);
        var x = cx + r * Math.cos(t), y = cy + r * Math.sin(t);
        i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      }
      ctx.stroke();
    }
  }

  function dibujar(c) {
    var w = c.clientWidth, h = c.clientHeight;
    if (!w || !h) return;
    var d = Math.min(window.devicePixelRatio || 1, 2);
    c.width = w * d; c.height = h * d;
    var ctx = c.getContext('2d');
    ctx.scale(d, d);
    ctx.strokeStyle = c.dataset.color || '#4B0F24';
    ctx.lineWidth = +(c.dataset.grosor || 0.7);
    var fase = +(c.dataset.fase || 0);
    if (c.dataset.guilloche === 'banda') {
      var largo = +(c.dataset.modulo || 520);
      for (var k = 0; k < S; k++) {
        ctx.beginPath();
        for (var x = 0; x <= w; x += 2) {
          var t = (x / largo) * TAU / M * 2;
          var y = h / 2 + h * 0.12 * Math.cos(M * t / 2 + fase) +
                  h * 0.34 * (0.6 + 0.4 * Math.cos(M * t / 2)) * Math.sin(Y * t / 2 + fase + (k * TAU) / S);
          x ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
        }
        ctx.stroke();
      }
      return;
    }
    var R = Math.min(w, h) / 2;
    anillo(ctx, w / 2, h / 2, R * 0.8, R * 0.035, R * 0.15, fase);
    anillo(ctx, w / 2, h / 2, R * 0.5, R * 0.05, R * 0.14, fase + 1.2);
    anillo(ctx, w / 2, h / 2, R * 0.23, R * 0.03, R * 0.11, fase + 2.4);
  }

  function todos() { document.querySelectorAll('canvas[data-guilloche]').forEach(dibujar); }
  window.MYSguilloche = dibujar;
  var espera;
  window.addEventListener('resize', function () { clearTimeout(espera); espera = setTimeout(todos, 150); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', todos); else todos();
})();
