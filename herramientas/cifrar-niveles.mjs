// Cifra los niveles con código de un tema. El archivo con las preguntas y el código NO se guardan en este repositorio, que es público.
// Uso: node herramientas/cifrar-niveles.mjs <tema.mjs> <preguntas-privadas.mjs> <archivo-con-el-código.txt>
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { cifrar, normalizarCodigo, prepararNiveles } from './formato.mjs';

const [tema, privado, archivoCodigo] = process.argv.slice(2).map((x) => path.resolve(x));
const M = await import(pathToFileURL(tema));
const P = await import(pathToFileURL(privado));
const codigo = fs.readFileSync(archivoCodigo, 'utf8').trim();
if (normalizarCodigo(codigo).length < 10) throw new Error('El código debe tener al menos 10 letras o números.');
const salida = tema.replace(/\.mjs$/, '.cifrado.json');
fs.writeFileSync(salida, JSON.stringify(cifrar(prepararNiveles(P.PRACTICA_CON_CODIGO, M.FIGURAS), codigo), null, 1) + '\n');
console.log('Listo:', salida);
