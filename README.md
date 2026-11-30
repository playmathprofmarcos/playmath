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
- `assets/`: estilos, JavaScript, fuentes (Nunito, licencia OFL) e imágenes.
- `google9e46a0b7ed3ccf9b.html`: verificación de Google Search Console. No borrar.

El sitio no usa cookies ni servicios externos. El progreso se guarda solo en el navegador (`localStorage`).

¡LA VIDA ES MARAVILLOSA!!! – Prof. Marcos Vergara
