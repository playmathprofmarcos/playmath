// Genera las páginas estáticas del sitio PlayMath.
// Uso: node herramientas/construir.mjs [--vista-previa] [--salida carpeta]
//   --vista-previa: los enlaces terminan en «index.html» para poder navegar sin servidor.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import crypto from 'node:crypto';
import { ZONAS, GRADOS, PALABRAS } from './datos-1ro.mjs';
import * as T1 from './temas/que-se-resuelve-primero.mjs';
import * as T2 from './temas/multiplicar-a-lo-grande.mjs';
import { mat, nwEcuaciones, prepararPregunta, prepararNiveles } from './formato.mjs';

// Nombre PlayMath con letras de juego: «Play» redondeada y «MATH» de colores. El texto real va oculto para lectores de pantalla.
const NOMBRE_MARCA = '<span class="sr-only">PlayMath</span><span class="logo-texto" aria-hidden="true"><span class="m-play">Play</span><span class="m-math"><i>M</i><i>A</i><i>T</i><i>H</i></span></span>';

// Versión corta de cada archivo para que el navegador no use una copia vieja al publicar cambios.
const RAIZ_VER = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const ver = (rel) => '?v=' + crypto.createHash('sha1').update(fs.readFileSync(path.join(RAIZ_VER, rel))).digest('hex').slice(0, 8);

// Temas ya publicados (con contenido completo y verificado).
const TEMAS_LISTOS = [
  { zona: 'aritmetica', modulo: T1, n: 1, siguiente: 'Multiplicar a lo grande' },
  { zona: 'aritmetica', modulo: T2, n: 2, siguiente: 'Pistas para saber si se divide' },
];
for (const t of TEMAS_LISTOS) {
  const z = ZONAS.find((x) => x.slug === t.zona);
  const tema = z.unidades.flatMap((u) => u.temas).find((x) => x.titulo === t.modulo.TEMA.titulo);
  if (!tema) throw new Error('Tema no encontrado en la lista: ' + t.modulo.TEMA.titulo);
  tema.ruta = `1ro/${z.slug}/${t.modulo.TEMA.slug}/`;
  tema.palabras = t.modulo.TEMA.palabras || [];
}

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const VISTA = args.includes('--vista-previa');
const iSalida = args.indexOf('--salida');
const SALIDA = iSalida >= 0 ? path.resolve(args[iSalida + 1]) : RAIZ;

const URL_SITIO = 'https://playmathprofmarcos.github.io/playmath/';
const WHATSAPP = '51906765248';
const wa = (msg) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
const REDES = [
  { nombre: 'YouTube', url: 'https://youtube.com/@playmath-facil' },
  { nombre: 'Instagram', url: 'https://instagram.com/playmathprofmarcos' },
  { nombre: 'TikTok', url: 'https://www.tiktok.com/@playmathprofmarcos333' },
];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Enlace relativo desde una página (ruta de carpeta, p. ej. '1ro/aritmetica/') a otra.
function enlace(desde, hacia) {
  const prof = desde.split('/').filter(Boolean).length;
  const pre = '../'.repeat(prof);
  let destino = pre + hacia;
  if (hacia === '' || hacia.endsWith('/')) {
    if (VISTA) destino += 'index.html';
    else if (destino === '') destino = './';
  }
  return destino;
}
const recurso = (desde, archivo) => '../'.repeat(desde.split('/').filter(Boolean).length) + archivo;

const MENU = [
  { ruta: 'mi-progreso/', texto: 'Mi progreso' },
  { ruta: 'material-completo/', texto: 'Material completo' },
  { ruta: 'para-padres/', texto: 'Para padres' },
  { ruta: 'quien-soy/', texto: 'Quién soy' },
];

