// Tema 2 de la Unidad 1 de Aritmética (1.° de secundaria).
// Contenido original de PlayMath. Índice aprobado por el Prof. Marcos Vergara el 23-dic-2026.
// Notación: 2^{3} es un exponente, √{49} una raíz cuadrada y ∛{125} una raíz cúbica (ver herramientas/formato.mjs).
// Toda expresión con resultado se comprueba con herramientas/verificar-tema.py.
// Las preguntas de Plata y Oro se abren con código: NO están en este archivo porque el repositorio es público.

export const TEMA = {
  id: '1ro-aritmetica-u1-t2',
  slug: 'multiplicar-a-lo-grande',
  titulo: 'Multiplicar a lo grande',
  formal: 'Potenciación y radicación',
  descripcion: 'Potencias y raíces con números naturales: propiedades, cuadrados y cubos perfectos, raíz cuadrada y cúbica, operaciones combinadas, errores comunes y ejemplos resueltos paso a paso.',
  palabras: ['potencia', 'potensia', 'potenciación', 'potenciacion', 'elevado', 'al cuadrado', 'al cubo', 'exponente', 'esponente', 'base', 'raíz', 'raiz', 'rais', 'radicación', 'radicacion', 'radicasion', 'raíz cuadrada', 'raíz cúbica', 'cuadrado perfecto', 'cubo perfecto'],
};

export const DESC_NIVELES = {
  bronce: 'Potencias pequeñas, cuadrados, cubos y raíces exactas sencillas.',
  plata: 'Propiedades, exponentes 0 y 1, y operaciones combinadas cortas.',
  oro: 'Operaciones largas con signos de agrupación y problemas de varios pasos.',
};
export const CON_CODIGO = { unidad: '1ro-aritmetica-u1', niveles: ['plata', 'oro'] };

// ---------- Figuras (dibujos propios) ----------
const AZ = '#1B2A6B', AM = '#FFD400', MA = '#E0249A', CE = '#7CC4FF';
const svg = (w, h, titulo, dentro) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${titulo}">${dentro}</svg>`;
const letra = (x, y, t, mas = '') => `<text x="${x}" y="${y}" font-family="Nunito, Arial, sans-serif" font-weight="800" font-size="13" fill="${AZ}" text-anchor="middle" ${mas}>${t}</text>`;

// Cubo de n × n × n cubitos con el vértice superior de la cara frontal en (x, y); l = lado de cada cubito.
function cubo(n, l, x, y) {
  const dx = l * 0.5, dy = l * 0.36;
  const cara = (p, c) => `<path d="M${p.map((q) => q.map((v) => +v.toFixed(2)).join(' ')).join(' L')} Z" fill="${c}" stroke="${AZ}" stroke-width="1.4" stroke-linejoin="round"/>`;
  let s = '';
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const a = x + i * l, b = y + j * l;
    s += cara([[a, b], [a + l, b], [a + l, b + l], [a, b + l]], AM);
    const u = x + i * l + j * dx, v = y - j * dy;
    s += cara([[u, v], [u + l, v], [u + l + dx, v - dy], [u + dx, v - dy]], '#FFF1A6');
    const p = x + n * l + i * dx, q = y + j * l - i * dy;
    s += cara([[p, q], [p + dx, q - dy], [p + dx, q + l - dy], [p, q + l]], CE);
  }
  return s;
}
let cuadritos = '';
for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) cuadritos += `<rect x="${40 + i * 36}" y="${14 + j * 36}" width="36" height="36" fill="${(i + j) % 2 ? '#FFFFFF' : CE}" stroke="${AZ}" stroke-width="1.6"/>`;

let huerto = `<rect x="35" y="25" width="150" height="150" rx="4" fill="#D8F3E3"/>`;
for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
  if ((j === 1 || j === 2) ) continue;
  const x = 56 + i * 36, y = 52 + j * 33;
  huerto += `<path d="M${x} ${y + 8} V${y - 2} M${x} ${y + 2} q-9 -1 -9 -9 q9 0 9 9 M${x} ${y + 2} q9 -1 9 -9 q-9 0 -9 9" fill="#3E9B63" stroke="#15703D" stroke-width="1.5" stroke-linejoin="round"/>`;
}
huerto += `<rect x="35" y="25" width="150" height="150" rx="4" fill="none" stroke="${MA}" stroke-width="5" stroke-dasharray="9 5"/>` + letra(110, 98, 'Área: 81 m²', 'style="font-size:17px"') + letra(110, 116, 'malla alrededor', 'style="font-size:12px"');

const cajas = cubo(4, 25, 34, 62) + letra(84, 178, '4 de largo') + letra(16, 116, '4 de alto', 'transform="rotate(-90 16 116)"') + letra(177, 152, '4 de ancho', 'transform="rotate(-36 177 152)"') + letra(110, 198, '3 cajas iguales a esta', `style="fill:#B0136F"`);

