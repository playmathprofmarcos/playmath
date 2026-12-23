// Genera el PDF «Lo esencial» (una hoja A4) de un tema a partir de su página ya construida. Necesita Playwright.
// Uso: node herramientas/generar-esencial.cjs 1ro/aritmetica/multiplicar-a-lo-grande
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const { chromium } = require('playwright');

(async () => {
  const raiz = path.resolve(__dirname, '..');
  const ruta = process.argv[2].replace(/\/$/, '');
  const slug = path.basename(ruta);
  const nav = await chromium.launch();
  const pag = await nav.newPage();
  await pag.goto(pathToFileURL(path.join(raiz, ruta, 'index.html')).href);
  await pag.evaluate(() => {
    const titulo = document.querySelector('.titulo-tema').textContent;
    const formal = document.querySelector('.nombre-formal-grande').textContent;
    const cajas = document.querySelector('.esencial').outerHTML;
    const logo = document.querySelector('.marca img').src;
    document.body.innerHTML = `<div class="hoja"><header><img src="${logo}" alt=""><div><h1>${titulo}</h1><p>${formal} · 1.° de secundaria · Lo esencial</p></div></header>${cajas}<footer><strong>¡LA VIDA ES MARAVILLOSA!!!</strong><br>Prof. Marcos Vergara · playmathprofmarcos.github.io/playmath</footer></div>`;
    const css = document.createElement('style');
    css.textContent = `@page { size: A4; margin: 0; } html { font-size: 16px; } body { background: #fff; line-height: 1.45; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      .hoja { width: 210mm; height: 296mm; padding: 13mm 13mm 10mm; display: flex; flex-direction: column; }
      header { display: flex; align-items: center; gap: 16px; border-bottom: 6px solid #FFD400; padding-bottom: 12px; margin-bottom: 16px; }
      header img { width: 84px; height: 84px; } header h1 { font-size: 32px; margin: 0; } header p { margin: 0; font-weight: 800; color: #4A5687; }
      .esencial { grid-template-columns: 1fr 1fr; gap: 14px; max-width: none; flex: 1; align-content: stretch; }
      .esencial-caja { border-style: solid; border-width: 6px 1.5px 1.5px; border-left-color: #D5D9E8; border-right-color: #D5D9E8; border-bottom-color: #D5D9E8; box-shadow: none; padding: 12px 14px; } .esencial-caja h3 { font-size: 1.2rem; } .esencial-caja li, .esencial-caja p { margin-bottom: 7px; } .esencial-caja td { padding: 5px 4px 5px 0; font-size: .95em; }
      footer { text-align: center; padding-top: 14px; } footer strong { color: #B0136F; font-size: 20px; }`;
    document.head.appendChild(css);
  });
  await pag.evaluate(() => document.fonts.ready);
  await pag.waitForTimeout(400);
  const dir = path.join(raiz, 'assets/descargas');
  fs.mkdirSync(dir, { recursive: true });
  const salida = path.join(dir, `lo-esencial-${slug}.pdf`);
  await pag.pdf({ path: salida, preferCSSPageSize: true, printBackground: true });
  await nav.close();
  console.log('Listo:', salida);
})();
