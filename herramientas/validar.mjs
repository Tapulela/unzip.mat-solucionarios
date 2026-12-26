#!/usr/bin/env node
// Revisa archivos solucion.json (formato unzip.mat/solucion@1) sin abrir la pizarra.
//   node herramientas/validar.mjs                     → todos los de solucionarios/
//   node herramientas/validar.mjs ruta/solucion.json  → solo esos
// Errores: lo que la pizarra no puede importar. Avisos: lo que se importa pero no
// sigue el estilo de los solucionarios (ver FORMATO.md).
// Sale con código 1 si hay errores.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { formulaDeCaso, esRenglonDeValores, textoDeFormula } from "./caso-evaluado.mjs";

const FORMATO = "unzip.mat/solucion@1";
const GENERADORES = ["recta", "funcion", "tabla", "boole", "conjuntos", "venn", "relaciones", "estructuras", "combinatoria",
  "mcm", "valorAbsoluto", "inecuaciones2", "racionales", "factorizacion", "raicesC", "complejos", "razonamientos",
  "simpLogica", "simpBoole", "simpConjuntos", "plantillas"];
const COLORES = ["suma", "producto", "condicion", "caso", "a", "b", "c", "mal", "tinta", "azul", "rojo", "verde",
  "naranja", "violeta", "celeste", "gris"];
const ESTADOS = ["borrador", "revisado", "publicado"];

// El estilo que llevan todas las resoluciones (REGLAS.md, B4)
const ESTILO = {
  fuente: "normal", tam: "M", notas: true, fuenteEnunciado: "codigo", tamEnunciado: 22,
  numeracion: { ejercicio: "Ejercicio {n}:", item: "{n}.{i}" }, sangriaEnunciado: 24,
  margenes: { sup: 10, inf: 10, ext: 10, lomo: 15 }, dobleFaz: true, continuacion: true,
};

// el enunciado de un ejercicio ya trae el de su ítem («a) …» o el mismo texto)
const plano = (x) => typeof x === "string" ? x : Array.isArray(x) ? x.map(plano).join(" ")
  : x && typeof x === "object" ? (x.t ?? (x.frac ? x.frac.map(plano).join("/") : x.raiz ? plano(x.raiz) : x.sumatoria !== undefined ? "Σ" : x.productoria !== undefined ? "Π"
    : Array.isArray(x.grilla) ? x.grilla.map(plano).join(" ") : "")) : "";
const norm = (s) => s.replace(/\s+/g, " ").trim().toLowerCase();
function incluyeItem(enunciado, it) {
  const en = norm(plano(enunciado)), n = String(it.numero ?? ""), txt = norm(plano(it.enunciado)).slice(0, 20);
  return Boolean((n && en.includes(norm(n) + ")")) || (txt && en.includes(txt)));
}

