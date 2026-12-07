# Parciales — Matemática 2 (AUSC-PUC-LSI)

Exámenes parciales, ordenados por tipo y, dentro de cada tipo, del más nuevo al más
viejo. Cada examen tiene su carpeta con:

- `consigna.png` (o `.jpg`, `.webp`, `.pdf`): la foto o el archivo del examen tal como
  se tomó, como registro documental. **Todo examen resuelto lleva su consigna.**
- `solucion.json`: la resolución (formato `unzip.mat/solucion@1`, ver
  [FORMATO.md](../../../../FORMATO.md)), si ya está resuelto.
- `consignas.json`: el mismo examen con solo las consignas, sin la resolución, para
  imprimir y practicar. Se genera desde `solucion.json` con
  `node herramientas/armar-consignas.mjs`: no se edita a mano.

Matemática 2 se cursa una sola vez por año (un solo cuatrimestre), así que las carpetas
no llevan cuatrimestre: siguen el patrón
`<año> - parcial <1|2> <tipo>[ - <variante>]`, con la variante cuando hace falta
(`fila 1`, `fila 2`, `recuperatorio`). Un parcial se toma después de la fecha del
examen, nunca antes.

Los ejercicios por tema están en el [banco de preguntas](../banco/parciales.md).

## Índice

- **Primer parcial práctico** — `primer-parcial-practico/`
- **Primer parcial teórico** — `primer-parcial-teorico/`
- **Segundo parcial práctico** — `segundo-parcial-practico/`
  - [Resuelto] [2026 - Parcial 2 PRÁCTICO - Fila 1](segundo-parcial-practico/2026%20-%20parcial%202%20practico%20-%20fila%201/)
    - [Consigna](segundo-parcial-practico/2026%20-%20parcial%202%20practico%20-%20fila%201/consigna.webp)
    - [Resolución](segundo-parcial-practico/2026%20-%20parcial%202%20practico%20-%20fila%201/solucion.json)
    - [Solo consignas](segundo-parcial-practico/2026%20-%20parcial%202%20practico%20-%20fila%201/consignas.json)
- **Segundo parcial teórico** — `segundo-parcial-teorico/`
  - [Resuelto] [2026 - Parcial 2 TEÓRICO](segundo-parcial-teorico/2026%20-%20parcial%202%20teorico/)
    - [Consigna](segundo-parcial-teorico/2026%20-%20parcial%202%20teorico/consigna.webp)
    - [Resolución](segundo-parcial-teorico/2026%20-%20parcial%202%20teorico/solucion.json)
    - [Solo consignas](segundo-parcial-teorico/2026%20-%20parcial%202%20teorico/consignas.json)