const poste = (x, y) => `<circle cx="${x}" cy="${y}" r="7" fill="${AM}" stroke="${AZ}" stroke-width="2.4"/>`;
const jardin = `<rect x="40" y="40" width="140" height="140" fill="#D8F3E3" stroke="${AZ}" stroke-width="2.4"/>`
  + `<g fill="${MA}"><circle cx="72" cy="78" r="6"/><circle cx="148" cy="78" r="6"/><circle cx="72" cy="150" r="6"/><circle cx="148" cy="150" r="6"/></g><g fill="${AM}"><circle cx="72" cy="78" r="2.4"/><circle cx="148" cy="78" r="2.4"/><circle cx="72" cy="150" r="2.4"/><circle cx="148" cy="150" r="2.4"/></g>`
  + letra(110, 118, 'Área: 144 m²', 'style="font-size:16px"')
  + poste(40, 40) + poste(75, 40) + poste(180, 40) + poste(40, 180) + poste(180, 180)
  + `<path d="M42 22 H73 M42 17 V27 M73 17 V27" stroke="#B0136F" stroke-width="2" fill="none"/>` + letra(57, 13, '3 m', 'style="fill:#B0136F"');

export const FIGURAS = {
  cuadrado: svg(224, 172, 'Cuadrado formado por 4 filas de 4 cuadraditos', cuadritos),
  cubo: svg(200, 172, 'Cubo formado por 3 cubitos de largo, 3 de ancho y 3 de alto', cubo(3, 36, 18, 52)),
  huerto: svg(220, 195, 'Huerto cuadrado de 81 metros cuadrados de área, rodeado por una malla', huerto),
  cajas: svg(230, 206, 'Caja cúbica con 4 cubitos de largo, 4 de ancho y 4 de alto', cajas),
  jardin: svg(220, 200, 'Jardín cuadrado de 144 metros cuadrados de área, con un poste en cada esquina y postes separados 3 metros', jardin),
};

// ---------- Reto 10 s ----------
export const RETOS = [
  { pregunta: '¿Cuánto es <span class="expr">2^{3}</span>?', opciones: ['6', '8', '9'], correcta: 1,
    expr: '2^{3}', valor: 8,
    explicacion: 'El exponente 3 indica que el 2 se usa tres veces como factor: 2 × 2 × 2 = 8. No es 2 × 3.' },
  { pregunta: '¿A qué es igual <span class="expr">3^{2} × 3^{4}</span>?', opciones: ['3^{6}', '3^{8}', '9^{6}'], correcta: 0,
    expr: '3^{2} × 3^{4}', valor: 729,
    explicacion: 'Con la misma base, se suman los exponentes: 3^{2} × 3^{4} = 3^{6}. La base se mantiene: no se hace 3 × 3 = 9.' },
  { pregunta: '¿Cuánto es <span class="expr">√{64}</span>?', opciones: ['32', '16', '8'], correcta: 2,
    expr: '√{64}', valor: 8,
    explicacion: '√{64} = 8 porque 8 × 8 = 64. La raíz cuadrada no es la mitad ni la cuarta parte.' },
  { pregunta: '¿Cuánto es <span class="expr">7^{0}</span>?', opciones: ['0', '1', '7'], correcta: 1,
    expr: '7^{0}', valor: 1,
    explicacion: 'Todo número distinto de 0 elevado a 0 da 1. Por eso 7^{0} = 1.' },
  { pregunta: '¿Cuánto es <span class="expr">2 × 3^{2}</span>?', opciones: ['18', '36', '12'], correcta: 0,
    expr: '2 × 3^{2}', valor: 18,
    explicacion: 'Primero la potencia: 3^{2} = 9. Luego la multiplicación: 2 × 9 = 18.' },
];

// ---------- Aprende ----------
// Expresiones del texto que no aparecen como igualdad (las igualdades se comprueban solas).
export const COMPROBACIONES_APRENDE = [
  ['5^{3}', 125], ['2^{4}', 16], ['4^{2}', 16], ['3^{3}', 27], ['2^{3}', 8], ['3^{2}', 9],
  ['2^{3} × 2^{4}', 128], ['5^{6} ÷ 5^{4}', 25], ['(3^{2})^{2}', 81], ['(2 × 5)^{3}', 1000], ['(12 ÷ 4)^{2}', 9],
  ['√{576}', 24], ['∛{216}', 6], ['√{2^{6} × 3^{2}}', 24], ['∛{2^{3} × 3^{3}}', 6],
  ['20 − 2 × 3^{2} + √{16}', 6], ['√{9 + 16}', 5],
  ['2^{3} × 2^{5} ÷ 2^{6}', 4], ['2^{4} × 5^{4}', 10000], ['√{16 × 25}', 20],
  ['3 × 2^{3} − √{36} ÷ 2 + 5^{0}', 22], ['{59 − [2^{2} × (7 − 4)^{2} + √{25}]} ÷ 3^{2}', 2],
  ['4 × √{81}', 36], ['3 × 4^{3}', 192],
];

