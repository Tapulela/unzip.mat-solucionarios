#!/usr/bin/env node
// Arma la versión «solo consignas» de cada parcial o final: lee su solucion.json y escribe
// al lado consignas.json, con la misma cabecera, el mismo estilo y los enunciados de
// cada ejercicio e ítem, sin la resolución. Se importa en la pizarra igual que una
// solución (Generadores → Impresión → «Importar solución (.json)»).
//   node herramientas/armar-consignas.mjs ruta/solucion.json
//   node herramientas/armar-consignas.mjs            → todos los parciales y finales de solucionarios/
// consignas.json se genera: no se edita a mano, se corrige el solucion.json y se
// vuelve a armar.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { revisar, buscar, soloConsignas } from "./validar.mjs";

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const rutas = process.argv.slice(2).length ? process.argv.slice(2)
  : buscar(path.join(raiz, "solucionarios"))
    .filter((r) => path.basename(r) === "solucion.json" && ["parciales", "finales"].some((c) => path.resolve(r).split(path.sep).includes(c)));
if (!rutas.length) { console.log("No hay parciales ni finales con solucion.json."); process.exit(0); }

let mal = false;
for (const ruta of rutas) {
  const abs = path.resolve(ruta);
  let sol;
  try { sol = JSON.parse(fs.readFileSync(abs, "utf8")); }
  catch (e) { console.log(`✗ ${ruta}: no es un JSON válido (${e.message})`); mal = true; continue; }
  const c = soloConsignas(sol);
  const { errores } = revisar(c);
  if (errores.length) {
    console.log(`✗ ${ruta}`);
    errores.forEach((e) => console.log("    error: " + e));
    mal = true;
    continue;
  }
  const destino = path.join(path.dirname(abs), "consignas.json");
  fs.writeFileSync(destino, JSON.stringify(c, null, 1));
  console.log(`✓ ${path.relative(raiz, destino)}`);
}
process.exit(mal ? 1 : 0);
