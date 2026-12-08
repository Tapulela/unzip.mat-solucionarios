// Caso evaluado (C2 de REGLAS.md): un renglón de pasos con "valores" lleva la
// fórmula con los valores reemplazados y la pizarra dibuja sola, debajo, el
// valor de cada parte y de cada conector. Esta es la misma lectura de la
// fórmula que hace la pizarra (app/solucionario.js, formulaDeCaso), para
// validar sin abrirla y para migrar los renglones V/F alineados con espacios.
const CONECTORES = { "∧": 2, "∨": 2, "→": 1, "↔": 1 };

export function formulaDeCaso(s) {
  let ini = s.lastIndexOf("⇒");
  ini = ini < 0 ? 0 : ini + 1;
  while (s[ini] === " ") ini++;
  const atomos = [];
  let pos = ini;
  const cierre = (i) => {
    const abre = s[i], cierra = abre === "(" ? ")" : abre === "[" ? "]" : "}";
    let prof = 0;
    for (let k = i; k < s.length; k++) {
      if (s[k] === abre) prof++;
      else if (s[k] === cierra && !--prof) return k;
    }
    return -1;
  };
  const tieneConector = (a, b) => {
    let prof = 0;
    for (let k = a; k < b; k++) {
      if ("([{".includes(s[k])) prof++;
      else if (")]}".includes(s[k])) prof--;
      else if (!prof && CONECTORES[s[k]]) return true;
    }
    return false;
  };
  const blancos = () => { while (s[pos] === " ") pos++; };
  const operando = (fin) => {
    blancos();
    if ("([".includes(s[pos])) {
      const c = cierre(pos);
      if (c > 0 && c <= fin && tieneConector(pos + 1, c)) {
        pos++;
        const n = expresion(c);
        pos = c + 1;
        return n;
      }
    }
    const a = pos;
    let prof = 0;
    while (pos < fin) {
      const ch = s[pos];
      if ("([{".includes(ch)) prof++;
      else if (")]}".includes(ch)) prof--;
      else if (!prof && CONECTORES[ch]) break;
      pos++;
    }
    let b = pos;
    while (b > a && s[b - 1] === " ") b--;
    const at = { atomo: atomos.length, a, b, texto: s.slice(a, b) };
    atomos.push(at);
    return at;
  };
  const expresion = (fin) => {
    const ops = [operando(fin)], cons = [];
    for (;;) {
      blancos();
      if (pos >= fin || !CONECTORES[s[pos]]) break;
      cons.push({ c: s[pos], x: pos }); pos++;
      ops.push(operando(fin));
    }
    for (const nivel of [2, 1]) {
      for (let k = 0; k < cons.length; k++) {
        if (CONECTORES[cons[k].c] !== nivel) continue;
        ops.splice(k, 2, { con: cons[k].c, x: cons[k].x, i: ops[k], d: ops[k + 1] });
        cons.splice(k, 1); k--;
      }
    }
    return ops[0];
  };
  const raiz = expresion(s.length);
  return { raiz, atomos, completa: pos >= s.length && atomos.every((a) => a.b > a.a) };
}

export function valorDeCaso(raiz, vals) {
  const v = (n) => {
    if (n.atomo !== undefined) return vals[n.atomo] === "V";
    const i = v(n.i), d = v(n.d);
    return n.con === "∧" ? i && d : n.con === "∨" ? i || d : n.con === "→" ? !i || d : i === d;
  };
  return v(raiz);
}

// un renglón de valores alineado a mano: solo espacios, V, F y conectores
export function esRenglonDeValores(der) {
  const its = Array.isArray(der) ? der : [der];
  if (!its.length) return false;
  let txt = "";
  for (const it of its) {
    if (typeof it === "string") txt += it;
    else if (it && typeof it === "object" && typeof it.t === "string" && Object.keys(it).every((k) => k === "t" || k === "color")) txt += it.t;
    else return false;
  }
  return /[VF]/.test(txt) && /^[\sVF∧∨→↔]+$/.test(txt) && /^\s{2,}/.test(txt);
}

export function textoDeValores(der) {
  return (Array.isArray(der) ? der : [der]).map((it) => (typeof it === "string" ? it : it.t)).join("");
}

// el renglón del caso como texto: cada item que no es texto (una fracción)
// cuenta como un carácter de la parte en la que está
export function textoDeFormula(der) {
  if (typeof der === "string") return der;
  if (!Array.isArray(der)) der = [der];
  return der.map((it) => (typeof it === "string" ? it : it && typeof it.t === "string" ? it.t : "")).join("");
}