const paso = (n, texto, expr) => `<li><span class="paso-n">Paso ${n}</span> ${texto}${expr ? `<span class="expr-bloque">${expr}</span>` : ''}</li>`;
const fig = (nombre, pie) => `<figure class="figura">${FIGURAS[nombre]}${pie ? `<figcaption>${pie}</figcaption>` : ''}</figure>`;
const filas = (n, exp) => Array.from({ length: n }, (_, i) => i + 1).map((k) => `<tr><td>${k}^{${exp}} = ${k ** exp >= 1000 ? String(k ** exp).replace(/(\d)(\d{3})$/, '$1 $2') : k ** exp}</td><td>${exp === 2 ? '√' : '∛'}{${k ** exp >= 1000 ? String(k ** exp).replace(/(\d)(\d{3})$/, '$1 $2') : k ** exp}} = ${k}</td></tr>`).join('');
const descomponer = (n, titulo) => {
  let f = '', x = n;
  for (const p of [2, 3]) while (x % p === 0) { f += `<tr><td>${x}</td><td>${p}</td></tr>`; x /= p; }
  return `<table class="descomposicion"><caption>${titulo}</caption><tbody>${f}<tr><td>${x}</td><td></td></tr></tbody></table>`;
};

export const APRENDE = `
<h3 id="aprende-potencia">¿Qué es una potencia?</h3>
<p>Una <strong>potencia</strong> es una multiplicación de factores iguales escrita en forma corta. En lugar de escribir 5 × 5 × 5, escribimos <span class="expr">5^{3}</span>.</p>
<p><span class="expr">5 × 5 × 5 = 5^{3} = 125</span></p>
<ul>
  <li><strong>Base:</strong> el número que se multiplica. Aquí es 5.</li>
  <li><strong>Exponente:</strong> cuántas veces se usa la base como factor. Aquí es 3.</li>
  <li><strong>Potencia:</strong> el resultado. Aquí es 125.</li>
</ul>
<p><strong>¿Cómo se lee?</strong> 5^{2} se lee «cinco al cuadrado»; 5^{3}, «cinco al cubo»; 2^{4}, «dos a la cuarta»; y 2^{5}, «dos a la quinta».</p>

<h3 id="aprende-perfectos">Cuadrados y cubos perfectos</h3>
<p>Decimos «al cuadrado» y «al cubo» porque esas potencias se pueden dibujar:</p>
<div class="figuras">
  ${fig('cuadrado', '4 filas de 4 cuadraditos: 4^{2} = 16')}
  ${fig('cubo', '3 capas de 3 × 3 cubitos: 3^{3} = 27')}
</div>
<p>Los números 1, 4, 9, 16… son <strong>cuadrados perfectos</strong>, y los números 1, 8, 27, 64… son <strong>cubos perfectos</strong>. La tabla se puede leer en los dos sentidos: de izquierda a derecha da potencias, y al revés da raíces. Si 13^{2} = 169, entonces √{169} = 13. Si 6^{3} = 216, entonces ∛{216} = 6.</p>
<div class="tablas">
  <table class="tabla-potencias"><caption>Cuadrados del 1 al 15</caption><thead><tr><th scope="col">Cuadrado</th><th scope="col">Al revés</th></tr></thead><tbody>${filas(15, 2)}</tbody></table>
  <table class="tabla-potencias"><caption>Cubos del 1 al 10</caption><thead><tr><th scope="col">Cubo</th><th scope="col">Al revés</th></tr></thead><tbody>${filas(10, 3)}</tbody></table>
</div>

<h3 id="aprende-propiedades">Propiedades de las potencias</h3>
<p>No hace falta memorizarlas de golpe: si desarrollas los factores, verás de dónde sale cada una.</p>
<div class="propiedad">
  <p><strong>Producto de igual base: se suman los exponentes.</strong></p>
  <p>2^{3} × 2^{4} = (2 × 2 × 2) × (2 × 2 × 2 × 2) = 2^{7} = 128. Son 3 factores y 4 factores más: 7 en total. La base no cambia.</p>
  <p class="letras">Con letras: a^{m} × a^{n} = a^{m + n}</p>
</div>
<div class="propiedad">
  <p><strong>Cociente de igual base: se restan los exponentes.</strong></p>
  <p>5^{6} ÷ 5^{4} = 5^{2} = 25. De los 6 factores, 4 se cancelan al dividir y quedan 2.</p>
  <p class="letras">Con letras: a^{m} ÷ a^{n} = a^{m − n}, con a distinto de 0 y m mayor o igual que n</p>
</div>
<div class="propiedad">
  <p><strong>Potencia de una potencia: se multiplican los exponentes.</strong></p>
  <p>(3^{2})^{2} = 3^{2} × 3^{2} = 3^{4} = 81. Hay 2 grupos de 2 factores: 4 en total.</p>
  <p class="letras">Con letras: (a^{m})^{n} = a^{m × n}</p>
</div>
<div class="propiedad">
  <p><strong>Potencia de un producto: el exponente va a cada factor.</strong></p>
  <p>(2 × 5)^{3} = 2^{3} × 5^{3} = 8 × 125 = 1 000. Se comprueba así: (2 × 5)^{3} = 10^{3} = 1 000.</p>
  <p class="letras">Con letras: (a × b)^{n} = a^{n} × b^{n}</p>
</div>
<div class="propiedad">
  <p><strong>Potencia de un cociente exacto: el exponente va a cada número.</strong></p>
  <p>(12 ÷ 4)^{2} = 12^{2} ÷ 4^{2} = 144 ÷ 16 = 9. Se comprueba así: (12 ÷ 4)^{2} = 3^{2} = 9.</p>
  <p class="letras">Con letras: (a ÷ b)^{n} = a^{n} ÷ b^{n}, con b distinto de 0</p>
</div>
<div class="aviso"><p><strong>Cuidado con el cociente.</strong> El exponente del dividendo debe ser mayor o igual que el del divisor. Por ejemplo, 5^{2} ÷ 5^{4} no da un número natural, y ese caso no se trabaja en este tema.</p></div>
<p><strong>¿Y las propiedades de los números naturales?</strong> La potencia de un número natural siempre es otro número natural (<strong>clausura</strong>). Pero <strong>no es conmutativa</strong>: no se puede cambiar la base por el exponente, porque 2^{3} = 8 y 3^{2} = 9.</p>

<h3 id="aprende-raiz">¿Qué es una raíz?</h3>
<p>La <strong>raíz</strong> deshace la potencia: busca la base. √{49} = 7 porque 7^{2} = 49, y ∛{125} = 5 porque 5^{3} = 125.</p>
<ul>
  <li><strong>Índice:</strong> dice qué potencia se deshace. En ∛{125} es 3. En la raíz cuadrada es 2 y no se escribe.</li>
  <li><strong>Radicando:</strong> el número que está dentro. En ∛{125} es 125.</li>
  <li><strong>Raíz:</strong> el resultado. Aquí es 5.</li>
</ul>
<p><strong>Si la raíz no es exacta, se puede estimar.</strong></p>
<ul>
  <li>√{50} está entre 7 y 8, porque 50 está entre 49 y 64.</li>
  <li>∛{50} está entre 3 y 4, porque 50 está entre 27 y 64.</li>
</ul>
<p><strong>Raíces grandes: descomponer en factores primos.</strong> Los números primos, como 2, 3, 5 y 7, solo se dividen exactamente entre 1 y entre ellos mismos. Los estudiarás a fondo en «Los ladrillos de los números»; aquí basta con saber dividir. Se divide el número entre 2 todas las veces que se pueda, luego entre 3, y así hasta llegar a 1:</p>
<div class="tablas">
  ${descomponer(576, '576 = 2^{6} × 3^{2}')}
  ${descomponer(216, '216 = 2^{3} × 3^{3}')}
</div>
<p>Después, <strong>cada exponente se divide entre el índice</strong>:</p>
<ul class="calculo">
  <li>Raíz cuadrada (índice 2): √{576} = √{2^{6} × 3^{2}} = 2^{3} × 3 = 8 × 3 = 24. Se comprueba así: 24^{2} = 576.</li>
  <li>Raíz cúbica (índice 3): ∛{216} = ∛{2^{3} × 3^{3}} = 2 × 3 = 6. Se comprueba así: 6^{3} = 216.</li>
</ul>
<p>Para que la raíz sea exacta, todos los exponentes deben ser múltiplos del índice: pares en la raíz cuadrada y múltiplos de 3 en la cúbica.</p>

<h3 id="aprende-propiedades-raices">Propiedades de las raíces</h3>
<ul class="propiedades">
  <li><strong>Raíz de un producto.</strong> Se saca la raíz de cada factor: √{4 × 25} = √{4} × √{25} = 2 × 5 = 10.</li>
  <li><strong>Raíz de un cociente exacto.</strong> Se saca la raíz de cada número: √{100 ÷ 4} = √{100} ÷ √{4} = 10 ÷ 2 = 5.</li>
  <li><strong>La raíz y la potencia se deshacen.</strong> √{9^{2}} = 9 y ∛{6^{3}} = 6.</li>
</ul>
<p>La raíz <strong>no cumple la clausura</strong> en los naturales: √{10} no es un número natural, porque 3^{2} = 9 y 4^{2} = 16, y entre 3 y 4 no hay otro natural.</p>

<h3 id="aprende-escalera">Potencias y raíces en operaciones combinadas</h3>
<p>La escalera del tema «¿Qué se resuelve primero?» ahora tiene cuatro escalones. Siempre se empieza por el de arriba:</p>
<ol class="escalera">
  <li><span class="escalon e1">1</span><div><strong>Signos de agrupación</strong><br>Lo que está dentro de ( ), [ ] y { }, de adentro hacia afuera.</div></li>
  <li><span class="escalon e4">2</span><div><strong>Potencias y raíces</strong> · ¡el escalón nuevo!<br>Antes de multiplicar, dividir, sumar o restar.</div></li>
  <li><span class="escalon e2">3</span><div><strong>Multiplicaciones y divisiones</strong><br>En el orden en que aparecen, de izquierda a derecha.</div></li>
  <li><span class="escalon e3">4</span><div><strong>Sumas y restas</strong><br>En el orden en que aparecen, de izquierda a derecha.</div></li>
</ol>
<p>Por ejemplo, en <span class="expr">20 − 2 × 3^{2} + √{16}</span>:</p>
<ul class="calculo">
  <li>Escalón 2: 3^{2} = 9 y √{16} = 4. Queda <span class="expr">20 − 2 × 9 + 4</span>.</li>
  <li>Escalón 3: 2 × 9 = 18. Queda <span class="expr">20 − 18 + 4</span>.</li>
  <li>Escalón 4, de izquierda a derecha: 20 − 18 = 2 y 2 + 4 = 6.</li>
</ul>
<p>El resultado es <strong>6</strong>.</p>
<div class="aviso aviso-amarillo"><p><strong>¡Atención!</strong> Lo que está dentro de una raíz se resuelve primero, como si tuviera paréntesis: √{9 + 16} = √{25} = 5.</p></div>

<h3 id="aprende-casos">Casos especiales</h3>
<ul>
  <li><strong>Exponente 1.</strong> El número queda igual: 8^{1} = 8.</li>
  <li><strong>Exponente 0.</strong> Da 1, si la base no es 0: 8^{0} = 1. Mira el patrón: 2^{3} = 8, 2^{2} = 4, 2^{1} = 2. Cada vez que el exponente baja 1, el resultado se divide entre 2. El siguiente es 2 ÷ 2 = 1, y por eso 2^{0} = 1.</li>
  <li><strong>0^{0} no se trabaja en este nivel.</strong> La regla del exponente 0 solo vale si la base no es 0.</li>
  <li><strong>Base 1 y base 0.</strong> 1^{9} = 1, porque 1 × 1 siempre da 1. Y 0^{5} = 0, porque 0 × 0 siempre da 0.</li>
  <li><strong>Raíces de 0 y de 1.</strong> √{0} = 0 y √{1} = 1.</li>
  <li><strong>Potencias de 10.</strong> El exponente dice cuántos ceros van después del 1: 10^{4} = 10 000.</li>
</ul>

<h3 id="aprende-errores">Errores comunes</h3>
<div class="errores">
  <div class="error-caja"><p class="error-titulo">Multiplicar la base por el exponente</p><p class="mal"><span class="marca-mal">Incorrecto</span> 2^{3} = 2 × 3 = 6</p><p class="bien"><span class="marca-bien">Correcto</span> 2^{3} = 2 × 2 × 2 = 8</p></div>
  <div class="error-caja"><p class="error-titulo">Confundir la raíz cuadrada con la mitad</p><p class="mal"><span class="marca-mal">Incorrecto</span> √{16} = 8</p><p class="bien"><span class="marca-bien">Correcto</span> √{16} = 4, porque 4 × 4 = 16</p></div>
  <div class="error-caja"><p class="error-titulo">Repartir el exponente en una suma</p><p class="mal"><span class="marca-mal">Incorrecto</span> (3 + 4)^{2} = 3^{2} + 4^{2} = 25</p><p class="bien"><span class="marca-bien">Correcto</span> (3 + 4)^{2} = 7^{2} = 49</p></div>
  <div class="error-caja"><p class="error-titulo">Repartir la raíz en una suma</p><p class="mal"><span class="marca-mal">Incorrecto</span> √{9 + 16} = 3 + 4 = 7</p><p class="bien"><span class="marca-bien">Correcto</span> √{9 + 16} = √{25} = 5</p></div>
  <div class="error-caja"><p class="error-titulo">Sumar exponentes cuando las potencias se suman</p><p class="mal"><span class="marca-mal">Incorrecto</span> 2^{3} + 2^{2} = 2^{5} = 32</p><p class="bien"><span class="marca-bien">Correcto</span> 2^{3} + 2^{2} = 8 + 4 = 12</p></div>
  <div class="error-caja"><p class="error-titulo">Multiplicar antes de elevar</p><p class="mal"><span class="marca-mal">Incorrecto</span> 2 × 3^{2} = 6^{2} = 36</p><p class="bien"><span class="marca-bien">Correcto</span> 2 × 3^{2} = 2 × 9 = 18</p></div>
</div>

<h3 id="aprende-problemas">Del problema a la expresión</h3>
<p>Estas pistas ayudan a reconocer cuándo hace falta una potencia o una raíz:</p>
<ul class="pistas-palabras">
  <li><strong>Potencia:</strong> algo se multiplica por el mismo número varias veces. «3 cajas, cada una con 3 bolsas, y cada bolsa con 3 dulces» es 3^{3} = 27.</li>
  <li><strong>Potencia al cuadrado:</strong> el área de un cuadrado, o filas y columnas con la misma cantidad. Un cuadrado de 6 m de lado tiene 6^{2} = 36 metros cuadrados.</li>
  <li><strong>Potencia al cubo:</strong> el volumen de un cubo, o cubitos en largo, ancho y alto iguales.</li>
  <li><strong>Raíz cuadrada:</strong> se conoce el área de un cuadrado y se busca su lado.</li>
  <li><strong>Raíz cúbica:</strong> se conoce cuántos cubitos forman un cubo y se busca cuántos hay en cada arista.</li>
</ul>
<div class="aviso aviso-amarillo"><p><strong>Son pistas, no reglas.</strong> Lee siempre el problema completo. «3 cajas con 5 dulces cada una» es 3 × 5 = 15, no 5^{3}.</p></div>

<h3 id="aprende-ejemplos">Ejemplos resueltos</h3>
<div class="como-se-resuelve">
  <p class="cs-titulo">¿Cómo se resuelve?</p>
  <p>Si solo hay potencias o raíces que se multiplican o dividen, busca una propiedad que ahorre trabajo. Si hay varias operaciones, sigue la escalera: signos de agrupación, potencias y raíces, multiplicaciones y divisiones, sumas y restas. Al terminar, se comprueba el resultado.</p>
</div>

<article class="ejemplo">
  <h4>Ejemplo 1</h4>
  <p>Resuelve <span class="expr">2^{3} × 2^{5} ÷ 2^{6}</span>.</p>
  <ol class="pasos-solucion">
    ${paso(1, 'Todas las potencias tienen base 2. Vamos de izquierda a derecha. En el producto se suman los exponentes: 3 + 5 = 8.', '2^{8} ÷ 2^{6}')}
    ${paso(2, 'En el cociente se restan los exponentes: 8 − 6 = 2.', '2^{2}')}
    ${paso(3, 'Calculamos la potencia: 2 × 2 = 4.', '4')}
  </ol>
  <p class="comprobacion"><strong>Comprobación:</strong> sin propiedades, 8 × 32 ÷ 64 = 256 ÷ 64 = 4.</p>
  <p class="respuesta"><strong>Respuesta:</strong> el resultado es 4.</p>
</article>

<article class="ejemplo">
  <h4>Ejemplo 2</h4>
  <p>Calcula rápido <span class="expr">2^{4} × 5^{4}</span>.</p>
  <ol class="pasos-solucion">
    ${paso(1, 'Las bases son distintas, pero el exponente es el mismo. Usamos la potencia de un producto al revés: juntamos las bases.', '(2 × 5)^{4}')}
    ${paso(2, 'Dentro del paréntesis: 2 × 5 = 10.', '10^{4}')}
    ${paso(3, 'Es una potencia de 10: un 1 y cuatro ceros.', '10 000')}
  </ol>
  <p class="comprobacion"><strong>Comprobación:</strong> 2^{4} = 16 y 5^{4} = 625, y 16 × 625 = 10 000.</p>
  <p class="respuesta"><strong>Respuesta:</strong> el resultado es 10 000.</p>
</article>

<article class="ejemplo">
  <h4>Ejemplo 3</h4>
  <p>Resuelve <span class="expr">√{16 × 25}</span>.</p>
  <ol class="pasos-solucion">
    ${paso(1, 'Es la raíz de un producto: sacamos la raíz de cada factor.', '√{16} × √{25}')}
    ${paso(2, 'Las dos son exactas: √{16} = 4 y √{25} = 5.', '4 × 5')}
    ${paso(3, 'Multiplicamos: 4 × 5 = 20.', '20')}
  </ol>
  <p class="comprobacion"><strong>Comprobación:</strong> 16 × 25 = 400 y 20^{2} = 400.</p>
  <p class="respuesta"><strong>Respuesta:</strong> el resultado es 20.</p>
</article>

<article class="ejemplo">
  <h4>Ejemplo 4</h4>
  <p>Resuelve <span class="expr">3 × 2^{3} − √{36} ÷ 2 + 5^{0}</span>.</p>
  <ol class="pasos-solucion">
    ${paso(1, 'No hay signos de agrupación. Resolvemos potencias y raíces: 2^{3} = 8, √{36} = 6 y 5^{0} = 1.', '3 × 8 − 6 ÷ 2 + 1')}
    ${paso(2, 'Multiplicación y división, de izquierda a derecha: 3 × 8 = 24 y 6 ÷ 2 = 3.', '24 − 3 + 1')}
    ${paso(3, 'Resta y suma, de izquierda a derecha: 24 − 3 = 21 y 21 + 1 = 22.', '22')}
  </ol>
  <p class="comprobacion"><strong>Comprobación:</strong> deshacemos la suma y la resta: 22 − 1 = 21 y 21 + 3 = 24, que es 3 × 8.</p>
  <p class="respuesta"><strong>Respuesta:</strong> el resultado es 22.</p>
</article>

<article class="ejemplo">
  <h4>Ejemplo 5</h4>
  <p>Resuelve <span class="expr">{59 − [2^{2} × (7 − 4)^{2} + √{25}]} ÷ 3^{2}</span>.</p>
  <ol class="pasos-solucion">
    ${paso(1, 'Empezamos por el paréntesis, que está más adentro: 7 − 4 = 3.', '{59 − [2^{2} × 3^{2} + √{25}]} ÷ 3^{2}')}
    ${paso(2, 'Ahora el corchete, respetando la escalera. Potencias y raíz: 2^{2} = 4, 3^{2} = 9 y √{25} = 5.', '{59 − [4 × 9 + 5]} ÷ 3^{2}')}
    ${paso(3, 'Terminamos el corchete: 4 × 9 = 36 y 36 + 5 = 41.', '{59 − 41} ÷ 3^{2}')}
    ${paso(4, 'La llave: 59 − 41 = 18. Luego la potencia: 3^{2} = 9.', '18 ÷ 9')}
    ${paso(5, 'Al final la división: 18 ÷ 9 = 2.', '2')}
  </ol>
  <p class="comprobacion"><strong>Comprobación:</strong> 2 × 9 = 18 y 18 + 41 = 59. Volvemos al número que estaba dentro de la llave.</p>
  <p class="respuesta"><strong>Respuesta:</strong> el resultado es 2.</p>
</article>

<article class="ejemplo">
  <h4>Ejemplo 6</h4>
  <p>Un huerto cuadrado tiene 81 m^{2} de área. ¿Cuántos metros de malla se necesitan para rodearlo?</p>
  ${fig('huerto')}
  <ol class="pasos-solucion">
    ${paso(1, 'Rodear el huerto es recorrer sus 4 lados iguales. El lado es la raíz cuadrada del área.', '4 × √{81}')}
    ${paso(2, 'Primero la raíz: √{81} = 9, porque 9 × 9 = 81. Cada lado mide 9 m.', '4 × 9')}
    ${paso(3, 'Luego la multiplicación: 4 × 9 = 36.', '36')}
  </ol>
  <p class="comprobacion"><strong>Comprobación:</strong> sumamos los cuatro lados: 9 + 9 + 9 + 9 = 36. Y el área es 9^{2} = 81.</p>
  <p class="respuesta"><strong>Respuesta:</strong> se necesitan 36 metros de malla.</p>
</article>

<article class="ejemplo">
  <h4>Ejemplo 7</h4>
  <p>Cada caja cúbica se llena con 4 cubitos de largo, 4 de ancho y 4 de alto. ¿Cuántos cubitos hay en 3 cajas llenas?</p>
  ${fig('cajas')}
  <ol class="pasos-solucion">
    ${paso(1, 'En una caja hay 4 × 4 × 4 cubitos, que es 4^{3}. Son 3 cajas.', '3 × 4^{3}')}
    ${paso(2, 'Primero la potencia: 4^{3} = 64.', '3 × 64')}
    ${paso(3, 'Luego la multiplicación: 3 × 64 = 192.', '192')}
  </ol>
  <p class="comprobacion"><strong>Comprobación:</strong> 192 ÷ 3 = 64 cubitos por caja, y ∛{64} = 4 cubitos por arista.</p>
  <p class="respuesta"><strong>Respuesta:</strong> hay 192 cubitos en las 3 cajas.</p>
</article>
`;

