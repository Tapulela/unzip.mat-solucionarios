# Reglas de las resoluciones

Criterios que fueron pidiendo los docentes al revisar los solucionarios. Valen para
todas las resoluciones nuevas, además de lo que dice [FORMATO.md](FORMATO.md) sobre el
formato del archivo. Si una regla nueva contradice una de acá, se actualiza este
documento.

## Antes de resolver: buscar lo ya resuelto y reciclarlo

Vale **siempre**, aunque no se pida: antes de escribir una sola resolución nueva se
revisa qué está resuelto en el repositorio.

1. **¿El trabajo práctico ya está resuelto?** Se compara el enunciado completo con
   todas las soluciones del banco de la materia (`tps/*/solucion.json`), no solo con
   las del mismo tema: el mismo TP puede estar con otro nombre de carpeta o con otro
   número. Si es idéntico (los mismos ejercicios, ítems y datos), no se resuelve de
   nuevo: solo se agrega al `cuadernillo.json` de la cursada.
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
5. **Al entregar se dice qué se recicló**: qué ejercicios se copiaron y de qué
   solución, cuáles se adaptaron y cuáles son nuevos. Si al comparar aparece un error
   en una solución del banco (una transcripción distinta del PDF), se avisa; no se
   corrige sin preguntar.

Las versiones siguen siendo archivos separados (ver «Banco de trabajos prácticos» en
[FORMATO.md](FORMATO.md)): reciclar es copiar el contenido, no compartir el archivo.

## Consigna y respuesta

- **Siempre se escribe la consigna**: el enunciado de cada ejercicio y el de cada ítem,
  y debajo, la respuesta. Nunca la respuesta sola.
- El texto de la consigna se copia del trabajo práctico tal cual (es material del
  docente que pide el solucionario), salvo que sea muy largo.
- **La consigna se escribe expandida, como en el trabajo práctico**: las fracciones
  dibujadas (con su raya, en varios renglones), nunca en una línea con barras y
  paréntesis. «4/(x − 3) < 1/2 − 3/(3 − x)» se escribe con tres fracciones dibujadas;
  lo mismo un «2/5 de litro» dentro de un problema. En el JSON, `enunciado` es una
  lista de renglones: un texto, o una lista de items con `frac` (ver «Ejercicios» en
  [FORMATO.md](FORMATO.md)). Las raíces escritas con √ ya se dibujan solas. La barra
  que no es una fracción queda como está: «tal que» ({x / …}, ∃x ∈ ℝ / …), «y/o» y el
  conjunto cociente ((ℝ × ℝ)/R).
- **Las respuestas van en azul** (`"color": "azul"`): los textos de respuesta, las
  proposiciones simples de una traducción y el resultado en recuadro.
- Las explicaciones de apoyo (qué es una tautología, por qué se eligió un método,
  otra forma posible de escribir el resultado) van en **gris y chicas**
  (`"color": "gris", "tam": "S"`).
- **Toda explicación de apoyo empieza con «Nota para el estudiante:»**, para que impresa
  en blanco y negro se distinga de la consigna y de la respuesta.
- Lo que es parte de la respuesta **no** es una nota: los pasos de una demostración
  (la hipótesis, «sea x ∈ …», la conclusión), las justificaciones que pide la consigna
  y los títulos de sus partes van en la respuesta, no en gris.
- **Cada ítem con su respuesta.** Si una consigna enumera varios ítems en un renglón
  («1) …, 2) …, 3) …»), no se copian todos juntos: cada ítem va en su propio renglón con
  su respuesta al lado o debajo. Si el trabajo práctico los nombra con letras, cada
  uno es un ítem del JSON. Los datos de la consigna (los conjuntos A, B, C…) van uno
  por renglón, con un renglón libre entre ellos si son largos.
- **Ejercicios en partes.** Si hay que probar o resolver dos cosas (por ejemplo
  «C ⊂ A y A ≠ C»), cada una lleva un título («Primera parte: C ⊆ A») y termina con su
  conclusión, de modo que se vea dónde empieza y dónde termina cada análisis.

## Lenguaje

- **Palabras antes que símbolos en el texto.** En las oraciones se escriben los
  conectores con palabras («y», «porque», «dado que»), no con comas, dos puntos o
  flechas. Los dos puntos después de una expresión («A ≠ C: 3 ∈ A…») se confunden con
  «tal que» o «para todo»: se escribe «A ≠ C dado que 3 ∈ A…». El lenguaje formal de la
  materia (∈, ⊆, ∪, ⇒, ¬…) sí se usa, porque es parte de lo que se aprende.
- Tampoco «:» para dividir: se escribe «6 = 2 · 3» o «6 dividido 2».
- **Abreviaturas parejas.** Si se abrevian nombres, todas las abreviaturas tienen la
  misma cantidad de letras (Pr, In, Po; no P, I, Po).

## Interpretación literal (traducciones y lógica proposicional)

- **Se traduce lo que está escrito, no lo que «tiene más sentido».** La cátedra valora
  la interpretación literal del enunciado por encima de la que surge de comprender el
  texto o de lo que sería lógicamente razonable. Por ejemplo: «pierde» es su propia
  proposición simple, no ¬«gana» (puede haber empate).
- **Disyunciones:** un «o» solo es ∨. «O… o…» y «o bien… o bien…» son disyunción
  excluyente (⊻), también en los argumentos (por ejemplo, «O vamos al cine o al
  restaurante» es p ⊻ q).
- **Qué es proposición:** un enunciado con variables, como «x + 5 = 10», no es
  proposición por ser una proposición abierta (su valor de verdad depende de x). Una
  negación («No es cierto que…») es una proposición compuesta.
- No se agregan aclaraciones del tipo «también vale…» o «si se entiende que…» con otra
  interpretación posible: se da una sola respuesta, la literal.
- Las traducciones al lenguaje natural son una sola oración, sin variantes entre
  paréntesis.

## Estilo de la consigna y numeración

Se usa este `estilo` en todas las resoluciones:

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

- **Márgenes de las hojas**: lomo 15 mm, exterior 10 mm, superior 10 mm e inferior
  10 mm, con doble faz (el lomo cambia de lado en las hojas pares).

- Los renglones de la consigna que siguen al primero llevan una sangría chica (24), no
  la del ancho de «Ejercicio 4:».
- **Los datos de la consigna van en renglones separados**: si la consigna define dos o
  más conjuntos o condiciones («A = … y B = …»), cada uno va en su renglón (`\n` en el
  enunciado), en vez de seguir en prosa.

- La consigna va en fuente de código (Cascadia), un poco más grande que el texto de la
  resolución (22 contra 20), pero no tamaño de título.
