// Tema 1 de la Unidad 1 de Aritmética (1.° de secundaria).
// Contenido original de PlayMath. Índice aprobado por el Prof. Marcos Vergara el 30-nov-2026.
// Notación: × para multiplicar, ÷ para dividir, − (signo menos). Todas las divisiones son exactas.
// Toda expresión con resultado se comprueba con herramientas/verificar-tema.py.

import { problema, directo } from '../formato.mjs';

export const TEMA = {
  id: '1ro-aritmetica-u1-t1',
  slug: 'que-se-resuelve-primero',
  titulo: '¿Qué se resuelve primero?',
  formal: 'Operaciones combinadas',
  descripcion: 'Operaciones combinadas con números naturales: el orden de las operaciones, los signos de agrupación, errores comunes y ejemplos resueltos paso a paso. Con Reto 10 s y práctica interactiva.',
};

// ---------- Reto 10 s ----------
export const RETOS = [
  { pregunta: '¿Cuánto es <span class="expr">2 + 3 × 4</span>?', opciones: ['20', '14', '24'], correcta: 1,
    expr: '2 + 3 × 4', valor: 14,
    explicacion: 'Primero se multiplica: 3 × 4 = 12. Luego se suma: 2 + 12 = 14.' },
  { pregunta: '¿Cuánto es <span class="expr">24 ÷ 4 × 2</span>?', opciones: ['3', '12', '6'], correcta: 1,
    expr: '24 ÷ 4 × 2', valor: 12,
    explicacion: 'La división y la multiplicación están en el mismo nivel: se hacen de izquierda a derecha. 24 ÷ 4 = 6 y 6 × 2 = 12.' },
  { pregunta: '¿Cuánto es <span class="expr">20 − 5 + 3</span>?', opciones: ['12', '18', '22'], correcta: 1,
    expr: '20 − 5 + 3', valor: 18,
    explicacion: 'La resta y la suma están en el mismo nivel: se hacen de izquierda a derecha. 20 − 5 = 15 y 15 + 3 = 18.' },
  { pregunta: '¿Cuál de estas expresiones da 50?', opciones: ['(6 + 4) × 5', '6 + (4 × 5)', '6 + 4 × 5'], correcta: 0,
    expr: '(6 + 4) × 5', valor: 50, otras: [['6 + (4 × 5)', 26], ['6 + 4 × 5', 26]],
    explicacion: '(6 + 4) × 5 = 10 × 5 = 50. Las otras dos dan 26: sin paréntesis, o con el paréntesis en 4 × 5, primero se multiplica.' },
  { pregunta: '¿Cuánto es <span class="expr">100 − 10 × (3 + 2)</span>?', opciones: ['450', '72', '50'], correcta: 2,
    expr: '100 − 10 × (3 + 2)', valor: 50,
    explicacion: 'Primero el paréntesis: 3 + 2 = 5. Luego la multiplicación: 10 × 5 = 50. Al final la resta: 100 − 50 = 50.' },
];

// ---------- Aprende ----------
// Cada [expresión, valor] que aparece en el texto se comprueba con el programa.
export const COMPROBACIONES_APRENDE = [
  ['8 + 2 × 3', 14], ['(8 + 2) × 3', 30],
  ['30 − 12 ÷ 4 × 2 + 1', 25],
  ['[20 − (2 + 3) × 2] ÷ 5', 2],
  ['3 × (4 + 1)', 15],
  ['25 × 7 × 4', 700], ['25 × 4 × 7', 700], ['38 + 17 + 3', 58], ['38 + (17 + 3)', 58],
  ['6 × (10 + 3)', 78], ['6 × 10 + 6 × 3', 78], ['9 × 99', 891], ['9 × (100 − 1)', 891], ['9 × 100 − 9 × 1', 891],
  ['9 + 16', 25], ['7 × 8', 56], ['13 + 29', 42], ['29 + 13', 42], ['(6 × 5) × 2', 60], ['6 × (5 × 2)', 60], ['47 + 0', 47],
  ['8 − 3', 5], ['12 ÷ 3', 4], ['10 − 4', 6], ['900 − 9', 891],
  ['(20 − 8) − 2', 10], ['20 − (8 − 2)', 14], ['(40 ÷ 4) ÷ 2', 5], ['40 ÷ (4 ÷ 2)', 20],
  ['7 + 0 × 25', 7], ['1 × 39', 39], ['0 ÷ 8', 0], ['48 − 13 + 5', 40], ['60 ÷ 5 × 3', 36],
  ['2 + 3 × 4', 14], ['(2 + 3) × 4', 20], ['24 ÷ 4 × 2', 12], ['24 ÷ (4 × 2)', 3], ['20 − 5 + 3', 18], ['20 − (5 + 3)', 12],
  ['3 × (2 + 4 × 5)', 66], ['3 × ((2 + 4) × 5)', 90], ['5 × (4 + 2)', 30], ['5 × 4 + 2', 22], ['5 × 4 + 5 × 2', 30],
  ['(18 + 12) ÷ 6', 5], ['18 + 12 ÷ 6', 20], ['18 ÷ 6 + 12 ÷ 6', 5],
  ['15 + 6 × 3 − 8 ÷ 2', 29], ['15 + 18 − 4', 29],
  ['48 ÷ 6 × 2 + 5', 21],
  ['3 × (12 − 4) + 20 ÷ (7 − 2)', 28], ['3 × 12 − 3 × 4', 24],
  ['{40 − [5 + 3 × (9 − 6)]} ÷ 2', 13],
  ['3 × 12 + 2 × 5 − 9', 37],
  ['(36 + 3 × 4) ÷ 3', 16], ['16 × 3', 48], ['36 + 12', 48],
  ['50 − (4 × 6 + 3 × 2)', 20], ['50 − (24 + 6)', 20],
  ['4 × (15 + 12)', 108], ['4 × 15 + 4 × 12', 108],
];

