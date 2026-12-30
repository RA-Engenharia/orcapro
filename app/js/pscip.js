/* =====================================================================
 * pscip.js — AS FOLHAS DO PROJETO DO CORPO DE BOMBEIROS (motor puro, ES5, sem DOM, Node-testável). Fase 4 das folhas nas normas (29/12/2026)
 *
 *   Pscip.gerar(modelo, opcoes) → { ok, folhas[], formato, bombeiro: { perfil, classe, medidas[], memoria[], legenda[], rotas[], quadros[], conferencia[] }, avisos[], verificacao }
 *       o MESMO formato de ArqPranchas.gerar: PDF, SVG, DXF e DWG saem pelo caminho de sempre (o DXF já põe tudo na aba Model em escala real, como a IT 03 pede).
 *       ArqPranchas.gerar chama daqui quando opcoes.jogo = "bombeiro". opcoes.bombeiro = { uf, dados (os Dados da edificação), situacao, escalaPlanta, escalaImplantacao, escalaSituacao, campos }
 *
 * O QUE VEM DE ONDE: a classificação e as exigências são de js/incregras.js; as redes de caminhamento, de js/incgeo.js; os equipamentos, do modelo (js/incauto.js lê os mesmos do
 *   auditor); os símbolos, de js/incsimbolos.js; escalas, cores e quadros, de js/pscipdados.js. Aqui só se DESENHA e se soma.
 * ⚠ NENHUM equipamento é inventado na folha: exigido e ausente vai para a conferência, nunca para o desenho. O mesmo com número que falta (brigada, lux, reserva): o quadro sai com o campo em branco.
 * ⚠ Escala intermediária é RECUSADA, não corrigida: trocar sozinho a escala pedida mudaria o arquivo que a pessoa vai protocolar sem ela saber.
 * ⚠ Só vermelho nas medidas de segurança; o resto preto ou cinza (IT 03 5.2.1.1). As camadas da arquitetura que têm cor (vão novo, telhado, grama) são levadas a cinza em estilo().
 * Teste: tools/test-pscip.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* ausente */ } } return null; }
  function DD() { return dep("PscipDados", "./pscipdados.js"); }
  function DS() { return dep("ArqDesenho", "./arqdesenho.js"); }
  function DG() { return dep("ArqDiagrama", "./arqdiagrama.js"); }
  function LM() { return dep("LegalMun", "./legalmun.js"); }
  function G() { return dep("ArqGeo", "./arqgeo.js"); }
  function IA() { return dep("IncAuto", "./incauto.js"); }
  function IG() { return dep("IncGeo", "./incgeo.js"); }
  function RG() { return dep("IncRegras", "./incregras.js"); }
  function IS() { return dep("IncSimbolos", "./incsimbolos.js"); }
  function AS() { return dep("ArqEstilo", "./arqestilo.js"); }
  function EP() { return dep("EscadaPlanta", "./escadaplanta.js"); }
  function DT() { return dep("PscipDetalhes", "./pscipdetalhes.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function num(v, d) { var x = Number(typeof v === "string" ? v.replace(",", ".") : v); return v != null && v !== "" && isFinite(x) ? x : d; }
  function n(v) { return String(Math.round(v * 1000) / 1000); }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function br(v, c) { return v == null || !isFinite(v) ? "" : (Math.round(v * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
  function m2(v) { return br(v, 2) + " m²"; }
  function dois(k) { return ("0" + k).slice(-2); }
  function hip(a, b) { return Math.sqrt((a[0] - b[0]) * (a[0] - b[0]) + (a[1] - b[1]) * (a[1] - b[1])); }
  function copia(o) { var r = {}; Object.keys(o).forEach(function (k) { r[k] = o[k]; }); return r; }
  function perfil(uf) { var d = DD(); return d && Object.prototype.hasOwnProperty.call(d.PERFIS, txt(uf).toUpperCase()) ? d.PERFIS[txt(uf).toUpperCase()] : null; }
  var COR = "#ff0000";

  /* ------------------------------------------------------------ CONFIGURAÇÃO */
  var CAMPOS = ["obra", "local", "bairro", "municipio", "proprietario", "rt", "registro", "data", "art", "nota"];
  function normalizar(o) {
    o = o && typeof o === "object" ? o : {};
    var r = { uf: txt(o.uf || "MG").toUpperCase(), dados: o.dados && typeof o.dados === "object" ? o.dados : {}, situacao: txt(o.situacao) || "nova", escalaPlanta: num(o.escalaPlanta, null), escalaImplantacao: num(o.escalaImplantacao, null), escalaSituacao: num(o.escalaSituacao, null) };
    CAMPOS.forEach(function (k) { r[k] = txt(o[k]).trim().slice(0, 300); });
    r.semDetalhes = o.semDetalhes === true;
    return r;
  }
  /* → "" quando pode; senão o recado, com a norma */
  function recusaEscala(pf, B) {
    var ruim = [];
    function v(val, lista, nome) { if (val == null) return; var L = Array.isArray(lista) ? lista : [lista]; if (val !== 1 && L.indexOf(val) < 0) ruim.push(nome + " em 1/" + br(val, 0) + " (pode: " + L.map(function (q) { return "1/" + br(q, 0); }).join(", ") + ")"); }
    v(B.escalaPlanta, pf.escalas.planta, "planta"); v(B.escalaImplantacao, pf.escalas.implantacao, "implantação"); v(B.escalaSituacao, pf.escalas.situacao, "situação");
    return ruim.length ? "Escala que o Bombeiro não aceita: " + ruim.join("; ") + ". " + pf.escalas.fonte + "." : "";
  }

  /* ------------------------------------------------------------ ESTILO: só preto, cinza e o vermelho das medidas */
  function cinza(cor) {
    var m = /^#([0-9a-f]{6}|[0-9a-f]{3})$/i.exec(txt(cor)); if (!m) return "#000";
    var h = m[1].length === 3 ? m[1].replace(/./g, "$&$&") : m[1], r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4), 16);
    if (Math.max(r, g, b) - Math.min(r, g, b) < 8) return "#" + h;
    var y = Math.round(0.3 * r + 0.59 * g + 0.11 * b), s = ("0" + Math.min(150, y).toString(16)).slice(-2); return "#" + s + s + s;
  }
  function estilo(padrao) {
    var E = LM().estilo(padrao);
    Object.keys(E.camadas).forEach(function (k) { var q = E.camadas[k]; if (q) E.camadas[k] = { mm: q.mm, dash: q.dash, cor: cinza(q.cor || "#000") }; });
    function cam(nome, mm, dash, cor) { E.camadas[nome] = { mm: mm, dash: dash || null, cor: cor || COR }; }
    ["ARQ-VAO-NOVO", "ARQ-ARCO-NOVO", "ARQ-BATENTE-NOVO"].forEach(function (k) { if (E.camadas[k]) E.camadas[k].cor = "#000"; });
    cam("INC-MEDIDA", 0.25); cam("INC-ROTA", 0.35, "3 1.4"); cam("ARQ-LIDER-INC", 0.13); cam("INC-DET", 0.25, null, "#000"); cam("INC-DET-FINO", 0.13, null, "#000"); cam("INC-QUADRO", 0.35, null, "#000");
    return E;
  }

  /* ------------------------------------------------------------ SÍMBOLO (js/incsimbolos.js) pelas primitivas do desenho, para o DXF e a conferência enxergarem o traço */
  function simbolo(D, id, cx, cy, tam, o) {
    var s = IS().simbolo(id); if (!s) return false; o = o || {}; var cor = o.cor || COR, a = (o.rot || 0) * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), cam = o.cam || "INC-MEDIDA";
    function P(q) { var x = (q[0] - 0.5) * tam, y = (0.5 - q[1]) * tam; return [cx + x * ca - y * sa, cy + x * sa + y * ca]; }
    if (o.fundo !== false) { var f = s.prims.filter(function (p) { return p.v || p.c; })[0]; if (f && f.v) D.add('<polygon points="' + f.v.map(P).map(function (q) { return n(q[0]) + "," + n(q[1]); }).join(" ") + '" fill="#fff" stroke="none"/>'); else if (f) { var pc = P(f.c); D.add('<circle cx="' + n(pc[0]) + '" cy="' + n(pc[1]) + '" r="' + n(f.c[2] * tam) + '" fill="#fff" stroke="none"/>'); } }
    s.prims.forEach(function (p) {
      if (p.l) D.poli(p.l.map(P), cam, false); else if (p.v) D.poli(p.v.map(P), cam, true); else if (p.p) D.cheio(p.p.map(P), cor);
      else if (p.c) { var q = P(p.c); D.circ(q[0], q[1], p.c[2] * tam, cam); } else if (p.cc) { var z = P(p.cc); D.ponto(z[0], z[1], p.cc[2] * tam, cor); }
      else if (p.t) { var t = P(p.t); D.texto(t[0], t[1], p.t[3], Math.max(1.8, p.t[2] * tam / 0.72), { al: "C", cor: cor, semCaixa: true }); }
    });
    return true;
  }
  /* a placa em planta: a moldura da forma com o código em cima e a medida em mm embaixo (IT 03 A.11) */
  var FORMA_PLACA = { "sin-retangular": [9.4, 5.4], "sin-quadrada": [7.2, 5.4], "sin-circular": [7.2, 7.2], "sin-triangular": [9.4, 7.6] };
  function medidaPlaca(q) { return q.forma === "circ" || q.forma === "quad" || !q.alt || Math.abs(q.alt - q.larg) < 1 ? br(q.larg, 0) : br(q.larg, 0) + "x" + br(q.alt, 0); }
  function placaPlanta(D, q, x, y) {
    var f = FORMA_PLACA[q.id] || FORMA_PLACA["sin-retangular"], w = f[0], h = f[1], x0 = x - w / 2, y0 = y - h / 2;
    if (q.id === "sin-circular") { D.add('<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + n(w / 2) + '" fill="#fff"/>'); D.circ(x, y, w / 2, "INC-MEDIDA"); }
    else if (q.id === "sin-triangular") { D.add('<polygon points="' + n(x0) + "," + n(y0 + h) + " " + n(x0 + w) + "," + n(y0 + h) + " " + n(x) + "," + n(y0) + '" fill="#fff"/>'); D.poli([[x0, y0 + h], [x0 + w, y0 + h], [x, y0]], "INC-MEDIDA", true); }
    else { D.fundo(x0, y0, w, h, "#fff"); D.ret(x0, y0, w, h, "INC-MEDIDA"); }
    if (q.id !== "sin-triangular") D.linha(x0, y, x0 + w, y, "INC-MEDIDA");
    var dy = q.id === "sin-triangular" ? 1.6 : 0; D.texto(x, y - 0.65 + dy, q.codigo, 1.9, { al: "C", cor: COR, semCaixa: true }); if (q.larg) { var t = medidaPlaca(q), hh = 1.8; D.texto(x, y + 2.05 + dy * 0.6, t, hh, { al: "C", cor: COR, semCaixa: true }); }
  }

  /* ------------------------------------------------------------ TABELA com texto que quebra dentro da célula */
  function tabela(D, x, y, W, linhas, o) {
    o = o || {}; var S = AS(), h = o.h || 2.5, g = 1.3, cam = "ARQ-TABELA", y0 = y;
    var cols = W, tot = cols.reduce(function (a, b) { return a + b; }, 0);
    if (o.titulo) { D.ret(x, y, tot, 8, cam); D.texto(x + tot / 2, y + 5.3, o.titulo, 3.2, { al: "C", peso: 0.12 }); y += 8; }
    linhas.forEach(function (L) {
      var cab = L.cab, cels = L.cels || L, un = L.uniao, lw = un ? [tot] : cols, T = cels.map(function (t, i) { return txt(t && t.t != null ? t.t : t).split("\n").reduce(function (A, s) { return A.concat(s ? S.quebrar(s, h, lw[i] - 2 * g) : [""]); }, []); });
      var alt = Math.max.apply(null, T.map(function (q) { return q.length; })) * h * 1.36 + 2 * g + 0.2, xx = x; if (L.min) alt = Math.max(alt, L.min);
      T.forEach(function (ls, i) {
        var w = lw[i]; if (cab || L.fundo) D.fundo(xx, y, w, alt, cab ? "#e6e6e6" : L.fundo); D.ret(xx, y, w, alt, cam);
        var al = un ? (L.al || "C") : (cab ? "C" : arr(o.al)[i] || "E"), yy = y + (alt - ls.length * h * 1.36) / 2 + h * 1.02;
        ls.forEach(function (s) { D.texto(al === "C" ? xx + w / 2 : (al === "D" ? xx + w - g : xx + g), yy, s, h, { al: al, peso: cab || L.negrito ? 0.1 : 0.03, cor: cels[i] && cels[i].cor }); yy += h * 1.36; });
        xx += w;
      });
      y += alt;
    });
    return { w: tot, h: y - y0, y: y };
  }
  function notas(D, x, y, W, titulo, L, h) {
    var S = AS(); h = h || 2.5; D.texto(x, y + 3.2, titulo, 3.2, { peso: 0.12 }); y += 7.4;
    L.forEach(function (t, i) { var pre = (i + 1) + ". ", rec = 5.4; S.quebrar(t, h, W - rec).forEach(function (s, j) { if (!j) D.texto(x, y + h * 0.8, pre, h); D.texto(x + rec, y + h * 0.8, s, h); y += h * 1.42; }); y += 0.9; });
    return y;
  }

  /* ------------------------------------------------------------ O QUE HÁ NO MODELO (equipamento → símbolo) */
  function equipamentos(L, estado, aval) {
    var S = IS(), out = [];
    arr(estado && estado.familias).forEach(function (f) {
      if (!f || f.id == null) return; var fid = txt(f.famId); if (!/^inc-|extintor|corta-fogo|antipanico/i.test(fid)) return;
      var av = null; try { av = aval ? aval(f.famId, f.tipoId, f.inst) : null; } catch (e) { av = null; }
      var va = (av && av.valores) || {}, cod = va.Codigo_simbolo, q = null;
      if (fid === "inc-extintor-apoio") return;
      if (fid === "inc-placa" && !cod) return; q = S.deFamilia(fid, va); if (!q) return;
      if (q.codigo) { /* a família guarda em metros; "S1/S2" (placa antiga) é o S2 quando a proporção é 2:1 e o S1 quando é 1,5:1 (IT 15 Anexo B) */ q.larg *= 1000; q.alt *= 1000; if (q.codigo === "S1/S2") { q.codigo = q.alt && q.larg / q.alt > 1.75 ? "S2" : "S1"; q.id = "sin-retangular"; q.forma = "ret"; } }
      var y = num(f.y, 0), rot = num(f.rotY, 0), p = [num(f.x, 0), num(f.z, 0)];
      out.push({ id: String(f.id), famId: fid, simb: q.id, codigo: q.codigo || "", larg: q.larg || 0, alt: q.alt || 0, forma: q.forma || "", p: p, dir: [Math.sin(rot), Math.cos(rot)], y: y, pav: L.pavDe(y), va: va, host: f.host || null, h: num(va.Altura_montagem, num(va.Altura_base, num(va.Altura_alca, null))) });
    });
    var PECA = { extintor: "ext-abc", hidrante_abrigo: "hid-simples", chuveiro_automatico: "spk", registro_recalque: "recalque-ret" };
    arr(estado && estado.instalacoes && estado.instalacoes.pecas).forEach(function (k) {
      var s = k && PECA[k.peca]; if (!s) return; var rot = num(k.rotY, 0), y = num(k.y, 0);
      out.push({ id: String(k.id), famId: "peca:" + k.peca, simb: s, codigo: "", p: [num(k.x, 0), num(k.z, 0)], dir: [Math.sin(rot), Math.cos(rot)], y: y, pav: L.pavDe(y), va: { Capacidade_extintora: k.capacidade || "", Dn: k.dn }, h: null, tubo: true });
    });
    return out;
  }
  var EH = { extintor: /^(ext|rod)-/, hidrante: /^(hid-simples|hid-duplo|mangotinho)$/, recalque: /^recalque/, placa: /^sin-/, ilum: /^ilum/, acionador: /^acionador$/, central: /^al-central$/, avisador: /^al-(sirene|falante|gongo|visual|audiovisual)$/, detector: /^det-/, spk: /^spk/, pcf: /^pcf-/, antipanico: /^antipanico$/, botoeira: /^botoeira$/, glp: /^glp$/ };
  function tem(Q, tipo) { return Q.filter(function (q) { return EH[tipo].test(q.simb); }); }

  /* ------------------------------------------------------------ ROTAS DE FUGA: o maior percurso de cada ambiente até a saída */
  /* o caminho da malha vira poucas retas: anda até o ponto mais distante que se enxerga com 0,30 m de folga dos dois lados (senão a linha raspa na quina da parede) */
  function ve(R, a, b) {
    var g = IG(), d = hip(a, b); if (d < 1e-6) return true; var nx = -(b[1] - a[1]) / d, nz = (b[0] - a[0]) / d;
    return [0, 0.32, -0.32].every(function (f) { return !g.bloqueado(R, [a[0] + nx * f, a[1] + nz * f], [b[0] + nx * f, b[1] + nz * f]); });
  }
  function simplificar(R, C) {
    var out = [C[0]], i = 0, g = IG();
    while (i < C.length - 1) {
      var j = C.length - 1; while (j > i + 1 && !ve(R, C[i], C[j])) j--;
      if (j === i + 1) { var k = Math.min(C.length - 1, i + 2); while (k < C.length - 1 && k - i < 14 && !g.bloqueado(R, C[i], C[k + 1])) k++; j = g.bloqueado(R, C[i], C[k]) ? i + 1 : k; }
      out.push(C[j]); i = j;
    }
    /* tira o quase colinear */
    for (var q = 1; q < out.length - 1;) { var a = out[q - 1], b = out[q], c = out[q + 1], ar = Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) / (hip(a, c) || 1); if (ar < 0.06 && !g.bloqueado(R, a, c)) out.splice(q, 1); else q++; }
    return out;
  }
  /* o caminho passa pelo EIXO de cada porta: os pontos dentro do vão viram um só, no centro, e ele não pode ser simplificado (sem isso a linha raspava no batente) */
  function pelasPortas(L, ip, R, C) {
    var P = [], T = [], i, ult = -1; L.vaos.forEach(function (v) { if (v.pav !== ip || v.tipo === "janela") return; var W = L.porParede[v.parede], en = dep("EsqAuto", "./esqauto.js"); if (!W || !en) return; var c0 = en.ptParede(W, v.t, 0), c1 = en.ptParede(W, v.t + 1, 0); P.push({ c: c0, ux: c1[0] - c0[0], uz: c1[1] - c0[1], m: v.largura / 2 }); });
    for (i = 0; i < C.length; i++) { var a = C[i], b = C[i + 1]; if (!b) break; P.forEach(function (p) { var da = -(a[0] - p.c[0]) * p.uz + (a[1] - p.c[1]) * p.ux, db = -(b[0] - p.c[0]) * p.uz + (b[1] - p.c[1]) * p.ux; if (da * db > 0 || Math.abs(da - db) < 1e-9) return; var f = da / (da - db), x = a[0] + (b[0] - a[0]) * f, z = a[1] + (b[1] - a[1]) * f; if (Math.abs((x - p.c[0]) * p.ux + (z - p.c[1]) * p.uz) <= p.m + 0.05 && T[T.length - 1] !== p) { p.i = i; T.push(p); } }); }
    if (!T.length) return simplificar(R, C); var out = [];
    T.forEach(function (p) { var S = C.slice(ult + 1, p.i + 1).filter(function (q) { return hip(q, p.c) > 0.45; }); out = out.concat(S.length ? simplificar(R, S.concat([p.c])).slice(0, -1) : [], [p.c]); ult = p.i; });
    var f = C.slice(ult + 1).filter(function (q) { return hip(q, T[T.length - 1].c) > 0.45; }); if (f.length) out = out.concat(simplificar(R, [out[out.length - 1]].concat(f)).slice(1)); return out;
  }
  function rotas(L, ip) {
    var R = L.rede(ip), g = IG(), S = arr(L.saidas[ip]).filter(function (s) { return s.interno; }); if (!R || !S.length) return { linhas: [], amb: {}, saidas: S };
    var dist = g.distancias(R, S.map(function (s) { return s.interno; })), amb = {}, linhas = [], ordem = [];
    L.ambientes.forEach(function (a) {
      if (a.pav !== ip) return; var m = g.maisLonge(R, dist, function (i) { return R.amb[i] === a.id; });
      if (!m) { amb[a.id] = { d: null }; return; } amb[a.id] = { d: m.d, p: m.p, i: m.i };
      if (!/^(poco|tecnico)$/.test(a.tipo.id)) ordem.push({ a: a, m: m });
    });
    ordem.sort(function (p, q) { return q.m.d - p.m.d; });
    var pes = pesada(R, S);
    ordem.forEach(function (q) {
      var C = descer(R, pes, q.m.i), fim = C[C.length - 1], s = S[0], junta = null, i, j; S.forEach(function (z) { if (hip(z.interno, fim) < hip(s.interno, fim)) s = z; }); q.s = s;
      /* entra na rota já desenhada no primeiro ponto em que a enxerga de perto: as linhas viram uma árvore, não um feixe */
      for (i = 0; i < C.length && !junta; i++) for (j = 0; j < linhas.length && !junta; j++) {
        if (linhas[j].saida !== s) continue; var P = linhas[j].pts;
        for (var k = 0; k + 1 < P.length; k++) { var pe = pePerto(C[i], P[k], P[k + 1]); if (hip(C[i], pe) < 1.1 && !g.bloqueado(R, C[i], pe)) { junta = { i: i, p: pe }; break; } }
      }
      var pts; if (junta) { pts = pelasPortas(L, ip, R, C.slice(0, Math.max(1, junta.i + 1)).concat([junta.p])); if (hip(pts[pts.length - 1], junta.p) > 0.01) pts.push(junta.p); }
      else { pts = pelasPortas(L, ip, R, C); pts.push(s.interno); if (s.centro) { var v = [s.centro[0] - s.interno[0], s.centro[1] - s.interno[1]], c0 = Math.sqrt(v[0] * v[0] + v[1] * v[1]) || 1; pts.push([s.centro[0] + v[0] / c0 * 0.9, s.centro[1] + v[1] / c0 * 0.9]); } }
      linhas.push({ amb: q.a, d: q.m.d, pts: pts, saida: s, ramo: !!junta });
    });
    /* a saída que nenhum caminho mais curto usou também é rota: entra com um trecho curto e sem número (o número é só da distância do ambiente) */
    S.forEach(function (s) { if (!s.centro || linhas.some(function (l) { return l.saida === s; })) return; var v = [s.interno[0] - s.centro[0], s.interno[1] - s.centro[1]], c0 = Math.sqrt(v[0] * v[0] + v[1] * v[1]) || 1, u = [v[0] / c0, v[1] / c0], k = 2.6; while (k > 0.7 && g.bloqueado(R, s.interno, [s.centro[0] + u[0] * k, s.centro[1] + u[1] * k])) k -= 0.3; linhas.push({ amb: s.amb, d: null, pts: [[s.centro[0] + u[0] * k, s.centro[1] + u[1] * k], s.interno, [s.centro[0] - u[0] * 0.9, s.centro[1] - u[1] * 0.9]], saida: s, ramo: false }); });
    return { linhas: linhas, amb: amb, saidas: S, dist: dist };
  }
  /* o DESENHO da rota anda pelo meio do corredor: na malha pura o menor caminho raspa na parede e na quina da porta. O peso só escolhe por onde a linha passa; a DISTÂNCIA escrita é
     sempre a do menor caminho de verdade (IncGeo.distancias), a mesma do auditor */
  function pesada(R, S) {
    var g = IG(), A = R.adj, N = R.nx * R.nz, clr = new Float64Array(N), q = [], i, k, d = new Float64Array(N), FOLGA = 0.9, pred = new Int32Array(N);
    for (i = 0; i < N; i++) { clr[i] = Infinity; d[i] = Infinity; pred[i] = -1; }
    R.lista.forEach(function (c) { if ((A[c] || []).length < 32) { clr[c] = 0; q.push(c); } });   /* 16 direções: faltou vizinho = encosta em parede */
    for (k = 0; k < q.length; k++) { var a = A[q[k]] || []; for (i = 0; i < a.length; i += 2) if (clr[q[k]] + a[i + 1] < clr[a[i]] - 1e-9 && clr[q[k]] < FOLGA) { clr[a[i]] = clr[q[k]] + a[i + 1]; q.push(a[i]); } }
    var hp = []; function sobe(v) { hp.push(v); var j = hp.length - 1; while (j > 0) { var p = (j - 1) >> 1; if (hp[p][0] <= hp[j][0]) break; var t = hp[p]; hp[p] = hp[j]; hp[j] = t; j = p; } }
    function tira() { var r = hp[0], u = hp.pop(); if (hp.length) { hp[0] = u; var j = 0; for (;;) { var l = 2 * j + 1, m = j; if (l < hp.length && hp[l][0] < hp[m][0]) m = l; if (l + 1 < hp.length && hp[l + 1][0] < hp[m][0]) m = l + 1; if (m === j) break; var t = hp[m]; hp[m] = hp[j]; hp[j] = t; j = m; } } return r; }
    S.forEach(function (s) { var c = g.celula(R, s.interno); if (c) { d[c.i] = c.d; sobe([c.d, c.i]); } });
    while (hp.length) { var v = tira(); if (v[0] > d[v[1]]) continue; var ad = A[v[1]] || []; for (i = 0; i < ad.length; i += 2) { var nd = v[0] + ad[i + 1] * (1 + 2.5 * Math.max(0, 1 - Math.min(FOLGA, clr[ad[i]]) / FOLGA)); if (nd < d[ad[i]]) { d[ad[i]] = nd; pred[ad[i]] = v[1]; sobe([nd, ad[i]]); } } }
    return { d: d, pred: pred };
  }
  function descer(R, P, i) { var g = IG(), out = [g.centro(R, i)], k = 0; while (P.pred[i] >= 0 && k++ < 5000) { i = P.pred[i]; out.push(g.centro(R, i)); } return out; }
  function pePerto(p, a, b) { var dx = b[0] - a[0], dy = b[1] - a[1], q = dx * dx + dy * dy, t = q > 0 ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / q)) : 0; return [a[0] + dx * t, a[1] + dy * t]; }

  /* ------------------------------------------------------------ MEMÓRIA: população, unidades de passagem e distância, por pavimento (IT 03 5.2.2.2 i) */
  /* ⚠ A IT 08 mede a porta e a passagem pelo VÃO LIVRE (5.4.2, 5.5.4.3), e a folha de 0,80 deixa 0,75: comparar a folha com a norma aprovava porta estreita. O
     desconto é o mesmo do auditor (critério RA, js/esqregras.js) */
  function vaoLivre(v) { var E = dep("EsqRegras", "./esqregras.js"), d = E && E.CRITERIOS && E.CRITERIOS.descontoVaoLivre ? E.CRITERIOS.descontoVaoLivre.valor : 0.05; return (v.correr ? num(v.largura, 0) : num(v.folha, v.largura)) - d; }
  function memoria(L, med, K, rt, est) {
    var R = RG(), out = [], cap = R.capacidade(K.divisao) || {}, reg = R.regraPopulacao(K.divisao), up = R.UP().valor;
    med.pavimentos.forEach(function (ip) {
      var q = { pav: ip, nome: L.pavs[ip] ? L.pavs[ip].nome : "Pavimento " + (ip + 1), linhas: [], total: 0, pendente: false, regra: reg.tipo === "area" ? "1 pessoa / " + br(reg.m2, reg.m2 % 1 ? 1 : 0) + " m²" : (reg.tipo === "dormitorio" ? reg.porDorm + " pessoas / dormitório" : ""), fonte: reg.fonte }, bruto = 0, S = arr(L.saidas[ip]), r = rt[ip];
      L.ambientes.forEach(function (a) { if (a.pav !== ip) return; var p = med.porAmb[a.id] || {}; if (p.p == null) q.pendente = true; else bruto += p.p; q.linhas.push({ id: a.id, nome: a.nome, area: a.area, p: p.p, lotacao: p.p == null ? null : Math.ceil(p.p - 1e-9), conta: p.p == null || p.p > 0 || !/não conta/.test(txt(p.regra)) }); });
      /* arredonda uma vez, no fim: somar o arredondado de cada sala daria mais gente do que a tabela pede e a conta da folha não fecharia com a do auditor */
      q.total = Math.ceil(bruto - 1e-9);
      /* ⚠ regra por dormitório e nenhum dormitório desenhado (o apartamento é um ambiente só): zero pessoas é conta que não foi feita, não prédio vazio */
      if (reg.tipo === "dormitorio" && !(q.total > 0) && q.linhas.length) { q.pendente = true; q.semDorm = true; }
      if (!q.pendente) { q.acessosUP = cap.acessos ? R.unidades(q.total, cap.acessos) : null; q.portasUP = cap.portas ? R.unidades(q.total, cap.portas) : null; }
      /* corredor: até 20 pessoas é acesso restrito, 0,80 m (IT 08 5.5.1.1 c), a mesma leitura do auditor */
      var LM = !q.pendente && q.total <= 20 ? R.larguraRestrita() : R.larguraMinima(K.divisao); q.larguraAcesso = q.acessosUP ? Math.max(LM.valor, q.acessosUP * up) : LM.valor; q.larguraAcessoFonte = LM.fonte; q.larguraEscada = null;
      var portas = S.filter(function (s) { return s.v; }); q.portas = portas.map(function (s) { return { id: s.id, largura: vaoLivre(s.v) }; }); q.portasLargura = q.portas.reduce(function (t, s) { return t + s.largura; }, 0);
      q.portaExigida = q.portasUP ? R.portaVao(q.portasUP).valor : null;
      var DM = R.distanciaMaxima({ tipo: K.tipo.tipo, divisao: K.divisao, terreo: ip === num(L.acesso, 0), varias: S.length >= 2, chuveiros: K.chuveiros, deteccao: K.deteccao }); q.distMax = DM && num(DM.valor, null); q.distFonte = DM && DM.fonte;
      q.distReal = r && r.linhas.length ? r.linhas[0].d : null; q.saidas = S.length; q.capacidade = cap;
      /* a menor largura entre paredes dos corredores (só os retangulares: no corredor em L a caixa não é a largura) */
      q.corredor = null; L.ambientes.forEach(function (a) { if (a.pav !== ip || a.tipo.id !== "circulacao" || arr(a.pts).length !== 4) return; var w = Math.min(hip(a.pts[0], a.pts[1]), hip(a.pts[1], a.pts[2])); if (q.corredor == null || w < q.corredor) q.corredor = w; });
      var cota = num(L.pavs[ip] && L.pavs[ip].cota, 0); q.escadaLargura = null; arr(est && est.caixas).forEach(function (z) { if (z && z.tipo === "escada" && z.escada && z.escada.lances) {
        /* só a escada que serve de saída a este pavimento: a que desce dele; no subsolo, a que sobe */
        var ez = z.escada.par || {}, pe = num(ez.base, 0) + (ip > num(L.acesso, 0) ? num(ez.desnivel, 0) : 0); if (ip === num(L.acesso, 0) || Math.abs(pe - cota) > 0.35) return; var w = Math.min.apply(null, z.escada.lances.map(function (l) { return l.largura; })); if (q.escadaLargura == null || w < q.escadaLargura) q.escadaLargura = w; } });
      out.push(q);
    });
    /* ESCADA: dimensionada pelo pavimento MAIS CHEIO que ela serve (IT 08 5.4.1.1 b): o 2º andar com 40 pessoas passa pela escada do 1º, que tem 10. O térreo sai pelas portas */
    out.forEach(function (q) {
      q.escadasUP = null; if (q.pav === num(L.acesso, 0) || !cap.escadas) return; var acima = q.pav > num(L.acesso, 0), g = out.filter(function (z) { return acima ? z.pav >= q.pav : z.pav <= q.pav; }); if (g.some(function (z) { return z.pendente; })) return;
      var pes = Math.max.apply(null, g.map(function (z) { return z.total; })), e = R.larguraEscada(K.divisao, K.altura, pes); q.escadasUP = e.up; q.larguraEscada = e.valor; q.escadaFonte = e.fonte; q.escadaPessoas = pes;
    });
    return out;
  }

  /* ------------------------------------------------------------ PLANTA */
  function listasDoPav(c, ip) {
    var d = c.dados; function ok(x) { return x && x.status !== "demolido" && x.pav === ip; }
    return { paredes: arr(d.paredes).filter(function (w) { return ok(w) && !w.muro; }), pilares: arr(d.pilares).filter(ok), vaos: arr(d.vaos).filter(ok), moveis: arr(d.moveis).filter(ok), ambientes: arr((c.depois || d).ambientes).filter(ok) };
  }
  function planta(c, X, ip, so) {
    var D = c.D, d = DS(), g = G(), esc0 = c.pf.escalas.planta, Lc = listasDoPav(c, ip), cx = caixa(Lc.paredes, X.eq.filter(function (q) { return q.pav === ip && !q.fora; })), M = d.mapa(cx, 0, 0, 1000 / esc0), k = M.k, pav = X.L.pavs[ip], cota = num(pav && pav.cota, 0), pid = {}, mem = X.mem.filter(function (q) { return q.pav === ip; })[0], area = X.areaPav[ip], semLugar = [];
    M.den = esc0; Lc.paredes.forEach(function (w) { pid[w.id] = w; });
    d.paredesPlanta(D, M, Lc.paredes, "layout", Lc.vaos); d.pilaresPlanta(D, M, Lc.pilares, "layout");
    if (/^F/.test(X.K.divisao)) d.moveisPlanta(D, M, Lc.moveis.filter(function (m) { return !/^inc-/.test(txt(m.famId)); }));   /* o leiaute só é exigido no Grupo F (IT 03 5.2.2.2 j); nos demais o móvel fica fora (5.2.4) */
    d.vaosPlanta(D, M, Lc.vaos, pid, "layout");
    var esc = EP() ? EP().doPavimento(X.estado, cota) : { sobe: [], desce: [] }, notaE = [];
    esc.sobe.concat(esc.desce).forEach(function (q) { var r = EP().escada(D, M, q, { cota: cota }); if (r) notaE.push(r); });
    var rp = EP() ? EP().doPavimento(X.estado, cota, "rampa") : { sobe: [], desce: [] }; rp.sobe.concat(rp.desce).forEach(function (q) { var r = EP().rampa(D, M, q, { cota: cota }); if (r) notaE.push(r); });
    var lado0 = D.sg.length; d.cotasExternas(D, M, Lc.paredes, Lc.vaos, { ambientes: Lc.ambientes }); void lado0;

    /* cotas de largura das portas (IT 03 A.5: medidas que influem nas saídas): o vão livre escrito junto da porta */
    if (!so) desenharRotas(D, M, X, ip);
    /* equipamentos: do mais importante para o menos, cada um no lugar livre mais perto de onde ele está de verdade */
    var Q = X.eq.filter(function (q) { return q.pav === ip && !q.fora && (so ? EH.spk.test(q.simb) : !EH.spk.test(q.simb)); }), ordem = ["pcf", "extintor", "hidrante", "central", "acionador", "avisador", "ilum", "placa"];
    function peso(q) { for (var i = 0; i < ordem.length; i++) if (EH[ordem[i]].test(q.simb)) return i; return ordem.length; }
    Q.sort(function (a, b) { return peso(a) - peso(b); }).forEach(function (q) { if (!porSimbolo(D, M, q)) semLugar.push(q.id); });
    /* nome, área e lotação de cada ambiente */
    var LX = {}; if (mem) mem.linhas.forEach(function (l) { LX[l.id] = l; });
    Lc.ambientes.forEach(function (a) {
      var b = g.bbox(a.pts), P0 = M.P(b[0], b[1]), P1 = M.P(b[2], b[3]), at = [P0[0] + 0.6, P0[1] + 0.6, P1[0] - 0.6, P1[1] - 0.6], ce = M.P(num(a.cx, (b[0] + b[2]) / 2), num(a.cz, (b[1] + b[3]) / 2)), l = LX[a.id], nome = { t: txt(a.nome).toUpperCase(), h: 2.5 }, ar = { t: "A = " + m2(a.area), h: 2.2 }, lt = l && l.lotacao > 0 ? { t: "LOTAÇÃO: " + l.lotacao + (l.lotacao > 1 ? " PESSOAS" : " PESSOA"), h: 2.2 } : null;
      if (so) lt = null;
      var jogos = [[nome, ar, lt], [nome, ar], [nome]].map(function (j) { return j.filter(Boolean); }), cc = d.rotuloBloco(D, ce, null, at, { jogos: jogos, h: 2.4 });
      if (!cc && !d.rotuloLivre(D, ce, nome.t, 2.2, a.pts.map(function (p) { return M.Pp(p); }))) semLugar.push(a.nome);
    });
    d.cotasInternas(D, M, Lc.ambientes, { moveis: [], semLugar: [], cruza: [] });   /* por último: a cota de dentro procura lugar; o símbolo e a rota não podem ceder o deles */
    if (!so) nivel(D, M, X, ip, cota, Lc);
    /* espelhos, pisos e largura da escada: dentro do ambiente dela; sem lugar, do lado de fora da planta com um fio até a escada (nunca dentro da sala do vizinho) */
    notaE.forEach(function (r) {
      var q = r.caixa, h = 2.2, w = Math.max.apply(null, r.texto.map(function (t) { return d.largTexto(t, h); })), H = r.texto.length * 3, c0 = M.P(q.cx, q.cz), am = Lc.ambientes.filter(function (a) { return g.pontoEmPol([q.cx, q.cz], a.pts); })[0], b = am ? g.bbox(am.pts.map(M.Pp)) : null, T = M.P(cx[0], cx[1]), B0 = M.P(cx[2], cx[3]);
      var p = b ? D.procura([c0[0], b[1] + H / 2 + 1], w, H, [b[0] + 0.6, b[1] + 0.6, b[2] - 0.6, b[3] - 0.6], { passo: 0.8, folga: 0.2 }) : null, fora = !p;
      if (!p) { var esq = c0[0] - T[0] < B0[0] - c0[0]; p = D.procura([esq ? T[0] - w / 2 - 28 : B0[0] + w / 2 + 28, c0[1]], w, H, [T[0] - 90, T[1] - 40, B0[0] + 90, B0[1] + 40], { passo: 1.5 }); }
      if (!p) return; r.texto.forEach(function (t, i) { D.texto(p[0] - w / 2, p[1] - H / 2 + 2.2 + i * 3, t, h); }); if (fora) { D.linha(p[0] + (p[0] < c0[0] ? w / 2 + 1 : -w / 2 - 1), p[1], c0[0], c0[1], "ARQ-LIDER-INC"); D.ponto(c0[0], c0[1], 0.45, COR); }
    });
    if (semLugar.length) c.avisos.push("Planta " + (pav ? pav.nome : ip + 1) + ": sem lugar livre para " + semLugar.length + (semLugar.length > 1 ? " itens" : " item") + " (" + semLugar.slice(0, 4).join(", ") + ").");
    void area; return M;
  }
  function caixa(W, Q) {
    var b = [1e9, 1e9, -1e9, -1e9]; W.forEach(function (w) { arr(w.pts).forEach(function (p) { b[0] = Math.min(b[0], p[0]); b[1] = Math.min(b[1], p[1]); b[2] = Math.max(b[2], p[0]); b[3] = Math.max(b[3], p[1]); }); });
    if (b[0] > b[2]) Q.forEach(function (q) { b = [Math.min(b[0], q.p[0]), Math.min(b[1], q.p[1]), Math.max(b[2], q.p[0]), Math.max(b[3], q.p[1])]; });
    return b;
  }
  function nivel(D, M, X, ip, cota, Lc) {
    var a = Lc.ambientes.slice().sort(function (p, q) { return q.area - p.area; })[0]; if (!a) return; var t = DS().nivelTxt(num(a.base, cota)), w = DS().largTexto(t, 2.2) + 5, b = G().bbox(a.pts.map(M.Pp)), p = D.procura([b[0] + 8, b[3] - 6], w, 4.4, [b[0] + 1, b[1] + 1, b[2] - 1, b[3] - 1]);
    if (!p) return; var x = p[0] - w / 2 + 1.6, y = p[1]; D.circ(x, y, 1.4, "ARQ-FINA"); D.linha(x - 1.4, y, x + 1.4, y, "ARQ-FINA"); D.linha(x, y - 1.4, x, y + 1.4, "ARQ-FINA"); D.cheio([[x, y], [x + 1.4, y], [x, y - 1.4]], "#000"); D.cheio([[x, y], [x - 1.4, y], [x, y + 1.4]], "#000"); D.texto(x + 2.4, y + 0.9, t, 2.2);
  }
  /* a seta da rota (o mesmo desenho do símbolo "direção do fluxo") */
  function seta(D, p, ux, uy, t) { t = t || 2.6; D.cheio([[p[0] + ux * t / 2, p[1] + uy * t / 2], [p[0] - ux * t / 2 - uy * t * 0.42, p[1] - uy * t / 2 + ux * t * 0.42], [p[0] - ux * t / 2 + uy * t * 0.42, p[1] - uy * t / 2 - ux * t * 0.42]], COR); }
  function desenharRotas(D, M, X, ip) {
    var r = X.rt[ip], mem = X.mem.filter(function (q) { return q.pav === ip; })[0], d = DS(), fim = [], depois = []; if (!r) return;   /* os textos entram depois de TODAS as linhas: a rota seguinte passava por cima do texto da anterior */
    r.linhas.forEach(function (l, il) {
      var P = l.pts.map(M.Pp), i, resto = 14; if (P.length < 2) return;
      for (i = 0; i + 1 < P.length; i++) {
        var a = P[i], b = P[i + 1], C = hip(a, b); if (C < 0.05) continue; var ux = (b[0] - a[0]) / C, uy = (b[1] - a[1]) / C; D.linha(a[0], a[1], b[0], b[1], "INC-ROTA");
        for (var s = resto; s < C - 2; s += 24) seta(D, [a[0] + ux * s, a[1] + uy * s], ux, uy); resto = Math.max(6, (s - C));
        if (i === P.length - 2 && !l.ramo && fim.indexOf(l.saida.id) < 0) {   /* fim do fluxo: a seta e as duas barras do símbolo da IT 03 */
          fim.push(l.saida.id); seta(D, [b[0] - ux * 1.6, b[1] - uy * 1.6], ux, uy, 3.2); [0.6, 1.5].forEach(function (f) { D.linha(b[0] + ux * f - uy * 2, b[1] + uy * f + ux * 2, b[0] + ux * f + uy * 2, b[1] + uy * f - ux * 2, "INC-MEDIDA"); });
          depois.push((function (b, ux, uy, S) { return function () { var lv = S.v ? vaoLivre(S.v) : null, t1 = (S.escada ? "ACESSO À ESCADA" : "SAÍDA") + (lv ? " " + br(lv, 2) + " m" : ""), t2 = mem && !mem.pendente && r.saidas.length === 1 ? "FLUXO: " + mem.total + " PESSOAS" : "", w = Math.max(d.largTexto(t1, 2.4), d.largTexto(t2, 2.2)), pr = D.procura([b[0] + ux * 8 + (Math.abs(ux) < 0.5 ? w / 2 + 5 : ux * w / 2), b[1] + uy * 5], w, t2 ? 6.2 : 3, [b[0] - 45, b[1] - 25, b[0] + 45, b[1] + 25], { passo: 1.5 });
          if (pr) { D.texto(pr[0], pr[1] + (t2 ? -0.6 : 1), t1, 2.4, { al: "C", cor: COR }); if (t2) D.texto(pr[0], pr[1] + 2.8, t2, 2.2, { al: "C", cor: COR }); }
          }; })(b, ux, uy, l.saida));
        }
      }
      D.ponto(P[0][0], P[0][1], 0.8, COR);   /* início do fluxo */
      if (l.d != null) depois.push(function () { var td = br(l.d, 1) + " m", wd = d.largTexto(td, 2.2) + 0.6, ba = G().bbox(arr(l.amb.pts).map(M.Pp)), q = D.procura([P[0][0] + (P[1][0] > P[0][0] ? 1 : -1) * (wd / 2 + 1.6), P[0][1]], wd, 2.6, [Math.max(ba[0], P[0][0] - 18), Math.max(ba[1], P[0][1] - 14), Math.min(ba[2], P[0][0] + 18), Math.min(ba[3], P[0][1] + 14)], { passo: 0.8, folga: 0.25 });   /* dentro do próprio ambiente: escrito do outro lado da parede parecia do vizinho */
      if (q) D.texto(q[0], q[1] + 0.8, td, 2.2, { al: "C", cor: COR }); void il; });
    });
    depois.forEach(function (f) { f(); });
  }
  /* o símbolo encostado na face da parede onde a peça está; ocupado, desliza para perto com um fio fino até o lugar de verdade */
  function porSimbolo(D, M, q) {
    var T = 5, sin = /^sin-/.test(q.simb), f = sin ? (FORMA_PLACA[q.simb] || [9.4, 5.4]) : [T, T], w = f[0], h = f[1], p0 = M.Pp(q.p), dx = q.dir[0], dy = q.dir[1], tag = "", d = DS();
    if (EH.pcf.test(q.simb)) { tag = q.simb.replace("pcf-", "PCF P-"); var pt = D.procura([p0[0] + dx * 5, p0[1] + dy * 5], d.largTexto(tag, 2.2), 2.6, [p0[0] - 20, p0[1] - 20, p0[0] + 20, p0[1] + 20]); if (!pt) return false; D.texto(pt[0], pt[1] + 0.8, tag, 2.2, { al: "C", cor: COR }); return true; }
    if (EH.extintor.test(q.simb)) tag = txt(q.va.Capacidade_extintora); if (EH.spk.test(q.simb)) { w = h = T = 4; }
    var pref = [p0[0] + dx * (Math.abs(dx) * w / 2 + Math.abs(dy) * h / 2 + 0.7), p0[1] + dy * (Math.abs(dx) * w / 2 + Math.abs(dy) * h / 2 + 0.7)], ux = -dy, uy = dx, melhor = null, i, j;
    if (q.tubo && EH.spk.test(q.simb)) pref = p0;
    for (j = 0; j < 14 && !melhor; j++) for (i = 0; i < 17; i++) { var s = (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 1.2, x = pref[0] + ux * s + dx * j * 1.3, y = pref[1] + uy * s + dy * j * 1.3; if (D.livre([x - w / 2, y - h / 2, x + w / 2, y + h / 2], 0.25)) { var cst = Math.abs(s) + j * 1.3; if (!melhor || cst < melhor.c) melhor = { x: x, y: y, c: cst }; } }
    if (!melhor) for (j = 0; j < 14 && !melhor; j++) for (i = 0; i < 17; i++) { x = pref[0] + ux * ((i % 2 ? 1 : -1) * Math.ceil(i / 2) * 1.2) - dx * (j * 1.3 + 2 * w); y = pref[1] + uy * ((i % 2 ? 1 : -1) * Math.ceil(i / 2) * 1.2) - dy * (j * 1.3 + 2 * h); if (D.livre([x - w / 2, y - h / 2, x + w / 2, y + h / 2], 0.25)) { melhor = { x: x, y: y, c: 30 }; break; } }
    if (!melhor) return false;
    if (melhor.c > 2.2) { D.ponto(p0[0], p0[1], 0.45, COR); var vx = melhor.x - p0[0], vy = melhor.y - p0[1], L = Math.sqrt(vx * vx + vy * vy) || 1, sai = Math.min(w / 2 / Math.max(1e-6, Math.abs(vx / L)), h / 2 / Math.max(1e-6, Math.abs(vy / L))); if (L > sai + 0.3) D.linha(p0[0], p0[1], melhor.x - vx / L * sai, melhor.y - vy / L * sai, "ARQ-LIDER-INC"); }
    if (sin) { placaPlanta(D, q, melhor.x, melhor.y); return true; }
    simbolo(D, q.simb, melhor.x, melhor.y, T);
    if (tag) { var wt = d.largTexto(tag, 2), c = D.procura([melhor.x + w / 2 + wt / 2 + 0.7, melhor.y], wt, 2.3, [melhor.x - 16, melhor.y - 9, melhor.x + 16 + wt, melhor.y + 9], { passo: 0.8, folga: 0.2 }); if (c) D.texto(c[0], c[1] + 0.75, tag, 2, { al: "C", cor: COR }); }
    return true;
  }

  /* ------------------------------------------------------------ QUADROS */
  function quadroE2(c, X) {
    var D = c.D, pf = c.pf, K = X.K, sit = pf.situacoes, W = 180, y = 0, L = [], a = RG(), g = X.K.grupo;
    var r = tabela(D, 0, y, [W], [{ cels: ["LEGISLAÇÃO"], cab: true }], { titulo: pf.quadro.titulo }); y = r.y;
    r = tabela(D, 0, y, [70, 110], [["Norma adotada", pf.legislacao], ["Tabela", txt(X.tabela) + (X.tabela ? " " : "") + pf.tabelas]].concat([["Situação da edificação", sit.map(function (s) { return (s.id === X.B.situacao ? "(X) " : "(  ) ") + s.nome; }).join("\n")]])); y = r.y;
    X.medidas.forEach(function (m) { if (m.exige || m.projetada) L.push([m.nome, m.ref + (m.obs ? ". " + m.obs : "")]); });
    r = tabela(D, 0, y, [90, 90], [{ cels: ["MEDIDAS DE SEGURANÇA CONTRA INCÊNDIO", "REFERÊNCIAS NORMATIVAS E OBSERVAÇÕES"], cab: true }].concat(L)); y = r.y;
    r = tabela(D, 0, y, [W], [{ cels: ["CLASSIFICAÇÃO DA OCUPAÇÃO E CARGA DE INCÊNDIO"], cab: true }]); y = r.y;
    var dv = a.divisoes ? a.divisoes().filter(function (q) { return q.divisao === K.divisao; })[0] : null;
    tabela(D, 0, y, [18, 46, 20, 60, 36], [{ cels: ["GRUPO", "OCUPAÇÃO", "DIVISÃO", "DESCRIÇÃO", "CARGA (MJ/m²)"], cab: true }, [g, txt(dv && (dv.ocupacao || dv.uso || dv.grupoNome)).replace(/^[A-M] /, ""), K.divisao, txt(X.atividade || K.descricao), K.qfi != null ? br(K.qfi, 0) : ""]], { al: ["C", "C", "C", "E", "C"] });
  }
  function quadroAreas(c, X) {
    var L = X.ar.pavimentos.filter(function (q) { return q.total > 0; }).map(function (q) { return [q.nome, br(q.fechada, 2), br(q.total - q.fechada, 2), br(q.total, 2)]; }), t = X.ar;
    var r = tabela(c.D, 0, 0, [56, 34, 34, 34], [{ cels: ["PAVIMENTO", "FECHADA (m²)", "ABERTA (m²)", "TOTAL (m²)"], cab: true }].concat(L, [{ cels: ["TOTAL", br(t.fechada, 2), br(t.aberta, 2), br(t.total, 2)], negrito: true }]), { titulo: "QUADRO DE ÁREAS", al: ["E", "D", "D", "D"] });
    tabela(c.D, 0, r.y, [90, 68], [["Área do terreno", t.terreno != null ? m2(t.terreno) : ""], ["Altura da edificação (IT 01)", br(X.K.altura, 2) + " m"], ["Número de pavimentos", String(X.med.pavimentos.length)]], { al: ["E", "D"] });
  }
  /* 5.2.1 f): a legenda traz só o que foi usado; aqui com a quantidade, que é a do modelo */
  function legenda(X) {
    var S = IS(), T = {}, out = [];
    X.eq.forEach(function (q) { if (EH.placa.test(q.simb)) return; T[q.simb] = (T[q.simb] || 0) + 1; });
    if (X.rt.some(function (r) { return r && r.linhas.length; })) ["rota-inicio", "rota-meio", "rota-fim"].forEach(function (k) { T[k] = null; });
    S.simbolos().forEach(function (id) { if (Object.prototype.hasOwnProperty.call(T, id)) out.push({ id: id, nome: S.simbolo(id).nome, qtd: T[id] }); });
    return out;
  }
  function placasUsadas(X) {
    var T = {}, out = []; X.eq.forEach(function (q) { if (!EH.placa.test(q.simb) || !q.codigo) return; var k = q.codigo + "|" + medidaPlaca(q); (T[k] = T[k] || { codigo: q.codigo, medida: medidaPlaca(q), forma: q.forma, qtd: 0, h: q.h, texto: q.va.Texto || "" }).qtd++; });
    Object.keys(T).sort(function (a, b) { return a.localeCompare(b, "pt", { numeric: true }); }).forEach(function (k) { out.push(T[k]); }); return out;
  }
  function quadroLegenda(c, X) {
    var D = c.D, L = X.legenda, W = 120, y = 8; D.ret(0, 0, W, 8, "ARQ-TABELA"); D.texto(W / 2, 5.3, "LEGENDA", 3.2, { al: "C", peso: 0.12 });
    L.forEach(function (q) {
      var ls = AS().quebrar(q.nome, 2.5, W - 34), h = Math.max(7.4, ls.length * 3.4 + 2); D.ret(0, y, 16, h, "ARQ-TABELA"); D.ret(16, y, W - 32, h, "ARQ-TABELA"); D.ret(W - 16, y, 16, h, "ARQ-TABELA");
      simbolo(D, q.id, 8, y + h / 2, 6, { fundo: false }); ls.forEach(function (s, i) { D.texto(17.6, y + h / 2 - (ls.length - 1) * 1.7 + i * 3.4 + 0.95, s, 2.5); }); if (q.qtd != null) D.texto(W - 8, y + h / 2 + 0.95, q.qtd + " un", 2.5, { al: "C" }); y += h;
    });
  }
  /* as placas usadas com o desenho e as cores da IT 15 (a única coisa colorida permitida além do vermelho), o código, a medida em mm e a quantidade */
  function quadroPlacas(c, X) {
    var D = c.D, S = IS(), cols = [34, 16, 24, 74, 14], W = 162, y = 8, h = 13; D.ret(0, 0, W, 8, "ARQ-TABELA"); D.texto(W / 2, 5.3, "SINALIZAÇÃO DE EMERGÊNCIA (IT 15)", 3.2, { al: "C", peso: 0.12 });
    y = tabela(D, 0, y, cols, [{ cels: ["PLACA", "CÓDIGO", "MEDIDA (mm)", "SIGNIFICADO", "QTD"], cab: true }]).y;
    X.placas.forEach(function (q) {
      var z = S.placa(q.codigo), xx = 0; if (!z) return; var ls = AS().quebrar(txt(z.significado), 2.3, cols[3] - 2.6).slice(0, 4), hh = Math.max(h, ls.length * 3.1 + 2); cols.forEach(function (w) { D.ret(xx, y, w, hh, "ARQ-TABELA"); xx += w; });
      var a = Math.min(9.6, 30 / (z.forma === "ret" ? z.prop : 1)), wP = a * (z.forma === "ret" ? z.prop : 1), hP = z.forma === "tri" ? a * 0.866 : a, x0 = 17 - wP / 2, y0 = y + (hh + hP) / 2;
      S.partes(q.codigo, q.texto ? { texto: q.texto } : {}).forEach(function (p) { p.polys.forEach(function (P) { D.add('<polygon points="' + P.map(function (v) { return n(x0 + v[0] * a) + "," + n(y0 - v[1] * a); }).join(" ") + '" fill="' + S.COR[p.cor] + '"/>'); }); });
      D.ret(x0, y0 - hP, wP, hP, "INC-DET-FINO");
      D.texto(42, y + hh / 2 + 0.95, q.codigo, 2.5, { al: "C" }); D.texto(62, y + hh / 2 + 0.95, q.medida, 2.5, { al: "C" }); ls.forEach(function (s, i) { D.texto(75.3, y + hh / 2 - (ls.length - 1) * 1.55 + i * 3.1 + 0.85, s, 2.3); }); D.texto(155, y + hh / 2 + 0.95, String(q.qtd), 2.5, { al: "C" }); y += hh;
    });
  }
  function quadroMemoria(c, X, q) {
    var D = c.D, L = q.linhas.filter(function (l) { return l.conta && !(l.p === 0 && !l.lotacao) || l.lotacao; }), W = [52, 28, 40, 22];
    var r = tabela(D, 0, 0, W, [{ cels: ["AMBIENTE", "ÁREA (m²)", "CRITÉRIO", "PESSOAS"], cab: true }].concat(L.map(function (l) { return [l.nome, br(l.area, 2), q.regra, l.p == null ? "" : br(l.p, 2)]; }), [{ cels: ["POPULAÇÃO DO PAVIMENTO", br(L.reduce(function (s, l) { return s + l.area; }, 0), 2), "", q.pendente ? "" : String(q.total)], negrito: true }]), { titulo: "POPULAÇÃO E SAÍDAS - " + q.nome.toUpperCase(), al: ["E", "D", "C", "D"] });
    var cp = q.capacidade, T = [{ cels: ["SAÍDA (N = P / C)", "C (pessoas/UP)", "EXIGIDO", "PROJETO"], cab: true }];
    if (!q.pendente && q.acessosUP) T.push(["Acessos e descargas", String(cp.acessos), q.acessosUP + " UP = " + br(q.larguraAcesso, 2) + " m", q.corredor != null ? br(q.corredor, 2) + " m" : ""]);
    if (q.escadasUP) T.push(["Escadas e rampas", String(cp.escadas), q.escadasUP + " UP = " + br(q.larguraEscada, 2) + " m", q.escadaLargura != null ? br(q.escadaLargura, 2) + " m" : ""]);
    if (!q.pendente && q.portasUP) T.push(["Portas", String(cp.portas), q.portasUP + " UP = " + br(q.portaExigida, 2) + " m", q.portas.length ? q.portas.map(function (p) { return br(p.largura, 2); }).join(" + ") + " m" : ""]);
    T.push(["Distância a percorrer", "", q.distMax != null ? "até " + br(q.distMax, 0) + " m" : "", q.distReal != null ? br(q.distReal, 1) + " m" : ""]);
    T.push({ cels: ["População e capacidade: IT 08, Tabela 4. Distância: IT 08, Tabela 5. Unidade de passagem (UP) = 0,55 m. Porta: vão livre."], uniao: true, al: "E" });
    tabela(D, 0, r.y, W, T, { al: ["E", "C", "C", "C"] });
  }
  function textosNotas(X) {
    var L = [], T = function (k) { return tem(X.eq, k).length; }, R = RG(), f = function (v) { return br(v, 2) + " m"; };
    L.push("Edificação classificada como " + X.K.divisao + " (" + txt(X.K.descricao).toLowerCase() + "), risco " + X.K.risco.rotulo.toLowerCase() + ", altura " + f(X.K.altura) + ", população " + (X.K.populacao != null ? Math.ceil(X.K.populacao - 1e-9) + " pessoas" : "conforme quadro") + ".");
    if (T("extintor")) L.push("Extintores portáteis com a alça a no máximo " + f(num(R.EXT.alca && R.EXT.alca().valor, 1.6)) + " do piso e a base a no mínimo " + f(num(R.EXT.base && R.EXT.base().valor, 0.2)) + ", sinalizados e desobstruídos (IT 16).");
    if (T("placa")) L.push("Placas em material fotoluminescente quando a IT 15 pede, com a base a no mínimo 1,80 m do piso; as de saída sobre a porta, a até 0,10 m da verga (IT 15).");
    if (T("ilum")) L.push("Iluminação de emergência por blocos autônomos, com a altura de instalação indicada no detalhe (IT 13).");
    if (T("acionador")) L.push("Acionadores manuais entre 0,90 m e 1,35 m do piso, com percurso de até 30 m até o mais próximo (IT 14).");
    if (T("central")) L.push("Central de alarme em local de fácil acesso, com o painel entre 1,40 m e 1,60 m do piso e 1,00 m² livre à frente (IT 14).");
    if (T("hidrante")) L.push("Tomada de água dos hidrantes entre 1,00 m e 1,50 m do piso (IT 17).");
    if (T("pcf")) L.push("Portas corta-fogo com fechamento automático e sinalizadas, mantidas destrancadas no sentido da fuga.");
    L.push("As portas das rotas de saída permanecem destrancadas durante o funcionamento e abrem no sentido da fuga quando a IT 08 exige.");
    L.push("Linha vermelha tracejada com setas: fluxo da rota de fuga. O número no início é a distância a percorrer até a saída.");
    return L;
  }

  /* ------------------------------------------------------------ MEDIDAS EXIGIDAS x PROJETADAS */
  function medidasExigidas(pf, K, med, eq, dados) {
    var R = RG(), PROJ = { iluminacao: "ilum", alarme: "acionador", deteccao: "detector", sinalizacao: "placa", extintores: "extintor", hidrantes: "hidrante", chuveiros: "spk" }, OBS = {};
    void med; return pf.medidas.map(function (m) {
      var r = R.medida(K.divisao, K.altura, m.nome, { area: K.area, populacao: K.populacao, ate2005: !!dados.ate2005 }) || {}, ex = !!r.exige;
      if (m.id === "iluminacao" && K.iluminacaoIsenta) ex = false;
      return { id: m.id, nome: m.nome, ref: m.ref, sem: !!m.sem, exige: ex, conferir: !!r.conferir || !!r.pendente, nota: txt(r.nota), fonte: txt(r.fonte), projetada: PROJ[m.id] ? tem(eq, PROJ[m.id]).length > 0 : (m.id === "saidas"), qtd: PROJ[m.id] ? tem(eq, PROJ[m.id]).length : null, obs: OBS[m.id] || "" };
    });
  }
  function tabelaDaIT(L) { var m = null; L.forEach(function (q) { var r = /Tabela\s+([\w.\-]+)/.exec(q.fonte); if (r && !m) m = r[1]; }); return m ? "Tabela " + m : ""; }

  /* ------------------------------------------------------------ CONFERÊNCIA: o que falta para protocolar (só na tela) */
  function conferir(X, pf) {
    var out = [], K = X.K; function p(nivel, texto, fonte, ids) { out.push({ nivel: nivel, texto: texto, fonte: fonte || "", ids: ids || [] }); }
    X.medidas.forEach(function (m) {
      if (m.exige && !m.projetada) p(m.sem ? "conferir" : "erro", m.nome + ": exigida e " + (m.sem ? "ainda sem projeto automático aqui. Anexe o projeto ou o memorial dela." : "não há nenhuma peça no modelo. Lance e gere de novo."), m.fonte);
      else if (m.exige && m.conferir) p("conferir", m.nome + ": a tabela tem uma condição para conferir. " + m.nota, m.fonte);
    });
    X.mem.forEach(function (q) {
      if (q.semDorm) p("falta", q.nome + ": a conta é por dormitório e não achei nenhum. Dê nome aos quartos (Quarto, Suíte, Dormitório) ou separe os ambientes do apartamento.", q.fonte); else if (q.pendente) p("falta", q.nome + ": a população depende de você (assentos, leitos ou lotação declarada). Informe nos Dados da edificação.", q.fonte);
      if (q.distMax != null && q.distReal != null && q.distReal > q.distMax + 1e-6) p("erro", q.nome + ": o maior percurso até a saída tem " + br(q.distReal, 1) + " m e o limite é " + br(q.distMax, 0) + " m.", q.distFonte);
      /* IT 08 5.5.2.3 e nota a da Tabela 5: sem arranjo interno desenhado (salão, galpão, escritório aberto) o limite cai 30 % */
      if (q.distMax != null && q.distReal != null && q.distReal <= q.distMax + 1e-6 && q.distReal > q.distMax * 0.7) p("conferir", q.nome + ": o maior percurso tem " + br(q.distReal, 1) + " m. Se houver salão ou galpão sem o arranjo dos móveis desenhado, o limite cai 30 %, para " + br(q.distMax * 0.7, 0) + " m, e não passa.", "CBMMG IT 08 5.5.2.3 e Tabela 5, nota a");
      if (!q.pendente && q.corredor != null && q.corredor < q.larguraAcesso - 0.005) p("erro", q.nome + ": o corredor mais estreito tem " + br(q.corredor, 2) + " m e a conta pede " + br(q.larguraAcesso, 2) + " m.", q.larguraAcessoFonte);
      if (q.larguraEscada && q.escadaLargura != null && q.escadaLargura < q.larguraEscada - 0.005) p("erro", q.nome + ": a escada tem " + br(q.escadaLargura, 2) + " m e a conta pede " + br(q.larguraEscada, 2) + " m, para " + q.escadaPessoas + " pessoas do pavimento mais cheio que ela serve.", q.escadaFonte);
      q.portas.forEach(function (s) { var m1 = RG().portaVao(1); if (s.largura < m1.valor - 0.005) p("erro", q.nome + ": a porta de saída " + s.id + " tem vão livre de " + br(s.largura, 2) + " m e o mínimo é " + br(m1.valor, 2) + " m.", m1.fonte, [s.id]); });
      if (q.portaExigida && q.portas.length && q.portasLargura < q.portaExigida - 1e-6) p("erro", q.nome + ": as portas de saída somam " + br(q.portasLargura, 2) + " m e a conta pede " + br(q.portaExigida, 2) + " m.", "CBMMG IT 08 5.4.1");
      if (!q.saidas) p("erro", q.nome + ": não achei saída (" + (q.pav > num(X.L.acesso, 0) ? "escada que desça daqui; porta de sacada não conta" : "porta para fora") + ").", "CBMMG IT 08");
      var r = X.rt[q.pav]; if (r) Object.keys(r.amb).forEach(function (id) { if (r.amb[id].d == null) { var a = X.L.ambientes.filter(function (z) { return z.id === id; })[0]; p("erro", (a ? a.nome : id) + ": sem caminho até a saída. Confira a porta.", "CBMMG IT 08", [id]); } });
    });
    var DT = dep("PscipDetalhes", "./pscipdetalhes.js"), Hf = pf.hidrante; if (DT && DT.tomada && Hf) tem(X.eq, "hidrante").forEach(function (q) { if (!q.va || q.va.Altura_base == null) return; var t = DT.tomada(q.va); if (t < Hf.min - 0.005 || t > Hf.max + 0.005) p("erro", "Hidrante " + q.id + ": a tomada de água está a " + br(t, 2) + " m do piso e a IT 17 pede de " + br(Hf.min, 2) + " a " + br(Hf.max, 2) + " m. Mude a altura do abrigo.", "CBMMG IT 17", [q.id]); });
    /* o alarme do modelo é conferido aqui também: a nota da folha afirma "percurso de até 30 m", e ela só pode sair calada se for verdade */
    var AL = dep("IncAlarme", "./incalarme.js"); if (AL && AL.conferir) AL.conferir({ L: X.L, estado: X.estado, avaliarFam: X.avaliarFam }).forEach(function (q) { p(q.gravidade === "erro" ? "erro" : "conferir", q.texto, q.fonte, q.ids); });
    if (tem(X.eq, "spk").length) p("conferir", "Chuveiros automáticos: a folha mostra os pontos do modelo. Espaçamento, vazão e rede não são calculados aqui.", "CBMMG IT 18");
    var S = K.divisao ? RG().saidas(K.divisao, K.altura) : null; if (S && S.n > 1) X.mem.forEach(function (q) { if (q.saidas < S.n) p("erro", q.nome + ": a tabela pede " + S.n + " saídas e o modelo tem " + q.saidas + ".", S.fonte); });
    var cods = X.eq.filter(function (q) { return q.codigo; }).map(function (q) { return q.codigo; });
    if (X.medidas.some(function (m) { return m.id === "sinalizacao" && m.exige; })) { if (cods.indexOf("M1") < 0) p("falta", "Placa M1 (sistemas instalados na edificação): ponha uma na entrada principal.", "CBMMG IT 15 e IT 03 A.11"); if (/^F/.test(K.divisao) && cods.indexOf("M2") < 0) p("falta", "Placa M2 (lotação máxima): obrigatória nos locais de reunião de público.", "CBMMG IT 15"); }
    K.pendencias.forEach(function (q) { p("falta", q.texto, q.fonte); });
    if (X.K.cargaAssumida) p("conferir", "Carga de incêndio: usei a maior da divisão (" + br(K.qfi, 0) + " MJ/m²). Escolha a atividade certa nos Dados da edificação.", K.qfiFonte);
    if (X.semLote) p("falta", "Sem a divisa do lote no modelo não há implantação nem situação. Desenhe a divisa e gere de novo.", pf.escalas.fonte);
    [["proprietario", "o proprietário"], ["rt", "o responsável técnico"], ["local", "o endereço"], ["municipio", "o município"]].forEach(function (q) { if (!X.campos[q[0]]) p("falta", "Preencha " + q[1] + ": o campo saiu em branco no carimbo."); });
    if (tem(X.eq, "ilum").length) p("conferir", "Iluminação: nível de luz (lux) e autonomia são da NBR 10898, que não foi lida. Confira com o fabricante.", "NBR 10898 (não lida)");
    if (X.medidas.some(function (m) { return m.id === "brigada" && m.exige; })) p("conferir", "Brigada: o número de brigadistas é da IT 12, que não foi lida. O quadro-resumo sai com esse campo em branco.", "CBMMG IT 12 (não lida)");
    return out;
  }

  /* ------------------------------------------------------------ CARIMBO (IT 03, Anexo E.7: simples, no canto de baixo à direita) */
  var CAR = { w: 180, h: 92 };
  function carimbo(D, x, y, v, pf) {
    var d = DS(), C = "ARQ-TABELA"; function cabe(s, h, w) { s = txt(s); while (h > 1.8 && d.largTexto(s, h) > w) h -= 0.1; return h; }
    function cel(x0, y0, w, h, rot, val, hv) { D.ret(x + x0, y + y0, w, h, C); D.texto(x + x0 + 1.5, y + y0 + 3, rot, 2); if (txt(val)) { var ls = txt(val).split("\n"), hh = Math.min.apply(null, ls.map(function (s) { return cabe(s, hv || 2.8, w - 3); })), yy = y + y0 + 3 + (h - 3) / 2 - (ls.length - 1) * hh * 0.7 + hh * 0.42; ls.forEach(function (s, i) { D.texto(x + x0 + 1.5, yy + i * hh * 1.4, s, hh); }); } }
    D.fundo(x, y, CAR.w, CAR.h, "#fff"); D.ret(x, y, CAR.w, CAR.h, "INC-QUADRO"); D.ret(x, y, CAR.w, 13, C);
    D.texto(x + CAR.w / 2, y + 8.6, pf.tituloProjeto, cabe(pf.tituloProjeto, 4.6, CAR.w - 6), { al: "C", peso: 0.14 });
    cel(0, 13, 110, 12, "OBRA", v.obra); cel(110, 13, 70, 12, "OCUPAÇÃO", v.ocupacao); cel(0, 25, 110, 12, "ENDEREÇO", v.local + (v.bairro ? " - " + v.bairro : "")); cel(110, 25, 70, 12, "MUNICÍPIO", v.municipio + (v.municipio && v.uf && v.municipio.indexOf("/") < 0 ? "/" + v.uf : ""));
    cel(0, 37, 90, 17, "PROPRIETÁRIO OU RESPONSÁVEL PELO USO (ASSINATURA)", ""); cel(90, 37, 90, 17, "RESPONSÁVEL TÉCNICO (ASSINATURA)", "");
    D.texto(x + 45, y + 52.4, v.proprietario, cabe(v.proprietario, 2.5, 86), { al: "C" }); var rt = [v.rt, v.registro].filter(Boolean).join(" - "); D.texto(x + 135, y + 52.4, rt, cabe(rt, 2.5, 86), { al: "C" });
    D.ret(x, y + 54, 130, 24, C); D.texto(x + 1.5, y + 57, "CONTEÚDO", 2); var ls = AS().quebrar(v.conteudo, 2.6, 126).slice(0, 5); ls.forEach(function (s, i) { D.texto(x + 1.5, y + 61.4 + i * 3.8, s, 2.6); });
    D.ret(x + 130, y + 54, 50, 24, C); D.texto(x + 131.5, y + 57, "FOLHA", 2); D.texto(x + 155, y + 70.5, v.folha, 9, { al: "C", peso: 0.2 });
    cel(0, 78, 60, 14, "ESCALA", v.escala); cel(60, 78, 40, 14, "DATA", v.data); cel(100, 78, 80, 14, "ART / RRT", v.art);
  }

  /* ------------------------------------------------------------ GERAR */
  var FMT = [{ id: "A1", w: 841, h: 594 }, { id: "A0", w: 1189, h: 841 }], MG = { e: 25, o: 10 };
  function falha(t) { return { ok: false, folhas: [], avisos: [t], motivo: t }; }
  function gerar(modelo, opcoes) {
    var op = opcoes || {}, B = normalizar(op.bombeiro), pf = perfil(B.uf), Aq = dep("ArqPranchas", "./arqpranchas.js");
    if (!pf) return falha("As folhas do Corpo de Bombeiros de " + (B.uf || "seu estado") + " estão em preparação: ainda não temos as regras completas desse estado. Escolha Minas Gerais ou use as folhas comuns.");
    if (!Aq || !Aq._cad || !DS() || !DG() || !LM() || !IA() || !IG() || !RG() || !IS()) return falha("Os motores das folhas do Bombeiro não carregaram. Feche e abra o programa de novo.");
    var rec = recusaEscala(pf, B); if (rec) return falha(rec);
    var div = txt(B.dados.divisao).toUpperCase(); if (!div) return falha("Escolha a ocupação da edificação em Dados da edificação: sem ela não há como saber o que o Bombeiro exige.");
    if (div === "A-1") return falha("Casa de uma família só (A-1) é isenta das medidas do Corpo de Bombeiros em Minas Gerais (IT 01 A.4.1): não há projeto para protocolar.");
    var feitas = null, r = Aq._cad(modelo, op, { area: { x: 0, y: 0, w: 1140, h: 800 } }, function (c) { feitas = montar(c, modelo, op, B, pf, div); return feitas; });
    if (!feitas) return { ok: false, folhas: [], avisos: arr(r && r.avisos) };
    feitas.avisos = arr(r.avisos).filter(function (a) { return !/^Limites (do município|de EXEMPLO)|não tem fases|beiralNaProjecao|taxa de ocupa/i.test(a); }).filter(function (a, i, T) { return T.indexOf(a) === i; });
    feitas.imagensPorChave = r.imagensPorChave || {}; feitas.jogo = "bombeiro"; feitas.tituloPdf = "Projeto de prevenção e combate a incêndio e pânico"; feitas.cliente = txt(op.proprietario || op.contratante); return feitas;
  }
  function preparar(modelo, B, div, pf) {
    var A = IA(), dados = copia(B.dados); dados.divisao = div; var L = A.leitura(modelo.estado, modelo.avaliarFam, dados), med = A.medidasDoModelo(L, div), K = RG().classificar(dados, med), X = { L: L, med: med, K: K, B: B, dados: dados, estado: modelo.estado, avaliarFam: modelo.avaliarFam, rt: [] };
    med.pavimentos.forEach(function (ip) { X.rt[ip] = rotas(L, ip); });
    X.eq = equipamentos(L, modelo.estado, modelo.avaliarFam); X.mem = memoria(L, med, K, X.rt, modelo.estado); X.medidas = medidasExigidas(pf, K, med, X.eq, dados); X.tabela = tabelaDaIT(X.medidas);
    X.legenda = legenda(X); X.placas = placasUsadas(X); return X;
  }
  /* a implantação começa em 1/100; lote que passaria de 200 mm no papel cai para a escala seguinte que a IT 03 aceita, e a folha não cresce por causa de um lote vazio */
  function escalaLote(L, ter) { var C = arr(ter && ter.contorno), b = [1e9, 1e9, -1e9, -1e9], e; C.forEach(function (p) { b = [Math.min(b[0], p[0]), Math.min(b[1], p[1]), Math.max(b[2], p[0]), Math.max(b[3], p[1])]; }); if (!C.length) return L[0]; var m = Math.max(b[2] - b[0], b[3] - b[1]) * 1000; for (e = 0; e < L.length - 1; e++) if (m / L[e] <= 200) return L[e]; return L[L.length - 1]; }
  /* peça longe do prédio (recalque no passeio, hidrante de coluna, central de GLP) é da implantação: na planta ela só empurrava a vista para longe */
  function marcarFora(X, c) { var b = caixa(arr((c.depois || c.dados).paredes).filter(function (w) { return !w.muro; }), []); if (X.semLote || b[0] > b[2]) return; X.eq.forEach(function (q) { q.fora = q.p[0] < b[0] - 1.5 || q.p[0] > b[2] + 1.5 || q.p[1] < b[1] - 1.5 || q.p[1] > b[3] + 1.5; }); }
  function montar(c, modelo, op, B, pf, div) {
    var g = DG(), E = estilo(op.padrao), blocos = [], lm = LM()._int, X = preparar(modelo, B, div, pf), idx = c.idx, lote = !!(idx.terreno && idx.terreno.contorno), i;
    c.E = E; c.pf = { escalas: { planta: pf.escalas.planta, corte: pf.escalas.corte, fachada: pf.escalas.fachada, implantacao: B.escalaImplantacao || escalaLote(pf.escalas.implantacao, idx.terreno), situacao: B.escalaSituacao || 1000 }, situacoes: pf.situacoes, quadro: pf.quadro, legislacao: pf.legislacao, tabelas: pf.tabelas };
    c.legal = LM().normalizar(op.legal || {}); if (!c.legal.rua && op.rua) c.legal.rua = txt(op.rua).trim(); c.legalFeito = {}; c.simples = true; c.numeroDe = function () { return "(não gerada)"; }; if (lote) c.op.passeio = lm.larguraCalcada(c);
    var ar = X.ar = LM().areas(c); X.areaPav = {}; ar.pavimentos.forEach(function (q, k) { X.areaPav[k] = q; }); X.semLote = !lote; marcarFora(X, c);
    var emp = op.empresa, v = X.campos = { obra: B.obra || txt(op.obra), ocupacao: AS().quebrar(div + " - " + txt(X.K.descricao), 2.3, 64).slice(0, 2).join("\n"), local: B.local || c.legal.local || txt(op.local), bairro: B.bairro || c.legal.bairro, municipio: B.municipio, uf: pf.id, proprietario: B.proprietario || txt(op.proprietario) || c.legal.proprietario, rt: B.rt || txt(op.responsavel), registro: B.registro || txt(op.registro), art: B.art, data: B.data || txt(op.data) || dataHoje() }; void emp;
    X.conferencia = conferir(X, pf);
    function bloco(id, grupo, titulo, fn) {
      var D = DS().novo(E, true), b; c.D = D; c.def = { id: id, pav: 0, numero: "" };
      try { b = g.capturar(D, fn); } catch (e) { c.avisos.push(titulo + ": " + (e && e.message ? e.message : String(e))); if (op.depurar) throw e; return; }
      if (b.box) blocos.push({ id: id, g: grupo, titulo: titulo, w: b.box[2] - b.box[0], h: b.box[3] - b.box[1], bloco: b });
    }
    function comTitulo(nome, escala, area, fn) { var D = c.D, m0 = g.marca(D), r = fn(), rec = g.recorte(D, m0, g.marca(D)); if (rec.box) { var x = rec.box[0], y = rec.box[3] + 5; D.texto(x, y + 4, nome, 4, { peso: 0.12 }); D.texto(x, y + 8.4, escala ? "ESCALA: 1/" + escala : "SEM ESCALA", 2.5); if (area) D.texto(x, y + 12.4, "ÁREA: " + area, 2.5); } return r; }
    X.med.pavimentos.forEach(function (ip) {
      var nome = nomePav(X, ip), a = X.areaPav[pavDoDesenho(c, X, ip)];
      bloco("planta-" + (ip + 1), "planta", "PLANTA " + nome, function () { var D = c.D, q = X.mem.filter(function (z) { return z.pav === ip; })[0]; comTitulo("Planta " + frase(nome), pf.escalas.planta, a ? m2(a.total) : "", function () { planta(c, X, ip, false); }); void D; void q; });
      var q = X.mem.filter(function (z) { return z.pav === ip; })[0]; if (q) bloco("memoria-" + (ip + 1), "planta", "POPULAÇÃO E SAÍDAS", function () { quadroMemoria(c, X, q); });
      if (X.eq.some(function (z) { return z.pav === ip && EH.spk.test(z.simb); })) bloco("chuveiros-" + (ip + 1), "planta", "CHUVEIROS AUTOMÁTICOS " + nome, function () { comTitulo("Chuveiros automáticos: " + frase(nome), pf.escalas.planta, "", function () { planta(c, X, ip, true); }); });
    });
    if (lote) {
      bloco("implantacao", "lote", "IMPLANTAÇÃO", function () { lm.implantacao(c, ar); var Mi = lm.mapa(c, c.pf.escalas.implantacao); X.eq.forEach(function (q) { if (q.fora) porSimbolo(c.D, Mi, q); }); }); bloco("situacao", "lote", "SITUAÇÃO", function () { lm.situacao(c); });
    }
    var cts = arr(c.cortes); if (cts.length) bloco("corte-a", "vista", "CORTE A-A", function () { var ct = copia(cts[0]); ct.letra = "A"; lm.corte(c, ct, "Corte A - A"); });
    bloco("fachada", "vista", "FACHADA", function () { lm.fachada(c, 0, "Fachada"); });
    bloco("quadro-e2", "quadro", "QUADRO INFORMATIVO", function () { quadroE2(c, X); });
    bloco("quadro-areas", "quadro", "QUADRO DE ÁREAS", function () { quadroAreas(c, X); });
    if (X.legenda.length) bloco("legenda", "quadro", "LEGENDA", function () { quadroLegenda(c, X); });
    if (X.placas.length) bloco("placas", "quadro", "SINALIZAÇÃO", function () { quadroPlacas(c, X); });
    bloco("notas", "quadro", "NOTAS", function () { notas(c.D, 0, 0, 160, "NOTAS GERAIS", textosNotas(X)); });
    if (!B.semDetalhes && DT()) DT().lista(X, pf).forEach(function (t) { bloco("det-" + t.id, "detalhe", "DETALHE: " + t.titulo, function () { t.desenhar(c.D, { titulo: function (nome, x, y) { c.D.texto(x, y + 3.4, nome, 3.2, { peso: 0.12 }); c.D.texto(x, y + 7.2, "SEM ESCALA", 2.5); }, simbolo: simbolo, cor: COR }); }); });

    /* 1ª folha: o quadro, a legenda, as áreas, a implantação; depois as plantas com a memória ao lado; por último os detalhes. É a ordem da tabela do pedido e do modelo da IT 03. */
    var ord = { "quadro-e2": 0, "quadro-areas": 1, legenda: 2, placas: 3, notas: 4, implantacao: 5, situacao: 6 };
    function gr(b) { return ord[b.id] != null ? 0 : (/^(planta|memoria)/.test(b.id) ? 1 : (b.g === "vista" ? 2 : (/^chuveiros/.test(b.id) ? 3 : 4))); }
    blocos.forEach(function (b, k) { b.ord = gr(b) * 1000 + (ord[b.id] != null ? ord[b.id] : k); }); blocos.sort(function (p, q) { return p.ord - q.ord; });
    var pede = [Math.max.apply(null, blocos.map(function (b) { return b.w; })), Math.max.apply(null, blocos.map(function (b) { return b.h; }))], fmt = null, sW = CAR.w + 2, sH = CAR.h + 2;
    FMT.some(function (f) { var W = f.w - MG.e - MG.o - 8, H = f.h - 2 * MG.o - 8; if (pede[0] <= W && pede[1] <= H) { fmt = f; return true; } return false; });
    /* a IT 03 não obriga formato de papel e pede para não dividir a planta: maior que A0 vira folha sob medida */
    if (!fmt) { fmt = { id: "ESPECIAL", w: Math.ceil(Math.max(1189, pede[0] + MG.e + MG.o + 12)), h: Math.ceil(Math.max(841, pede[1] + 2 * MG.o + 12)) }; c.avisos.push("A planta é maior que a A0 em 1/100: a folha saiu com " + fmt.w + " x " + fmt.h + " mm para não dividir o desenho (a IT 03 não obriga formato de papel)."); }
    var W = fmt.w - MG.e - MG.o - 8, H = fmt.h - 2 * MG.o - 8, lista = arrumar(blocos, W, H, sW, sH), tampa = []; lista.forEach(function (f) { tampa = tampa.concat(lm.cobertos(f, W, H, sW, sH)); }); if (tampa.length) X.conferencia.push({ nivel: "erro", texto: "Desenho encoberto na folha: " + tampa.join(", ") + ".", fonte: "", ids: [] });
    var verif = { total: 0, textoTexto: 0, textoLinha: 0, foraJanela: 0, blocosSobrepostos: tampa.length, blocosCortados: 0, blocosPerto: 0, porFolha: [] }, X0 = MG.e + 4, Y0 = MG.o + 4, prefixo = "INC";
    var folhas = lista.map(function (f, k) {
      var D = DS().novo(E, true), rot = dois(k + 1), num0 = prefixo + "-" + rot, mapaB = {}, esc0 = {}; f.forEach(function (q) { mapaB[q.b.id] = q.b.bloco; var t = q.b.id; esc0[t] = /^(planta|chuveiros|corte|fachada)/.test(t) ? "1:" + pf.escalas.planta : (t === "implantacao" ? "1:" + c.pf.escalas.implantacao : (t === "situacao" ? "1:" + c.pf.escalas.situacao : "SEM ESCALA")); });
      g.compor(D, { itens: f.map(function (q) { return { id: q.b.id, x: q.x, y: q.y, w: q.b.w, h: q.b.h }; }) }, mapaB, { x: X0, y: Y0 }, { escalas: esc0, numerar: false });
      var cf = DS().conferir(D, [MG.e, MG.o, fmt.w - MG.o, fmt.h - MG.o]); verif.textoTexto += cf.textoTexto.length; verif.textoLinha += cf.textoLinha.length; verif.foraJanela += cf.foraJanela.length; verif.total += cf.total; verif.porFolha.push({ numero: num0, textoTexto: cf.textoTexto, textoLinha: cf.textoLinha, foraJanela: cf.foraJanela });
      var F = DS().novo(E, false), z = copia(v), tit = f.map(function (q) { return q.b; }).sort(function (p, q) { return p.ord - q.ord; }).map(function (b) { return b.titulo; }), nd = tit.filter(function (t) { return /^DETALHE/.test(t); }).length; tit = tit.filter(function (t, q, A) { return A.indexOf(t) === q && !/^DETALHE/.test(t); }); if (nd) tit.push("DETALHES DE INSTALAÇÃO");
      F.ret(MG.e, MG.o, fmt.w - MG.e - MG.o, fmt.h - 2 * MG.o, "INC-QUADRO"); z.conteudo = tit.join(", "); z.escala = "INDICADA"; z.folha = rot + "/" + dois(lista.length); carimbo(F, fmt.w - MG.o - CAR.w, fmt.h - MG.o - CAR.h, z, pf);
      if (B.nota) F.texto(MG.e + 4, fmt.h - MG.o - 3, B.nota, 2.5);
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + n(fmt.w) + 'mm" height="' + n(fmt.h) + 'mm" viewBox="0 0 ' + n(fmt.w) + " " + n(fmt.h) + '" font-family="' + esc(AS().FONTE.css) + '" data-folha="bombeiro-' + rot + '" data-numero="' + num0 + '"><title>' + esc(num0 + " - " + tit.slice(0, 3).join(", ")) + '</title><rect x="0" y="0" width="' + n(fmt.w) + '" height="' + n(fmt.h) + '" fill="#fff"/><g data-corpo="1">' + soVermelho(D.svg()) + '</g><g data-folha-moldura="1">' + F.svg() + "</g></svg>";
      if (/NaN|undefined/.test(svg)) c.avisos.push("Folha " + num0 + ": há valor inválido no desenho.");
      return { id: "bombeiro-" + rot, tipo: "bombeiro", tipos: ["bombeiro"], rotulo: rot, numero: num0, titulo: tit.slice(0, 3).join(", "), formato: fmt.id, escala: "INDICADA", svg: svg, blocos: f.map(function (q) { return q.b.id; }) };
    });
    return { ok: folhas.length > 0, folhas: folhas, formato: fmt.id, escalaPlanta: pf.escalas.planta, indices: idx, lista: folhas.map(function (f) { return { numero: f.numero, titulo: f.titulo, formato: f.formato, escala: f.escala }; }), verificacao: verif, prefixo: prefixo, revisao: txt(op.revisao) || "R00",
      bombeiro: { perfil: pf.id, classe: X.K, medidas: X.medidas, memoria: X.mem, legenda: X.legenda, placas: X.placas, rotas: X.rt, areas: ar, campos: v, conferencia: X.conferencia, quadros: quadrosResumo(X), equipamentos: X.eq } };
  }
  function frase(s) { s = txt(s).replace(/^- /, "").toLowerCase(); return s.charAt(0).toUpperCase() + s.slice(1); }
  function dataHoje() { var d = new Date(); return dois(d.getDate()) + "/" + dois(d.getMonth() + 1) + "/" + d.getFullYear(); }
  function nomePav(X, ip) { var t = txt(X.L.pavs[ip] && X.L.pavs[ip].nome).toUpperCase() || "PAVIMENTO " + (ip + 1); return /PAV|T[ÉE]RREO|SUPERIOR|SUBSOLO/.test(t) ? t : "- " + t; }
  /* os pavimentos do leitor de incêndio e os do desenho vêm de leituras diferentes: casa pela cota */
  function pavDoDesenho(c, X, ip) { var y = num(X.L.pavs[ip] && X.L.pavs[ip].cota, 0), m = ip, e = 1e9; arr(c.dados.pavimentos).forEach(function (p, k) { var q = Math.abs(num(p.cota, 0) - y); if (q < e) { e = q; m = k; } }); return m; }
  /* o telhado e a porta vêm coloridos do corte e da fachada da arquitetura: aqui viram cinza. Só o vermelho e as cores das placas (IT 15) ficam */
  function soVermelho(svg) { var S = IS().COR, L = { "#ff0000": 1, "#ffd9d9": 1 }; Object.keys(S).forEach(function (k) { L[txt(S[k]).toLowerCase()] = 1; }); return svg.replace(/(fill|stroke)="(#[0-9a-fA-F]{6})"/g, function (t, at, h) { if (L[h.toLowerCase()]) return t; if (at === "stroke") return 'stroke="' + cinza(h) + '"'; var v = [1, 3, 5].map(function (i) { return parseInt(h.slice(i, i + 2), 16); }), y = ("0" + Math.round(0.3 * v[0] + 0.59 * v[1] + 0.11 * v[2]).toString(16)).slice(-2); return 'fill="#' + y + y + y + '"'; }); }
  /* encaixe na ordem: cada bloco vai para o primeiro lugar livre da folha em que o grupo dele começou, ou de uma seguinte. Não volta para trás de propósito: planta no meio dos quadros confunde quem analisa */
  var GAP = 11;
  function arrumar(B, W, H, sW, sH) {
    var F = [], ini = {};
    function lugar(f, b) {
      var R = f.map(function (q) { return [q.x, q.y, q.x + q.b.w + GAP, q.y + q.b.h + GAP]; }).concat([[W - sW - GAP, H - sH - GAP, W + GAP * 2, H + GAP * 2]]), X = [0], Y = [0], m = null; f.forEach(function (q) { X.push(q.x + q.b.w + GAP, q.x); Y.push(q.y + q.b.h + GAP, q.y); });
      X.forEach(function (x) { Y.forEach(function (y) { if (x + b.w > W + 0.01 || y + b.h > H + 0.01) return; if (R.some(function (r, i) { var u = i === f.length ? GAP : 0; return x < r[2] - 0.01 && x + b.w > r[0] + (u ? 0 : -GAP) + 0.01 && y < r[3] - 0.01 && y + b.h > r[1] + (u ? 0 : -GAP) + 0.01; })) return; var cst = x + y * 0.55; if (!m || cst < m.c - 0.01) m = { x: x, y: y, c: cst }; }); }); return m;
    }
    B.forEach(function (b) {
      var g0 = Math.floor(b.ord / 1000), k = ini[g0] != null ? ini[g0] : Math.max(0, g0 === 1 ? 0 : 0), pos = null;
      for (; !pos; k++) { if (!F[k]) { F[k] = []; pos = lugar(F[k], b) || { x: 0, y: 0 }; } else pos = lugar(F[k], b); if (pos) { F[k].push({ b: b, x: pos.x, y: pos.y }); if (ini[g0] == null) ini[g0] = k; } }
    });
    return F;
  }

  /* ------------------------------------------------------------ QUADROS-RESUMO (Anexo E.3): dados para o PDF A4 e a tela. Campo que depende de norma não lida sai vazio */
  function quadrosResumo(X) {
    var out = [], q, s = X.med.pavimentos.map(function (ip) { return X.mem.filter(function (z) { return z.pav === ip; })[0]; });
    function exige(id) { return X.medidas.some(function (m) { return m.id === id && (m.exige || m.projetada); }); }
    if (exige("brigada")) { q = { id: "E.3.1", titulo: "QUADRO-RESUMO DA BRIGADA DE INCÊNDIO", colunas: ["Pavimento", "População fixa", "Nº de brigadistas", "Nível de treinamento"], linhas: s.map(function (z) { return [z.nome, "", "", ""]; }), pendente: "População fixa e brigadistas: IT 12 não lida." }; q.linhas.push(["TOTAL", "", "", ""]); out.push(q); }
    if (exige("hidrantes")) out.push({ id: "E.3.2", titulo: "QUADRO-RESUMO DO SISTEMA DE HIDRANTES", colunas: ["Item", "Valor"], linhas: [["Tipo do sistema", ""], ["Reserva técnica de incêndio (m³)", ""], ["Tipo de reservatório", ""], ["Vazão e pressão no hidrante mais desfavorável", ""], ["Pressão no hidrante mais favorável", ""], ["Potência da bomba principal", ""], ["Bomba de pressurização (jockey)", ""], ["Mangueiras: tipo, diâmetro e comprimento", ""], ["Quantidade de hidrantes", String(tem(X.eq, "hidrante").length)], ["Outras informações", ""]], pendente: "Os valores do cálculo hidráulico vêm do módulo de incêndio do hidrossanitário: transcreva e assine." });
    if (exige("chuveiros")) out.push({ id: "E.3.3", titulo: "QUADRO-RESUMO DO SISTEMA DE CHUVEIROS AUTOMÁTICOS", colunas: ["Item", "Valor"], linhas: [["Classificação do risco", ""], ["Quantidade de chuveiros", String(tem(X.eq, "spk").length)], ["Área de operação (m²)", ""], ["Densidade (mm/min)", ""], ["Reserva técnica (m³)", ""], ["Vazão e pressão da bomba", ""]], pendente: "Dados do cálculo dos chuveiros: preencha pelo memorial." });
    if (tem(X.eq, "glp").length) out.push({ id: "E.3.4", titulo: "QUADRO-RESUMO DE GASES INFLAMÁVEIS", colunas: ["Item", "Valor"], linhas: [["Tipo de gás", "GLP"], ["Quantidade de centrais", String(tem(X.eq, "glp").length)], ["Capacidade total (kg)", ""], ["Local da central", ""]], pendente: "Capacidade e afastamentos: a IT de GLP não foi lida." });
    return out;
  }

  /* os quadros-resumo em folhas A4 em pé, prontos para o PDF (ArqPranchas.exportar). Campo que o programa não sabe sai VAZIO, para preencher à mão: nunca um traço ou um zero */
  function anexos(r) {
    var b = r && r.bombeiro; if (!b || !arr(b.quadros).length) return null; var E = estilo();
    return { ok: true, jogo: "bombeiro", tituloPdf: "Quadros-resumo - IT 03, Anexo E.3", folhas: b.quadros.map(function (q, i) {
      var D = DS().novo(E, false), v = b.campos, W = 170, nc = q.colunas.length, cs = nc === 2 ? [100, 70] : q.colunas.map(function () { return W / nc; }), y = 28;
      D.texto(25, y, txt(v.obra), 3.5, { peso: 0.12 }); D.texto(25, y + 5.5, [v.ocupacao.replace(/\n/g, " "), v.local, v.municipio ? v.municipio + "/" + v.uf : ""].filter(Boolean).join(" · ").slice(0, 110), 2.5); y += 14;
      var t = tabela(D, 25, y, cs, [{ cels: q.colunas, cab: true }].concat(q.linhas.map(function (l) { return { cels: l, min: 9 }; })), { titulo: q.titulo, h: 2.8, al: ["E", "C", "C", "C", "C"] }); y = t.y + 34;
      D.linha(65, y, 155, y, "ARQ-FINA"); D.texto(110, y + 4.5, [v.rt, v.registro].filter(Boolean).join(" - "), 2.8, { al: "C" }); D.texto(110, y + 8.6, "Responsável técnico", 2.5, { al: "C" });
      return { id: "quadro-" + (i + 1), numero: q.id, titulo: q.titulo, formato: "A4", escala: "", blocos: [], svg: '<svg xmlns="http://www.w3.org/2000/svg" width="210mm" height="297mm" viewBox="0 0 210 297" font-family="' + esc(AS().FONTE.css) + '"><title>' + esc(q.titulo) + '</title><rect x="0" y="0" width="210" height="297" fill="#fff"/>' + D.svg() + "</svg>" };
    }) };
  }
  var Pscip = { VERSAO: 1, gerar: gerar, anexos: anexos, normalizar: normalizar, perfil: perfil, recusaEscala: recusaEscala, preparar: preparar, rotas: rotas, equipamentos: equipamentos, memoria: memoria, conferir: conferir, simbolo: simbolo, tabela: tabela, estilo: estilo, COR: COR, _int: { cinza: cinza, simplificar: simplificar, arrumar: arrumar, tem: tem, EH: EH, notas: notas, carimbo: carimbo, CAR: CAR, listasDoPav: listasDoPav, caixa: caixa, frase: frase, dataHoje: dataHoje, nomePav: nomePav, nivel: nivel, escalaLote: escalaLote, pavDoDesenho: pavDoDesenho } };
  global.Pscip = Pscip;
  if (typeof module !== "undefined" && module.exports) module.exports = Pscip;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