- Los ejercicios se rotulan «Ejercicio 1:», «Ejercicio 2:»…
- Los ítems son subítems del ejercicio: «4.a», «4.b»… si el trabajo práctico los
  nombra con letras, y «4.1», «4.2»… si los numera o si no les pone nombre (se numeran
  de izquierda a derecha y de arriba hacia abajo). En `items[].numero` va la letra o el
  número tal como figura en el trabajo práctico.

## Marcadores del PDF

- **Toda resolución lleva marcadores** (`marcador`), para navegar el PDF desde el panel
  del lector:
  - cada ejercicio, nivel 1, con un título corto: «Ejercicio 5: Estructuras (ℝ, ∗) y
    (ℚ − {−1}, ∗)», no la consigna entera;
  - cada ítem, nivel 2: «1.a: a ∗ b = ab + 2 en ℤ» (el rótulo y lo que lo distingue);
  - en un ejercicio sin ítems, sus secciones principales (las partes, los «Análisis de…»),
    nivel 2, con el título de la sección;
  - dentro de un ítem, las secciones principales que se buscan por separado, nivel 3.
- No se marcan las secciones de detalle («Miembro izquierdo», «Demostración», «Elemento
  neutro por derecha»): llenan el panel sin ayudar a encontrar nada.

## Cabecera y pie de página

- Toda resolución lleva cabecera y pie (`cabecera` y `pie` en la raíz del JSON).
- Cabecera: la materia y el trabajo práctico, por ejemplo
  `"Matemática 1\nT.P. 1 - Lógica proposicional - Año 2026 - Cuatrimestre 2"`. Si no hay
  nada que poner, va vacía (`""`), pero va.
- Pie: la numeración de la hoja sobre el total, `"Hoja {n} de {total}"`.

## Saltos de hoja

- Una consigna no se corta entre dos hojas (la pizarra la pasa entera a la hoja
  siguiente).
- **Los desarrollos algebraicos se parten entre hojas**: si un ejercicio no entra, se
  escribe lo que entra, la hoja termina con «(Continúa en la siguiente hoja)» y los
  pasos siguen en la otra. No es todo o nada: los bloques de pasos no llevan
  `"entero": true` (salvo los casos que piden ir juntos, como cada caso evaluado de
  una relación), así no quedan hojas casi vacías con solo una consigna.
- **No dejar espacios en blanco**: solo pasa entero a la hoja siguiente lo que no se
  puede partir (una consigna, un gráfico). Un cálculo largo de un generador lleva
  `"partir": true`.
- No se dejan medias hojas en blanco por un dibujo de la regla de los signos
  (generadores `inecuaciones2` y `racionales`): se parte entre un caso y el
  siguiente, y arriba de la hoja nueva se repite la cabecera (la inecuación con
  su llave y la regla, por ejemplo «+/+ ∨ −/−»), con el tallo de la llave bajando
  hasta el caso. La pizarra lo hace sola al importar.
- Una nota gris que explica lo que viene abajo (una tabla, un desarrollo) lleva
  `"unir": true`, para que no quede sola al pie de una hoja.
- Si un ejercicio o un ítem sigue en la hoja siguiente, se avisa en gris al pie de la hoja
  (`estilo.continuacion`): «(Continúa en la siguiente hoja)» o «(Continúa la consigna en
  la siguiente hoja)». Si la hoja siguiente empieza un ejercicio o un ítem nuevo, no se
  avisa: no hay nada que continúe.

## Tablas de verdad

- Se arman con el generador `tabla` de la pizarra, no con el item `tabla` de los
  pasos: llevan marco, una línea gruesa después de las columnas de las variables y la
  columna de la fórmula pedida en azul.
- Van paso a paso: una columna por subfórmula, en el orden en que se resuelven. Las
  columnas se dan explícitas en `filas`, con `intermedias: false`; las intermedias en
  tinta (`#1e1e1e`) y la de la fórmula en azul (`#1971c2`). Sin título
  («Tabla de verdad»).
- Primera fila con todo verdadero; valores V y F.
- Debajo de la tabla, en azul: «fórmula: Tautología» (o Contingencia, o Contradicción),
  aunque la consigna no pida clasificar.
- **Si la tabla no entra a lo ancho, sigue debajo** (o en la hoja siguiente) en otra
  tabla, que repite las columnas de las variables. Al pie de la tabla que se corta va,
  en gris, «(La tabla continúa)», en el mismo bloque de pasos que la tabla. Antes de la
  segunda tabla va `{ "texto": "Continuación de la tabla:", "color": "gris", "tam": "S",
  "unir": true, "continua": "" }` (sin aviso de hoja: ya avisa el pie de la tabla).

## Nombres de las leyes del álgebra proposicional

- Sacar factor común (p ∧ q) ∨ (p ∧ r) ≡ p ∧ (q ∨ r): **inversa distributiva** (no
  «distributiva»). «Distributiva» es solo el sentido en que se reparte.
- p ∨ ¬p ≡ V: **ley de complemento** (también llamada ley de tercero excluido).
- p ∧ ¬p ≡ F: **ley de complemento** (también llamada ley de contradicción).
- En la nota de cada paso, el nombre de la ley y la ley escrita, por ejemplo
  «Ley de complemento: q ∨ ¬q ≡ V».

## Nombres de las leyes del álgebra de conjuntos

- La absorción se nombra siempre con su tipo: **absorción total**
  (A ∪ (A ∩ B) = A, A ∩ (A ∪ B) = A) o **absorción parcial**
  (A ∪ (Aᶜ ∩ B) = A ∪ B, A ∩ (Aᶜ ∪ B) = A ∩ B). Vale igual en lógica proposicional
  ((p ∨ q) ∧ p ≡ p es absorción total) y en álgebra de Boole: nunca «absorción» sola.
- **En las simplificaciones de conjuntos la nota lleva solo el nombre de la ley**, sin
  escribirla: «Ley de De Morgan» (nunca «De Morgan» solo), «Ley de involución», «Ley de
  complemento», «Ley de identidad», «Ley de idempotencia», «Ley de dominación» (no
  «elementos dominantes»), «Propiedad conmutativa», «Propiedad distributiva»,
  «Inversa distributiva», «Definición de diferencia».
- **La propiedad asociativa dice qué hace con los paréntesis**: «Propiedad asociativa:
  quitar paréntesis», «… agregar paréntesis» o «… agregar y quitar paréntesis». Para
  reagrupar se quitan los paréntesis, se reordena (conmutativa) y se agregan donde hacen
  falta, un paso por renglón.
- **Una sola expresión**: una simplificación se hace sobre la expresión completa, sin
  separarla en términos que se simplifican aparte. Si la expresión es larga y la nota no
  entra a la derecha, el bloque va con `"notas": "arriba"` (la ley arriba y la expresión
  abajo).
