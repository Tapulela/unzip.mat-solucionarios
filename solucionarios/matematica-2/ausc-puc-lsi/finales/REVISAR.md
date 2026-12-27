# Matemática 2 — finales: lo que hay que revisar

Los 5 finales salen del Notion, están resueltos y siguen en `estado: borrador`: hay que revisarlos antes de publicarlos.

Las operaciones entre filas, los productos de matrices y los resultados principales se comprobaron con SymPy. Se miraron todas las hojas en un PDF armado con la pizarra al 80 %.

**Las correcciones se hacen en el `solucion.json` de cada final.** Después de corregir: `node herramientas/validar.mjs`, `node herramientas/armar-consignas.mjs` y `node herramientas/armar-banco.mjs`.

## General

- [ ] Son los primeros finales de la materia: confirmar el estilo de las matrices, de Gauss-Jordan y de los nombres de los temas nuevos (matrices, determinantes, sistemas de ecuaciones y grafos).
- [ ] Las matrices con fracciones llevan filas en blanco en la `tabla`, porque la pizarra usa filas de alto fijo y las fracciones se encimaban. No borrarlas al corregir.

## 2026-03-11 - regular

- [ ] **No tenía resolución en el Notion: no hay con qué compararla.** Es el que más conviene leer entero.
- [ ] Ej. 1.b: se responde que la inversa sirve solo si A es cuadrada y det(A) ≠ 0. Compararlo con la teoría de la cátedra.
- [ ] Ej. 2: la demostración usa que el determinante de un producto es el producto de los determinantes, sin demostrarlo. Confirmar que alcanza.
- [ ] Ej. 3: la respuesta es la del segundo parcial teórico de 2026.
- [ ] Ej. 5: H se leyó como todas las matrices con esa forma (a, b y c reales).

## 2026-02-25 - libre

- [ ] Ej. 1: la «a» de la matriz A está escrita a mano y podría leerse como un 2. Compararla con la foto.
- [ ] Ej. 1.b: A · B existe siempre y B · A nunca, porque depende solo del tamaño. Confirmar la lectura.
- [ ] Ej. 2: x + z − 3 = 0 es la misma ecuación que la de la resolución a mano dividida por 2. En la de a mano hay un «z − 4» mal copiado.
- [ ] Ej. 3: se comprueban el vector nulo, la suma y el producto por un escalar. A mano había una sola propiedad.
- [ ] Ej. 4: el generador dibuja cada arista del grafo como una flecha doble. Decidir si se redibuja con líneas.

## 2026-02-11 - regular

- [ ] La consigna dice «Regular» y el Notion lo tiene como libre. Confirmar cuál es.
- [ ] Ej. 4: núcleo de dimensión 1 e imagen de dimensión 3. Se usa el teorema de la dimensión; a mano lo llamaba Rouché-Frobenius.
- [ ] Ej. 5.b: no está definido (un número por un vector con ×). Confirmar que esa es la respuesta esperada.
- [ ] Ej. 5.c: se cambió la tercera coordenada de u, que pasa a −5/4.

## Sin fecha - teórico

- [ ] Averiguar la fecha y renombrar la carpeta. El archivo del Notion se llama 2026-02-08, pero la consigna no lo confirma. El validador avisa que falta el año.
- [ ] Ej. 1.b: el rango se compara con la cantidad de incógnitas. A mano decía ecuaciones.
- [ ] **Ej. 5.a: acá es Falso; a mano decía Verdadero**, como si fuera el producto escalar. El producto vectorial nulo indica que son paralelos. Confirmar que el × de la consigna es el vectorial.
- [ ] Ej. 5.d: se tomó F: ℝ → ℝ para que el producto x · y tenga sentido.
- [ ] Ej. 4 (definición) y 5: salen del segundo parcial teórico de 2026.

## Sin fecha - libre TUTI

- [ ] Averiguar la fecha y renombrar la carpeta. El validador avisa que falta el año.
- [ ] **Ej. 2: la resolución a mano usa (3, 2, 1) como vector normal; es (3, −2, 1).** Corregirlo también en el Notion.
- [ ] Ej. 3: det(D) = 0, así que D no tiene inversa. La matriz C no se usa y hay un pedido «ii» vacío. Fijarse si falta una parte de la consigna.
- [ ] **Ej. 4: falta el gráfico de la recta en ℝ³.** Quedó el espacio en blanco para dibujarlo a mano en la pizarra.
- [ ] Ej. 5: las propiedades se demuestran con una matriz general de 3 × 3, por la primera fila. Confirmar que alcanza.
- [ ] Ej. 4 a 7: en el examen son los ejercicios 1 a 4 de la parte «Teoría».
