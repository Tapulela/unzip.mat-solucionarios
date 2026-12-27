# Matemática 1 — finales: lo que hay que revisar

Los 34 finales están resueltos y todos siguen en `estado: borrador`: hay que revisarlos antes de publicarlos.

En los 27 primeros (hasta el 25/03/2026) se comparó cada foto con su resolución y se rehicieron las cuentas principales (con SymPy o a mano). **No apareció ningún resultado final incorrecto.** Lo que sigue son correcciones de redacción o de formato (marcadas con **Corregido**: ya están aplicadas; falta mirarlas dibujadas) y decisiones que necesitan a un docente.

**Las correcciones se hacen en el `solucion.json` de cada final.** Después de corregir: `node herramientas/validar.mjs`, `node herramientas/armar-consignas.mjs` y `node herramientas/armar-banco.mjs`.

## General

- [ ] Mirar los 27 primeros dibujados en la pizarra, hoja por hoja: notas que se pisan, renglones largos, fracciones o llaves cortadas entre hojas. En esta revisión solo se leyó el JSON.
- [ ] Siete `consigna.png` son transcripciones y no fotos: 2025-03-27, 2025-07-30, 2025-08-13, 2025-08-27, 2026-02-11, 2026-02-25 y 2026-03-25, todas del regular. Compararlas con el examen original, si se consigue.
- [ ] ℕ no es igual en todos: en 2025-08-13 libre ej. 2 incluye el 0, y en 2025-08-27 libre ej. 2 y en los demás empieza en 1. Elegir uno.
- [ ] Notación de combinatoria: conviven C₇,₄ y V₆,₄ con las formas de subíndice y supraíndice (Cₙ₋₁ⁿ⁺⁵, V₂ⁿ). Elegir una.
- [ ] «Monoide» se usa como en la cátedra: solo ley de composición interna. Confirmar que se mantiene.

## 2023-08-01 - libre

- [ ] Ej. 9: la consigna usa «a» y «b» tanto para las funciones como para los pedidos, y falta el ítem d. Se tomó f = a) y g = b). Confirmar.
- [ ] Ej. 10: la consigna está incompleta y se tomó como progresión geométrica (r = 2). Está resuelto de dos formas: decidir si queda una sola (regla B1).
- [ ] Ej. 3: la nota dice que el argumento es válido, aunque la consigna no lo pide. Decidir si queda.
- [ ] Ej. 8: se demuestra que es cuerpo a partir de subanillo. Confirmar que ese camino se da en la materia.

## 2024-07-31 - libre

- [x] **Corregido** ej. 2: inyectividad y sobreyectividad tienen una sola «Definición:» con ℚ ya puesto. Faltan «Definición general», «Definición aplicada» y «Es decir» (regla D8).
- [ ] Ej. 3: a la foto le falta la i. Se resolvió (4 − 4√3i)³. Confirmar.
- [ ] Ej. 4: el circuito se dibujó después de aplicar De Morgan. Confirmar que no se esperaba el de la expresión original.
- [ ] Ej. 6: supone que los amigos no se repiten y no cuenta a Ángela. En 2025-02-27 ej. 3 sí se cuenta a Juana. Confirmar los dos criterios.

## 2024-07-31 - regular

- [ ] Ej. 3: la consigna pide aplicar las propiedades y se resolvió con definiciones por comprensión. Confirmar que sirve.
- [ ] Ej. 4: comparar las 10 propiedades de la cardinalidad con las de la teoría de la cátedra.

## 2024-08-15 - libre

- [ ] Ej. 1: la consigna mezcla ∗ y Δ. Se tomaron como la misma operación.
- [ ] Ej. 2: la consigna mezcla ∗ y ⊗, y la barra se leyó como inverso. Confirmar.
- [ ] Ej. 3: a la equivalencia le falta la otra fórmula y se asumió p. Confirmar.
- [ ] Ej. 6: las dos frases se unieron con ∧ y el paro se formalizó como r → ¬(p ∨ q). Confirmar la lectura.

## 2024-08-15 - regular

- [ ] Ej. 2: es el ej. 6 del libre, con la misma lectura. Lo que se decida vale para los dos.
- [ ] Ej. 3: (ℤ, ∗) queda como monoide según el criterio general de arriba.
- [ ] Ej. 4: el orden amplio parcial supone ℕ desde 1. Confirmar.

## 2024-08-28 - libre

- [x] **Corregido** ej. 7: la sobreyectividad no sigue el esquema de definición general y aplicada (regla D8).
- [ ] Numeración: los ejercicios 1 a 5 de «Teoría» pasaron a ser 4 a 8. Confirmar que se entiende al compararlo con la foto.
- [ ] Ej. 2: 70 es el máximo de puntos de corte y cuenta solo los interiores. Confirmar.
- [ ] Ej. 5: se asumió que los tres términos son seguidos.