- **Antes de aplicar la ley de De Morgan, la inecuación doble se reescribe como
  conjunción**: en ¬(n es primo ∧ 1 < n < 10) primero va un renglón
  «{n ∈ ℕ : ¬(n es primo ∧ 1 < n ∧ n < 10)}» con la nota «Inecuación doble como
  conjunción», y recién en el renglón siguiente la «Ley de De Morgan»
  (n no es primo ∨ n ≤ 1 ∨ n ≥ 10). Así cada desigualdad que se niega está escrita sola.
- **Si lo que se pregunta es directamente una ley, alcanza con nombrarla**: «A ∪ A′ = U»
  es verdadera porque es la ley de complemento, y «A ∩ A′ = U» es falsa porque la ley de
  complemento establece que A ∩ A′ = ∅. No hace falta demostración ni contraejemplo.

## Sucesiones (progresiones aritméticas y geométricas)

- **Primero la fórmula general con dos términos cualesquiera, aₖ y aₙ**, y recién
  después se reemplazan k y n por los términos del ejercicio. Nunca se empieza por la
  fórmula ya escrita con a₁:
  - geométrica: aₙ = aₖ · rⁿ⁻ᵏ;
  - aritmética: aₙ = aₖ + (n − k) · d.
- Para calcular un término (a₆ conociendo a₁), tres renglones antes de las cuentas:
  la fórmula general «aₙ = aₖ · rⁿ⁻ᵏ»; «a₆ = a₁ · r⁶⁻¹», con la nota «Reemplazar n = 6
  y k = 1» (en violeta los índices que se reemplazan); y «a₆ = 600 · 3⁶⁻¹», con la nota
  «Reemplazar a₁ = 600 y r = 3». Lo mismo para el término general: «aₙ = a₁ · rⁿ⁻¹»
  sale de reemplazar k = 1 en la fórmula general.
- Si los dos términos conocidos no son el primero (a₂ = 6 y a₅ = 48), la misma fórmula
  general se usa con k = 2 y n = 5 para despejar la razón (o la diferencia).

## Ecuaciones exponenciales

- Para despejar una incógnita del exponente (2ⁿ = 16) se aplica en los dos miembros la
  función inversa, el logaritmo en la base de la potencia (log₂), y se usa
  log₂(2ⁿ) = n. No se igualan exponentes por tener la misma base: el estudiante aprende a
  despejar con funciones.

## Demostraciones

- **Probar algo verdadero se hace con una demostración. Probar que algo es falso se
  hace con un contraejemplo**, y solo si no hay uno posible, con una demostración
  formal. Excepción: en las propiedades que son una igualdad (estructuras
  algebraicas), lo que no se cumple se muestra desarrollando los dos miembros hasta
  ver que son distintos.
- **Contraejemplo de un cuantificador universal (∀), siempre como en relaciones
  binarias**: en cualquier tema, cuando un «para todo» es falso, el contraejemplo se
  muestra con la implicación lógica y su tabla de verdad, igual que el generador de
  propiedades de relaciones binarias:
  1. «La proposición es falsa. Se demuestra con un contraejemplo, un caso en el que la
     implicación es falsa.»
  2. «Como implicación:» y, en el mismo renglón, el cuantificador escrito como
     implicación: «∀x: x ∈ ℕ → x + 3 ≥ 7» (la pertenencia al conjunto es el
     antecedente). Si la consigna está en palabras («Si x ∈ ℝ, x² > 0»), antes se dice
     qué cuantificador expresa.
  3. Por qué vale cada parte: «1 ∈ ℕ es verdadera, y 1 + 3 ≥ 7 es falsa porque
     1 + 3 = 4 y 4 < 7».
  4. El caso evaluado, en un bloque de pasos con `"entero": true`: la implicación con
     los valores reemplazados («x = 1  ⇒  1 ∈ ℕ → 1 + 3 ≥ 7»); debajo, centrado bajo
     cada parte, su valor y el conector («V  →  F»); y debajo del conector, el
     resultado (F). **V siempre en verde (`"verde"`) y F siempre en rojo (`"rojo"`)**,
     también en el renglón del resultado; el conector en tinta. Con ∧ hay un renglón
     más (primero se resuelve el ∧).
  5. «Para x = 1 la implicación es falsa, por lo tanto no se cumple para todo x
     natural.» y el recuadro «∀x ∈ ℕ, x + 3 ≥ 7 es falsa».
  Los valores se alinean con espacios medidos con el ancho real de la fuente (ver
  «Relaciones binarias»; Nunito M: espacio 5,22, y el redondeo por tramo de color).
- La demostración se escribe completa y como parte de la respuesta: la hipótesis es
  un paso explícito («Hipótesis: A ⊆ C y B ⊆ C»), después «Sea x ∈ …», cada paso con la
  definición o propiedad que usa, y al final la conclusión.
- Si la consigna pide demostrar y hay varios métodos, se elige uno y se aclara en gris
  que existen otros, nombrándolos: tabla de verdad, simplificación con las leyes del
  álgebra proposicional, razonamiento deductivo, mostrar que el bicondicional es una
  tautología. Si conviene, se dice por qué se eligió ese.