// Los criterios de REGLAS.md que se pueden revisar sin mirar la hoja. Solo avisos:
// la solución se importa igual.
function reglas(sol, av) {
  const R = (s) => ` (REGLAS.md, ${s})`;
  // B4: estilo, cabecera, pie y marcadores
  const est = sol.estilo || {};
  for (const [k, v] of Object.entries(ESTILO)) {
    if (JSON.stringify(est[k]) !== JSON.stringify(v)) av("estilo." + k, `tendría que ser ${JSON.stringify(v)}` + R("B4"));
  }
  for (const k of ["cabecera", "pie"]) if (sol[k] === undefined) av(k, "falta (puede ser vacía, pero va)" + R("B4"));
  let sinMarca = 0, total = 0;
  for (const ej of sol.ejercicios || []) {
    total++; if (!ej.marcador) sinMarca++;
    for (const it of ej.items || []) { total++; if (!it.marcador) sinMarca++; }
  }
  if (sinMarca) av("marcador", `${sinMarca} de ${total} ejercicios e ítems no tienen marcador del PDF` + R("B4"));

  // B1: con bloques antes de los ítems, la consigna del ejercicio va completa (con cada ítem)
  (sol.ejercicios || []).forEach((ej, i) => {
    if (!(ej.items || []).length || !(ej.bloques || []).length) return;
    const falta = ej.items.filter((it) => !incluyeItem(ej.enunciado, it));
    if (falta.length) av(`ejercicios[${i}].enunciado`, `tiene bloques antes de los ítems: la consigna va completa al principio, también con ${falta.map((it) => `«${it.numero ?? "?"}»`).join(", ")}` + R("B1"));
  });

  // B1: tres o más ítems cortos seguidos de la consigna («a) i¹²», «b) i⁷⁷») van en una grilla
  const ITEM_CORTO = 22;
  const consignaEnGrilla = (en, donde) => {
    if (!Array.isArray(en)) return;
    let seguidos = 0;
    const cerrar = () => { if (seguidos >= 3) av(donde, `${seguidos} ítems cortos de la consigna van en un renglón { "grilla": [...] }, en columnas, no uno por renglón` + R("B1")); seguidos = 0; };
    en.forEach((x) => {
      const t = plano(x).trim();
      if (!(x && x.grilla) && /^[a-zA-Z0-9]{1,3}\)\s/.test(t) && t.length <= ITEM_CORTO) seguidos++;
      else cerrar();
    });
    cerrar();
  };
  (sol.ejercicios || []).forEach((ej, i) => consignaEnGrilla(ej.enunciado, `ejercicios[${i}].enunciado`));

  // D6: la inducción de divisibilidad o de desigualdades va en dos pasos (P(k) → P(k + 1))
  const induccionDosPasos = (x, en, donde) => {
    const txt = JSON.stringify(x.bloques || []);
    if (!/inducci[óo]n/i.test(txt + en) || !/Paso 3/.test(txt)) return;
    // «para todo n ≥ 1» es el dominio, no una desigualdad a demostrar
    const sinDominio = en.replace(/\b[nk]\s*[≥>]\s*\d+/g, "");
    if (/divisible|m[úu]ltiplo|\||[<>≤≥]/.test(sinDominio))
      av(donde, "la inducción de divisibilidad o de desigualdades va en dos pasos: «Paso 2: Probar que P(k) → P(k + 1)», sin «Paso 3»" + R("D6"));
  };
  (sol.ejercicios || []).forEach((ej, i) => {
    induccionDosPasos(ej, plano(ej.enunciado), `ejercicios[${i}]`);
    (ej.items || []).forEach((it, j) => induccionDosPasos(it, plano(ej.enunciado) + " " + plano(it.enunciado), `ejercicios[${i}].items[${j}]`));
  });

  // B2: en una inducción, el entero de P(k + 1) con prima («q′ ∈ ℤ») se confunde con el
  // inverso o el complemento (en estructuras, a′ sí es el inverso: ahí no se avisa)
  (sol.ejercicios || []).forEach((ej, i) => {
    const txt = JSON.stringify(ej.bloques || []).concat(JSON.stringify(ej.items || []));
    if (!/Hipótesis de inducción|inducci[óo]n/i.test(txt)) return;
    const m = txt.match(/(?<![\p{L}\p{N}])\p{L}[′']\s*∈\s*[ℤℕ]/u);
    if (m) av(`ejercicios[${i}]`, `«${m[0]}»: la prima se confunde con el inverso o el complemento; usar otra letra (p, q, r…)` + R("B2"));
  });

  // D3: antes de analizar la arreflexiva, la asimétrica o la atransitiva va el aviso de que
  // la propiedad correspondiente no se cumple y por eso se analiza (salvo que la consigna
  // pregunte directamente por esa propiedad)
  const PAR = { arreflexiva: "reflexiva", "asimétrica": "simétrica", atransitiva: "transitiva" };
  const avisoPrevio = (bloques, consigna, donde) => {
    if (!Array.isArray(bloques)) return;
    bloques.forEach((b, i) => {
      if (!b || typeof b !== "object") return;
      const t = b.seccion ?? b.texto;
      const m = typeof t === "string" && t.match(/^Análisis de la propiedad (arreflexiva|asimétrica|atransitiva)/);
      if (m && !new RegExp(m[1], "i").test(consigna)) {
        const prev = bloques[i - 1], pt = prev && typeof prev === "object" ? prev.texto : prev;
        const aviso = `Como la propiedad ${PAR[m[1]]} no se cumple, cabe la posibilidad de que la relación sea ${m[1]}`;
        if (typeof pt !== "string" || !pt.startsWith(aviso))
          av(`${donde}[${i}]`, `antes del análisis de la ${m[1]} va el aviso «${aviso}, por lo tanto corresponde un análisis de dicha propiedad.»` + R("D3"));
      }
      avisoPrevio(b.bloques, consigna, `${donde}[${i}].bloques`);
    });
  };
  (sol.ejercicios || []).forEach((ej, i) => {
    avisoPrevio(ej.bloques, plano(ej.enunciado), `ejercicios[${i}].bloques`);
    (ej.items || []).forEach((it, j) => avisoPrevio(it.bloques, plano(ej.enunciado) + " " + plano(it.enunciado), `ejercicios[${i}].items[${j}].bloques`));
  });

  // los textos de la resolución (no los enunciados ni los marcadores, que copian la consigna)
  const conjuntos = /conjuntos/i.test(`${sol.tema || ""} ${sol.titulo || ""} ${sol.meta?.tp || ""}`);
  const textos = (x, r, out) => {
    if (typeof x === "string") out.push([x, r]);
    else if (Array.isArray(x)) x.forEach((y, i) => textos(y, `${r}[${i}]`, out));
    else if (x && typeof x === "object") for (const [k, v] of Object.entries(x)) if (k !== "enunciado" && k !== "marcador" && k !== "op") textos(v, `${r}.${k}`, out);
    return out;
  };
  const visitar = (x, r, f) => {
    if (Array.isArray(x)) x.forEach((y, i) => visitar(y, `${r}[${i}]`, f));
    else if (x && typeof x === "object") { f(x, r); for (const [k, v] of Object.entries(x)) if (k !== "enunciado" && k !== "op") visitar(v, `${r}.${k}`, f); }
  };
  const raiz = { bloques: sol.bloques, ejercicios: sol.ejercicios };
  for (const [t, r] of textos(raiz, "", [])) {
    const donde = r.replace(/^\./, "");
    if (/irreflexiv/i.test(t)) av(donde, "se dice «arreflexiva», nunca «irreflexiva»" + R("D3"));
    // D3: la clase de equivalencia va con las dos notaciones, «[x] = K_{x}»
    for (const m of t.matchAll(/(?<!√)\[(\([^()[\]]*\)|[A-Za-z0-9]+)\](?!\s*=\s*K_\{)/g)) {
      if (m[1] === "premisas" || (t[m.index - 1] === "{" && /^\s*\//.test(t.slice(m.index + m[0].length)))) continue;
      av(donde, `clase de equivalencia «${m[0]}» sin la otra notación: escribir «${m[0]} = K_{${m[1]}}»` + R("D3"));
    }
    // D1: las leyes y propiedades se nombran, sin la fórmula genérica
    if (/^(Cuadrado de un binomio|Diferencia de cuadrados|Trinomio cuadrado perfecto|Distribuir la potencia|Módulo de un[a]? (cociente|producto|potencia))( con [^:]*)?:/.test(t) || /diferencia de cuadrados,$/.test(t))
      av(donde, "la propiedad se nombra, sin la fórmula genérica" + R("D1"));
    // D5: el teorema del consenso no se aplica directamente (en una nota para el estudiante sí se nombra)
    if (/consenso/i.test(t) && /\.nota(\[\d+\])?$/.test(r)) av(donde, "el teorema del consenso no se aplica directamente: el término se quita paso a paso (identidad, complemento, distributividad, conmutatividad y absorción total)" + R("D5"));
    if (/absorci[óo]n(?! (total|parcial))/i.test(t)) av(donde, "la absorción lleva su tipo: «absorción total» o «absorción parcial»" + R("D1, D2"));
    if (/(es|son) (una )?relaci(ón|ones) de orden(?! (amplio|estricto))|\bes de orden(?! (amplio|estricto))/.test(t))
      av(donde, "toda relación de orden lleva su tipo: «de orden amplio» o «de orden estricto»" + R("D3"));
    if (/parcial,? (y )?no (es )?(de orden |un orden )?total|no es (de orden |un orden )?total|no es total \(|total,? (y )?no (es )?(de orden |un orden )?parcial/i.test(t))
      av(donde, `parcial es la negación de total: se nombra solo el que es («orden amplio parcial»), sin «no total» (${JSON.stringify(t).slice(0, 50)})` + R("D3"));
    if (/\barriba y abajo\b|(^|\.\s|[(,]\s?)(arriba|abajo)\s*:|\b(distributiva|calcular|restar|sumar|simplificar|multiplicar|dividir) (arriba|abajo)\b/i.test(t))
      av(donde, `en una fracción se dice «numerador» y «denominador», no «arriba» y «abajo» (${JSON.stringify(t).slice(0, 50)})` + R("B2"));
    if (/\(c \+ di\) ?·? ?\(c − di\) = c² \+ d²/.test(t))
      av(donde, "el denominador del cociente va paso a paso: diferencia de cuadrados, distribuir la potencia, i² = (−1) y resolver" + R("D9"));
    // B: raíces dibujadas (la pizarra dibuja √ con su radicando en el mismo texto, y √[n] con índice)
    if (/[∛∜]/.test(t)) av(donde, `«∛» y «∜» no se dibujan: usar «√[3]…» o { "raiz": …, "indice": "3" } (${JSON.stringify(t).slice(0, 40)})` + R("B1"));
    for (const m of t.matchAll(/√/g)) {
      const resto = t.slice(m.index);
      if (!/^√(?:\[[^\]]+\])?(\((?:[^()]|\([^()]*\))*\)|[0-9]+(?:[.,][0-9]+)?|[A-Za-zΔπρ](?![A-Za-z]))/.test(resto))
        av(donde, `la raíz no se puede dibujar: el radicando tiene que ir entero en el mismo texto que «√», o usar { "raiz": [...] } (${JSON.stringify(t).slice(0, 40)})` + R("B1"));
    }
    if (/⊻ ?[a-z] ?≡ ?\(/.test(t))
      av(donde, "la disyunción excluyente se reemplaza con «a ⊻ b ≡ ¬(a ↔ b)», y después el bicondicional y el condicional" + R("D1"));
    if (/↔ ?[a-z] ?≡ ?\([a-z] ∧/.test(t))
      av(donde, "el bicondicional se reemplaza con «a ↔ b ≡ (a → b) ∧ (b → a)», y después cada condicional" + R("D1"));
    if (/(se llama|llamamos|llamando) [A-Z] =/.test(t))
      av(donde, "sin variables auxiliares: se trabaja la expresión completa (con notas arriba y tam S si es larga)" + R("D1"));
    if (conjuntos && /\.nota(\[\d+\])?$/.test(donde) && /(?<![Ll]ey(es)? de )De Morgan/.test(t))
      av(donde, "en la nota va «Ley de De Morgan», no «De Morgan» solo" + R("D2"));
  }
  visitar(raiz, "", (o, r) => {
    const donde = r.replace(/^\./, "");
    // B1: lo gris es una nota para el estudiante (salvo los avisos «(…)» y los rótulos cortos que terminan en «:»)
    if (typeof o.texto === "string" && o.color === "gris" && !/^Nota para el estudiante:/.test(o.texto)
      && !/^\(/.test(o.texto) && !/^[^.]{1,40}:$/.test(o.texto.trim()))
      av(donde, `un texto gris empieza con «Nota para el estudiante:» (${JSON.stringify(o.texto).slice(0, 40)})` + R("B1"));
    // B3: el aviso de que la consigna está mal escrita va en una nota para el estudiante
    if (typeof o.texto === "string" && /consigna (está|esta) (mal escrita|mal redactada|incompleta)/i.test(o.texto)
      && !(o.color === "gris" && /^Nota para el estudiante:/.test(o.texto)))
      av(donde, `que la consigna está mal escrita se dice en una nota para el estudiante, en gris (${JSON.stringify(o.texto).slice(0, 40)})` + R("B3"));
    // D6: en el paso k + 1 de una inducción, después de aplicar la hipótesis, se trabaja
    // solo el miembro izquierdo: el derecho (el objetivo) se copia igual en cada renglón
    if (Array.isArray(o.pasos)) {
      const h = o.pasos.findIndex((p) => p && p.marcar && /hip[óo]tesis/i.test(plano(p.marcar.texto)));
      if (h >= 0) {
        const sinMarca = (d) => plano((Array.isArray(d) ? d : [d]).filter((x) => !(x && x.marca))).replace(/\s+/g, " ").trim();
        let obj = null;
        for (let j = h + 1; j < o.pasos.length; j++) {
          const p = o.pasos[j];
          if (!p || !p.izq || (p.rel ?? "=") !== "=") continue;
          const d = sinMarca(p.der);
          if (obj === null) obj = d;
          else if (d !== obj) {
            av(`${donde}.pasos[${j}].der`, `en el paso k + 1 se trabaja solo el miembro izquierdo: el derecho queda igual (${JSON.stringify(obj).slice(0, 40)})` + R("D6"));
            break;
          }
        }
      }
    }
    // C2: el caso evaluado con algo para calcular (f(1), 1 ∗ 2, 1 + 3) lleva un renglón más
    // abajo, igual pero con los valores, antes de los V y F
    if (Array.isArray(o.pasos) && o.pasos.length > 1) {
      const r0 = plano(o.pasos[0].der), r1 = plano(o.pasos[1].der);
      const desp = r0.includes("⇒") && r0.includes("→") ? r0.slice(r0.indexOf("⇒") + 1) : "";
      if (desp && !/\/\s*0\b/.test(desp) && !r1.includes("⇒")
        && /\p{L}\(\s*[−-]?\d|[\d)]\s*[+−·∗∘]\s*[(−]*\d|\|\p{L}/u.test(desp))
        av(donde + ".pasos[1]", `en el caso evaluado, antes de los V y F va el mismo renglón con los valores calculados (${JSON.stringify(r0).slice(0, 50)})` + R("C2"));
    }
    if (!o.generador) return;
    const op = o.op || {};
    if (o.generador === "recta" && op.estilo !== "lineas") av(donde + ".op.estilo", "las rectas van con \"lineas\" (se imprimen en blanco y negro)" + R("B9"));
    if (["inecuaciones2", "racionales", "valorAbsoluto"].includes(o.generador) && op.estiloRecta !== "lineas")
      av(donde + ".op.estiloRecta", "las rectas de cada caso van con \"lineas\"" + R("B9"));
    if (o.generador === "funcion" && !["mini", "chico"].includes(op.tamano)) av(donde + ".op.tamano", "los gráficos de funciones van \"mini\" (o \"chico\")" + R("D8"));
  });
}

// opc.parte: es una parte de texto de un cuadernillo (no se pide «meta» ni «ejercicios»)
// El color de una parte de una fracción si todo lo que tiene está en un solo color
// (los espacios sueltos no cuentan); si no, null.
function colorUnico(x) {
  const cs = new Set();
  let sinColor = false;
  const ver = (y) => {
    if (y === undefined || y === null) return;
    if (Array.isArray(y)) return y.forEach(ver);
    if (typeof y === "string" || typeof y === "number") { if (String(y).trim()) sinColor = true; return; }
    if (typeof y !== "object") return;
    if (typeof y.t === "string") { if (!y.t.trim()) return; if (y.color) cs.add(y.color); else sinColor = true; return; }
    if (y.color) { cs.add(y.color); return; }
    if (y.frac) return ver(y.frac);
    if (y.raiz !== undefined) return ver(y.raiz);
    sinColor = true;
  };
  ver(x);
  return !sinColor && cs.size === 1 ? [...cs][0] : null;
}

export function revisar(sol, opc = {}) {
  const errores = [], avisos = [];
  const err = (r, m) => errores.push(`${r}: ${m}`), av = (r, m) => avisos.push(`${r}: ${m}`);
  const color = (c, r) => {
    if (c === undefined || c === null) return;
    if (!(typeof c === "string" && (COLORES.includes(c.toLowerCase()) || /^#[0-9a-f]{3,8}$/i.test(c)))) av(r, `color desconocido «${c}» (se usa el de por defecto)`);
  };
  const texto = (s, r) => {
    if (/[✓✔✗✘]/.test(s)) av(r, "las marcas ✓/✗ se dibujan: usar { \"marca\": \"ok\" } o { \"marca\": \"mal\" }");
    if (/(^|[\s(=<>])-(?=\s*[\dA-Za-z(])/.test(s)) av(r, `«-» como signo menos: usar «−» (${JSON.stringify(s).slice(0, 50)})`);
    if (/\*/.test(s)) av(r, "«*» para multiplicar: usar «·»");
    if (/\^/.test(s)) av(r, "«^» para potencias: usar superíndices (x², x³, xⁿ)");
    if (/Σ\s*[ᵢⱼₖ₀-₉]/.test(s)) av(r, `la sumatoria se dibuja: usar { "sumatoria": true, "desde": "i = 1", "hasta": "n" } y no «Σᵢ₌₁ⁿ» en un texto (${JSON.stringify(s).slice(0, 40)}) (REGLAS.md, D6)`);
    if (/Π\s*[ᵢⱼₖ₀-₉]/.test(s)) av(r, `la productoria se dibuja: usar { "productoria": true, "desde": "i = 1", "hasta": "n" } y no «Πᵢ₌₁ⁿ» en un texto (${JSON.stringify(s).slice(0, 40)}) (REGLAS.md, D6)`);
  };
  const items = (x, r) => {
    if (x === undefined || x === null) return [];
    return (Array.isArray(x) ? x : [x]).map((y, i) => item(y, Array.isArray(x) ? `${r}[${i}]` : r));
  };
  const item = (x, r) => {
    if (typeof x === "string" || typeof x === "number") { texto(String(x), r); return { t: String(x) }; }
    if (!x || typeof x !== "object") { err(r, "item inválido"); return {}; }
    color(x.color, r + ".color");
    if (typeof x.t === "string") { texto(x.t, r); return { t: x.t }; }
    if (x.frac !== undefined) {
      if (!Array.isArray(x.frac) || x.frac.length !== 2) { err(r, "«frac» tiene que ser [numerador, denominador]"); return {}; }
      items(x.frac[0], r + ".frac[0]"); items(x.frac[1], r + ".frac[1]");
      const cn = colorUnico(x.frac[0]), cd = colorUnico(x.frac[1]);
      if (cn && cn === cd && (x.color ?? "").toLowerCase() !== cn.toLowerCase())
        av(r, `el numerador y el denominador van en «${cn}»: la raya también, con "color": "${cn}" en la fracción (REGLAS.md, B5)`);
      return {};
    }
    if (x.raiz !== undefined) {
      items(x.raiz, r + ".raiz");
      if (x.indice !== undefined) texto(String(x.indice), r + ".indice");
      return {};
    }
    for (const op of ["sumatoria", "productoria"]) {
      if (x[op] === undefined) continue;
      if (x[op] !== true) err(r, `«${op}» vale true (los límites van en «desde» y «hasta»)`);
      items(x.desde, r + ".desde"); items(x.hasta, r + ".hasta");
      return {};
    }
    if (x.marca !== undefined) { if (!["ok", "mal"].includes(x.marca)) err(r, "«marca» es \"ok\" o \"mal\""); return {}; }
    if (x.sistema !== undefined) {
      if (!Array.isArray(x.sistema)) err(r, "«sistema» es una lista de filas");
      else x.sistema.forEach((f, i) => items(f, `${r}.sistema[${i}]`));
      return {};
    }
    if (x.tabla !== undefined) {
      if (!Array.isArray(x.tabla)) err(r, "«tabla» es una lista de filas");
      else x.tabla.forEach((f, i) => (Array.isArray(f) ? f : [f]).forEach((c, j) => items(c, `${r}.tabla[${i}][${j}]`)));
      const AL = ["izq", "centro", "der"];
      if (x.alinear !== undefined && !(Array.isArray(x.alinear) ? x.alinear : [x.alinear]).every((a) => AL.includes(a)))
        av(r + ".alinear", "tiene que ser \"izq\", \"centro\" o \"der\" (o una lista, una por columna)");
      if (x.columnasFijas !== undefined && !(Number.isInteger(x.columnasFijas) && x.columnasFijas >= 1))
        av(r + ".columnasFijas", "tiene que ser un número entero desde 1");
      if (x.marcas !== undefined) {
        const celda = (p) => Array.isArray(p) && p.length === 2 && p.every((n) => Number.isInteger(n) && n >= 0);
        if (!Array.isArray(x.marcas)) av(r + ".marcas", "es una lista de marcas");
        else x.marcas.forEach((m, k) => {
          if (!m || !celda(m.de) || (m.a !== undefined && !celda(m.a)))
            av(`${r}.marcas[${k}]`, "lleva «de» (y «a») como [fila, columna], desde 0");
          else if (Array.isArray(x.tabla) && [m.de, m.a || m.de].some(([f, c]) => f >= x.tabla.length || c >= (x.tabla[f] || []).length))
            av(`${r}.marcas[${k}]`, "señala una celda que no está en la tabla");
          if (m && m.forma !== undefined && !["recuadro", "diagonal"].includes(m.forma))
            av(`${r}.marcas[${k}].forma`, "es \"recuadro\" o \"diagonal\"");
        });
      }
      return {};
    }
    err(r, `no se reconoce el item ${JSON.stringify(x).slice(0, 60)}`);
    return {};
  };
  const renglon = (l, r, i, lista) => {
    if (typeof l === "string" || Array.isArray(l)) l = { der: l };
    if (!l || typeof l !== "object") { err(r, "renglón inválido"); return; }
    for (const k of Object.keys(l)) {
      if (!["izq", "rel", "der", "nota", "notaColor", "color", "caja", "llave", "rama", "marcar", "arriba", "seccion", "libre", "valores", "reemplazos", "sumar"].includes(k)) av(r, `campo desconocido «${k}» (se ignora)`);
    }
    // suma de ecuaciones (B5): en columna, con «sumar» en la segunda ecuación
    if (l.sumar !== undefined) {
      if (!(l.sumar === true || ["+", "−"].includes(l.sumar))) err(r + ".sumar", "es true (o \"+\") para sumar y \"−\" para restar");
      if (!i) err(r + ".sumar", "va en la segunda ecuación: el primer renglón del bloque es la primera");
      if (l.nota) av(r + ".sumar", "la segunda ecuación de una suma en columna no lleva nota: la suma se anuncia con un texto antes del bloque");
    }
    if (l.nota && (Array.isArray(l.nota) ? l.nota : [l.nota]).some((n) => /^\s*(sumar|restar)\b.*(ecuaci|miembro a miembro)/i.test(String(n))))
      av(r + ".nota", "dos ecuaciones se suman (o restan) en columna, con «+» y una raya: «\"sumar\": true» en la segunda ecuación (REGLAS.md, B5)");
    const der = items(l.der, r + ".der");
    const izqIts = l.izq && typeof l.izq === "object" ? items(l.izq, r + ".izq") : null;
    if (l.izq && !izqIts) texto(String(l.izq), r + ".izq");
    // un renglón con toda la igualdad en «der» («[…] = 0» con "rel": "") arranca en
    // la columna de los miembros derechos y queda corrido respecto de los otros
    if (!l.izq && !l.rama && l.valores === undefined && l.rel !== undefined && l.rel !== null && !String(l.rel).trim()
      && plano(l.der).split(" = ").length === 2 && lista.some((o) => o && o.izq && (o.rel === undefined || String(o.rel).trim()))) {
      av(r, "la igualdad está entera en «der» y el renglón queda corrido respecto de los demás: partirla en «izq», «rel» y «der» (con la llave de «marcar» en el miembro izquierdo, \"en\": \"izq\")");
    }
    if (l.nota) (Array.isArray(l.nota) ? l.nota : [l.nota]).forEach((n) => texto(String(n), r + ".nota"));
    color(l.notaColor, r + ".notaColor"); color(l.color, r + ".color");
    if (l.caja && l.caja !== true) color(l.caja, r + ".caja");
    if (l.rama && !(i > 0 && lista.slice(0, i).reverse().find((x) => !(x && x.rama))?.llave)) {
      av(r, "un renglón «rama» tiene que venir después de un renglón con «llave»");
    }
    // caso evaluado (C2): la pizarra dibuja los V/F debajo de cada parte
    if (l.valores !== undefined) {
      const vals = Array.isArray(l.valores) ? l.valores.map(String) : [];
      if (l.izq) err(r + ".valores", "el caso evaluado va sin «izq» (todo en «der», con \"rel\": \"\")");
      else if (!vals.length || vals.some((v) => v !== "V" && v !== "F")) err(r + ".valores", "es una lista de \"V\" y \"F\", uno por parte");
      else {
        const f = formulaDeCaso(textoDeFormula(l.der));
        if (!f.completa) err(r + ".valores", `no se entiende la fórmula «${textoDeFormula(l.der)}»`);
        else if (f.atomos.length !== vals.length) err(r + ".valores", `la fórmula tiene ${f.atomos.length} partes (${f.atomos.map((a) => "«" + a.texto + "»").join(", ")}) y hay ${vals.length} valores`);
      }
    }
    // los V/F alineados con espacios quedan corridos en una fuente proporcional
    if (esRenglonDeValores(l.der)) err(r, "valores V/F alineados con espacios: poner \"valores\" en el renglón del caso evaluado (C2) y la pizarra los alinea sola");
    // reemplazos: lo que se reemplaza (este renglón) y su reemplazo (el siguiente), textos de izq o der
    if (l.reemplazos !== undefined) {
      const lst = (o, enIzq) => { o = typeof o === "string" || Array.isArray(o) ? { der: o } : o || {}; const x = enIzq ? o.izq : o.der; return Array.isArray(x) ? x : x !== undefined ? [x] : []; };
      const esTexto = (x) => typeof x === "string" || (x && typeof x.t === "string");
      if (!Array.isArray(l.reemplazos)) err(r + ".reemplazos", "es una lista de { de, a, hacia: { de, a } }");
      else l.reemplazos.forEach((z, k) => {
        const rz = `${r}.reemplazos[${k}]`, sg = lista[i + 1];
        if (!sg) { err(rz, "un reemplazo va al renglón siguiente y este es el último del bloque"); return; }
        const L1 = lst(l, z.en === "izq"), L2 = lst(sg, z.hacia && z.hacia.en === "izq");
        const ok = (L, o) => o && [o.de | 0, o.a === undefined ? o.de | 0 : o.a | 0].every((j) => esTexto(L[j]));
        if (!ok(L1, z)) err(rz, "«de» y «a» tienen que ser índices de textos de este renglón");
        if (!ok(L2, z.hacia)) err(rz + ".hacia", "«de» y «a» tienen que ser índices de textos del renglón siguiente");
      });
    }
    if (l.marcar) {
      const de = l.marcar.de | 0, a = l.marcar.a === undefined ? de : l.marcar.a | 0;
      const enIzq = l.marcar.en === "izq", lstM = enIzq ? izqIts || [] : der;
      if (l.marcar.en !== undefined && !enIzq) err(r + ".marcar.en", "solo puede ser \"izq\" (sin «en», la llave va en «der»)");
      else if (!lstM[de] || !lstM[a] || lstM[de].t === undefined || lstM[a].t === undefined) err(r + ".marcar", `«de» y «a» tienen que ser índices de textos de «${enIzq ? "izq" : "der"}»${enIzq && !izqIts ? " (que tiene que ser una lista)" : ""}`);
      color(l.marcar.color, r + ".marcar.color");
    }
    if (l.arriba !== undefined) {
      if (!Array.isArray(l.arriba)) err(r + ".arriba", "es una lista de { de, a, texto, color }");
      else l.arriba.forEach((s, k) => {
        const de = s.de | 0, a = s.a === undefined ? de : s.a | 0;
        if (!der[de] || !der[a] || der[de].t === undefined || der[a].t === undefined || der[de].t === "" || der[a].t === "")
          err(`${r}.arriba[${k}]`, "«de» y «a» tienen que ser índices de textos (no vacíos) de «der»");
        if (s.texto !== undefined) texto(String(s.texto), `${r}.arriba[${k}].texto`);
        color(s.color, `${r}.arriba[${k}].color`);
      });
    }
  };
  // marcador del PDF: true, un texto (el título) o { titulo, nivel } con nivel 1 a 3
  const marcador = (m, r) => {
    if (m === undefined || m === false || m === true) return;
    if (typeof m === "string") { texto(m, r + ".marcador"); return; }
    if (!m || typeof m !== "object" || Array.isArray(m)) { err(r + ".marcador", "es true, un texto o { titulo, nivel }"); return; }
    if (m.titulo !== undefined) texto(String(m.titulo), r + ".marcador.titulo");
    if (m.nivel !== undefined && ![1, 2, 3].includes(m.nivel)) av(r + ".marcador.nivel", "tendría que ser 1, 2 o 3");
  };
  const bloques = (lista, r) => {
    if (lista === undefined) return;
    if (!Array.isArray(lista)) { err(r, "«bloques» tiene que ser una lista"); return; }
    lista.forEach((b, i) => {
      const rb = `${r}.bloques[${i}]`;
      if (typeof b === "string") { texto(b, rb); return; }
      if (!b || typeof b !== "object") { err(rb, "bloque inválido"); return; }
      if (b.salto || b.espacio) return;
      if (b.alLado !== undefined) {
        if (b.alLado !== true && b.alLado !== "centro") av(rb + ".alLado", "tendría que ser true o \"centro\"");
        else if (i === 0) av(rb + ".alLado", "va al lado del bloque anterior de la misma lista (no en el primero)");
        else if (b.seccion !== undefined) {
          // una sección va al lado de la sección anterior, y ninguna de las dos lleva secciones adentro
          const ant = lista[i - 1], conSecciones = (s) => (s.bloques || []).some((x) => x && x.seccion !== undefined);
          if (!ant || ant.seccion === undefined) av(rb + ".alLado", "una sección va al lado de la sección anterior (el bloque anterior no es una sección)");
          else if (conSecciones(ant) || conSecciones(b)) av(rb + ".alLado", "dos secciones van lado a lado solo si no tienen secciones adentro");
        }
      }
      if (b.texto !== undefined) { texto(String(b.texto), rb); color(b.color, rb + ".color"); return; }
      if (Array.isArray(b.pasos)) {
        if (b.notas !== undefined && b.notas !== "arriba") av(rb + ".notas", "tendría que ser \"arriba\" (o no ponerse: van a la derecha)");
        if (b.tam !== undefined && !TAMS.includes(b.tam)) av(rb + ".tam", `tendría que ser ${TAMS.join(", ")}`);
        // la acción se anuncia antes de hacerse: el primer renglón no lleva nota
        const r0 = b.pasos[0];
        if (r0 && typeof r0 === "object" && !Array.isArray(r0) && r0.nota)
          av(`${rb}.pasos[0].nota`, "el primer renglón no se anuncia: escribí primero la expresión sola y la acción en el renglón donde se hace");
        b.pasos.forEach((l, j) => renglon(l, `${rb}.pasos[${j}]`, j, b.pasos));
        // B5: si un miembro ya es una fracción, no se divide los dos miembros por k:
        // se multiplican por 1/k (la fracción inversa), así no queda una fracción de fracciones
        const tieneFrac = (x) => x && typeof x === "object" && (x.frac !== undefined || Object.values(x).some(tieneFrac));
        b.pasos.forEach((l, j) => {
          if (!j || !l || typeof l !== "object" || !l.nota) return;
          const n = (Array.isArray(l.nota) ? l.nota : [l.nota]).join(" ");
          const ant = b.pasos[j - 1];
          if (/^Dividir\b.*\b(los dos|ambos) miembros|^Dividir (los dos|ambos) miembros/.test(n) && ant && typeof ant === "object" && (tieneFrac(ant.izq) || tieneFrac(ant.der)))
            av(`${rb}.pasos[${j}].nota`, "un miembro es una fracción: en vez de dividir los dos miembros, se multiplican por la fracción inversa (1/k) (REGLAS.md, B5)");
        });
        return;
      }
      if (b.generador) {
        if (!GENERADORES.includes(b.generador)) err(rb, `no existe el generador «${b.generador}»`);
        if (b.partir !== undefined && typeof b.partir !== "boolean") av(rb + ".partir", "tendría que ser true o false");
        return;
      }
      if (b.seccion !== undefined) {
        texto(String(b.seccion), rb + ".seccion"); color(b.color, rb + ".color"); marcador(b.marcador, rb);
        if (!Array.isArray(b.bloques) || !b.bloques.length) av(rb, "una sección sin «bloques» queda vacía");
        bloques(b.bloques, rb);
        return;
      }
      if (b.qr !== undefined) {
        if (typeof b.qr !== "string" || !/^https?:\/\/\S+$/.test(b.qr)) err(rb + ".qr", "tiene que ser una dirección que empiece con https://");
        for (const k of ["lado", "ancho"]) if (b[k] !== undefined && !(typeof b[k] === "number" && b[k] > 0)) av(`${rb}.${k}`, "tendría que ser un número positivo");
        return;
      }
      if (b.triangulos !== undefined) {
        if (!Array.isArray(b.triangulos) || !b.triangulos.length) { err(rb + ".triangulos", "tiene que ser una lista de triángulos y textos"); return; }
        b.triangulos.forEach((t, j) => {
          const rt = `${rb}.triangulos[${j}]`;
          if (typeof t === "string") { texto(t, rt); return; }
          const a = t && t.angulos;
          if (!Array.isArray(a) || a.length !== 3 || !a.every((v) => typeof v === "number" && v > 0) || Math.abs(a[0] + a[1] + a[2] - 180) > 0.01)
            err(rt + ".angulos", "tienen que ser tres números positivos que sumen 180");
          if (t && t.nombre !== undefined) texto(String(t.nombre), rt + ".nombre");
        });
        if (b.alto !== undefined && !(typeof b.alto === "number" && b.alto > 0)) av(rb + ".alto", "tendría que ser un número positivo");
        color(b.color, rb + ".color");
        return;
      }
      err(rb, "bloque sin «texto», «pasos», «generador», «seccion», «qr», «triangulos», «salto» ni «espacio»");
    });
  };

  if (!sol || typeof sol !== "object") { err("raíz", "no es un objeto"); return { errores, avisos }; }
  if (!opc.parte && sol.formato !== FORMATO) av("formato", `tendría que ser «${FORMATO}»`);
  if (!opc.parte && !sol.titulo) av("titulo", "falta el título");
  const m = sol.meta || {};
  if (opc.parte && !sol.meta) { /* una parte de texto no tiene meta */ }
  else if (!sol.meta) av("meta", "falta «meta» (materia, institucion, anio, tp, fuente, estado)");
  else {
    for (const k of ["materia", "institucion", "anio", "tp", "fuente"]) if (!m[k]) av("meta." + k, "falta");
    if (!ESTADOS.includes(m.estado)) av("meta.estado", `tendría que ser ${ESTADOS.join(", ")}`);
  }
  for (const k of ["cabecera", "pie"]) if (sol[k] !== undefined && typeof sol[k] !== "string") err(k, "tiene que ser un texto (puede ser vacío)");
  const est = sol.estilo || {};
  const FUENTES = ["normal", "mano", "codigo"], TAMS = ["S", "M", "L", "XL"];
  if (est.fuente !== undefined && !FUENTES.includes(est.fuente)) av("estilo.fuente", `tendría que ser ${FUENTES.join(", ")}`);
  if (est.fuenteEnunciado !== undefined && !FUENTES.includes(est.fuenteEnunciado)) av("estilo.fuenteEnunciado", `tendría que ser ${FUENTES.join(", ")}`);
  if (est.tam !== undefined && !TAMS.includes(est.tam)) av("estilo.tam", `tendría que ser ${TAMS.join(", ")}`);
  if (est.tamEnunciado !== undefined && !TAMS.includes(est.tamEnunciado) && !(typeof est.tamEnunciado === "number" && est.tamEnunciado > 0))
    av("estilo.tamEnunciado", `tendría que ser ${TAMS.join(", ")} o un número`);
  if (est.continuacion !== undefined && typeof est.continuacion !== "boolean") av("estilo.continuacion", "tendría que ser true o false");
  if (est.margenes !== undefined) {
    const m = est.margenes;
    if (typeof m !== "object" || Array.isArray(m)) err("estilo.margenes", "es un objeto { sup, inf, ext, lomo } en mm");
    else for (const k of Object.keys(m)) {
      if (!["sup", "inf", "ext", "lomo"].includes(k)) av("estilo.margenes." + k, "solo valen sup, inf, ext y lomo");
      else if (!(typeof m[k] === "number" && m[k] >= 0 && m[k] <= 80)) av("estilo.margenes." + k, "tendría que ser un número de 0 a 80 (mm)");
    }
  }
  if (est.dobleFaz !== undefined && typeof est.dobleFaz !== "boolean") av("estilo.dobleFaz", "tendría que ser true o false");
  if (est.sangriaEnunciado !== undefined && est.sangriaEnunciado !== "rotulo" && !(typeof est.sangriaEnunciado === "number" && est.sangriaEnunciado >= 0))
    av("estilo.sangriaEnunciado", "tendría que ser «rotulo» o un número");
  if (est.numeracion !== undefined) {
    const nu = est.numeracion;
    if (typeof nu !== "object" || Array.isArray(nu)) err("estilo.numeracion", "es un objeto { ejercicio, item }");
    else for (const k of ["ejercicio", "item"]) if (nu[k] !== undefined && typeof nu[k] !== "string") err(`estilo.numeracion.${k}`, "tiene que ser un texto, por ejemplo «Ejercicio {n}:»");
  }
  // el enunciado: un texto o una lista de renglones (textos y expresiones con fracciones)
  const enunciado = (e, r) => {
    if (e === undefined) return;
    if (typeof e === "string") { texto(e, r + ".enunciado"); return; }
    if (!Array.isArray(e)) { err(r + ".enunciado", "es un texto o una lista de renglones (textos y expresiones)"); return; }
    e.forEach((x, k) => {
      const rk = `${r}.enunciado[${k}]`;
      if (x && typeof x === "object" && !Array.isArray(x) && x.grilla !== undefined) {
        // { grilla: [celdas], columnas? }: ítems cortos en columnas, como tabulados
        if (!Array.isArray(x.grilla) || !x.grilla.length) { err(rk + ".grilla", "es una lista de celdas (textos o expresiones)"); return; }
        if (x.columnas !== undefined && !(Number.isInteger(x.columnas) && x.columnas > 0)) err(rk + ".columnas", "es un número entero positivo");
        x.grilla.forEach((c, j) => (typeof c === "string" ? texto(c, `${rk}.grilla[${j}]`) : items(c, `${rk}.grilla[${j}]`)));
        return;
      }
      typeof x === "string" ? texto(x, rk) : items(x, rk);
    });
  };
  // bloques sueltos antes de los ejercicios (el texto de una introducción)
  if (sol.bloques !== undefined) bloques(sol.bloques, "raíz");
  if (!Array.isArray(sol.ejercicios)) { if (!opc.parte) err("ejercicios", "falta la lista de ejercicios"); }
  else sol.ejercicios.forEach((ej, i) => {
    const r = `ejercicios[${i}]`;
    if (!ej.enunciado || (Array.isArray(ej.enunciado) && !ej.enunciado.length)) av(r, "falta el enunciado");
    enunciado(ej.enunciado, r);
    marcador(ej.marcador, r);
    bloques(ej.bloques, r);
    (ej.items || []).forEach((it, j) => {
      enunciado(it.enunciado, `${r}.items[${j}]`);
      marcador(it.marcador, `${r}.items[${j}]`); bloques(it.bloques, `${r}.items[${j}]`);
      if (it.alLado !== undefined && typeof it.alLado !== "boolean") av(`${r}.items[${j}].alLado`, "tendría que ser true o false");
      if (it.alLado && j === 0) av(`${r}.items[${j}].alLado`, "el primer ítem no tiene un ítem anterior al que ponerse al lado");
    });
    if (!ej.bloques && !ej.items) av(r, "no tiene ni bloques ni ítems");
  });
  if (!opc.parte) reglas(sol, av);
  return { errores, avisos };
}

// ---------------------------------------------------------- cuadernillos
// Un cuadernillo (unzip.mat/cuadernillo@1) junta en un solo juego de hojas una
// carátula, partes de texto, un índice y los trabajos prácticos (ver FORMATO.md).
// Las partes «solucion» traen la solución adentro («solucion») o la ruta a su
// solucion.json, relativa a la carpeta del cuadernillo («ruta»).
export const FORMATO_CUADERNILLO = "unzip.mat/cuadernillo@1";
const TIPOS_PARTE = ["caratula", "texto", "indice", "solucion"];
const tipoParte = (p) => p.tipo || (p.solucion || p.ruta ? "solucion" : "texto");

// Cada trabajo práctico está una sola vez, en el banco (tps/), sin número ni
// cursada: lleva su «tema» (y «temaCabecera», si en la cabecera va otro texto).
// Lo que depende de la cursada lo pone el cuadernillo: la parte trae el «rotulo»
// («T.P. 11») y el cuadernillo, las «plantillas» del título, el subtítulo, la
// cabecera y el marcador, con {rotulo}, {tema} y {temaCabecera}. La parte puede
// cambiar cualquiera de esos textos («titulo», «subtitulo», «cabecera», «tema»,
// «temaCabecera») y agregar «bloques» antes de los de la solución (una aclaración
// que vale solo para esa cursada).
const CAMPOS_PLANTILLA = ["titulo", "subtitulo", "cabecera", "marcador"];
const CAMPOS_PARTE_SOLUCION = ["rotulo", "tema", "temaCabecera", "titulo", "subtitulo", "bloques"];

export function aplicarCursada(sol, p, plantillas = {}) {
  if (p.rotulo === undefined) return { sol, marcador: p.marcador };
  const tema = p.tema ?? sol.tema ?? "";
  const datos = { rotulo: p.rotulo, tema, temaCabecera: p.temaCabecera ?? sol.temaCabecera ?? tema };
  const llenar = (s) => s.replace(/\{(rotulo|tema|temaCabecera)\}/g, (_, k) => datos[k]);
  const texto = (k) => typeof p[k] === "string" ? llenar(p[k]) : p[k] ?? (typeof plantillas[k] === "string" ? llenar(plantillas[k]) : undefined);
  const out = { ...sol };
  for (const k of ["titulo", "subtitulo", "cabecera"]) { const v = texto(k); if (v !== undefined) out[k] = v; }
  if (Array.isArray(p.bloques) && p.bloques.length) out.bloques = [...p.bloques, ...(sol.bloques || [])];
  out.meta = { ...(sol.meta || {}), tp: p.rotulo };
  return { sol: out, marcador: texto("marcador") };
}

// ---------------------------------------------------------- solo consignas
// Cuántos renglones ocupa, más o menos, la resolución de un ejercicio o un ítem
// (sin las notas para el estudiante, que no se escriben a mano).
function renglonesResolucion(bloques) {
  let n = 0;
  const largo = (v) => typeof v === "string" ? v.length : Array.isArray(v) ? v.reduce((s, x) => s + largo(x), 0)
    : v && typeof v === "object" ? (v.t ?? "").length + largo(v.frac) + largo(v.raiz) + largo(v.der) : 0;
  const conFraccion = (v) => JSON.stringify(v ?? "").includes('"frac"');
  for (const b of bloques || []) {
    if (typeof b === "string") { n += Math.ceil(b.length / 90); continue; }
    if (!b || typeof b !== "object") continue;
    if (b.texto !== undefined) {
      if (b.color === "gris" || /^Nota para el estudiante/.test(b.texto)) continue;
      n += Math.ceil(String(b.texto).length / 90);
    } else if (Array.isArray(b.pasos)) {
      for (const r of b.pasos) n += (conFraccion(r.izq) || conFraccion(r.der)) ? 1.6 : 1;
    } else if (b.generador) {
      // lo que ocupa a mano: una tabla de verdad, una fila por valuación; un gráfico, un cuarto de hoja
      const op = b.op || {};
      n += b.generador === "tabla" ? 2 ** (Number(op.nVars) || 2) + 2
        : b.generador === "recta" ? 4
        : ["funcion", "complejos", "venn", "raicesC"].includes(b.generador) ? 12 : 9;
    }
    else if (b.triangulos) n += 5;
    else if (b.espacio) n += b.espacio;
    else if (b.seccion !== undefined) n += 1 + renglonesResolucion(b.bloques);
  }
  return n;
}

// La versión «solo consignas» de una solución: la misma cabecera y el mismo estilo,
// los enunciados de cada ejercicio e ítem y, en vez de la resolución, nada
// (espacio = false: para imprimir el examen) o un lugar en blanco para resolverlo
// a mano, de tantos renglones como la resolución por «factor», entre «min» y «max».
export function soloConsignas(sol, espacio = false) {
  const c = structuredClone(sol);
  if (typeof c.subtitulo === "string") c.subtitulo = c.subtitulo.replace(/^Resolución(?=\s|$)/, "Consignas");
  const { factor = 1, min = 4, max = 20 } = espacio || {};
  // un renglón vacío y después el espacio: un enunciado no queda solo al pie de la
  // hoja, y si lo que le sigue es solo un «espacio», la pizarra une el ítem con el
  // siguiente y el ejercicio entero se sale de la hoja
  const lugar = (bloques) => {
    if (!espacio) return [];
    const n = Math.round(Math.min(max, Math.max(min, renglonesResolucion(bloques) * factor)));
    return [{ texto: " " }, { espacio: n - 1 }];
  };
  c.ejercicios = (sol.ejercicios || []).map((ej) => {
    const e = { numero: ej.numero };
    if (ej.marcador !== undefined) e.marcador = ej.marcador;
    e.enunciado = ej.enunciado;
    // la consigna completa (B1) trae los ítems («a) …»): en las consignas solas cada
    // ítem va con su lugar para resolver, así que esos renglones no se repiten arriba
    if (Array.isArray(ej.enunciado) && (ej.items || []).length) {
      const rot = new Set(ej.items.filter((it) => incluyeItem(ej.enunciado, it)).map((it) => norm(String(it.numero ?? "")) + ")"));
      const resto = ej.enunciado.filter((r) => ![...rot].some((x) => norm(plano(r)).startsWith(x)));
      if (resto.length && resto.length < ej.enunciado.length) e.enunciado = resto.length === 1 && typeof resto[0] === "string" ? resto[0] : resto;
    }
    if (Array.isArray(ej.items) && ej.items.length) {
      e.items = ej.items.map((it) => {
        const i = { numero: it.numero };
        if (it.marcador !== undefined) i.marcador = it.marcador;
        i.enunciado = it.enunciado;
        i.bloques = lugar(it.bloques);
        return i;
      });
    } else e.bloques = lugar(ej.bloques);
    return e;
  });
  return c;
}

// el cuadernillo con cada «ruta» reemplazada por su solución, ya con los textos
// de la cursada (lo que lee la pizarra). Con «soloConsignas», cada solución queda
// solo con sus consignas y un lugar para resolverlas (ver soloConsignas).
export function completarCuadernillo(c, carpeta) {
  const { plantillas, soloConsignas: consignas, ...resto } = c;
  const espacio = consignas && (typeof consignas === "object" ? consignas : {});
  return { ...resto, partes: (c.partes || []).map((p) => {
    if (!p || typeof p !== "object" || !(p.solucion || p.ruta)) return p;
    let sol = p.solucion;
    if (!sol) {
      const abs = path.resolve(carpeta, p.ruta);
      if (!fs.existsSync(abs)) throw new Error(`No existe ${p.ruta} (desde ${carpeta})`);
      sol = JSON.parse(fs.readFileSync(abs, "utf8"));
    }
    const cursada = aplicarCursada(sol, p, plantillas);
    const parte = Object.fromEntries(Object.entries(p).filter(([k]) => k !== "ruta" && !CAMPOS_PARTE_SOLUCION.includes(k)));
    if (p.rotulo !== undefined) delete parte.cabecera; // ya está en la solución
    if (cursada.marcador !== undefined) parte.marcador = cursada.marcador;
    return { tipo: "solucion", ...parte, solucion: espacio ? soloConsignas(cursada.sol, espacio) : cursada.sol };
  }) };
}

export function revisarCuadernillo(c, carpeta) {
  const errores = [], avisos = [];
  const err = (r, m) => errores.push(`${r}: ${m}`), av = (r, m) => avisos.push(`${r}: ${m}`);
  if (!c || typeof c !== "object") { err("raíz", "no es un objeto"); return { errores, avisos }; }
  if (c.formato !== FORMATO_CUADERNILLO) av("formato", `tendría que ser «${FORMATO_CUADERNILLO}»`);
  if (!c.titulo) av("titulo", "falta el título (es el nombre de la pizarra y del PDF)");
  for (const k of ["cabecera", "pie"]) if (c[k] !== undefined && typeof c[k] !== "string") err(k, "tiene que ser un texto (puede ser vacío)");
  const est = c.estilo || {};
  if (est.partesEnImpar !== undefined && typeof est.partesEnImpar !== "boolean") av("estilo.partesEnImpar", "tendría que ser true o false");
  if (est.escala !== undefined && !(typeof est.escala === "number" && est.escala >= 0.5 && est.escala <= 1)) av("estilo.escala", "tendría que ser un número de 0.5 a 1 (0.8 = hojas al 80 %)");
  if (c.plantillas !== undefined) {
    const pl = c.plantillas;
    if (!pl || typeof pl !== "object" || Array.isArray(pl)) err("plantillas", "es un objeto { titulo, subtitulo, cabecera, marcador }");
    else for (const k of Object.keys(pl)) {
      if (!CAMPOS_PLANTILLA.includes(k)) av(`plantillas.${k}`, `campo desconocido (valen ${CAMPOS_PLANTILLA.join(", ")})`);
      else if (typeof pl[k] !== "string") err(`plantillas.${k}`, "tiene que ser un texto");
    }
  }
  const revisarMarcadores = (mk, r) => {
    if (!mk || typeof mk !== "object" || Array.isArray(mk)) { err(r, "es un objeto { ejercicio, item } con plantillas como «{rotulo}»"); return; }
    for (const k of Object.keys(mk)) {
      if (!["ejercicio", "item"].includes(k) || typeof mk[k] !== "string") err(r + "." + k, "solo valen «ejercicio» e «item», con un texto");
    }
  };
  if (c.marcadores !== undefined) revisarMarcadores(c.marcadores, "marcadores");
  if (!Array.isArray(c.partes) || !c.partes.length) { err("partes", "falta la lista de partes"); return { errores, avisos }; }
  let indices = 0;
  const rutasVistas = new Map();
  c.partes.forEach((p, i) => {
    const r = `partes[${i}]`;
    if (!p || typeof p !== "object") { err(r, "parte inválida"); return; }
    const tipo = tipoParte(p);
    if (!TIPOS_PARTE.includes(tipo)) { err(r + ".tipo", `tiene que ser ${TIPOS_PARTE.join(", ")}`); return; }
    if (p.cabecera !== undefined && typeof p.cabecera !== "string") err(r + ".cabecera", "tiene que ser un texto");
    if (p.marcador !== undefined && typeof p.marcador !== "boolean" && typeof p.marcador !== "string") err(r + ".marcador", "es true, false o un texto");
    if (p.nivel !== undefined && ![1, 2].includes(p.nivel)) err(r + ".nivel", "tiene que ser 1 o 2");
    for (const k of ["enIndice", "sinCabecera", "impar"]) if (p[k] !== undefined && typeof p[k] !== "boolean") av(`${r}.${k}`, "tendría que ser true o false");
    if (tipo === "caratula") {
      if (!p.titulo) av(r, "una carátula sin título");
      if (p.lineas !== undefined && !Array.isArray(p.lineas)) err(r + ".lineas", "es una lista de textos");
      return;
    }
    if (tipo === "indice") {
      indices++;
      if (p.niveles !== undefined && ![1, 2, 3, 4, 5].includes(p.niveles)) av(r + ".niveles", "tendría que ser de 1 a 5");
      if (p.soloEjercicios !== undefined && typeof p.soloEjercicios !== "boolean") av(r + ".soloEjercicios", "tendría que ser true o false");
      if (p.soloEjercicios && p.niveles !== undefined) av(r + ".niveles", "con «soloEjercicios» no se usa");
      return;
    }
    if (tipo === "texto") {
      if (!p.titulo) av(r, "una parte sin título no tiene marcador ni entrada en el índice");
      const v = revisar({ titulo: p.titulo, bloques: p.bloques || [], estilo: est }, { parte: true });
      v.errores.forEach((e) => errores.push(`${r}.${e}`)); v.avisos.forEach((a) => avisos.push(`${r}.${a}`));
      return;
    }
    let sol = p.solucion;
    if (!sol && p.ruta) {
      const abs = path.resolve(carpeta || ".", p.ruta);
      if (!fs.existsSync(abs)) { err(r + ".ruta", `no existe ${p.ruta}`); return; }
      try { sol = JSON.parse(fs.readFileSync(abs, "utf8")); } catch (e) { err(r + ".ruta", `${p.ruta} no es un JSON válido`); return; }
    }
    if (!sol) { err(r, "falta «solucion» o «ruta»"); return; }
    if (p.ruta) {
      const abs = path.resolve(carpeta || ".", p.ruta);
      if (rutasVistas.has(abs)) av(r + ".ruta", `el mismo trabajo práctico ya está en ${rutasVistas.get(abs)}`);
      else rutasVistas.set(abs, r);
    }
    for (const k of ["rotulo", "tema", "temaCabecera", "titulo", "subtitulo"]) if (p[k] !== undefined && typeof p[k] !== "string") err(`${r}.${k}`, "tiene que ser un texto");
    if (p.bloques !== undefined && !Array.isArray(p.bloques)) err(r + ".bloques", "es una lista de bloques");
    else if (p.bloques) {
      const v = revisar({ titulo: "-", bloques: p.bloques, estilo: est }, { parte: true });
      v.errores.forEach((e) => errores.push(`${r}.${e}`)); v.avisos.forEach((a) => avisos.push(`${r}.${a}`));
    }
    if (p.rotulo !== undefined && !(p.tema ?? sol.tema)) av(r, "la solución no tiene «tema» (las plantillas lo usan)");
    if (p.rotulo === undefined && (p.tema || p.temaCabecera || p.titulo || p.subtitulo)) av(r, "«tema», «titulo» y «subtitulo» de la parte solo se usan con «rotulo»");
    if (p.marcadores !== undefined) revisarMarcadores(p.marcadores, r + ".marcadores");
    // los avisos de estilo de cada trabajo práctico salen al validar su solucion.json
    revisar(sol).errores.forEach((e) => errores.push(`${r}.solucion.${e}`));
  });
  if (indices > 1) av("partes", "hay más de un índice");
  return { errores, avisos };
}

export function buscar(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const d of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, d.name);
    if (d.isDirectory()) out.push(...buscar(p));
    else if (d.name === "solucion.json" || /^cuadernillo(-[\w-]+)?\.json$/.test(d.name)) out.push(p);
  }
  return out;
}

export const GENERADORES_VALIDOS = GENERADORES;

// un enunciado en una línea (las fracciones dibujadas como a/b), como lo escribe
// la pizarra en los marcadores
const textoPlano = (x) => {
  if (x === null || x === undefined) return "";
  if (typeof x === "string" || typeof x === "number") return String(x);
  if (Array.isArray(x)) return x.map(textoPlano).join("");
  if (typeof x.t === "string") return x.t;
  const envolver = (s) => (s = s.trim(), /^[\w.,²³¹⁰⁴-⁹₀-₉′]+$/.test(s) ? s : `(${s})`);
  if (Array.isArray(x.frac)) return envolver(textoPlano(x.frac[0])) + "/" + envolver(textoPlano(x.frac[1]));
  if (x.raiz !== undefined) return "√" + envolver(textoPlano(x.raiz));
  if (x.sumatoria !== undefined || x.productoria !== undefined)
    return (x.sumatoria !== undefined ? "Σ" : "Π") + "(" + textoPlano(x.desde) + " → " + textoPlano(x.hasta) + ") ";
  if (Array.isArray(x.sistema)) return x.sistema.map(textoPlano).join("; ");
  if (Array.isArray(x.grilla)) return x.grilla.map(textoPlano).join("   ");
  return "";
};
export const enunciadoPlano = (e) => (Array.isArray(e) ? e.map((r) => (typeof r === "string" ? r : textoPlano(r))).join("\n") : String(e || ""));

// los enunciados de los ejercicios y de los ítems, sin espacios de más: dos
// trabajos prácticos con la misma huella son el mismo
export function huellaEnunciado(sol) {
  if (!Array.isArray(sol?.ejercicios) || !sol.ejercicios.length) return "";
  return sol.ejercicios.map((e) => [enunciadoPlano(e.enunciado), ...(e.items || []).map((it) => enunciadoPlano(it.enunciado))].join("\n"))
    .join("\n\n").replace(/\s+/g, " ").trim();
}

// solo cuando se ejecuta como programa (no cuando lo importa el servidor MCP)
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
  const rutas = process.argv.slice(2).length ? process.argv.slice(2) : buscar(path.join(raiz, "solucionarios"));
  let hayErrores = false;
  const enunciados = new Map(); // trabajos prácticos repetidos: tiene que haber una sola copia
  for (const ruta of rutas) {
    let sol;
    try { sol = JSON.parse(fs.readFileSync(ruta, "utf8")); }
    catch (e) { console.log(`✗ ${ruta}\n    error: no es un JSON válido (${e.message})`); hayErrores = true; continue; }
    const { errores, avisos } = Array.isArray(sol.partes) ? revisarCuadernillo(sol, path.dirname(path.resolve(ruta))) : revisar(sol);
    if (!Array.isArray(sol.partes)) {
      if (path.resolve(ruta).split(path.sep).includes("tps") && !sol.tema) avisos.push("tema: falta (un trabajo práctico del banco lo necesita para el título y la cabecera de cada cursada)");
      const firma = huellaEnunciado(sol);
      if (firma && enunciados.has(firma)) avisos.push(`tiene el mismo enunciado que ${enunciados.get(firma)}: tendría que haber una sola copia (ver FORMATO.md, «Banco de trabajos prácticos»)`);
      else if (firma) enunciados.set(firma, ruta);
    }
    console.log(`${errores.length ? "✗" : "✓"} ${ruta}${avisos.length ? ` (${avisos.length} avisos)` : ""}`);
    errores.forEach((e) => console.log("    error: " + e));
    avisos.forEach((a) => console.log("    aviso: " + a));
    if (errores.length) hayErrores = true;
  }
  if (!rutas.length) console.log("No hay archivos solucion.json para revisar.");
  process.exit(hayErrores ? 1 : 0);
}