## 2024-08-28 - regular

- [x] **Corregido** ej. 4: es el ej. 7 del libre, con el mismo problema de la regla D8.
- [ ] Ej. 2: se asumió que los tres términos son seguidos.

## 2025-02-12 - regular

- [ ] Ej. 4: ∅ se cuenta como subconjunto propio (127). Confirmar con la definición de la cátedra.
- [ ] Ej. 5: «numerable» se tomó como infinito numerable. Confirmar si la cátedra incluye los conjuntos finitos.
- [ ] Ej. 6: «a la izquierda» se leyó sin exigir que estén al lado. Confirmar.

## 2025-02-27 - regular

- [x] **Corregido** ej. 1: la inducción termina en un texto, sin la conclusión recuadrada que tienen casi todas las otras.
- [ ] Ej. 3: 97.656 incluye a Juana (sin contarla, 97.655). Ver 2024-07-31 libre ej. 6.
- [ ] Ej. 4: «ab − 3ab» se tomó literal. Confirmar que no es un error de tipeo del examen.
- [ ] Ej. 6: la simplificación es larga. Decidir si la forma final es la que se espera.

## 2025-03-12 - regular

- [ ] Ej. 1: el enunciado no copia la foto, que dice «demuestre con la regla de inferencia». Decidir si se deja textual y confirmar que vale la prueba condicional.
- [ ] Ej. 2: controlar las flechas del grafo. Se leyeron ida y vuelta en p–r, p–s, q–s y q–r, lazos en q y r, y la diagonal solo de r a s. En la foto también hay líneas del medio sin flecha.
- [ ] Ej. 3: se supuso que P y Q son mónicos, y la consigna no lo dice.
- [ ] Ej. 5: los índices están invertidos respecto de la notación usual. Queda sin solución, y con la otra lectura también.

## 2025-03-27 - libre

- [x] **Corregido** ej. 5: la nota dice que el símbolo de la tabla no se lee, pero en la foto se lee «·13», el producto módulo 13, y la tabla coincide. Cambiar la nota y el enunciado.
- [x] **Corregido** ej. 5: faltan las definiciones aplicadas de neutro e inverso, y el conjunto aparece como G en vez de A.
- [ ] Ej. 5: la asociativa se muestra con 3 de los 64 casos. Con el producto módulo 13 se puede justificar completa.
- [x] **Corregido** ej. 4: las notas dicen «Restar 2x ambos miembros», sin «en».
- [ ] Ej. 1: la consigna no da valores de p y q, y se respondió como tautología. Confirmar.
- [ ] Ej. 7 y 9: comparar las propiedades enunciadas con las de la teoría.
- [ ] Numeración: los ejercicios 1 a 5 de «Teoría» pasaron a ser 6 a 10.

## 2025-03-27 - regular

- [ ] Ej. 6: «720 mayor» se leyó como «720 veces». Leído literal (V = C + 720) no tiene solución natural. Confirmar.
- [ ] Ej. 2 y 5: son los ej. 7 y 9 del libre. Comparar las propiedades con la teoría.

## 2025-05-28 - libre

- [x] **Corregido** ej. 2: la nota dice que el 12 queda afuera «porque ahí la fracción vale 0». Eso vale para la fracción ya transformada, (12 − x)/(x − 5). En la original vale 2, y 2 < 2 es falso.
- [x] **Corregido** ej. 6: dice «Ley distributiva» y tiene que decir «Propiedad distributiva» (regla D2).
- [ ] Ej. 8: la consigna está mal redactada y se leyó como «para todo n». Confirmar.

## 2025-05-28 - regular

- [ ] Ej. 1: «identificar la expresión» se respondió diciendo que no es un producto de sumas canónico. Confirmar que se pedía eso.
- [ ] Ej. 2, segundo pedido: a «qué tipo de función es» se respondió «compuesta», y que es racional quedó solo en una nota. Decidir cuál va como respuesta.
- [ ] Ej. 5: misma lectura que el ej. 8 del libre.

## 2025-07-30 - libre

- [ ] Ej. 1: f ∗ g se tomó como producto de funciones. Confirmar.
- [ ] Ej. 2: usa C₇,₄ (ver notación, arriba).
- [ ] Ej. 4: «:» se tomó como la división de todo lo anterior. Confirmar.

## 2025-07-30 - regular

- [ ] Ej. 2: la transcripción dice a ∗ b = ba y a ∘ b = ab. **Confirmar con el original que no eran las potencias bᵃ y aᵇ**, con el exponente perdido al transcribir. Si lo eran, hay que resolverlo de nuevo.
- [ ] Ej. 3: el rango se leyó del gráfico. Confirmar que alcanza.
- [ ] Ej. 4: pide «un complejo» y se dan los dos que cumplen.

