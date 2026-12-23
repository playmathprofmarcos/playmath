// Lista de temas de 1.° de secundaria aprobada por el Prof. Marcos Vergara (v4, 30-nov-2026).
// Unidad 1 de Aritmética con el orden aprobado al iniciar la Etapa 0.
// estado: 'preparacion' (Unidad 1, se está construyendo) | 'proximamente' | 'disponible'

export const CNEB = {
  cantidad: { corto: 'Cantidad', largo: 'Resuelve problemas de cantidad' },
  regularidad: { corto: 'Regularidad, equivalencia y cambio', largo: 'Resuelve problemas de regularidad, equivalencia y cambio' },
  forma: { corto: 'Forma, movimiento y localización', largo: 'Resuelve problemas de forma, movimiento y localización' },
  datos: { corto: 'Gestión de datos e incertidumbre', largo: 'Resuelve problemas de gestión de datos e incertidumbre' },
};

const t = (titulo, formal, cneb, nivelMas = false) => ({ titulo, formal, cneb, nivelMas });

export const ZONAS = [
  {
    slug: 'aritmetica', nombre: 'Aritmética', color: 'amarillo', cneb: 'cantidad',
    lema: 'Números, operaciones y divisibilidad.',
    unidades: [
      { nombre: 'Unidad 1. Números naturales y divisibilidad', estado: 'preparacion', temas: [
        t('¿Qué se resuelve primero?', 'Operaciones combinadas', 'cantidad'),
        t('Multiplicar a lo grande', 'Potenciación y radicación', 'cantidad'),
        t('Pistas para saber si se divide', 'Divisibilidad', 'cantidad', true),
        t('Los ladrillos de los números', 'Números primos y cantidad de divisores CD(N)', 'cantidad', true),
        t('Repartir y coincidir', 'MCD y MCM', 'cantidad', true),
        t('Contar en otras bases', 'Sistemas de numeración', 'cantidad', true),
      ] },
      { nombre: 'Unidad 2. Conjuntos y números enteros', estado: 'proximamente', temas: [
        t('Agrupar sin repetir', 'Conjuntos y diagramas de Venn', 'cantidad', true),
        t('Arriba y bajo cero', 'Números enteros: recta, valor absoluto y orden', 'cantidad'),
        t('Las reglas de los signos', 'Operaciones con números enteros', 'cantidad'),
      ] },
      { nombre: 'Unidad 3. Números racionales', estado: 'proximamente', temas: [
        t('Partes de un todo', 'Fracciones: significado, equivalencia y comparación', 'cantidad'),
        t('Cada número en su lugar', 'Números racionales en la recta numérica', 'cantidad', true),
        t('Juntar y quitar partes', 'Operaciones con fracciones', 'cantidad'),
        t('Después de la coma', 'Números decimales y su relación con las fracciones', 'cantidad'),
      ] },
      { nombre: 'Unidad 4. Magnitudes y proporcionalidad', estado: 'proximamente', temas: [
        t('Medir y convertir', 'Magnitudes: tiempo, masa y moneda', 'cantidad'),
        t('Comparar con razón', 'Razones y proporciones', 'regularidad'),
        t('Si uno sube, ¿el otro también?', 'Magnitudes proporcionales y regla de tres simple', 'regularidad'),
        t('De cada cien', 'Porcentajes, aumentos y descuentos', 'cantidad'),
      ] },
    ],
  },
  {
    slug: 'algebra', nombre: 'Álgebra', color: 'magenta', cneb: 'regularidad',
    lema: 'Patrones, letras y ecuaciones.',
    unidades: [{ nombre: null, estado: 'proximamente', temas: [
      t('¿Qué sigue?', 'Patrones y sucesiones', 'regularidad'),
      t('Saltos iguales', 'Progresión aritmética', 'regularidad'),
      t('Traducir al idioma de las letras', 'Lenguaje algebraico y expresiones algebraicas', 'regularidad'),
      t('Ladrillos con letras', 'Monomios y polinomios: grado, términos semejantes y valor numérico', 'regularidad'),
      t('La balanza en equilibrio', 'Ecuaciones de primer grado', 'regularidad'),
      t('Del enunciado a la ecuación', 'Problemas con ecuaciones de primer grado', 'regularidad'),
      t('Más que, menos que', 'Desigualdades e inecuaciones sencillas (x > a, x < b)', 'regularidad'),
      t('Parejas ordenadas', 'Producto cartesiano y relaciones', 'regularidad', true),
      t('Mapas de puntos', 'Plano cartesiano y funciones', 'regularidad'),
      t('Cambios que van parejos', 'Función lineal', 'regularidad'),
    ] }],
  },
  {
    slug: 'geometria', nombre: 'Geometría', color: 'celeste', cneb: 'forma',
    lema: 'Formas, medidas y movimientos.',
    unidades: [{ nombre: null, estado: 'proximamente', temas: [
      t('Las piezas básicas', 'Punto, recta, segmento y rayo', 'forma'),
      t('Abrir y medir', 'Ángulos: medida, clasificación y pares de ángulos', 'forma'),
      t('Vías que nunca se cruzan', 'Rectas paralelas cortadas por una secante', 'forma'),
      t('Tres lados, mil formas', 'Triángulos: clasificación y propiedades', 'forma'),
      t('El secreto del triángulo recto', 'Teorema de Pitágoras', 'forma', true),
      t('Figuras de muchos lados', 'Polígonos y cuadriláteros', 'forma'),
      t('Bordes y superficies', 'Perímetro y área de figuras planas', 'forma'),
      t('Todo lo redondo', 'Circunferencia y círculo', 'forma'),
      t('Cajas de muchas formas', 'Prismas: elementos y desarrollo', 'forma'),
      t('¿Cuánto cabe?', 'Volumen y capacidad', 'forma'),
      t('Mover sin deformar', 'Traslación, reflexión y rotación', 'forma'),
      t('Igual forma, otro tamaño', 'Semejanza, ampliaciones, reducciones y escalas', 'forma'),
    ] }],
  },
  {
    slug: 'estadistica-y-probabilidad', nombre: 'Estadística y probabilidad', color: 'amarillo', cneb: 'datos',
    lema: 'Datos, gráficos y azar.',
    unidades: [{ nombre: null, estado: 'proximamente', temas: [
      t('¿A quién le preguntamos?', 'Población, muestra y variables estadísticas', 'datos'),
      t('Contar y ordenar datos', 'Tablas de frecuencia', 'datos'),
      t('Datos que se ven', 'Gráficos de barras, circulares y pictogramas', 'datos'),
      t('El dato que representa a todos', 'Media, mediana y moda', 'datos'),
      t('¿De cuántas maneras?', 'Principios de adición y multiplicación, y diagrama de árbol', 'datos', true),
      t('¿Qué puede pasar?', 'Experimentos aleatorios y espacio muestral', 'datos'),
      t('¿Qué tan probable es?', 'Probabilidad: regla de Laplace', 'datos'),
    ] }],
  },
  {
    slug: 'razonamiento-matematico', nombre: 'Razonamiento Matemático', color: 'magenta', cneb: null,
    lema: 'Lógica, ingenio y estrategia.',
    unidades: [{ nombre: null, estado: 'proximamente', temas: [
      t('Encuentra la regla', 'Sucesiones y distribuciones numéricas', 'regularidad'),
      t('Parejas con lógica', 'Analogías numéricas y gráficas', 'regularidad'),
      t('Símbolos inventados', 'Operadores matemáticos', 'regularidad'),
      t('Del problema a la operación', 'Planteo de problemas', 'regularidad'),
      t('Ayer, hoy y mañana', 'Problemas de edades', 'regularidad'),
      t('Volver al inicio', 'Método regresivo y falsa suposición', 'cantidad'),
      t('¿Quién está dónde?', 'Orden de información', 'cantidad'),
      t('Verdad o mentira', 'Razonamiento lógico', 'cantidad'),
      t('¿Cuántos hay?', 'Conteo de figuras', 'forma'),
      t('Ver en tres dimensiones', 'Cubos, vistas y desarrollos', 'forma'),
    ] }],
  },
  {
    slug: 'trigonometria', nombre: 'Trigonometría', color: 'celeste', cneb: null, especial: 'trigonometria',
    lema: 'Llega desde 3.° de secundaria.',
    unidades: [],
  },
];

export const GRADOS = [
  { slug: '1ro', nombre: '1.° de secundaria', corto: '1.°', activo: true },
  { slug: '2do', nombre: '2.° de secundaria', corto: '2.°' },
  { slug: '3ro', nombre: '3.° de secundaria', corto: '3.°' },
  { slug: '4to', nombre: '4.° de secundaria', corto: '4.°' },
  { slug: '5to', nombre: '5.° de secundaria', corto: '5.°' },
  { slug: 'pre', nombre: 'Pre', corto: 'Pre' },
];

// Otras palabras con las que se puede buscar un tema, además de su título y su nombre formal.
export const PALABRAS = {
  '¿Qué se resuelve primero?': ['paréntesis', 'corchetes', 'llaves', 'signos de agrupación', 'orden', 'jerarquía', 'sumas', 'restas', 'multiplicación', 'división'],
  'Pistas para saber si se divide': ['criterios', 'múltiplos', 'divisores'],
  'Los ladrillos de los números': ['compuestos', 'descomposición', 'factores', 'criba'],
  'Repartir y coincidir': ['máximo común divisor', 'mínimo común múltiplo'],
  'Contar en otras bases': ['binario', 'valor posicional', 'cambio de base'],
};
