# Parciales — Matemática 1 (AUSC-PUC-LSI)

Exámenes parciales, ordenados por tipo y, dentro de cada tipo, del más nuevo al más
viejo. Cada examen tiene su carpeta con:

- `consigna.png` (o `.jpg`, `.pdf`): la foto o el archivo del examen tal como se tomó,
  como registro documental. **Todo examen resuelto lleva su consigna.**
- `solucion.json`: la resolución (formato `unzip.mat/solucion@1`, ver
  [FORMATO.md](../../../../FORMATO.md)), si ya está resuelto.
- `consignas.json`: el mismo examen con solo las consignas, sin la resolución, para
  imprimir y practicar. Se genera desde `solucion.json` con
  `node herramientas/armar-consignas.mjs`: no se edita a mano.

Los nombres de las carpetas siguen el patrón
`<año> - cuatrimestre <n> - parcial <1|2> <tipo>[ - <variante>]`, con la variante
cuando hace falta (`ingresantes - fila 1`, `recursantes - fila 2`, `recuperatorio`). Un
parcial se toma después de la fecha del examen, nunca antes.

`ingresantes` y `recursantes` van solo en el cuatrimestre 1, el único con las dos
comisiones. El cuatrimestre 2 es la recursada: sus parciales no llevan «recursantes»
aunque la hoja diga «RECURSADA» (`2026 - cuatrimestre 2 - parcial 2 practico - recuperatorio`).

Los ejercicios por tema están en el [banco de preguntas](../banco/parciales.md).

## Índice

- **Primer parcial práctico** — `primer-parcial-practico/`
- **Primer parcial teórico** — `primer-parcial-teorico/`
- **Primer parcial práctico teórico** — `primer-parcial-practico-teorico/`
- **Segundo parcial práctico** — `segundo-parcial-practico/`
  - [Resuelto] [2026 - Cuatrimestre 2 - Parcial 2 PRÁCTICO - Recuperatorio](segundo-parcial-practico/2026%20-%20cuatrimestre%202%20-%20parcial%202%20practico%20-%20recuperatorio/)
    - [Consigna](segundo-parcial-practico/2026%20-%20cuatrimestre%202%20-%20parcial%202%20practico%20-%20recuperatorio/consigna.png)
    - [Resolución](segundo-parcial-practico/2026%20-%20cuatrimestre%202%20-%20parcial%202%20practico%20-%20recuperatorio/solucion.json)
    - [Solo consignas](segundo-parcial-practico/2026%20-%20cuatrimestre%202%20-%20parcial%202%20practico%20-%20recuperatorio/consignas.json)
  - [Resuelto] [2026 - Cuatrimestre 2 - Parcial 2 PRÁCTICO - Fila 1](segundo-parcial-practico/2026%20-%20cuatrimestre%202%20-%20parcial%202%20practico%20-%20fila%201/)
    - [Consigna](segundo-parcial-practico/2026%20-%20cuatrimestre%202%20-%20parcial%202%20practico%20-%20fila%201/consigna.png)
    - [Resolución](segundo-parcial-practico/2026%20-%20cuatrimestre%202%20-%20parcial%202%20practico%20-%20fila%201/solucion.json)
    - [Solo consignas](segundo-parcial-practico/2026%20-%20cuatrimestre%202%20-%20parcial%202%20practico%20-%20fila%201/consignas.json)
  - [Resuelto] [2026 - Cuatrimestre 2 - Parcial 2 PRÁCTICO - Fila 2](segundo-parcial-practico/2026%20-%20cuatrimestre%202%20-%20parcial%202%20practico%20-%20fila%202/)
    - [Consigna](segundo-parcial-practico/2026%20-%20cuatrimestre%202%20-%20parcial%202%20practico%20-%20fila%202/consigna.png)
    - [Resolución](segundo-parcial-practico/2026%20-%20cuatrimestre%202%20-%20parcial%202%20practico%20-%20fila%202/solucion.json)
    - [Solo consignas](segundo-parcial-practico/2026%20-%20cuatrimestre%202%20-%20parcial%202%20practico%20-%20fila%202/consignas.json)
- **Segundo parcial teórico** — `segundo-parcial-teorico/`
  - [Resuelto] [2026 - Cuatrimestre 2 - Parcial 2 TEÓRICO - Recuperatorio](segundo-parcial-teorico/2026%20-%20cuatrimestre%202%20-%20parcial%202%20teorico%20-%20recuperatorio/)
    - [Consigna](segundo-parcial-teorico/2026%20-%20cuatrimestre%202%20-%20parcial%202%20teorico%20-%20recuperatorio/consigna.png)
    - [Resolución](segundo-parcial-teorico/2026%20-%20cuatrimestre%202%20-%20parcial%202%20teorico%20-%20recuperatorio/solucion.json)
    - [Solo consignas](segundo-parcial-teorico/2026%20-%20cuatrimestre%202%20-%20parcial%202%20teorico%20-%20recuperatorio/consignas.json)
  - [Resuelto] [2026 - Cuatrimestre 2 - Parcial 2 TEÓRICO](segundo-parcial-teorico/2026%20-%20cuatrimestre%202%20-%20parcial%202%20teorico/) — tomado el 25/11/2026
    - [Consigna](segundo-parcial-teorico/2026%20-%20cuatrimestre%202%20-%20parcial%202%20teorico/consigna.png)
    - [Resolución](segundo-parcial-teorico/2026%20-%20cuatrimestre%202%20-%20parcial%202%20teorico/solucion.json)
    - [Solo consignas](segundo-parcial-teorico/2026%20-%20cuatrimestre%202%20-%20parcial%202%20teorico/consignas.json)
  - [Resuelto] [2025 - Cuatrimestre 1 - Parcial 2 TEÓRICO - Recuperatorio](segundo-parcial-teorico/2025%20-%20cuatrimestre%201%20-%20parcial%202%20teorico%20-%20recuperatorio/) — ejercicios 1, 3, 4 y 5 iguales a los del final regular del 30/07/2025
    - [Consigna](segundo-parcial-teorico/2025%20-%20cuatrimestre%201%20-%20parcial%202%20teorico%20-%20recuperatorio/consigna.png)
    - [Resolución](segundo-parcial-teorico/2025%20-%20cuatrimestre%201%20-%20parcial%202%20teorico%20-%20recuperatorio/solucion.json)
    - [Solo consignas](segundo-parcial-teorico/2025%20-%20cuatrimestre%201%20-%20parcial%202%20teorico%20-%20recuperatorio/consignas.json)
- **Segundo parcial práctico teórico** — `segundo-parcial-practico-teorico/`

Al agregar un parcial: crear su carpeta en el tipo que corresponde, subir la consigna,
resolverlo (skill `resolver-tp`) y sumarlo a este índice con «[Resuelto]» cuando tenga
`solucion.json`.
