# Matemática 1 — 2025, cuatrimestre 2: lo que hay que revisar

Borrador armado a partir de los 16 PDF del cuadernillo. Todo está en `estado: borrador`: hay que revisarlo antes de publicarlo.

**Las correcciones se hacen en el `solucion.json` del banco** (`../tps/<tema>/solucion.json`). Lo que se corrija a mano en la pizarra queda solo en ese dibujo y no llega a las otras cursadas que usan el mismo TP. Después de corregir: `node herramientas/validar.mjs` y `node herramientas/armar-cuadernillo.mjs`.

## General

- [ ] **La pizarra se dibujó con los 9 TP nuevos y se corrigieron los desbordamientos** (ya no queda ningún aviso de renglón más ancho que la hoja ni de «no entra al lado»). Igual conviene mirar hoja por hoja: notas que se pisan, fracciones o llaves cortadas entre hojas y cómo quedaron los gráficos de los generadores.
- [ ] Tablas de verdad que no entraban a lo ancho, partidas en dos con la receta C6 (repiten las columnas de las variables): TP 1 ej. 9, 10.b, 11.a y 11.b; TP 2 ej. 5 y 7.
- [ ] Sin `alLado`, para que no quede un aviso: TP 1 4.d, TP 2 10.f y la recta de TP 7 ej. 15 (van debajo).
- [ ] TP 5 (estructuras-algebraicas-a) y TP 11 (numeros-complejos-b) tenían el mismo enunciado que el banco: se usaron tal cual, sin resolver de nuevo.
- [ ] Los supuestos teóricos (conjuntos, relaciones, estructuras, ℕ y ℤ, reales) se compararon **solo por el texto** con los del banco y se reutilizaron (mismo orden que 2026 C2). Conviene mirar los PDF por si algún dibujo o fórmula en imagen es distinto.
- [ ] Se renombraron dos carpetas del banco porque la versión 2025 C2 es otra: `campos-numericos` → `campos-numericos-a` y `funciones` → `funciones-a` (con las rutas de los cuadernillos de 2026 C2 actualizadas).
- [ ] ℕ = {1, 2, 3, …} en todos los TP, como en el resto del banco.
- [ ] No se generaron los PDF ni la release (`cuadernillo-matematica-1-2025-c2`); el QR de la carátula ya apunta a esa release.
- [ ] Nada commiteado todavía.

| T.P. | Carpeta del banco | Origen |
|---|---|---|
| 1 | logica-proposicional-d | nuevo |
| 2 | logica-proposicional-2-c | nuevo, con partes copiadas de logica-proposicional-2-a |
| 3 | teoria-de-conjuntos-d | nuevo |
| 4 | relaciones-binarias-d | nuevo, con partes copiadas de relaciones-binarias-a |
| 5 | estructuras-algebraicas-a | igual al del banco |
| 6 | algebra-de-boole-d | copiado de algebra-de-boole-b + 2 ejercicios nuevos |
| 7 | campos-numericos-b | nuevo, con partes copiadas de numeros-reales y sistemas-numericos-n-y-z-a |
| 8 | sucesiones-y-combinatoria | nuevo |
| 9 | funciones-b | nuevo |
| 10 | numeros-complejos-c | nuevo, con raíces copiadas de numeros-complejos-b |
| 11 | numeros-complejos-b | igual al del banco |

## TP 1 (logica-proposicional-d) — nuevo

- [ ] 1.e: tomada como proposición compuesta (condicional con «podría»).
- [ ] 6: la consigna dice «las acciones tiene»; en las traducciones se escribió «tienen».
- [ ] 7: los PDF usan ⇒ ⇔ ∼; las tablas (generador) usan → ↔ ¬ (nota gris en 7.a).
- [ ] 10.a y 10.b: paréntesis desbalanceados en la consigna. Se dice que está mal escrita y se interpreta ∼(p → ∼q) y [(p ∧ ∼q) → r].
- [ ] 10, 11, 12: probados con tabla de verdad (no con leyes).

## TP 2 (logica-proposicional-2-c) — nuevo, con partes copiadas