// ---------- Lo esencial (también se descarga en PDF: herramientas/generar-esencial.cjs) ----------
export const ESENCIAL = `
<div class="esencial-caja"><h3>Potencia y raíz</h3>
  <p><strong>Potencia:</strong> multiplicación de factores iguales. 5^{3} = 5 × 5 × 5 = 125. El 5 es la base y el 3, el exponente.</p>
  <p><strong>Raíz:</strong> deshace la potencia. √{49} = 7 porque 7^{2} = 49, y ∛{125} = 5 porque 5^{3} = 125.</p></div>
<div class="esencial-caja"><h3>Propiedades de las potencias</h3>
  <table><tbody>
    <tr><td>Producto de igual base</td><td>2^{3} × 2^{4} = 2^{7}</td></tr>
    <tr><td>Cociente de igual base</td><td>5^{6} ÷ 5^{4} = 5^{2}</td></tr>
    <tr><td>Potencia de una potencia</td><td>(3^{2})^{2} = 3^{4}</td></tr>
    <tr><td>Potencia de un producto</td><td>(2 × 5)^{3} = 2^{3} × 5^{3}</td></tr>
    <tr><td>Potencia de un cociente</td><td>(12 ÷ 4)^{2} = 12^{2} ÷ 4^{2}</td></tr>
  </tbody></table></div>
<div class="esencial-caja"><h3>Propiedades de las raíces</h3>
  <table><tbody>
    <tr><td>Raíz de un producto</td><td>√{4 × 25} = √{4} × √{25}</td></tr>
    <tr><td>Raíz de un cociente</td><td>√{100 ÷ 4} = √{100} ÷ √{4}</td></tr>
    <tr><td>Se deshacen</td><td>√{9^{2}} = 9</td></tr>
  </tbody></table></div>
<div class="esencial-caja"><h3>Casos especiales</h3>
  <ul>
    <li>Exponente 1: 8^{1} = 8</li>
    <li>Exponente 0: 8^{0} = 1, si la base no es 0</li>
    <li>Base 1 y base 0: 1^{9} = 1 y 0^{5} = 0</li>
    <li>Raíces: √{0} = 0 y √{1} = 1</li>
    <li>Potencias de 10: 10^{4} = 10 000</li>
  </ul></div>
<div class="esencial-caja"><h3>La escalera de cuatro escalones</h3>
  <ol>
    <li>Signos de agrupación, de adentro hacia afuera</li>
    <li>Potencias y raíces</li>
    <li>Multiplicaciones y divisiones, de izquierda a derecha</li>
    <li>Sumas y restas, de izquierda a derecha</li>
  </ol></div>
<div class="esencial-caja"><h3>Los tres errores más comunes</h3>
  <ul>
    <li>2^{3} no es 6: 2 × 2 × 2 = 8</li>
    <li>√{16} no es la mitad de 16: √{16} = 4</li>
    <li>(3 + 4)^{2} no es 3^{2} + 4^{2}: (3 + 4)^{2} = 7^{2} = 49</li>
  </ul></div>
`;

