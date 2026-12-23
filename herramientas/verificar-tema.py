#!/usr/bin/env python3
"""Verifica la matemática de un tema de PlayMath.
Uso: python3 herramientas/verificar-tema.py herramientas/temas/que-se-resuelve-primero.mjs [preguntas-privadas.mjs]
- Entiende potencias 2^{3}, raíces cuadradas √{49} y raíces cúbicas ∛{125}, que deben ser exactas.
- Evalúa cada expresión con su valor declarado (fracciones exactas).
- Exige divisiones exactas y restas que no den negativos (números naturales).
- Comprueba que cada pregunta de opción tenga una sola respuesta correcta.
- Revisa los tipos completar, aparear, ordenar, verdadero o falso, encontrar el error y paréntesis.
- Busca en todos los textos cadenas «A = B = C» y comprueba que sean iguales
  (se omiten los ejemplos marcados como incorrectos).
"""
import ast, html, json, os, re, subprocess, sys
from fractions import Fraction

def leer(ruta):
    return json.loads(subprocess.check_output(['node', '-e',
        "import(process.argv[1]).then(m=>console.log(JSON.stringify(m)))", os.path.abspath(ruta)]))
datos = leer(sys.argv[1])
if len(sys.argv) > 2: datos['PRACTICA'].update(leer(sys.argv[2])['PRACTICA_CON_CODIGO'])
errores = []

def normal(s):
    s = html.unescape(re.sub(r'<[^>]+>', '', s))
    s = re.sub(r'(?<=\d)[ \u00a0](?=\d{3}(?!\d))', '', s)
    s = re.sub(r'\^\{(\d+)\}', r'**\1', s)
    s = re.sub(r'√\{([^{}]*)\}', r'R2(\1)', s)
    s = re.sub(r'∛\{([^{}]*)\}', r'R3(\1)', s)
    return (s.replace('×', '*').replace('÷', '/').replace('−', '-')
             .replace('[', '(').replace(']', ')').replace('{', '(').replace('}', ')'))

