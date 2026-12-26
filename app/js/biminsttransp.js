/* =====================================================================
 * biminsttransp.js — a CURVA DE TRANSPOSIÇÃO soldável (água fria): a regra de "cabe ou não cabe". Motor PURO, ES5, Node-testável.
 * Global: HidTransp.
 *
 * POR QUE (06/11/2026, pedido do Rogério): "existe a curva de transposição, para tubo de água fria, tubo marrom. Quando houver
 * interferência, você coloca uma curva de transposição; dá para passar um tubo pelo outro sem interferência." Até aqui o Traçar
 * automaticamente desviava (zigue-zague) e a peça nunca saía. Esta regra é a única verdade para os três usos: o motor do traçado
 * (js/hidrota.js, o A* escolhe a mais barata entre a peça e o desvio), a inserção à mão (js/biminstcolocar.js) e o aviso da tela.
 *
 * FONTE DA MEDIDA: Amanco Wavin, FT de água fria soldável FTC000001 (rev. Out/2025), pág. 17, "Curva de Transposição" (A, B, D, R
 * por DN) — lida no desenho da própria ficha e gravada em js/biminstgeodados.js (conexoes.pvc_soldavel.curva_transposicao) pelo
 * tools/gerar-hidgeo-dados.js. A LEITURA: A = meio comprimento (o desenho marca A dos dois lados, da face da bolsa ao centro) ⇒ a
 * peça mede 2·A de ponta a ponta; D = DE do tubo; B = Ø externo da bolsa; R = raio do arco central (a curva de baixo, sobre o
 * tubo cruzado).
 *   ⚠ O desenho marca a letra C (altura total do arco) mas a tabela NÃO traz o valor. A folga sob o arco é a do RAIO lido (R): o tubo cruzado tem
 *   DE ≤ D (a peça transpõe tubo do diâmetro dela) e DE ≤ 2·R. Até 26/12/2026 havia um teto de DE 20 mm em qualquer DN; o RT pediu a curva
 *   no cruzamento de dois tubos Ø25 (pedido 161) e o R de 16,5 mm da peça de 25 comporta o raio de 12,5 mm do tubo.
 *
 * ESCOPO: água fria e quente. PVC soldável DN 20, 25 e 32 (Amanco) e CPVC DN 15 e 22 (Tigre Aquatherm, FT out/2025 pág. 14). A peça de PPR (Amanco 92349…92351) NÃO
 * entra: o manual só cota o comprimento (390 mm), sem o raio do arco — não dá para afirmar que o outro tubo passa.
 * O CRUZAMENTO É EM 3D (pedido 161): o arco sai na normal dos dois tubos — para cima ou para baixo no piso e no forro, para um lado ou outro na parede.
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arquivo) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arquivo); } catch (e) {} }
    return null;
  }
  var MM = 1 / 1000;
  var TIPO = "curva_transposicao", MATERIAL = "pvc_soldavel";
  /* os DN que têm a peça na ficha, por material */
  var DN_PERMITIDOS = [20, 25, 32], DNS = { pvc_soldavel: DN_PERMITIDOS, cpvc: [15, 22] };   // hid:ok os DN das fichas, não é norma
  var AGUA = { agua_fria: 1, agua_quente: 1 };
  /* TOL_COS: o "a 90°" do traçado automático (± ~5°); TOL_COTA: mesma altura ± 5 mm — tolerâncias de GEOMETRIA, não de norma */
  var TOL_COS = 0.087, TOL_COTA = 0.005, FIM_TUBO = 0.02, EPS = 1e-9, EPS_DEN = 1e-12, SENO_MIN = 0.17, TOCA = 0.0005;   // hid:ok geometria: tubos quase paralelos (10°) não se cruzam; meio milímetro de folga já não toca

  function num(v, d) { if (v === null || v === undefined || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function ficha(dn, material) {
    material = material || MATERIAL;
    var GD = dep("HidGeoDados", "./biminstgeodados.js"), c = GD && GD.conexoes && GD.conexoes[material] && GD.conexoes[material][TIPO];
    return c ? (c[String(dn)] || null) : null;
  }
  /* a regra da peça no DN (m / mm); null = a peça não serve a este DN (fora do escopo ou fora do catálogo) */
  function regra(dn, material) {
    dn = Number(dn); material = material || MATERIAL;
    var f = ficha(dn, material);
    if (!f || !DNS[material] || DNS[material].indexOf(dn) < 0 || !(f.A > 0) || !(f.D > 0) || !(f.R > 0)) return null;
    return { dn: dn, tipo: TIPO, material: material, raio: f.R * MM, meioDe: f.D / 2,
             A: f.A * MM,                                  /* m: da face da bolsa ao centro — a reta livre que cada lado precisa */
             L: (f.L != null ? f.L : 2 * f.A) * MM,        /* m: comprimento total */
             deMaxCruzado: Math.min(f.D, 2 * f.R),         /* mm: o maior DE de tubo que passa sob o arco (ver o cabeçalho) */
             hArco: (f.R + f.D / 2) * MM,                  /* m: a crista acima do eixo (R + D/2) — só o desenho 3D */
             codigo: f.codigo || null,
             fonte: material === "cpvc" ? "Tigre, FT Aquatherm (out/2025) pág. " + f.pag + ": A " + f.A + ", DE " + f.D + ", R " + f.R + " mm; altura do arco não tabelada (pendente)" : "Amanco Wavin FT FTC000001 (rev. Out/2025) pág. " + f.pag + ": A " + f.A + ", B " + f.od + ", D " + f.D + ", R " + f.R + " mm; altura C do arco não tabelada (pendente)" };
  }

  function cm(m) { return Math.round(m * 1000) / 10; }   // hid:ok formatação do texto: metros → centímetros com uma casa
  function graus(c) { return Math.round(Math.acos(Math.min(1, Math.max(0, num(c, 1)))) * 180 / Math.PI); }   // hid:ok formatação do texto: |cos| → graus
  /* o cruzamento EM PLANTA de dois tubos retos (x, z; cotas y): { x, z, sa, sb (m, ao longo de cada um a partir de p1), cos (|cos| do ângulo
     entre as direções), dy (cota de b − a no ponto) } ou null (paralelos, ou não se cruzam longe das pontas) */
  function cruzamento(a, b) {
    var dax = a.p2.x - a.p1.x, daz = a.p2.z - a.p1.z, dbx = b.p2.x - b.p1.x, dbz = b.p2.z - b.p1.z;
    var La = Math.sqrt(dax * dax + daz * daz), Lb = Math.sqrt(dbx * dbx + dbz * dbz);
    if (!(La > EPS) || !(Lb > EPS)) return null;
    var den = dax * dbz - daz * dbx;
    if (Math.abs(den) < EPS_DEN) return null;
    var wx = b.p1.x - a.p1.x, wz = b.p1.z - a.p1.z;
    var ta = (wx * dbz - wz * dbx) / den, tb = (wx * daz - wz * dax) / den;
    var sa = ta * La, sb = tb * Lb;
    if (sa < FIM_TUBO || sa > La - FIM_TUBO || sb < FIM_TUBO || sb > Lb - FIM_TUBO) return null;   /* na ponta é junção, não cruzamento */
    var ya = a.p1.y + (a.p2.y - a.p1.y) * ta, yb = b.p1.y + (b.p2.y - b.p1.y) * tb;
    return { x: a.p1.x + dax * ta, z: a.p1.z + daz * ta, sa: sa, sb: sb, La: La, Lb: Lb, cos: Math.abs((dax * dbx + daz * dbz) / (La * Lb)), dy: yb - ya, ya: ya };
  }

  /* o DE (mm) do tubo: no PVC soldável o DN já é o DE; no CPVC, no PPR e no cobre vem da tabela do tubo */
  function deDe(t) {
    if (t.material === MATERIAL) return num(t.dn, 0);
    var G = dep("HidGeo", "./biminstgeo.js"), c = null; try { c = G && G.cotasTubo ? G.cotasTubo(t.material, t.dn) : null; } catch (e) { c = null; }
    return c && c.de > 0 ? c.de : num(t.dn, 0);
  }
  /* o cruzamento EM 3D de dois tubos retos: { P (no eixo de a), sa, sb (m, a partir de p1), n (normal dos dois, a direção do arco), dist (m, de a para b ao longo de n), seno, toca }
     ou null (paralelos, ou não se cruzam longe das pontas). n aponta para cima quando dá; na parede, para o lado de x (ou z) crescente. */
  function cruzamento3(a, b) {
    var A = { x: a.p2.x - a.p1.x, y: a.p2.y - a.p1.y, z: a.p2.z - a.p1.z }, B = { x: b.p2.x - b.p1.x, y: b.p2.y - b.p1.y, z: b.p2.z - b.p1.z };
    var La = Math.sqrt(A.x * A.x + A.y * A.y + A.z * A.z), Lb = Math.sqrt(B.x * B.x + B.y * B.y + B.z * B.z); if (!(La > EPS) || !(Lb > EPS)) return null;
    A = { x: A.x / La, y: A.y / La, z: A.z / La }; B = { x: B.x / Lb, y: B.y / Lb, z: B.z / Lb };
    var n = { x: A.y * B.z - A.z * B.y, y: A.z * B.x - A.x * B.z, z: A.x * B.y - A.y * B.x }, s = Math.sqrt(n.x * n.x + n.y * n.y + n.z * n.z); if (s < SENO_MIN) return null;
    n = { x: n.x / s, y: n.y / s, z: n.z / s };
    var maior = Math.abs(n.y) > SENO_MIN ? n.y : (Math.abs(n.x) > SENO_MIN ? n.x : n.z); if (maior < 0) n = { x: -n.x, y: -n.y, z: -n.z };
    var w = { x: b.p1.x - a.p1.x, y: b.p1.y - a.p1.y, z: b.p1.z - a.p1.z }, c = A.x * B.x + A.y * B.y + A.z * B.z, wa = w.x * A.x + w.y * A.y + w.z * A.z, wb = w.x * B.x + w.y * B.y + w.z * B.z;
    var sa = (wa - c * wb) / (s * s), sb = (c * wa - wb) / (s * s);
    if (sa < FIM_TUBO || sa > La - FIM_TUBO || sb < FIM_TUBO || sb > Lb - FIM_TUBO) return null;   /* na ponta é junção, não cruzamento */
    var dist = w.x * n.x + w.y * n.y + w.z * n.z;
    return { P: { x: a.p1.x + A.x * sa, y: a.p1.y + A.y * sa, z: a.p1.z + A.z * sa }, sa: sa, sb: sb, La: La, Lb: Lb, n: n, dist: dist, seno: s, cos: Math.abs(c), toca: Math.abs(dist) < (deDe(a) + deDe(b)) / 2 * MM - TOCA };
  }
  /* a curva em `t` por cima de `outro`: lado +1 = na direção de n, −1 = a contrária; sem lado, a que foge do outro tubo (na mesma altura, para cima)
     → { ok, motivo, regra, P, sa, lado, dir } */
  function par(trechos, t, outro, o) {
    o = o || {}; var cr = cruzamento3(t, outro);
    if (!cr) return { ok: false, motivo: "os tubos " + t.id + " e " + outro.id + " não se cruzam (ou o cruzamento fica na ponta de um deles).", regra: regra(t.dn, t.material) };
    var lado = o.lado ? (o.lado < 0 ? -1 : 1) : (cr.dist > EPS + MM ? -1 : 1), rl = retaLivre(trechos, t, cr.sa, o.tol);
    var av = avaliar({ sistema: t.sistema, material: t.material, dn: t.dn, cruzadoSistema: outro.sistema, cruzadoDn: deDe(outro), cos: cr.cos, dy: lado * cr.dist, retaAntes: rl.antes, retaDepois: rl.depois, margem: o.margem });
    return { ok: av.ok, motivo: av.motivo, regra: av.regra, P: cr.P, sa: cr.sa, lado: lado, dir: { x: cr.n.x * lado, y: cr.n.y * lado, z: cr.n.z * lado }, cr: cr };
  }

  /* os pontos (m, ao longo do tubo `t` a partir de p1) onde ele tem NÓ: as duas pontas e toda ponta de OUTRO tubo do mesmo sistema que cai no
     eixo dele (derivação). `tol` = a tolerância de ponta do motor (BimInst.TOL). */
  function nosNoEixo(trechos, t, tol) {
    var ux = t.p2.x - t.p1.x, uy = t.p2.y - t.p1.y, uz = t.p2.z - t.p1.z, L = Math.sqrt(ux * ux + uy * uy + uz * uz), out = [0, L];
    if (!(L > EPS)) return out;
    ux /= L; uy /= L; uz /= L; tol = num(tol, FIM_TUBO);   /* a tolerância de ponta do motor (BimInst.TOL), 2 cm */
    (trechos || []).forEach(function (o) {
      if (!o || o.id === t.id || o.sistema !== t.sistema) return;
      [o.p1, o.p2].forEach(function (p) {
        var s = (p.x - t.p1.x) * ux + (p.y - t.p1.y) * uy + (p.z - t.p1.z) * uz;
        if (s <= tol || s >= L - tol) return;
        var qx = t.p1.x + ux * s - p.x, qy = t.p1.y + uy * s - p.y, qz = t.p1.z + uz * s - p.z;
        if (Math.sqrt(qx * qx + qy * qy + qz * qz) <= tol) out.push(s);
      });
    });
    return out.sort(function (a, b) { return a - b; });
  }
  /* a reta livre (m) de cada lado do ponto s do tubo: até o nó mais perto */
  function retaLivre(trechos, t, s, tol) {
    var ns = nosNoEixo(trechos, t, tol), antes = s, depois = Infinity;
    ns.forEach(function (n) { if (n <= s + EPS) antes = Math.min(antes, s - n); else depois = Math.min(depois, n - s); });
    return { antes: antes, depois: depois };
  }

  /* CABE? c = { sistema, material, dn (do tubo que transpõe), cruzadoSistema, cruzadoDn (mm), cos, dy (m), retaAntes, retaDepois (m), margem (m: a folga de nó do motor) }
     → { ok, motivo (PT-BR, curto, o porquê), regra } */
  function avaliar(c) {
    c = c || {};
    var mat = c.material, R = regra(c.dn, mat), dns = DNS[mat];
    function nao(m) { return { ok: false, motivo: m, regra: R }; }
    if (!AGUA[c.sistema]) return nao("a curva de transposição é de água fria e quente; este tubo não é.");
    if (!dns) return nao("a curva de transposição com medida no catálogo é a de PVC soldável e a de CPVC" + (mat === "ppr" ? " (a ficha da de PPR não traz a altura do arco)" : "") + ".");
    if (!R) return nao("só há curva de transposição para DN " + dns.join("/") + " de " + (mat === "cpvc" ? "CPVC" : "PVC soldável") + "; este tubo é DN " + c.dn + ".");
    if (c.horizontal === false) return nao("a curva de transposição é para tubos horizontais (o arco sobe pelo eixo vertical).");
    if (!AGUA[c.cruzadoSistema]) return nao("só se cruza outro tubo de água; esgoto, ventilação, pluvial e gás desviam.");
    var deC = num(c.cruzadoDn, 0), cs = Math.min(1, Math.abs(num(c.cos, 1))), sen = Math.sqrt(1 - cs * cs), dy = num(c.dy, 0);
    if (deC > R.deMaxCruzado + EPS) return nao("o arco libera tubo de até DE " + R.deMaxCruzado + " mm; o tubo cruzado é DE " + deC + ".");
    /* cruzando em ângulo, o corte do outro tubo fica mais largo (DE ÷ seno): tem de caber no vão do arco (2·R) */
    if (cs > TOL_COS && !(deC * MM <= 2 * R.raio * sen + EPS)) return nao("o cruzamento é muito fechado (" + graus(c.cos) + "°): o outro tubo não cabe no vão do arco.");
    /* `dy` = quanto o outro tubo está para o lado do arco */
    if (Math.abs(dy) >= (deC / 2 + R.meioDe) * MM - TOCA) return nao("os dois tubos não estão na mesma cota (" + cm(Math.abs(dy)) + " cm de diferença): um já passa livre do outro.");
    if (dy > TOL_COTA && dy + deC / 2 * MM > R.raio + EPS) return nao("os dois tubos não estão na mesma cota (" + cm(dy) + " cm de diferença, para o lado do arco): vire o arco para o outro lado.");
    var precisa = R.A + num(c.margem, 0);
    if (num(c.retaAntes, 0) < precisa - EPS || num(c.retaDepois, 0) < precisa - EPS) {
      var lado = num(c.retaAntes, 0) < num(c.retaDepois, 0) ? num(c.retaAntes, 0) : num(c.retaDepois, 0);
      return nao("falta reta livre: a peça ocupa " + cm(R.A) + " cm de cada lado do cruzamento (+ " + cm(num(c.margem, 0)) + " cm até o nó vizinho) e de um lado só há " + cm(lado) + " cm.");
    }
    return { ok: true, motivo: null, regra: R };
  }

  var HidTransp = { TIPO: TIPO, MATERIAL: MATERIAL, DN_PERMITIDOS: DN_PERMITIDOS, TOL_COS: TOL_COS, TOL_COTA: TOL_COTA, DNS: DNS, ficha: ficha, regra: regra, cruzamento: cruzamento, cruzamento3: cruzamento3, par: par, deDe: deDe, nosNoEixo: nosNoEixo, retaLivre: retaLivre, avaliar: avaliar };
  global.HidTransp = HidTransp;
  if (typeof module !== "undefined" && module.exports) module.exports = HidTransp;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
