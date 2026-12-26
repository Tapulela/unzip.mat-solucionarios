# Reglas de las resoluciones

Criterios que fueron pidiendo los docentes al revisar los solucionarios. Valen para
todas las resoluciones nuevas, además de lo que dice [FORMATO.md](FORMATO.md) sobre el
formato del archivo. Si una regla nueva contradice una de acá, se actualiza este
documento (en la parte que corresponde, sin repetirla en otra).

**Cómo está organizado**

- **A. Proceso**: qué hacer antes de resolver y al entregar, con la lista de control.
- **B. Reglas generales**: valen en todos los temas.
- **C. Recetas**: los desarrollos que se repiten en varios temas, escritos una sola
  vez. Los temas las nombran («receta C2»).
- **D. Reglas por tema**, en el orden de los trabajos prácticos.
- **E. Lo que hace la pizarra sola**: no hace falta hacerlo a mano.

Cada regla dice primero qué se hace; el detalle del archivo va en una línea
**En el JSON:**. Lo marcado con *(validador)* lo avisa `node herramientas/validar.mjs`.

---

# A. Proceso

## A1. Antes de resolver: buscar lo ya resuelto y reciclarlo

Vale **siempre**, aunque no se pida: antes de escribir una sola resolución nueva se
revisa qué está resuelto en el repositorio.

1. **¿El trabajo práctico ya está resuelto?** Se compara el enunciado completo con
   todas las soluciones del banco de la materia (`tps/*/solucion.json`), no solo con
   las del mismo tema: el mismo TP puede estar con otro nombre de carpeta o con otro
   número. Si es idéntico (los mismos ejercicios, ítems y datos), no se resuelve de
   nuevo: solo se agrega al `cuadernillo.json` de la cursada. *(validador: avisa si dos
   TP del banco tienen el mismo enunciado)*
2. **Si no es idéntico, se busca ejercicio por ejercicio e ítem por ítem** qué ya está
   resuelto en otras soluciones (otras versiones del tema, otros TP, parciales,
   supuestos teóricos). Todo ítem con el mismo enunciado y los mismos datos se copia
   tal cual (el desarrollo, las notas, las tablas, los colores), aunque esté en otro
   orden o con otra letra: solo se ajustan la letra o el número del ítem.
3. **Lo que cambia poco se arma a partir de lo resuelto**: si un ítem es igual salvo
   un dato (otro número, otro país), se copia su estructura (los mismos rótulos,
   notas, nombres de las leyes y forma del desarrollo) y se cambian solo los datos y
   las cuentas. Lo que es nuevo de verdad se escribe con el mismo estilo que los
   ejercicios parecidos del banco.
4. **Al copiar se revisa lo copiado contra el enunciado nuevo**: una aclaración que
   dependía del PDF anterior (por ejemplo, «la consigna tiene un paréntesis de más»)
   se saca si el enunciado nuevo no tiene ese problema, y una referencia a otro
   ejercicio («como en el ejercicio 9.b») se corrige con la numeración nueva.

Las versiones siguen siendo archivos separados (ver «Banco de trabajos prácticos» en
[FORMATO.md](FORMATO.md)): reciclar es copiar el contenido, no compartir el archivo.

## A2. Al entregar

- **Se dice qué se recicló**: qué ejercicios se copiaron y de qué solución, cuáles se
  adaptaron y cuáles son nuevos.
- Si al comparar aparece un error en una solución del banco (una transcripción
  distinta del PDF), se avisa; no se corrige sin preguntar.
- Se avisa si quedó un dibujo de la consigna para pegar a mano (B9) o un texto del
  generador para borrar a mano (D1, D5).

## A3. Lista de control

Antes de entregar, cada resolución cumple:

1. La consigna de cada ejercicio e ítem está escrita, expandida, y cada ítem tiene su
   respuesta (B1).
2. Las respuestas están en azul; todo lo gris empieza con «Nota para el estudiante:» (B1).
3. Se respondió lo literal, con una sola interpretación (B3), y por el camino más corto
   (B1).
4. `estilo`, `cabecera`, `pie` y `marcador` en cada ejercicio e ítem (B4).
5. Un paso por renglón, la acción anunciada antes, las relaciones alineadas (B5).
6. El resultado en un recuadro con la igualdad entera (B6).
7. Lo verdadero con demostración, lo falso con contraejemplo (B7).
8. Sin medias hojas en blanco; lo angosto, de a dos (B8).
9. Ningún dibujo de la consigna salteado (B9).
10. Los nombres de las leyes y de las propiedades como dice el tema (D).
11. `node herramientas/validar.mjs` sin errores ni avisos nuevos.

---

# B. Reglas generales

## B1. Consigna y respuesta

- **Siempre se escribe la consigna**: el enunciado de cada ejercicio y el de cada ítem,
  y debajo, la respuesta. Nunca la respuesta sola.
- **La respuesta, lo más corta posible (principio del mínimo esfuerzo).** De los métodos
  que permite la consigna se usa el más corto, y no se resuelve dos veces lo mismo: si la
  consigna pide un procedimiento que ya contesta otra parte, se aprovecha. Por ejemplo,
  si pide la tabla de verdad, con ella se clasifica la proposición, sin simplificar. Más
  corto es con menos trabajo, no salteando pasos: sigue yendo un paso por renglón (B5).
  Si después de resolver se ve que había una forma más corta, se cambia la resolución; y
  si no se puede cambiar (la consigna obliga a usar otro método), una nota para el
  estudiante dice cuál es la forma más corta. Excepción: el teorema del consenso no se
  aplica nunca directamente, aunque acorte (D5).
- **Primero la consigna completa, después la resolución.** La consigna de un ejercicio
  se escribe entera al principio, con todos sus incisos, antes de cualquier nota o
  desarrollo: nunca una nota para el estudiante o un desarrollo en el medio de la
  consigna (por ejemplo, el enunciado general, un cálculo común y recién después los
  incisos). Si al resolver hace falta, cada inciso se vuelve a escribir donde se
  resuelve. **En el JSON:** si el ejercicio tiene `bloques` antes de sus `items`, el
  `enunciado` del ejercicio incluye también el texto de cada ítem («a) …», «b) …»), y
  cada ítem repite el suyo. *(validador)*
- El texto de la consigna se copia del trabajo práctico tal cual (es material del
  docente que pide el solucionario), salvo que sea muy largo.
- **Ítems cortos de la consigna, en columnas**: si la consigna tiene tres o más ítems
  seguidos que son cortos («a) i¹²», «b) i⁷⁷», «c) 1/i»), no va uno por renglón ni uno
  detrás del otro: van tabulados, como en una grilla invisible, en columnas del mismo
  ancho y llenando por filas. **En el JSON:** un renglón del enunciado
  `{ "grilla": ["a) i¹²", "b) i⁷⁷", ["c) ", { "frac": ["1", "i"] }]] }`; la pizarra pone
  tantas columnas como entren (o `"columnas": n`). Corto es hasta unas 20 letras
  *(validador)*.
- **La consigna se escribe expandida, como en el trabajo práctico**: las fracciones
  dibujadas (con su raya, en varios renglones), nunca en una línea con barras y
  paréntesis. «4/(x − 3) < 1/2 − 3/(3 − x)» se escribe con tres fracciones dibujadas;
  lo mismo un «2/5 de litro» dentro de un problema. Las raíces escritas con √ ya se
  dibujan solas. La barra que no es una fracción queda como está: «tal que»
  ({x / …}, ∃x ∈ ℝ / …), «y/o» y el conjunto cociente ((ℝ × ℝ)/R).
- **Las raíces se dibujan siempre, con su gancho y la raya sobre el radicando**, en la
  consigna y en la resolución. Nunca los caracteres ∛ o ∜ (la pizarra no los dibuja):
  la raíz con índice va como item, `{ "raiz": "r³", "indice": "3" }` (en un renglón de
  pasos, así se mide bien y no deja un hueco antes del «=»), o `√[3]8` dentro de un
  texto o de una celda de tabla. El radicando va entero en el mismo texto que el √
  (`√(x² − 1)`); si una parte va en color, la raíz es un item `{ "raiz": [...] }`, nunca
  «√(» y «)» en textos separados ni un «√» suelto antes de otro item. En las notas,
  «Raíz cuadrada en ambos miembros», no «√ de ambos miembros». *(validador)*
- **Las barras arriba de una letra o de una expresión se dibujan** («(a ⊗ b)» con la
  barra encima, el inverso o el complemento), igual que en el trabajo práctico: nunca
  «(a ⊗ b)‾» ni un apóstrofo en su lugar. **En el JSON:** cada carácter que va debajo
  de la barra lleva detrás el carácter combinable U+0305 («a̅», «(̅a̅ ̅⊗̅ ̅b̅)̅»); la
  pizarra dibuja una raya continua sobre cada tramo (E).
  **En el JSON:** `enunciado` es una lista de renglones: un texto, o una lista de items
  con `frac` (ver «Ejercicios» en [FORMATO.md](FORMATO.md)).
- **Los datos de la consigna van en renglones separados**: si la consigna define dos o
  más conjuntos o condiciones («A = … y B = …»), cada uno va en su renglón, en vez de
  seguir en prosa, con un renglón libre entre ellos si son largos.
  **En el JSON:** `\n` en el enunciado.
- **Cada ítem con su respuesta.** Si una consigna enumera varios ítems en un renglón
  («1) …, 2) …, 3) …»), no se copian todos juntos: cada ítem va en su propio renglón con
  su respuesta al lado o debajo. Si el trabajo práctico los nombra con letras, cada
  uno es un ítem del JSON.
- **Ejercicios en partes.** Si hay que probar o resolver dos cosas (por ejemplo
  «C ⊂ A y A ≠ C»), cada una lleva un título («Primera parte: C ⊆ A») y termina con su
  conclusión, de modo que se vea dónde empieza y dónde termina cada análisis.
- **Un problema se responde con una oración, en el contexto de la consigna** (comprensión
  de texto): no alcanza con el valor calculado («S₇ = 2 079 625 $»), se contesta la
  pregunta con sus palabras: «Con 7 propietarios, la suma total pagada por la máquina
  es de $ 2.079.625». Los montos van con el signo adelante y puntos de miles
  («$ 65.500», «$ 1.610,51»). Vale para todo ejercicio con una pregunta sobre una
  situación (dinero, personas, velocidad, el número que se busca). La cuenta puede
  terminar en «= 2 079 625», y la oración va en el recuadro. **En el JSON:** el renglón
  de la respuesta, sin `izq` ni `rel` y con `"libre": true` si el bloque tiene notas.
- **Las respuestas van en azul**: los textos de respuesta, las proposiciones simples de
  una traducción y el resultado en recuadro. **En el JSON:** `"color": "azul"`.
- **Las explicaciones de apoyo van en gris y chicas, y empiezan con «Nota para el
  estudiante:»** (qué es una tautología, por qué se eligió un método, otra forma
  posible de escribir el resultado), para que impresa en blanco y negro se distinga de
  la consigna y de la respuesta. **En el JSON:** `"color": "gris", "tam": "S"`.
  *(validador)*
- Lo que es parte de la respuesta **no** es una nota: los pasos de una demostración
  (la hipótesis, «sea x ∈ …», la conclusión), las justificaciones que pide la consigna
  y los títulos de sus partes van en la respuesta, no en gris.

## B2. Lenguaje

- **Palabras antes que símbolos en el texto.** En las oraciones se escriben los
  conectores con palabras («y», «porque», «dado que»), no con comas, dos puntos o
  flechas. Los dos puntos después de una expresión («A ≠ C: 3 ∈ A…») se confunden con
  «tal que» o «para todo»: se escribe «A ≠ C dado que 3 ∈ A…». El lenguaje formal de la
  materia (∈, ⊆, ∪, ⇒, ¬…) sí se usa, porque es parte de lo que se aprende.