## 2025-08-13 - libre

- [ ] Ej. 2: ℕ incluye el 0. Cambia U, B′ y (A ∩ C)′ si se decide empezar en 1.
- [ ] Ej. 2: 10 ∈ C pero 10 ∉ U. Está avisado en una nota y no cambia los resultados.
- [ ] Ej. 5: los circuitos salen de la proposición sin simplificar, aunque las dos son tautologías. Confirmar que es lo que se espera (igual en 2025-08-27 libre ej. 1).

## 2025-08-13 - regular

- [x] **Corregido** ej. 5: la inducción termina sin la conclusión recuadrada (igual que 2025-02-27 ej. 1).
- [ ] Ej. 1: «imaginarias» se tomó como complejas no reales. Respuesta: 0 o 2.
- [ ] Ej. 2: la «z» minúscula se tomó como ℤ.
- [ ] Ej. 4: (A + B) entra directo en la compuerta OR final, sin una compuerta propia. Decidir si se dibuja aparte, para que el circuito sea literal.

## 2025-08-27 - libre

- [ ] Ej. 2: ℕ empieza en 1. Si se incluye el 0, cambia E, A, A ∪ B y B′.
- [ ] Ej. 5: el ítem a usa la forma trigonométrica que recién se calcula en el b. Decidir si se deja así o se resuelve en forma binómica.

## 2025-08-27 - regular

- [ ] Ej. 3: el resultado se llama «anillo abeliano con unidad». Confirmar que la cátedra usa ese nombre y no «conmutativo».
- [ ] Ej. 5: mirar en la pizarra los dos gráficos del paralelogramo.

## 2025-10-08 - regular

- [ ] Ej. 2: la consigna nombra (ℤ, ∗) pero define dos operaciones. Se estudió también # y la distributiva. Confirmar que no sobra.
- [ ] Ej. 3: ∅ se cuenta como subconjunto propio (igual que 2025-02-12 ej. 4). Si no se contara, B − A no podría tener 3.

## 2025-12-17 - regular

- [ ] Ej. 3: la asociativa, la conmutativa y la distributiva se citan como propiedades de conjuntos, sin demostrarlas. Confirmar que alcanza.
- [ ] Ej. 1: el resultado se deja como 0 + 1/512 i, porque pide la forma a + bi.

## 2026-02-11 - libre

- [ ] El encabezado de la foto dice «2025». Confirmar que la fecha de la mesa es 11/02/2026.
- [ ] Ej. 2: en la foto hay un «A²» de más, que se sacó del enunciado y se avisa en una nota.
- [ ] Ej. 2.d: se responde que no es de orden, y que es de equivalencia queda solo en una nota. Decidir si va en la respuesta.

## 2026-02-11 - regular

- [ ] Ej. 2: la consigna pide demostrar algo falso, y se respondió que p ↔ q **sí** implica p → q. **Confirmar con el original** que el «NO» estaba ahí y que no era al revés (p → q no implica p ↔ q).
- [ ] Ej. 1: «(a, b) ∈ ℤ» se leyó como a, b ∈ ℤ.
- [ ] Ej. 5: se asumió que los tres términos son seguidos.

## 2026-02-25 - regular

- [ ] Ej. 5: la consigna no dice el conjunto y se asumió ℝ. Confirmar.
- [ ] Ej. 5: el símbolo ≠ de la transcripción se cambió por #. Ver cuál era en el original.
- [ ] Ej. 4: la hipótesis A ∩ Bᶜ = ∅ no se usa. Confirmar que la expresión está bien transcripta.

## 2026-03-11 - regular

- [ ] Ej. 1: la respuesta (40) supone que ningún mudo es cantante, y la consigna no lo dice. Sin ese supuesto no hay una respuesta única. Confirmar.
- [ ] Ej. 4: la respuesta (21) es para x ∈ ℤ, como dice la consigna. Para x ∈ ℝ serían 20. Confirmar que se quiere la lectura literal.
- [ ] Ej. 3.c: ⊂ se tomó como inclusión propia. La respuesta es la misma con ⊆.

## 2026-03-25 - regular

- [ ] Todavía no está commiteado (la carpeta, el índice y el banco).
- [ ] Ej. 1: «lineal» se tomó como y = mx + n. Si la cátedra exige y = mx, nunca es lineal, porque la ordenada da −2/3. Confirmar.
- [ ] Ej. 3.a: supone x ≥ 0 y la raíz no negativa. Con otro signo cambia el resultado.
- [ ] Ej. 3.b: se responde que en ℝ no tiene estructura, porque 4 Δ 2 da dos resultados. En [0, +∞) sería monoide. Confirmar cuál se espera.
- [ ] Ej. 4: el numerador se tomó literal, 6a + 6b + 6c − 27abc · (…), y da 1/9. Confirmar los paréntesis con el original: agrupando la resta daría 5/9.