- [ ] Copiado tal cual de logica-proposicional-2-a: 2.a, 2.b, 2.c (ej. 9), 8.d (ej. 10.d), circuito del 14 (ej. 11), 15.a y 15.b (ej. 12.a y 12.b).
- [ ] 15.c adaptado de 12.a (cambia ¬p por p al final). Leí el bloque de abajo del tercer circuito como paralelo (¬q ∥ p), igual que el primero: confirmar con el dibujo.
- [ ] «13.» aparece dos veces en el PDF; el segundo quedó como Ejercicio 15. Se dice que «conjuntos» está mal escrito (son circuitos).
- [ ] 3: ∨̲ (subrayada) tomada como disyunción excluyente ⊻. 3.a leída como [(p ∧ q) ∨ r] ⇒ s.
- [ ] 4: rehecho con tu corrección: sin variables auxiliares (la expresión completa en cada renglón, la ley arriba), ⊻ con a ⊻ b ≡ ¬(a ↔ b), después a ↔ b ≡ (a → b) ∧ (b → a) y la ley del condicional, hasta ¬, ∧ y ∨ con De Morgan e involución. No se aplicó la distributiva ni la absorción para achicar más: revisar si en 4.b y 4.c se espera simplificar. Los circuitos de 4.b y 4.c son grandes, pero entran.
- [ ] 6.c: «o bien» (una sola vez) traducido como ∨.
- [ ] 7.a: tomé «cenar» y «dormir» como dos proposiciones: quedan 5 variables, así que no lleva tabla (nota gris con por qué es válido). Si la cátedra lo toma como una sola, quedan 4 y habría que hacer la tabla.
- [ ] 8.a: se asume ℕ = {1, 2, 3, …} (como en 2-a, ej. 10.a). Demostrado con la propiedad uniforme.
- [ ] 9.b: la consigna dice «≤ · 8»; se interpreta x² − 10 ≤ 8.
- [ ] 13.a: iii y vi tienen la x libre; se cuantificaron con ∀. iv se escribió ∼∃x [q(x) ∧ t(x)].
- [ ] Casos evaluados (V/F debajo): espacios copiados del estilo de 2-a, sin medir con la fuente (receta C3).

## TP 3 (teoria-de-conjuntos-d) — nuevo

- [ ] ℕ = {1, 2, 3, …} en 1, 11, 13, 14, 17, 19.
- [ ] 3.c: «números impares menores de 20» tomado en ℤ (infinito), no solo positivos.
- [ ] 9: ∅ contado como subconjunto propio (definición A ⊆ C y A ≠ C).
- [ ] 18.b: el sombreado se describe con palabras (el generador venn no sombrea operaciones). Hay que sombrear a mano en la pizarra o decidir cómo se muestra.
- [ ] 18.a: el diagrama muestra la cantidad de elementos de cada zona (no los elementos); los elementos van listados arriba.
- [ ] 19: la consigna no da universo; para el complemento de A − B se toma U = {x ∈ ℕ : x ≤ 15}.
- [ ] 22: falta el dato de té y café juntos; se asume T ∩ C = ∅ (nota gris). Resultados 50, 10, 70, 50.
- [ ] 5, 7, 17, 19: ítems sin nombre en el TP, numerados 5.1, 5.2, …
- [ ] Diagramas venn con todas las zonas dadas (variables vacías): verificar que el generador los acepte.

## TP 4 (relaciones-binarias-d) — nuevo, con partes copiadas

- [ ] Copiado de relaciones-binarias-a: la parte «por extensión» del 4 (ej. 1), el 6 entero (ej. 2) y el 7 entero (ej. 3). Se agregaron los diagramas sagitales y el dominio/rango del 4.
- [ ] 7: la consigna escribe B = {1, …, 6] (corchete); se lee como llave.
- [ ] 8 a 13: propiedades armadas con definición general y aplicada, contraejemplo o casos (primeros dos, «…» y el último). Revisar el largo de las listas de casos en las relaciones grandes (11.1).
- [ ] 12: la segunda relación se llama R1 en la consigna (quedó R2), no hay R7 (se mantuvo R8), (4, 5) aparece dos veces en R6, y los ítems dicen «b) … b) … c)».
- [ ] 13: no es de orden (no es reflexiva ni arreflexiva, y (1, 2), (2, 1) rompen la antisimetría); se dice que no tiene sentido «parcial o total».
- [ ] Clasificaciones: 9 equivalencia (clases {a}, {b}, {c}); 10 orden amplio parcial; 11.1 orden amplio total; el resto, ni equivalencia ni orden.