- Tampoco «:» para dividir: se escribe «6 = 2 · 3» o «6 dividido 2».
- **Numerador y denominador, nunca «arriba» y «abajo».** En una fracción se nombran
  sus partes con el término específico: «Multiplicar numerador y denominador por el
  conjugado del denominador», «Numerador: distributiva» y «Denominador:
  (c + di)(c − di) = c² + d²», «Restar en el numerador y en el denominador»
  (respectivamente, si se dice qué se hace en cada uno). Vale para las notas, los
  textos y las notas para el estudiante. *(validador)*
- **Abreviaturas parejas.** Si se abrevian nombres, todas las abreviaturas tienen la
  misma cantidad de letras (Pr, In, Po; no P, I, Po).
- **Rótulos cortos**: «Reemplazar» (no «Reemplazar los valores»), «Forma polar del
  resultado.» (sin «Módulo:»). El rótulo no repite lo que ya dice el título.
- **Valor absoluto**: se dice de qué es «lo de adentro»: «lo de adentro del valor
  absoluto».
- **Variables sin ambigüedad (muy importante).** En las proposiciones con
  cuantificadores (y en las demostraciones que las usan), cada variable lleva una
  notación que no se pueda confundir con otro concepto de la materia. Nada de primas
  para una variable nueva: «∃q′ ∈ ℤ» se lee como el inverso de q (estructuras) o su
  complemento (Boole). Se usa otra letra: en una inducción de divisibilidad, P(k) con
  «∃p ∈ ℤ» y P(k + 1) con «∃q ∈ ℤ». Tampoco se reutiliza una letra que ya tiene
  significado en el ejercicio (el conjunto S, la relación R, la variable x de la
  función). *(validador: una variable con prima que pertenece a ℤ, ℕ, ℚ o ℝ)*

## B3. Lo que dice la consigna

- **Se resuelve lo que está escrito, no lo que «tiene más sentido».** La cátedra valora
  la interpretación literal del enunciado por encima de la que surge de comprender el
  texto o de lo que sería lógicamente razonable (ejemplos de lógica en D1).
- Se da una sola respuesta, la literal: no se agregan aclaraciones del tipo «también
  vale…» o «si se entiende que…» con otra interpretación posible.
- **No se reinterpreta la consigna**, salvo que el error sea evidente y la corrección
  también. Si se pide algo que no se puede hacer, se resuelve por qué no se puede:
  por ejemplo, «no está definida la clase de equivalencia porque la relación no es de
  equivalencia, ya que no cumple la propiedad simétrica», o «no se puede probar que ∗
  es distributiva porque los dos miembros son distintos».
- **Una consigna mal redactada se dice, antes de interpretarla.** Aunque la corrección
  sea evidente, primero va una nota para el estudiante (en gris, no en la respuesta)
  que dice que la consigna está mal escrita y por qué, con la definición que no se
  respeta o lo que falta. Si se corrige un error de transcripción evidente (en la foto
  del examen falta la i de (4 − 4√3i)³), en el enunciado va la consigna corregida y la
  nota dice qué decía la foto. Por ejemplo, en «x² ∈ 1»:
  ∈ relaciona un elemento con un conjunto, y 1 es un número, así que la expresión no
  tiene sentido. Recién después se dice cómo se interpreta («x² = 1») y se resuelve.
- **Consigna sin sentido o con información de menos: una nota para el estudiante y la
  interpretación escrita.** Si un dato no tiene sentido o falta (un conjunto que no se
  definió, un símbolo desconocido como «x ∈ χ»), se aclara en una nota para el
  estudiante qué es lo que no tiene sentido o falta. Si se puede asumir una
  interpretación, se escribe cuál se asume y se reescribe lo que corresponde con ella
  («Se asume que χ es ℕ: E = {x ∈ ℕ | 6 ≤ x < 10}»), y recién después se resuelve.
- **Se resuelve lo que está escrito, aunque la consigna garantice que se cumple.** Si
  una consigna pide demostrar un «teorema» o una proposición «verdadera» y, tal como
  está escrita, no se cumple (por ejemplo, «A·A = 0», donde se perdió la barra del
  complemento), se dice en la respuesta que no se cumple y se muestra con un
  contraejemplo. El estudiante tiene que aprender a leer y cuestionar lo que está
  escrito. No se resuelve la versión «que se quiso escribir».

## B4. Hoja: estilo, numeración, marcadores, cabecera y pie

- **El mismo `estilo` en todas las resoluciones** *(validador)*:

  ```json
  "estilo": {
    "fuente": "normal", "tam": "M", "notas": true,
    "fuenteEnunciado": "codigo",
    "tamEnunciado": 22,
    "numeracion": { "ejercicio": "Ejercicio {n}:", "item": "{n}.{i}" },
    "sangriaEnunciado": 24,
    "margenes": { "sup": 10, "inf": 10, "ext": 10, "lomo": 15 },
    "dobleFaz": true,
    "continuacion": true
  }
  ```

  Es decir: márgenes de lomo 15 mm y de 10 mm los demás, en doble faz (el lomo cambia
  de lado en las hojas pares); la consigna en fuente de código (Cascadia), un poco más
  grande que la resolución (22 contra 20) pero no tamaño de título; los renglones de la
  consigna que siguen al primero con una sangría chica (24), no la del ancho de
  «Ejercicio 4:».
- **Numeración**: «Ejercicio 1:», «Ejercicio 2:»… Los ítems son subítems: «4.a», «4.b»…
  si el trabajo práctico los nombra con letras, y «4.1», «4.2»… si los numera o si no
  les pone nombre (se numeran de izquierda a derecha y de arriba hacia abajo).
  **En el JSON:** en `items[].numero` va la letra o el número tal como figura en el TP.
- **Marcadores del PDF en toda resolución**, para navegar desde el panel del lector
  *(validador)*:
  - cada ejercicio, nivel 1, con un título corto: «Ejercicio 5: Estructuras (ℝ, ∗) y
    (ℚ − {−1}, ∗)», no la consigna entera;
  - cada ítem, nivel 2: «1.a: a ∗ b = ab + 2 en ℤ» (el rótulo y lo que lo distingue);
  - en un ejercicio sin ítems, sus secciones principales (las partes, los «Análisis
    de…»), nivel 2, con el título de la sección;
  - dentro de un ítem, las secciones principales que se buscan por separado, nivel 3.
  - No se marcan las secciones de detalle («Miembro izquierdo», «Demostración»,
    «Elemento neutro por derecha»): llenan el panel sin ayudar a encontrar nada.
- **Cabecera y pie en toda resolución** *(validador)*. Cabecera: la materia y el
  trabajo práctico, por ejemplo
  `"Matemática 1\nT.P. 1 - Lógica proposicional - Año 2026 - Cuatrimestre 2"`; si no hay
  nada que poner, va vacía (`""`), pero va. Pie: `"Hoja {n} de {total}"`.

## B5. Pasos de un desarrollo

**El orden de cada paso**

- **Primero la acción y después la expresión donde se hace.** La nota anuncia el paso:
  va al lado del renglón anterior (o arriba del renglón, si las notas van arriba) y la
  expresión de abajo muestra el resultado. Nunca una nota al lado de la expresión
  donde ya se hizo lo que dice.
- **Nunca más de un paso por renglón**, en todos los temas: ni cadenas como
  «(1 ∗ 1) ∗ 0 = 2 ∗ 0 = 4», ni dentro de un párrafo de texto. Cada igualdad del
  desarrollo va en su propio renglón, con su nota. En una evaluación con valores
  dados, cada paso hace una sola cosa (reemplazar, negar, resolver un paréntesis).
- **Cada igualdad, partida en sus miembros**: un renglón con una igualdad lleva el
  miembro izquierdo en `izq`, la relación en `rel` y el derecho en `der`, para que su
  «=» quede alineado con los de los otros renglones. Nunca la igualdad entera en `der`
  con `"rel": ""`: arranca en la columna de los miembros derechos y queda corrida. Si
  la llave de `marcar` va en el miembro izquierdo, lleva `"en": "izq"`, y la flecha
  llega al miembro izquierdo del renglón de abajo *(validador)*.
- **Factor común en su propio renglón**: lo de adentro del paréntesis queda sin
  resolver («90 · (1 + 7) − 702») y se resuelve en el renglón siguiente
  («90 · 8 − 702»). Lo mismo con la distributiva, el signo − delante de un paréntesis
  y el cambio de orden de los términos (propiedad conmutativa): cada uno es un renglón.
- **Cómo se pinta el factor común**: en el color del paso van solo el factor, los
  paréntesis (o corchetes) y los signos que separan los términos de adentro; los
  términos de adentro, sin color: «90 · (1 + 7)» con «90 · (», «+» y «)» en violeta y
  «1» y «7» en negro. La nota dice «Sacar factor común 90». Las llaves sobre los
  términos que se agrupan (en el renglón de antes) las dibuja la pizarra sola cuando
  la nota dice «factor común»: ese renglón no lleva `arriba` ni `marcar`.
  **En el JSON:** en una ecuación, la pizarra pone las llaves sobre los términos que
  ya no están en el renglón siguiente, y solo mira el `izq` si es una lista. Si el
  factor común sale de un solo miembro, el `izq` del renglón del factor común va como
  lista (`"izq": ["7 · 16⁽ᵏ⁺¹⁾⁻¹ + 3"]`), así las llaves no caen sobre el otro miembro.
- **Distributiva con flechas**: la pizarra dibuja sola las flechas del factor a cada
  término cuando la nota del paso dice «distributiva» (no «inversa distributiva»),
  en el color de la nota. El producto se escribe entero en el renglón de antes
  («(3 + 2i) · (−2 + 4i)», «(792 − 702) · 8») y en el renglón del paso ya no aparece.
  Las flechas se dibujan solo sobre el producto que se distribuye. **Una distributiva
  por paso**: en «[(1 + i) · (1 + i)] · (1 + i)» → «(1 + i + i + i²) · (1 + i)» se
  distribuye solo el producto de adentro, y el corchete no lleva flechas a la suma de
  afuera (la pizarra descarta el producto de afuera cuando su factor tiene adentro otro
  que se distribuye en el mismo paso). Si el producto está
  en un numerador, todas las flechas van arriba (las del segundo término del factor,
  un escalón más altas): abajo está el denominador, y una flecha ahí haría creer que
  también se distribuye el denominador. Si el factor es alto («(−8 + 6i) · 3/2»), el
  corchete va por encima del numerador (nunca tachándolo) y cada flecha baja hasta
  su término: no hace falta escribir el factor como «1,5» ni cambiar el JSON.
- **Definición y después reemplazo.** Si se usa una definición (A Δ B, A − B, Aᶜ),
  primero se escribe la definición y en el renglón siguiente se reemplaza.
- **Las verificaciones, con colores**: una verificación es un desarrollo más, con lo
  que cambia en cada paso y su nota en el color del paso (violeta para multiplicar,
  distribuir o reemplazar, verde para sumar, restar o simplificar una suma), las
  flechas de la distributiva y el tachado de lo que se cancela. No va en gris ni en
  tinta sola.
- **Las cuentas simples no llevan nota** (sumar o restar números, «Sumar 3 + 9 + 5»).
  Sí la llevan si la nota agrega una interpretación («Sumar todas las zonas», «Restar
  del total»).
- **Una expresión no se escribe dos veces seguidas.** Si un bloque de pasos termina en
  una expresión, el siguiente no vuelve a empezar con la misma (ni con un texto en el
  medio, como «Se resuelve el cociente:»): el desarrollo sigue en el mismo bloque. Lo
  mismo un recuadro de resultado que ya está escrito («En resumen:» y otra vez el
  recuadro) o un paso que deja la expresión igual. La única repetición es el renglón
  que se retoma después de cortar un desarrollo para hacer otra cosa (una
  factorización): ahí se repite para que se vea dónde sigue.

**El primer renglón**

