#!/usr/bin/env node
// Arma los bancos de preguntas de cada materia: lee los solucion.json de parciales/ y
// de finales/ y escribe banco/parciales.md y banco/finales.md, con los ejercicios
// agrupados por tema.
//   node herramientas/armar-banco.mjs
// Los temas se anotan en el solucion.json: "temas": ["combinatoria"] en un ejercicio o
// en un ítem (los del ítem reemplazan a los del ejercicio). Los temas válidos y su
// orden están en temas.json, en la carpeta de la materia. Los .md se generan: no se
// editan a mano.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buscar, enunciadoPlano } from "./validar.mjs";

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const base = path.join(raiz, "solucionarios");
const carpetas = (d) => fs.readdirSync(d, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => path.join(d, e.name));
const materias = carpetas(base).flatMap(carpetas).filter((d) => fs.existsSync(path.join(d, "temas.json")));
const enlace = (p) => p.split(path.sep).join("/").split("/").map(encodeURIComponent).join("/");
const md = (e) => enunciadoPlano(e).replace(/\s+/g, " ").trim().replace(/[\\*_|<>`[\]]/g, "\\$&");

let mal = false;
const error = (m) => { console.log("✗ " + m); mal = true; };

// tema → los ejercicios de ese tema, cada uno con los ítems que le corresponden
function preguntas(carpeta, temas) {
  const porTema = new Map(temas.map((t) => [t.id, []]));
  const rutas = buscar(carpeta).filter((r) => path.basename(r) === "solucion.json").sort().reverse();
  let total = 0;
  for (const ruta of rutas) {
    const sol = JSON.parse(fs.readFileSync(ruta, "utf8"));
    const rel = path.relative(raiz, ruta);
    sol.ejercicios.forEach((ej, n) => {
      total++;
      const num = ej.numero ?? n + 1;
      const items = ej.items || [];
      const suyos = new Map(); // tema → ítems
      const anotar = (lista, item, donde) => {
        if (!Array.isArray(lista) || !lista.length) return error(`${rel}: ${donde} no tiene temas`);
        for (const t of lista) {
          if (!porTema.has(t)) { error(`${rel}: ${donde}: el tema «${t}» no está en temas.json`); continue; }
          if (!suyos.has(t)) suyos.set(t, []);
          if (item) suyos.get(t).push(item);
        }
      };
      if (items.length) items.forEach((it, i) => anotar(it.temas || ej.temas, { ...it, numero: it.numero ?? "abcdefghijklmnopqrstuvwxyz"[i] }, `${num}.${it.numero ?? i + 1}`));
      else anotar(ej.temas, null, `ejercicio ${num}`);
      for (const [t, its] of suyos) porTema.get(t).push({ num, ej, items: its, ruta, sol });
    });
  }
  return { porTema, examenes: rutas.length, total };
}

for (const dir of materias) {
  const { materia, institucion, temas } = JSON.parse(fs.readFileSync(path.join(dir, "temas.json"), "utf8"));
  const destino = path.join(dir, "banco");
  const salidas = [["parciales", "parciales"], ["finales", "finales"]].map(([tipo, nombre]) => {
    const { porTema, examenes, total } = preguntas(path.join(dir, tipo), temas);
    const l = [
      `# Banco de preguntas de ${nombre} — ${materia} (${institucion})`, "",
      "<!-- Se genera con node herramientas/armar-banco.mjs: no se edita a mano. -->", "",
    ];
    if (!examenes) l.push("Todavía no hay exámenes cargados.");
    else {
      l.push(`Exámenes: ${examenes}. Ejercicios: ${total}. Un ejercicio que junta varios temas aparece en cada uno.`, "", "| Tema | Ejercicios |", "|---|---|");
      const conAlgo = temas.map((t, i) => ({ ...t, lista: porTema.get(t.id), ancla: `tema-${t.id}` })).filter((t) => t.lista.length);
      for (const t of conAlgo) l.push(`| [${t.nombre}](#${t.ancla}) | ${t.lista.length} |`);
      const faltan = temas.filter((t) => !porTema.get(t.id).length);
      if (faltan.length) l.push("", `Todavía sin ejercicios: ${faltan.map((t) => t.nombre).join(", ")}.`);
      for (const t of conAlgo) {
        l.push("", `<a id="${t.ancla}"></a>`, "", `## ${t.nombre}`);
        for (const { num, ej, items, ruta, sol } of t.lista) {
          const detalle = String(sol.subtitulo || "").replace(/^Resolución\s*·?\s*/, "");
          const rel = enlace(path.relative(destino, ruta));
          l.push("", `### ${sol.tema} · ${detalle} · Ejercicio ${num}`, "", md(ej.enunciado));
          if (items.length) l.push("", ...items.map((it) => `- **${num}.${it.numero}** ${md(it.enunciado)}`));
          const otros = [...new Set([ej.temas || [], ...items.map((i) => i.temas || [])].flat())].filter((x) => x !== t.id);
          // solo se nombran los otros temas de lo que se muestra acá
          const vistos = items.length ? new Set(items.flatMap((i) => i.temas || ej.temas || [])) : new Set(ej.temas);
          const tambien = otros.filter((x) => vistos.has(x)).map((x) => temas.find((y) => y.id === x)?.nombre ?? x);
          l.push("", `${tambien.length ? `También: ${tambien.join(", ")}. ` : ""}[Resolución](${rel})`);
        }
      }
    }
    return [path.join(destino, `${tipo}.md`), l.join("\n") + "\n", `${examenes} exámenes, ${total} ejercicios`];
  });
  if (mal) continue;
  fs.mkdirSync(destino, { recursive: true });
  for (const [ruta, texto, cuenta] of salidas) {
    fs.writeFileSync(ruta, texto);
    console.log(`✓ ${path.relative(raiz, ruta)} (${cuenta})`);
  }
}
process.exit(mal ? 1 : 0);
