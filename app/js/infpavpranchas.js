/* =====================================================================
 * infpavpranchas.js — PRANCHA DO PAVIMENTO (INF-9, NativBIM Infra). Motor PURO (ES5, Node-testável). Mesmo caminho da drenagem (js/infdrenpranchas.js):
 * desenho do js/acopranchas.js (penas, letra RomanS), carimbo RA do js/prancha.js INTOCADO, saída em SVG por folha (o PDF vetorial é do js/svgpdf.js). Texto nenhum nasce sobre outro.
 *   InfPavPranchas.gerar(d, opcoes) -> { ok, folhas:[{ id, rotulo, numero, titulo, formato, escala, svg, caixas, area }], avisos }
 *   d: { nome, tipo (seção-tipo normalizada, com `camadas` e `camadasCalcada`), metodo, flex (InfPavFlex.dimensionar), alt (InfPavAlt.estruturaTipo), trafego, quadro (InfPavAplic.quadro), alvo }
 * FOLHA ÚNICA (A1 paisagem): SEÇÃO-TIPO COTADA (largura de cada elemento, camadas do pavimento e do passeio desenhadas na espessura real, na escala declarada), DETALHE DAS CAMADAS
 * em escala maior (cada camada com nome, material e espessura cotada) e o QUADRO DE CAMADAS (material, K, espessura, área, volume, massa de CBUQ). Pendências em vermelho nas notas.
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function Ar() { return dep("AcoPranchas", "./acopranchas.js"); }
  function PR() { return dep("Prancha", "./prancha.js"); }
  function VS() { return dep("InfViaSecao", "./infviasecao.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function n(v) { return fin(v) ? String(Math.round(v * 1000) / 1000) : "NaN"; }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function fm(v, c) { return v != null && fin(Number(v)) ? (Math.round(Number(v) * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ",") : "—"; }
  function dois(k) { return ("0" + k).slice(-2); }
  function hoje() { var dt = new Date(); return dois(dt.getDate()) + "/" + dois(dt.getMonth() + 1) + "/" + dt.getFullYear(); }
  var VERMELHO = "#c00000", SER = [10, 20, 25, 40, 50, 75, 100, 125, 150, 200];

  function folhaSecao(c) {
    var D = c.D, E = c.E, T = E.T, geo = c.geo, d = c.d, area = geo.area, V = VS(), tipo = d.tipo, avisos = c.avisos;
    D.texto(area.x + 4, area.y + 8, "SEÇÃO-TIPO DO PAVIMENTO — " + txt(d.nome).toUpperCase(), T.titulo, { peso: 0.3 });
    var Tn = V.normalizar(tipo), lp = V.larguraPista(Tn.lado), lpE = V.larguraPista(Tn.ladoE);
    var P = V.perfil(Tn, { iE: 0.02, iD: 0.02, cotaEixo: 0, larguraE: lpE, larguraD: lp }, {});
    if (!P || !P.ok) { avisos.push("Não consegui montar o perfil da seção-tipo."); return { escala: "—" }; }
    var wTot = P.offD - P.offE, yTop = -1e9, yBot = 1e9;
    P.pontos.forEach(function (p) { if (p.y > yTop) yTop = p.y; if (p.y < yBot) yBot = p.y; }); P.formacao.forEach(function (p) { if (p.y < yBot) yBot = p.y; });
    /* A SEÇÃO-TIPO USA A LARGURA TODA DA FOLHA (revisão 06/12: antes ficava numa faixa de 60 % e numa caixa mais alta que o desenho): a escala é a maior da série que cabe na largura; a caixa tem a altura do desenho */
    var bx = area.x + 8, bw = area.w - 16, by = area.y + 14, esc0 = SER[SER.length - 1], i;
    for (i = 0; i < SER.length; i++) if (wTot * 1000 / SER[i] <= bw - 30 && (yTop - yBot) * 1000 / SER[i] <= area.h * 0.30) { esc0 = SER[i]; break; }
    var k = 1000 / esc0, bh = (yTop - yBot) * k + 38, ox = bx + bw / 2 - (P.offE + P.offD) / 2 * k, oy = by + 14 + yTop * k;
    function X(off) { return ox + off * k; } function Y(y) { return oy - y * k; }
    D.ret(bx, by, bw, bh + 6, "MET-TABELA");
    D.texto(bx + 4, by + 6, "SEÇÃO-TIPO — ESCALA 1:" + esc0, T.nota, { peso: 0.3 });
    /* superfície */
    D.poli(P.pontos.map(function (p) { return [X(p.off), Y(p.y)]; }), "MET-PRINCIPAL", false);
    /* camadas (pista, sarjeta, ciclovia) e do passeio: cada fronteira entre camadas, do trecho */
    var tipoC = Tn.camadas, tipoK = Tn.camadasCalcada, fundo = [];
    P.trechos.forEach(function (t) {
      var lista = t.camadas ? tipoC : (t.cls === "calcada" ? tipoK : []), cum = 0, j;
      if (!lista.length) return;
      for (j = 0; j < lista.length; j++) {
        cum += lista[j].espessura; if (!(lista[j].espessura > 1e-9)) continue;
        D.linha(X(t.off0), Y(t.y0 - cum), X(t.off1), Y(t.y1 - cum), j === lista.length - 1 ? "MET-PRINCIPAL" : "MET-SECUNDARIO");
      }
      fundo.push(t);
    });
    /* laterais do pavimento: da superfície à formação, nas extremidades dos trechos com camadas */
    if (fundo.length) {
      var a = fundo[0], b = fundo[fundo.length - 1];
      D.linha(X(a.off0), Y(a.y0), X(a.off0), Y(a.yf0), "MET-PRINCIPAL"); D.linha(X(b.off1), Y(b.y1), X(b.off1), Y(b.yf1), "MET-PRINCIPAL");
    }
    /* eixo */
    D.linha(X(0), Y(yTop) - 4, X(0), Y(yBot) + 6, "MET-EIXO"); D.texto(X(0), Y(yTop) - 6, "EIXO", T.nota * 0.8, { al: "C" });
    /* cotas de largura: um grupo por elemento, em cadeia */
    var cortes = [], seen = {};
    P.trechos.forEach(function (t) { [t.off0, t.off1].forEach(function (o) { var q = Math.round(o * 1000); if (!seen[q]) { seen[q] = 1; cortes.push(o); } }); });
    cortes.sort(function (p, q) { return p - q; });
    var yb = Y(yBot) + 6;
    if (cortes.length > 1) D.cadeia(cortes.map(function (o) { return [X(o), yb]; }), 5, cortes.slice(1).map(function (o, q) { return fm(o - cortes[q], 2); }), { h: T.cota });
    D.cota(X(P.offE), yb + 11, X(P.offD), yb + 11, 5, fm(wTot, 2) + " m", { h: T.cota });
    /* nomes dos elementos sobre a superfície */
    var nomes = [], vistos = {};
    P.trechos.forEach(function (t) { var kk = t.lado + "|" + t.el; if (vistos[kk]) { vistos[kk].o1 = t.off1; return; } vistos[kk] = { nome: t.nome, o0: t.off0, o1: t.off1, cls: t.cls }; nomes.push(vistos[kk]); });
    nomes.forEach(function (q) { if (q.cls === "meio_fio") return; var xm = X((q.o0 + q.o1) / 2); D.textoLivre([xm, Y(yTop) - 13], txt(q.nome.replace(/ — faixa.*/, "")).toUpperCase(), T.nota * 0.75, [bx, by, bx + bw, by + bh + 6], { al: "C" }); });
    /* DETALHE DAS CAMADAS — escala maior */
    var dx = area.x + 14, dy = by + bh + 26, kd = 1000 / 10, lista = tipo.camadas.filter(function (l) { return l.espessura > 1e-9; });
    var totD = 0; lista.forEach(function (l) { totD += l.espessura; });
    var escD = 5; if (totD * 1000 / escD > area.h * 0.40) escD = 10; if (totD * 1000 / escD > area.h * 0.40) escD = 20; kd = 1000 / escD;
    D.texto(dx, dy - 2, "DETALHE DAS CAMADAS — ESCALA 1:" + escD, T.nota, { peso: 0.3 });
    var yy = dy + 8, larg = 60, ytop0 = yy;
    D.linha(dx - 10, yy, dx + larg + 10, yy, "MET-PRINCIPAL");
    lista.forEach(function (l, q) {
      var h = l.espessura * kd, ya = yy; yy += h;
      D.ret(dx, ya, larg, h, "MET-PRINCIPAL");
      D.cota(dx, ya, dx, yy, -9, fm(l.espessura * 100, l.espessura * 100 % 1 ? 1 : 0) + " cm", { h: T.cota });
      D.textoLivre([dx + larg + 5, ya + h / 2], (q + 1) + ". " + txt(l.nome).toUpperCase() + " — " + txt(l.material), T.nota, [dx + larg + 2, ytop0 - 3, area.x + area.w - 6, yy + 12], { al: "E", meio: true });
    });
    D.linha(dx - 10, yy, dx + larg + 10, yy, "MET-PRINCIPAL");
    D.texto(dx + larg / 2, yy + 8, "SUBLEITO" + (d.flex && d.flex.cbrSubleito ? " — CBR " + fm(d.flex.cbrSubleito, 1) + " %" : ""), T.nota, { al: "C" });
    D.cota(dx + larg + 36, ytop0, dx + larg + 36, yy, 0, fm(totD * 100, totD * 100 % 1 ? 1 : 0) + " cm", { h: T.cota });
    /* QUADRO DE CAMADAS */
    var ty = dy, qx = area.x + area.w * 0.40, cols = [{ t: "CAMADA", w: 52 }, { t: "MATERIAL", w: 74 }, { t: "K", w: 12 }, { t: "ESP. (cm)", w: 20 }, { t: "ÁREA (m2)", w: 28 }, { t: "VOLUME (m3)", w: 28 }, { t: "MASSA (t)", w: 26 }];
    var qd = d.quadro, flx = d.flex ? d.flex.detalhe : [], linhas = [];
    D.texto(qx, ty - 2, "QUADRO DE CAMADAS" + (d.alvo ? " — " + txt(d.alvo).toUpperCase() : ""), T.titulo * 0.8, { peso: 0.3 });
    tipo.camadas.forEach(function (l) {
      var q = qd ? arr(qd.linhas).filter(function (x) { return x.id === l.id; })[0] : null, kk = flx.filter(function (x) { return x.id === l.id; })[0];
      linhas.push([txt(l.nome).toUpperCase(), txt(l.material).toUpperCase(), kk ? fm(kk.K, 2) : "—", fm(l.espessura * 100, 1), q ? fm(q.areaM2, 1) : "—", q ? fm(q.volumeM3, 2) : "—", q && q.betuminosa ? (q.massaT != null ? fm(q.massaT, 1) : "PENDENTE") : "—"]);
    });
    arr(tipo.camadasCalcada).forEach(function (l) { var q = qd ? arr(qd.linhas).filter(function (x) { return x.id === l.id; })[0] : null; linhas.push([txt(l.nome).toUpperCase() + " (PASSEIO)", txt(l.material).toUpperCase(), "—", fm(l.espessura * 100, 1), "—", "—", "—"]); });
    D.tabela(qx, ty + 6, cols, linhas, { fs: T.nota * 0.85, fsc: T.nota * 0.85, hl: 5 });
    return { escala: "1:" + esc0 + " (detalhe 1:" + escD + ")" };
  }
  function notas(d, c) {
    var pend = [], fx = d.flex, tr = d.trafego;
    arr(c.avisos).forEach(function (x) { pend.push({ t: x, cor: VERMELHO }); });
    if (fx) { arr(fx.pendencias).forEach(function (x) { pend.push({ t: x, cor: VERMELHO }); }); }
    if (d.alt) arr(d.alt.pendencias).forEach(function (x) { pend.push({ t: x, cor: VERMELHO }); });
    if (d.quadro) arr(d.quadro.pendencias).forEach(function (x) { pend.push({ t: x, cor: VERMELHO }); });
    var base = ["Medidas em metros, exceto as espessuras das camadas, em centímetros. Seção-tipo da via com o caimento normal; as camadas seguem a superfície (espessura vertical)."];
    if (d.metodo === "flexivel" && fx && fx.ok) {
      base.push("Pavimento flexível pelo método do DNER (DNIT IPR-719, 2006, p. 142-149): Ht = 77,67 · N^0,0482 · CBR^−0,598; K pela Tabela 31 (p. 146); revestimento mínimo pela Tabela 32 (p. 147); camadas pelas inequações da p. 148.");
      base.push("N = " + (tr && tr.N ? Number(tr.N).toExponential(2).replace(".", ",") : "—") + " (eixo-padrão de 8,2 tf; DNIT IPR-723, 2006, 9.5, p. 245-246) · CBR do subleito " + fm(fx.cbrSubleito, 1) + " % · Hm = " + fm(fx.H.Hm, 1) + " cm · H20 = " + fm(fx.H.H20, 1) + " cm · espessura total " + fm(fx.espessuraPavimentoCm, 0) + " cm.");
      base.push("Camada granular executada em camadas compactadas de 10 a 20 cm; espessura construtiva mínima de 15 cm (IPR-719, p. 147).");
    } else base.push("Estrutura-tipo como PREMISSA do projetista: sem dimensionamento por norma (NBR 15953, NBR 16416 e ABCP ET-27 fora da biblioteca de normas).");
    base.push("Volumes e áreas do corredor da via; a massa de CBUQ é volume × densidade informada. Códigos SINAPI só por escolha do orçamentista.");
    return [{ titulo: "NOTAS GERAIS", numerar: true, itens: base }, { titulo: "PENDÊNCIAS E AVISOS", numerar: false, itens: pend.length ? pend : ["Sem pendencias registradas."] }];
  }

  function gerar(d, opcoes) {
    opcoes = opcoes || {}; d = d || {};
    var avisos = [], A_ = Ar(), Pr = PR(), V = VS();
    if (!A_ || !Pr || !Pr.carimboRA || !V) return { ok: false, folhas: [], avisos: ["Motor de pranchas (js/prancha.js, js/acopranchas.js) ou das seções não carregado."] };
    if (!d.tipo || !arr(d.tipo.camadas).length) return { ok: false, folhas: [], avisos: ["Sem camadas de pavimento: dimensione e aplique antes de gerar a prancha."] };
    var formato = "A1", geo = Pr.geometria(formato, "paisagem", "RA"), E = A_.estilo(opcoes.padrao), Desenho = A_.Desenho;
    var codigo = txt(opcoes.codigo).trim() || "PAVIMENTO", rev = (txt(opcoes.revisao).trim() || "R00").toUpperCase(), data = txt(opcoes.data).trim() || hoje(), revNum = rev.replace(/^R/i, "") || "00";
    var emp = opcoes.empresa, empObj = emp && typeof emp === "object" ? emp : null;
    var D = new Desenho(E, null), res = {};
    try { res = folhaSecao({ D: D, E: E, geo: geo, d: d, avisos: avisos }) || {}; } catch (er) { avisos.push("Folha 01: " + (er && er.message ? er.message : er)); D.texto(geo.area.x + 10, geo.area.y + 20, "FALHA AO DESENHAR ESTA FOLHA: " + (er && er.message ? er.message : er), E.T.nota, { cor: VERMELHO }); }
    var blocos = notas(d, { avisos: avisos });
    var pr = Pr.normalizar({ id: "pavimento", nome: "Pavimento", formato: formato, orientacao: "paisagem", origem: "pavimento",
      carimbo: { modelo: "RA", empresa: empObj ? "" : txt(emp), responsavel: txt(opcoes.responsavel), registro: txt(opcoes.registro), titulo: txt(opcoes.tituloProfissional), obra: txt(opcoes.obra), proprietario: txt(opcoes.proprietario),
                 contratante: txt(opcoes.contratante), local: txt(opcoes.local), codigo: codigo, data: data, revisoes: [[revNum, txt(opcoes.descricaoRevisao) || "EMISSÃO INICIAL - PROJETO DO PAVIMENTO", data]] },
      folhas: [{ id: "secao", n: 1, conteudo: "SEÇÃO-TIPO E CAMADAS DO PAVIMENTO", escala: res.escala || "INDICADA", numero: codigo + " " + rev }] });
    var Fd = new Desenho(E, null), fl = pr.folhas[0], W = geo.papel.w, H = geo.papel.h, Mg = geo.moldura;
    Fd.ret(Mg.x, Mg.y, Mg.w, Mg.h, "MET-MOLDURA");
    if (!A_.colunaNotas(Fd, geo, blocos)) avisos.push("As notas não cabem na coluna da direita com a letra mínima do padrão: conferir.");
    A_.carimbo(Fd, pr, fl, geo, empObj, opcoes.logo || null, "01/01");
    var numero = codigo + "-PAV-01";
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + n(W) + 'mm" height="' + n(H) + 'mm" viewBox="0 0 ' + n(W) + " " + n(H) + '" font-family="' + A_.FONTE + '" data-folha="secao" data-numero="' + esc(numero) + '">' +
      "<title>" + esc(numero + " - SEÇÃO-TIPO E CAMADAS DO PAVIMENTO - " + rev) + "</title>" + '<rect x="0" y="0" width="' + n(W) + '" height="' + n(H) + '" fill="#fff"/>' + '<g data-corpo="1">' + D.svg() + "</g>" + Fd.svg() + "</svg>";
    if (/NaN|undefined/.test(svg)) avisos.push("Folha " + numero + ": há valor inválido (NaN/undefined) no desenho.");
    return { ok: true, folhas: [{ id: "secao", rotulo: "01", numero: numero, titulo: "SEÇÃO-TIPO E CAMADAS DO PAVIMENTO", formato: formato, escala: res.escala || "INDICADA", svg: svg, caixas: D.tb.concat(Fd.tb), area: geo.area }], avisos: avisos };
  }
  var InfPavPranchas = { VERSAO: 1, gerar: gerar };
  global.InfPavPranchas = InfPavPranchas;
  if (typeof module !== "undefined" && module.exports) module.exports = InfPavPranchas;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