- **Una ecuación se resuelve en un solo desarrollo, desde la ecuación de la consigna**
  (regla general, salvo que la consigna pida explícitamente otra cosa): el primer
  renglón es la ecuación tal cual («Pₓ = 2V₃⁵») y los pasos siguen debajo, uno por
  renglón. No se calcula aparte una parte (un miembro, una variación, un término) en
  otro bloque o sección para reemplazar después su valor: se reemplaza su fórmula
  dentro de la ecuación («x! = 2 · 5!/(5 − 3)!», con la nota «Reemplazar V₃⁵ =
  5!/(5 − 3)!») y se resuelve ahí. La verificación sigue aparte (C4).

- **La operación igualada a su reemplazo**: «z₁ + z₂ = (4 + 5i) + (3 − 2i)», sin nota (el
  reemplazo se ve en el mismo renglón), y los pasos siguen abajo con «= …». No se hace
  cuando el primer renglón ya son números (no hay nada que reemplazar).
  **En el JSON:** la operación en `izq` y el reemplazo en `der`; con una fracción
  dibujada, `"izq": [{ "frac": ["z₁", "z₃"] }]`. *(validador: el primer renglón no
  lleva nota)*

**Alineación**

- **Una ecuación o inecuación que se va trabajando se alinea en la relación**: cada
  renglón es una igualdad (o desigualdad) completa y los «=» (o «<», «≥»…) quedan uno
  debajo del otro, con el miembro izquierdo pegado al signo:

  ```
    m(a) = m(b)
      2a = 2b
      2a   2b
      ── = ──
       2    2
       a = b
  ```

  **En el JSON:** el miembro izquierdo en `izq` (un texto o una lista de items), la
  relación en `rel` y el derecho en `der`. No se escribe la ecuación entera en `der`,
  ni se alinea a mano con espacios.
- **Sin hueco antes del «=»**: si los miembros izquierdos tienen distinto largo, se
  tabula antes («   x = 6» debajo de «23 = 17 + x»). Un rótulo («Rojas:») va en su
  propio renglón, no a la izquierda de la igualdad.
- **Reemplazos alineados**: lo que se reemplaza se escribe en el renglón de abajo,
  justo debajo de lo reemplazado, y lo demás queda igual. Si lo nuevo es más corto, se
  agregan espacios para que lo que sigue no se corra; si es más largo, se alinea con el
  signo igual. Los espacios, con las medidas de la receta C3.
  **En el JSON:** el desarrollo empieza con la expresión sola (`"rel": ""`) y los
  reemplazos van en el renglón «= …» de abajo.

**Operaciones en los dos miembros**

- **Una operación en los dos miembros se escribe en los dos, y en color en los dos**
  (propiedad uniforme): «x² + 1 − 1 = 0 − 1», con los dos «− 1» en verde.
  **En el JSON:** como `izq` no admite colores, esos renglones van enteros en `der`,
  con `"rel": ""` y espacios delante para que los «=» queden alineados.
- **Dos ecuaciones se suman en columna, siempre, como en el pizarrón** (muy
  importante): un texto que lo anuncia («Sumando las dos ecuaciones de la hipótesis,
  se tiene que:»), la primera ecuación, debajo la segunda con el «+» a la izquierda
  entre las dos, una raya debajo y, abajo de la raya, la suma miembro a miembro, con
  los tres «=» alineados:

  ```
      x² + y = y² + x
    +
      y² + z = z² + y
    ─────────────────────────────
    x² + y + y² + z = y² + x + z² + y
  ```

  Nunca «Sumar la segunda ecuación en ambos miembros» en un renglón, aunque las dos
  cosas que se suman sean iguales. Lo mismo para restar dos ecuaciones (con «−»).
  Después, lo que se cancela se resta en los dos miembros entre paréntesis
  («− (y + y²)», en color en los dos), en el renglón siguiente se quita el paréntesis
  y se tacha cada par que se cancela, cada par con su color de tachado (por ejemplo,
  las y en rojo y las y² en naranja), y después se simplifica.
  **En el JSON:** un bloque de pasos que empieza con la primera ecuación y sigue con la
  segunda con `"sumar": true` (sin nota) y la suma en el renglón siguiente; la pizarra
  dibuja el «+» y la raya. El tachado de cada par, con `"tachar": "rojo"`,
  `"naranja"`… *(validador: una nota «Sumar … ecuación» o «miembro a miembro»)*
- **El tachado es solo para lo que se cancela**: una suma con su resta («2 − x − 2») o
  un numerador con su denominador («2x/2»). Al multiplicar por −1 los negativos se
  multiplican y nada se tacha: «−x · (−1) > −2 · (−1)» y debajo «x > 2», con la nota
  «Multiplicar».
- **Lo que se cancela se tacha en el renglón donde aparece, siempre en los dos lugares**:
  en el numerador y en el denominador (o en el factor y en su inverso), nunca solo en
  uno: en
  «8 · 7 · 6 · 5 · 4 · 3! / (2! · 3!)» los dos 3!, con la nota «Simplificar 3!» al lado;
  en «ae/a = 7a/a» las a; en «ae/7 · 7» el 7 y el «· 7». El renglón siguiente ya no los
  tiene. **En el JSON:** `"tachar": true` en cada texto que se cancela (si es parte de
  un texto más largo, se separa en su propio item).
- **Fracción de fracciones** («(abc/7)/7», «1/(3/2)», «arctg (53/7)/(7/3)»): se
  multiplican el numerador y el denominador por la inversa del denominador, en verde,
  con la nota «Multiplicar numerador y denominador por 1/7» (también en verde). Abajo
  se tacha lo que se cancela: el denominador y lo que le corresponde en la inversa
  («7̸ · 1/7̸», «3̸/2̸ · 2̸/3̸»), sin tachar los «1» que quedan. En el renglón siguiente,
  la fracción simple («abc/49»). No se pasa directo al resultado ni se usa «dividir por
  una fracción es multiplicar por su inversa».
  **En el JSON:** el numerador `[N, {" · " suma}, inversa]` y el denominador
  `[D tachado, {" · " suma}, inversa tachada]`, con la inversa en `"color": "suma"`
  (también la raya: `{ "frac": [...], "color": "suma" }`).
- **Al multiplicar los dos miembros, el factor va a la derecha** de cada miembro:
  «−3k · (−1/3) = 0 · (−1/3)», no «(−1/3) · (−3k) = (−1/3) · 0». Solo va a la izquierda
  si es estrictamente necesario (por ejemplo, una ley no conmutativa en la que hay que
  operar por izquierda); en ese caso, la nota lo dice («Operar por izquierda con …»).
