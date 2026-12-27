/* =====================================================================
   APP – Escuela de Mar Buceo y Apnea
   Lee los datos de datos.js y arma la página. Navegación entre vistas,
   filtros, buscador, paneles de detalle, calculadoras y contacto.
   ===================================================================== */
(function () {
  var E = window.ESCUELA, CURSOS = window.CURSOS || [], RECURSOS = window.RECURSOS || [];

  /* ---------- utilidades ---------- */
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[<>&"]/g, function (c) { return { '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]; }); }
  function nf(n, d) { return Number(n).toLocaleString('es', { maximumFractionDigits: d == null ? 1 : d }); }
  function waLink(texto) { return 'https://wa.me/' + E.whatsapp + '?text=' + encodeURIComponent(texto); }
  function nivelCls(n) { return n === 'Avanzado' ? 'int' : n === 'Especialidad' ? 'adv' : n === 'Profesional' ? 'pro' : n === 'Apnea' ? 'apnea' : ''; }
  function sinHttp(u) { return String(u || '').replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''); }
  function icon(nombre) { return '<svg aria-hidden="true"><use href="#i-' + esc(nombre || 'book') + '"/></svg>'; }

  /* ---------- datos generales en la página ---------- */
  document.title = E.nombre;
  $('kicker').textContent = E.nombre + (E.lema ? ' · ' + E.lema : '');
  $('copy').innerHTML = '<b>' + esc(E.nombre) + '</b> © ' + new Date().getFullYear();
  var waGeneral = waLink('Hola, quiero información sobre los cursos.');
  ['menu-wa', 'float-wa', 'foot-wa', 'hero-wa'].forEach(function (id) { $(id).href = waGeneral; });
  ['soc-fb', 'foot-fb'].forEach(function (id) { $(id).href = E.facebook; });
  ['soc-ig', 'foot-ig'].forEach(function (id) { $(id).href = E.instagram; });
  if (E.bannerFoto) {
    $('banner').classList.add('has-photo');
    $('banner').style.backgroundImage = 'url("' + E.bannerFoto + '")';
    if (E.bannerPosicion) $('banner').style.backgroundPosition = E.bannerPosicion;
  }

  /* ---------- navegación ---------- */
  var titulos = { inicio: 'Quiénes somos', cursos: 'Escuela', recursos: 'Recursos', calcular: 'Calculadoras', contacto: 'Contacto', buscar: 'Resultados de búsqueda' };
  function go(name) {
    if (!titulos[name]) name = 'inicio';
    document.querySelectorAll('.view').forEach(function (v) { v.classList.toggle('on', v.id === 'v-' + name); });
    document.querySelectorAll('.links [data-go]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-go') === name); });
    $('crumb').textContent = titulos[name];
    $('links').classList.remove('open');
    $('burger').setAttribute('aria-expanded', 'false');
    window.scrollTo(0, 0);
    if (name !== 'buscar' && location.hash !== '#' + name) history.replaceState(null, '', '#' + name);
  }
  document.querySelectorAll('[data-go]').forEach(function (b) {
    b.addEventListener('click', function (e) { e.preventDefault(); go(b.getAttribute('data-go')); });
  });
  function irSegunHash() { var h = location.hash.replace('#', ''); if (titulos[h] && h !== 'buscar') go(h); }
  irSegunHash();
  window.addEventListener('hashchange', irSegunHash);

  $('burger').addEventListener('click', function () {
    var abierto = $('links').classList.toggle('open');
    $('burger').setAttribute('aria-expanded', abierto ? 'true' : 'false');
  });

  window.addEventListener('scroll', function () { $('to-top').classList.toggle('show', window.scrollY > 500); }, { passive: true });
  $('to-top').addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  /* ---------- modales ---------- */
  function abrir(id) { $(id).classList.add('on'); document.body.style.overflow = 'hidden'; }
  function cerrarTodo() {
    document.querySelectorAll('.modal.on').forEach(function (m) { m.classList.remove('on'); });
    $('vm-frame').src = '';
    document.body.style.overflow = '';
  }
  document.querySelectorAll('[data-close]').forEach(function (b) { b.addEventListener('click', cerrarTodo); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrarTodo(); });

  /* ================= INICIO / QUIÉNES SOMOS ================= */
  function renderInicio() {
    $('art-img').innerHTML = E.fotoEscuela
      ? '<img src="' + esc(E.fotoEscuela) + '" alt="' + esc(E.nombre) + '">'
      : '<div class="ph"><img src="img/logo.jpg" alt="">Aquí va una foto de la escuela o de una salida. Guárdala en la carpeta img y escribe su nombre en datos.js.</div>';

    $('qs-texto').innerHTML = E.quienesSomos.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');

    /* bloque práctico */
    var a = E.antesDeVenir;
    $('antes').innerHTML = a && a.items && a.items.length
      ? '<h3>' + esc(a.titulo || 'Antes de venir') + '</h3><ul>' + a.items.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>'
      : '';
    $('antes').style.display = a && a.items && a.items.length ? '' : 'none';
    $('horario-box').innerHTML = '<h3>Horarios y dónde estamos</h3>' +
      '<div class="row">' + icon('clock') + '<span>' + esc(E.horario) + '</span></div>' +
      '<div class="row">' + icon('pin') + '<a href="' + esc(E.mapaLink) + '" target="_blank" rel="noopener">' + esc(E.direccion) + '</a></div>' +
      '<div class="row">' + icon('wa') + '<a href="' + waGeneral + '" target="_blank" rel="noopener">' + esc(E.telefono) + '</a></div>' +
      '<div class="row">' + icon('mail') + '<a href="mailto:' + esc(E.correo) + '">' + esc(E.correo) + '</a></div>';

    /* equipo: solo si hay personas cargadas */
    var eq = E.equipo || [];
    $('sec-equipo').style.display = eq.length ? '' : 'none';
    $('g-equipo').innerHTML = eq.map(function (p) {
      var foto = p.foto ? '<img src="' + esc(p.foto) + '" alt="' + esc(p.nombre) + '">' : '';
      return '<div class="persona"><div class="foto">' + foto + '</div><b>' + esc(p.nombre) + '</b><div class="rol">' + esc(p.rol) + '</div><p>' + esc(p.desc) + '</p></div>';
    }).join('');

    $('sitios').innerHTML = (E.sitios || []).map(function (s) {
      return '<div class="sitio"><b>' + esc(s.nombre) + '</b><span class="prof">' + esc(s.prof) + '</span><div>' +
        (s.para ? '<span class="para">' + esc(s.para) + '</span>' : '') + '<span class="txt">' + esc(s.texto) + '</span></div></div>';
    }).join('');

    var gd = $('g-destacados'); gd.innerHTML = '';
    CURSOS.filter(function (c) { return c.destacado; }).forEach(function (c) { gd.appendChild(cursoCard(c)); });

    var pq = E.preguntas || [];
    $('sec-faq').style.display = pq.length ? '' : 'none';
    $('faq').innerHTML = pq.map(function (q) {
      return '<details><summary>' + esc(q.p) + '</summary><div class="r">' + esc(q.r) + '</div></details>';
    }).join('');
  }

  /* ================= CURSOS ================= */
  function cursoCard(c) {
    var el = document.createElement('div');
    el.className = 'pcard'; el.setAttribute('role', 'button'); el.tabIndex = 0;
    el.innerHTML =
      '<div class="cover ' + esc(c.cover || '') + '">' + icon(c.icono || 'mask') + '<span class="tag">' + esc(c.nivel) + '</span></div>' +
      '<div class="meta"><h3>' + esc(c.nombre) + '</h3>' +
      '<div class="pg">' + esc(c.duracion) + ' · ' + esc(c.profundidad) + '</div>' +
      '<div class="more">Ver ficha</div></div>';
    function open() { abrirCurso(c.id); }
    el.addEventListener('click', open);
    el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    return el;
  }

  var nivelActual = 'Todos';
  function renderCursos() {
    var niveles = ['Todos'];
    CURSOS.forEach(function (c) { if (niveles.indexOf(c.nivel) < 0) niveles.push(c.nivel); });
    $('cur-niveles').innerHTML = niveles.map(function (n) {
      return '<button type="button" class="' + (n === nivelActual ? 'on' : '') + '" data-nivel="' + esc(n) + '">' + esc(n) + '</button>';
    }).join('');
    $('cur-niveles').querySelectorAll('button').forEach(function (b) {
      b.addEventListener('click', function () { nivelActual = b.getAttribute('data-nivel'); renderCursos(); });
    });
    var lista = CURSOS.filter(function (c) { return nivelActual === 'Todos' || c.nivel === nivelActual; });
    $('cur-count').textContent = lista.length + (lista.length === 1 ? ' curso' : ' cursos');
    var g = $('g-cursos'); g.innerHTML = '';
    if (!lista.length) g.innerHTML = '<div class="empty">No hay cursos en este nivel todavía.</div>';
    lista.forEach(function (c) { g.appendChild(cursoCard(c)); });
  }

  function abrirCurso(id) {
    var c = CURSOS.filter(function (x) { return x.id === id; })[0]; if (!c) return;
    $('cs-name').textContent = c.nombre;
    $('cs-body').innerHTML =
      '<div class="pcover ' + esc(c.cover || '') + '">' + icon(c.icono || 'mask') + '</div>' +
      '<div class="pdetail">' +
        '<h2>' + esc(c.nombre) + '</h2>' +
        '<p class="lead">' + esc(c.resumen) + '</p>' +
        '<div class="ptags"><span class="badge-diff ' + nivelCls(c.nivel) + '">' + esc(c.nivel) + '</span></div>' +
        '<div class="ptiles">' +
          '<div class="ptile"><b>' + esc(c.duracion) + '</b><span>duración</span></div>' +
          '<div class="ptile"><b>' + esc(c.inmersiones) + '</b><span>' + (c.nivel === 'Apnea' ? 'sesiones' : 'inmersiones') + '</span></div>' +
          '<div class="ptile"><b>' + esc(c.profundidad) + '</b><span>profundidad</span></div>' +
        '</div>' +
        '<div class="precio-box"><div><span>Valor</span><br><b>' + esc(c.precio) + '</b></div><span>Incluye lo que se indica abajo</span></div>' +
        '<div class="plabel">Requisitos</div><ul class="plist">' + c.requisitos.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ul>' +
        '<div class="plabel">Qué incluye</div><ul class="plist">' + c.incluye.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ul>' +
        '<div class="plabel">Cómo es el curso</div><ol class="steplist">' + c.pasos.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ol>' +
        '<a class="btn pcta" target="_blank" rel="noopener" href="' + waLink('Hola, quiero información sobre el curso ' + c.nombre + '.') + '">Consultar por WhatsApp</a>' +
        '<button class="btn outline pcta" type="button" id="cs-contacto">Ver datos de contacto</button>' +
      '</div>';
    $('cs-contacto').addEventListener('click', function () { cerrarTodo(); go('contacto'); });
    abrir('csheet');
  }

  /* ================= RECURSOS ================= */
  var tipoActual = 'Todos', busqueda = '';
  function recursoCard(r) {
    var el = document.createElement('div');
    el.className = 'pcard'; el.setAttribute('role', 'button'); el.tabIndex = 0;
    el.innerHTML =
      '<div class="cover ' + esc(r.cover || '') + '">' + icon(r.icono || (r.tipo === 'Video' ? 'play' : 'book')) + '<span class="tag">' + esc(r.tipo) + '</span></div>' +
      '<div class="meta"><h3>' + esc(r.nombre) + '</h3><div class="pg">' + esc(r.resumen) + '</div><div class="more">' + (r.tipo === 'Video' ? 'Ver video' : 'Leer') + '</div></div>';
    function open() { abrirRecurso(r.id); }
    el.addEventListener('click', open);
    el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    return el;
  }
  function renderRecursos() {
    var tipos = ['Todos'];
    RECURSOS.forEach(function (r) { if (tipos.indexOf(r.tipo) < 0) tipos.push(r.tipo); });
    $('rec-seg').innerHTML = tipos.map(function (t) {
      return '<button type="button" class="' + (t === tipoActual ? 'on' : '') + '" data-tipo="' + esc(t) + '">' + esc(t) + '</button>';
    }).join('');
    $('rec-seg').querySelectorAll('button').forEach(function (b) {
      b.addEventListener('click', function () { tipoActual = b.getAttribute('data-tipo'); renderRecursos(); });
    });
    var q = busqueda.trim().toLowerCase();
    var lista = RECURSOS.filter(function (r) {
      var okTipo = tipoActual === 'Todos' || r.tipo === tipoActual;
      var okQ = !q || (r.nombre + ' ' + r.resumen).toLowerCase().indexOf(q) > -1;
      return okTipo && okQ;
    });
    $('rec-count').textContent = lista.length + (lista.length === 1 ? ' recurso' : ' recursos');
    var g = $('g-recursos'); g.innerHTML = '';
    if (!lista.length) g.innerHTML = '<div class="empty">No encontramos nada con ese nombre. Prueba con otra palabra.</div>';
    lista.forEach(function (r) { g.appendChild(recursoCard(r)); });
  }
  $('q-rec').addEventListener('input', function (e) { busqueda = e.target.value; renderRecursos(); });

  function abrirRecurso(id) {
    var r = RECURSOS.filter(function (x) { return x.id === id; })[0]; if (!r) return;
    if (r.tipo === 'Video') {
      if (!r.youtube) {
        $('rs-name').textContent = r.nombre;
        $('rs-body').innerHTML = '<div class="pcover deep">' + icon('play') + '</div><div class="pdetail"><h2>' + esc(r.nombre) + '</h2>' +
          '<p class="lead">Este video todavía no está cargado. Para activarlo, pega el código del video de YouTube en el campo "youtube" de este recurso en datos.js.</p></div>';
        abrir('rsheet'); return;
      }
      $('vm-title').textContent = r.nombre;
      $('vm-frame').src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(r.youtube) + '?autoplay=1';
      abrir('vmodal'); return;
    }
    var html = '<div class="pcover ' + esc(r.cover || '') + '">' + icon(r.icono || 'book') + '</div>' +
      '<div class="pdetail"><h2>' + esc(r.nombre) + '</h2><p class="lead">' + esc(r.intro || r.resumen) + '</p></div><div class="rtext">';
    if (r.signos) {
      html += '<div class="signos">' + r.signos.map(function (s) {
        return '<div class="signo"><div class="ic">' + s.ic + '</div><b>' + esc(s.nombre) + '</b><span>' + esc(s.desc) + '</span></div>';
      }).join('') + '</div>';
    }
    if (r.contenido) {
      html += r.contenido.map(function (b) { return '<h4>' + esc(b.h) + '</h4><p>' + esc(b.p) + '</p>'; }).join('');
    }
    if (r.tabla) {
      html += '<table class="tabla"><thead><tr>' + r.tabla.cabecera.map(function (h) { return '<th>' + esc(h) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        r.tabla.filas.map(function (f) { return '<tr>' + f.map(function (c) { return '<td>' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
    }
    html += '<button class="btn outline pcta" type="button" id="rs-cursos">Ver cursos</button></div>';
    $('rs-name').textContent = r.nombre;
    $('rs-body').innerHTML = html;
    $('rs-cursos').addEventListener('click', function () { cerrarTodo(); go('cursos'); });
    abrir('rsheet');
  }

  /* ================= BUSCADOR GENERAL ================= */
  $('buscador').addEventListener('submit', function (e) {
    e.preventDefault();
    var texto = $('q-global').value.trim(), q = texto.toLowerCase();
    var g = $('g-buscar'); g.innerHTML = '';
    if (!q) { $('bus-intro').textContent = 'Escribe una palabra en el buscador de arriba, por ejemplo "open water" o "señales".'; go('buscar'); return; }
    var cs = CURSOS.filter(function (c) { return (c.nombre + ' ' + c.resumen + ' ' + c.nivel).toLowerCase().indexOf(q) > -1; });
    var rs = RECURSOS.filter(function (r) { return (r.nombre + ' ' + r.resumen + ' ' + r.tipo).toLowerCase().indexOf(q) > -1; });
    var total = cs.length + rs.length;
    $('bus-intro').textContent = total
      ? total + (total === 1 ? ' resultado' : ' resultados') + ' para "' + texto + '"'
      : 'No encontramos nada para "' + texto + '". Prueba con otra palabra o revisa las secciones del menú.';
    cs.forEach(function (c) { g.appendChild(cursoCard(c)); });
    rs.forEach(function (r) { g.appendChild(recursoCard(r)); });
    go('buscar');
  });

  /* ================= CALCULADORAS ================= */
  $('calc-seg').querySelectorAll('button').forEach(function (b) {
    b.addEventListener('click', function () {
      $('calc-seg').querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); });
      ['aire', 'presion', 'lastre'].forEach(function (k) { $('calc-' + k).style.display = b.getAttribute('data-calc') === k ? 'block' : 'none'; });
    });
  });

  function pills(id, opciones, valor) {
    return '<div class="cpills" id="' + id + '">' + opciones.map(function (o) {
      return '<button type="button" data-v="' + o.v + '"' + (o.v === valor ? ' class="on"' : '') + '>' + o.t + '</button>';
    }).join('') + '</div>';
  }
  function pillValue(id) { var b = $(id).querySelector('.on'); return b ? b.getAttribute('data-v') : null; }
  function wirePills(id, fn) {
    $(id).querySelectorAll('button').forEach(function (b) {
      b.addEventListener('click', function () { $(id).querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); }); fn(); });
    });
  }
  function num(id, def) { var v = parseFloat($(id).value); return isNaN(v) ? def : v; }

  /* --- Aire y autonomía --- */
  function renderAire() {
    $('calc-aire').innerHTML =
      '<div class="calc-card"><div class="calc-head aire"><h3>Aire y autonomía</h3><p>Cuánto tiempo te alcanza el tanque a una profundidad dada.</p></div>' +
      '<div class="calc-body">' +
        '<div class="note">Es una referencia. El consumo real cambia con el frío, el esfuerzo y los nervios. Planifica siempre con margen.</div>' +
        '<div class="crow"><label>Tanque</label>' + pills('a-tanque', [{ v: 10, t: '10 L' }, { v: 12, t: '12 L' }, { v: 15, t: '15 L' }], 12) + '</div>' +
        '<div class="two">' +
          '<div class="crow"><label for="a-pini">Presión inicial <small>(bar)</small></label><input id="a-pini" type="number" value="200" min="50" max="300"></div>' +
          '<div class="crow"><label for="a-pres">Reserva <small>(bar)</small></label><input id="a-pres" type="number" value="50" min="0" max="150"></div>' +
        '</div>' +
        '<div class="two">' +
          '<div class="crow"><label for="a-sac">Consumo en superficie <small>(L/min)</small></label><input id="a-sac" type="number" value="20" min="5" max="60"><div class="chint">Un buzo tranquilo gasta entre 15 y 25 L/min.</div></div>' +
          '<div class="crow"><label for="a-prof">Profundidad <small>(m)</small></label><input id="a-prof" type="number" value="18" min="0" max="60"></div>' +
        '</div>' +
        '<div class="cout" id="a-out"></div>' +
      '</div></div>';
    wirePills('a-tanque', calcAire);
    ['a-pini', 'a-pres', 'a-sac', 'a-prof'].forEach(function (id) { $(id).addEventListener('input', calcAire); });
    calcAire();
  }
  function calcAire() {
    var V = parseFloat(pillValue('a-tanque')), pini = num('a-pini', 200), pres = num('a-pres', 50), sac = num('a-sac', 20), prof = num('a-prof', 18);
    var ata = 1 + prof / 10;
    var litros = Math.max(0, pini - pres) * V;
    var consumoProf = sac * ata;
    var minutos = consumoProf > 0 ? litros / consumoProf : 0;
    var barMin = (sac * ata) / V;
    var alerta = minutos < 15;
    $('a-out').innerHTML =
      '<div class="cres"><span class="lbl">Presión a esa profundidad</span><span class="val">' + nf(ata, 1) + ' ATA</span></div>' +
      '<div class="cres"><span class="lbl">Aire utilizable (hasta la reserva)</span><span class="val">' + nf(litros, 0) + ' L</span></div>' +
      '<div class="cres"><span class="lbl">Consumo a ' + nf(prof, 0) + ' m</span><span class="val">' + nf(consumoProf, 0) + ' L/min</span></div>' +
      '<div class="cres"><span class="lbl">El manómetro baja</span><span class="val">' + nf(barMin, 1) + ' bar/min</span></div>' +
      '<div class="ctotal' + (alerta ? ' alerta' : '') + '"><div class="lbl">Autonomía estimada a ' + nf(prof, 0) + ' m</div><div class="val">' + nf(minutos, 0) + ' min</div></div>' +
      '<div class="cnota">El cálculo no considera los límites sin descompresión ni el ascenso. Revisa también tu computador o la tabla antes de fijar el tiempo de fondo.</div>';
  }

  /* --- Presión y profundidad --- */
  function renderPresion() {
    $('calc-presion').innerHTML =
      '<div class="calc-card"><div class="calc-head presion"><h3>Presión y profundidad</h3><p>Presión, volumen del aire y oxígeno según la profundidad y la mezcla.</p></div>' +
      '<div class="calc-body">' +
        '<div class="crow"><label>Tipo de agua</label>' + pills('p-agua', [{ v: 10, t: 'Mar' }, { v: 10.3, t: 'Dulce (lago)' }], 10) + '</div>' +
        '<div class="two">' +
          '<div class="crow"><label for="p-prof">Profundidad <small>(m)</small></label><input id="p-prof" type="number" value="20" min="0" max="100"></div>' +
          '<div class="crow"><label for="p-o2">Oxígeno en la mezcla <small>(%)</small></label><input id="p-o2" type="number" value="21" min="21" max="40"><div class="chint">Aire = 21 %. Nitrox típico = 32 % o 36 %.</div></div>' +
        '</div>' +
        '<div class="cout" id="p-out"></div>' +
      '</div></div>';
    wirePills('p-agua', calcPresion);
    ['p-prof', 'p-o2'].forEach(function (id) { $(id).addEventListener('input', calcPresion); });
    calcPresion();
  }
  function calcPresion() {
    var mPorAtm = parseFloat(pillValue('p-agua')), prof = num('p-prof', 20), o2 = num('p-o2', 21) / 100;
    var ata = 1 + prof / mPorAtm;
    var ppo2 = ata * o2;
    var mod14 = (1.4 / o2 - 1) * mPorAtm, mod16 = (1.6 / o2 - 1) * mPorAtm;
    var alerta = ppo2 > 1.4;
    $('p-out').innerHTML =
      '<div class="cres"><span class="lbl">Presión absoluta</span><span class="val">' + nf(ata, 2) + ' ATA</span></div>' +
      '<div class="cres"><span class="lbl">Volumen del aire respecto a superficie</span><span class="val">1/' + nf(ata, 1) + '</span></div>' +
      '<div class="cres"><span class="lbl">Densidad del aire</span><span class="val">x' + nf(ata, 1) + '</span></div>' +
      '<div class="cres"><span class="lbl">Profundidad máxima de la mezcla (PO₂ 1,4)</span><span class="val">' + nf(mod14, 0) + ' m</span></div>' +
      '<div class="cres"><span class="lbl">Límite de contingencia (PO₂ 1,6)</span><span class="val">' + nf(mod16, 0) + ' m</span></div>' +
      '<div class="ctotal' + (alerta ? ' alerta' : '') + '"><div class="lbl">Presión parcial de oxígeno a ' + nf(prof, 0) + ' m</div><div class="val">' + nf(ppo2, 2) + ' ATA</div></div>' +
      (alerta ? '<div class="cnota"><b>Supera el límite recomendado de 1,4.</b> Con esta mezcla no debes bucear a esa profundidad.</div>' :
        '<div class="cnota">Con aire, la PO₂ llega a 1,4 cerca de los 57 m, mucho más allá del límite recreativo de 40 m. Con nitrox el límite de profundidad lo marca la mezcla.</div>');
  }

  /* --- Lastre --- */
  function renderLastre() {
    $('calc-lastre').innerHTML =
      '<div class="calc-card"><div class="calc-head lastre"><h3>Lastre</h3><p>Un punto de partida para el peso. El ajuste fino se hace en el agua.</p></div>' +
      '<div class="calc-body">' +
        '<div class="note">Regla que usamos en los cursos iniciales. Compruébala siempre con la prueba de flotabilidad: con el chaleco vacío y una inspiración normal, debes flotar a la altura de los ojos.</div>' +
        '<div class="crow"><label for="l-peso">Tu peso <small>(kg)</small></label><input id="l-peso" type="number" value="75" min="30" max="150"></div>' +
        '<div class="crow"><label>Traje</label>' + pills('l-traje', [{ v: 'corto', t: 'Corto / 3 mm' }, { v: '5', t: '5 mm' }, { v: '7', t: '7 mm + capucha' }, { v: 'seco', t: 'Seco' }], '7') + '</div>' +
        '<div class="crow"><label>Agua</label>' + pills('l-agua', [{ v: 'mar', t: 'Mar' }, { v: 'dulce', t: 'Dulce (lago)' }], 'mar') + '</div>' +
        '<div class="crow"><label>Tanque</label>' + pills('l-tanque', [{ v: 'acero', t: 'Acero' }, { v: 'aluminio', t: 'Aluminio' }], 'acero') + '</div>' +
        '<div class="cout" id="l-out"></div>' +
      '</div></div>';
    ['l-traje', 'l-agua', 'l-tanque'].forEach(function (id) { wirePills(id, calcLastre); });
    $('l-peso').addEventListener('input', calcLastre);
    calcLastre();
  }
  function calcLastre() {
    var peso = num('l-peso', 75), traje = pillValue('l-traje'), agua = pillValue('l-agua'), tanque = pillValue('l-tanque');
    // Base: traje 5 mm en el mar con tanque de acero ≈ 8 % del peso corporal.
    var base = peso * 0.08;
    var ajTraje = traje === 'corto' ? -2 : traje === '7' ? 2 : traje === 'seco' ? 4 : 0;
    var ajAgua = agua === 'dulce' ? -(peso * 0.025) : 0;
    var ajTanque = tanque === 'aluminio' ? 2 : 0;
    var total = Math.max(0, base + ajTraje + ajAgua + ajTanque);
    var redondo = Math.round(total * 2) / 2;
    $('l-out').innerHTML =
      '<div class="cres"><span class="lbl">Base (8 % del peso)</span><span class="val">' + nf(base, 1) + ' kg</span></div>' +
      '<div class="cres"><span class="lbl">Ajuste por traje</span><span class="val">' + (ajTraje >= 0 ? '+' : '') + nf(ajTraje, 1) + ' kg</span></div>' +
      '<div class="cres"><span class="lbl">Ajuste por agua dulce</span><span class="val">' + nf(ajAgua, 1) + ' kg</span></div>' +
      '<div class="cres"><span class="lbl">Ajuste por tanque</span><span class="val">+' + nf(ajTanque, 1) + ' kg</span></div>' +
      '<div class="ctotal"><div class="lbl">Lastre de partida</div><div class="val">' + nf(redondo, 1) + ' kg</div></div>' +
      '<div class="cnota">Prueba en el agua y ajusta de a 1 kg. Con el tanque casi vacío, al final de la inmersión, debes poder mantener la parada de seguridad a 5 m sin esfuerzo.</div>';
  }

  /* ================= CONTACTO Y PIE ================= */
  function renderContacto() {
    var filas = [
      ['pin', 'Dirección', '<a href="' + esc(E.mapaLink) + '" target="_blank" rel="noopener">' + esc(E.direccion) + '</a>'],
      ['clock', 'Horario', esc(E.horario)],
      ['wa', 'WhatsApp', '<a href="' + waGeneral + '" target="_blank" rel="noopener">' + esc(E.telefono) + '</a>'],
      ['mail', 'Correo', '<a href="mailto:' + esc(E.correo) + '">' + esc(E.correo) + '</a>'],
      ['ig', 'Instagram', '<a href="' + esc(E.instagram) + '" target="_blank" rel="noopener">' + esc(sinHttp(E.instagram)) + '</a>'],
      ['fb', 'Facebook', '<a href="' + esc(E.facebook) + '" target="_blank" rel="noopener">' + esc(sinHttp(E.facebook)) + '</a>']
    ];
    $('ct-datos').innerHTML = filas.map(function (f) {
      return '<div class="row">' + icon(f[0]) + '<div><b>' + f[1] + '</b>' + f[2] + '</div></div>';
    }).join('');

    $('foot-contacto').innerHTML = '<h4>Contacto</h4>' +
      '<div class="row">' + icon('pin') + '<a href="' + esc(E.mapaLink) + '" target="_blank" rel="noopener">' + esc(E.direccion) + '</a></div>' +
      '<div class="row">' + icon('phone') + '<a href="' + waGeneral + '" target="_blank" rel="noopener">' + esc(E.telefono) + '</a></div>' +
      '<div class="row">' + icon('mail') + '<a href="mailto:' + esc(E.correo) + '">' + esc(E.correo) + '</a></div>' +
      '<div class="row">' + icon('clock') + '<span>' + esc(E.horario) + '</span></div>';

    var sel = $('f-interes');
    sel.innerHTML = '<option value="Información general">Información general</option>' +
      CURSOS.map(function (c) { return '<option value="' + esc(c.nombre) + '">' + esc(c.nombre) + '</option>'; }).join('') +
      '<option value="Salida guiada">Salida guiada para buzos certificados</option>';

    $('mapa').innerHTML = E.mapaEmbed
      ? '<iframe src="' + esc(E.mapaEmbed) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Mapa"></iframe>'
      : '<div class="mapa-vacio">Aquí irá el mapa. En Google Maps busca la dirección, elige Compartir → Insertar un mapa y pega el enlace en datos.js.</div>';

    function mensaje() {
      var nombre = $('f-nombre').value.trim();
      return 'Hola' + (nombre ? ', soy ' + nombre : '') + '. Me interesa: ' + sel.value + '.' +
        ($('f-msg').value.trim() ? '\n' + $('f-msg').value.trim() : '');
    }
    function actualizarEnlaces() {
      $('f-wa').href = waLink(mensaje());
      $('f-mail').href = 'mailto:' + E.correo + '?subject=' + encodeURIComponent('Consulta: ' + sel.value) + '&body=' + encodeURIComponent(mensaje());
    }
    $('ct-form').addEventListener('input', actualizarEnlaces);
    $('ct-form').addEventListener('submit', function (e) { e.preventDefault(); });
    actualizarEnlaces();
  }

  /* ================= arranque ================= */
  renderInicio();
  renderCursos();
  renderRecursos();
  renderAire();
  renderPresion();
  renderLastre();
  renderContacto();
})();