- **Inducción, paso 3**, como en el pizarrón:
  1. Título «Paso 3: Probar para n = k + 1» y, en la nota, «Reemplazar n = k + 1».
  2. La igualdad completa para n = k + 1, con el objetivo como miembro derecho, en un
     renglón con `"libre": true` (así no corre las notas de los demás). Lo que se
     reemplazó por k + 1 va en violeta. Encima, con `arriba`, una llave verde sobre
     los primeros k términos, «k términos», y otra sobre el último, «término k + 1».
     Debajo de los k términos, con `marcar` en naranja (#e8590c), la llave con la
     flecha «Aplicar hipótesis de inducción»: aplicar la hipótesis es un paso propio,
     señalado con la flecha, no una nota.
  3. El renglón al que llega la flecha: lo que vale la suma según la hipótesis, en
     naranja, más el término k + 1 tal como se escribió, «=» y el mismo miembro
     derecho.
  4. Desde ahí, cada renglón es la igualdad completa: se trabaja solo el miembro
     izquierdo (un paso por renglón, con su nota) y el derecho se copia igual, con los
     «=» alineados, hasta que los dos miembros son iguales y se marca ✓. Si hace falta,
     el último paso escribe lo que quedó en la forma del miembro derecho («Escribir
     k + 2 = (k + 1) + 1»).
  En el JSON, los items que marcan `arriba` y `marcar` tienen que ser textos: si los
  términos empiezan o terminan con una fracción, se pone delante o detrás un texto con
  un espacio fino (" "). Si los renglones no entran a lo ancho, el desarrollo va
  en `"tam": "S"` y el título en un bloque aparte, con `"unir": true`. Al repartir en
  hojas, el título, la igualdad, sus llaves y la flecha no se separan del renglón al
  que llega la flecha (la pizarra lo hace sola).
- **Inducción, factorizar un polinomio de segundo grado**: si en el paso 3 aparece un
  polinomio de segundo grado que hay que factorizar (2k² + 3k + 1, k² + 4k + 4…), la
  factorización se hace como parte de la resolución, no se da hecha ni se deja para una
  nota: el desarrollo se corta en ese renglón, va un texto («Para factorizar 2k² + 3k + 1
  se buscan sus raíces con la fórmula cuadrática:», «Para factorizar k² + 4k + 4 se
  aplica trinomio cuadrado perfecto:» o «… se completa el cuadrado:») y un
  bloque de pasos con la factorización completa (sin `"entero"`: ocupa casi una hoja, y
  si no se puede partir deja hojas a medio llenar), y después el
  desarrollo sigue repitiendo el renglón cortado y «= …» con la nota «Reemplazar la
  factorización». Con la **fórmula cuadrática**: identificar a, b y c, la fórmula con
  los valores, las cuentas, las dos raíces (llave y ramas k₁, k₂) y la forma
  factorizada a(k − k₁)(k − k₂), distribuyendo a si hace falta (2(k + 1/2) = 2k + 1).
  **Completando el cuadrado**: escribir el término lineal como 2 · m · k, sumar y
  restar m², cuadrado de un binomio y resolver lo que queda. El orden para elegir el
  método está abajo («Factorizar un polinomio de segundo grado»).
  Debajo, en gris, que también se puede por los otros métodos y la verificación
  (desarrollar el producto y volver al polinomio).

## Factorizar un polinomio de segundo grado

Vale en cualquier ejercicio, no solo de inducción. Se usa el primer método que se pueda
aplicar, en este orden:

1. **Trinomio cuadrado perfecto** (k² + 4k + 4). Dos pasos: reescribir el polinomio
   como a² + 2ab + b² («= k² + 2 · k · 2 + 2²», nota «Reescribir como a² + 2ab + b²»),
   y la forma factorizada «= (k + 2)²» en un recuadro, con la nota «Trinomio cuadrado
   perfecto con a = k y b = 2: a² + 2ab + b² = (a + b)²» (o (a − b)² si el término del
   medio es negativo). a y b en los colores `a` y `b`. Nada más: sin buscar las bases
   ni verificar el doble producto aparte. Texto antes: «Para factorizar k² + 4k + 4 se
   aplica trinomio cuadrado perfecto:».
2. **Descomposición, caso 1**: ax² + bx + c con b = a + c o b = −(a + c)
   (2k² + 3k + 1, x² − 2x − 3). El nombre «caso 1» es el de la filmina de la cátedra
   (y del generador de factorización de la pizarra), no de una bibliografía. Texto
   antes: «Para factorizar 2k² + 3k + 1 se aplica descomposición: el término lineal se
   arma con a y c (b = a + c, 3 = 2 + 1):». Pasos: el polinomio; reescribir el término
   lineal como suma o resta de a y c («= 2k² + (2 + 1)k + 1», nota «Escribir 3k como
   (2 + 1)k»); aplicar la distributiva («= 2k² + 2k + k + 1»); sacar factor común en el
   primer grupo («= 2k(k + 1) + k + 1»), en el segundo («= 2k(k + 1) + 1(k + 1)», el 1
   se escribe) y el binomio común («= (k + 1)(2k + 1)», en un recuadro).
3. **Fórmula cuadrática**, en los demás casos (o completar el cuadrado).

En todos estos desarrollos, una fórmula va en la nota y no en un renglón propio:
una línea larga sin `izq` corre todas las notas del bloque hacia la derecha y se salen
de la hoja. Si el ejercicio usa un generador que factoriza solo (`inecuaciones2` lo
hace siempre con la fórmula cuadrática), la factorización por los métodos 1 o 2 se
escribe antes en un bloque de pasos, en el mismo tamaño que el generador, y al
generador se le pasa la inecuación ya factorizada («(x + 1)(x − 3) < 0»), con el
texto «Reemplazando la factorización, la inecuación queda:».

## Relaciones binarias

- **Qué se busca, en palabras simples**: antes de calcular, se dice qué pares forman la
  relación con palabras de todos los días, por ejemplo «Todos los elementos del producto
  cartesiano A × B donde la suma del primer elemento (x) más el segundo elemento (y) sea
  menor o igual a 12».
- **Propiedades que se analizan**: reflexiva, simétrica, antisimétrica y transitiva.
  Arreflexiva, asimétrica y atransitiva se analizan solo si no se cumple la propiedad
  correspondiente (si R es reflexiva, no se analiza si es arreflexiva), salvo que la
  consigna la pida.
- Se dice **arreflexiva**, nunca «irreflexiva».
- **Toda relación de orden lleva su tipo**: cada vez que se dice que una relación es (o
  no es) de orden, se aclara si es de orden **amplio** (reflexiva, antisimétrica y
  transitiva) o **estricto** (arreflexiva, asimétrica y transitiva), también en los
  recuadros de resultado: «R es una relación de orden amplio», nunca «de orden» solo.
  Si la consigna pregunta por «una relación de orden» sin decir cuál, se analizan los
  dos tipos.
- **Análisis de una propiedad**: título «Análisis de la propiedad simétrica», después
  «Definición general:» con la fórmula en el mismo renglón
  («∀x, y ∈ A: (x, y) ∈ R → (y, x) ∈ R», con R genérica), y «Definición aplicada:» con
  la fórmula en el mismo renglón (con el conjunto y el nombre de la relación del
  ejercicio). En el JSON, el rótulo lleva `"unir": true` y la fórmula, `"alLado": true`.
  Los nombres de las propiedades: reflexividad, arreflexividad,
  simetría, asimetría, antisimetría, transitividad, atransitividad. El condicional se
  escribe «→»; «⇒» se usa para «reemplazando queda».
- **Definición aplicada con la condición reemplazada**: debajo de «Definición aplicada:» se
  escribe una vez más la misma proposición, con el cuantificador, pero reemplazando cada
  «(x, y) ∈ R» por la condición que define a R (con los valores que correspondan:
  «(y, x) ∈ R₁» pasa a «y ≤ x»; «∉» pasa a la negación de la condición). Por ejemplo,
  para R₁ = {(a, b) | a ≤ b}: «∀x, y, z ∈ ℤ: [x ≤ y ∧ y ≤ z] → x ≤ z». Las variables
  van en color (x violeta, y naranja, z verde) **desde la definición aplicada**: ya en
  ese renglón, y en el del reemplazo, con los mismos colores, para seguir cada variable
  de uno al otro (la definición general queda sin colores). Si la
  condición tiene ∨ o ∧, se encierra entre paréntesis. Si la relación está dada por
  extensión (una lista de pares), no hay condición y este renglón no va.
- **Si el reemplazo no entra en un renglón**, se escribe en columnas, como en el
  pizarrón: el cuantificador a la izquierda y cada condición en su propia columna,
  partida en dos o más renglones, con los conectores (∧, →) entre las columnas:

  ```
  ∀x, y, z ∈ ℕ:  y es múl-   ∧  z es múl-   →  z es múl-
                 tiplo de x     tiplo de y      tiplo de x
  ```

- **La reflexividad se define con una implicación**: ∀x: x ∈ A → (x, x) ∈ R (y la
  arreflexividad, ∀x: x ∈ A → (x, x) ∉ R). Cada caso evalúa también x ∈ A.
- Cada caso evaluado va en su propio bloque de pasos con `"entero": true`, para que la
  proposición y sus valores no queden en hojas distintas.
- **Si la propiedad se cumple (sobre un conjunto finito)**: se evalúa caso por caso, como
  en el pizarrón: «x = 1, y = 2 ⇒ (1, 2) ∈ R → (2, 1) ∈ R», debajo el valor de cada
  parte centrado bajo ella (V en verde, F en rojo) con el conector, y debajo el
  resultado bajo el conector principal. Con ∧ hay un renglón más (primero el valor del
  ∧). Se muestran los dos primeros casos, «…» y el último caso, y la conclusión «De esta
  forma se verifica la proposición para cada valor de x e y, por lo tanto R es
  simétrica».
- Una nota para el estudiante aclara que este método solo sirve cuando la relación es
  sobre un conjunto finito y la propiedad se cumple en todos los casos.
- **Si una propiedad no se cumple**: primero se dice que no se cumple y que se
  demuestra con un contraejemplo; después el caso evaluado igual que los otros, con
  valores explícitos de x, y (z) que dan F; y al final «Para x = 3 e y = 1 la proposición
  es falsa, por lo tanto R no es simétrica».
- Los valores se alinean con espacios calculados con el ancho de la fuente (Nunito M:
  espacio 5,2, dígitos 12; ∈ ≈ 13,7, → ≈ 20,8, ⇒ ≈ 17,5, medidos en la pizarra).
- **Redondeo por tramo.** La pizarra dibuja el renglón de V/F en tramos, uno por cada
  cambio de color (la V verde, el ∧ en tinta, la F roja…), y mide cada tramo redondeando
  su ancho hacia arriba: cada cambio de color corre lo que sigue hasta 1 px. Para que no
  se acumule, el ancho de cada tramo se mide como lo hace la pizarra, con
  `window.__pizarraGeneradores.medir(texto, 20, __pizarraGeneradores.FUENTES.normal)` en
  la página de unzip.mat; la posición de cada parte del renglón de arriba (que es un solo
  tramo) se sigue midiendo con `measureText`. Una raíz (`√2`) se dibuja con su trazo y
  ocupa más que el carácter (28 en vez de 23 para `√2`): lo que va después en el renglón
  de arriba queda más a la derecha.
- En los dígrafos, la reflexividad se explica como «cada vértice tiene un lazo consigo
  mismo».
- **Representación gráfica por defecto: el grafo dirigido.** Si la consigna pide
  representar gráficamente una relación (o un conjunto con su relación) sin decir cómo,
  se dibuja su grafo dirigido (dígrafo) con todos los pares, lazos incluidos (generador
  `relaciones` con `grafo`). El diagrama de Hasse solo se hace si la consigna lo pide
  explícitamente.

## Estructuras algebraicas

- **Nombres de las estructuras de la cátedra** (no se usan «grupoide», «magma» ni
  «monoide» en el sentido de semigrupo con neutro):
  - Par ordenado (A, ∗):
    - **monoide**: ∗ es ley de composición interna (L.C.I.);
    - **semigrupo**: L.C.I. y asociativa;
    - **grupo**: L.C.I., asociativa, con neutro y con inverso para todo elemento;
    - **grupo abeliano**: grupo y además conmutativa.
  - Terna ordenada (A, +, ∗):
    - **anillo**: (A, +) es grupo abeliano, (A, ∗) es semigrupo y la segunda ley es
      distributiva con respecto a la primera, por izquierda y por derecha;
    - **anillo abeliano**: anillo y además ∗ es conmutativa;
    - **cuerpo**: (A, +) es grupo abeliano, (A − {e₊}, ∗) es grupo abeliano y ∗ es
      distributiva con respecto a + por izquierda y por derecha;
    - **álgebra de Boole**: (A, +) y (A, ∗) son semigrupos conmutativos con unidad,
      todo elemento tiene complemento y cada operación es distributiva con respecto
      a la otra.
- Si una estructura cumple propiedades de más que su nombre (por ejemplo, un
  semigrupo con neutro que no es grupo), se le da el nombre más alto que cumple y se
  dicen aparte las propiedades que tiene de más: «(S, ∗) es un semigrupo; además es
  conmutativa y tiene neutro, pero no es grupo».
- Los nombres que pide la consigna y no están en esta lista (anillo unitario, dominio
  de integridad) se usan igual, definidos en una nota para el estudiante.
- **Cada propiedad en su sección** (bloque `seccion`), con título («Análisis de la ley
  de composición interna», «Análisis de la propiedad asociativa», «Análisis de la
  propiedad conmutativa», «Análisis de la existencia de elemento neutro», «Análisis
  de la existencia de elemento inverso», «Análisis de la propiedad distributiva»), y
  al final de la sección su conclusión, para que se vea dónde termina una y empieza
  la otra. Orden: L.C.I., asociativa, conmutativa, neutro, inverso, distributiva.
- **Las secciones no se marcan con letra más grande**: el título va del tamaño del
  texto, subrayado, y el contenido con sangría y una línea vertical a la izquierda
  (eso lo dibuja el bloque `seccion`). Dentro de una propiedad, «Miembro izquierdo»,
  «Miembro derecho», «Elemento neutro por derecha»… son secciones anidadas. Las
  partes de un ejercicio («Primera parte: (ℤ, +) es un grupo abeliano») también.
- **La comparación final de los dos miembros va en un solo renglón**
  («a + b + c + ab = a + b + c + ab»), fuera de las secciones de los miembros.
- **Definición general y definición aplicada.** La definición general es la genérica,
  con un conjunto A y una operación ∗ («∀a, b, c ∈ A: (a ∗ b) ∗ c = a ∗ (b ∗ c)»); en
  una terna, + es la primera operación y ∗ la segunda («a ∗ (b + c) = (a ∗ b) + (a ∗ c)»).
  Después va «Definición aplicada:» con el conjunto y las operaciones del ejercicio.
  Los dos rótulos llevan la fórmula en el mismo renglón, como en relaciones binarias.
- **Ley de composición interna que se cumple: se demuestra** (como en la resolución de
  la cátedra de 2024). Después de las dos definiciones:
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
       expresión paso a paso de adentro hacia afuera, desde la hipótesis hasta la
       expresión completa, cada una con la propiedad que la sostiene:
       «→ a y b son enteros, por hipótesis.», «→ ab va a ser entero, dado que el
       producto de enteros es entero.», «→ 3 es entero.», «→ ab + 3 también será
       entero, porque la suma de enteros también es entera.» No se juntan en una
       sola oración ni se resumen («sumas y productos de enteros dan enteros»);
     - la conclusión: «Por lo tanto a ∗ b ∈ ℤ. Queda demostrado que ∗ es ley de
       composición interna en ℤ.» (dentro de un estudio de estructura, con «Se
       cumple.» al final).
  Lo que no se cumple sigue siendo un contraejemplo.
- **Miembro izquierdo y miembro derecho.** Si una propiedad es una igualdad, se
  plantea la igualdad, y cada miembro se desarrolla en su propia sección, con el
  título «Miembro izquierdo» o «Miembro derecho». Al final se comparan.
- **Conmutativa**: definición, la ecuación, el desarrollo de cada miembro por separado
  y, si se cumple, se reordena el miembro derecho hasta que quede igual al izquierdo.
  No se empieza por un miembro para llegar al otro.
- **Una propiedad que no se cumple se muestra desarrollando los dos miembros** hasta
  ver que son distintos (no con un contraejemplo numérico): «a + 3b + 3c ≠ a + 3b + 9c».
  Para el neutro o el inverso, se despeja y se muestra que el resultado depende del
  elemento o no está en el conjunto.
- **Neutro e inverso por derecha y por izquierda.** Se analiza primero por derecha
  («Elemento neutro por derecha»). Por izquierda:
  - neutro: si ∗ ya se probó conmutativa, se aclara que por eso no hace falta
    analizarlo por izquierda; si no, se analiza en su propia sección;
  - inverso: si ∗ ya se probó conmutativa o asociativa, se aclara que por esa
    propiedad no hace falta analizarlo por izquierda; si no es ni conmutativa ni
    asociativa, se dice que por eso hay que analizarlo, y se analiza en su propia
    sección.
  - Nunca «del otro lado»: se dice «analizando el elemento inverso por izquierda».
- **Si algún elemento no tiene inverso, no se cumple la existencia de elemento
  inverso**, y así se escribe en el resumen, aunque otros elementos sí lo tengan.
- **Resumen de propiedades** al final de cada estudio de una estructura: cada
  propiedad con su marca dibujada (✓ o ✗) y el nombre de la estructura en un recuadro.
- **Tablas de doble entrada** (tabla de una operación): item `tabla` con
  `"lineas": true`, para que tenga marco y grilla.

## Consignas que no se pueden cumplir

- No se reinterpreta la consigna, salvo que el error sea evidente y la corrección
  también. Si se pide algo que no se puede hacer, se resuelve por qué no se puede:
  por ejemplo, «no está definida la clase de equivalencia porque la relación no es de
  equivalencia, ya que no cumple la propiedad simétrica», o «no se puede probar que ∗
  es distributiva porque los dos miembros son distintos».
- **Una consigna mal redactada se dice, antes de interpretarla.** Aunque la corrección
  sea evidente, primero va en la respuesta (en azul, no como nota) que la consigna está
  mal escrita y por qué, con la definición que no se respeta. Por ejemplo, en «x² ∈ 1»:
  ∈ relaciona un elemento con un conjunto, y 1 es un número, así que la expresión no
  tiene sentido. Recién después se dice cómo se interpreta («x² = 1») y se resuelve.
- **Consigna sin sentido o con información de menos: una nota para el estudiante y la
  interpretación escrita.** Si un dato de la consigna no tiene sentido o falta (un
  conjunto que no se definió, un símbolo desconocido como «x ∈ χ»), se aclara
  explícitamente en una nota para el estudiante qué es lo que no tiene sentido o falta.
  Si se puede asumir una interpretación, se escribe explícitamente cuál se asume y se
  reescribe lo que corresponde con ella: por ejemplo, cada conjunto otra vez por
  comprensión, pero con el conjunto que se asume («Se asume que χ es ℕ:
  E = {x ∈ ℕ | 6 ≤ x < 10}»), y recién después se resuelve.
- **Se resuelve lo que está escrito, aunque la consigna garantice que se cumple.** Si
  una consigna pide demostrar un «teorema» o una proposición «verdadera» y, tal como
  está escrita, no se cumple (por ejemplo, «A·A = 0», donde se perdió la barra del
  complemento), se dice en la respuesta que no se cumple y se muestra con un
  contraejemplo. El estudiante tiene que aprender a leer y cuestionar lo que está
  escrito. No se resuelve la versión «que se quiso escribir».

## Conjuntos por extensión en varios renglones

- Si un conjunto escrito por extensión ocupa más de un renglón, los renglones que
  siguen empiezan a la derecha de la llave de apertura, alineados con el primer
  elemento (en el JSON: `"rel": ""` y un espacio delante del primer elemento).
- Si los elementos tienen un orden elegido (por cantidad de elementos, de menor a
  mayor), se dice en una nota cuál es.

## Rectas reales

- Se dibujan con el estilo de **líneas** (`"estilo": "lineas"`), no rayado: se imprimen
  en blanco y negro. Lo mismo las rectas de cada caso en los generadores
  `inecuaciones2`, `racionales` y `valorAbsoluto`: `"estiloRecta": "lineas"` en `op`.
- Los números no se pueden pisar. Si dos extremos quedan muy cerca, se agranda la
  recta (`"largo": "larga"`) o cada intervalo va a su propia altura.
- Para decidir si un argumento es válido se arma la tabla de verdad de su forma
  [premisas] → conclusión: es válido si es tautología. Si es inválido, se muestra la
  fila que es contraejemplo y se nombra la falacia.

## Gráficos de funciones

- **Gráficos chicos**: el generador `funcion` va con `"tamano": "mini"` (unos 360 de
  ancho con los números), no a todo el ancho de la hoja. `"chico"` solo si la curva
  necesita más detalle.
- **Lo que acompaña al gráfico va a su lado**: los resultados cortos (Dom, Im,
  intervalos de crecimiento) van a la derecha del gráfico con `"alLado": "centro"`
  en el bloque del recuadro (o `true` para alinearlo arriba).
- **Paridad**: para ver si una función es par (o impar) se escribe la ecuación de la
  definición, f(−x) = f(x) (o f(−x) = −f(x)), se reemplaza en los dos miembros y se
  opera en los dos hasta ver que son iguales (✓). No se parte de f(−x) para llegar a
  f(x). Si no son iguales para todo x, se dice por qué y se da un contraejemplo.
- **Contraejemplo de paridad, como en relaciones binarias**: «Definición general:» con
  ∀x: x ∈ Dom f → f(−x) = f(x) en el mismo renglón, «Definición aplicada:» con el
  dominio y el nombre de la función, «La propiedad no se
  cumple. Lo demostramos con un contraejemplo…», el caso evaluado («x = 1 ⇒ 1 ∈ ℝ →
  f(−1) = f(1)», debajo los valores, V y F debajo de cada parte y el resultado F
  debajo del →) y al final «Para x = 1 la proposición es falsa, por lo tanto f no es
  par».
- **Rango (o imagen) con el dominio de la relación inversa**: se despeja x en función
  de y, un paso por renglón, y se ve para qué valores de y existe x dentro del dominio
  de la función (radicandos ≥ 0, denominadores ≠ 0, la condición de x de cada
  sección, un valor absoluto o una raíz nunca negativos). Ese dominio de la relación
  inversa es el rango. No se deduce mirando el gráfico.
- **Valor absoluto**: se dice de qué es «lo de adentro»: «lo de adentro del valor
  absoluto».
- **Sin referencia** cuando la función por tramos ya está escrita arriba
  (`"referencia": false`): la referencia muestra el código (`sqrt(x)`, `-1`).

## Números complejos

- **Operación con gráfico: el gráfico a la izquierda y la resolución a la derecha.** Si
  la consigna pide representar en el plano (de Argand), el bloque del generador
  `complejos` va primero y el desarrollo, en un solo bloque de pasos, con
  `"alLado": true`. Si el desarrollo no entra al lado con las notas a la derecha, las
  notas van arriba de cada renglón: la acción en un renglón y la expresión
  resultante en el de abajo (la pizarra lo hace sola).
- El gráfico va antes que el desarrollo para que nunca quede separado de su ítem (si
  va después, puede caer en la hoja del ítem siguiente).
- Si al lado del gráfico va un desarrollo largo, al lado va solo la primera parte (por
  ejemplo, el paréntesis) y el resto sigue debajo, en un bloque que se puede partir
  entre hojas: así el bloque del gráfico entra en lo que queda de la hoja.
- **Raíces n-ésimas** con el generador `raicesC`, con `"partir": true` (el cálculo se
  reparte entre hojas, sin dejar hojas a medio llenar) y `"columnas": 2` (las raíces en
  dos columnas, si entran a lo ancho).
- Cociente: se multiplica arriba y abajo por el conjugado del denominador; arriba, la
  distributiva y abajo (c + di)(c − di) = c² + d²; después i² = −1, agrupar y separar
  la parte real y la imaginaria.

## Aprovechar el espacio

El solucionario se arma desde el principio para ocupar pocas hojas: lo angosto va en
dos columnas, con `"alLado": true` en el segundo bloque (o en la segunda sección). Si
algo no entra a lo ancho, la pizarra lo deja debajo con un aviso; en ese caso se
vuelve a una columna.

- **Recuadros cortos en un mismo renglón**: dos resultados que se leen juntos («f
  decrece en …» y «f crece en …», «Dom = ℝ» e «Im = …») van uno al lado del otro, con
  `"alLado": true` en el segundo. Los recuadros de resultado seguidos van de a dos.
- **Ítems y casos angostos, de a dos**: dos ítems seguidos con desarrollos cortos
  (3.1 y 3.2), los casos de una variable (x = 1, x = 2), los valores absolutos de un
  ejercicio y las secciones paralelas («Miembro izquierdo» y «Miembro derecho»,
  la generatriz de dos números, dos figuras) van uno al lado del otro.
- **Notas arriba en las dos columnas**: si un bloque de pasos al lado de otro no
  entra con las notas a la derecha, va con `"notas": "arriba"`. En dos secciones
  lado a lado, las dos llevan las notas arriba, así se leen igual.
- **Módulo y argumento lado a lado** (números complejos): la frase del cuadrante va
  antes y debajo, el cálculo del módulo (ρ o |z|) a la izquierda y el del argumento
  (α, φ) a la derecha.
- **La recta numérica al lado del resultado**: el gráfico de la solución va a la
  derecha del recuadro «S = …», con `"alLado": "centro"` (centrado en vertical).
- **Rótulos cortos**: «Reemplazar» (no «Reemplazar los valores»), «Definición general:»
  y «Definición aplicada:» con la fórmula en el mismo renglón, «Forma polar del
  resultado.» (sin «Módulo:»). El rótulo no repite lo que ya dice el título.
- No se dejan medias hojas en blanco: si un gráfico no entra al pie, se achica o se
  pone al lado del texto antes de pasarlo entero a la hoja siguiente.
- **Cuadernillo sin hojas en blanco en los preliminares**: el Contenido va al dorso
  de la Presentación y la Introducción al dorso del índice (`"impar": false`), y el
  índice va compacto (`"compacto": true`).

## Resultados

- El resultado final va en un recuadro y se escribe completo: «p ∧ q = F», no solo «F».
- **El recuadro encierra la igualdad entera** («A = B», «A ∩ B = {1, 2}»), nunca solo el
  miembro derecho o un símbolo. En el JSON, el renglón final lleva toda la igualdad en
  `der` (sin `izq`); si el desarrollo terminó en «= …», se agrega un renglón final con
  la igualdad completa.
- En una evaluación con valores dados, cada paso hace una sola cosa (reemplazar, negar,
  resolver un paréntesis), con su nota.

## Pasos de un desarrollo

- **Primero la acción y después la expresión donde se hace.** La nota anuncia el paso:
  va al lado del renglón anterior (o arriba del renglón, si las notas van arriba) y la
  expresión de abajo muestra el resultado. Nunca una nota al lado de la expresión
  donde ya se hizo lo que dice.
- **El primer renglón es la operación igualada a su reemplazo**: «z₁ + z₂ = (4 + 5i) +
  (3 − 2i)», sin nota (el reemplazo se ve en el mismo renglón), y los pasos siguen
  abajo con «= …». En el JSON, la operación va en `izq` y el reemplazo en `der`; si la
  operación lleva una fracción dibujada, `izq` también puede ser una lista de items:
  `"izq": [{ "frac": ["z₁", "z₃"] }]`. No se hace cuando el primer renglón ya son
  números (no hay nada que reemplazar).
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

  En el JSON, cada renglón lleva el miembro izquierdo en `izq` (un texto o una lista
  de items, con sus colores y fracciones), la relación en `rel` y el derecho en `der`.
  No se escribe la ecuación entera en `der`, ni se alinea a mano con espacios.

- **Una expresión no se escribe dos veces seguidas.** Si un bloque de pasos termina en
  una expresión, el siguiente no vuelve a empezar con la misma (ni con un texto en el
  medio, como «Se resuelve el cociente:»): el desarrollo sigue en el mismo bloque. Lo
  mismo un recuadro de resultado que ya está escrito («En resumen:» y otra vez el
  recuadro) o un paso que deja la expresión igual. La única repetición es el renglón
  que se retoma después de cortar un desarrollo para hacer otra cosa (una
  factorización): ahí se repite para que se vea dónde sigue.
- **Nunca más de un paso por renglón**, en todos los temas: ni cadenas como
  «(1 ∗ 1) ∗ 0 = 2 ∗ 0 = 4», ni dentro de un párrafo de texto. Cada igualdad del
  desarrollo va en su propio renglón de `pasos`, con su nota.
- **Factor común en su propio renglón**: al sacar factor común, lo de adentro del
  paréntesis queda sin resolver («90 · (1 + 7) − 702») y se resuelve en el renglón
  siguiente («90 · 8 − 702»). Lo mismo con la distributiva, el signo − delante de un
  paréntesis y el cambio de orden de los términos (propiedad conmutativa): cada uno
  es un renglón.
- **Identidad de Bézout**: el cálculo va en su propia sección, «Identidad de
  Bézout», separada de la del máximo común divisor, así queda claro dónde empieza.

- **Una operación en los dos miembros se escribe en los dos, y en color en los dos**
  (propiedad uniforme): «x² + 1 − 1 = 0 − 1», con los dos «− 1» en verde. Como `izq` no
  admite colores, esos renglones van enteros en `der`, con `"rel": ""` y espacios
  delante para que los «=» queden alineados.
- **Nunca se multiplica en cruz.** Para sacar los denominadores de una igualdad entre
  fracciones se aplica la propiedad uniforme una vez por cada denominador: se
  multiplican los dos miembros por el primer denominador (en color en los dos), se
  simplifica, y después lo mismo con el otro. Si el denominador tiene una variable, se
  aclara que no puede valer 0.
- **Definición y después reemplazo.** Si se usa una definición (A Δ B, A − B, Aᶜ), primero
  se escribe la definición y en el renglón siguiente se reemplaza.
- **Reemplazos alineados**: lo que se reemplaza se escribe en el renglón de abajo,
  justo debajo de lo reemplazado, y lo demás queda igual. Si lo nuevo es más corto, se
  agregan espacios para que lo que sigue no se corra; si es más largo, se alinea con el
  signo igual. Para eso el desarrollo empieza con la expresión sola en un renglón
  (`"rel": ""`) y los reemplazos van en el renglón «= …» de abajo. Los espacios se
  calculan con el ancho real de la fuente (en Nunito tamaño M, un espacio mide 5,2 y
  cada dígito 12).
- **El signo igual alineado**: entre lo de la izquierda y el «=» no queda un hueco. Si
  los miembros izquierdos tienen distinto largo, se tabula antes («   x = 6» debajo de
  «23 = 17 + x»). Un rótulo («Rojas:») va en su propio renglón, no a la izquierda de la
  igualdad.
- **Un signo delante de una fracción dibujada lleva un espacio** (`"− "` antes del
  item `frac`): pegado a la raya de fracción queda feo.
- **Todo paréntesis abarca toda la expresión que encierra** (en todos los TPs). Si
  adentro hay una fracción, una raíz u otro item más alto que el renglón, los
  paréntesis (o corchetes) se dibujan del alto del contenido, y el exponente que va
  pegado al cierre («(7/3)²») queda arriba, a la altura de su borde. La pizarra lo hace
  sola: en el JSON los paréntesis se escriben como texto, en la misma lista de items
  que la fracción (`["(", {"frac": ["1", "3"]}, " + 2)"]`), nunca dentro del
  numerador o del denominador para que la fracción parezca encerrada.
- **Las cuentas simples no llevan nota** (sumar o restar números, «Sumar 3 + 9 + 5»). Sí
  la llevan si la nota agrega una interpretación («Sumar todas las zonas», «Restar del
  total»).
- El complemento se plantea también por comprensión, negando la condición:
  Bᶜ = {x ∈ ℝ : ¬(1 ≤ x)} = {x ∈ ℝ : 1 > x}.

## Dibujos de la consigna

- **Ningún dibujo se saltea.** Si la consigna trae un dibujo (un circuito, una
  compuerta, un diagrama, un gráfico), se reproduce en la resolución, lo más parecido
  posible al original: con el generador de la pizarra que corresponda (`boole`,
  `tabla` con interruptores, `funcion`, `venn`…), con las mismas entradas, compuertas y
  conexiones. No se reemplaza por una descripción con palabras.
- **Si no se puede replicar**, en última instancia se usa una foto (o un recorte) del
  dibujo de la consigna, en el lugar donde iría. El formato de la solución todavía no
  tiene un bloque de imagen: hasta que lo tenga, se deja el lugar con un bloque
  `espacio` y la foto se pega a mano en la pizarra, y se avisa al entregar el borrador.

## Circuitos

- El circuito se dibuja con el generador `tabla` (`mostrarTabla: false`,
  `interruptores: true`). El generador escribe la fórmula arriba del circuito; si el
  circuito es parte de la consigna, ese texto hay que borrarlo a mano en la pizarra.

## Álgebra de Boole

- **Notación**: el complemento se escribe con prima (A', (A + B)'), porque la barra
  arriba no se puede escribir en un renglón; se aclara una vez en una nota. El producto
  va con punto y sin espacios (A·B'·C) y la suma con espacios (A·B + C).
- **Tablas de verdad** con el item `tabla` de los pasos (no con el generador `tabla`, que
  escribe ∧, ∨ y ¬): `"lineas": true`, `"alinear": "centro"` y `"columnasFijas"` con la
  cantidad de variables, para que la línea gruesa quede después de ellas. Valores 0 y 1,
  la primera fila con todo en 0 (así el número de cada fila es el del minitérmino), una
  columna por subexpresión y la de la función en azul. Las celdas dejan a lo sumo el
  ancho de un carácter de margen a cada lado (la tabla queda angosta). Si aun así no
  entra a lo ancho, se parte como se explica en «Tablas de verdad».
- **Simplificaciones**: un paso por renglón, lo que cambia en violeta y la nota con el
  nombre de la ley y la ley escrita («Absorción parcial: A + A'·B = A + B»). Los nombres
  son los del manual complementario: identidad, complemento, idempotencia,
  conmutatividad, asociatividad, distributividad, inversa distributiva, De Morgan,
  elementos dominantes, absorción total, absorción parcial, involución y teorema del
  consenso.
- **Forma estándar**: a cada producto que le falta una variable X se lo multiplica por
  1 (identidad) y el 1 se cambia por X + X' (complemento); en un producto de sumas, se
  suma 0 y se cambia por X·X'. Al final, la forma con Σm(…) o ΠM(…).
- **Verificar una ecuación**: «Miembro izquierdo» y «Miembro derecho» en secciones, y la
  comparación en un renglón. Si los miembros simplificados no son iguales, se escriben
  los dos en forma estándar para mostrar que son distintos (no con un contraejemplo).
- **Circuitos con compuertas**: se dibujan con el generador `boole` (solo `circuito`). El
  generador escribe la ecuación arriba del circuito; si el circuito es parte de la
  consigna, ese texto hay que borrarlo a mano en la pizarra.