## TP 6 (algebra-de-boole-d) — copiado, con 2 ejercicios nuevos

- [ ] Copiado tal cual de algebra-de-boole-b (ej. 1 a 9), renumerado: 1 → 1, 2 → 4, …, 9 → 11.
- [ ] Nuevos: 2 (A' + B + C' = 0 → A = 1, B = 0, C = 1) y 3 (A·B'·C' = 1 → A = 1, B = 0, C = 0).
- [ ] 2: la consigna está mal escrita («¿Qué hacen la suma…»); se interpreta «qué valores hacen que la suma valga 0».
- [ ] El PDF usa ´ para el complemento; el banco usa '.

## TP 7 (campos-numericos-b) — nuevo, con partes copiadas

- [ ] Renombré el campos-numericos del banco a campos-numericos-a (el TP 2026 C2, que es otro) y actualicé las rutas de los cuadernillos de 2026 C2.
- [ ] Copiado tal cual: 4 (sistemas-numericos-n-y-z-a, 30.a), 6 (30.d) y 16 entero (numeros-reales, ej. 11).
- [ ] Adaptado del estilo de numeros-reales (mismos tipos con otros números): 10, 11, 12, 13, 14, 15.
- [ ] 1: «por factor común» está mal dicho (ningún trinomio tiene factor común); se usó el generador de factorización por descomposición (factor común por grupos). Nota gris.
- [ ] 1 y 2: hechos con el generador `factorizacion` (descomposición y completar el cuadrado) con variables m, y, a: mirar que los dibuje bien. 1.5 y 2.5 se ordenan antes.
- [ ] 2.5: 3 − 11a − 10a² tiene raíces irracionales (√241); la forma factorizada queda −10(a − (−11 − √241)/20)(a − (−11 + √241)/20).
- [ ] 4: la consigna tiene un paréntesis de más en la Σ.
- [ ] 5: se hace el paso inductivo (vale) y después se muestra que falla n = 1: la fórmula es falsa. Revisar si la cátedra quiere solo el paso inductivo.
- [ ] 3: inducción nueva (1 + … + n), sin factorizar un cuadrático (factor común (k + 1)).
- [ ] 12: raíces irracionales (1 ± √5), con `inecuaciones2`.
- [ ] 13: con `inecuaciones2` la regla de los signos se salía de la hoja (raíces (−13 ± √73)/24), y el generador no acepta factores con √. Se escribió a mano: fórmula cuadrática, raíces llamadas x₁ y x₂, factorización 12(x − x₁)(x − x₂) y los dos casos de la regla de los signos en secciones. Revisar si la cátedra lo acepta así.
- [ ] 7: 380 días; 8: 6 dulces, Dana 4 y Fernanda 3 familiares; 9: botes de 4 l, 3 + 6 + 4.
- [ ] Cuentas verificadas numéricamente (no había SymPy).

## TP 8 (sucesiones-y-combinatoria) — nuevo

- [ ] Ningún ejercicio estaba igual en el banco; el estilo es el de progresiones-y-combinatoria (fórmula general aₖ, aₙ, D7) y combinatoria-b.
- [ ] 2: «razón» en una progresión aritmética se toma como diferencia d = 1/2.
- [ ] 3: la progresión es 2, 1⅔, …, −4⅓ (leída del PDF): d = −1/3, n = 20.
- [ ] 9: con 5 medios, r⁶ = 1/32 y la razón es irracional (medios aproximados, con r positiva y negativa). Con 4 medios daría r = 1/2 (96, 48, 24, 12, 6, 3): preguntar cuál quiso la cátedra.
- [ ] 10: se toma aₙ = precio total de n horas (5 + 2 por hora más): a₇ = 17 $, aₙ = 2n + 3. Otra lectura (sumar 5 + 7 + 9 + …) daría 77 $.
- [ ] 15: «104.8000 $» se tomó como 1 048 000 $ (a₅ = 65 500, S₇ = 2 079 625). En el libro original el precio es 10 480: revisar.
- [ ] 16: interés compuesto con Cₙ = C₀ · 1,06ⁿ (35 730,48 y 40 146,77).
- [ ] 18: se supone que nadie recibe dos premios. 22: 13 maneras por casos (nota gris sobre el 27 de algunos libros). 24: con repetición, 729 (nota con 504 sin repetir).
- [ ] 25: se interpreta sin repetir dígitos (si no, a, b y f serían infinitos): 96, 72, 120, 60, 20, 325.

