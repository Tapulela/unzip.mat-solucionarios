// Pliega todos los marcadores de PDFs ya hechos y los deja abriendo con el
// panel de marcadores a la vista, igual que los que arma la pizarra ahora.
// Sirve para corregir PDFs viejos (por ejemplo los de las releases) sin
// volver a imprimirlos: no toca las páginas, solo el índice del PDF.
//
//   node herramientas/plegar-marcadores.mjs archivo.pdf [otro.pdf …]
//
// Cada archivo se reescribe en el lugar. Usa el pdf-lib de la pizarra
// (Pizarra/app/vendor/pdf-lib.min.js); PDF_LIB cambia esa ruta.

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const aqui = path.dirname(fileURLToPath(import.meta.url));
const rutaLib = process.env.PDF_LIB || path.resolve(aqui, "../../Pizarra/app/vendor/pdf-lib.min.js");
const L = createRequire(import.meta.url)(rutaLib);
const { PDFDocument, PDFName, PDFNumber, PDFDict } = L;

const archivos = process.argv.slice(2);
if (!archivos.length) { console.log("uso: node herramientas/plegar-marcadores.mjs archivo.pdf [otro.pdf …]"); process.exit(1); }

for (const archivo of archivos) {
  const doc = await PDFDocument.load(fs.readFileSync(archivo), { updateMetadata: false });
  const ctx = doc.context, N = (s) => PDFName.of(s);
  const dict = (x) => (x ? ctx.lookup(x, PDFDict) : undefined);
  const indice = dict(doc.catalog.get(N("Outlines")));
  if (!indice) { console.log(`– ${archivo}: no tiene marcadores`); continue; }

  // recorre una lista de hermanos (First → Next) y devuelve cuántos son
  let plegados = 0;
  const recorrer = (primero) => {
    let n = 0;
    for (let ref = primero; ref; ) {
      const d = dict(ref);
      n++;
      const hijos = recorrer(d.get(N("First")));
      if (hijos) { d.set(N("Count"), PDFNumber.of(-hijos)); plegados++; }
      else d.delete(N("Count"));
      ref = d.get(N("Next"));
    }
    return n;
  };
  const primerNivel = recorrer(indice.get(N("First")));
  indice.set(N("Count"), PDFNumber.of(primerNivel));
  doc.catalog.set(N("PageMode"), N("UseOutlines"));

  fs.writeFileSync(archivo, await doc.save());
  console.log(`✓ ${archivo}: ${plegados} marcadores plegados, ${primerNivel} a la vista`);
}
