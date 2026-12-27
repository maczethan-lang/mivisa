/* MYS · comportamiento del sitio. Sin dependencias. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var C = window.MYS || { datos: {}, redes: {} };
  var quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var guarda = {
    leer: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    poner: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) { /* sin almacenamiento */ } }
  };

  /* Datos de config.js en las páginas */
  $$('[data-dato]').forEach(function (e) { var v = C.datos[e.dataset.dato]; if (v) e.textContent = v; });
  $$('[data-red]').forEach(function (e) {
    var u = C.redes[e.dataset.red]; if (!u) return;
    var a = document.createElement('a'); a.href = u; a.textContent = e.textContent; a.rel = 'noopener'; a.target = '_blank'; e.replaceWith(a);
  });
  var nodo = function (etiqueta, texto, clase) { var n = document.createElement(etiqueta); if (texto) n.textContent = texto; if (clase) n.className = clase; return n; };
  if (C.trayectoria && C.trayectoria.length) $$('[data-trayectoria]').forEach(function (l) {
    l.textContent = '';
    C.trayectoria.forEach(function (t) { var li = nodo('li'), c = nodo('strong', t[1]); c.dataset.ej = ''; li.append(nodo('span', t[0]), c); l.append(li); });
  });
  /* Testimonios: los reales de config.js sustituyen a los de ejemplo.
     Con borrador: false y sin testimonios reales, la sección se oculta. */
  $$('[data-testimonios]').forEach(function (z) {
    var reales = (C.testimonios || []).filter(function (t) { return t && t.texto && t.nombre; });
    if (!reales.length) {
      if (C.borrador === false) { z.closest('section').hidden = true; $$('a[href$="#testimonios"]').forEach(function (a) { a.hidden = true; }); }
      return;
    }
    var estrella = $('.estrellas svg', z).outerHTML;
    z.textContent = '';
    reales.slice(0, +z.dataset.testimonios).forEach(function (t, i) {
      var f = nodo('figure', '', 'resena'), quien = nodo('figcaption'), dato = nodo('span'), nota = nodo('p', '', 'resena__nota'), cita = nodo('blockquote'), pie = nodo('p', '', 'resena__pie'), cara;
      if (!('pasan' in z.dataset)) { f.dataset.sube = ''; f.style.setProperty('--i', i); }
      if (t.foto) { cara = nodo('img', '', 'resena__cara'); cara.src = t.foto; cara.alt = ''; cara.loading = 'lazy'; }
      else { cara = nodo('span', t.nombre.trim().charAt(0).toUpperCase(), 'resena__cara'); cara.setAttribute('aria-hidden', 'true'); }
      dato.append(nodo('strong', t.nombre), t.visa || ''); quien.append(cara, dato); f.append(quien);
      var n = Math.min(5, Math.round(+t.estrellas || 0));
      if (n > 0) {
        var e = nodo('span', '', 'estrellas'); e.setAttribute('role', 'img'); e.setAttribute('aria-label', n + ' de 5 estrellas'); e.innerHTML = estrella.repeat(5);
        $$('svg', e).slice(n).forEach(function (s) { s.setAttribute('class', 'vacia'); }); nota.append(e);
      }
      if (t.fecha) nota.append(t.fecha);
      if (n > 0 || t.fecha) f.append(nota);
      cita.append(nodo('p', t.texto)); f.append(cita);
      if (/^https:\/\//.test(t.enlace || '')) { var a = nodo('a', t.sitio ? 'Ver en ' + t.sitio : 'Ver la reseña original', 'enlace'); a.href = t.enlace; a.target = '_blank'; a.rel = 'noopener'; pie.append(a); f.append(pie); }
      z.append(f);
    });
  });
  /* Reseñas de Inicio: movimiento constante. Cada tarjeta aparece por el borde derecho, cruza y se borra por partes al llegar al título.
     El ritmo no cambia con el cursor; solo se detienen si alguien llega con el teclado al enlace de una reseña. */
  $$('[data-pasan]').forEach(function (z) {
    var propias = $$('.resena', z), intro = z.previousElementSibling, telefono = matchMedia('(max-width: 700px)'), marcha = [], medido = 0, aLaVista = true;
    if (quieto || propias.length < 3 || !z.animate) return;
    function monta() {
      marcha.forEach(function (a) { a.cancel(); }); marcha = [];
      $$('.copia', z).forEach(function (t) { t.remove(); });
      z.classList.add('pasan'); z.style.setProperty('--salida', '0px');
      var total = z.clientWidth, ancho = propias[0].offsetWidth, paso = ancho + parseFloat(getComputedStyle(z).columnGap), filas = telefono.matches && propias.length > 4 ? 2 : 1;
      var ritmo = Math.max(28, Math.min(84, total / 14)); /* píxeles por segundo */
      /* Junto al título, la franja donde se borran ocupa el espacio libre entre los dos, sin pisarlo */
      var r = z.getBoundingClientRect(), salida = 0, franja = ancho * .22;
      if (intro.getBoundingClientRect().right <= r.left + 1) {
        var tope = 0; [].forEach.call(intro.children, function (e) { var g = document.createRange(); g.selectNodeContents(e); tope = Math.max(tope, g.getBoundingClientRect().right); });
        salida = Math.max(0, Math.min(ancho * .55, r.left - tope - 24)); franja = Math.max(ancho * .4, salida + ancho * .08);
      }
      z.style.setProperty('--salida', salida + 'px'); z.style.setProperty('--franja', franja + 'px'); medido = z.parentNode.clientWidth;
      var empieza = franja - salida, cruce = total + salida + ancho;
      for (var f = 0; f < filas; f++) {
        var fila = propias.filter(function (t, i) { return i % filas === f; }), n = fila.length;
        for (var k = 0; fila.length * paso < cruce; k++) { var copia = fila[k % n].cloneNode(true); copia.classList.add('copia'); copia.inert = true; copia.setAttribute('aria-hidden', 'true'); z.append(copia); fila.push(copia); }
        var vuelta = fila.length * paso;
        fila.forEach(function (t, i) {
          t.style.setProperty('--fila', f + 1);
          var x = empieza + i * paso + f * paso / 2, tiempo = { duration: vuelta / ritmo * 1000, iterations: Infinity }, fin = cruce / vuelta;
          var cruza = t.animate([
            { translate: total + 'px', offset: 0 },
            { translate: -(salida + ancho) + 'px', offset: fin },
            /* Ya borrada, espera su turno fuera de la pantalla */
            { translate: total + 'px', offset: fin },
            { translate: total + 'px', offset: 1 }
          ], tiempo);
          var aparece = t.animate([
            { opacity: 0, scale: .84, offset: 0, easing: 'cubic-bezier(.33, 1, .68, 1)' },
            { opacity: 1, scale: 1, offset: ancho * .7 / vuelta },
            { opacity: 1, scale: 1, offset: 1 }
          ], tiempo);
          [cruza, aparece].forEach(function (a) {
            a.currentTime = (((total - x) / vuelta) % 1 + 1) % 1 * tiempo.duration;
            if (!aLaVista) a.pause();
            marcha.push(a);
          });
        });
      }
    }
    function velocidad(v) { marcha.forEach(function (a) { a.updatePlaybackRate(v); }); }
    monta();
    if (document.fonts) document.fonts.ready.then(monta); /* con la tipografía ya cargada, el título mide lo definitivo */
    addEventListener('resize', function () { if (z.parentNode.clientWidth !== medido) monta(); });
    z.addEventListener('focusin', function (e) { if (e.target.matches(':focus-visible')) velocidad(0); });
    z.addEventListener('focusout', function () { velocidad(1); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (l) { aLaVista = l[l.length - 1].isIntersecting; marcha.forEach(function (a) { aLaVista ? a.play() : a.pause(); }); }, { rootMargin: '80px' }).observe(z);
  });
  /* Menú */
  var boton = $('.menu-abrir'), menu = $('#menu'), cab = $('.cabecera');
  function menuA(abierto) {
    menu.classList.toggle('abierto', abierto); cab.classList.toggle('con-menu', abierto); boton.setAttribute('aria-expanded', abierto);
    boton.textContent = abierto ? 'Cerrar' : 'Menú'; document.body.style.overflow = abierto ? 'hidden' : '';
  }
  boton.addEventListener('click', function () { menuA(!menu.classList.contains('abierto')); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.classList.contains('abierto')) { menuA(false); boton.focus(); } });
  matchMedia('(min-width: 1001px)').addEventListener('change', function () { menuA(false); });

  /* La cabecera acompaña siempre; al bajar toma fondo blanco para separarse de la página */
  function pega() { cab.classList.toggle('pegada', scrollY > 8); }
  addEventListener('scroll', pega, { passive: true }); pega();

  /* Entradas */
  var entran = $$('[data-sube], [data-abre]');
  if ('IntersectionObserver' in window && !quieto) {
    var io = new IntersectionObserver(function (l) {
      l.forEach(function (x) { if (x.isIntersecting || x.boundingClientRect.top < 0) { x.target.classList.add('visto'); io.unobserve(x.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    entran.forEach(function (e) { io.observe(e); });
  } else entran.forEach(function (e) { e.classList.add('visto'); });

  /* Índice de servicios con vista previa */
  $$('[data-indice]').forEach(function (r) {
    var filas = $$('[data-vista]', r), fotos = $$('[data-foto]', r);
    function ver(f) {
      filas.forEach(function (x) { x.classList.toggle('activa', x === f); });
      fotos.forEach(function (x) { x.classList.toggle('activa', x.dataset.foto === f.dataset.vista); });
    }
    var movil = matchMedia('(max-width: 860px)'), marco = $('.indice__marco', r), pide = 0;
    filas.forEach(function (f) {
      f.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'touch') ver(f); });
      f.addEventListener('focus', function () { ver(f); });
    });
    /* En teléfono la foto queda fija y cambia con la fila que pasa debajo */
    function recorrer() {
      pide = 0; if (!movil.matches) return;
      var linea = marco.getBoundingClientRect().bottom + 60, c = r.getBoundingClientRect();
      if (c.bottom < 0 || c.top > innerHeight) return;
      var cual = filas.filter(function (f) { return f.getBoundingClientRect().top <= linea; }).pop() || filas[0];
      if (!cual.classList.contains('activa')) ver(cual);
    }
    addEventListener('scroll', function () { if (!pide) pide = requestAnimationFrame(recorrer); }, { passive: true });
  });

  /* Expediente de servicios: una pestaña por servicio. Un enlace como servicios.html#estudio abre la suya */
  var expediente = $('[data-expediente]');
  if (expediente) {
    var lomos = $$('[role=tab]', expediente), hojas = $$('[role=tabpanel]', expediente);
    var abrir = function (n) { lomos.forEach(function (b, i) { b.setAttribute('aria-selected', i === n); b.tabIndex = i === n ? 0 : -1; hojas[i].classList.toggle('activa', i === n); }); };
    var elegir = function (n) { abrir(n); try { history.replaceState(null, '', '#' + hojas[n].id); } catch (e) { /* sin historial */ } };
    // al llegar por un enlace, las pestañas quedan a la vista bajo la cabecera, ocupen una fila o tres
    var medir = function () { var h = $('.activa', expediente); expediente.style.setProperty('--lomos', Math.round(h.getBoundingClientRect().top - expediente.getBoundingClientRect().top) + 'px'); };
    var porEnlace = function () { hojas.forEach(function (h, i) { if ('#' + h.id === location.hash) { expediente.removeAttribute('data-sube'); abrir(i); medir(); h.scrollIntoView(); } }); };
    lomos.forEach(function (b, i) {
      b.addEventListener('click', function () { elegir(i); });
      b.addEventListener('keydown', function (e) {
        var u = lomos.length - 1, n = { ArrowRight: i === u ? 0 : i + 1, ArrowLeft: i ? i - 1 : u, Home: 0, End: u }[e.key];
        if (n !== undefined) { e.preventDefault(); elegir(n); lomos[n].focus(); }
      });
    });
    medir(); addEventListener('resize', medir); addEventListener('hashchange', porEnlace); porEnlace();
  }

  /* Etiqueta de ruta. Los datos salen de js/rutas.js */
  var form = $('[data-ruta]'), R = window.MYSrutas || {};
  var nombreMotivo = { turismo: 'Turismo o visita', estudio: 'Estudios', trabajo: 'Trabajo', negocios: 'Negocios y eventos', renovacion: 'Renovación', negada: 'Visa negada' };
  function elegido() { return { d: form.elements.destino.value, m: form.elements.motivo.value }; }
  var tengo = {}; try { tengo = JSON.parse(guarda.leer('mys-docs') || '{}') || {}; } catch (e) { /* lista guardada ilegible */ }
  function marcados(d, m) { var v = R[d] && R[d][m]; return v ? (tengo[d + '-' + m] || []).filter(function (i) { return i < v.docs.length; }) : []; }
  function avance() {
    var e = elegido(), n = marcados(e.d, e.m).length, t = R[e.d][e.m].docs.length, a = $('[data-avance]');
    a.textContent = !n ? 'Marca los que ya tienes' : n === t ? 'Los tienes todos: falta revisarlos contigo' : 'Tienes ' + n + ' de ' + t;
    a.style.setProperty('--va', n / t);
  }
  function entra(n, orden) { n.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 320, delay: 120 + orden * 35, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' }); }
  function imprimir(animar) {
    var e = elegido(), r = R[e.d]; if (!r) return;
    var v = r[e.m], visa = $('.visa'), plan = $('.plan'), motivo = { turismo: 'Turismo', estudio: 'Estudios', trabajo: 'Trabajo' }[e.m];
    var mueve = animar && !quieto && 'animate' in visa;
    var cambia = { destino: r.nombre, visa: v.visa, como: v.como, pesa: v.pesa };
    var orden = 0;
    Object.keys(cambia).forEach(function (k) {
      var n = $('[data-v="' + k + '"]', visa); if (n.textContent === cambia[k]) return;
      n.textContent = cambia[k];
      if (mueve) n.animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 -2% 0 0)' }], { duration: 520, delay: orden++ * 60, easing: 'cubic-bezier(.76,0,.24,1)', fill: 'backwards' });
    });
    var req = $('[data-lista="req"]', plan), docs = $('[data-lista="docs"]', plan), mios = marcados(e.d, e.m), caja = $('.papelito__caja', docs).innerHTML;
    req.textContent = ''; docs.textContent = '';
    v.req.forEach(function (t, i) { var li = nodo('li', t); req.append(li); if (mueve) entra(li, i); });
    v.docs.forEach(function (t, i) {
      var l = nodo('label', '', 'papelito'), c = nodo('input'), m = nodo('span', '', 'papelito__caja');
      c.type = 'checkbox'; c.value = i; c.checked = mios.indexOf(i) > -1; m.innerHTML = caja;
      l.append(c, m, nodo('span', t)); docs.append(l); if (mueve) entra(l, i);
    });
    $('[data-v="paso"]', plan).textContent = v.cita ? 'Ensayo de entrevista' : 'Revisión final';
    $('[data-v="pasoNota"]', plan).textContent = v.cita ? 'La semana previa' : 'Antes de enviar en línea';
    var f = $('[data-fuente]'); f.href = v.fuente[1]; f.textContent = v.fuente[0];
    $$('.visa__foto img', visa).forEach(function (i) { i.classList.toggle('activa', i.dataset.foto === e.d); });
    var ros = $('.visa__roseta', visa), n = Object.keys(R).indexOf(e.d) * 3 + ['turismo', 'estudio', 'trabajo'].indexOf(e.m);
    ros.style.rotate = n * 13 + 'deg';
    avance();
    if (animar) $('[data-anuncio]').textContent = r.nombre + ', ' + motivo + ': ' + v.visa + '. Requisitos y documentos actualizados.';
    guarda.poner('mys-ruta', JSON.stringify(e));
  }
  if (form) {
    form.addEventListener('change', function () { imprimir(true); });
    form.addEventListener('submit', function (e) { e.preventDefault(); });
    $('[data-lista="docs"]').addEventListener('change', function () {
      var e = elegido();
      tengo[e.d + '-' + e.m] = $$('input:checked', this).map(function (x) { return +x.value; });
      guarda.poner('mys-docs', JSON.stringify(tengo)); avance();
    });
    imprimir(false);
    var corto = $('[data-ir-ruta]');
    if (corto) corto.addEventListener('submit', function (e) {
      e.preventDefault();
      form.elements.destino.value = $('#h-destino').value; form.elements.motivo.value = $('#h-motivo').value;
      $('#ruta').scrollIntoView({ behavior: quieto ? 'auto' : 'smooth' });
      setTimeout(function () { imprimir(true); }, quieto ? 0 : 650);
    });
  }
  $$('[data-llevar-servicio]').forEach(function (a) { a.addEventListener('click', function () { guarda.poner('mys-servicio', a.dataset.llevarServicio); }); });

  /* Contacto: prepara el mensaje; solo se envía si la persona lo decide */
  var c = $('[data-contacto]');
  if (c) {
    try {
      var g = JSON.parse(guarda.leer('mys-ruta') || 'null');
      if (g) { $('#c-destino').value = g.d; $('#c-motivo').value = g.m; }
    } catch (e) { /* ruta guardada ilegible */ }
    var s = guarda.leer('mys-servicio');
    if (s) {
      $('#c-mensaje').value = 'Me interesa el servicio: ' + s + '.';
      var m = { 'Turismo y visita familiar': 'turismo', 'Estudios': 'estudio', 'Trabajo temporal': 'trabajo', 'Negocios y eventos': 'negocios', 'Renovación de visa': 'renovacion', 'Visa negada: nueva solicitud': 'negada' }[s];
      if (m) $('#c-motivo').value = m;
    }
    /* Lo que la persona armó en "Arma tu ruta" acompaña su mensaje */
    var ruta = function () {
      var v = R[$('#c-destino').value] && R[$('#c-destino').value][$('#c-motivo').value]; if (!v) return null;
      var mios = marcados($('#c-destino').value, $('#c-motivo').value);
      return { visa: v.visa, hay: v.docs.filter(function (x, i) { return mios.indexOf(i) > -1; }), falta: v.docs.filter(function (x, i) { return mios.indexOf(i) < 0; }) };
    };
    var traida = function () {
      var r = ruta(), z = $('[data-traida]'); z.hidden = !r; if (!r) return;
      $('[data-traida-visa]').textContent = 'Tu ruta: ' + r.visa;
      $('[data-traida-docs]').textContent = r.hay.length ? 'Marcaste ' + r.hay.length + ' de ' + (r.hay.length + r.falta.length) + ' documentos. La lista va en tu mensaje.' : 'Es la categoría que investigaremos contigo en la primera llamada.';
    };
    $('#c-destino').addEventListener('change', traida); $('#c-motivo').addEventListener('change', traida); traida();
    var revisar = function (campo, falla, bien) {
      falla.hidden = bien; campo.setAttribute('aria-invalid', !bien); return bien;
    };
    c.addEventListener('submit', function (e) {
      e.preventDefault();
      var n = $('#c-nombre'), t = $('#c-tel'), a = $('#c-acepto');
      var ok = [
        [n, revisar(n, $('#f-nombre'), n.value.trim().length > 1)],
        [t, revisar(t, $('#f-tel'), t.value.replace(/\D/g, '').length >= 8)],
        [a, revisar(a, $('#f-acepto'), a.checked)]
      ].filter(function (x) { return !x[1]; });
      if (ok.length) { ok[0][0].focus(); return; }
      var ru = ruta(), dest = $('#c-destino'), extra = $('#c-mensaje').value.trim();
      var texto = 'Hola, MYS. Soy ' + n.value.trim() + '.\nQuiero agendar una asesoría de visa.\nDestino: ' + dest.options[dest.selectedIndex].text + '\nMotivo: ' + nombreMotivo[$('#c-motivo').value] + (ru ? '\nVisa por investigar: ' + ru.visa + (ru.hay.length ? '\nYa tengo: ' + ru.hay.join('; ') + (ru.falta.length ? '\nMe falta: ' + ru.falta.join('; ') : '') : '') : '') + '\nMi teléfono: ' + t.value.trim() + (extra ? '\n' + extra : '');
      var caja = $('.mensaje'), wa = $('[data-wa]'), aviso = $('[data-aviso]'), num = String(C.whatsapp || '').replace(/\D/g, '');
      texto = texto.replace(/\u2060/g, ''); $('[data-texto]').textContent = texto; caja.hidden = false;
      wa.hidden = !num; if (num) wa.href = 'https://wa.me/' + num + '?text=' + encodeURIComponent(texto);
      aviso.textContent = num ? 'Nada se ha enviado todavía. El mensaje sale cuando lo envíes desde WhatsApp.' : 'Nada se ha enviado todavía. Sitio en borrador: falta escribir el número de WhatsApp en js/config.js.';
      caja.focus({ preventScroll: true }); caja.scrollIntoView({ behavior: quieto ? 'auto' : 'smooth', block: 'center' });
    });
    $('[data-copiar]').addEventListener('click', function () {
      var b = this, listo = function (t) { b.textContent = t; setTimeout(function () { b.textContent = 'Copiar mensaje'; }, 2200); };
      if (!navigator.clipboard) return listo('Selecciónalo y cópialo');
      navigator.clipboard.writeText($('[data-texto]').textContent).then(function () { listo('Copiado'); }, function () { listo('Selecciónalo y cópialo'); });
    });
  }

  /* Resaltar datos de ejemplo (borrar el botón del pie al publicar) */
  var marcar = $('.marcar');
  if (marcar) {
    var pinta = function (si) { document.documentElement.classList.toggle('ver-ejemplos', si); marcar.setAttribute('aria-pressed', si); marcar.textContent = si ? 'Quitar resaltado' : 'Resaltar datos de ejemplo'; };
    marcar.hidden = C.borrador === false; pinta(guarda.leer('mys-ej') === '1' && C.borrador !== false);
    marcar.addEventListener('click', function () { var si = !document.documentElement.classList.contains('ver-ejemplos'); guarda.poner('mys-ej', si ? '1' : '0'); pinta(si); });
  }
  window.MYSlisto = true;
})();