## TP 9 (funciones-b) — nuevo

- [ ] Renombré el funciones del banco a funciones-a (el TP 2026 C2) y actualicé las rutas de los cuadernillos de 2026 C2.
- [ ] Ningún ejercicio estaba en el banco.
- [ ] 1: los tres diagramas sagitales se rearmaron con el generador `relaciones`, leyendo las flechas del dibujo: compararlos. Solo I es función.
- [ ] 2: los conjuntos de pares se llaman A y B como los conjuntos de partida y llegada (nota). Solo a) es función.
- [ ] 3: faltan las f en a) y d). Única verdadera: e.
- [ ] 8.d: el dominio dice ℕ × ℕ pero la fórmula tiene una variable: se tomó f: ℕ → ℕ. ℕ desde 1 (imágenes de 8.a y 15.b dependen de eso).
- [ ] 12: faltan los nombres f y g en la consigna.
- [ ] 13: f⁻¹ como preimagen (f no es inyectiva).
- [ ] 14.a: «B = (4)» leído como {4}.
- [ ] 15.b: el codominio «ℝ × ℝ» está mal; se tomó ℝ.
- [ ] 18: se dibujó v = 1/t con el generador.
- [ ] 19: el gráfico se rearmó con el generador con una función ajustada al dibujo, f(x) = 1,25 − 1,59/(x + 2)² + 1,17/(x + 2) + 0,81/x² + 0,6/x − 0,64/(x − 4): mismas asíntotas (x = −2, 0, 4; y ≈ 1) y cortes con el eje x parecidos; la curva es aproximada (nota gris). Compararla con el original.
- [ ] 20: la consigna está cortada («crecimiento,»). El gráfico se rearmó con cosenos por tramos (aproximado): comparar con el original.

## TP 10 (numeros-complejos-c) — nuevo, con partes copiadas

- [ ] Copiado de numeros-complejos-b (ej. 18): 9.i.a (∛−i), 9.i.b (√i), 9.i.c (⁴√(1 + i)), 9.i.d y 11.a (∛(1 − i)).
- [ ] Nuevo todo lo demás. Raíces 9.ii, 11.b y 11.c con el generador `raicesC`.
- [ ] El PDF tiene dos ejercicios «7»: el segundo (potencias con De Moivre, después del 8) quedó como «8 bis» para no correr el 9, 10 y 11. Ver si se prefiere otro número.
- [ ] 1: «z = z = √2 − 6i» (sobra un «z =»). Los números sin nombre van como 1.1 a 1.6.
- [ ] 2: falta la coma entre i²⁶ e i³²⁵: se toman como potencias separadas.
- [ ] 5.i.i: la consigna pide z₅ : z₆, pero no hay z₆. Se interpretó z₅ : z₄ = 5/6 i. Revisar.
- [ ] 6: los complejos están como pares; se resuelve en binómica y se da también el par.
- [ ] 7: un solo plano con los 6 puntos (`complejos`, tamaño medio): mirar que no se pisen los nombres.
- [ ] 8: z₂ = [3√2; 315°] (también vale −45°). 8.d queda (−1 − √3) + (√3 − 1)i.
- [ ] 10: un plano por número; en 10.e, 400° = 40°. Con módulos muy distintos (1/5 y 16) cada gráfico tiene su propia escala.
- [ ] Cuentas verificadas con Python (aritmética compleja).