def evaluar(expr):
    arbol = ast.parse(normal(expr).strip(), mode='eval')
    def ev(n):
        if isinstance(n, ast.Expression): return ev(n.body)
        if isinstance(n, ast.Constant): return Fraction(n.value)
        if isinstance(n, ast.Call) and n.func.id in ('R2', 'R3'):
            x, g = ev(n.args[0]), int(n.func.id[1])
            y = round(float(x) ** (1 / g))
            if y ** g != x: raise ValueError(f'raíz no exacta de {x}')
            return Fraction(y)
        if isinstance(n, ast.BinOp):
            a, b = ev(n.left), ev(n.right)
            if isinstance(n.op, ast.Pow):
                if a == 0 and b == 0: raise ValueError('0 elevado a 0')
                return a ** b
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
        t = q['tipo']
        if t not in ('numero', 'opcion', 'completar', 'aparear', 'ordenar', 'vf', 'error', 'parentesis'):
            errores.append(f'{d}: tipo desconocido {t}')
        if t == 'completar':
            if q['plantilla'].count('{?}') != 1: errores.append(f'{d}: la plantilla debe tener un solo hueco')
            linea = q['plantilla'].replace('{?}', ('^{%d}' if q.get('exponente') else '%d') % q['valor'])
            vals = [comprobar(x, evaluar(linea.split('=')[-1]), d + ' (completar)') for x in linea.split('=')]; n += 1
        if t == 'aparear':
            res = [v for _, v in q['pares']]
            if len(set(res)) != len(res): errores.append(f'{d}: resultados repetidos')
            for e, v in q['pares']: comprobar(e, v, d + ' (par)'); n += 1
        if t in ('ordenar', 'error'):
            pasos = q['pasos']
            if len(set(pasos)) != len(pasos): errores.append(f'{d}: pasos repetidos')
            for ps in pasos:
                izq, der = ps.split('=')
                comprobar(izq, evaluar(der), d + ' (paso)'); n += 1
            final = evaluar(pasos[-1].split('=')[1])
            if t == 'ordenar' and final != q['valor']: errores.append(f'{d}: el último paso no da {q["valor"]}')
            if t == 'error':
                if final == q['valor']: errores.append(f'{d}: el procedimiento con error llega al resultado correcto')
                if not 0 <= q['mal'] < len(pasos): errores.append(f'{d}: índice de error fuera de rango')
        if t == 'vf':
            if not isinstance(q['verdadero'], bool): errores.append(f'{d}: falta verdadero o falso')
        if t == 'parentesis':
            nums, ops = q['numeros'], q['ops']
            if len(ops) != len(nums) - 1: errores.append(f'{d}: números y operaciones no coinciden')
            if len(set(nums)) != len(nums): errores.append(f'{d}: números repetidos')
            ok = []
            for a in range(len(nums)):
                for c in range(a + 1, len(nums)):
                    if a == 0 and c == len(nums) - 1: continue
                    e = ''
                    for k, x in enumerate(nums):
                        if k: e += f' {ops[k-1]} '
                        e += ('(' if k == a else '') + str(x) + (')' if k == c else '')
                    try:
                        if evaluar(e) == q['objetivo']: ok.append([a, c])
                    except Exception:
                        pass
            if ok != sorted(q['correctas']): errores.append(f'{d}: paréntesis correctos {ok}, se declaró {q["correctas"]}')
            if q['valor'] != q['objetivo']: errores.append(f'{d}: valor distinto del objetivo')
        if t == 'opcion':
            ops = q['opciones']
            if len(set(ops)) != len(ops): errores.append(f'{d}: opciones repetidas')
            num = [o for o in ops if re.fullmatch(r'\d+', o)]
            if len(num) == len(ops):
                if int(ops[0]) != q['valor']: errores.append(f'{d}: la primera opción no es el valor')
                if any(int(o) == q['valor'] for o in ops[1:]): errores.append(f'{d}: hay otra opción correcta')
            elif all(re.fullmatch(r'[\d\s+×÷−()\[\]{}√∛^]+', o) for o in ops) and 'primero' not in q['enunciado']:
                vals = [evaluar(o) for o in ops]
                if vals[0] != q['valor'] or vals[1:].count(q['valor']): errores.append(f'{d}: opciones de expresión incorrectas {vals}')

# Cadenas «A = B = C» en todos los textos
textos = [('Aprende', re.sub(r'<p class="mal">.*?</p>', '', datos['APRENDE'], flags=re.S))]
textos += [('Lo esencial', datos.get('ESENCIAL', ''))]
textos += [(f'Reto {i} explicación', r['explicacion']) for i, r in enumerate(datos['RETOS'], 1)]
for nivel, preguntas in datos['PRACTICA'].items():
    for i, q in enumerate(preguntas, 1):
        textos += [(f'{nivel} {i} solución', q['solucion']), (f'{nivel} {i} pista', q['pista'])]
        for k, v in q.get('fallos', {}).items():
            textos += [(f'{nivel} {i} mensaje de error', v)]
            if q['tipo'] == 'opcion' and not 0 < int(k) < len(q['opciones']): errores.append(f'{nivel} {i}: mensaje para una opción que no existe')
            if q['tipo'] != 'opcion' and int(k) == q['valor']: errores.append(f'{nivel} {i}: mensaje de error para la respuesta correcta')
        textos += [(f'{nivel} {i} paso', ps) for ps in q.get('pasos', []) if q['tipo'] == 'ordenar']
cadenas = 0
patron = re.compile(r'[\d(\[{√∛][\d\s+×÷−()\[\]{}√∛^]*(?:=\s*[\d(\[{√∛][\d\s+×÷−()\[\]{}√∛^]*)+')
for donde, t in textos:
    t = re.sub(r'</?(?:p|li|ul|ol|td|tr|h\d|div|caption|figcaption|table|text|article)\b[^>]*>', ' | ', t)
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