const paso = (n, texto, expr) => `<li><span class="paso-n">Paso ${n}</span> ${texto}${expr ? `<span class="expr-bloque">${expr}</span>` : ''}</li>`;

export const APRENDE = `
<h3 id="aprende-que-es">¿Qué es una operación combinada?</h3>
<p>Una <strong>operación combinada</strong> es una expresión que tiene dos o más operaciones, por ejemplo <span class="expr">8 + 2 × 3</span>.</p>
<p>Si cada persona la resolviera en el orden que quisiera, habría resultados distintos: quien suma primero obtiene 30, porque 8 + 2 = 10 y 10 × 3 = 30; quien multiplica primero obtiene 14, porque 2 × 3 = 6 y 8 + 6 = 14. Pero una expresión matemática debe tener <strong>un solo resultado</strong>. Por eso todos seguimos el mismo orden, y el resultado correcto es <strong>14</strong>.</p>

<h3 id="aprende-orden">El orden de las operaciones</h3>
<p>Imagina una escalera de tres escalones. Siempre se empieza por el escalón de arriba:</p>
<ol class="escalera">
  <li><span class="escalon e1">1</span><div><strong>Signos de agrupación</strong><br>Lo que está dentro de ( ), [ ] y { }, de adentro hacia afuera.</div></li>
  <li><span class="escalon e2">2</span><div><strong>Multiplicaciones y divisiones</strong><br>En el orden en que aparecen, de izquierda a derecha.</div></li>
  <li><span class="escalon e3">3</span><div><strong>Sumas y restas</strong><br>En el orden en que aparecen, de izquierda a derecha.</div></li>
</ol>
<div class="aviso aviso-amarillo"><p><strong>¡Atención!</strong> La multiplicación no va siempre antes que la división, ni la suma antes que la resta. Las operaciones del mismo escalón se resuelven <strong>de izquierda a derecha</strong>.</p></div>
<p>Por ejemplo, en <span class="expr">30 − 12 ÷ 4 × 2 + 1</span>:</p>
<ul class="calculo">
  <li>Escalón 2, de izquierda a derecha: 12 ÷ 4 = 3 y luego 3 × 2 = 6. Queda <span class="expr">30 − 6 + 1</span>.</li>
  <li>Escalón 3, de izquierda a derecha: 30 − 6 = 24 y luego 24 + 1 = 25.</li>
</ul>
<p>El resultado es <strong>25</strong>.</p>

<h3 id="aprende-agrupacion">Signos de agrupación</h3>
<p>Los <strong>paréntesis ( )</strong>, los <strong>corchetes [ ]</strong> y las <strong>llaves { }</strong> indican qué parte se resuelve primero. Cuando hay unos dentro de otros, se empieza por el de más adentro: primero los paréntesis, luego los corchetes y al final las llaves. Dentro de cada uno se respeta la misma escalera.</p>
<p>Por ejemplo, en <span class="expr">[20 − (2 + 3) × 2] ÷ 5</span>:</p>
<ul class="calculo">
  <li>Paréntesis: 2 + 3 = 5. Queda <span class="expr">[20 − 5 × 2] ÷ 5</span>.</li>
  <li>Corchetes, respetando la escalera: 5 × 2 = 10 y 20 − 10 = 10. Queda <span class="expr">10 ÷ 5</span>.</li>
  <li>Al final: 10 ÷ 5 = 2.</li>
</ul>
<p>Un número escrito junto a un paréntesis, como 3(4 + 1), significa una multiplicación: 3 × (4 + 1) = 15. En PlayMath siempre escribiremos el signo ×.</p>

<h3 id="aprende-propiedades">Propiedades de los números naturales</h3>
<p>Los <strong>números naturales</strong> son 0, 1, 2, 3, 4, 5, … Con ellos sumamos, restamos, multiplicamos y dividimos. La suma y la multiplicación cumplen estas propiedades, que no cambian el resultado y muchas veces hacen el cálculo más fácil.</p>
<ul class="propiedades">
  <li><strong>Clausura.</strong> Al sumar o multiplicar dos números naturales, el resultado siempre es otro número natural. Así, 9 + 16 = 25 y 7 × 8 = 56.</li>
  <li><strong>Conmutativa.</strong> El orden de los números no altera el resultado. En la suma, 13 + 29 = 29 + 13 = 42. En la multiplicación, 25 × 7 × 4 = 25 × 4 × 7 = 100 × 7 = 700.</li>
  <li><strong>Asociativa.</strong> Los números se pueden agrupar de distintas formas. En la suma, 38 + 17 + 3 = 38 + (17 + 3) = 38 + 20 = 58. En la multiplicación, (6 × 5) × 2 = 6 × (5 × 2) = 6 × 10 = 60.</li>
  <li><strong>Elemento neutro.</strong> Hay un número que no cambia a los demás. En la suma es el 0: 47 + 0 = 47. En la multiplicación es el 1: 1 × 39 = 39.</li>
  <li><strong>Distributiva.</strong> Multiplicar un número por una suma (o una resta) es lo mismo que multiplicarlo por cada parte y luego sumar (o restar). Así, 6 × (10 + 3) = 6 × 10 + 6 × 3 = 60 + 18 = 78, y 9 × 99 = 9 × (100 − 1) = 900 − 9 = 891.</li>
</ul>
<div class="aviso"><p><strong>La resta y la división no cumplen estas propiedades.</strong> No cumplen la clausura: 8 − 3 = 5, pero 3 − 8 no tiene resultado en los naturales; 12 ÷ 3 = 4, pero 12 ÷ 5 no es exacta. Tampoco la conmutativa: 10 − 4 = 6, pero 4 − 10 no da 6. Ni la asociativa: (20 − 8) − 2 = 10, pero 20 − (8 − 2) = 14; y (40 ÷ 4) ÷ 2 = 5, pero 40 ÷ (4 ÷ 2) = 20. Por eso, con restas y divisiones, ir de izquierda a derecha es obligatorio.</p></div>

<h3 id="aprende-casos">Casos especiales</h3>
<ul>
  <li><strong>Multiplicar por 0 da 0.</strong> En 7 + 0 × 25, primero 0 × 25 = 0, y el resultado es 7.</li>
  <li><strong>0 dividido entre cualquier número (distinto de 0) da 0.</strong> 0 ÷ 8 = 0.</li>
  <li><strong>No se puede dividir entre 0.</strong> Una expresión como 12 ÷ (4 − 4) no tiene resultado, porque el paréntesis vale 0.</li>
  <li><strong>Solo sumas y restas, o solo multiplicaciones y divisiones:</strong> se resuelve de izquierda a derecha. 48 − 13 + 5 = 35 + 5 = 40, y 60 ÷ 5 × 3 = 12 × 3 = 36.</li>
</ul>

<h3 id="aprende-errores">Errores comunes</h3>
<div class="errores">
  <div class="error-caja"><p class="error-titulo">Sumar antes de multiplicar</p><p class="mal"><span class="marca-mal">Incorrecto</span> 2 + 3 × 4 = 5 × 4 = 20</p><p class="bien"><span class="marca-bien">Correcto</span> 2 + 3 × 4 = 2 + 12 = 14</p></div>
  <div class="error-caja"><p class="error-titulo">Multiplicar siempre antes de dividir</p><p class="mal"><span class="marca-mal">Incorrecto</span> 24 ÷ 4 × 2 = 24 ÷ 8 = 3</p><p class="bien"><span class="marca-bien">Correcto</span> 24 ÷ 4 × 2 = 6 × 2 = 12</p></div>
  <div class="error-caja"><p class="error-titulo">Sumar antes que una resta que estaba primero</p><p class="mal"><span class="marca-mal">Incorrecto</span> 20 − 5 + 3 = 20 − 8 = 12</p><p class="bien"><span class="marca-bien">Correcto</span> 20 − 5 + 3 = 15 + 3 = 18</p></div>
  <div class="error-caja"><p class="error-titulo">Olvidar la escalera dentro del paréntesis</p><p class="mal"><span class="marca-mal">Incorrecto</span> 3 × (2 + 4 × 5) = 3 × (6 × 5) = 90</p><p class="bien"><span class="marca-bien">Correcto</span> 3 × (2 + 4 × 5) = 3 × (2 + 20) = 3 × 22 = 66</p></div>
  <div class="error-caja"><p class="error-titulo">Quitar el paréntesis sin multiplicar cada parte</p><p class="mal"><span class="marca-mal">Incorrecto</span> 5 × (4 + 2) = 5 × 4 + 2 = 22</p><p class="bien"><span class="marca-bien">Correcto</span> 5 × (4 + 2) = 5 × 6 = 30, o también 5 × 4 + 5 × 2 = 30</p></div>
</div>

<h3 id="aprende-problemas">Del problema a la expresión</h3>
<p>Para escribir un problema como una sola expresión:</p>
<ol>
  <li>Identifica las cantidades y qué se hace con cada una.</li>
  <li>Escribe cada parte con su operación.</li>
  <li>Usa paréntesis cuando una suma o una resta deba hacerse <strong>antes</strong> de multiplicar o dividir.</li>
</ol>
<p>Algunas palabras del problema dan pistas sobre la operación:</p>
<ul class="pistas-palabras">
  <li><strong>Suma:</strong> «en total», «juntos», «suben», «gana», «recibe».</li>
  <li><strong>Resta:</strong> «quedan», «gasta», «bajan», «pierde», «cambio», «cuánto falta».</li>
  <li><strong>Multiplicación:</strong> «3 cajas de 12 cada una», «el doble», «el triple», «cada día durante 5 días».</li>
  <li><strong>División:</strong> «se reparte en partes iguales», «entre», «la mitad», «la tercera parte».</li>
</ul>
<div class="aviso aviso-amarillo"><p><strong>Son pistas, no reglas.</strong> Lee siempre el problema completo y pregúntate qué se hace primero en la situación real.</p></div>
<p><em>Se reparten en partes iguales 18 lápices rojos y 12 lápices azules entre 6 estudiantes. ¿Cuántos lápices recibe cada uno?</em></p>
<p>Primero hay que juntar todos los lápices y después repartir. La expresión correcta es <span class="expr">(18 + 12) ÷ 6 = 30 ÷ 6 = 5</span>. Sin paréntesis, 18 + 12 ÷ 6 daría 20, porque se dividiría solo el 12. Cada estudiante recibe <strong>5 lápices</strong>.</p>

<h3 id="aprende-ejemplos">Ejemplos resueltos</h3>
<div class="como-se-resuelve">
  <p class="cs-titulo">¿Cómo se resuelve?</p>
  <p>Se sigue la escalera: primero los signos de agrupación (de adentro hacia afuera), luego multiplicaciones y divisiones, y al final sumas y restas. En cada escalón se va de izquierda a derecha. Al terminar, se comprueba el resultado.</p>
</div>

<article class="ejemplo">
  <h4>Ejemplo 1</h4>
  <p>Resuelve <span class="expr">15 + 6 × 3 − 8 ÷ 2</span>.</p>
  <ol class="pasos-solucion">
    ${paso(1, 'No hay signos de agrupación. Resolvemos multiplicaciones y divisiones de izquierda a derecha: 6 × 3 = 18 y 8 ÷ 2 = 4.', '15 + 18 − 4')}
    ${paso(2, 'Resolvemos la suma y la resta de izquierda a derecha: 15 + 18 = 33 y 33 − 4 = 29.', '29')}
  </ol>
  <p class="comprobacion"><strong>Comprobación:</strong> deshacemos la suma y la resta: 29 + 4 = 33 y 33 − 18 = 15. Volvemos al número del inicio.</p>
  <p class="respuesta"><strong>Respuesta:</strong> el resultado es 29.</p>
</article>

<article class="ejemplo">
  <h4>Ejemplo 2</h4>
  <p>Resuelve <span class="expr">48 ÷ 6 × 2 + 5</span>.</p>
  <ol class="pasos-solucion">
    ${paso(1, 'La división y la multiplicación están en el mismo escalón. Vamos de izquierda a derecha: primero 48 ÷ 6 = 8.', '8 × 2 + 5')}
    ${paso(2, 'Ahora la multiplicación: 8 × 2 = 16.', '16 + 5')}
    ${paso(3, 'Al final la suma: 16 + 5 = 21.', '21')}
  </ol>
  <p class="comprobacion"><strong>Comprobación:</strong> 21 − 5 = 16; 16 ÷ 2 = 8; 8 × 6 = 48. Volvemos al número del inicio.</p>
  <p class="respuesta"><strong>Respuesta:</strong> el resultado es 21.</p>
</article>

<article class="ejemplo">
  <h4>Ejemplo 3</h4>
  <p>Resuelve <span class="expr">3 × (12 − 4) + 20 ÷ (7 − 2)</span>.</p>
  <ol class="pasos-solucion">
    ${paso(1, 'Resolvemos los paréntesis: 12 − 4 = 8 y 7 − 2 = 5.', '3 × 8 + 20 ÷ 5')}
    ${paso(2, 'Multiplicación y división, de izquierda a derecha: 3 × 8 = 24 y 20 ÷ 5 = 4.', '24 + 4')}
    ${paso(3, 'La suma: 24 + 4 = 28.', '28')}
  </ol>
  <p class="comprobacion"><strong>Comprobación:</strong> con la propiedad distributiva, 3 × (12 − 4) = 3 × 12 − 3 × 4 = 36 − 12 = 24, igual que en el paso 2. Y 4 × 5 = 20 confirma la división.</p>
  <p class="respuesta"><strong>Respuesta:</strong> el resultado es 28.</p>
</article>

<article class="ejemplo">
  <h4>Ejemplo 4</h4>
  <p>Resuelve <span class="expr">{40 − [5 + 3 × (9 − 6)]} ÷ 2</span>.</p>
  <ol class="pasos-solucion">
    ${paso(1, 'Empezamos por el paréntesis, que está más adentro: 9 − 6 = 3.', '{40 − [5 + 3 × 3]} ÷ 2')}
    ${paso(2, 'Ahora el corchete, respetando la escalera: 3 × 3 = 9 y 5 + 9 = 14.', '{40 − 14} ÷ 2')}
    ${paso(3, 'Ahora la llave: 40 − 14 = 26.', '26 ÷ 2')}
    ${paso(4, 'Al final la división: 26 ÷ 2 = 13.', '13')}
  </ol>
  <p class="comprobacion"><strong>Comprobación:</strong> 13 × 2 = 26 y 26 + 14 = 40. Volvemos al número que estaba dentro de la llave.</p>
  <p class="respuesta"><strong>Respuesta:</strong> el resultado es 13.</p>
</article>

<article class="ejemplo">
  <h4>Ejemplo 5</h4>
  <p>En un juego, Tomás gana 3 rondas de 12 puntos cada una y 2 rondas de 5 puntos cada una. Luego pierde 9 puntos por una penalización. ¿Cuántos puntos tiene al final?</p>
  <p><strong>Usemos nuestra metodología L.A.R.A.</strong>, creada por el Prof. Marcos Vergara para resolver problemas: Leer, Analizar, Resolver y Argumentar.</p>
  <div class="lara-fila lara-leer">
    <div class="lara-letra"><span aria-hidden="true">L</span><strong>Leer</strong><small>Leemos dos veces para comprender</small></div>
    <div class="lara-texto"><p><b>Leemos</b> dos veces, con cuidado, y resaltamos lo que plantea el problema:</p><p class="resaltado">En un juego, Tomás <mark>gana 3 rondas de 12 puntos cada una</mark> y <mark>2 rondas de 5 puntos cada una</mark>. Luego <mark>pierde 9 puntos</mark> por una penalización. <mark>¿Cuántos puntos tiene al final?</mark></p></div>
  </div>
  <div class="lara-fila lara-analizar">
    <div class="lara-letra"><span aria-hidden="true">A</span><strong>Analizar</strong><small>Elegimos las operaciones y el orden</small></div>
    <div class="lara-texto"><p><b>Analizamos</b> cada expresión y vemos qué operación debemos usar:</p><ul><li><strong>«3 rondas de 12»</strong>, que matemáticamente significa multiplicar: 3 × 12.</li><li><strong>«2 rondas de 5»</strong>, que matemáticamente significa multiplicar: 2 × 5.</li><li><strong>«pierde 9 puntos»</strong>, que matemáticamente significa restar: − 9.</li><li>Como gana en ambos casos, <strong>sumamos</strong> los dos resultados; como luego pierde, <strong>restamos</strong>. Al pasar de lo literal a lo numérico, queda:</li></ul><p><span class="expr-bloque">3 × 12 + 2 × 5 − 9</span></p><p><strong>Orden:</strong> primero multiplicar; luego sumar y restar de izquierda a derecha.</p></div>
  </div>
  <div class="lara-fila lara-resolver">
    <div class="lara-letra"><span aria-hidden="true">R</span><strong>Resolver</strong><small>Hacemos las operaciones</small></div>
    <div class="lara-texto"><p><b>Resolvemos</b> según el orden:</p><div class="lara-dos"><div><p><strong>Paso 1.</strong> Multiplicamos: 3 × 12 = 36 y 2 × 5 = 10.<span class="expr-bloque">36 + 10 − 9</span></p><p><strong>Paso 2.</strong> Sumamos: 36 + 10 = 46.<span class="expr-bloque">46 − 9</span></p><p><strong>Paso 3.</strong> Restamos: 46 − 9 = 37.<span class="expr-bloque">37</span></p></div><svg class="esquema" viewBox="0 0 286 230" role="img" aria-label="Esquema: 3 por 12 da 36 y 2 por 5 da 10; 36 más 10 da 46; 46 menos 9 da 37"><g stroke="#2F6FD0" stroke-width="2.5" stroke-linecap="round" fill="none"><path d="M60 42L72 68M72.6 59.0L72 68L64.8 62.6"/><path d="M172 42L167 68M172.7 61.1L167 68L164.3 59.4"/><path d="M252 42L247 68M252.7 61.1L247 68L244.3 59.4"/><path d="M80 102L114 128M110.3 119.8L114 128L105.1 126.6"/><path d="M163 102L130 128M138.9 126.5L130 128L133.5 119.7"/><path d="M244 102L220 128M228.5 125.1L220 128L222.2 119.3"/><path d="M126 162L158 188M154.6 179.7L158 188L149.1 186.4"/><path d="M214 162L178 188M186.9 186.9L178 188L181.9 179.9"/></g><g font-family="Nunito,sans-serif" font-weight="900" font-size="24" text-anchor="middle"><text x="56" y="32" fill="#A84E00">3 × 12</text><text x="118" y="32" fill="#1B2A6B">+</text><text x="172" y="32" fill="#A84E00">2 × 5</text><text x="222" y="32" fill="#1B2A6B">−</text><text x="252" y="32" fill="#1B2A6B">9</text><text x="24" y="92" fill="#1B2A6B">=</text><text x="76" y="92" fill="#A84E00">36</text><text x="122" y="92" fill="#1B2A6B">+</text><text x="166" y="92" fill="#A84E00">10</text><text x="212" y="92" fill="#1B2A6B">−</text><text x="246" y="92" fill="#1B2A6B">9</text><text x="24" y="152" fill="#1B2A6B">=</text><text x="122" y="152" fill="#A84E00">46</text><text x="172" y="152" fill="#1B2A6B">−</text><text x="216" y="152" fill="#1B2A6B">9</text><text x="24" y="212" fill="#1B2A6B">=</text><text x="168" y="212" fill="#A84E00">37</text></g></svg></div></div>
  </div>
  <div class="lara-fila lara-argumentar">
    <div class="lara-letra"><span aria-hidden="true">A</span><strong>Argumentar</strong><small>Respondemos la pregunta de forma clara y coherente</small></div>
    <div class="lara-texto"><p><b>Argumentamos</b> con una respuesta coherente a la pregunta:</p><p><strong>¿Cuántos puntos tiene al final?</strong></p><p>Tomás tiene <strong>37 puntos</strong> al final. Porque ganó 36 + 10 = 46 puntos y perdió 9: 46 − 9 = 37.</p></div>
  </div>
  <p class="lara-nota">En el siguiente problema aplicamos los mismos cuatro momentos, de forma breve.</p>
</article>

${problema({ n: 6,
  enunciado: 'Ana compra 4 cuadernos de S/ 6 cada uno y 3 lapiceros de S/ 2 cada uno. Paga con S/ 50. ¿Cuánto recibe de vuelto?',
  resaltado: 'Ana compra <mark>4 cuadernos de S/ 6 cada uno</mark> y <mark>3 lapiceros de S/ 2 cada uno</mark>. <mark>Paga con S/ 50</mark>. ¿Cuánto <mark>recibe de vuelto</mark>?',
  analisis: { titulo: 'Escribimos lo que gastó:', nombre: 'GASTO', partes: 'total cuadernos + total lapiceros',
    lista: [['4 cuadernos de S/ 6', '4 × 6'], ['3 lapiceros de S/ 2', '3 × 2']], dato: 'Paga con S/ 50, recibe vuelto', planteo: '50 − gasto' },
  video: 'vuelto-de-ana',
  expresion: '50 − (4 × 6 + 3 × 2)', cadena: ['50 − (4 × 6 + 3 × 2)', '50 − (24 + 6)', '50 − 30', '20'],
  respuesta: '<strong>¿Cuánto recibe de vuelto?</strong><br>Ana recibe <strong>20 soles</strong> de vuelto.' })}

${directo({ n: 7,
  enunciado: 'Una ciclista recorre cada día 15 km de ida y 12 km de vuelta. ¿Cuántos kilómetros recorre en 4 días?',
  cadena: ['4 × (15 + 12)', '4 × 27', '108'],
  respuesta: 'la ciclista recorre <strong>108 km</strong> en 4 días, porque cada día recorre 27 km.' })}

${directo({ n: 8,
  enunciado: 'Tres amigas compran una pizza de S/ 36 y 3 jugos de S/ 4 cada uno. Pagan todo en partes iguales. ¿Cuánto paga cada una?',
  cadena: ['(36 + 3 × 4) ÷ 3', '(36 + 12) ÷ 3', '48 ÷ 3', '16'],
  respuesta: 'cada amiga paga <strong>S/ 16</strong>, porque todo cuesta S/ 48 y lo reparten entre 3.' })}
`;

