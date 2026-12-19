/* =====================================================================
   AREVOR — comportamiento de la página
   (No hace falta tocar este archivo para cambiar textos o imágenes:
    eso se hace en js/contenido.js)
   ===================================================================== */
(function () {
  'use strict';

  var C = window.AREVOR;
  if (!C) { console.error('Falta js/contenido.js'); return; }

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var porRuta = function (obj, ruta) {
    return ruta.split('.').reduce(function (o, k) { return o == null ? o : o[k]; }, obj);
  };

  /* ---------------------------------------------------------- TEXTOS */
  $$('[data-txt]').forEach(function (el) {
    var v = porRuta(C, el.getAttribute('data-txt'));
    if (typeof v === 'string' && v) el.textContent = v;
  });
  $('#anio').textContent = new Date().getFullYear();
  if (!C.caracteristicasNota) $('#notaCaract').hidden = true;

  /* ----------------------------------------------------------- CAPAS */
  // Prueba la imagen real; si no existe usa la provisional.
  $$('[data-capa]').forEach(function (img) {
    var cfg = C.capas && C.capas[img.getAttribute('data-capa')];
    if (!cfg) return;
    img.decoding = 'async';
    img.onerror = function () {
      img.onerror = null;
      if (cfg.provisional) img.src = cfg.provisional;
    };
    img.src = cfg.real || cfg.provisional;
  });

  /* ------------------------------------------------- CARACTERÍSTICAS */
  var ICONOS = {
    combate: '<path d="M50 10 L22 42 M16 37 L27 48 M22 43 L13 52 M14 50 L10 54"/><path d="M14 10 L42 42 M48 37 L37 48 M42 43 L51 52 M50 50 L54 54"/>',
    jefes: '<path d="M13 38 C13 20 24 10 32 10 C40 10 51 20 51 38 L51 52 L43 52 L43 42 L21 42 L21 52 L13 52 Z"/><path d="M22 32 H42 M32 32 V42"/><path d="M32 10 C31 5 25 3 20 6"/>',
    arenas: '<path d="M6 54 V18 H58 V54 M6 28 H58"/><path d="M12 54 V42 a5 5 0 0 1 10 0 V54 M27 54 V42 a5 5 0 0 1 10 0 V54 M42 54 V42 a5 5 0 0 1 10 0 V54"/><path d="M12 28 V22 M22 28 V22 M32 28 V22 M42 28 V22 M52 28 V22"/>',
    popularidad: '<circle cx="32" cy="20" r="7"/><path d="M19 50 C19 36 45 36 45 50"/><circle cx="14" cy="28" r="5"/><path d="M4 50 C4 41 17 40 22 44"/><circle cx="50" cy="28" r="5"/><path d="M60 50 C60 41 47 40 42 44"/>'
  };
  var lista = $('#listaCaract');
  (C.caracteristicas || []).forEach(function (c) {
    var li = document.createElement('li');
    li.className = 'caract__item reveal';
    li.innerHTML =
      '<svg class="caract__icono" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (ICONOS[c.icono] || ICONOS.combate) + '</svg>' +
      '<h3 class="caract__titulo"></h3><p class="caract__texto"></p>';
    $('.caract__titulo', li).textContent = c.titulo || '';
    $('.caract__texto', li).textContent = c.texto || '';
    lista.appendChild(li);
  });

  /* --------------------------------------------------------- GALERÍA */
  var fotos = [];            // { src, alt } de las que sí cargaron
  var tira = $('#galeriaTira');
  (C.galeria || []).slice(0, 6).forEach(function (item, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'foto reveal';
    b.setAttribute('aria-label', 'Ampliar: ' + (item.alt || 'captura ' + (i + 1)));
    var img = document.createElement('img');
    img.className = 'foto__img';
    img.loading = 'lazy';
    img.decoding = 'async';
    img.alt = item.alt || '';
    img.onload = function () { fotos.push({ src: item.src, alt: item.alt || '', orden: i }); fotos.sort(function (a, c) { return a.orden - c.orden; }); };
    img.onerror = function () {
      b.className = 'foto foto--vacia reveal visto';
      b.disabled = true;
      b.setAttribute('aria-label', 'Espacio para la captura ' + (i + 1));
      b.innerHTML = '<span class="foto__relleno">Captura ' + (i + 1) + '<small>Reemplazar: ' + item.src + '</small></span>';
    };
    img.src = item.src;
    b.appendChild(img);
    b.addEventListener('click', function () { abrirVisor(item.src); });
    tira.appendChild(b);
  });

  /* ----------------------------------------------------------- VISOR */
  var visor = $('#visor'), visorImg = $('#visorImg'), indice = 0, ultimoFoco = null;
  function mostrar(i) {
    if (!fotos.length) return;
    indice = (i + fotos.length) % fotos.length;
    visorImg.src = fotos[indice].src;
    visorImg.alt = fotos[indice].alt;
    var varias = fotos.length > 1;
    $('#visorAnt').hidden = !varias; $('#visorSig').hidden = !varias;
  }
  function abrirVisor(src) {
    var i = fotos.findIndex(function (f) { return f.src === src; });
    if (i < 0) return;
    ultimoFoco = document.activeElement;
    mostrar(i);
    visor.hidden = false;
    document.body.style.overflow = 'hidden';
    $('#visorCerrar').focus();
  }
  function cerrarVisor() {
    visor.hidden = true;
    document.body.style.overflow = '';
    if (ultimoFoco) ultimoFoco.focus();
  }
  $('#visorCerrar').addEventListener('click', cerrarVisor);
  $('#visorAnt').addEventListener('click', function () { mostrar(indice - 1); });
  $('#visorSig').addEventListener('click', function () { mostrar(indice + 1); });
  visor.addEventListener('click', function (e) { if (e.target === visor) cerrarVisor(); });

  /* -------------------------------------------------------- GAMEPLAY */
  // Video real del juego, centrado bajo las capturas. No se reproduce solo
  // y no descarga nada hasta que la persona le da play (preload="none").
  var gp = C.gameplay || {};
  if (gp.archivo) {
    var vid = document.createElement('video');
    vid.src = gp.archivo;
    vid.controls = true;
    vid.preload = 'none';
    vid.playsInline = true;
    if (gp.imagenPrevia) vid.poster = gp.imagenPrevia;
    vid.setAttribute('aria-label', 'Video de gameplay de AREVOR');
    vid.addEventListener('error', function () { $('#gameplay').hidden = true; });
    $('#gameplayMarco').appendChild(vid);
    $('#gameplay').hidden = false;
  }

  /* --------------------------------------------------------- TRÁILER */
  function urlDeVideo(url) {
    var m;
    if ((m = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/))) {
      return { tipo: 'iframe', src: 'https://www.youtube-nocookie.com/embed/' + m[1] + '?autoplay=1&rel=0', mini: 'https://i.ytimg.com/vi/' + m[1] + '/hqdefault.jpg' };
    }
    if ((m = url.match(/vimeo\.com\/(?:video\/)?(\d+)/))) {
      return { tipo: 'iframe', src: 'https://player.vimeo.com/video/' + m[1] + '?autoplay=1', mini: '' };
    }
    if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(url)) return { tipo: 'video', src: url, mini: '' };
    return null;
  }
  var tr = C.trailer || {};
  var video = tr.url ? urlDeVideo(tr.url.trim()) : null;
  if (video) {
    $('#trailer').hidden = false;
    var marco = $('#trailerMarco');
    var play = document.createElement('button');
    play.type = 'button';
    play.className = 'trailer__play';
    play.setAttribute('aria-label', 'Reproducir el tráiler');
    var previa = tr.imagenPrevia || video.mini;
    if (previa) play.style.backgroundImage = 'url("' + previa + '")';
    play.innerHTML = '<span class="trailer__circulo"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5z" fill="currentColor"/></svg></span>';
    play.addEventListener('click', function () {
      var el;
      if (video.tipo === 'iframe') {
        el = document.createElement('iframe');
        el.src = video.src;
        el.title = 'Tráiler de AREVOR';
        el.allow = 'autoplay; fullscreen; picture-in-picture';
        el.allowFullscreen = true;
      } else {
        el = document.createElement('video');
        el.src = video.src; el.controls = true; el.autoplay = true; el.playsInline = true;
        if (previa) el.poster = previa;
      }
      marco.innerHTML = '';
      marco.appendChild(el);
    });
    marco.appendChild(play);
  } else {
    // Sin tráiler: se oculta la sección, el botón de la portada y el menú
    $$('[data-solo-trailer]').forEach(function (el) { el.hidden = true; });
    $('#trailer').hidden = true;
  }

  /* ------------------------------------------------------------ DEMO */
  var d = C.demo || {};
  var btn = $('#btnDescarga');
  if (d.enlace) {
    btn.href = d.enlace;
    if (!/^https?:\/\//i.test(d.enlace) || d.enlace.indexOf(location.origin) === 0) btn.setAttribute('download', '');
    else { btn.target = '_blank'; btn.rel = 'noopener'; }
  } else {
    btn.setAttribute('aria-disabled', 'true');
    $('#demoPendiente').hidden = false;
    btn.addEventListener('click', function (e) { e.preventDefault(); });
  }
  var datos = $('#demoDatos');
  [['plataforma', d.plataforma, false], ['version', d.version ? 'Versión ' + d.version : '', false], ['requisitos', d.requisitos ? 'Requisitos: ' + d.requisitos : '', true]]
    .forEach(function (x) {
      if (!x[1]) return;
      var li = document.createElement('li');
      li.textContent = x[1];
      if (x[2]) li.className = 'largo';
      datos.appendChild(li);
    });
  if (!datos.children.length) datos.hidden = true;

  /* ----------------------------------------------------------- REDES */
  var NOMBRES = { youtube: 'YouTube', discord: 'Discord', steam: 'Steam', instagram: 'Instagram', x: 'X' };
  var redes = $('#pieRedes'), hayRedes = false;
  Object.keys(NOMBRES).forEach(function (k) {
    var url = C.redes && C.redes[k];
    if (!url) return;
    hayRedes = true;
    var li = document.createElement('li');
    var a = document.createElement('a');
    a.href = url; a.target = '_blank'; a.rel = 'noopener'; a.textContent = NOMBRES[k];
    li.appendChild(a); redes.appendChild(li);
  });
  if (!hayRedes) redes.hidden = true;

  /* ------------------------------------------------------------ MENÚ */
  var barra = $('#barra'), burger = $('#burger');
  function menu(abrir) {
    document.body.classList.toggle('menu-abierto', abrir);
    burger.setAttribute('aria-expanded', abrir ? 'true' : 'false');
    burger.setAttribute('aria-label', abrir ? 'Cerrar menú' : 'Abrir menú');
  }
  burger.addEventListener('click', function () { menu(!document.body.classList.contains('menu-abierto')); });
  $$('#menu a').forEach(function (a) { a.addEventListener('click', function () { menu(false); }); });
  window.addEventListener('resize', function () { if (window.innerWidth > 900) menu(false); });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { if (!visor.hidden) cerrarVisor(); else menu(false); }
    if (!visor.hidden && e.key === 'ArrowLeft') mostrar(indice - 1);
    if (!visor.hidden && e.key === 'ArrowRight') mostrar(indice + 1);
  });

  /* Sección activa en el menú */
  var enlaces = {};
  $$('#menu a[data-sec]').forEach(function (a) { enlaces[a.getAttribute('data-sec')] = a; });
  var alias = { caracteristicas: 'juego' };
  if ('IntersectionObserver' in window) {
    var obsSec = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = alias[e.target.id] || e.target.id;
        Object.keys(enlaces).forEach(function (k) { enlaces[k].classList.toggle('activo', k === id); });
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    $$('main > section').forEach(function (s) { obsSec.observe(s); });

    var obsRev = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visto'); obsRev.unobserve(e.target); } });
    }, { threshold: 0.15 });
    $$('.reveal').forEach(function (el) { obsRev.observe(el); });
  } else {
    $$('.reveal').forEach(function (el) { el.classList.add('visto'); });
  }

  /* ------------------------------------------- PARALLAX DE LAS CAPAS */
  // Mouse: cada capa se mueve según su "profundidad" (data-prof).
  // Scroll: las capas del fondo se rezagan (data-lag). Sin efecto si el
  // usuario pidió menos movimiento.
  var quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var stage = $('#stage');
  var capas = $$('[data-prof]');
  var fuerza = quieto ? 0.5 : 1; // con "menos movimiento" activo en Windows: a la mitad, no apagado
  var tx = 0, ty = 0, mx = 0, my = 0, ultimoScroll = -1, raf = 0, visible = true;

  function frame() {
    raf = 0;
    mx += (tx - mx) * 0.1;
    my += (ty - my) * 0.1;
    var sc = Math.min(window.scrollY, stage.offsetHeight * 1.2);
    capas.forEach(function (el) {
      var p = +el.getAttribute('data-prof'), lag = +el.getAttribute('data-lag');
      el.style.transform = 'translate3d(' + (-mx * p * fuerza).toFixed(2) + 'px,' + ((-my * p * 0.65 + sc * lag) * fuerza).toFixed(2) + 'px,0)';
    });
    ultimoScroll = window.scrollY;
    if (visible && (Math.abs(tx - mx) > 0.002 || Math.abs(ty - my) > 0.002)) pedir();
  }
  function pedir() { if (!raf && visible) raf = requestAnimationFrame(frame); }

  {
    stage.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      var r = stage.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      pedir();
    });
    stage.addEventListener('pointerleave', function () { tx = 0; ty = 0; pedir(); });
    window.addEventListener('scroll', pedir, { passive: true });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible) pedir(); }).observe(stage);
    }
    pedir();
  }

  window.addEventListener('scroll', function () { barra.classList.toggle('solida', window.scrollY > 40); }, { passive: true });
  barra.classList.toggle('solida', window.scrollY > 40);
})();