function pagina({ ruta, titulo, descripcion, cuerpo, migas = [] }) {
  const r = (a) => recurso(ruta, a);
  const e = (h) => enlace(ruta, h);
  const actual = (destino) => (ruta === destino || (destino && ruta.startsWith(destino) && destino !== '1ro/')) ? ' aria-current="page"' : '';
  const pronto = '<span class="pronto" aria-hidden="true">pronto</span><span class="sr-only"> (próximamente)</span>';
  const items = MENU.map((m) => `<li><a href="${e(m.ruta)}"${actual(m.ruta)}>${m.texto}</a></li>`).join('');
  const grados = GRADOS.map((g) => g.activo
    ? `<li><a href="${e(g.slug + '/')}"${ruta === g.slug + '/' ? ' aria-current="page"' : ''}>${g.corto === 'Pre' ? 'Pre' : g.corto + '<span class="sufijo"> sec.</span>'}</a></li>`
    : `<li><span class="inactivo">${g.corto === 'Pre' ? 'Pre' : g.corto + '<span class="sufijo"> sec.</span>'}${pronto}</span></li>`).join('');
  const conTemas = new Set(TEMAS_LISTOS.map((t) => t.zona));
  const zonas = ZONAS.map((z) => `<li><a href="${e('1ro/' + z.slug + '/')}"${actual('1ro/' + z.slug + '/')}>${z.nombre}${conTemas.has(z.slug) ? '' : pronto}</a></li>`).join('');
  const tituloCompleto = (ruta === '' && titulo === 'Inicio') ? 'PlayMath · Biblioteca virtual de matemática' : `${titulo} · PlayMath`;
  const htmlMigas = migas.length ? `<nav class="migas" aria-label="Estás en"><ol>${migas.map((m, i) =>
    i === migas.length - 1 ? `<li aria-current="page">${esc(m.texto)}</li>` : `<li><a href="${e(m.ruta)}">${esc(m.texto)}</a></li>`).join('')}</ol></nav>` : '';
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(tituloCompleto)}</title>
<meta name="description" content="${esc(descripcion)}">
<meta name="theme-color" content="#FFD400">
<link rel="canonical" href="${URL_SITIO}${ruta}">
<link rel="icon" type="image/png" href="${r('assets/img/favicon-64.png')}">
<link rel="apple-touch-icon" href="${r('assets/img/icono-180.png')}">
<meta property="og:type" content="website">
<meta property="og:locale" content="es_PE">
<meta property="og:site_name" content="PlayMath">
<meta property="og:title" content="${esc(tituloCompleto)}">
<meta property="og:description" content="${esc(descripcion)}">
<meta property="og:url" content="${URL_SITIO}${ruta}">
<meta property="og:image" content="${URL_SITIO}assets/img/og-playmath.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="${r('assets/fuentes/nunito-900.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${r('assets/css/estilos.css')}${ver('assets/css/estilos.css')}">
<script src="${r('assets/js/playmath.js')}${ver('assets/js/playmath.js')}" defer></script>
</head>
<body>
<a class="saltar" href="#contenido">Saltar al contenido</a>
<header class="cabecera">
  <div class="contenedor">
    <a class="marca" href="${e('')}"><img src="${r('assets/img/logo-playmath-240.png')}" alt="" width="44" height="44">${NOMBRE_MARCA}</a>
    <div class="menu-principal">
      <nav class="franja franja-grados" aria-label="Grados"><ul>${grados}${items}</ul></nav>
      <nav class="franja franja-zonas" aria-label="Zonas de 1.° de secundaria"><ul>${zonas}</ul></nav>
    </div>
    <details class="menu-movil"><summary>Menú</summary><div class="menu-movil-panel">
      <p class="menu-grupo">Grados</p><ul class="menu-lista">${grados}</ul>
      <p class="menu-grupo">Zonas de 1.° de secundaria</p><ul class="menu-lista menu-zonas">${zonas}</ul>
      <p class="menu-grupo">Más</p><ul class="menu-lista">${items}</ul>
    </div></details>
  </div>
</header>
<main id="contenido">
${htmlMigas ? `<div class="contenedor">${htmlMigas}</div>` : ''}
${cuerpo}
</main>
<footer class="pie">
  <div class="contenedor">
    <p class="cierre">¡LA VIDA ES MARAVILLOSA!!!</p>
    <p class="firma">Prof. Marcos Vergara</p>
    <nav aria-label="Enlaces del pie"><ul>
      <li><a href="${e('quien-soy/')}">Quién soy</a></li>
      <li><a href="${e('para-padres/')}">Para padres</a></li>
      <li><a href="${e('material-completo/')}">Material completo</a></li>
      ${REDES.map((s) => `<li class="redes"><a href="${s.url}" rel="noopener" target="_blank">${s.nombre}</a></li>`).join('\n      ')}
    </ul></nav>
    <p class="legal">PlayMath no usa cuentas ni pide datos personales. Tu progreso se guarda solo en tu dispositivo.<br>© 2026 PlayMath · Prof. Marcos Vergara. Todo el contenido es original.</p>
  </div>
</footer>
</body>
</html>
`;
}

// ---------- Piezas ----------
const ICONOS = {
  reto: `<svg viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="29" r="19" fill="#FFD400" stroke="#1B2A6B" stroke-width="3"/><rect x="21" y="4" width="10" height="6" rx="2" fill="#1B2A6B"/><path d="M26 29 L26 17" stroke="#1B2A6B" stroke-width="3.5" stroke-linecap="round"/><path d="M26 29 L34 33" stroke="#B0136F" stroke-width="3.5" stroke-linecap="round"/><circle cx="26" cy="29" r="2.5" fill="#1B2A6B"/></svg>`,
  aprende: `<svg viewBox="0 0 52 52" aria-hidden="true"><path d="M5 12 C14 9 21 10 26 15 C31 10 38 9 47 12 V42 C38 39 31 40 26 45 C21 40 14 39 5 42 Z" fill="#7CC4FF" stroke="#1B2A6B" stroke-width="3" stroke-linejoin="round"/><path d="M26 15 V45" stroke="#1B2A6B" stroke-width="3"/><path d="M11 20 H20 M11 26 H20 M32 20 H41 M32 26 H41" stroke="#1B2A6B" stroke-width="2.5" stroke-linecap="round"/></svg>`,
  practica: `<svg viewBox="0 0 52 52" aria-hidden="true"><rect x="6" y="6" width="32" height="40" rx="5" fill="#FFFFFF" stroke="#1B2A6B" stroke-width="3"/><path d="M12 17 l4 4 l7 -8 M12 31 l4 4 l7 -8" stroke="#B0136F" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M44 14 L48 18 L32 40 L26 42 L28 36 Z" fill="#FFD400" stroke="#1B2A6B" stroke-width="2.5" stroke-linejoin="round"/></svg>`,
  esencial: `<svg viewBox="0 0 52 52" aria-hidden="true"><rect x="9" y="5" width="34" height="42" rx="5" fill="#FFF6C2" stroke="#1B2A6B" stroke-width="3"/><path d="M26 12 l3 6.2 6.8 .9 -5 4.7 1.3 6.7 -6.1 -3.3 -6.1 3.3 1.3 -6.7 -5 -4.7 6.8 -.9 Z" fill="#E0249A"/><path d="M16 37 H36 M16 42 H30" stroke="#1B2A6B" stroke-width="2.5" stroke-linecap="round"/></svg>`,
  candado: `<svg viewBox="0 0 52 52" aria-hidden="true"><path d="M16 23 V16 a10 10 0 0 1 20 0 V23" fill="none" stroke="#1B2A6B" stroke-width="4"/><rect x="9" y="23" width="34" height="24" rx="6" fill="#E0249A" stroke="#1B2A6B" stroke-width="3"/><circle cx="26" cy="33" r="3.5" fill="#FFFFFF"/><path d="M26 35 V40" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/></svg>`,
};

function medalla(tipo) {
  const c = { bronce: ['#CD7F32', '#A0602A'], plata: ['#C9D1DC', '#8E99A8'], oro: ['#FFD400', '#D9A800'] }[tipo];
  return `<svg viewBox="0 0 44 54" aria-hidden="true"><path d="M10 0 H20 L24 16 H14 Z" fill="#E0249A"/><path d="M34 0 H24 L20 16 H30 Z" fill="#7CC4FF"/><circle cx="22" cy="34" r="17" fill="${c[0]}" stroke="${c[1]}" stroke-width="3"/><path d="M22 23 l3.2 6.6 7.2 1 -5.2 5 1.3 7.2 -6.5 -3.4 -6.5 3.4 1.3 -7.2 -5.2 -5 7.2 -1 Z" fill="#FFFFFF" opacity=".9"/></svg>`;
}
const MEDALLAS = `<div class="medallas">${['bronce', 'plata', 'oro'].map((m) =>
  `<span class="medalla">${medalla(m)}${{ bronce: 'Bronce', plata: 'Plata', oro: 'Oro' }[m]}</span>`).join('')}</div>`;

const etiquetaEstado = (estado) => estado === 'preparacion'
  ? '<span class="etiqueta etiqueta-preparacion">En preparación</span>'
  : '<span class="etiqueta etiqueta-pronto">Próximamente</span>';

function tarjetaTema(tema, n, estado, href) {
  const etiquetas = (tema.nivelMas ? '<span class="etiqueta etiqueta-nivel" title="Tema de ampliación: va más allá del programa oficial de 1.°">Nivel +</span>' : '')
    + (href ? '<span class="etiqueta etiqueta-disponible">Disponible</span>' : '');
  const dentro = `<span class="titulo-playmath"><span class="num">${n}.</span>${esc(tema.titulo)}</span>
  <span class="nombre-formal">${esc(tema.formal)}</span>
  ${etiquetas ? `<div class="etiquetas">${etiquetas}</div>` : ''}`;
  if (href) return `<li><a class="tema tema-enlace" href="${href}">${dentro}</a></li>`;
  return `<li class="tema${estado === 'proximamente' ? ' pronto' : ''}">${dentro}</li>`;
}

// ---------- Páginas ----------
const paginas = [];

// Inicio
{
  const ruta = '';
  const e = (h) => enlace(ruta, h);
  const grados = GRADOS.map((g) => g.activo
    ? `<a class="tarjeta grado activo" href="${e(g.slug + '/')}"><span class="numero">${g.corto}</span><strong>${g.corto === 'Pre' ? 'Pre' : 'de secundaria'}</strong><br><span>¡Empieza aquí!</span></a>`
    : `<div class="tarjeta grado inactiva"><span class="numero">${g.corto}</span><strong>${g.corto === 'Pre' ? '&nbsp;' : 'de secundaria'}</strong><br><span class="etiqueta etiqueta-pronto">Próximamente</span></div>`).join('\n');
  const cuerpo = `
<section class="portada">
  <div class="contenedor">
    <div>
      <h1 class="h1-marca">${NOMBRE_MARCA}</h1>
      <p class="bajada">Biblioteca virtual de matemática del Prof. Marcos Vergara</p>
      <p>Explicaciones claras, retos y práctica para que aprender matemática deje de dar miedo. Sin cuentas y sin registro: entras y aprendes.</p>
      <div class="botones"><a class="boton boton-principal" href="${e('1ro/')}">Entrar a 1.° de secundaria</a><a class="boton boton-secundario" href="${e('para-padres/')}">Información para padres</a></div>
      <p id="continuar" class="aviso aviso-amarillo" hidden>Sigue donde te quedaste: <a href="#">tema</a></p>
    </div>
    <img class="ilustracion" src="${recurso(ruta, 'assets/img/leon-bienvenida.png')}" alt="Leoncito de PlayMath rodeado de números" width="340" height="340">
  </div>
</section>
<section class="seccion"><div class="contenedor">
  <h2 id="titulo-buscador">Busca un tema</h2>
  <div class="buscador" id="buscador" hidden>
    <input type="search" id="buscar" autocomplete="off" aria-labelledby="titulo-buscador" aria-describedby="ayuda-buscar" aria-controls="resultados-buscar">
    <p id="ayuda-buscar">Por ejemplo: raíz cuadrada, potencias o paréntesis. No importa si se te va una tilde o una letra.</p>
    <div id="resultados-buscar" aria-live="polite"></div>
  </div>
  <noscript><p>Para usar el buscador, activa JavaScript en tu navegador.</p></noscript>
</div></section>
<section class="seccion"><div class="contenedor">
  <h2>Elige tu grado</h2>
  <div class="rejilla rejilla-grados">
${grados}
  </div>
</div></section>
<section class="seccion"><div class="contenedor">
  <h2>¿Cómo se aprende en PlayMath?</h2>
  <p class="intro">Cada tema tiene cuatro partes. El Reto, Aprende y el nivel Bronce de Practica son siempre gratis.</p>
  <div class="rejilla">
    <div class="tarjeta paso">${ICONOS.reto}<div><h3>Reto 10 s</h3><p>Una pregunta rápida para despertar tu curiosidad.</p></div></div>
    <div class="tarjeta paso">${ICONOS.aprende}<div><h3>Aprende</h3><p>La explicación completa, con ejemplos resueltos paso a paso.</p></div></div>
    <div class="tarjeta paso">${ICONOS.practica}<div><h3>Practica</h3><p>Ejercicios interactivos con pistas y soluciones.</p></div></div>
    <div class="tarjeta paso">${ICONOS.candado}<div><h3>Material completo</h3><p>Fichas, solucionario, evaluaciones, videos y problemas avanzados.</p><span class="candado-texto">Con código de acceso</span></div></div>
  </div>
</div></section>
<section class="seccion"><div class="contenedor">
  <h2>Gana medallas practicando</h2>
  <p class="intro">En Practica hay tres niveles. Con 8 o más respuestas correctas de 10, ganas la medalla del nivel. Tus medallas se guardan solo en este dispositivo.</p>
  ${MEDALLAS}
</div></section>
<section class="seccion"><div class="contenedor">
  <div class="tarjeta franja-celeste">
    <h2>Hola, soy el Prof. Marcos Vergara</h2>
    <p>Docente especialista en Pedagogía Matemática, con más de 25 años de experiencia enseñando en primaria y secundaria. Creo que la matemática se aprende mejor jugando, y por eso nació PlayMath.</p>
    <p style="margin:0"><a href="${e('quien-soy/')}">Conoce más sobre mí</a></p>
  </div>
</div></section>
<script type="application/json" id="datos-buscador">${JSON.stringify(ZONAS.flatMap((z) => z.unidades.flatMap((u) => u.temas.map((t) => ({ t: t.titulo, f: t.formal, z: z.nombre, u: e(t.ruta || `1ro/${z.slug}/`), d: !!t.ruta, p: [...(t.palabras || []), ...(PALABRAS[t.titulo] || [])] }))))).replace(/</g, '\\u003c')}</script>
<script src="${recurso(ruta, 'assets/js/buscador.js')}${ver('assets/js/buscador.js')}" defer></script>`;
  paginas.push({ ruta, html: pagina({ ruta, titulo: 'Inicio', descripcion: 'PlayMath, biblioteca virtual de matemática del Prof. Marcos Vergara: retos, explicaciones y práctica gratis para secundaria. Sin cuentas ni registro.', cuerpo }) });
}

// Grado 1.°
{
  const ruta = '1ro/';
  const e = (h) => enlace(ruta, h);
  const zonas = ZONAS.map((z) => {
    const total = z.unidades.reduce((a, u) => a + u.temas.length, 0);
    let estado;
    if (z.especial === 'trigonometria') estado = '<span class="etiqueta etiqueta-pronto">Desde 3.°</span>';
    else if (z.unidades.some((u) => u.temas.some((t) => t.ruta))) {
      const k = z.unidades.flatMap((u) => u.temas).filter((t) => t.ruta).length;
      estado = `<span class="etiqueta etiqueta-disponible">${k === 1 ? '1 tema disponible' : k + ' temas disponibles'}</span>`;
    }
    else if (z.unidades.some((u) => u.estado === 'preparacion')) estado = '<span class="etiqueta etiqueta-preparacion">Unidad 1 en preparación</span>';
    else estado = '<span class="etiqueta etiqueta-pronto">Próximamente</span>';
    const cuenta = total ? `<p>${total} temas · ${esc(z.lema)}</p>` : `<p>${esc(z.lema)}</p>`;
    return `<a class="tarjeta franja-${z.color}" href="${e('1ro/' + z.slug + '/')}"><h3>${esc(z.nombre)}</h3>${cuenta}<div class="etiquetas">${estado}</div></a>`;
  }).join('\n');
  const cuerpo = `
<section class="seccion"><div class="contenedor">
  <h1>1.° de secundaria</h1>
  <p class="intro">Elige una zona. Primero llega la Unidad 1 de Aritmética; las demás zonas ya muestran sus temas y se irán abriendo por etapas.</p>
  <div class="rejilla rejilla-zonas">
${zonas}
  </div>
  <div class="aviso"><p><strong>¿Qué significa «Nivel +»?</strong> Marca los temas de ampliación, que van más allá del programa oficial del grado. <a href="${e('para-padres/')}">Más información</a></p></div>
</div></section>`;
  paginas.push({ ruta, html: pagina({ ruta, titulo: '1.° de secundaria', descripcion: 'Matemática de 1.° de secundaria en PlayMath: Aritmética, Álgebra, Geometría, Estadística y probabilidad, y Razonamiento Matemático.', cuerpo, migas: [{ ruta: '', texto: 'Inicio' }, { ruta, texto: '1.° de secundaria' }] }) });
}

// Zonas
for (const z of ZONAS) {
  const ruta = `1ro/${z.slug}/`;
  const e = (h) => enlace(ruta, h);
  let cuerpo;
  if (z.especial === 'trigonometria') {
    cuerpo = `
<section class="seccion"><div class="contenedor">
  <h1>Trigonometría</h1>
  <div class="tarjeta trigo">
    <img src="${recurso(ruta, 'assets/img/leon-trigonometria.png')}" alt="Leoncito de PlayMath junto a un ángulo" width="220" height="220">
    <div>
      <h2>Trigonometría llega desde 3.° de secundaria. ¡Próximamente!</h2>
      <p>En 1.° puedes prepararte desde ahora con dos temas de Geometría: «Abrir y medir» (ángulos) y «Tres lados, mil formas» (triángulos).</p>
      <div class="botones"><a class="boton boton-principal" href="${e('1ro/geometria/')}">Prepárate desde ahora</a></div>
    </div>
  </div>
</div></section>`;
  } else {
    let n = 0;
    const unidades = z.unidades.map((u) => {
      const temas = u.temas.map((t) => tarjetaTema(t, ++n, u.estado, t.ruta ? e(t.ruta) : null)).join('\n');
      const cab = u.nombre ? `<div class="unidad-cabecera"><h2>${esc(u.nombre)}</h2>${etiquetaEstado(u.estado)}</div>` : '';
      return `<div class="unidad">${cab}<ul class="lista-temas">\n${temas}\n</ul></div>`;
    }).join('\n');
    const introZona = `<p class="intro">${esc(z.lema)}</p>`;
    const nota = z.slug === 'aritmetica'
      ? '<div class="aviso aviso-amarillo"><p>¡Ya puedes estudiar los dos primeros temas de la <strong>Unidad 1</strong>! Los otros cuatro están en preparación y las Unidades 2 a 4 llegan después.</p></div>'
      : '<div class="aviso"><p>Esta zona se abrirá en una próxima etapa. Ya puedes ver los temas que tendrá.</p></div>';
    cuerpo = `
<section class="seccion"><div class="contenedor">
  <h1>${esc(z.nombre)}</h1>
  ${introZona}
  ${nota}
  ${unidades}
</div></section>`;
  }
  paginas.push({ ruta, html: pagina({ ruta, titulo: `${z.nombre} · 1.° de secundaria`, descripcion: `${z.nombre} para 1.° de secundaria en PlayMath. ${z.lema}`, cuerpo,
    migas: [{ ruta: '', texto: 'Inicio' }, { ruta: '1ro/', texto: '1.° de secundaria' }, { ruta, texto: z.nombre }] }) });
}

// Páginas de tema
const DESC_NIVELES = {
  bronce: 'Dos o tres operaciones, sin signos de agrupación.',
  plata: 'Con paréntesis y corchetes.',
  oro: 'Llaves, expresiones largas y problemas de la vida diaria.',
};
for (const t of TEMAS_LISTOS) {
  const M = t.modulo;
  const z = ZONAS.find((x) => x.slug === t.zona);
  const ruta = `1ro/${z.slug}/${M.TEMA.slug}/`;
  const e = (h) => enlace(ruta, h);
  const datosJs = {
    tema: { id: M.TEMA.id, titulo: M.TEMA.titulo, url: ruta },
    retos: M.RETOS.map((r) => ({ pregunta: mat(r.pregunta), opciones: r.opciones.map(mat), correcta: r.correcta, explicacion: prepararPregunta({ solucion: r.explicacion }).solucion })),
    practica: prepararNiveles(M.PRACTICA, M.FIGURAS),
    medallas: { bronce: medalla('bronce'), plata: medalla('plata'), oro: medalla('oro') },
    descripcionNiveles: M.DESC_NIVELES || DESC_NIVELES,
    celebracion: { bronce: recurso(ruta, 'assets/img/leon-medalla-bronce.png'), plata: recurso(ruta, 'assets/img/leon-medalla-plata.png'), oro: recurso(ruta, 'assets/img/leon-medalla-oro.png'), reto: recurso(ruta, 'assets/img/leon-reto-logrado.png') },
  };
  if (M.CON_CODIGO) {
    // Los niveles con código van cifrados; sin el código no se pueden leer.
    const archivo = path.join(RAIZ, 'herramientas/temas', `${M.TEMA.slug}.cifrado.json`);
    datosJs.conCodigo = { niveles: M.CON_CODIGO.niveles, unidad: M.CON_CODIGO.unidad, info: e('material-completo/'), cifrado: JSON.parse(fs.readFileSync(archivo, 'utf8')) };
  }
  const siguiente = ZONAS.flatMap((x) => x.unidades.flatMap((u) => u.temas)).find((x) => x.titulo === t.siguiente);
  const json = JSON.stringify(datosJs).replace(/</g, '\\u003c');
  const indice = [...M.APRENDE.matchAll(/<h3 id="([^"]+)">([^<]+)<\/h3>/g)].map((m) => `<li><a href="#${m[1]}">${m[2]}</a></li>`).join('');
  const cuerpo = `
<div class="contenedor">
  <header class="tema-cabecera">
    <p class="antetitulo">Aritmética · Unidad 1 · Tema ${t.n}</p>
    <h1 class="titulo-tema">${esc(M.TEMA.titulo)}</h1>
    <p class="nombre-formal-grande">${esc(M.TEMA.formal)}</p>
    <nav class="secciones-tema" aria-label="Partes del tema"><ul>
      <li><a href="#reto">${ICONOS.reto}Reto 10 s</a></li>
      <li><a href="#aprende">${ICONOS.aprende}Aprende</a></li>
      <li><a href="#practica">${ICONOS.practica}Practica</a></li>
${M.ESENCIAL ? `      <li><a href="#esencial">${ICONOS.esencial}Lo esencial</a></li>
` : ''}      <li><a href="#material">${ICONOS.candado}Material completo</a></li>
    </ul></nav>
  </header>

  <section id="reto" class="parte">
    <h2>Reto 10 s</h2>
    <div class="reto-caja" id="reto-juego"><noscript><p>Para jugar el Reto 10 s, activa JavaScript en tu navegador.</p></noscript></div>
  </section>

  <section id="aprende" class="parte">
    <h2>Aprende</h2>
    <nav class="indice-aprende" aria-label="En esta sección"><p>En esta sección:</p><ul>${indice}</ul></nav>
    <div class="contenido-aprende">${mat(M.APRENDE)}</div>
  </section>

  <section id="practica" class="parte">
    <h2>Practica</h2>
    <p class="intro">Elige un nivel. Cada ronda tiene 10 preguntas. Si te equivocas, verás una pista y podrás intentarlo otra vez. Con ${8} o más aciertos al primer intento ganas la medalla.</p>
    <div id="practica-juego"><noscript><p>Para practicar, activa JavaScript en tu navegador.</p></noscript></div>
  </section>

${M.ESENCIAL ? `  <section id="esencial" class="parte">
    <h2>Lo esencial</h2>
    <p class="intro">Todo el tema en una sola hoja, para el estudiante, la familia y el docente.</p>
    <div class="esencial">${mat(M.ESENCIAL)}</div>
    <p class="esencial-descarga"><a class="boton boton-principal" href="${recurso(ruta, `assets/descargas/lo-esencial-${M.TEMA.slug}.pdf`)}" download>Descargar «Lo esencial» (PDF)</a></p>
  </section>

` : ''}  <section id="material" class="parte">
    <h2>Material completo</h2>
    <div class="tarjeta material-bloqueado">
      ${ICONOS.candado}
      <div>
        <p><strong>Para ir más lejos:</strong> ficha interactiva, ficha imprimible en PDF, solucionario, prueba diagnóstica, evaluación, video y problemas avanzados.</p>
        <p>Estará disponible cuando la Unidad 1 esté completa.</p>
        <a href="${e('material-completo/')}">Cómo obtener el Material completo</a>
      </div>
    </div>
  </section>

  <nav class="tema-navegacion" aria-label="Otros temas">
    <a class="boton boton-secundario" href="${e('1ro/' + z.slug + '/')}">Volver a ${esc(z.nombre)}</a>
    <p>Siguiente tema: ${siguiente?.ruta ? `<a href="${e(siguiente.ruta)}">${esc(t.siguiente)}</a>` : `<strong>${esc(t.siguiente)}</strong> <span class="etiqueta etiqueta-preparacion">En preparación</span>`}</p>
  </nav>
</div>
<script type="application/json" id="datos-tema">${json}</script>
<script src="${recurso(ruta, 'assets/js/tema.js')}${ver('assets/js/tema.js')}" defer></script>`;
  paginas.push({ ruta, html: pagina({ ruta, titulo: `${M.TEMA.titulo} ${M.TEMA.formal}`, descripcion: M.TEMA.descripcion, cuerpo,
    migas: [{ ruta: '', texto: 'Inicio' }, { ruta: '1ro/', texto: '1.° de secundaria' }, { ruta: `1ro/${z.slug}/`, texto: z.nombre }, { ruta, texto: M.TEMA.titulo }] }) });
}

// Mi progreso
{
  const ruta = 'mi-progreso/';
  const e = (h) => enlace(ruta, h);
  const cuerpo = `
<section class="seccion"><div class="contenedor texto">
  <h1>Mi progreso</h1>
  <p class="intro">Aquí verás los temas que visitaste y las medallas que ganaste. Todo se guarda solo en este dispositivo y en este navegador: no hay cuentas ni se envía nada por internet.</p>
  ${MEDALLAS}
  <div id="progreso-vacio" class="aviso aviso-amarillo" hidden><p>Todavía no tienes medallas. Cuando se abra la Unidad 1 de Aritmética podrás empezar a ganarlas. <a href="${e('1ro/aritmetica/')}">Ver la Unidad 1</a></p></div>
  <div id="progreso-lista" hidden><h2>Tus temas</h2><ul class="lista-temas"></ul></div>
  <noscript><div class="aviso"><p>Para ver tu progreso, activa JavaScript en tu navegador.</p></div></noscript>
  <h2>Borrar mi progreso</h2>
  <p>Si este dispositivo lo usa otra persona, puedes borrar el progreso guardado.</p>
  <button type="button" class="boton boton-secundario" id="borrar-progreso">Borrar mi progreso</button>
  <div id="confirmar-borrado" class="aviso aviso-amarillo" hidden>
    <p><strong>¿Seguro?</strong> Se borrarán todas las medallas de este dispositivo.</p>
    <div class="botones"><button type="button" class="boton boton-principal" data-accion="si">Sí, borrar</button><button type="button" class="boton boton-secundario" data-accion="no">No, conservar</button></div>
  </div>
</div></section>`;
  paginas.push({ ruta, html: pagina({ ruta, titulo: 'Mi progreso', descripcion: 'Tus medallas de PlayMath, guardadas solo en tu dispositivo.', cuerpo, migas: [{ ruta: '', texto: 'Inicio' }, { ruta, texto: 'Mi progreso' }] }) });
}

// Material completo
{
  const ruta = 'material-completo/';
  const msg = 'Hola, Prof. Marcos. Quiero el Material completo de la Unidad 1 de 1.° de secundaria. Le envío mi comprobante de pago.';
  const cuerpo = `
<section class="seccion"><div class="contenedor texto">
  <h1 class="titulo-juego">Material completo</h1>
  <p class="intro">Reto 10 s, Aprende y el nivel Bronce de Practica son gratis en todos los temas. En «Multiplicar a lo grande», los niveles Plata y Oro se abren con el pago de colaboración, igual que el Material completo.</p>
  <h2>¿Qué trae cada tema?</h2>
  <ul>
    <li><strong>Ficha interactiva</strong> con corrección inmediata.</li>
    <li><strong>Ficha imprimible</strong> en PDF.</li>
    <li><strong>Solucionario</strong> paso a paso.</li>
    <li><strong>Prueba diagnóstica</strong> para saber desde dónde empezar.</li>
    <li><strong>Evaluación</strong> con clave de respuestas.</li>
    <li><strong>Video</strong> explicativo del Prof. Marcos Vergara.</li>
    <li><strong>Problemas avanzados</strong> tipo concurso, con solución.</li>
  </ul>
  <h2>¿Cómo se obtiene?</h2>
  <p>El material se vende por unidad, con precio en soles.</p>
  <div class="aviso aviso-amarillo"><p><strong>Precio de la Unidad 1:</strong> se anunciará cuando la unidad esté lista.</p></div>
  <ol>
    <li>Paga con Yape escaneando el código QR.</li>
    <li>Envía la captura de tu comprobante por WhatsApp al <strong>+51 906 765 248</strong>.</li>
    <li>Recibirás un <strong>código de acceso</strong> para abrir en el sitio los niveles y el material de la unidad.</li>
  </ol>
  <div class="cuadro-qr">Aquí irá el código QR de Yape</div>
  <p style="margin-top:18px"><a class="boton boton-whatsapp" href="${wa(msg)}" rel="noopener" target="_blank">Enviar comprobante por WhatsApp</a></p>
  <div class="aviso"><p><strong>Tu privacidad:</strong> el sitio no pide datos personales. El único contacto es el mensaje de WhatsApp que tú decides enviar.</p></div>
</div></section>`;
  paginas.push({ ruta, html: pagina({ ruta, titulo: 'Material completo', descripcion: 'Qué incluye el Material completo de PlayMath y cómo obtenerlo con Yape.', cuerpo, migas: [{ ruta: '', texto: 'Inicio' }, { ruta, texto: 'Material completo' }] }) });
}

// Para padres
{
  const ruta = 'para-padres/';
  const e = (h) => enlace(ruta, h);
  const cuerpo = `
<section class="seccion"><div class="contenedor texto">
  <h1>Para padres</h1>
  <p class="intro">PlayMath es una biblioteca virtual de matemática para secundaria creada por el Prof. Marcos Vergara. Su idea central es que la matemática se aprende mejor jugando.</p>
  <h2>¿Cómo está organizada?</h2>
  <p>Por grados (de 1.° a 5.° de secundaria y Pre) y, dentro de cada grado, por zonas: Aritmética, Álgebra, Geometría, Estadística y probabilidad, Razonamiento Matemático y Trigonometría. Cada zona se divide en unidades y temas.</p>
  <p>Cada tema tiene cuatro partes:</p>
  <ul>
    <li><strong>Reto 10 s:</strong> una pregunta rápida para despertar la curiosidad.</li>
    <li><strong>Aprende:</strong> la explicación completa y gratuita, con definición, propiedades, casos especiales, errores comunes y ejemplos resueltos.</li>
    <li><strong>Practica:</strong> ejercicios interactivos en tres niveles, con medallas de bronce, plata y oro. Bronce es gratis en todos los temas; en algunos temas, Plata y Oro se abren con un código.</li>
    <li><strong>Material completo:</strong> fichas, solucionario, evaluaciones, videos y problemas avanzados, con código de acceso. <a href="${e('material-completo/')}">Ver detalles</a></li>
  </ul>
  <h2>¿Qué significa la etiqueta «Nivel +»?</h2>
  <p>Marca los temas de ampliación: van más allá del programa oficial del grado. Son un plus para quien quiere avanzar o prepararse para concursos, y se pueden estudiar con calma.</p>
  <h2>Privacidad</h2>
  <ul>
    <li>No hay cuentas ni registro, y el sitio no pide datos personales.</li>
    <li>El sitio no usa cookies ni herramientas que sigan a los estudiantes.</li>
    <li>El progreso y las medallas se guardan solo en el navegador del dispositivo. Se pueden borrar en <a href="${e('mi-progreso/')}">Mi progreso</a>.</li>
  </ul>
  <h2>Contenido original</h2>
  <p>Todos los problemas, explicaciones, figuras y diseños de PlayMath son originales.</p>
  <h2>Contacto</h2>
  <p><a class="boton boton-whatsapp" href="${wa('Hola, Prof. Marcos. Tengo una consulta sobre PlayMath.')}" rel="noopener" target="_blank">Escribir por WhatsApp</a></p>
</div></section>`;
  paginas.push({ ruta, html: pagina({ ruta, titulo: 'Para padres', descripcion: 'Cómo funciona PlayMath, qué significa la etiqueta «Nivel +» y cómo cuidamos la privacidad.', cuerpo, migas: [{ ruta: '', texto: 'Inicio' }, { ruta, texto: 'Para padres' }] }) });
}

// Quién soy (texto escrito por el Prof. Marcos, 23-dic-2026)
{
  const ruta = 'quien-soy/';
  const trazo = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const trayectoria = [
    ['<path d="M2 9 12 4l10 5-10 5Z"/><path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5M22 9v6"/>', 'Profesor de Matemática, título reconocido por la SUNEDU'],
    ['<path d="M12 6C10 4.5 7 4 3 4v14c4 0 7 .5 9 2 2-1.5 5-2 9-2V4c-4 0-7 .5-9 2ZM12 6v14"/>', 'Coautor de libros escolares de Matemática para secundaria'],
    ['<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-4 3-6 6.5-6s6.5 2 6.5 6M16 4.8a3.5 3.5 0 0 1 0 6.400M18 14.5c2.200.8 3.5 2.700 3.5 5.5"/>', 'Coordinador pedagógico y tutor de secundaria'],
    ['<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8.5 8.5h.01M15.5 8.5h.01M12 12h.01M8.5 15.5h.01M15.5 15.5h.01" stroke-width="2.8"/>', 'Creador de material lúdico y estrategias para el aula'],
  ].map(([icono, texto]) => `    <li>${trazo(icono)}<span>${texto}</span></li>`).join('\n');
  const razones = [
    ['<path d="M12 20s-7.5-4.6-7.5-10A4.2 4.2 0 0 1 12 7.3 4.2 4.2 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z"/>', 'Quita el miedo', 'Jugando se aprende tranquilo. Y cuando se pierde el miedo, se empieza a pensar.'],
    ['<rect x="3" y="14" width="6" height="6" rx="1"/><rect x="9" y="9" width="6" height="11" rx="1"/><rect x="15" y="4" width="6" height="16" rx="1"/>', 'De lo concreto a lo abstracto', 'Primero se juega, luego se ve y al final se entiende.'],
    ['<path d="m12 3 2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.9l-5.4 2.9 1.1-6.1L3.2 9.4l6.1-.8Z"/>', 'El estudiante es protagonista', 'Prueba, se equivoca, corrige y descubre por sí mismo.'],
    ['<path d="M4 11a8 8 0 0 1 14-4.5L20 9M20 4v5h-5M20 13a8 8 0 0 1-14 4.5L4 15M4 20v-5h5"/>', 'Practicar no aburre', 'Las tablas y las propiedades se fijan repitiendo con gusto.'],
    ['<circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.5 2M9.5 2.5h5M12 2.5V6"/>', 'Respeta el ritmo de cada uno', 'Refuerzo para quien le cuesta y desafíos para quien avanza.'],
    ['<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-4 3-6 6.5-6s6.5 2 6.5 6M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.5c2.2.8 3.5 2.7 3.5 5.5"/>', 'Forma personas', 'Se aprende a seguir reglas, trabajar en equipo y respetar al otro.'],
  ].map(([icono, titulo, texto]) => `    <li class="tarjeta">${trazo(icono)}<div><h3>${titulo}</h3><p>${texto}</p></div></li>`).join('\n');
  const cuerpo = `
<section class="seccion"><div class="contenedor"><div class="quien-soy">
  <div class="quien-saludo">
  <h1>Quién soy</h1>
  <p class="intro">Hola, soy el Prof. Marcos Vergara.</p>
  </div>
  <figure class="foto-autor">
    <img src="${recurso(ruta, 'assets/img/prof-marcos-vergara.jpg')}" alt="Prof. Marcos Vergara, de traje azul y corbata" width="720" height="840">
    <figcaption>Fundador de PlayMath</figcaption>
  </figure>
  <div class="quien-texto">
  <p>Mi historia con la matemática empezó en las aulas de Mérida, Venezuela, en 1995. Allí enseñé durante más de veinte años en secundaria y fui coordinador pedagógico, y también preparé material para la educación de adultos a distancia. En 2017 llegué al Perú, donde seguí enseñando en primaria y secundaria y tuve el honor de ser coautor de libros escolares de Matemática. Hoy son más de 25 años dedicados a la enseñanza.</p>
  <p>En todo ese camino vi lo mismo una y otra vez: estudiantes convencidos de que «no servían para la matemática». Con el tiempo entendí que el problema nunca fue su capacidad, sino el miedo a equivocarse. Y descubrí que la mejor forma de vencer ese miedo era la más antigua y natural que tiene el ser humano para aprender: el juego.</p>
  </div>
</div>
<div class="quien-mas">
  <h2>¿Por qué enseño jugando?</h2>
  <ul class="razones">
${razones}
  </ul>
  <figure class="cita">
    <blockquote>«Oigo y olvido. Veo y recuerdo. Hago y aprendo.»</blockquote>
    <figcaption>Proverbio chino</figcaption>
  </figure>
  <h2>Mi trayectoria</h2>
  <ul class="trayectoria">
${trayectoria}
  </ul>
  <h2>¿Qué es PlayMath?</h2>
  <p class="quien-parrafo">De esa experiencia nació PlayMath: un espacio para que cualquier estudiante, en cualquier parte del mundo, aprenda matemática con explicaciones claras, retos, práctica por niveles y medallas, sin miedo y sin dar datos personales. Es lo que aprendí en el aula, puesto al alcance de todos.</p>
  <div class="quien-cierre">
    <p>A mis estudiantes siempre les digo:</p>
    <p class="lema">«Quien tiene conocimiento, tiene poder.»</p>
    <p>Ojalá aquí encuentres ese poder.</p>
  </div>
</div>
<div class="botones botones-grandes">
  <a class="boton boton-principal" href="${enlace(ruta, '1ro/')}">Explorar la biblioteca</a>
  <a class="boton boton-whatsapp" href="${wa('Hola, Prof. Marcos. Tengo una consulta sobre PlayMath.')}" rel="noopener" target="_blank">Escribir por WhatsApp</a>
</div></div></section>`;
  paginas.push({ ruta, html: pagina({ ruta, titulo: 'Quién soy', descripcion: 'Conoce al Prof. Marcos Vergara, especialista en Pedagogía Matemática y creador de PlayMath.', cuerpo, migas: [{ ruta: '', texto: 'Inicio' }, { ruta, texto: 'Quién soy' }] }) });
}

// Evita cortes de línea feos: «3.°» y «Nivel +» siempre juntos (solo en el texto visible).
function pulir(html) {
  const i = html.indexOf('<body>');
  const texto = (txt) => nwEcuaciones(txt)
    .replace(/(\d)\.°/g, '<span class="nw">$1.°</span>')
    .replace(/Nivel \+/g, 'Nivel +');
  const cuerpo = html.slice(i).split(/(<script[\s\S]*?<\/script>)/)
    .map((parte) => parte.startsWith('<script') ? parte : parte.replace(/>([^<]+)</g, (m, txt) => '>' + texto(txt) + '<'))
    .join('');
  return html.slice(0, i) + cuerpo;
}
for (const p of paginas) p.html = pulir(p.html);

// Escribir
for (const p of paginas) {
  const dir = path.join(SALIDA, p.ruta);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), p.html);
}

// Página 404 (GitHub Pages la sirve en cualquier ruta: usa enlaces absolutos)
{
  let html = pagina({ ruta: '', titulo: 'Página no encontrada', descripcion: 'Esta página no existe en PlayMath.', cuerpo: `
<section class="seccion"><div class="contenedor texto">
  <h1>Esta página no existe</h1>
  <p class="intro">Puede que el enlace esté mal escrito o que el tema todavía no esté disponible.</p>
  <div class="botones"><a class="boton boton-principal" href="/playmath/">Ir al inicio</a></div>
</div></section>` });
  html = html.replace(/ aria-current="page"/g, '').replace(/(href|src)="(?!https?:|\/|#)([^"]*)"/g, (m, a, v) => `${a}="/playmath/${v === './' ? '' : v}"`)
    .replace(/<link rel="canonical"[^>]*>\n/, '<meta name="robots" content="noindex">\n');
  if (!VISTA) fs.writeFileSync(path.join(SALIDA, '404.html'), html);
}
console.log(`Listo: ${paginas.length} páginas en ${SALIDA}${VISTA ? ' (vista previa)' : ''}`);
