/* =====================================================================
 * arqcadcarimbo.js — CARIMBO EM FAIXA DO CADERNO EXECUTIVO (motor PURO, ES5, sem DOM, Node-testável) — 20/12/2026.
 *
 * Uma FAIXA única no rodapé, com toda a largura da folha (a convenção de desenho do caderno de referência; nada de logo, nome, autor ou
 * dado de lá). Rótulo pequeno cinza #404040 em caixa alta (~1,6 mm) e o valor em NEGRITO preto embaixo (~2,2 mm), traço fino acima.
 * Campos, na ordem: NOME DO PROJETO · CLIENTE · AUTOR DO PROJETO · ENDEREÇO DO PROJETO · PRANCHA (o número da série: 000, 102…; sem série, nº/total) · TÍTULO · ÁREA_ETAPA ·
 * DATA DE EMISSÃO · [logo da empresa] · contatos. A folha leva ainda um traço vertical fino à esquerda (margem de encadernação).
 *
 * DE ONDE VEM CADA CAMPO (tudo do que o app já tem; nada inventado — campo vazio sai "informe" em VERMELHO):
 *   NOME DO PROJETO = op.obra · CLIENTE = op.proprietario · AUTOR = op.responsavel (+ registro) · ENDEREÇO = op.local ·
 *   DATA = op.data (senão a de hoje) · logo = op.logo · contatos = op.empresa.{site, email, telefone/whatsapp} ·
 *   ÁREA_ETAPA = op.areaEtapa, senão "ARQ_PE" (arquitetura, projeto executivo: é a série do caderno).
 *
 * ⚠ O texto que não cabe na largura do campo ENCOLHE (até 1,5 mm) e só então é cortado com "…": o carimbo nunca invade o campo vizinho
 * (o gerador confere texto × texto na página inteira, e a faixa entra nessa conferência).
 *
 * Teste: node tools/test-arq-cadcarimbo.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arq); } catch (e) { /* ausente */ } }
    return null;
  }
  function ES() { return dep("ArqEstilo", "./arqestilo.js"); }
  function txt(v) { return v == null ? "" : String(v); }
  function trim(s) { return txt(s).replace(/^\s+|\s+$/g, ""); }
  function n(v) { return (typeof v === "number" && isFinite(v)) ? String(Math.round(v * 1000) / 1000) : "NaN"; }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  /* ⚠ número com zero à esquerda só até 2 dígitos e SEM cortar os maiores (revisão 20/12/2026): ("0" + k).slice(-2) guardava só os dois últimos dígitos — com 100 folhas a
     primeira saía "01/00" e a folha 100 virava "00". */
  function dois(k) { var s = String(k); return s.length < 2 ? "0" + s : s; }
  function hoje() { var dt = new Date(); return dois(dt.getDate()) + "/" + dois(dt.getMonth() + 1) + "/" + dt.getFullYear(); }

  var VERMELHO = "#c00000", CINZA = "#404040";
  var K = { margem: 10, altura: 12, hRot: 1.6, hVal: 2.2, hMin: 1.5, margemEnc: 6, tracoMm: 0.13 };
  /* largura de cada campo em mm (soma com o logo e os contatos = a largura útil da folha A3: 400) */
  var CAMPOS = [
    { id: "projeto", rot: "NOME DO PROJETO", w: 50 }, { id: "cliente", rot: "CLIENTE", w: 40 }, { id: "autor", rot: "AUTOR DO PROJETO", w: 44 },
    { id: "endereco", rot: "ENDEREÇO DO PROJETO", w: 62 }, { id: "prancha", rot: "PRANCHA", w: 18 }, { id: "titulo", rot: "TÍTULO", w: 70 },
    { id: "etapa", rot: "ÁREA_ETAPA", w: 22 }, { id: "data", rot: "DATA DE EMISSÃO", w: 26 }
  ];
  var W_LOGO = 20, W_CONTATO = 48;

  function largura(s, h) { var E = ES(); return E && E.largTexto ? E.largTexto(s, h) : txt(s).length * h * 0.6; }
  /* cabe `s` em `w` mm: devolve { t, h }; encolhe até hMin e, se ainda não coube, corta com "…" */
  function ajustar(s, h, w) {
    var t = txt(s), hh = h;
    while (hh > K.hMin + 1e-9 && largura(t, hh) > w) hh = Math.round((hh - 0.1) * 100) / 100;
    if (largura(t, hh) <= w) return { t: t, h: hh };
    while (t.length > 1 && largura(t + "…", hh) > w) t = t.slice(0, -1);
    return { t: t + "…", h: hh };
  }

  /* os valores do carimbo de uma folha: ctx = { op, pagina, total, titulo } → [{ id, rot, w, val, vazio }] */
  function campos(ctx) {
    var op = ctx.op || {}, emp = op.empresa && typeof op.empresa === "object" ? op.empresa : {};
    var autor = trim(op.responsavel); if (autor && trim(op.registro)) autor += " - " + trim(op.registro);
    var v = {
      projeto: trim(op.obra), cliente: trim(op.proprietario || op.contratante), autor: autor, endereco: trim(op.local),
      prancha: trim(ctx.prancha) || (dois(ctx.pagina) + "/" + dois(ctx.total)), titulo: trim(ctx.titulo), etapa: trim(op.areaEtapa) || "ARQ_PE", data: trim(op.data) || hoje()
    };
    return CAMPOS.map(function (c) { var val = v[c.id]; return { id: c.id, rot: c.rot, w: c.w, val: val, vazio: !val }; });
  }
  function contatos(op) {
    var emp = op && op.empresa && typeof op.empresa === "object" ? op.empresa : {}, L = [];
    if (trim(emp.site)) L.push(trim(emp.site));
    if (trim(emp.email)) L.push(trim(emp.email));
    var fone = trim(emp.telefone) || trim(emp.whatsapp); if (fone) L.push(fone);
    return L;
  }

  /* desenha a faixa em D (um ArqDesenho/AcoPranchas.Desenho). Devolve { y0, campos, contatos, logo } para o teste. */
  function desenhar(D, W, H, ctx) {
    var y0 = H - K.altura, x = K.margem, cs = campos(ctx), op = ctx.op || {}, logo = trim(op.logo), ct = contatos(op);
    function linha(x1, y1, x2, y2, mm, cor) { D.add('<line x1="' + n(x1) + '" y1="' + n(y1) + '" x2="' + n(x2) + '" y2="' + n(y2) + '" stroke="' + cor + '" stroke-width="' + n(mm) + '" data-carimbo="1"/>'); }
    linha(K.margem, y0, W - K.margem, y0, K.tracoMm * 2, "#000");   /* o traço fino acima da faixa */
    linha(K.margemEnc, 8, K.margemEnc, H, K.tracoMm, "#000");   /* a margem de encadernação */
    cs.forEach(function (c) {
      var wi = c.w - 3, r = ajustar(c.rot, K.hRot, wi), vv = c.vazio ? "informe" : c.val, a = ajustar(vv, K.hVal, wi);
      D.texto(x, y0 + 3.9, r.t, r.h, { cor: CINZA });
      D.texto(x, y0 + 8.6, a.t, a.h, { cor: c.vazio ? VERMELHO : "#000", negrito: true });
      x += c.w;
    });
    var xl = W - K.margem - W_LOGO - W_CONTATO;
    if (logo) D.add('<image data-carimbo="logo" href="' + esc(logo) + '" x="' + n(xl) + '" y="' + n(y0 + 1.5) + '" width="' + n(W_LOGO - 3) + '" height="' + n(K.altura - 3) + '" preserveAspectRatio="xMidYMid meet"/>');
    else { D.texto(xl, y0 + 3.9, "LOGO", K.hRot, { cor: CINZA }); D.texto(xl, y0 + 8.6, "informe", K.hVal, { cor: VERMELHO, negrito: true }); }
    var xc = xl + W_LOGO;
    if (ct.length) ct.slice(0, 3).forEach(function (t, i) { var a = ajustar(t, 1.7, W_CONTATO - 2); D.texto(xc, y0 + 3.6 + i * 3.2, a.t, a.h, { cor: CINZA }); });
    else { D.texto(xc, y0 + 3.9, "CONTATOS", K.hRot, { cor: CINZA }); D.texto(xc, y0 + 8.6, "informe", K.hVal, { cor: VERMELHO, negrito: true }); }
    return { y0: y0, campos: cs, contatos: ct, logo: !!logo, xFim: xc + W_CONTATO };
  }

  var ArqCadCarimbo = { K: K, CAMPOS: CAMPOS, campos: campos, contatos: contatos, desenhar: desenhar, ajustar: ajustar, larguraUtil: CAMPOS.reduce(function (s, c) { return s + c.w; }, 0) + W_LOGO + W_CONTATO };
  global.ArqCadCarimbo = ArqCadCarimbo;
  if (typeof module !== "undefined" && module.exports) module.exports = ArqCadCarimbo;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
