# PlayMath

Biblioteca virtual de matemática del Prof. Marcos Vergara.
Sitio: https://playmathprofmarcos.github.io/playmath/

## Cómo se genera

Las páginas se generan con Node (sin dependencias):

```
node herramientas/construir.mjs                 # genera el sitio en la raíz del repositorio
node herramientas/construir.mjs --vista-previa --salida /ruta   # copia navegable sin servidor
```

- `herramientas/datos-1ro.mjs`: lista aprobada de temas de 1.° de secundaria.
- `herramientas/inicio.html`: diseño de la página de inicio (portada, reto del cuadrado, grados).
- `assets/`: estilos, JavaScript, fuentes (Nunito, licencia OFL) e imágenes.
- `herramientas/temas/`: contenido de cada tema. Las potencias y raíces se escriben `2^{3}`, `√{49}` y `∛{125}`.
- `herramientas/verificar-tema.py`: comprueba todos los cálculos de un tema.
- `herramientas/cifrar-niveles.mjs`: cifra los niveles que se abren con código. Las preguntas y el código **no se suben** a este repositorio, que es público; aquí solo está el archivo `.cifrado.json`.
- `herramientas/generar-esencial.cjs`: genera el PDF «Lo esencial» a partir de la página del tema.
- `google9e46a0b7ed3ccf9b.html`: verificación de Google Search Console. No borrar.

El sitio no usa cookies ni servicios externos. El progreso se guarda solo en el navegador (`localStorage`).

¡LA VIDA ES MARAVILLOSA!!! – Prof. Marcos Vergara
