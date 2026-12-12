/* =====================================================================
 * infilumpranchas.js — PRANCHAS DA ILUMINAÇÃO VIÁRIA (INF-11, NativBIM Infra). Motor PURO (ES5, Node-testável). Mesmo caminho do bueiro (js/infbueiropranchas.js):
 * desenho do js/acopranchas.js (penas, letra RomanS), carimbo RA do js/prancha.js INTOCADO, saída em SVG por folha (o PDF vetorial é do js/svgpdf.js). Texto nenhum nasce sobre outro.
 *   InfIlumPranchas.gerar(d, opcoes) -> { ok, folhas:[{ id, rotulo, numero, titulo, formato, escala, svg, caixas, area }], avisos }
 *   d: { ilum: resultado de InfIlum.resolver (com .op, .A, .postes, .fotometria, .rede) }
 * FOLHAS (A1 paisagem): 1 PLANTA GERAL (a pista, os postes numerados, o trecho calculado); 2 PLANTA FOTOMÉTRICA (a grade colorida por faixa de iluminância sobre a pista e as calçadas,
 * os postes, a legenda e a tabela Emed/Emin/Emax/U0/Uh); 3 QUADRO (luminária, requisitos informados, circuitos e quedas de tensão, quantitativos, pendências).
 * ⚠ NBR 5101 NÃO está na biblioteca: a folha diz "NÃO VERIFICADO contra a norma" e os requisitos são os INFORMADOS pela pessoa, com a fonte que ela digitou.
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function Ar() { return dep("AcoPranchas", "./acopranchas.js"); }
  function PR() { return dep("Prancha", "./prancha.js"); }
  function EX() { return dep("InfEixo", "./infeixo.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function n(v) { return fin(v) ? String(Math.round(v * 1000) / 1000) : "NaN"; }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function fm(v, c) { return v != null && fin(Number(v)) ? (Math.round(Number(v) * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ",") : "-"; }
  function dois(k) { return ("0" + k).slice(-2); }
  function hoje() { var dt = new Date(); return dois(dt.getDate()) + "/" + dois(dt.getMonth() + 1) + "/" + dt.getFullYear(); }
  var VERMELHO = "#c00000", SER = [100, 200, 250, 500, 750, 1000, 1500, 2000, 2500, 5000, 7500, 10000];
  /* faixas de iluminância (lux) e cores — escala sequencial clara→escura (lê-se em impressão cinza: a legenda numera as faixas) */
  var CORES = ["#fde68a", "#fcd34d", "#fbbf24", "#f59e0b", "#d97706", "#b45309"];
  function faixas(vmin, vmax) {
    var passo = (vmax - vmin) / CORES.length, f = [], i;
    if (!(passo > 0)) return [{ a: vmin, b: vmax, cor: CORES[2] }];
    for (i = 0; i < CORES.length; i++) f.push({ a: vmin + i * passo, b: vmin + (i + 1) * passo, cor: CORES[i] });
    return f;
  }
  function corDe(F, v) { var i; for (i = 0; i < F.length; i++) if (v < F[i].b - 1e-12 || i === F.length - 1) return F[i].cor; return F[F.length - 1].cor; }
  function escolher(extM, dispMm) { var i; for (i = 0; i < SER.length; i++) if (extM * 1000 / SER[i] <= dispMm) return SER[i]; return SER[SER.length - 1]; }
  function bbox(pts) { var b = [Infinity, Infinity, -Infinity, -Infinity]; pts.forEach(function (p) { b[0] = Math.min(b[0], p[0]); b[1] = Math.min(b[1], p[1]); b[2] = Math.max(b[2], p[0]); b[3] = Math.max(b[3], p[1]); }); return b; }
  function bordas(A, sp, s0, s1) {
    var X = EX(), L = { E: [], C: [], D: [] }, passo = Math.max(2, (s1 - s0) / 120), s;
    for (s = s0; s <= s1 + 1e-9; s += passo) { var q = X.coordenada(A, Math.min(s, s1), 0); L.C.push([q.x, q.z]); var e = X.coordenada(A, Math.min(s, s1), -sp.E), d = X.coordenada(A, Math.min(s, s1), sp.D); L.E.push([e.x, e.z]); L.D.push([d.x, d.z]); }
    return L;
  }
  /* mapa mundo → papel dentro de uma caixa [x,y,w,h] do desenho, escala da série, com o norte para cima (z cresce para o sul) */
  function enquadrar(pts, cx, cy, cw, ch, margem) {
    var b = bbox(pts), W = Math.max(b[2] - b[0], 1), H = Math.max(b[3] - b[1], 1), esc0 = SER[SER.length - 1], i;
    for (i = 0; i < SER.length; i++) if (W * 1000 / SER[i] <= cw - 2 * margem && H * 1000 / SER[i] <= ch - 2 * margem) { esc0 = SER[i]; break; }
    var k = 1000 / esc0, ox = cx + (cw - W * k) / 2, oy = cy + (ch - H * k) / 2;
    return { esc: esc0, k: k, P: function (x, z) { return [ox + (x - b[0]) * k, oy + (z - b[1]) * k]; } };
  }
  function rotuloLum(o) { return o.fot && o.fot.nome ? txt(o.fot.nome) : "SEM ARQUIVO FOTOMETRICO"; }

  /* ---------------- PLANTA GERAL ---------------- */
  function folhaGeral(c) {
    var D = c.D, T = c.E.T, area = c.geo.area, r = c.d.ilum, A = r.A, sp = r.postes.semiPista, P = r.postes.postes, s0 = A.def.estacaInicial, s1 = A.sFim, i;
    D.texto(area.x + 4, area.y + 8, "PLANTA GERAL DA ILUMINACAO VIARIA - " + txt(r.nome).toUpperCase(), T.titulo, { peso: 0.3 });
    var bd = bordas(A, sp, s0, s1), pts = [].concat(bd.E, bd.D); P.forEach(function (p) { pts.push([p.x, p.z], [p.lx, p.lz]); });
    var bx0 = area.x + 4, by0 = area.y + 16, bw = area.w - 8, bh = area.h - 16 - 24, en = enquadrar(pts, bx0, by0, bw, bh, 14);
    D.ret(bx0, by0, bw, bh, "MET-TABELA");
    function poli(L, cam) { D.poli(L.map(function (p) { return en.P(p[0], p[1]); }), cam, false); }
    poli(bd.E, "MET-PRINCIPAL"); poli(bd.D, "MET-PRINCIPAL"); poli(bd.C, "MET-EIXO");
    var area4 = [bx0 + 1, by0 + 1, bx0 + bw - 1, by0 + bh - 1], tam = Math.max(0.9, 1.2 * en.k / 1000 * 1000 / en.esc);
    P.forEach(function (p) {
      var a = en.P(p.x, p.z), b = en.P(p.lx, p.lz);
      D.linha(a[0], a[1], b[0], b[1], "MET-SECUNDARIO"); D.circ(a[0], a[1], 1.1, "MET-PRINCIPAL"); D.ponto(b[0], b[1], 0.7, "#000");
      D.textoLivre([a[0] + (p.lado === "D" ? 2.5 : -2.5), a[1] + (p.lado === "D" ? 5 : -3)], String(p.n), T.nota * 0.8, area4, { passo: 0.5 });
    });
    var ja = r.fotometria && r.fotometria.ok ? r.fotometria.janela : null;
    if (ja) { [ja.a, ja.b].forEach(function (s) { var q1 = EX().coordenada(A, s, -sp.E - 3), q2 = EX().coordenada(A, s, sp.D + 3), a = en.P(q1.x, q1.z), b = en.P(q2.x, q2.z); D.linha(a[0], a[1], b[0], b[1], "MET-FINA", ' stroke-dasharray="2 1"'); }); }
    var ly = by0 + bh + 6;
    D.texto(bx0, ly, "ESCALA 1:" + en.esc + " - COTAS EM METROS - CIRCULO = POSTE NUMERADO, PONTO = LUMINARIA (PONTA DO BRACO) - TRACEJADO = TRECHO CALCULADO (PLANTA FOTOMETRICA)", T.nota * 0.9, {});
    D.texto(bx0, ly + 7, P.length + " POSTES - ESPACAMENTO " + fm(r.op.espacamento, 2) + " M - RECUO " + fm(r.op.recuo, 2) + " M - ALTURA " + fm(r.op.altura, 2) + " M - BRACO " + fm(r.op.braco, 2) + " M - DISPOSICAO " + txt(r.op.disposicao).toUpperCase(), T.nota * 0.9, {});
    return { escala: "1:" + en.esc };
  }

  /* ---------------- PLANTA FOTOMÉTRICA ---------------- */
  function folhaFoto(c) {
    var D = c.D, T = c.E.T, area = c.geo.area, r = c.d.ilum, F = r.fotometria, A = r.A, X = EX(), P = r.postes.postes;
    D.texto(area.x + 4, area.y + 8, "PLANTA FOTOMETRICA - ILUMINANCIA HORIZONTAL (LUX) - " + txt(r.nome).toUpperCase(), T.titulo, { peso: 0.3 });
    if (!F || !F.ok) { D.texto(area.x + 10, area.y + 24, "PENDENTE: SEM CALCULO FOTOMETRICO - " + txt(arr(F && F.pendencias)[0] || arr(r.pendencias)[0] || "falta o arquivo IES/LDT").toUpperCase(), T.nota, { cor: VERMELHO }); return { escala: "-" }; }
    var man = !!F.fm, vals = [], quads = [];
    F.grade.forEach(function (g) {
      g.celulas.forEach(function (cl) {
        var v = man ? cl.E * F.fm : cl.E; vals.push(v);
        var a = X.coordenada(A, cl.s - g.dl / 2, cl.off - g.dof / 2), b = X.coordenada(A, cl.s - g.dl / 2, cl.off + g.dof / 2), cc = X.coordenada(A, cl.s + g.dl / 2, cl.off + g.dof / 2), d = X.coordenada(A, cl.s + g.dl / 2, cl.off - g.dof / 2);
        quads.push({ q: [[a.x, a.z], [b.x, b.z], [cc.x, cc.z], [d.x, d.z]], v: v });
      });
    });
    var vmin = Math.min.apply(null, vals), vmax = Math.max.apply(null, vals), FX = faixas(vmin, vmax), pts = [];
    quads.forEach(function (q) { q.q.forEach(function (p) { pts.push(p); }); });
    var ja = F.janela, near = P.filter(function (p) { return p.s >= ja.a - 3 && p.s <= ja.b + 3; }); near.forEach(function (p) { pts.push([p.x, p.z], [p.lx, p.lz]); });
    var bx0 = area.x + 4, by0 = area.y + 16, bw = area.w - 8 - 0, bh = area.h - 16 - 74, en = enquadrar(pts, bx0, by0, bw, bh, 8);
    D.ret(bx0, by0, bw, bh, "MET-TABELA");
    quads.forEach(function (q) { D.cheio(q.q.map(function (p) { return en.P(p[0], p[1]); }), corDe(FX, q.v)); });
    var sp = r.postes.semiPista, bd = bordas(A, sp, ja.a, ja.b);
    [bd.E, bd.D].forEach(function (L) { D.poli(L.map(function (p) { return en.P(p[0], p[1]); }), "MET-PRINCIPAL", false); });
    var area4 = [bx0 + 1, by0 + 1, bx0 + bw - 1, by0 + bh - 1];
    near.forEach(function (p) { var a = en.P(p.x, p.z), b = en.P(p.lx, p.lz); D.linha(a[0], a[1], b[0], b[1], "MET-SECUNDARIO"); D.circ(a[0], a[1], 1.1, "MET-PRINCIPAL"); D.ponto(b[0], b[1], 0.7, "#000"); D.textoLivre([a[0] + (p.lado === "D" ? 2.5 : -2.5), a[1] + (p.lado === "D" ? 5 : -3)], "P" + p.n, T.nota * 0.8, area4, { passo: 0.5 }); });
    /* legenda */
    var ly = by0 + bh + 5, lx = bx0;
    D.texto(lx, ly + 3, "LEGENDA (LUX" + (man ? ", MANTIDOS" : ", INICIAIS") + "):", T.nota * 0.9, {}); lx += 52;
    FX.forEach(function (f, i) { D.cheio([[lx, ly], [lx + 14, ly], [lx + 14, ly + 4], [lx, ly + 4]], f.cor); D.ret(lx, ly, 14, 4, "MET-FINA"); D.texto(lx + 15, ly + 3, fm(f.a, 1) + "-" + fm(f.b, 1), T.nota * 0.75, {}); lx += 44; });
    var cols = [{ t: "REGIAO", w: 54 }, { t: "Emed (lx)", w: 28 }, { t: "Emin (lx)", w: 28 }, { t: "Emax (lx)", w: 28 }, { t: "U0 = Emin/Emed", w: 38 }, { t: "Emin/Emax", w: 30 }, { t: "PONTOS", w: 22 }, { t: "VEREDITO (NBR 5101 NAO CONFERIDA)", w: 150 }], lin = [];
    F.grade.forEach(function (g) {
      var e = g.mantido || g.ini, ver = F.verificacao[g.id] || F.verificacao.calcada;
      lin.push([g.rotulo.toUpperCase(), fm(e && e.Emed, 2), fm(e && e.Emin, 2), fm(e && e.Emax, 2), fm(e && e.U0, 3), fm(e && e.Uh, 3), String(g.ini ? g.ini.n : 0), ver ? (ver.status === "atende-informado" ? "ATENDE O INFORMADO - NAO VERIFICADO CONTRA A NORMA" : ver.status === "nao-atende-informado" ? "NAO ATENDE O INFORMADO" : "NAO VERIFICADO CONTRA A NORMA") : "-"]);
    });
    D.tabela(area.x + 4, ly + 9, cols, lin, { fs: T.nota * 0.8, fsc: T.nota * 0.8, hl: 5.2 });
    D.texto(area.x + 4, ly + 9 + 6 + lin.length * 5.2 + 5, "ESCALA 1:" + en.esc + " - GRADE " + fm(r.op.passoGrade || 1, 2) + " M - FATOR DE MANUTENCAO " + (man ? fm(F.fm, 2) : "NAO INFORMADO (SO INICIAIS)") + " - E = I(GAMA,C).COS3(GAMA)/H2 SOMADO DE TODAS AS LUMINARIAS", T.nota * 0.85, {});
    return { escala: "1:" + en.esc };
  }

  /* ---------------- QUADRO ---------------- */
  function folhaQuadro(c) {
    var D = c.D, T = c.E.T, area = c.geo.area, r = c.d.ilum, o = r.op, R = r.rede || {}, F = r.fotometria || {}, y = area.y + 10, fot = o.fot || {};
    D.texto(area.x + 4, y, "QUADRO DA ILUMINACAO VIARIA - " + txt(r.nome).toUpperCase(), T.titulo, { peso: 0.3 }); y += 8;
    var lin = [["LUMINARIA (ARQUIVO " + txt(fot.formato || "-") + ")", rotuloLum(o)], ["FLUXO DO ARQUIVO / USADO (lm)", fot.lm ? fm(fot.lm, 0) + " / " + fm(o.lmReal || fot.lm, 0) : "PENDENTE"], ["POTENCIA (W)", fot.pot ? fm(fot.pot, 0) : "PENDENTE"],
      ["POSTES / DISPOSICAO", String(r.postes.postes.length) + " / " + txt(o.disposicao).toUpperCase()], ["ALTURA / BRACO / INCLINACAO", fm(o.altura, 2) + " M / " + fm(o.braco, 2) + " M / " + fm(o.inclinacao || 0, 1) + " GRAUS"],
      ["ESPACAMENTO / RECUO", fm(o.espacamento, 2) + " M / " + fm(o.recuo, 2) + " M"], ["FATOR DE MANUTENCAO", F.fm ? fm(F.fm, 2) : "PENDENTE (SO VALORES INICIAIS)"],
      ["REQUISITO DA PISTA (INFORMADO)", o.requisito && (o.requisito.EmedMin != null || o.requisito.U0Min != null) ? "Emed >= " + fm(o.requisito.EmedMin, 1) + " LX, U0 >= " + fm(o.requisito.U0Min, 2) + " - FONTE: " + txt(o.requisito.fonte || "NAO INFORMADA").toUpperCase() : "NAO INFORMADO - NAO VERIFICADO CONTRA A NORMA"]];
    D.tabela(area.x + 4, y, [{ t: "ITEM", w: 100 }, { t: "VALOR", w: 230 }], lin, { fs: T.nota * 0.85, fsc: T.nota * 0.85, hl: 5 }); y += 6 + lin.length * 5 + 6;
    var q = R.quantitativos || {}, ql = [["POSTES / BRACOS / LUMINARIAS (un)", q.postes != null ? q.postes + " / " + q.bracos + " / " + q.luminarias : "PENDENTE"], ["RELES (un, 1 POR CIRCUITO)", q.reles != null ? String(q.reles) : "PENDENTE"], ["CABO (m, " + (q.condutores || "-") + " CONDUTORES)", q.cabo_m != null ? fm(q.cabo_m, 2) : "PENDENTE"], ["ELETRODUTO (m, " + txt(q.tipo || "-").toUpperCase() + ")", q.eletroduto_m != null ? fm(q.eletroduto_m, 2) : "PENDENTE"]];
    D.tabela(area.x + 4, y, [{ t: "QUANTITATIVO", w: 100 }, { t: "QUANTIDADE", w: 230 }], ql, { fs: T.nota * 0.85, fsc: T.nota * 0.85, hl: 5 }); y += 6 + ql.length * 5 + 6;
    var cl = arr(R.circuitos).map(function (k) { return [String(k.n), k.postes.length + " POSTES (" + k.postes.slice(0, 8).join(",") + (k.postes.length > 8 ? "..." : "") + ")", fm(k.comprimento, 1), fin(k.corrente) ? fm(k.corrente, 2) : "PENDENTE", fin(k.dUpct) ? fm(k.dUpct, 2) + " %" : "PENDENTE", k.status === "atende-informado" ? "ATENDE O LIMITE INFORMADO" : (k.status === "nao-atende-informado" ? "NAO ATENDE O LIMITE" : (k.status === "sem-limite" ? "SEM LIMITE INFORMADO" : "PENDENTE"))]; });
    if (cl.length) { D.tabela(area.x + 4, y, [{ t: "CIRC.", w: 16 }, { t: "POSTES", w: 70 }, { t: "L (m)", w: 24 }, { t: "I (A)", w: 24 }, { t: "QUEDA", w: 30 }, { t: "SITUACAO", w: 110 }], cl.slice(0, 18), { fs: T.nota * 0.8, fsc: T.nota * 0.8, hl: 5 }); y += 6 + Math.min(cl.length, 18) * 5 + 6; }
    D.texto(area.x + 4, y, "PENDENCIAS", T.nota, { peso: 0.2 }); y += 5;
    var seen = {}; arr(r.pendencias).forEach(function (m) { if (seen[m]) return; seen[m] = 1; if (y < area.y + area.h - 6) { D.texto(area.x + 6, y, ("- " + m).toUpperCase().slice(0, 190), T.nota * 0.75, { cor: VERMELHO }); y += 4.4; } });
    return { escala: "-" };
  }

  function notas(d, c) {
    var r = d.ilum, pend = [];
    arr(r.pendencias).concat(arr(c.avisos)).forEach(function (x) { pend.push({ t: x, cor: VERMELHO }); });
    return [
      { titulo: "NOTAS GERAIS", numerar: true, itens: [
        "Iluminancia horizontal ponto a ponto: E = I(gama,C).cos3(gama)/H2, somada de todas as luminarias, sobre a pista e as calcadas, no plano do terreno plano sob a luminaria.",
        "Curva de distribuicao lida do arquivo fotometrico do fabricante (IES LM-63 ou LDT) carregado pelo projetista; nenhuma luminaria generica e usada.",
        "Convencao: C0 no sentido das estacas crescentes para o poste esquerdo, C90 para a rua; o poste direito e a mesma luminaria girada 180 graus.",
        "Valores mantidos = iniciais x fator de manutencao informado. Sem o fator, saem so os iniciais.",
        "NBR 5101 NAO esta na biblioteca da RA: os requisitos sao os INFORMADOS pelo projetista (fonte nao conferida) e o resultado e NAO VERIFICADO CONTRA A NORMA.",
        "Rede: queda de tensao pela potencia informada, reatancia desprezada, alimentacao no 1o poste de cada circuito; dados da concessionaria informados pelo projetista. Sem codigo SINAPI escolhido." ] },
      { titulo: "PENDENCIAS E AVISOS", numerar: false, itens: pend.length ? pend : ["Sem pendencias registradas."] }];
  }

  function gerar(d, opcoes) {
    opcoes = opcoes || {};
    var avisos = [], A_ = Ar(), Pr = PR();
    if (!A_ || !Pr || !Pr.carimboRA) return { ok: false, folhas: [], avisos: ["Motor de pranchas (js/prancha.js, js/acopranchas.js) nao carregado."] };
    if (!d || !d.ilum || !d.ilum.ok || !d.ilum.op || !d.ilum.postes) return { ok: false, folhas: [], avisos: ["Sem iluminacao resolvida: posicione os postes antes de gerar as pranchas."] };
    var formato = "A1", geo = Pr.geometria(formato, "paisagem", "RA"), E = A_.estilo(opcoes.padrao), Desenho = A_.Desenho;
    var defs = [{ id: "geral", titulo: "PLANTA GERAL DA ILUMINACAO", fn: folhaGeral }, { id: "foto", titulo: "PLANTA FOTOMETRICA", fn: folhaFoto }, { id: "quadro", titulo: "QUADRO DA ILUMINACAO", fn: folhaQuadro }];
    var codigo = txt(opcoes.codigo).trim() || "ILUM", rev = (txt(opcoes.revisao).trim() || "R00").toUpperCase(), data = txt(opcoes.data).trim() || hoje(), revNum = rev.replace(/^R/i, "") || "00";
    var emp = opcoes.empresa, empObj = emp && typeof emp === "object" ? emp : null, N = defs.length, feitas = [];
    defs.forEach(function (df, i) {
      var Dz = new Desenho(E, null), c = { D: Dz, E: E, geo: geo, d: d, avisos: avisos, opcoes: opcoes }, res = {};
      try { res = df.fn(c) || {}; } catch (er) { avisos.push("Folha " + dois(i + 1) + " (" + df.titulo + "): " + (er && er.message ? er.message : er)); Dz.texto(geo.area.x + 10, geo.area.y + 20, "FALHA AO DESENHAR ESTA FOLHA: " + (er && er.message ? er.message : er), E.T.nota, {}); }
      feitas.push({ def: df, D: Dz, escala: res.escala || "INDICADA", rotulo: dois(i + 1) });
    });
    var blocos = notas(d, { avisos: avisos });
    var pr = Pr.normalizar({ id: "ilum", nome: "Iluminacao viaria", formato: formato, orientacao: "paisagem", origem: "ilum",
      carimbo: { modelo: "RA", empresa: empObj ? "" : txt(emp), responsavel: txt(opcoes.responsavel), registro: txt(opcoes.registro), titulo: txt(opcoes.tituloProfissional), obra: txt(opcoes.obra), proprietario: txt(opcoes.proprietario),
                 contratante: txt(opcoes.contratante), local: txt(opcoes.local), codigo: codigo, data: data, revisoes: [[revNum, txt(opcoes.descricaoRevisao) || "EMISSAO INICIAL - ILUMINACAO VIARIA", data]] },
      folhas: feitas.map(function (f, i) { return { id: f.def.id, n: i + 1, conteudo: f.def.titulo, escala: f.escala, numero: codigo + " " + rev }; }) });
    var folhas = [];
    feitas.forEach(function (f, i) {
      var Fd = new Desenho(E, null), fl = pr.folhas[i], W = geo.papel.w, H = geo.papel.h, Mg = geo.moldura;
      Fd.ret(Mg.x, Mg.y, Mg.w, Mg.h, "MET-MOLDURA");
      if (!A_.colunaNotas(Fd, geo, blocos) && i === 0) avisos.push("As notas nao cabem na coluna da direita com a letra minima do padrao: conferir.");
      A_.carimbo(Fd, pr, fl, geo, empObj, opcoes.logo || null, f.rotulo + "/" + dois(N));
      var numero = codigo + "-ILU-" + f.rotulo;
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + n(W) + 'mm" height="' + n(H) + 'mm" viewBox="0 0 ' + n(W) + " " + n(H) + '" font-family="' + A_.FONTE + '" data-folha="' + f.def.id + '" data-numero="' + esc(numero) + '">' +
        "<title>" + esc(numero + " - " + f.def.titulo + " - " + rev) + "</title>" + '<rect x="0" y="0" width="' + n(W) + '" height="' + n(H) + '" fill="#fff"/>' + '<g data-corpo="1">' + f.D.svg() + "</g>" + Fd.svg() + "</svg>";
      folhas.push({ id: f.def.id, rotulo: f.rotulo, numero: numero, titulo: f.def.titulo, formato: formato, escala: f.escala, svg: svg, caixas: f.D.tb.concat(Fd.tb), area: geo.area });
    });
    folhas.forEach(function (f) { if (/NaN|undefined/.test(f.svg)) avisos.push("Folha " + f.numero + ": ha valor invalido (NaN/undefined) no desenho."); });
    return { ok: true, folhas: folhas, avisos: avisos };
  }
  var InfIlumPranchas = { VERSAO: 1, gerar: gerar };
  global.InfIlumPranchas = InfIlumPranchas;
  if (typeof module !== "undefined" && module.exports) module.exports = InfIlumPranchas;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