---

Los siete que siguen salen del Notion. Se resolvieron de nuevo a partir de la foto y se compararon con la resolución a mano que ya estaba ahí. Los pasos lógicos se comprobaron por tabla de verdad y los resultados principales con SymPy. Se miraron todas las hojas en un PDF armado con la pizarra al 80 %.

## 2026-05-20 - regular

- [ ] Ej. 1: hay dos respuestas, 2, 4, 8 y 8, 4, 2. En la resolución a mano está solo r = 2. Confirmar que se esperan las dos.
- [ ] Ej. 2: «tiene como factor x − y» se tomó como «es (x − y) por un polinomio». A mano se usaba un m entero.
- [ ] Ej. 3: la consigna no pone corchetes entre la unión y la diferencia. Se resolvió de izquierda a derecha; de la otra forma también da ℝ − ℤ.
- [ ] Ej. 5: se tomó f(r) = πr² y g(t) = 18/(2t + 3). Confirmar cuál es f y cuál es g.

## 2026-07-29 - regular

- [ ] Ej. 1.b: da 19,13568 m contando la bajada que sigue al 5.º rebote. Sin ella serían 18,15 m. A mano decía 19,12. Confirmar qué se cuenta.
- [ ] Ej. 1.c: n > 25,56 (a mano, 25,79). La respuesta es la misma: 25 rebotes.
- [ ] Ej. 3: la inducción empieza en n = 0, porque la consigna dice n ≥ 0. A mano empezaba en 1.
- [ ] Ej. 5: es el ej. 3 del 2026-05-20. Lo que se decida vale para los dos.

## 2026-08-12 - libre

- [ ] **Ej. 1.b: la resolución a mano llega a p ∨ ¬r y no es equivalente.** Acá da (¬p ∧ ¬r) ∨ (p ∧ ¬q ∧ r), comprobado por tabla. En los dos casos es una contingencia. Corregirlo también en el Notion.
- [ ] Ej. 4: «por dos métodos distintos» se aplicó solo a la ecuación (descomposición y completar el cuadrado). Confirmar que no se piden dos métodos también para la inecuación.

## 2026-08-12 - regular

- [ ] Ej. 2: la consigna pregunta dos veces por la condición necesaria. Se respondieron la necesaria y la suficiente.
- [ ] Ej. 3: no existen dos números primos con esos datos. Si la consigna quiso decir «primos entre sí», son 15 y 22 (está en una nota). Confirmar cuál se espera.
- [ ] Ej. 4: es una lista de propiedades con una sola demostrada. Compararla con la teoría de la cátedra.
- [ ] Ej. 5: comparar el circuito dibujado con el de la foto, interruptor por interruptor (son 11). El ahorro de $ 288 supone que todos valen lo mismo ($ 32).
- [ ] Ej. 5: borrar a mano en la pizarra la fórmula que el generador escribe arriba de cada circuito.

## 2026-08-26 - regular

- [ ] Ej. 1: las clases son {a, −1 − a}. Revisar el gráfico y el conjunto cociente.
- [ ] Ej. 3 y 4: se tomó ℕ sin el 0. **En el ej. 4 cambia la respuesta**: con el 0, A y B serían equivalentes. Confirmar qué ℕ usa la cátedra.
- [ ] Ej. 3: la función biyectiva no es la misma que la de la resolución a mano. Sirven las dos.
- [ ] Ej. 5.c: $ 409,60 es en proporción. Si se cobra por millón completo o empezado, son $ 600.
- [ ] Ej. 5.d: se cuentan horas completas, por eso da las 16:00.

## 2026-09-30 - regular

- [ ] **Ej. 1: la igualdad es falsa como está escrita** (con n = 1 da 6 = 1). Se muestra el contraejemplo y se demuestra la corregida, con 5ⁿ⁻¹. Consultar a la cátedra qué esperaba.
- [ ] Ej. 4: es de orden amplio y parcial. Confirmar que «clasifique» pide también si es parcial o total.
- [ ] Ej. 5: faltan corchetes en la consigna. Se resolvió la intersección antes que la unión.

## 2026-12-16 - regular

- [ ] Tiene la misma consigna que el 2026-09-30 y lleva la misma resolución: lo que se corrija en uno va en los dos. El validador avisa que está repetido.
- [ ] El Notion dice que es repetido del «Final LIBRE 11/02/2026», y no coincide con ese. Corregirlo allá.