// ---------- Practica ----------
// Tipos: 'numero' (se escribe la respuesta), 'opcion' (la primera opción es la correcta; se baraja al mostrar),
// 'completar' (número que falta en {?}), 'aparear' (pares [expresión, resultado]), 'ordenar' (pasos en el orden correcto),
// 'vf' (verdadero o falso), 'error' (pasos con un error en el índice mal), 'parentesis' (números, ops, objetivo y pares correctos).
// expr/valor: se comprueban con el programa. otras: valores de las opciones incorrectas que también son expresiones.
export const PRACTICA = {
  bronce: [
    { tipo: 'opcion', enunciado: '¿Cuánto es <span class="expr">18 − 3 × 4</span>?', opciones: ['6', '60', '14'], expr: '18 − 3 × 4', valor: 6,
      pista: 'La multiplicación va antes que la resta.', solucion: '3 × 4 = 12; luego 18 − 12 = 6.' },
    { tipo: 'numero', enunciado: 'Lucía tiene 7 lápices de colores y compra 4 paquetes con 5 lápices cada uno. ¿Cuántos lápices tiene ahora?', expr: '7 + 4 × 5', valor: 27,
      pista: 'Calcula primero cuántos lápices trae la compra (4 × 5) y luego súmalos a los que tenía.', solucion: '7 + 4 × 5 = 7 + 20 = 27 lápices.' },
    { tipo: 'opcion', enunciado: 'Mateo tiene 9 galletas. Su abuela reparte 12 galletas en partes iguales entre Mateo y sus 2 hermanos. ¿Cuántas galletas tiene Mateo ahora?', opciones: ['13', '7', '21'], expr: '9 + 12 ÷ 3', valor: 13, otras: [['(9 + 12) ÷ 3', 7], ['9 + 12', 21]],
      pista: 'Las 12 galletas se reparten entre 3 niños. Lo que recibe Mateo se suma a lo que ya tenía.', solucion: '9 + 12 ÷ 3 = 9 + 4 = 13 galletas.' },
    { tipo: 'numero', enunciado: 'En un estante de la biblioteca hay 50 libros. En la mañana se prestan 20 y en la tarde devuelven 5. ¿Cuántos libros hay ahora en el estante?', expr: '50 − 20 + 5', valor: 35,
      pista: 'Sigue el orden de lo que pasa: resta los que se prestan y suma los que devuelven, de izquierda a derecha.', solucion: '50 − 20 + 5: 50 − 20 = 30; luego 30 + 5 = 35 libros.' },
    { tipo: 'completar', enunciado: 'Completa el número que falta en la solución.', plantilla: '7 + 2 × 5 = 7 + {?} = 17', expr: '2 × 5', valor: 10,
      pista: 'La multiplicación va antes que la suma. ¿Cuánto es 2 × 5?', solucion: '7 + 2 × 5 = 7 + 10 = 17. El número que falta es 10.' },
    { tipo: 'aparear', enunciado: 'Une cada operación con su resultado.', pares: [['36 ÷ 6 × 3', 18], ['6 × 4 − 10 ÷ 2', 19], ['8 × 5 ÷ 4 + 1', 11], ['25 + 5 × 3 − 10', 30]], expr: '36 ÷ 6 × 3', valor: 18,
      pista: 'Primero multiplicaciones y divisiones, de izquierda a derecha; después sumas y restas.', solucion: '36 ÷ 6 × 3 = 6 × 3 = 18; 6 × 4 − 10 ÷ 2 = 24 − 5 = 19; 8 × 5 ÷ 4 + 1 = 10 + 1 = 11; 25 + 5 × 3 − 10 = 25 + 15 − 10 = 30.' },
    { tipo: 'ordenar', enunciado: 'Ordena los pasos para resolver <span class="expr">100 − 4 × 9 + 6</span>. Tócalos en el orden correcto.', pasos: ['4 × 9 = 36', '100 − 36 = 64', '64 + 6 = 70'], expr: '100 − 4 × 9 + 6', valor: 70,
      pista: 'Primero va la multiplicación. Después, la resta y la suma de izquierda a derecha.', solucion: 'El orden es: 4 × 9 = 36; luego 100 − 36 = 64; al final 64 + 6 = 70.' },
    { tipo: 'vf', enunciado: 'En <span class="expr">20 − 8 + 2</span>, primero se suma 8 + 2.', verdadero: false, expr: '20 − 8 + 2', valor: 14, otras: [['20 − (8 + 2)', 10]],
      pista: 'La resta y la suma están en el mismo escalón.', solucion: 'Falso. Se va de izquierda a derecha: 20 − 8 = 12 y 12 + 2 = 14. Si se sumara primero, daría 10, que es incorrecto.' },
    { tipo: 'vf', enunciado: '<span class="expr">5 + 5 × 5</span> da 50.', verdadero: false, expr: '5 + 5 × 5', valor: 30, otras: [['(5 + 5) × 5', 50]],
      pista: '¿Qué va primero, la suma o la multiplicación?', solucion: 'Falso. Primero la multiplicación: 5 × 5 = 25, y luego 5 + 25 = 30. Daría 50 solo con paréntesis: (5 + 5) × 5 = 50.' },
    { tipo: 'error', enunciado: 'Carla resolvió <span class="expr">30 − 12 ÷ 3 + 2</span> así. ¿En qué paso se equivocó?', pasos: ['12 ÷ 3 = 4', '4 + 2 = 6', '30 − 6 = 24'], mal: 1, expr: '30 − 12 ÷ 3 + 2', valor: 28,
      pista: 'Después de dividir, la resta y la suma se hacen de izquierda a derecha.', solucion: 'En el paso 2. Después de 12 ÷ 3 = 4 queda 30 − 4 + 2, y se va de izquierda a derecha: 30 − 4 = 26 y 26 + 2 = 28.' },
  ],
  plata: [
    { tipo: 'opcion', enunciado: '¿Qué operación se hace primero en <span class="expr">30 − [4 + 2 × (7 − 3)]</span>?', opciones: ['7 − 3', '2 × 7', '30 − 4'], expr: '30 − [4 + 2 × (7 − 3)]', valor: 18,
      pista: 'Busca el signo de agrupación que está más adentro.', solucion: 'Primero 7 − 3 = 4. Luego 2 × 4 = 8, 4 + 8 = 12 y 30 − 12 = 18.' },
    { tipo: 'numero', enunciado: 'Diego tenía S/ 18. Gastó S/ 2 en un lápiz y S/ 4 en un borrador. Su hermana ahorró el triple de lo que le quedó a Diego. ¿Cuántos soles ahorró su hermana?', expr: '[18 − (2 + 4)] × 3', valor: 36,
      pista: 'Primero lo que gastó Diego (2 + 4), luego lo que le quedó, y al final el triple.', solucion: '[18 − (2 + 4)] × 3 = [18 − 6] × 3 = 12 × 3 = 36. Su hermana ahorró S/ 36.' },
    { tipo: 'opcion', enunciado: 'En una excursión, 2 adultos y 3 niños se reparten en partes iguales 60 caramelos. Luego cada uno regala 8. ¿Qué expresión calcula cuántos caramelos le quedan a cada uno?', opciones: ['60 ÷ (2 + 3) − 8', '60 ÷ 2 + 3 − 8', '60 − 8 × (2 + 3)'], expr: '60 ÷ (2 + 3) − 8', valor: 4, otras: [['60 ÷ 2 + 3 − 8', 25], ['60 − 8 × (2 + 3)', 20]],
      pista: 'Se reparte entre todas las personas: 2 + 3. Ese total va entre paréntesis.', solucion: '60 ÷ (2 + 3) − 8 = 60 ÷ 5 − 8 = 12 − 8 = 4 caramelos para cada uno.' },
    { tipo: 'numero', enunciado: 'Cada caja tiene 9 manzanas rojas y 6 verdes. Una frutería compra 11 cajas y regala 7 cajas a un comedor. ¿Cuántas manzanas le quedan a la frutería?', expr: '(9 + 6) × (11 − 7)', valor: 60,
      pista: 'Calcula cuántas manzanas hay en una caja y cuántas cajas quedan. Luego multiplica.', solucion: '(9 + 6) × (11 − 7) = 15 × 4 = 60 manzanas.' },
    { tipo: 'completar', enunciado: 'Completa el número que falta en la solución.', plantilla: '5 × (8 − 3) − 12 ÷ 4 = 5 × 5 − {?} = 22', expr: '12 ÷ 4', valor: 3,
      pista: 'Después del paréntesis, ¿qué operación queda a la derecha de la resta?', solucion: '5 × (8 − 3) − 12 ÷ 4 = 5 × 5 − 3 = 25 − 3 = 22. El número que falta es 3, porque 12 ÷ 4 = 3.' },
    { tipo: 'aparear', enunciado: 'Une cada operación con su resultado.', pares: [['(14 + 6) ÷ 4 × 3', 15], ['7 × [10 − (12 ÷ 4)]', 49], ['[5 × 6 − (8 + 7)] ÷ 3', 5], ['4 × [3 + 5 × (6 − 4)]', 52]], expr: '(14 + 6) ÷ 4 × 3', valor: 15,
      pista: 'Empieza siempre por el signo de agrupación que está más adentro.', solucion: '(14 + 6) ÷ 4 × 3 = 20 ÷ 4 × 3 = 15; 7 × [10 − (12 ÷ 4)] = 7 × [10 − 3] = 49; [5 × 6 − (8 + 7)] ÷ 3 = [30 − 15] ÷ 3 = 5; 4 × [3 + 5 × (6 − 4)] = 4 × [3 + 10] = 52.' },
    { tipo: 'ordenar', enunciado: 'Ordena los pasos para resolver <span class="expr">2 × [15 − (3 + 4)] + 6</span>. Tócalos en el orden correcto.', pasos: ['3 + 4 = 7', '15 − 7 = 8', '2 × 8 = 16', '16 + 6 = 22'], expr: '2 × [15 − (3 + 4)] + 6', valor: 22,
      pista: 'De adentro hacia afuera: paréntesis, corchete y después lo que queda fuera.', solucion: 'El orden es: 3 + 4 = 7; luego 15 − 7 = 8; luego 2 × 8 = 16; al final 16 + 6 = 22.' },
    { tipo: 'vf', enunciado: '<span class="expr">48 ÷ 6 × 2</span> da lo mismo que <span class="expr">48 ÷ (6 × 2)</span>.', verdadero: false, expr: '48 ÷ 6 × 2', valor: 16, otras: [['48 ÷ (6 × 2)', 4]],
      pista: 'Resuelve las dos expresiones y compáralas.', solucion: 'Falso. 48 ÷ 6 × 2 = 8 × 2 = 16, pero 48 ÷ (6 × 2) = 48 ÷ 12 = 4. El paréntesis cambia el orden.' },
    { tipo: 'error', enunciado: 'Rosa resolvió <span class="expr">40 − (6 + 2) × 3</span> así. ¿En qué paso se equivocó?', pasos: ['6 + 2 = 8', '40 − 8 = 32', '32 × 3 = 96'], mal: 1, expr: '40 − (6 + 2) × 3', valor: 16,
      pista: 'Después del paréntesis, ¿qué va primero: la resta o la multiplicación?', solucion: 'En el paso 2. Después del paréntesis queda 40 − 8 × 3, y la multiplicación va antes que la resta: 8 × 3 = 24 y 40 − 24 = 16.' },
    { tipo: 'parentesis', enunciado: 'Elige dónde abrir y cerrar un paréntesis para que la igualdad sea correcta.', numeros: [4, 5, 2, 1], ops: ['×', '−', '+'], objetivo: 13, correctas: [[1, 2]], expr: '4 × (5 − 2) + 1', valor: 13,
      pista: 'Prueba encerrar una resta o una suma, para que se haga antes de multiplicar.', solucion: '4 × (5 − 2) + 1 = 4 × 3 + 1 = 12 + 1 = 13.' },
  ],
  oro: [
    { tipo: 'numero', enunciado: 'En la tienda del colegio, Valeria compra 3 cuadernos de S/ 7 cada uno y 4 lápices de S/ 2 cada uno. Paga con S/ 50. ¿Cuántos soles recibe de vuelto?', expr: '50 − (3 × 7 + 4 × 2)', valor: 21,
      pista: 'Calcula primero cuánto gasta en total: 3 × 7 + 4 × 2. Luego réstalo de 50.', solucion: '50 − (3 × 7 + 4 × 2) = 50 − (21 + 8) = 50 − 29 = 21. Recibe S/ 21 de vuelto.' },
    { tipo: 'numero', enunciado: 'En un partido de baloncesto, un equipo anotó 12 canastas de 2 puntos, 5 triples de 3 puntos y 9 tiros libres de 1 punto. ¿Cuántos puntos anotó en total?', expr: '12 × 2 + 5 × 3 + 9 × 1', valor: 48,
      pista: 'Multiplica cada tipo de tiro por sus puntos y luego suma.', solucion: '12 × 2 + 5 × 3 + 9 × 1 = 24 + 15 + 9 = 48 puntos.' },
    { tipo: 'numero', enunciado: 'Un bus sale con 38 pasajeros. En la primera parada bajan 9 y suben 14. En la segunda parada bajan 21. ¿Cuántos pasajeros quedan en el bus?', expr: '38 − 9 + 14 − 21', valor: 22,
      pista: 'Sigue el orden del viaje: resta los que bajan y suma los que suben, de izquierda a derecha.', solucion: '38 − 9 + 14 − 21: 38 − 9 = 29; 29 + 14 = 43; 43 − 21 = 22 pasajeros.' },
    { tipo: 'numero', enunciado: 'Una profesora tiene 5 cajas con 24 marcadores cada una. Reparte todos los marcadores en partes iguales entre 8 grupos. ¿Cuántos marcadores recibe cada grupo?', expr: '5 × 24 ÷ 8', valor: 15,
      pista: 'Primero calcula cuántos marcadores hay en total y luego reparte.', solucion: '5 × 24 ÷ 8 = 120 ÷ 8 = 15 marcadores por grupo.' },
    { tipo: 'numero', enunciado: 'En un videojuego, Sofía abre 6 cofres con 25 monedas cada uno. Gasta 40 monedas en una armadura y reparte lo que le queda en partes iguales con su hermano. ¿Cuántas monedas recibe cada uno?', expr: '(6 × 25 − 40) ÷ 2', valor: 55,
      pista: 'Lo que le queda va entre paréntesis, porque se calcula antes de repartir.', solucion: '(6 × 25 − 40) ÷ 2 = (150 − 40) ÷ 2 = 110 ÷ 2 = 55 monedas para cada uno.' },
    { tipo: 'numero', enunciado: 'Para un cumpleaños se preparan 4 jarras de jugo que alcanzan para 6 vasos cada una y 3 botellas que alcanzan para 8 vasos cada una. Si cada invitado toma 2 vasos, ¿para cuántos invitados alcanza?', expr: '(4 × 6 + 3 × 8) ÷ 2', valor: 24,
      pista: 'Calcula primero el total de vasos y luego divide entre 2.', solucion: '(4 × 6 + 3 × 8) ÷ 2 = (24 + 24) ÷ 2 = 48 ÷ 2 = 24 invitados.' },
    { tipo: 'opcion', enunciado: 'Un club de fútbol compra 3 pelotas de S/ 45 cada una y 2 redes de S/ 30 cada una. Cinco entrenadores pagan la compra en partes iguales. ¿Qué expresión calcula cuánto paga cada uno?', opciones: ['(3 × 45 + 2 × 30) ÷ 5', '3 × 45 + 2 × 30 ÷ 5', '3 × (45 + 2) × 30 ÷ 5'], expr: '(3 × 45 + 2 × 30) ÷ 5', valor: 39, otras: [['3 × 45 + 2 × 30 ÷ 5', 147], ['3 × (45 + 2) × 30 ÷ 5', 846]],
      pista: 'Primero se calcula el total de la compra y después se reparte entre los cinco.', solucion: '(3 × 45 + 2 × 30) ÷ 5 = (135 + 60) ÷ 5 = 195 ÷ 5 = 39. Cada uno paga S/ 39.' },
    { tipo: 'ordenar', enunciado: 'Ordena los pasos para resolver <span class="expr">{3 × [20 − (5 + 1) × 2] + 6} ÷ 6</span>. Tócalos en el orden correcto.', pasos: ['5 + 1 = 6', '6 × 2 = 12', '20 − 12 = 8', '3 × 8 = 24', '24 + 6 = 30', '30 ÷ 6 = 5'], expr: '{3 × [20 − (5 + 1) × 2] + 6} ÷ 6', valor: 5,
      pista: 'De adentro hacia afuera: paréntesis, corchete, llave y al final la división. Dentro de cada uno, respeta la escalera.', solucion: 'El orden es: 5 + 1 = 6; 6 × 2 = 12; 20 − 12 = 8; 3 × 8 = 24; 24 + 6 = 30; al final 30 ÷ 6 = 5.' },
    { tipo: 'error', enunciado: 'Andrés resolvió <span class="expr">36 − 4 × (2 + 3) ÷ 2</span> así. ¿En qué paso se equivocó?', pasos: ['2 + 3 = 5', '4 × 5 = 20', '36 − 20 = 16', '16 ÷ 2 = 8'], mal: 2, expr: '36 − 4 × (2 + 3) ÷ 2', valor: 26,
      pista: 'Cuando queda 36 − 20 ÷ 2, ¿qué va primero?', solucion: 'En el paso 3. Después de 4 × 5 = 20 queda 36 − 20 ÷ 2, y la división va antes que la resta: 20 ÷ 2 = 10 y 36 − 10 = 26.' },
    { tipo: 'parentesis', enunciado: 'Elige dónde abrir y cerrar un paréntesis para que la igualdad sea correcta.', numeros: [2, 5, 3, 4], ops: ['×', '+', '×'], objetivo: 64, correctas: [[1, 2]], expr: '2 × (5 + 3) × 4', valor: 64,
      pista: 'Prueba encerrar la suma, para que se haga antes de las multiplicaciones.', solucion: '2 × (5 + 3) × 4 = 2 × 8 × 4 = 64. Con el paréntesis en otro lugar no da 64.' },
  ],
};