// ---------- Practica ----------
// Tipos: ver el tema 1. Además: exponente (el hueco de «completar» es un exponente), figura (dibujo de FIGURAS) y
// fallos (mensaje según el error: por número escrito, o por posición de la opción elegida).
export const PRACTICA = {
  bronce: [
    { tipo: 'opcion', enunciado: '¿Cómo se lee <span class="expr">2^{4}</span>?', opciones: ['Dos a la cuarta', 'Cuatro al cuadrado', 'Dos por cuatro'], expr: '2^{4}', valor: 16,
      fallos: { 1: '«Cuatro al cuadrado» es 4^{2}: ahí la base es 4.', 2: 'El exponente no se multiplica por la base.' },
      pista: 'Primero se nombra la base (el número grande) y después el exponente (el número pequeño).', solucion: '2^{4} se lee «dos a la cuarta»: la base es 2 y el exponente es 4.' },
    { tipo: 'numero', enunciado: '¿Cuánto es <span class="expr">∛{125}</span>?', expr: '∛{125}', valor: 5,
      fallos: { 25: '25 es 125 ÷ 5, y la raíz no es una división.' },
      pista: 'Busca un número que, usado tres veces como factor, dé 125.', solucion: '∛{125} = 5, porque 5 × 5 × 5 = 125.' },
    { tipo: 'numero', enunciado: 'Hay 5 cajas. Cada caja trae 5 bolsas, y cada bolsa trae 5 caramelos. ¿Cuántos caramelos hay en total?', expr: '5^{3}', valor: 125,
      fallos: { 15: 'Recuerda: 5^{3} no es 5 × 3.', 25: '25 es el número de bolsas. Faltan los caramelos de cada bolsa.' },
      pista: 'Calcula primero cuántas bolsas hay (5 × 5) y luego multiplica por los caramelos de cada bolsa.', solucion: '5 × 5 × 5 = 5^{3} = 125 caramelos.' },
    { tipo: 'numero', enunciado: 'Un tablero cuadrado tiene 64 casillas iguales. ¿Cuántas casillas hay en cada lado?', expr: '√{64}', valor: 8,
      fallos: { 32: 'La raíz cuadrada no es la mitad.', 16: 'Dividiste 64 entre los 4 lados, pero las 64 casillas llenan todo el tablero.' },
      pista: 'Busca un número que multiplicado por sí mismo dé 64.', solucion: '√{64} = 8, porque 8 × 8 = 64. Hay 8 casillas en cada lado.' },
    { tipo: 'completar', exponente: true, enunciado: 'Completa el exponente que falta.', plantilla: '6 × 6 × 6 = 6{?}', expr: '3', valor: 3,
      fallos: { 216: '216 es el resultado de la multiplicación. Aquí se pide el exponente.', 18: '18 es 6 × 3. Aquí se pide el exponente.' },
      pista: 'El exponente dice cuántas veces aparece la base como factor.', solucion: 'El 6 aparece 3 veces: 6 × 6 × 6 = 6^{3}. El exponente que falta es 3.' },
    { tipo: 'aparear', enunciado: 'Une cada operación con su resultado.', pares: [['4^{3}', 64], ['√{144}', 12], ['7^{2}', 49], ['∛{27}', 3]], expr: '4^{3}', valor: 64,
      pista: 'Usa la tabla de cuadrados y cubos: de izquierda a derecha da potencias, y al revés da raíces.', solucion: '4^{3} = 4 × 4 × 4 = 64; √{144} = 12, porque 12^{2} = 144; 7^{2} = 49; ∛{27} = 3, porque 3^{3} = 27.' },
    { tipo: 'ordenar', enunciado: 'Ordena los pasos para calcular <span class="expr">2^{4}</span> multiplicando un factor cada vez. Tócalos en el orden correcto.', pasos: ['2 × 2 = 4', '4 × 2 = 8', '8 × 2 = 16'], expr: '2^{4}', valor: 16,
      pista: 'El resultado de cada paso es el primer número del siguiente.', solucion: 'El orden es: 2 × 2 = 4; luego 4 × 2 = 8; al final 8 × 2 = 16. Así, 2^{4} = 16.' },
    { tipo: 'vf', enunciado: '<span class="expr">√{16}</span> es 8, porque 8 es la mitad de 16.', verdadero: false, expr: '√{16}', valor: 4,
      pista: 'Prueba: ¿8 × 8 da 16?', solucion: 'Falso. La raíz cuadrada no es la mitad: √{16} = 4, porque 4 × 4 = 16.' },
    { tipo: 'error', enunciado: 'Ana calculó <span class="expr">3^{4}</span> así. ¿En qué paso se equivocó?', pasos: ['3 × 3 = 9', '9 × 3 = 27', '27 + 3 = 30'], mal: 2, expr: '3^{4}', valor: 81,
      pista: 'En una potencia, todos los pasos son multiplicaciones por la base.', solucion: 'En el paso 3. Había que multiplicar, no sumar: 27 × 3 = 81. Así, 3^{4} = 81.' },
    { tipo: 'numero', enunciado: 'Un rompecabezas cuadrado tiene 12 filas con 12 piezas cada una. ¿Cuántas piezas tiene en total?', expr: '12^{2}', valor: 144,
      fallos: { 24: '24 es 12 + 12 (o 12 × 2), y 12^{2} no es 12 × 2.', 48: '48 es la suma de los cuatro lados. Aquí hay que contar todas las piezas.' },
      pista: 'Son 12 filas de 12 piezas: multiplica 12 por sí mismo.', solucion: '12^{2} = 12 × 12 = 144 piezas.' },
  ],
};
