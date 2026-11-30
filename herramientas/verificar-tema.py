#!/usr/bin/env python3
"""Verifica la matemática de un tema de PlayMath.
Uso: python3 herramientas/verificar-tema.py herramientas/temas/que-se-resuelve-primero.mjs
- Evalúa cada expresión con su valor declarado (fracciones exactas).
- Exige divisiones exactas y restas que no den negativos (números naturales).
- Comprueba que cada pregunta de opción tenga una sola respuesta correcta.
- Busca en todos los textos cadenas «A = B = C» y comprueba que sean iguales
  (se omiten los ejemplos marcados como incorrectos).
"""
import ast, html, json, re, subprocess, sys
from fractions import Fraction

ruta = sys.argv[1]
datos = json.loads(subprocess.check_output(['node', '-e',
    f"import('./{ruta}').then(m=>console.log(JSON.stringify(m)))"]))
errores = []

def normal(s):
    s = html.unescape(re.sub(r'<[^>]+>', '', s))
    return (s.replace('×', '*').replace('÷', '/').replace('−', '-')
             .replace('[', '(').replace(']', ')').replace('{', '(').replace('}', ')'))

def evaluar(expr):
    arbol = ast.parse(normal(expr), mode='eval')
    def ev(n):
        if isinstance(n, ast.Expression): return ev(n.body)
        if isinstance(n, ast.Constant): return Fraction(n.value)
        if isinstance(n, ast.BinOp):
            a, b = ev(n.left), ev(n.right)
            if isinstance(n.op, ast.Add): return a + b
            if isinstance(n.op, ast.Sub):
                if a - b < 0: raise ValueError(f'resta negativa {a}-{b}')
                return a - b
            if isinstance(n.op, ast.Mult): return a * b
            if isinstance(n.op, ast.Div):
                if b == 0: raise ValueError('división entre 0')
                if (a / b).denominator != 1: raise ValueError(f'división no exacta {a}/{b}')
                return a / b
        raise ValueError('expresión no válida')
    return ev(arbol)

def comprobar(expr, valor, donde):
    try:
        r = evaluar(expr)
    except Exception as e:
        errores.append(f'{donde}: {expr}: {e}'); return None
    if r != valor: errores.append(f'{donde}: {expr} = {r}, pero dice {valor}')
    return r

n = 0
for i, r in enumerate(datos['RETOS'], 1):
    comprobar(r['expr'], r['valor'], f'Reto {i}'); n += 1
    for e, v in r.get('otras', []): comprobar(e, v, f'Reto {i} (otra)'); n += 1
    ops = r['opciones']
    if len(set(ops)) != len(ops): errores.append(f'Reto {i}: opciones repetidas')
    correctas = []
    for k, o in enumerate(ops):
        if re.fullmatch(r'\d+', o): ok = int(o) == r['valor']
        else: ok = evaluar(o) == r['valor']
        if ok: correctas.append(k)
    if correctas != [r['correcta']]: errores.append(f'Reto {i}: opciones correctas {correctas}, se esperaba [{r["correcta"]}]')

for e, v in datos['COMPROBACIONES_APRENDE']:
    comprobar(e, v, 'Aprende'); n += 1

for nivel, preguntas in datos['PRACTICA'].items():
    if len(preguntas) != 10: errores.append(f'{nivel}: tiene {len(preguntas)} preguntas')
    for i, q in enumerate(preguntas, 1):
        d = f'Practica {nivel} {i}'
        comprobar(q['expr'], q['valor'], d); n += 1
        for e, v in q.get('otras', []): comprobar(e, v, d + ' (otra)'); n += 1
        if q['tipo'] == 'opcion':
            ops = q['opciones']
            if len(set(ops)) != len(ops): errores.append(f'{d}: opciones repetidas')
            num = [o for o in ops if re.fullmatch(r'\d+', o)]
            if len(num) == len(ops):
                if int(ops[0]) != q['valor']: errores.append(f'{d}: la primera opción no es el valor')
                if any(int(o) == q['valor'] for o in ops[1:]): errores.append(f'{d}: hay otra opción correcta')
            elif all(re.fullmatch(r'[\d\s+×÷−()\[\]{}]+', o) for o in ops) and 'primero' not in q['enunciado']:
                vals = [evaluar(o) for o in ops]
                if vals[0] != q['valor'] or vals[1:].count(q['valor']): errores.append(f'{d}: opciones de expresión incorrectas {vals}')

# Cadenas «A = B = C» en todos los textos
textos = [('Aprende', re.sub(r'<p class="mal">.*?</p>', '', datos['APRENDE'], flags=re.S))]
textos += [(f'Reto {i} explicación', r['explicacion']) for i, r in enumerate(datos['RETOS'], 1)]
for nivel, preguntas in datos['PRACTICA'].items():
    for i, q in enumerate(preguntas, 1):
        textos += [(f'{nivel} {i} solución', q['solucion']), (f'{nivel} {i} pista', q['pista'])]
cadenas = 0
patron = re.compile(r'[\d(\[{][\d\s+×÷−()\[\]{}]*(?:=\s*[\d(\[{][\d\s+×÷−()\[\]{}]*)+')
for donde, t in textos:
    plano = html.unescape(re.sub(r'<[^>]+>', ' ', t))
    for m in patron.finditer(plano):
        partes = [p.strip() for p in m.group(0).split('=')]
        partes = [p for p in partes if p]
        if len(partes) < 2: continue
        try:
            vals = [evaluar(p) for p in partes]
        except Exception as e:
            errores.append(f'{donde}: «{m.group(0).strip()}»: {e}'); continue
        cadenas += 1
        if len(set(vals)) != 1: errores.append(f'{donde}: «{m.group(0).strip()}» no es igual: {vals}')

print(f'Expresiones comprobadas: {n}. Igualdades en textos: {cadenas}.')
if errores:
    print('ERRORES:'); [print(' -', e) for e in errores]; sys.exit(1)
print('Todo correcto.')