- **En una ecuación no se divide por una fracción**: si lo que acompaña a la incógnita
  es una fracción («x/7 · x' = 7»), se multiplican los dos miembros por su inversa
  («7/x», con la condición x ≠ 0, a la derecha de cada miembro), y a la izquierda se
  tachan las dos. Así no aparece
  una fracción de fracciones.
- **Si un miembro ya es una fracción, no se divide: se multiplica por la inversa.** Para
  sacar un factor k de una igualdad donde algún miembro es una fracción, los dos
  miembros se multiplican por 1/k (en color, a la derecha de cada miembro, con la raya
  también en color), y se tacha lo que se cancela: «(n + 5)(n + 4)(n + 3)!/(6 · 5) ·
  1/(n + 3)! = 7 · (n + 3)! · 1/(n + 3)!», con la nota «Multiplicar los dos miembros por
  1/(n + 3)!». Nunca «Dividir los dos miembros por (n + 3)!», que deja una fracción
  dentro de otra. Si ningún miembro es una fracción («3a = 45»), se puede dividir.
  *(validador)*
- **Nunca se multiplica en cruz.** Para sacar los denominadores de una igualdad entre
  fracciones se aplica la propiedad uniforme una vez por cada denominador: se
  multiplican los dos miembros por el primer denominador (en color en los dos), se
  simplifica, y después lo mismo con el otro. Si el denominador tiene una variable, se
  aclara que no puede valer 0.
- **Dos fracciones iguales con el mismo numerador no se resuelven con «denominadores
  iguales».** En «7/(x₁ − 3) = 7/(x₂ − 3)» se multiplican los dos miembros por el inverso
  del numerador (1/7, en color en los dos, con los 7 tachados), se simplifica a
  «1/(x₁ − 3) = 1/(x₂ − 3)» y se elevan los dos miembros a la −1 (en color, con la nota
  «Elevar a la −1 en ambos miembros (los denominadores no son 0)»). Queda
  «x₁ − 3 = x₂ − 3», con la nota «La potencia −1 invierte la fracción». Si el numerador
  ya es 1, se eleva directamente.

**Escritura**

- **Un signo delante de una fracción dibujada lleva un espacio** (`"− "` antes del
  item `frac`): pegado a la raya de fracción queda feo.
- **Una fracción reescrita en color lleva la raya del mismo color**: si el numerador y
  el denominador van en un color (la fracción que se reemplaza, «(−2/3)» en violeta;
  la que se suma en los dos miembros, en verde), la raya también, nunca negra entre dos
  números de color. **En el JSON:** `"color"` en el item `frac`, el mismo de sus partes
  (`{ "frac": [{ "t": "2", "color": "producto" }, { "t": "3", "color": "producto" }], "color": "producto" }`);
  sin eso, la pizarra dibuja la raya en el color del renglón. *(validador)*
- **Todo paréntesis abarca toda la expresión que encierra.** **En el JSON:** los
  paréntesis se escriben como texto, en la misma lista de items que la fracción
  (`["(", {"frac": ["1", "3"]}, " + 2)"]`), nunca dentro del numerador o del
  denominador para que la fracción parezca encerrada. El alto lo ajusta la pizarra (E).
- **Las barras del valor absoluto abarcan toda la expresión de adentro**, del alto que
  haga falta: en «|x − 1/2| = 3/2» con la fracción dibujada, las barras llegan del
  numerador al denominador, nunca dos palitos del alto del renglón. **En el JSON:** se
  escriben con «|» común, en la misma lista de items que lo de adentro
  (`["|x − ", {"frac": ["1", "2"]}, "|"]`), con las dos barras en el mismo miembro;
  la pizarra les da el alto (E). Un PDF generado antes de ese ajuste (8 de diciembre
  de 2026) tiene las barras cortas: se regenera.

## B6. Resultados

- El resultado final va en un recuadro y se escribe completo: «p ∧ q = F», no solo «F».
- **El recuadro encierra la igualdad entera** («A = B», «A ∩ B = {1, 2}»), nunca solo el
  miembro derecho o un símbolo. **En el JSON:** el renglón final lleva toda la igualdad
  en `der` (sin `izq`); si el desarrollo terminó en «= …», se agrega un renglón final
  con la igualdad completa.

## B7. Demostraciones y contraejemplos

- **Probar algo verdadero se hace con una demostración. Probar que algo es falso se
  hace con un contraejemplo**, y solo si no hay uno posible, con una demostración
  formal. Excepciones: en las propiedades que son una igualdad (estructuras
  algebraicas, D4) y en las ecuaciones de Boole (D5), lo que no se cumple se muestra
  desarrollando los dos miembros hasta ver que son distintos.
- **Un «para todo» falso, en cualquier tema, se muestra con la receta C2.**
- **La demostración se escribe completa y como parte de la respuesta**: la hipótesis
  es un paso explícito («Hipótesis: A ⊆ C y B ⊆ C»), después «Sea x ∈ …», cada paso con
  la definición o propiedad que usa, y al final la conclusión.
- **Se parte de la hipótesis.** Siempre que se pueda, el desarrollo empieza en la
  hipótesis (la igualdad que se supone verdadera) y la transforma, un paso por renglón,
  hasta llegar a la tesis; no se parte de la tesis para llegar a la hipótesis. Al
  final se dice qué se logró: «Partiendo de la hipótesis, se llegó a que … es igual a
  5 por un entero, es decir, es múltiplo de 5». Se parte de la tesis solo si no hay
  otra forma razonable (por ejemplo, cuando la tesis es una existencia que se resuelve
  despejando, como en la propiedad reflexiva de una relación).
- **Se dice de qué parte de la hipótesis se parte y se copia tal cual.** Si la hipótesis
  tiene más de una ecuación, antes del desarrollo va «Partiendo de la segunda ecuación de
  la hipótesis:» (o la primera), y el primer renglón es esa ecuación escrita igual que en
  la hipótesis, con los miembros en el mismo orden: si la hipótesis dice «bᵐ = c», el
  desarrollo empieza en «bᵐ = c», no en «c = bᵐ».
- **Si hay varios métodos**, se elige el más corto (B1) y se aclara en gris que existen otros,
  nombrándolos: tabla de verdad, simplificación con las leyes del álgebra
  proposicional, razonamiento deductivo, mostrar que el bicondicional es una
  tautología.

## B8. Hojas y espacio

El solucionario se arma desde el principio para ocupar pocas hojas y **sin medias
hojas en blanco**.

**Cortes entre hojas**

- **Los desarrollos se parten entre hojas**: si un ejercicio no entra, se escribe lo
  que entra y los pasos siguen en la otra. No es todo o nada: así no quedan hojas casi
  vacías con solo una consigna. **En el JSON:** los bloques de pasos no llevan
  `"entero": true`, salvo los casos que piden ir juntos (cada caso evaluado, C2); un
  cálculo largo de un generador lleva `"partir": true`.
- Solo pasa entero a la hoja siguiente lo que no se puede partir (una consigna, un
  gráfico). Si un gráfico no entra al pie, antes se achica o se pone al lado del texto.
- **Las llaves y las flechas de un paso van con su renglón**: las flechas de la
  distributiva, las llaves del factor común o de una propiedad (`marcar`) nunca quedan
  solas al pie de una hoja con la expresión arriba de la siguiente: si no entran juntas,
  pasan todas a la hoja siguiente. *(La pizarra lo hace sola.)*
- **Una nota gris que explica lo que viene abajo** (una tabla, un desarrollo) no queda
  sola al pie de una hoja. **En el JSON:** `"unir": true`.
- **Aviso de continuación**: si un ejercicio o un ítem sigue en la hoja siguiente, se
  avisa en gris al pie: «(Continúa en la siguiente hoja)» o «(Continúa la consigna en
  la siguiente hoja)». Si la hoja siguiente empieza un ejercicio o un ítem nuevo, no se
  avisa. **En el JSON:** `estilo.continuacion` (B4).

**Dos columnas**

Lo angosto va en dos columnas. **En el JSON:** `"alLado": true` en el segundo bloque (o
en la segunda sección). Si algo no entra a lo ancho, la pizarra lo deja debajo con un
aviso; en ese caso se vuelve a una columna.

- **Recuadros cortos de a dos**: dos resultados que se leen juntos («f decrece en …» y
  «f crece en …», «Dom = ℝ» e «Im = …») van uno al lado del otro. Los recuadros de
  resultado seguidos van de a dos.
- **Ítems y casos angostos, de a dos**: dos ítems seguidos con desarrollos cortos
  (3.1 y 3.2), los casos de una variable (x = 1, x = 2), los valores absolutos de un
  ejercicio y las secciones paralelas («Miembro izquierdo» y «Miembro derecho», la
  generatriz de dos números, dos figuras).
- **Notas arriba en las dos columnas**: si un bloque de pasos al lado de otro no entra
  con las notas a la derecha, va con `"notas": "arriba"`. En dos secciones lado a lado,
  las dos llevan las notas arriba, así se leen igual.
- **El gráfico de la solución al lado del resultado**: la recta numérica va a la
  derecha del recuadro «S = …», centrada en vertical. **En el JSON:**
  `"alLado": "centro"`.

**Cuadernillo**

- **Sin hojas en blanco en los preliminares**: el Contenido va al dorso de la
  Presentación y la Introducción al dorso del índice (`"impar": false`), y el índice va
  compacto (`"compacto": true`).

## B9. Dibujos y gráficos

- **Ningún dibujo de la consigna se saltea.** Si la consigna trae un dibujo (un
  circuito, una compuerta, un diagrama, un gráfico), se reproduce en la resolución, lo
  más parecido posible al original: con el generador de la pizarra que corresponda
  (`boole`, `tabla` con interruptores, `funcion`, `venn`…), con las mismas entradas,
  compuertas y conexiones. No se reemplaza por una descripción con palabras.
- **Si no se puede replicar**, en última instancia se usa una foto (o un recorte) del
  dibujo de la consigna, en el lugar donde iría. **En el JSON:** el formato todavía no
  tiene un bloque de imagen: se deja el lugar con un bloque `espacio`, la foto se pega
  a mano en la pizarra y se avisa al entregar.
- **Los gráficos y tablas, con los generadores de la pizarra**, no dibujados a mano.
- **Rectas reales con estilo de líneas**, no rayado: se imprimen en blanco y negro.
  **En el JSON:** `"estilo": "lineas"`; en los generadores `inecuaciones2`,
  `racionales` y `valorAbsoluto`, `"estiloRecta": "lineas"` en `op`. *(validador)*
- **Los números de una recta no se pisan.** Si dos extremos quedan muy cerca, se
  agranda la recta (`"largo": "larga"`) o cada intervalo va a su propia altura.

---

# C. Recetas

## C1. Definición general y definición aplicada

Se usa para analizar una propiedad (relaciones, estructuras, paridad):

1. «Definición general:» y, en el mismo renglón, la fórmula genérica, con un conjunto
   y un nombre genéricos (R, A, ∗, f).
2. «Definición aplicada:» y, en el mismo renglón, la misma fórmula con el conjunto, la
   relación, la operación o la función del ejercicio.

3. «Es decir:» y la definición aplicada reescrita con la condición que define a la
   relación, la operación o la función (D3, paso 3; D4).

**El mismo criterio en todas las propiedades de un ejercicio**: si una lleva el «Es
decir:», lo llevan todas las que se analizan (reflexiva, simétrica, transitiva,
antisimétrica…), aunque la propiedad no se cumpla.

**La implicación va en un solo renglón siempre que entre a lo ancho**: no se parte
«por las dudas». Solo si no entra (medida con la fuente, receta C3, o al dibujarla) se
parte: primero el cuantificador va solo en su renglón y la implicación entera en el
siguiente; y si aun así no entra, el consecuente («→ …») va en un tercer renglón.

**En el JSON:** el rótulo lleva `"unir": true` y la fórmula, `"alLado": true`.

## C2. Contraejemplo de un «para todo» (caso evaluado)

Un cuantificador universal (∀) falso se muestra con la implicación lógica y su tabla
de verdad, como el generador de propiedades de relaciones binarias:

1. «La proposición es falsa. Se demuestra con un contraejemplo, un caso en el que la
   implicación es falsa.»
2. «Como implicación:» y, en el mismo renglón, el cuantificador escrito como
   implicación: «∀x: x ∈ ℕ → x + 3 ≥ 7» (la pertenencia al conjunto es el
   antecedente). Si la consigna está en palabras («Si x ∈ ℝ, x² > 0»), antes se dice
   qué cuantificador expresa. Donde hay definición (C1), este renglón es la
   definición aplicada.
3. Por qué vale cada parte: «1 ∈ ℕ es verdadera, y 1 + 3 ≥ 7 es falsa porque
   1 + 3 = 4 y 4 < 7».
4. **El caso evaluado**: la implicación con los valores reemplazados
   («x = 1  ⇒  1 ∈ ℕ → 1 + 3 ≥ 7»). **Si tiene algo para calcular** (una imagen
   f(−1), una operación definida 1 ∗ 2, una cuenta 1 + 3, un cardinal |M|, una
   operación de conjuntos A ∪ B), un renglón más abajo se repite todo igual, con eso
   reemplazado por su valor: se aplica la definición (de la función, de la operación)
   antes de dar el valor de verdad («x = 1  ⇒  1 ∈ ℝ − {0, 3} → f(−1) = f(1)» y
   debajo «x = 1  ⇒  1 ∈ ℝ − {0, 3} → −¼ = ½», con las fracciones como `frac`). Vale
   para todo contraejemplo, en el antecedente y en el consecuente. Lo que no se puede
   calcular (1/0, un «∃») queda como está. Debajo del último renglón, centrado bajo
   cada parte, su valor y el
   conector («V  →  F»); y debajo del conector principal, el resultado (F). **V siempre
   en verde y F siempre en rojo**, también en el renglón del resultado; el conector en
   tinta. Con ∧ hay un renglón más (primero se resuelve el ∧). **En el JSON:** un
   bloque de pasos con `"entero": true` por caso; el renglón del caso lleva
   `"valores": ["V", "V", "F"]` (el valor de cada parte, en orden) y la pizarra dibuja
   sola los renglones de V/F, centrados con la medida real de la fuente. **Nunca se
   escriben los V/F a mano con espacios**: en una fuente proporcional quedan corridos
   (pasó en el TP4 Ej 8, con los dos V pegados y sin el ∧) y el validador lo rechaza.
   *(validador)*
5. La conclusión: «Para x = 1 la implicación es falsa, por lo tanto no se cumple para
   todo x natural.» y el recuadro «∀x ∈ ℕ, x + 3 ≥ 7 es falsa».

## C3. Alinear con espacios (medidas de la fuente)

Los reemplazos alineados (B5) se alinean con espacios medidos con el ancho real de la
fuente (los V/F de un caso evaluado no: los alinea la pizarra, C2). Medidas de referencia en Nunito M,
medidas en la pizarra: espacio 5,22; dígito 12; ∈ ≈ 13,7; → ≈ 20,8; ⇒ ≈ 17,5. Una
raíz (`√2`) se dibuja con su trazo y ocupa más que el carácter (28 en vez de 23 para
`√2`): lo que va después en el renglón de arriba queda más a la derecha.

**Redondeo por tramo.** La pizarra dibuja el renglón de V/F en tramos, uno por cada
cambio de color (la V verde, el ∧ en tinta, la F roja…), y mide cada tramo redondeando
su ancho hacia arriba: cada cambio de color corre lo que sigue hasta 1 px. Para que no
se acumule, el ancho de cada tramo se mide como lo hace la pizarra, con
`window.__pizarraGeneradores.medir(texto, 20, __pizarraGeneradores.FUENTES.normal)` en
la página de unzip.mat; la posición de cada parte del renglón de arriba (que es un solo
tramo) se sigue midiendo con `measureText`.
Una fracción del renglón de arriba (`frac`) es otro tramo y ocupa el ancho del mayor de
numerador y denominador más medio tamaño de letra (10 en M).

## C4. Miembro izquierdo y miembro derecho

Para ver si vale una igualdad (una propiedad de una estructura, una ecuación de Boole,
la paridad de una función):

1. Se plantea la igualdad.
2. Cada miembro se desarrolla en su propia sección, «Miembro izquierdo» y «Miembro
   derecho» (de a dos si son angostas, B8). No se parte de un miembro para llegar al
   otro.
3. **La comparación final va en un solo renglón** («a + b + c + ab = a + b + c + ab»),
   fuera de las secciones de los miembros, con la marca ✓ si son iguales.

## C5. Factorizar un polinomio de segundo grado

Vale en cualquier ejercicio. Se usa el primer método que se pueda aplicar, en este
orden:

1. **Trinomio cuadrado perfecto** (k² + 4k + 4). Texto antes: «Para factorizar
   k² + 4k + 4 se aplica trinomio cuadrado perfecto:». Dos pasos: reescribir el
   polinomio como a² + 2ab + b² («= k² + 2 · k · 2 + 2²», nota «Reescribir como
   a² + 2ab + b²») y la forma factorizada «= (k + 2)²» en un recuadro, con la nota
   «Trinomio cuadrado perfecto con a = k y b = 2: a² + 2ab + b² = (a + b)²» (o (a − b)²
   si el término del medio es negativo). a y b en los colores `a` y `b`. Nada más: sin
   buscar las bases ni verificar el doble producto aparte.
2. **Descomposición, caso ax² + (a + c)x + c**: ax² + bx + c con b = a + c o
   b = −(a + c) (2k² + 3k + 1, x² − 2x − 3). Los casos de la descomposición se nombran
   por su forma, nunca «caso 1, 2 o 3»: caso ax² + (a + c)x + c (b = a + c), caso
   x² + bx + c (a = 1: p + q = b, p · q = c) y caso ax² + bx + c (p + q = b,
   p · q = a · c), como el generador de factorización de la pizarra. Texto
   antes: «Para factorizar 2k² + 3k + 1 se aplica descomposición: el término lineal se
   arma con a y c (b = a + c, 3 = 2 + 1):». Pasos: el polinomio; reescribir el término
   lineal como suma o resta de a y c («= 2k² + (2 + 1)k + 1», nota «Escribir 3k como
   (2 + 1)k»); aplicar la distributiva («= 2k² + 2k + k + 1»); sacar factor común en el
   primer grupo («= 2k(k + 1) + k + 1»), en el segundo («= 2k(k + 1) + 1(k + 1)», el 1
   se escribe) y el binomio común («= (k + 1)(2k + 1)», en un recuadro). Cada factor
   común en su color, como el generador de la pizarra: la distributiva y el segundo
   grupo en `b`, el primer grupo en `caso` y el binomio común en `producto`.
3. **Fórmula cuadrática** (o completar el cuadrado), en los demás casos. Texto antes:
   «Para factorizar 2k² + 3k + 1 se buscan sus raíces con la fórmula cuadrática:» o
   «… se completa el cuadrado:».
   - Fórmula cuadrática: identificar a, b y c, la fórmula con los valores, las
     cuentas, las dos raíces (llave y ramas k₁, k₂) y la forma factorizada
     a(k − k₁)(k − k₂), distribuyendo a si hace falta (2(k + 1/2) = 2k + 1).
   - Completar el cuadrado: escribir el término lineal como 2 · m · k, sumar y restar
     m², cuadrado de un binomio y resolver lo que queda.

Siempre:

- Una fórmula va en la nota y no en un renglón propio: una línea larga sin `izq` corre
  todas las notas del bloque hacia la derecha y se salen de la hoja.
- Debajo, en gris, que también se puede por los otros métodos y la verificación
  (desarrollar el producto y volver al polinomio).
- **Si la factorización está dentro de otro desarrollo** (por ejemplo, el paso 3 de una
  inducción), se hace como parte de la resolución, no se da hecha ni se deja para una
  nota: el desarrollo se corta en ese renglón, va el texto de antes y un bloque de
  pasos con la factorización completa (sin `"entero"`: ocupa casi una hoja), y después
  el desarrollo sigue repitiendo el renglón cortado y «= …» con la nota «Reemplazar la
  factorización».
- **Raíces irracionales en una inecuación** (12x² + 13x + 2 < 0, con √73): las raíces
  se calculan y se reemplazan en la forma factorizada, con sus fracciones
  («12(x − (−13 + √73)/24)(x − (−13 − √73)/24)»), nunca se las deja como x₁ y x₂ para
  seguir trabajando. Si el generador `inecuaciones2` no entra a lo ancho, se hace a
  mano como él: la inecuación factorizada con una llave y una rama por caso
  (`"rama": true`, «+ · −: … ∧ …»), y en cada caso cada inecuación se resuelve, los
  dos intervalos se dibujan en una recta (generador `recta` con
  `"operacion": "interseccion"`) y se escribe la intersección. Que un caso da ∅ se
  ve ahí, después de resolverlo, no se adelanta.
- **Con un generador que factoriza solo** (`inecuaciones2` lo hace siempre con la
  fórmula cuadrática), la factorización por los métodos 1 o 2 se escribe antes en un
  bloque de pasos, en el mismo tamaño que el generador, y al generador se le pasa la
  inecuación ya factorizada («(x + 1)(x − 3) < 0»), con el texto «Reemplazando la
  factorización, la inecuación queda:».

## C6. Tabla que no entra a lo ancho

Sigue debajo (o en la hoja siguiente) en otra tabla, que repite las columnas de las
variables. Al pie de la tabla que se corta va, en gris, «(La tabla continúa)», en el
mismo bloque de pasos que la tabla. Antes de la segunda tabla va
`{ "texto": "Continuación de la tabla:", "color": "gris", "tam": "S", "unir": true, "continua": "" }`
(sin aviso de hoja: ya avisa el pie de la tabla).

---

# D. Reglas por tema

## D1. Lógica proposicional

**Interpretación literal**

- «Pierde» es su propia proposición simple, no ¬«gana» (puede haber empate).
- **Disyunciones:** un «o» solo es ∨. «O… o…» y «o bien… o bien…» son disyunción
  excluyente (⊻), también en los argumentos («O vamos al cine o al restaurante» es
  p ⊻ q).
- **Qué es proposición:** un enunciado con variables, como «x + 5 = 10», no es
  proposición por ser una proposición abierta (su valor de verdad depende de x). Una
  negación («No es cierto que…») es una proposición compuesta.
- Las traducciones al lenguaje natural son una sola oración, sin variantes entre
  paréntesis.

**Tablas de verdad**

- Con el generador `tabla` de la pizarra, no con el item `tabla` de los pasos: llevan
  marco, una línea gruesa después de las columnas de las variables y la columna de la
  fórmula pedida en azul. Sin título («Tabla de verdad»).
- Paso a paso: una columna por subfórmula, en el orden en que se resuelven.
  **En el JSON:** las columnas explícitas en `filas`, con `intermedias: false`; las
  intermedias en tinta (`#1e1e1e`) y la de la fórmula en azul (`#1971c2`).
- Primera fila con todo verdadero; valores V y F.
- **Para clasificar (tautología, contingencia o contradicción) alcanza con la tabla de
  verdad**: si la consigna la pide, no se simplifica además con las leyes (B1). Las leyes
  se usan si la consigna pide simplificar, o para reducir a ¬, ∧ y ∨ antes de un circuito.
- Debajo de la tabla, en azul: «fórmula: Tautología» (o Contingencia, o Contradicción),
  aunque la consigna no pida clasificar.
- Si no entra a lo ancho: receta C6.

**Argumentos**

- Para decidir si un argumento es válido se arma la tabla de verdad de su forma
  [premisas] → conclusión: es válido si es tautología. Si es inválido, se muestra la
  fila que es contraejemplo y se nombra la falacia.

**Nombres de las leyes** (la nota lleva **solo el nombre**, «Ley de complemento», sin la
fórmula genérica de la ley; vale en todos los temas: «Diferencia de cuadrados», sin
«(u + v)(u − v) = u² − v²») *(validador)*

- Sacar factor común (p ∧ q) ∨ (p ∧ r) ≡ p ∧ (q ∨ r): **inversa distributiva** (no
  «distributiva»). «Distributiva» es solo el sentido en que se reparte.
- p ∨ ¬p ≡ V: **ley de complemento** (también llamada ley de tercero excluido).
- p ∧ ¬p ≡ F: **ley de complemento** (también llamada ley de contradicción).
- **Absorción siempre con su tipo**: (p ∨ q) ∧ p ≡ p es **absorción total**. Nunca
  «absorción» sola *(validador)*.

**Reducir a negaciones, conjunciones y disyunciones**

- **Sin variables auxiliares**: no se reemplaza una parte por una letra («se llama
  X = p ⊻ q») para acortar los renglones *(validador)*. Se trabaja siempre la
  expresión completa, un paso por renglón. Si es larga, el bloque va con
  `"notas": "arriba"` y `"tam": "S"`: el nombre de la ley arriba y la expresión entera
  en un renglón debajo.
- **Disyunción excluyente**: primero «Ley de la disyunción excluyente» (a ⊻ b pasa a
  ¬(a ↔ b)), después «Ley del bicondicional» (a ↔ b pasa a (a → b) ∧ (b → a)) y después
  la «Ley del condicional» en cada condicional; con las leyes de De Morgan y de involución se
  llega a la forma más simple con solo ¬, ∧ y ∨ (¬(p ↔ q) queda
  (p ∧ ¬q) ∨ (q ∧ ¬p)). No se usan a ⊻ b ≡ (a ∧ ¬b) ∨ (¬a ∧ b) ni
  a ↔ b ≡ (a ∧ b) ∨ (¬a ∧ ¬b) *(validador)*.

**Circuitos con interruptores**

- Con el generador `tabla` (`mostrarTabla: false`, `interruptores: true`). El
  generador escribe la fórmula arriba del circuito; si el circuito es parte de la
  consigna, ese texto hay que borrarlo a mano en la pizarra (y avisarlo, A2).

## D2. Teoría de conjuntos

**Nombres de las leyes** (en las simplificaciones de conjuntos la nota lleva **solo el
nombre**, sin escribir la ley)

- «Ley de De Morgan» (nunca «De Morgan» solo *(validador)*), «Ley de involución», «Ley de
  complemento», «Ley de identidad», «Ley de idempotencia», «Ley de dominación» (no
  «elementos dominantes»), «Propiedad conmutativa», «Propiedad distributiva»,
  «Inversa distributiva», «Definición de diferencia».
- **Absorción siempre con su tipo** *(validador)*: **absorción total**
  (A ∪ (A ∩ B) = A, A ∩ (A ∪ B) = A) o **absorción parcial** (A ∪ (Aᶜ ∩ B) = A ∪ B,
  A ∩ (Aᶜ ∪ B) = A ∩ B).
- **La propiedad asociativa dice qué hace con los paréntesis**: «Propiedad asociativa:
  quitar paréntesis», «… agregar paréntesis» o «… agregar y quitar paréntesis». Para
  reagrupar se quitan los paréntesis, se reordena (conmutativa) y se agregan donde
  hacen falta, un paso por renglón.

**Simplificaciones**

- **Una sola expresión**: se simplifica la expresión completa, sin separarla en
  términos que se simplifican aparte. Si es larga y la nota no entra a la derecha, el
  bloque va con `"notas": "arriba"` (la ley arriba y la expresión abajo).
- **Antes de aplicar la ley de De Morgan, la inecuación doble se reescribe como
  conjunción**: en ¬(n es primo ∧ 1 < n < 10) primero va un renglón
  «{n ∈ ℕ : ¬(n es primo ∧ 1 < n ∧ n < 10)}» con la nota «Inecuación doble como
  conjunción», y recién en el renglón siguiente la «Ley de De Morgan»
  (n no es primo ∨ n ≤ 1 ∨ n ≥ 10). Así cada desigualdad que se niega está escrita sola.
- **Si lo que se pregunta es directamente una ley, alcanza con nombrarla**: «A ∪ A′ = U»
  es verdadera porque es la ley de complemento, y «A ∩ A′ = U» es falsa porque la ley de
  complemento establece que A ∩ A′ = ∅. No hace falta demostración ni contraejemplo.
- **El complemento se plantea también por comprensión**, negando la condición:
  Bᶜ = {x ∈ ℝ : ¬(1 ≤ x)} = {x ∈ ℝ : 1 > x}.

**Conjuntos por comprensión en un texto**

- **Un conjunto por comprensión no se corta entre dos renglones**: si
  «B = {x ∈ ℕ : x ≤ 15, 5 | x}» no entra completo en lo que queda del renglón, empieza
  en el renglón siguiente; si ocupa más de un renglón entero, se corta como cualquier
  texto. La pizarra lo hace sola en los textos y las consignas (E).

**Conjuntos por extensión en varios renglones**

- Los renglones que siguen empiezan a la derecha de la llave de apertura, alineados
  con el primer elemento. **En el JSON:** `"rel": ""` y un espacio delante del primer
  elemento.
- Si los elementos tienen un orden elegido (por cantidad de elementos, de menor a
  mayor), se dice en una nota cuál es.

## D3. Relaciones binarias

**Qué se analiza y cómo se llama**

- **Qué se busca, en palabras simples**: antes de calcular, se dice qué pares forman la
  relación con palabras de todos los días, por ejemplo «Todos los elementos del producto
  cartesiano A × B donde la suma del primer elemento (x) más el segundo elemento (y) sea
  menor o igual a 12».
- **Propiedades que se analizan**: reflexiva, simétrica, antisimétrica y transitiva.
  Arreflexiva, asimétrica y atransitiva se analizan solo si no se cumple la propiedad
  correspondiente (si R es reflexiva, no se analiza si es arreflexiva), salvo que la
  consigna la pida.
- **Aviso antes de analizar la arreflexiva, la asimétrica o la atransitiva**: justo antes
  del título del análisis va, en la respuesta (en azul), por qué corresponde analizarla:
  «Como la propiedad reflexiva no se cumple, cabe la posibilidad de que la relación sea
  arreflexiva, por lo tanto corresponde un análisis de dicha propiedad.» (y lo mismo con
  simétrica y asimétrica, o transitiva y atransitiva). Si la consigna pregunta
  directamente por esa propiedad («¿Es asimétrica?»), no va: se analiza porque se pide. **En el JSON:** un bloque de texto
  con `"color": "azul", "unir": true` antes del bloque del título. *(validador)*
- Se dice **arreflexiva**, nunca «irreflexiva» *(validador)*. Los nombres de las
  propiedades: reflexividad, arreflexividad, simetría, asimetría, antisimetría,
  transitividad, atransitividad.
- **Toda relación de orden lleva su tipo** *(validador)*: **amplio** (reflexiva,
  antisimétrica y transitiva) o **estricto** (arreflexiva, asimétrica y transitiva),
  también en los recuadros: «R es una relación de orden amplio», nunca «de orden»
  solo. Si la consigna pregunta por «una relación de orden» sin decir cuál, se analizan
  los dos tipos.
- **Orden parcial o total: se nombra solo el que es.** Parcial es la negación de total:
  si se escribe «parcial, no total» o «no es total (es parcial)», el estudiante puede creer
  que son dos propiedades distintas que hay que estudiar por separado. La conclusión y el
  recuadro dicen solo «R es una relación de orden amplio parcial» (o «… total»). Que una
  es la negación de la otra se dice una sola vez, al definir: «Un orden es total cuando
  todo par de elementos es comparable; si hay dos elementos que no se pueden comparar, el
  orden es parcial.» *(validador)*
- **Clase de equivalencia: las dos notaciones** *(validador)*. Cada vez que se
  escribe la clase de x, va con las dos notaciones de la bibliografía, unidas por «=»:
  «[x] = Kₓ», con K y el elemento como subíndice. En el JSON el subíndice se escribe
  `K_{x}`, porque la mayoría de las letras no tiene carácter Unicode de subíndice, y la
  pizarra lo dibuja más chico y bajado: «[1] = K_{1} = {1, 2}»,
  «[(a, b)] = K_{(a, b)}». Dentro de un conjunto por comprensión, se escribe el
  conjunto con cada notación: «A/R = {[a] / a ∈ A} = {K_{a} / a ∈ A}».

**Análisis de una propiedad**

1. Título «Análisis de la propiedad simétrica».
2. Definiciones con la receta C1: «Definición general:» con R genérica
   («∀x, y ∈ A: (x, y) ∈ R → (y, x) ∈ R») y «Definición aplicada:» con el conjunto y el
   nombre de la relación del ejercicio. El condicional se escribe «→»; «⇒» se usa para
   «reemplazando queda».
   - **La reflexividad se define con una implicación**: ∀x: x ∈ A → (x, x) ∈ R (y la
     arreflexividad, ∀x: x ∈ A → (x, x) ∉ R). Cada caso evalúa también x ∈ A.
3. **La definición aplicada con la condición reemplazada**: debajo, la misma
   proposición, con el cuantificador, reemplazando cada «(x, y) ∈ R» por la condición
   que define a R («(y, x) ∈ R₁» pasa a «y ≤ x»; «∉» pasa a la negación de la
   condición). Por ejemplo, para R₁ = {(a, b) | a ≤ b}:
   «∀x, y, z ∈ ℤ: [x ≤ y ∧ y ≤ z] → x ≤ z». Si la condición tiene ∨ o ∧, se encierra
   entre paréntesis. Si la relación está dada por extensión (una lista de pares), no
   hay condición y este renglón no va.
   - **Colores de las variables desde la definición aplicada**: x violeta, y naranja,
     z verde, en ese renglón y en el del reemplazo (la definición general queda sin
     colores).
   - **Si el reemplazo no entra en un renglón**, se escribe en columnas, como en el
     pizarrón: el cuantificador a la izquierda y cada condición en su propia columna,
     partida en dos o más renglones, con los conectores (∧, →) entre las columnas:

     ```
     ∀x, y, z ∈ ℕ:  y es múl-   ∧  z es múl-   →  z es múl-
                    tiplo de x     tiplo de y      tiplo de x
     ```

4. **Si la propiedad se cumple (sobre un conjunto finito)**: se evalúa caso por caso,
   como en el pizarrón, con el caso evaluado de la receta C2
   («x = 1, y = 2 ⇒ (1, 2) ∈ R → (2, 1) ∈ R»). Se muestran los dos primeros casos, «…» y
   el último caso, y la conclusión «De esta forma se verifica la proposición para cada
   valor de x e y, por lo tanto R es simétrica». Una nota para el estudiante aclara que
   este método solo sirve cuando la relación es sobre un conjunto finito y la propiedad
   se cumple en todos los casos.
5. **Si no se cumple**: primero se dice que no se cumple y que se demuestra con un
   contraejemplo; después el caso evaluado (C2) con valores explícitos de x, y (z) que
   dan F; y al final «Para x = 3 e y = 1 la proposición es falsa, por lo tanto R no es
   simétrica».

**Gráficos**

- **Representación gráfica por defecto: el grafo dirigido.** Si la consigna pide
  representar gráficamente una relación sin decir cómo, se dibuja su dígrafo con todos
  los pares, lazos incluidos (generador `relaciones` con `grafo`). El diagrama de Hasse
  solo si la consigna lo pide explícitamente.
- En los dígrafos, la reflexividad se explica como «cada vértice tiene un lazo consigo
  mismo».

## D4. Estructuras algebraicas

**Nombres de las estructuras de la cátedra** (no se usan «grupoide», «magma» ni
«monoide» en el sentido de semigrupo con neutro):

| Estructura | Qué cumple |
|---|---|
| **monoide** (A, ∗) | ∗ es ley de composición interna (L.C.I.) |
| **semigrupo** | L.C.I. y asociativa |
| **grupo** | L.C.I., asociativa, con neutro y con inverso para todo elemento |
| **grupo abeliano** | grupo y además conmutativa |
| **anillo** (A, +, ∗) | (A, +) grupo abeliano, (A, ∗) semigrupo y ∗ distributiva con respecto a +, por izquierda y por derecha |
| **anillo abeliano** | anillo y además ∗ conmutativa |
| **cuerpo** | (A, +) grupo abeliano, (A − {e₊}, ∗) grupo abeliano y ∗ distributiva con respecto a + por izquierda y por derecha |
| **álgebra de Boole** | (A, +) y (A, ∗) semigrupos conmutativos con unidad, todo elemento con complemento y cada operación distributiva con respecto a la otra |

- Si una estructura cumple propiedades de más que su nombre, se le da el nombre más
  alto que cumple y se dicen aparte las que tiene de más: «(S, ∗) es un semigrupo;
  además es conmutativa y tiene neutro, pero no es grupo».
- Los nombres que pide la consigna y no están en la tabla (anillo unitario, dominio de
  integridad) se usan igual, definidos en una nota para el estudiante.

**Organización**

- **Cada propiedad en su sección**, en este orden y con estos títulos: «Análisis de la
  ley de composición interna», «Análisis de la propiedad asociativa», «Análisis de la
  propiedad conmutativa», «Análisis de la existencia de elemento neutro», «Análisis de
  la existencia de elemento inverso», «Análisis de la propiedad distributiva». Al final
  de cada sección, su conclusión.
- **Las secciones no se marcan con letra más grande**: el título va del tamaño del
  texto, subrayado, y el contenido con sangría y una línea vertical (lo dibuja el
  bloque `seccion`). «Miembro izquierdo», «Miembro derecho», «Elemento neutro por
  derecha»… son secciones anidadas; las partes de un ejercicio («Primera parte: (ℤ, +)
  es un grupo abeliano») también.
- **Definiciones con la receta C1.** La general, con un conjunto A y una operación ∗
  («∀a, b, c ∈ A: (a ∗ b) ∗ c = a ∗ (b ∗ c)»); en una terna, + es la primera operación
  y ∗ la segunda («a ∗ (b + c) = (a ∗ b) + (a ∗ c)»).
- **Resumen de propiedades** al final de cada estudio: cada propiedad con su marca
  dibujada (✓ o ✗) y el nombre de la estructura en un recuadro.
- **Tablas de doble entrada** (tabla de una operación): item `tabla` con
  `"lineas": true`, para que tenga marco y grilla.

**Cada propiedad**

- **L.C.I. que se cumple: se demuestra** (como en la resolución de la cátedra de
  2024). Después de las dos definiciones:
  1. «Es decir:» y la definición aplicada con la operación reemplazada por su
     definición («∀a, b: a ∈ ℤ ∧ b ∈ ℤ → ab + 3 ∈ ℤ»), en el mismo renglón.
  2. «La propiedad se cumple y debe demostrarse.»
  3. Una sección «Demostración» con, en orden:
     - si el conjunto se define por una condición (ℚ − {−1}, los pares, ℝ × ℝ), qué
       equivale a demostrar, en palabras: «Demostrar que ∗ es ley de composición
       interna en ℚ − {−1} equivale a demostrar que x + y + xy es racional y distinto
       de −1»;
     - «Hipótesis:» y «Tesis:», cada una en su renglón;
     - el desarrollo de a ∗ b, con la definición en la nota;
     - **una inferencia simple por renglón, con «→» adelante**, que construye la
       expresión de adentro hacia afuera, desde la hipótesis hasta la expresión
       completa, cada una con la propiedad que la sostiene: «→ a y b son enteros, por
       hipótesis.», «→ ab va a ser entero, dado que el producto de enteros es
       entero.», «→ 3 es entero.», «→ ab + 3 también será entero, porque la suma de
       enteros también es entera.» No se juntan en una sola oración ni se resumen
       («sumas y productos de enteros dan enteros»);
     - la conclusión: «Por lo tanto a ∗ b ∈ ℤ. Queda demostrado que ∗ es ley de
       composición interna en ℤ.» (dentro de un estudio de estructura, con «Se
       cumple.» al final).

  Una L.C.I. que no se cumple se muestra con un contraejemplo.
- **Las propiedades que son una igualdad**, con la receta C4. En la **conmutativa**, si
  se cumple, se reordena el miembro derecho hasta que quede igual al izquierdo.
- **Una propiedad que no se cumple se muestra desarrollando los dos miembros** hasta
  ver que son distintos (no con un contraejemplo numérico): «a + 3b + 3c ≠ a + 3b + 9c».
  Para el neutro o el inverso, se despeja y se muestra que el resultado depende del
  elemento o no está en el conjunto.
- **Neutro e inverso: primero por derecha** («Elemento neutro por derecha»). Por
  izquierda:
  - neutro: si ∗ ya se probó conmutativa, se aclara que por eso no hace falta
    analizarlo por izquierda; si no, se analiza en su propia sección;
  - inverso: si ∗ ya se probó conmutativa o asociativa, se aclara que por esa
    propiedad no hace falta analizarlo por izquierda; si no es ni conmutativa ni
    asociativa, se dice que por eso hay que analizarlo, y se analiza en su propia
    sección.
  - Nunca «del otro lado»: se dice «analizando el elemento inverso por izquierda».
- **Si algún elemento no tiene inverso, no se cumple la existencia de elemento
  inverso**, y así se escribe en el resumen, aunque otros elementos sí lo tengan.

## D5. Álgebra de Boole

- **Notación**: el complemento se escribe con prima (A', (A + B)'), porque la barra
  arriba no se puede escribir en un renglón; se aclara una vez en una nota. El producto
  va con punto y sin espacios (A·B'·C) y la suma con espacios (A·B + C).
- **Tablas de verdad** con el item `tabla` de los pasos (no con el generador `tabla`,
  que escribe ∧, ∨ y ¬): `"lineas": true`, `"alinear": "centro"` y `"columnasFijas"`
  con la cantidad de variables, para que la línea gruesa quede después de ellas.
  Valores 0 y 1, la primera fila con todo en 0 (así el número de cada fila es el del
  minitérmino), una columna por subexpresión y la de la función en azul. Las celdas
  dejan a lo sumo el ancho de un carácter de margen a cada lado (la tabla queda
  angosta). Si aun así no entra a lo ancho: receta C6.
- **Simplificaciones**: un paso por renglón, lo que cambia en violeta y la nota con el
  nombre de la ley, sin la fórmula («Absorción parcial»).
- **Nombres de las leyes: los del manual complementario**, que en este tema reemplazan
  a los de conjuntos (D2): identidad, complemento, idempotencia, conmutatividad,
  asociatividad, distributividad, inversa distributiva, De Morgan, elementos
  dominantes, absorción total, absorción parcial e involución.
  Absorción, siempre con su tipo.
- **El teorema del consenso nunca se aplica directamente** *(validador)*: la profesora no
  lo permite, aunque sea más corto (excepción a B1). En su lugar se quita el término paso a
  paso: identidad, complemento (con la variable que falta), distributividad,
  conmutatividad y absorción total dos veces. Vale también en lógica proposicional. El
  teorema solo se puede nombrar en una nota para el estudiante, que aclare que no se
  puede aplicar directamente. Si no hace falta quitar el término (por ejemplo, porque
  después se pasa a la forma estándar), no se quita.
- **Forma estándar**: a cada producto que le falta una variable X se lo multiplica por
  1 (identidad) y el 1 se cambia por X + X' (complemento); en un producto de sumas, se
  suma 0 y se cambia por X·X'. Al final, la forma con Σm(…) o ΠM(…).
- **Verificar una ecuación**: con la receta C4. Si los miembros simplificados no son
  iguales, se escriben los dos en forma estándar para mostrar que son distintos (no con
  un contraejemplo).
- **Circuitos con compuertas**: con el generador `boole` (solo `circuito`). El generador
  escribe la ecuación arriba del circuito; si el circuito es parte de la consigna, ese
  texto hay que borrarlo a mano en la pizarra (y avisarlo, A2).

## D6. Sistemas numéricos ℕ y ℤ

**Inducción de divisibilidad y de desigualdades: siempre en dos pasos** (la forma
alternativa del principio de inducción):

1. «Paso 1: Probar para n = 1» (o para el primer n de la consigna).
2. «Paso 2: Probar que P(k) → P(k + 1)». Adentro van la hipótesis de inducción,
   «Hipótesis de inducción, P(k):» con la proposición en un recuadro naranja
   (#e8590c), la tesis, «Tesis, P(k + 1):», cada una con su cuantificador y una letra
   distinta para el entero («∃p ∈ ℤ: 7 · 16ᵏ⁻¹ + 3 = 5p» y
   «∃q ∈ ℤ: 7 · 16⁽ᵏ⁺¹⁾⁻¹ + 3 = 5q», nunca q′, B2), y el desarrollo, que **parte de la
   hipótesis** (B7): la igualdad de P(k) se transforma con operaciones en los dos
   miembros (multiplicar por 16, distributiva, producto de potencias, restar 45,
   sacar factor común) hasta que el miembro izquierdo es el de P(k + 1) y el derecho,
   5 por un entero. Nunca un «Paso 3».
3. La conclusión: por qué el factor es entero («p es entero, por hipótesis, así que
   16p − 9 también es entero»), el recuadro con la igualdad a la que se llegó
   («7 · 16⁽ᵏ⁺¹⁾⁻¹ + 3 = 5 · (16p − 9), con 16p − 9 ∈ ℤ»), lo que se logró («Partiendo
   de la hipótesis, se llegó a que … es igual a 5 por un entero»), «P(k) → P(k + 1).
   Como vale P(1), por inducción:» y el recuadro final. **No se relacionan las
   variables de la hipótesis y de la tesis** (nada de «con q = 16p − 9»): p y q son
   independientes, y alcanza con llegar a 5 por un entero para que se cumpla la tesis.
   Escribir la relación confunde al estudiante.

*(validador: un «Paso 3» en una inducción de divisibilidad o de desigualdad)*

Las sumas (Σ) siguen el esquema de abajo.

**La sumatoria y la productoria se dibujan**: la Σ (o la Π) grande, del alto de una
fracción, con «i = 1» abajo y «n» arriba, en la consigna y en la resolución; nunca
«Σᵢ₌₁ⁿ» ni «Πᵢ₌₁ⁿ» con subíndices en un texto, que queda del tamaño de una letra.
**En el JSON:** el item `{ "sumatoria": true, "desde": "i = 1", "hasta": "n" }` (o
`{ "productoria": true, … }`) y después la expresión que se suma o se multiplica.
*(validador)*

**Inducción, paso 3**, como en el pizarrón:

1. Título «Paso 3: Probar para n = k + 1» y, en la nota, «Reemplazar n = k + 1».
2. La igualdad completa para n = k + 1, con el objetivo como miembro derecho. Lo que se
   reemplazó por k + 1 va en violeta. Encima, una llave verde sobre los primeros k
   términos, «k términos», y otra sobre el último, «término k + 1». Debajo de los k
   términos, en naranja (#e8590c), la llave con la flecha «Aplicar hipótesis de
   inducción»: aplicar la hipótesis es un paso propio, señalado con la flecha, no una
   nota. **En el JSON:** un renglón con `"libre": true` (así no corre las notas de los
   demás), llaves con `arriba` y la flecha con `marcar`.
3. El renglón al que llega la flecha: lo que vale la suma según la hipótesis, en
   naranja, más el término k + 1 tal como se escribió, «=» y el mismo miembro derecho.
4. Desde ahí, cada renglón es la igualdad completa: se trabaja solo el miembro
   izquierdo (un paso por renglón, con su nota) y el derecho se copia igual, con los
   «=» alineados, hasta que los dos miembros son iguales y se marca ✓. Si hace falta,
   el último paso escribe lo que quedó en la forma del miembro derecho («Escribir
   k + 2 = (k + 1) + 1»). **El miembro derecho no se toca nunca**: ni para
   desarrollar el cuadrado ni para resolver «(k + 1) + 1»; es el miembro izquierdo el
   que se lleva a la forma del derecho *(validador)*.
5. Si aparece un polinomio de segundo grado para factorizar (2k² + 3k + 1,
   k² + 4k + 4…): receta C5, dentro del desarrollo.

**En el JSON:** los items que marcan `arriba` y `marcar` tienen que ser textos: si los
términos empiezan o terminan con una fracción, se pone delante o detrás un texto con
un espacio fino (" "). Si los renglones no entran a lo ancho, el desarrollo va en
`"tam": "S"` y el título en un bloque aparte, con `"unir": true`.

**Identidad de Bézout**: el cálculo va en su propia sección, «Identidad de Bézout»,
separada de la del máximo común divisor, así queda claro dónde empieza.

## D7. Números reales y sucesiones

- **Ecuaciones exponenciales**: para despejar una incógnita del exponente (2ⁿ = 16) se
  aplica en los dos miembros la función inversa, el logaritmo en la base de la
  potencia (log₂), y se usa log₂(2ⁿ) = n. No se igualan exponentes por tener la misma
  base: el estudiante aprende a despejar con funciones.
- **Inecuaciones con valor absoluto**: con la propiedad, que es más corta que separar en
  casos según el signo de lo de adentro: |u| ≥ k pasa a u ≥ k ∨ u ≤ −k, y |u| ≤ k pasa a
  −k ≤ u ∧ u ≤ k (valen aunque k tenga la variable). La nota es «Propiedad del valor
  absoluto». Las dos inecuaciones se resuelven lado a lado.
- **Progresiones: primero la fórmula general con dos términos cualesquiera, aₖ y aₙ**,
  y recién después se reemplazan k y n por los términos del ejercicio. Nunca se empieza
  por la fórmula ya escrita con a₁:
  - geométrica: aₙ = aₖ · rⁿ⁻ᵏ;
  - aritmética: aₙ = aₖ + (n − k) · d.
- Para calcular un término (a₆ conociendo a₁), tres renglones antes de las cuentas:
  la fórmula general «aₙ = aₖ · rⁿ⁻ᵏ»; «a₆ = a₁ · r⁶⁻¹», con la nota «Reemplazar n = 6
  y k = 1» (en violeta los índices que se reemplazan); y «a₆ = 600 · 3⁶⁻¹», con la nota
  «Reemplazar a₁ = 600 y r = 3». Lo mismo para el término general: «aₙ = a₁ · rⁿ⁻¹»
  sale de reemplazar k = 1 en la fórmula general.
- Si los dos términos conocidos no son el primero (a₂ = 6 y a₅ = 48), la misma fórmula
  general se usa con k = 2 y n = 5 para despejar la razón (o la diferencia).
- **Tres términos seguidos con suma o producto dados**: se escriben con su notación,
  a₁, a₂ y a₃ (nunca «a − d, a, a + d» con una letra suelta). Primero se sacan a₁ y a₃
  con la fórmula general y k = 2 (a₁ = a₂ − d, a₃ = a₂ + d). Después se escribe la
  condición tal cual, «a₁ + a₂ + a₃ = 45», y en el renglón siguiente se reemplaza,
  «(a₂ − d) + a₂ + (a₂ + d) = 45», con `reemplazos` desde a₁ y a₃ hasta lo que los
  reemplaza. Lo mismo al reemplazar a₂ = 15: una línea desde cada a₂ hasta su 15.

## D8. Funciones

- **Inyectividad y sobreyectividad, siempre con las definiciones** (receta C1), se
  cumplan o no: primero «Definición general:» (∀a, b: a, b ∈ Dom f ∧ f(a) = f(b) →
  a = b; ∀y: y ∈ Codom f → ∃x ∈ Dom f: f(x) = y), después «Definición aplicada:» con el
  dominio y el codominio del ejercicio, y «Es decir:» con f reemplazada por su fórmula.
  Recién después va la demostración (o el contraejemplo, si no se cumple). Nunca una
  «Definición:» sola con el conjunto ya puesto.
- **Sobreyectividad con el rango**: se dice que f es sobreyectiva si su rango es igual
  al codominio, y que el rango se halla con el método del dominio de la relación
  inversa (ver abajo), aclarando que hallar ese dominio es lo mismo que hallar el
  rango: cada y para el que existe x en el dominio de f es una imagen. Al despejar se
  analizan los y que no sirven (un denominador que se anula, un x fuera del dominio),
  el rango va en un recuadro («Rango f = ℝ − {2}») y la conclusión lo compara con el
  codominio.
- **Una propiedad que no se cumple se escribe y se refuta con un contraejemplo y su
  tabla de verdad** (C2), como la paridad: «Definición general de función inyectiva:»
  (∀a, b: a, b ∈ Dom f ∧ f(a) = f(b) → a = b), «Definición aplicada en el contexto de
  este ejercicio:», las cuentas del contraejemplo, el caso evaluado con `valores`
  («a = 1, b = −1 ⇒ 1, −1 ∈ ℝ ∧ 1 = 1 → 1 = −1», V ∧ V → F) y la conclusión. Para la
  sobreyectividad, ∀y: y ∈ Codom f → ∃x ∈ Dom f: f(x) = y; se muestra antes por qué el
  ∃ es falso para ese y (se despeja x y no queda en el dominio), y en el caso evaluado
  el ∃ queda como está. Vale para par, impar, inyectiva, sobreyectiva y biyectiva.
- **¿Es función? Se nombra la condición que falla**: una relación de A en B es función
  si cumple la existencia (todo elemento de A tiene imagen) y la unicidad (esa imagen
  es única). Cuando no es función se dice explícitamente cuál no se cumple: «No se
  cumple la condición de existencia (la de unicidad sí…)», «No se cumple la condición
  de unicidad…» o «No se cumple ninguna de las dos condiciones…», con el elemento que
  lo muestra (el que no tiene imagen o el que tiene dos). Cuando sí es función, «se
  cumplen la existencia y la unicidad».
- **Gráficos chicos**: el generador `funcion` va con `"tamano": "mini"` (unos 360 de
  ancho con los números), no a todo el ancho de la hoja. `"chico"` solo si la curva
  necesita más detalle. *(validador)*
- **Lo que acompaña al gráfico va a su lado**: los resultados cortos (Dom, Im,
  intervalos de crecimiento) van a la derecha del gráfico. **En el JSON:**
  `"alLado": "centro"` en el bloque del recuadro (o `true` para alinearlo arriba).
- **Sin referencia** cuando la función por tramos ya está escrita arriba
  (`"referencia": false`): la referencia muestra el código (`sqrt(x)`, `-1`).
- **Paridad**: se escribe la ecuación de la definición, f(−x) = f(x) (o f(−x) = −f(x)),
  se reemplaza en los dos miembros y se opera en los dos hasta ver que son iguales (✓),
  como en la receta C4. No se parte de f(−x) para llegar a f(x).
- **Si no es par (o impar)**, con las recetas C1 y C2: «Definición general:» con
  ∀x: x ∈ Dom f → f(−x) = f(x), «Definición aplicada:» con el dominio y el nombre de la
  función, «La propiedad no se cumple. Lo demostramos con un contraejemplo…», el caso
  evaluado («x = 1 ⇒ 1 ∈ ℝ → f(−1) = f(1)»; debajo el mismo renglón con las imágenes,
  «x = 1 ⇒ 1 ∈ ℝ → −2 = 0»; debajo V y F y el resultado F debajo del →) y al final «Para x = 1 la proposición es falsa, por lo tanto f no es
  par».
- **Rango (o imagen) con el dominio de la relación inversa**: se despeja x en función
  de y, un paso por renglón, y se ve para qué valores de y existe x dentro del dominio
  de la función (radicandos ≥ 0, denominadores ≠ 0, la condición de x de cada sección,
  un valor absoluto o una raíz nunca negativos). Ese dominio de la relación inversa es
  el rango. No se deduce mirando el gráfico, salvo en el caso de abajo.
- **Excepción: si la consigna trae el gráfico de la función, el rango se lee del
  gráfico**, porque la consigna invita a usarlo (pasó en el final regular del
  30/07/2025). Primero va una nota para el estudiante que dice que, en rigor, el rango
  se demuestra con el dominio de la relación inversa, y que acá se lee del gráfico
  porque la consigna lo da. Después, sección por sección (con el color del tramo en el
  gráfico): la altura de cada extremo se calcula con la fórmula, un paso por renglón,
  para leerla con exactitud (√2, no «un poco menos de 1,5»); el punto lleno o vacío
  dice si esa altura está incluida, y el intervalo que recorre la sección se escribe
  en una oración. Al final, la unión de los intervalos y el rango en un recuadro.
  Si la consigna no trae el gráfico (aunque la resolución lo dibuje), vale la regla de
  arriba.

## D9. Números complejos

- **Operación con gráfico: el gráfico a la izquierda y la resolución a la derecha.** Si
  la consigna pide representar en el plano (de Argand), el bloque del generador
  `complejos` va primero (así nunca queda separado de su ítem) y el desarrollo, en un
  solo bloque de pasos, con `"alLado": true`.
- Si al lado del gráfico va un desarrollo largo, al lado va solo la primera parte (por
  ejemplo, el paréntesis) y el resto sigue debajo, en un bloque que se puede partir
  entre hojas: así el bloque del gráfico entra en lo que queda de la hoja.
- **Módulo y argumento lado a lado**: la frase del cuadrante va antes y debajo, el
  cálculo del módulo (ρ o |z|) a la izquierda y el del argumento (α, φ) a la derecha.
- **Productos, cocientes y potencias**: si un factor ya está en forma trigonométrica y la
  del otro se pide en el mismo ejercicio, se opera en forma trigonométrica (B1).
- **Raíces n-ésimas** con el generador `raicesC`, con `"partir": true` (el cálculo se
  reparte entre hojas) y `"columnas": 2` (las raíces en dos columnas, si entran).
- **Cociente**: se multiplican el numerador y el denominador por el conjugado del
  denominador. Después, en un solo renglón, la distributiva en el numerador y la
  diferencia de cuadrados en el denominador, con una nota de dos partes:
  «Numerador: distributiva» y «Denominador: diferencia de cuadrados»
  (si el denominador es imaginario puro,
  «Denominador: multiplicar»). Desde ahí, el denominador sigue en renglones
  sucesivos, uno por paso:
  1. distribuir la potencia, (di)² = d² · i², con la nota «Distribuir la potencia» (si
     d = ±1 queda i², y no hace falta);
  2. reemplazar i² = (−1), con el paréntesis;
  3. resolver las potencias, el producto y la suma (c² + d²).
  Nunca la fórmula c² + d² directamente. Después, agrupar y separar la parte real y la
  imaginaria (B2: «numerador» y «denominador», no «arriba» y «abajo»).
  *(validador: la nota «(c + di)(c − di) = c² + d²»)*

---

# E. Lo que hace la pizarra sola

No hace falta hacerlo a mano, pero conviene saberlo para no pelear con el resultado:

- Una consigna no se corta entre dos hojas: la pasa entera a la hoja siguiente.
- Antes de dibujar carga todas las fuentes con una muestra de símbolos (ℝ, →, ∈, ⇒…):
  la fuente «Código» los toma de una segunda cara (DejaVu Sans) que el navegador
  baja recién cuando los ve, y si se mide antes, todo lo que va después en el renglón
  (un exponente, una fracción) queda corrido. Si alguna fuente no terminó de cargar,
  el resultado lo avisa («No terminaron de cargar las fuentes…»): hay que volver a
  dibujar. Un dibujo hecho antes de esta corrección queda mal hasta que se redibuja.
- Al partir un dibujo de la regla de los signos (generadores `inecuaciones2` y
  `racionales`) entre un caso y el siguiente, repite arriba de la hoja nueva la
  cabecera (la inecuación con su llave y la regla, por ejemplo «+/+ ∨ −/−»), con el
  tallo de la llave bajando hasta el caso.
- En la inducción, el título, la igualdad, sus llaves y la flecha no se separan del
  renglón al que llega la flecha.
- Los paréntesis (o corchetes) que encierran una fracción, una raíz u otro item más
  alto que el renglón se dibujan del alto del contenido, y el exponente pegado al
  cierre («(7/3)²») queda arriba, a la altura de su borde. Lo mismo las barras del
  valor absoluto: «|−1/2 − 3|» con la fracción adentro lleva barras del alto de la
  fracción (en el JSON se escriben con «|» común).
- El exponente pegado al cierre de un paréntesis alto cuenta en el alto del renglón:
  la raya de una raíz que lo encierra («√((a/b)² + (c/d)²)») pasa por encima del
  «²», sin pisarlo. Un PDF generado antes de ese ajuste (12 de diciembre de 2026)
  tiene la raya sobre los exponentes: se regenera.
- La raya de una fracción va en el color de la fracción (su `"color"`), no en el del
  renglón. Que la fracción lleve el color de sus partes no lo hace sola: va en el JSON
  (B5).
- En complejos, si el desarrollo al lado del gráfico no entra con las notas a la
  derecha, las pone arriba de cada renglón (la acción en un renglón y la expresión
  resultante en el de abajo).
- Las flechas de la distributiva van solo al producto que se distribuye en el paso,
  también dentro de un corchete: en «(k + 1)[k(2k + 7) + 6(k + 3)]» → «(k + 1)[2k² + 7k
  + 6(k + 3)]» salen solo de k hacia 2k y 7; el (k + 1) de afuera no lleva flechas
  porque sigue multiplicando al corchete (aunque el corchete pase a paréntesis). Un PDF
  generado antes de ese ajuste (11 de diciembre de 2026) tiene flechas de más: se
  regenera. Al revés, un producto que es un término de la suma que se distribuye no
  lleva flechas propias: en «(a + bi) · [(a + b) + (a − b)i]» las flechas salen de a y
  de bi hacia (a + b) y (a − b)i, y no de la i hacia a y b, porque (a − b)i se
  multiplica entero. Un PDF generado antes de ese ajuste (12 de diciembre de 2026)
  puede tener esas flechas de más: se regenera.
- **Distributiva en dos pasos con un factor que es una suma**: si en el renglón
  siguiente el factor sigue escrito entero multiplicando a cada término
  («(a + bi) · [(a + b) + (a − b)i]» → «(a + bi) · (a + b) + (a + bi) · [(a − b)i]»),
  sale una sola flecha desde todo el factor hacia cada término, y no una desde a y
  otra desde bi. En el paso siguiente, el término que no es una suma va entre
  corchetes («[(a − b)i]») y (a + bi) se reparte entero sobre a y b: «(a + bi) · a +
  (a + bi) · b + (a + bi) · ai − (a + bi) · bi», con las flechas desde todo (a + bi)
  hacia la a y la b de adentro del corchete. Recién después se reparte cada término:
  «a · a + bi · a + …», con las flechas desde a, b, ai y bi hacia los términos de
  (a + bi). Si el renglón siguiente no deja (a + bi) entero, un corchete con un solo
  término después de « · » es un factor entero y las flechas salen de él.
- Lo que va al lado (`alLado`) y no entra a lo ancho queda debajo, con un aviso.
- **Las notas de un desarrollo van a la derecha** y solo sube arriba de su renglón la
  que no entra antes del borde de la hoja: primero la del renglón más ancho, hasta
  que las demás entran en su columna. Si el desarrollo se parte entre hojas, cada
  hoja calcula su propia columna con sus renglones (en la hoja con renglones más
  angostos, las notas quedan más a la izquierda). No hace falta `"notas": "arriba"` para un
  desarrollo con algunos renglones largos (un PDF generado antes del 12 de diciembre
  de 2026 tiene esas notas afuera de la hoja: se regenera).
- El recuadro (`caja`) se mide con lo que se dibuja: abarca entera una raíz (√) o un
  exponente al final del renglón, sin pisarlos, y deja margen en los cuatro lados:
  ni el gancho de una raíz ni un paréntesis alto tocan el borde.
- Con las notas arriba (`"notas": "arriba"`), el espacio de la nota va pegado a la
  expresión que anuncia: las llaves de factor común y las flechas de la distributiva
  se dibujan entre la nota y su renglón, no entre el renglón anterior y la nota.
- Los índices apilados («V₃⁵», «x₁²») van separados de la letra, un poco más en la
  fuente de código de la consigna, donde la V llena su celda: el 5 y el 3 no tocan
  la V. Un PDF generado antes de ese ajuste (14 de diciembre de 2026) tiene los
  índices pegados (en la consigna, el superíndice encima de la V): se regenera.
- Un carácter seguido de U+0305 se dibuja con una raya encima, continua en todo el
  tramo (B1), pegada a las mayúsculas de su renglón; un renglón de texto con barra se
  separa un poco del de arriba, para que la barra no parezca subrayarlo.
- Al partir un texto en renglones, un conjunto por comprensión (con su «B =») no se
  corta: pasa entero al renglón siguiente si ahí entra (D2).
- Debajo del renglón de un caso evaluado (`valores`) dibuja los V/F de cada parte y de
  cada conector, centrados (C2).
