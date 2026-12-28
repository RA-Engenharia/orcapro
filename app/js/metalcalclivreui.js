/* =====================================================================
 * metalcalclivreui.js — a TELA "CALCULAR A ESTRUTURA DESENHADA" (Metálica
 * › Cálculo, ao lado do assistente de galpão). 13/10/2026.
 *
 * Fina: quem calcula é o js/acodimlivre.js (+ js/acomodelolivre.js); o
 * memorial é o js/acomemoriallivre.js; a vista 3D (js/metalcalcvista.js) e
 * o CYPE (js/acocype.js) são os do galpão. Passo a passo enxuto:
 *   1. ESTRUTURA — o que o sistema leu do modelo (barras, nós, ligações
 *      desenhadas, problemas), as BASES (rotulada/engastada, todas ou pilar
 *      a pilar) e o padrão das ligações que não foram desenhadas;
 *   2. CARGAS — áreas (um piso por nível ou as vigas selecionadas) com o
 *      revestimento e o USO da NBR 6120 (valor da Tabela 10), carga pontual
 *      na peça selecionada e, se a estrutura é fechada/coberta, o vento;
 *   3. CALCULAR — com a opção de achar o perfil mais leve por grupo; o
 *      resultado (aprovado, peso, razões, flechas, reações, decisões,
 *      problemas com o botão da solução), Ver em 3D, Memorial, CYPE e
 *      "Aplicar os perfis no modelo" — as peças são TROCADAS NO LUGAR (op
 *      metalAjustar), num lote só: um Ctrl+Z desfaz tudo.
 * Os dados ficam na obra (localStorage `orcapro:metal:livre:<obra>`).
 * ⚠ Sem backdrop-filter; a janela fica no z 49 (abaixo do modal do app).
 * ===================================================================== */
(function (global) {
  "use strict";
  var doc = global.document;

  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(/\s/g, "").replace(",", ".")); return isFinite(n) ? n : d; }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function copia(o) { return JSON.parse(JSON.stringify(o)); }
  function fmt(v, c) { if (v == null || !isFinite(v)) return "—"; c = c == null ? 2 : c; var s = Math.abs(v).toFixed(c).split("."), i = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, "."); return (v < 0 && Number(s.join(".")) !== 0 ? "−" : "") + i + (c ? "," + s[1] : ""); }
  function fin(v) { return v == null || v === "" ? "" : String(v).replace(".", ","); }
  function toast(t, tipo, ms) { try { if (global.UI && UI.toast) UI.toast(t, tipo || "ok", ms || 6000); } catch (e) {} }
  function status(t) { try { if (global.BimShell && BimShell.status) BimShell.status(t); } catch (e) {} }
  function ML() { return global.AcoModeloLivre; }
  function DL() { return global.AcoDimLivre; }
  function MU() { return global.BimMetalUI; }
  /* FRENTE S5 (14/10/2026): o envoltório (faces + fechamento → vento), as pranchas e o DXF da estrutura desenhada */
  function EV() { return global.AcoEnvoltorio; }
  function PL() { return global.AcoPranchasLivre; }
  /* 15/10/2026: as soluções do mecanismo e o "Resolver" (js/acoresolverlivre.js) */
  function RS() { return global.AcoResolverLivre; }
  /* BACKLOG #53 (16/10/2026): o cartão único de problema (js/problemacard.js) — no Node vem pelo require */
  function PC() { if (global.ProblemaCard) return global.ProblemaCard; try { return typeof require === "function" ? require("./problemacard.js") : null; } catch (e) { return null; } }
  /* FRENTE S5: o LOCAL da obra sem formulário — as coordenadas do cadastro da obra ou, sem elas, as que o assistente do
     galpão já achou para esta obra; o endereço/link/coordenadas digitados no envoltório mandam */
  function localObra() {
    var o = obra();
    if (o && o.lat != null && o.lon != null && isFinite(+o.lat) && isFinite(+o.lon)) return { lat: +o.lat, lon: +o.lon, fonte: "cadastro da obra", endereco: String(o.local || o.endereco || o.cidade || "") };
    try { var g = global.localStorage && JSON.parse(localStorage.getItem("orcapro:metal:calc:" + obraId()) || "null"), l = g && g.local; if (l && isFinite(+l.lat) && isFinite(+l.lon) && l.lat !== null && l.lon !== null) return { lat: +l.lat, lon: +l.lon, fonte: "local do assistente do galpão desta obra", endereco: String(l.endereco || "") }; } catch (e) {}
    return null;
  }
  function eixosModelo() { try { var st = global.BIM && BIM.editarEstado ? BIM.editarEstado().estado : null; return (st && st.eixos) || []; } catch (e) { return []; } }
  function obraId() { var g = global.Gestao; return String((g && g._bimSel) || "geral"); }
  function obra() { var g = global.Gestao, o = null; try { if (g && g._bimSel && global.Store && global.Auth) o = Store.obter(Auth.empresaId(), "obras", g._bimSel); } catch (e) {} return o; }
  function chave() { return "orcapro:metal:livre:" + obraId(); }

  /* #50 (15/10/2026, pedido do Rogério): base ENGASTADA por padrão ("em galpão a maioria são engastados"), com o fck da fundação
     (MPa) ao lado — sem ele a placa fica A CONFIRMAR (js/acoligcalc2.js). #51: viga × pilar POR DIREÇÃO da planta (X e Y);
     "auto" = rígida no plano do pórtico que o motor identificar, rotulada na outra (js/acomodelolivre.js, planoPortico) */
  var PADRAO = { apoios: { basePadrao: "engastada", bases: {}, fckFundacao: "" }, ligacoes: { vigaPilarX: "auto", vigaPilarY: "auto", vigaViga: "rotulada" }, areas: [], pontuais: [], escadas: [],
                 vento: { ativo: false, v0: "", lat: "", lon: "", local: "", endereco: "", fonte: "", categoria: "II", grupoS3: 20233, faces: { frente: true, fundo: true, esquerda: true, direita: true } }, otimizar: false, soSelecao: false, acrescimo: 0.05,
                 envoltorio: { situacao: "livre", porChave: {}, cobertura: { tipo: "sem" } }, acoEstrutura: "" };
  var U = { est: null, obra: null, passo: 1, modo: "passos", r: null, lido: null, G: null, calculando: false, sel: [] };

  function ler() { try { var s = global.localStorage && localStorage.getItem(chave()); return s ? JSON.parse(s) : null; } catch (e) { return null; } }
  function salvar() { try { if (global.localStorage) localStorage.setItem(chave(), JSON.stringify(U.est)); } catch (e) {} }
  function estado() {
    if (U.obra !== obraId()) { U.obra = obraId(); U.est = null; U.r = null; }
    if (!U.est) { var s = ler(), e = copia(PADRAO); if (s) Object.keys(s).forEach(function (k) { e[k] = s[k]; }); U.est = migrar(e, s); }
    return U.est;
  }
  /* MIGRAÇÃO do estado salvo (#50/#51, 15/10/2026). O estado é gravado INTEIRO (salvar → JSON de U.est), então todo estado antigo
     tem basePadrao gravado — não dá para saber se "rotulada" foi escolha ou o padrão antigo: o que está gravado MANTÉM; só o
     estado sem o campo pega o padrão novo (engastada). Ligações: o vigaPilar único antigo vira as DUAS direções iguais a ele. */
  var LIG_OK = { rigida: 1, rotulada: 1, auto: 1 };
  var MSG_PADRAO = "Padrão desde a 1.2.149: base engastada e viga × pilar automática — confira.";
  function padraoNovo(e) { return !!(e && ((e.apoios && e.apoios.padraoNovo) || (e.ligacoes && e.ligacoes.padraoNovo))); }
  function migrar(e, salvo) {
    /* o que veio GRAVADO (salvo = o estado lido; null = estado novo) decide se o padrão novo foi aplicado sem escolha */
    var sa = salvo && salvo.apoios, sl = salvo && salvo.ligacoes;
    var baseGravada = !!(sa && (sa.basePadrao === "rotulada" || sa.basePadrao === "engastada")), ligGravada = !!(sl && ((LIG_OK[sl.vigaPilarX] && LIG_OK[sl.vigaPilarY]) || sl.vigaPilar === "rigida" || sl.vigaPilar === "rotulada"));
    var ap = e.apoios = e.apoios && typeof e.apoios === "object" ? e.apoios : copia(PADRAO.apoios);
    /* revisão 1.2.149: o padrão novo aplicado sem escolha fica MARCADO (padraoNovo) até o engenheiro escolher — a decisão e o resumo dizem "confira" */
    if (ap.basePadrao !== "rotulada" && ap.basePadrao !== "engastada") ap.basePadrao = PADRAO.apoios.basePadrao;
    if (!baseGravada && ap.padraoNovo == null) ap.padraoNovo = true;
    if (!ap.bases || typeof ap.bases !== "object") ap.bases = {};
    if (ap.fckFundacao == null) ap.fckFundacao = "";
    var lg = e.ligacoes = e.ligacoes && typeof e.ligacoes === "object" ? e.ligacoes : copia(PADRAO.ligacoes);
    var vp = lg.vigaPilar === "rigida" || lg.vigaPilar === "rotulada" ? lg.vigaPilar : null;
    if (!LIG_OK[lg.vigaPilarX]) lg.vigaPilarX = vp || PADRAO.ligacoes.vigaPilarX;
    if (!LIG_OK[lg.vigaPilarY]) lg.vigaPilarY = vp || PADRAO.ligacoes.vigaPilarY;
    if (!ligGravada && lg.padraoNovo == null) lg.padraoNovo = true;
    delete lg.vigaPilar;
    if (lg.vigaViga !== "rigida" && lg.vigaViga !== "rotulada") lg.vigaViga = "rotulada";
    return e;
  }
  function caixas() { var M = MU(), st = M && M.estado ? M.estado() : null; return (st && st.caixas) || []; }
  /* VÍNCULOS (14/10/2026, js/bimvinculos.js): o resultado guarda a ASSINATURA da geometria (linhas das barras, fundações)
     de quando foi calculado. Mover ou esticar uma peça (e o que acompanhou) muda a assinatura: o resultado passa a
     DESATUALIZADO — nunca é mostrado nem exportado como se valesse para o modelo de agora. */
  function assinaturaAgora() { var BV = global.BimVinculos, M = MU(), st = null; try { st = M && M.estado ? M.estado() : null; } catch (e) { st = null; } return BV && BV.assinatura && st ? BV.assinatura(st) : null; }
  /* PESO TOTAL DA ESTRUTURA (22/11/2026): perfis + chapas/placas/enrijecedores + fixação (parafusos e chumbadores) — o MESMO
     levantamento do orçamento (MetalOrc.levantar sobre o modelo). "Aço dos perfis" é só o das barras calculadas. Guardado por
     resultado (o levantamento numera o modelo inteiro). Desatualizado → não mostra (o modelo não é o do cálculo). */
  function pesoTotal(r) {
    if (!r || velho()) return null;
    if (r._pesoTot !== undefined) return r._pesoTot;
    var MO = global.MetalOrc, st = MU() && MU().estado ? MU().estado() : null, lv = null;
    try { lv = MO && MO.levantar && st ? MO.levantar(st) : null; } catch (e) { lv = null; }
    if (!lv || !lv.ok) { r._pesoTot = null; return null; }
    var kgP = 0, kgC = 0; arr(lv.perfis).forEach(function (x) { kgP += Number(x.kg) || 0; }); arr(lv.chapas).forEach(function (x) { kgC += Number(x.kg) || 0; });
    r._pesoTot = { total: lv.kgTotal, perfis: kgP, chapas: kgC, fixacao: (Number(lv.kgParafusos) || 0) + (Number(lv.kgChumbadores) || 0), semPeso: arr(lv.semPeso).length };
    return r._pesoTot;
  }
  function pesoTotalHtml(r) {
    var p = pesoTotal(r); if (!p || !(p.total > 0)) return "";
    var det = "perfis " + fmt(p.perfis, 0) + " kg + chapas/placas/enrijecedores " + fmt(p.chapas, 0) + " kg + fixação " + fmt(p.fixacao, 0) + " kg" + (p.semPeso ? " · " + p.semPeso + " peça(s) sem peso" : "");
    return '<div class="ml-kpi" data-ml-kpi="peso-total" title="' + esc("Peso total = " + det + " (o mesmo levantamento do orçamento)") + '"><small>Peso total da estrutura</small><b>' + fmt(p.total, 0) + ' kg</b><span class="ml-nota" data-ml="peso-total-det">' + esc(det) + "</span></div>";
  }
  function velho() { var r = U.r; if (!r || !r._assin) return false; var a = assinaturaAgora(); return a != null && a !== r._assin; }
  var MSG_VELHO = "DESATUALIZADO — o modelo mudou depois deste cálculo (peças movidas, esticadas ou fundação deslocada): recalcule antes de usar o resultado.";
  function barrarVelho() { if (!velho()) return false; toast(MSG_VELHO, "aviso", 9000); status(MSG_VELHO); return true; }
  function selecao() { var M = MU(); try { return M && M.selecao ? M.selecao() : []; } catch (e) { return []; } }

  /* ============================================================ LEITURA (prévia, sem calcular) */
  /* PÓRTICOS M4: o pórtico da biblioteca (js/metalporticosui.js) preparado para o cálculo — as peças dele (caixa.portico) */
  function idsPortico(e) {
    if (!e || !e.portico) return null;
    var ids = caixas().filter(function (c) { return c && String(c.portico || "") === String(e.portico); }).map(function (c) { return String(c.id); });
    return ids.length ? ids : null;
  }
  function lerModelo() {
    var M = ML(), e = estado(); if (!M) return null;
    var ids = e.soSelecao ? selecao() : idsPortico(e);
    U.lido = M.ler(caixas(), { ids: ids && ids.length ? ids : null, acoEstrutura: e.acoEstrutura || null });
    U.G = null; U.env = null;
    if (U.lido.pecas.length) { try { U.G = M.montar(U.lido, { basePadrao: e.apoios.basePadrao, bases: e.apoios.bases, vigaPilarX: e.ligacoes.vigaPilarX, vigaPilarY: e.ligacoes.vigaPilarY, padraoNovo: padraoNovo(e), vigaViga: e.ligacoes.vigaViga, rigidezLigacoes: e.ligacoes.rigidez === "sim", ligacoes: e.ligacoes.pontas || {} }); } catch (er) { U.G = null; } }
    if (U.G && EV()) { try { U.env = EV().ler(U.G, { eixos: eixosModelo() }); } catch (er2) { U.env = null; } }
    return U.lido;
  }
  function entrada() {
    var e = estado(), ids = e.soSelecao ? selecao() : idsPortico(e);
    var areas = e.areas.map(function (a) { var o = copia(a); o.g = num(a.g, 0); o.qInformado = num(a.qInformado, null); o.alturaEstoque = num(a.alturaEstoque, null); o.inclinacaoPct = num(a.inclinacaoPct, 3); if (!o.uso) delete o.uso; return o; });
    /* FRENTE S5: o vento sai do ENVOLTÓRIO (situação + fechamento de cada face lida da geometria — js/acoenvoltorio.js); aqui
       vão só o local e o terreno */
    var env = e.envoltorio || PADRAO.envoltorio, livre = env.situacao !== "interna";
    var v = livre ? { v0: num(e.vento.v0, null), lat: num(e.vento.lat, null), lon: num(e.vento.lon, null), endereco: e.vento.endereco || "", categoria: e.vento.categoria, grupoS3: num(e.vento.grupoS3, 2) } : null;
    if (v && v.v0 == null && (v.lat == null || v.lon == null)) { var lo = localObra(); if (lo) { v.lat = lo.lat; v.lon = lo.lon; v.endereco = v.endereco || lo.endereco || ""; v.fonteLocal = lo.fonte; } }
    var escs = arr(e.escadas).map(function (x) { var o = copia(x); o.g = num(x.g, 0); o.largura = num(x.largura, 0); if (!o.uso) delete o.uso; return o; });
    return { caixas: caixas(), ids: ids && ids.length ? ids : null, apoios: copia(e.apoios), ligacoes: copia(e.ligacoes), acoEstrutura: e.acoEstrutura || null,
             envoltorio: { situacao: env.situacao || "livre", porChave: copia(env.porChave || {}), cobertura: copia(env.cobertura || { tipo: "sem" }), eixos: eixosModelo(), todasAbertas: !!env.todasAbertas },
             cargas: { areas: areas, pontuais: copia(e.pontuais), escadas: escs, acrescimoLigacoes: num(e.acrescimo, 0.05), vento: v }, otimizar: !!e.otimizar };
  }

  /* ============================================================ ESTILO */
  function estilo() {
    if (!doc || doc.getElementById("ml-css")) return;
    var st = doc.createElement("style"); st.id = "ml-css";
    st.textContent = [
      ".ml-veu{position:fixed;inset:0;z-index:49;background:rgba(9,20,33,.5);display:flex;align-items:center;justify-content:center;padding:18px}",
      ".ml-jan{--ml-bg:#f3f6fa;--ml-sup:#fff;--ml-sup2:#eef3f8;--ml-linha:#d8e1ea;--ml-tx:#13202e;--ml-tx2:#55677a;--ml-navy:#0f2740;--ml-aco:#0d6ebd;--ml-ambar:#e9a23b;--ml-ok:#15803d;--ml-aviso:#aa6200;--ml-erro:#c81e25;--ml-okbg:#e9f6ee;--ml-errobg:#fdecec;--ml-avbg:#fff6e6;",
      "width:min(1180px,100%);height:min(820px,100%);display:grid;grid-template-rows:auto minmax(0,1fr) auto;background:var(--ml-bg);border-radius:16px;overflow:hidden;color:var(--ml-tx);font-family:var(--fonte,'Segoe UI',system-ui,sans-serif);font-size:13.5px;line-height:1.45;box-shadow:0 30px 90px rgba(4,12,24,.5)}",
      "[data-tema='dark'] .ml-jan{--ml-bg:#0e1824;--ml-sup:#142130;--ml-sup2:#1b2b3c;--ml-linha:#28394b;--ml-tx:#e3ecf5;--ml-tx2:#9db0c4;--ml-okbg:#12301f;--ml-errobg:#3a1517;--ml-avbg:#3a2a10}",
      ".ml-jan *{box-sizing:border-box} .ml-jan:focus{outline:none}",
      ".ml-cab{display:flex;align-items:center;gap:14px;padding:13px 18px;background:linear-gradient(120deg,#0f2740,#1d4a74);color:#fff;border-bottom:3px solid var(--ml-ambar)}",
      ".ml-cab h2{margin:0;font-size:17px;font-weight:700;color:#fff} .ml-cab p{margin:1px 0 0;font-size:12px;color:#a9c3dc} .ml-esp{flex:1}",
      ".ml-cb{height:34px;padding:0 12px;border-radius:9px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.07);color:#e6eff8;font:600 12.5px inherit;cursor:pointer} .ml-cb:hover{background:rgba(255,255,255,.15)}",
      ".ml-corpo{display:grid;grid-template-columns:230px minmax(0,1fr);min-height:0} .ml-corpo.cheio{grid-template-columns:minmax(0,1fr)}",
      ".ml-trilho{background:var(--ml-sup);border-right:1px solid var(--ml-linha);padding:14px 10px;display:flex;flex-direction:column;gap:4px}",
      ".ml-passo{display:grid;grid-template-columns:28px 1fr;gap:9px;text-align:left;background:none;border:0;border-radius:10px;padding:9px;cursor:pointer;color:inherit;font:inherit}",
      ".ml-passo:hover{background:var(--ml-sup2)} .ml-passo[aria-current='step']{background:var(--ml-sup2);box-shadow:inset 3px 0 0 var(--ml-ambar)}",
      ".ml-passo .n{width:26px;height:26px;border-radius:50%;border:2px solid var(--ml-linha);display:grid;place-items:center;font-weight:700;font-size:12px}",
      ".ml-passo[aria-current='step'] .n{background:var(--ml-navy);border-color:var(--ml-navy);color:#fff} .ml-passo b{display:block;font-size:13.5px} .ml-passo small{display:block;color:var(--ml-tx2);font-size:11.5px}",
      ".ml-palco{overflow:auto;padding:18px 22px} .ml-palco h3{margin:0 0 4px;font-size:16px} .ml-palco .ml-d{margin:0 0 14px;color:var(--ml-tx2)}",
      ".ml-card{background:var(--ml-sup);border:1px solid var(--ml-linha);border-radius:12px;padding:12px 14px;margin:0 0 12px}",
      ".ml-card h4{margin:0 0 8px;font-size:13.5px} .ml-lin{display:flex;flex-wrap:wrap;gap:10px;align-items:end;margin:6px 0}",
      ".ml-campo{display:flex;flex-direction:column;gap:3px;font-size:12px;color:var(--ml-tx2)} .ml-campo input,.ml-campo select{height:32px;border:1px solid var(--ml-linha);border-radius:8px;padding:0 8px;background:var(--ml-sup);color:var(--ml-tx);font:inherit;min-width:90px}",
      ".ml-campo select{max-width:420px}",
      ".ml-seg{display:inline-flex;border:1px solid var(--ml-linha);border-radius:9px;overflow:hidden} .ml-seg button{border:0;background:var(--ml-sup);color:var(--ml-tx);padding:7px 12px;font:600 12.5px inherit;cursor:pointer}",
      ".ml-seg button[aria-pressed='true']{background:var(--ml-navy);color:#fff}",
      ".ml-bt{height:34px;padding:0 14px;border-radius:9px;border:1px solid var(--ml-linha);background:var(--ml-sup);color:var(--ml-tx);font:600 13px inherit;cursor:pointer} .ml-bt:hover{border-color:var(--ml-aco)}",
      ".ml-bt.pri{background:var(--ml-aco);border-color:var(--ml-aco);color:#fff} .ml-bt.mini{height:28px;padding:0 10px;font-size:12px} .ml-bt:disabled{opacity:.5;cursor:default}",
      ".ml-rod{display:flex;align-items:center;gap:10px;padding:11px 18px;background:var(--ml-sup);border-top:1px solid var(--ml-linha)} .ml-rod .ml-msg{flex:1;color:var(--ml-tx2);font-size:12.5px}",
      "table.ml-t{width:100%;border-collapse:collapse;font-size:12.5px;font-variant-numeric:tabular-nums} table.ml-t th{text-align:left;font-weight:650;color:var(--ml-tx2);border-bottom:1px solid var(--ml-linha);padding:5px 6px} table.ml-t td{border-bottom:1px solid var(--ml-linha);padding:5px 6px;vertical-align:top} table.ml-t td.n{text-align:right;white-space:nowrap}",
      ".ml-chip{display:inline-block;padding:2px 9px;border-radius:99px;font-size:11.5px;font-weight:650;background:var(--ml-sup2);color:var(--ml-tx2)} .ml-chip.ok{background:var(--ml-okbg);color:var(--ml-ok)} .ml-chip.erro{background:var(--ml-errobg);color:var(--ml-erro)} .ml-chip.av{background:var(--ml-avbg);color:var(--ml-aviso)}",
      ".ml-kpi span{display:block;margin-top:2px} .ml-kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:0 0 12px} .ml-kpi{background:var(--ml-sup);border:1px solid var(--ml-linha);border-radius:12px;padding:10px 12px} .ml-kpi small{display:block;color:var(--ml-tx2);font-size:11.5px} .ml-kpi b{font-size:19px}",
      ".ml-barra{height:7px;border-radius:9px;background:var(--ml-sup2);overflow:hidden;min-width:70px} .ml-barra i{display:block;height:100%;border-radius:9px}",
      ".ml-prob{border:1px solid var(--ml-erro);background:var(--ml-errobg);border-radius:12px;padding:12px 14px;margin:0 0 12px} .ml-prob p{margin:0 0 8px}",
      ".ml-aviso{color:var(--ml-aviso);font-size:12.5px} .ml-nota{color:var(--ml-tx2);font-size:12px} ul.ml-l{margin:4px 0;padding-left:18px} ul.ml-l li{margin:2px 0}"
    ].join("");
    doc.head.appendChild(st);
  }
  function raiz() { return doc ? doc.getElementById("ml-veu") : null; }
  function garantir() {
    estilo(); estado();
    var v = raiz(); if (v) return v;
    v = doc.createElement("div"); v.id = "ml-veu"; v.className = "ml-veu";
    v.innerHTML = '<div class="ml-jan" role="dialog" aria-modal="true" aria-labelledby="ml-tit" tabindex="-1"></div>';
    doc.body.appendChild(v);
    v.addEventListener("click", function (ev) { var b = ev.target.closest("[data-ml-acao]"); if (b && v.contains(b)) { ev.preventDefault(); acao(b.getAttribute("data-ml-acao"), b.getAttribute("data-ml-v"), b); } });
    v.addEventListener("change", function (ev) { var c = ev.target.closest("[data-ml-campo]"); if (c) campo(c); });
    /* REVISÃO S5 C3: com a tela aberta, Ctrl+Z desfaz o último "Apoiar os cantos" e NÃO chega ao editor do modelo — na
       CAPTURA do document (o foco pode estar no body depois do redesenho, fora da tela; o desfazer do editor está no
       document, na fase de borbulha) */
    ligarCtrlZ(doc);
    v.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") { ev.stopPropagation(); if (U.modo === "folha") { U.modo = "pranchas"; render(); } else if (U.modo === "vista" || U.modo === "pranchas") { U.modo = "resultado"; render(); } else fechar(); } });
    return v;
  }
  /* Ctrl+Z da tela: um ouvinte por DOCUMENTO (a principal e a janela destacada); só vale para o documento onde a tela está agora */
  function ctrlZ(ev) {
    var t = ev.target || {}; if (!raiz() || (t.ownerDocument || t) !== doc || !(ev.ctrlKey || ev.metaKey) || ev.shiftKey || ev.altKey || !(ev.key === "z" || ev.key === "Z") || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName || "")) return;
    if ((U.pilhaApoios || []).length) { ev.preventDefault(); ev.stopPropagation(); desfazerApoios(); }
  }
  function ligarCtrlZ(d) { if (d && d.addEventListener && !d.__mlCtrlZ) { d.__mlCtrlZ = true; d.addEventListener("keydown", ctrlZ, true); } }

  /* ============================================================ OUTRA JANELA (BACKLOG #54)
     A tela inteira (#ml-veu) MUDA DE DOCUMENTO (js/janeladestacavel.js: adoptNode): o mesmo nó, os mesmos ouvintes e o mesmo
     estado em JS — por isso `doc` aponta para o documento onde a tela está agora (o getElementById/querySelector dela acham o nó).
     Os toasts e os modais do app continuam na janela principal. */
  function aoMudarDocumento(d) { doc = d; ligarCtrlZ(d); }
  function destacarJanela() {
    var JD = global.JanelaDestacavel, v = raiz(); if (!JD || !v) return false;
    if (U.jd) { U.jd.focar(); return true; }
    var vista = U.modo === "vista"; soltarVista();
    var j = JD.destacar(v, { titulo: "Calcular a estrutura desenhada — OrçaPRO", nome: "orcapro-calculo", chaveArmazem: "orcapro:calc:janela", barra: false,
      css: ".ml-veu{position:fixed;inset:0;background:#0e1824;padding:0!important}.ml-jan{width:100%!important;height:100%!important;border-radius:0!important;box-shadow:none!important}",
      aoMudarDocumento: aoMudarDocumento,
      aoVoltar: function () { U.jd = null; render(); if (vista && U.modo === "vista") reabrirVista(); } });
    if (!j || !j.ok) return false;   /* pop-up bloqueado: o aviso já saiu e a tela continua onde estava */
    U.jd = j; render(); if (vista && U.modo === "vista") reabrirVista();
    return true;
  }
  function voltarJanela() { if (U.jd) { var j = U.jd; j.voltar(); } return true; }
  function reabrirVista() { var V3 = global.MetalCalcVista, r = U.r; if (!r || !V3 || !V3.abrir) return; try { vistaCtl = V3.abrir(doc.querySelector("[data-ml='vista3d']"), r, { modo: "aproveitamento", tema: "auto" }); } catch (e) { toast("Vista 3D: " + e.message, "erro", 8000); } }
  function fechar() { soltarVista(); salvar(); if (U.jd) { var j = U.jd; U.jd = null; j.descartar(); } var v = raiz(); if (v) v.remove(); }

  /* ============================================================ RENDER */
  var PASSOS = [{ n: 1, t: "Estrutura, envoltório e apoios" }, { n: 2, t: "Cargas" }, { n: 3, t: "Calcular" }];
  function resumoPasso(n) {
    var e = estado(), L = U.lido;
    if (n === 1) return L ? L.pecas.length + " barras · bases " + (e.apoios.basePadrao === "engastada" ? "engastadas" : "rotuladas") : "—";
    if (n === 2) return e.areas.length + " área(s) · " + e.pontuais.length + " pontual(is)" + (arr(e.escadas).length ? " · " + e.escadas.length + " escada(s)" : "") + (e.vento.ativo ? " · vento" : "");
    return U.r ? (U.r.ok ? (U.r.aprovado ? "Aprovado" : U.r.situacao && U.r.situacao.id === "incompleto" ? "Incompleto" : "Reprovado") + " · " + fmt(U.r.peso, 0) + " kg" : "Não calculou") : "Pronto para calcular";
  }
  function cab() {
    var o = obra();
    return '<header class="ml-cab"><div><h2 id="ml-tit">Calcular a estrutura desenhada</h2><p>' + esc((o && o.nome ? o.nome + " · " : "") + "NBR 8800 · NBR 14762 · NBR 6120 · NBR 8681 · NBR 6123") + '</p></div><span class="ml-esp"></span>' +
      (global.MetalCalcUI ? '<button class="ml-cb" data-ml-acao="galpao" title="O assistente do galpão (pórticos, terças, vento pelo endereço)">Assistente de galpão</button>' : "") +
      (U.r && U.modo !== "resultado" ? '<button class="ml-cb" data-ml-acao="resultado">Resultado</button>' : "") +
      (global.JanelaDestacavel ? (U.jd ? '<button class="ml-cb" data-ml-acao="janela-voltar" title="Traz a tela de volta para a janela principal">Voltar para a tela principal</button>'
        : '<button class="ml-cb" data-ml-acao="janela-destacar" aria-label="Abrir em outra janela" title="Abrir em outra janela — para o outro monitor; o 3D fica livre"><svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-2px;margin-right:6px"><path d="M9.5 2.5h4v4M13.5 2.5 8 8M7 3.5H3.5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V9"/></svg>Abrir em outra janela</button>') : "") +
      '<button class="ml-cb" data-ml-acao="fechar" aria-label="Fechar" title="Fechar (Esc) — os dados ficam na obra">✕</button></header>';
  }
  function render() {
    var v = garantir(), jan = v.querySelector(".ml-jan"), h = cab();
    if (U.modo !== "vista") soltarVista();
    if (U.modo === "passos") {
      h += '<div class="ml-corpo"><nav class="ml-trilho" aria-label="Passos">' + PASSOS.map(function (p) { return '<button class="ml-passo" data-ml-acao="passo" data-ml-v="' + p.n + '"' + (p.n === U.passo ? ' aria-current="step"' : "") + '><span class="n">' + p.n + "</span><span><b>" + p.t + "</b><small data-ml-resumo=\"" + p.n + "\">" + esc(resumoPasso(p.n)) + "</small></span></button>"; }).join("") + "</nav>" +
        '<main class="ml-palco" data-ml-passo="' + U.passo + '">' + (U.passo === 1 ? passoEstrutura() : U.passo === 2 ? passoCargas() : passoCalcular()) + "</main></div>" +
        '<footer class="ml-rod"><span class="ml-msg">' + esc(U.passo === 3 ? "O sistema decide nós, flambagem e travamentos; o que ele não sabe vira aviso, nunca número chutado." : "Os dados ficam salvos na obra.") + "</span>" +
        (U.passo > 1 ? '<button class="ml-bt" data-ml-acao="passo" data-ml-v="' + (U.passo - 1) + '">Voltar</button>' : "") +
        (U.passo < 3 ? '<button class="ml-bt" data-ml-acao="passo" data-ml-v="' + (U.passo + 1) + '">Próximo</button>' : "") + '<button class="ml-bt pri" data-ml-acao="calcular"' + (U.calculando ? " disabled" : "") + ">Calcular</button>" + '<button class="ml-bt" data-ml-acao="corrigir" title="Calcula e corrige sozinho, em até 5 voltas: barras (o perfil mais leve que passa), nós de tubo e com chapa, mecanismo e ligações/placas — tudo recalculado, num lote só no modelo (Ctrl+Z desfaz). O que não tem correção automática aparece como pendência."' + (U.calculando ? " disabled" : "") + ">Calcular e corrigir</button></footer>";
    } else if (U.modo === "calculando") {
      h += '<div class="ml-corpo cheio"><main class="ml-palco" data-ml-modo="calculando"><div class="ml-card" style="max-width:520px;margin:60px auto;text-align:center"><h3>Calculando a estrutura</h3><p class="ml-nota">Modelo, combinações, 2ª ordem, verificação de cada barra' + (estado().otimizar ? " e a busca do perfil mais leve por grupo" : "") + ".</p><div data-ml=\"progresso\" style=\"text-align:left\"></div></div></main></div><footer class=\"ml-rod\"><span class=\"ml-msg\"></span></footer>";
    } else if (U.modo === "resultado") {
      h += '<div class="ml-corpo cheio"><main class="ml-palco" data-ml-modo="resultado">' + resultadoHtml(U.r) + "</main></div>" + rodapeResultado();
    } else if (U.modo === "pranchas" || U.modo === "folha") {
      h += '<div class="ml-corpo cheio"><main class="ml-palco" data-ml-modo="' + U.modo + '">' + (U.modo === "pranchas" ? pranchasHtml() : folhaHtml()) + "</main></div>" +
        '<footer class="ml-rod"><span class="ml-msg">' + esc(U.pranchas ? U.pranchas.folhas.length + " folhas · carimbo RA · Padrão RA de detalhamento (penas, letra RomanS, cotas em mm)" : "") + "</span>" +
        (U.modo === "folha" ? '<button class="ml-bt" data-ml-acao="pranchas-voltar">Todas as folhas</button><button class="ml-bt" data-ml-acao="folha-nav" data-ml-v="-1">← Anterior</button><button class="ml-bt" data-ml-acao="folha-nav" data-ml-v="1">Próxima →</button>'
          : '<button class="ml-bt" data-ml-acao="resultado">Voltar ao resultado</button><button class="ml-bt" data-ml-acao="pranchas-svg">Baixar SVG (.zip)</button><button class="ml-bt" data-ml-acao="pranchas-dxf">DXF (.zip)</button><button class="ml-bt" data-ml-acao="pranchas-dwg">DWG</button><button class="ml-bt pri" data-ml-acao="pranchas-imprimir">Imprimir / PDF</button>') + "</footer>";
    } else if (U.modo === "vista") {
      h += '<div class="ml-corpo cheio"><main class="ml-palco" style="padding:0" data-ml-modo="vista"><div data-ml="vista3d" style="position:relative;width:100%;height:100%;min-height:420px"></div></main></div><footer class="ml-rod"><span class="ml-msg">Aproveitamento, deformada e flambagem global do cálculo.</span><button class="ml-bt" data-ml-acao="resultado">Voltar ao resultado</button></footer>';
    }
    jan.innerHTML = h; jan.setAttribute("data-ml-modo", U.modo);
    if (!v.contains(doc.activeElement)) { try { jan.focus({ preventScroll: true }); } catch (e) {} }
  }

  /* ---------------------------------------------------------- passo 1 */
  function seg(acaoId, atual, ops) { return '<div class="ml-seg" role="group">' + ops.map(function (o) { return '<button type="button" data-ml-acao="' + acaoId + '" data-ml-v="' + o[0] + '" aria-pressed="' + (String(atual) === String(o[0])) + '">' + esc(o[1]) + "</button>"; }).join("") + "</div>"; }
  function passoEstrutura() {
    var e = estado(), L = lerModelo(), G = U.G, h = '<h3>Estrutura e apoios</h3><p class="ml-d">O sistema lê as peças desenhadas na Metálica: as pontas que se tocam viram nós; a peça que passa por um nó continua por ele. Diga só como são as bases e as ligações que não foram desenhadas.</p>';
    if (!L) return h + '<div class="ml-prob"><p>O motor do cálculo não carregou nesta tela.</p></div>';
    var cont = {}; L.pecas.forEach(function (p) { cont[p.papel] = (cont[p.papel] || 0) + 1; });
    h += '<div class="ml-card"><h4>O que o sistema leu</h4><div class="ml-lin">' +
      ["pilar", "viga", "terca", "diagonal"].map(function (k) { return '<span class="ml-chip">' + (cont[k] || 0) + " " + { pilar: "pilares", viga: "vigas", terca: "terças", diagonal: "diagonais" }[k] + "</span>"; }).join("") +
      (G ? '<span class="ml-chip">' + G.modelo.nos.length + " nós</span><span class=\"ml-chip\">" + G.modelo.apoios.length + " apoios</span>" : "") +
      (Object.keys(L.ligacoes).length ? '<span class="ml-chip ok">' + Object.keys(L.ligacoes).length + " ligação(ões) desenhada(s)</span>" : "") + "</div>" +
      '<label class="ml-lin" style="gap:6px;font-size:12.5px"><input type="checkbox" data-ml-campo="soSelecao"' + (e.soSelecao ? " checked" : "") + "> Calcular só as peças selecionadas no modelo (" + selecao().length + " selecionada(s))</label>";
    /* PÓRTICOS M4: o pórtico da biblioteca preparado — o cálculo fica só nas peças dele; as outras barras de aço do modelo ficam
       FORA, e a tela diz quantas (nada calado) */
    var idsP = !e.soSelecao ? idsPortico(e) : null;
    if (idsP) {
      var outras = caixas().filter(function (c) { return c && idsP.indexOf(String(c.id)) < 0 && ((c.tipo === "metal" && c.metal && c.metal.kind === "perfil" && !c.metal.lig) || ((c.tipo === "pilar" || c.tipo === "viga") && c.material === "aco")); }).length;
      h += '<p class="' + (outras ? "ml-aviso" : "ml-nota") + '" data-ml="portico">Calculando só as <b>' + idsP.length + " peças do pórtico paramétrico</b> da biblioteca" + (outras ? " — <b>" + outras + " outra(s) barra(s) de aço do modelo ficam fora</b>" : "") + '. <button class="ml-bt mini" data-ml-acao="todas-pecas">Calcular todas as barras do modelo</button></p>';
    }
    if (!L.pecas.length) h += '<p class="ml-aviso">Nenhuma barra de aço desenhada' + (e.soSelecao ? " na seleção" : "") + ": use Metálica › Peças (Pilar, Viga, Diagonal, Terça).</p>";
    if (L.semPerfil.length) h += '<p class="ml-aviso">' + L.semPerfil.length + " peça(s) sem perfil do catálogo: " + esc(L.semPerfil.map(function (s) { return s.nome; }).join("; ")) + ' — escolha o perfil nas Propriedades. <button class="ml-bt mini" data-ml-acao="selecionar" data-ml-v="' + esc(L.semPerfil.map(function (s) { return s.id; }).join(",")) + '">Selecionar</button></p>';
    if (L.semAco.length) h += '<p class="ml-aviso">' + L.semAco.length + " peça(s) com aço desconhecido: " + esc(L.semAco.map(function (s) { return s.nome + " (" + s.aco + ")"; }).join("; ")) + "." + (L.semAco.some(function (q) { return q.estrutura; }) ? ' <button class="ml-bt mini pri" data-ml-acao="solucao" data-ml-v="aco-estrutura">Usar ASTM A572 Gr.50 nas peças da aba Estrutura</button>' : "") + "</p>";
    if (L.estrutura && L.estrutura.aco) h += '<p class="ml-nota" data-ml="estrutura-aco">' + L.estrutura.aco + " pilar(es)/viga(s) de aço da aba Estrutura lido(s)" + (e.acoEstrutura ? " (aço " + esc(e.acoEstrutura) + ")" : "") + ".</p>";
    arr(L.avisos).forEach(function (a) { h += '<p class="ml-nota">' + esc(a) + "</p>"; });
    h += "</div>";
    h += envoltorioHtml() + apoiosHtml();
    var pil = G ? G.bases : [];
    var fckV = e.apoios.fckFundacao, semFck = fckV == null || String(fckV).trim() === "" || !(num(String(fckV).replace(",", "."), 0) > 0);
    var algumaEng = pil.some(function (b) { return b.tipo === "engastada"; }) || (!pil.length && e.apoios.basePadrao === "engastada");
    h += '<div class="ml-card" data-ml="bases"><h4>Bases dos pilares</h4><div class="ml-lin">' + seg("basePadrao", e.apoios.basePadrao, [["engastada", "Todas engastadas"], ["rotulada", "Todas rotuladas"]]) + '<span class="ml-nota">Padrão: engastada (em galpão a maioria das bases é engastada). Engastada: a fundação recebe momento (bloco maior, chumbadores fora das mesas). Rotulada: recebe só forças.</span></div>' +
      '<div class="ml-lin"><label class="ml-campo">fck da fundação (MPa)<input data-ml-campo="fckFundacao" value="' + esc(fckV == null ? "" : String(fckV)) + '" inputmode="decimal" placeholder="ex.: 25" style="width:7em"></label><span class="ml-nota">Os chumbadores da placa ancoram no concreto da fundação: sem o fck a ancoragem não é verificada e a placa fica A CONFIRMAR. O fck informado na fundação desenhada (Propriedades) manda sobre este; vale a partir do próximo cálculo.</span></div>' +
      (semFck && algumaEng ? probSemFck(pil) : "") +
      (pil.length ? '<table class="ml-t"><thead><tr><th>Pilar</th><th>Peça</th><th>Cota da base</th><th>Base</th></tr></thead><tbody>' + pil.map(function (b) {
        var val = e.apoios.bases[b.peca] || "";
        return "<tr><td>" + esc(b.mid) + "</td><td>" + esc((U.lido.pecas.filter(function (p) { return p.id === b.peca; })[0] || {}).nome || b.peca) + '</td><td class="n">' + fmt(b.cota, 2) + ' m</td><td><select data-ml-campo="base" data-ml-peca="' + esc(b.peca) + '"><option value=""' + (!val ? " selected" : "") + ">como todas (" + (e.apoios.basePadrao === "engastada" ? "engastada" : "rotulada") + ')</option><option value="rotulada"' + (val === "rotulada" ? " selected" : "") + '>rotulada</option><option value="engastada"' + (val === "engastada" ? " selected" : "") + ">engastada</option></select></td></tr>";
      }).join("") + "</tbody></table>" : '<p class="ml-nota">Nenhuma base encontrada: a ponta de baixo do pilar que não encosta em nenhuma peça vira base.</p>') + "</div>";
    h += '<div class="ml-card"><h4>Ligações que NÃO foram desenhadas</h4><p class="ml-nota" style="margin-top:0">A ligação desenhada (chapa de extremidade → rígida; cantoneira dupla, clip, gusset → rotulada; cobrejunta → contínua) sempre manda.</p>' +
      dirLigHtml(G, e) +
      '<div class="ml-lin"><span style="min-width:120px">Viga × viga</span>' + seg("vigaViga", e.ligacoes.vigaViga, [["rotulada", "Rotulada"], ["rigida", "Rígida"]]) + "</div>" +
      /* frente D (15/10/2026): a ponta de viga com ligação RÍGIDA desenhada e rigidez calculada (4E, 4ES, soldada) entra como mola Sj,ini/η */
      '<div class="ml-lin" title="Ligação de momento desenhada com rigidez calculada (método dos componentes, EN 1993-1-8): a ponta da viga vira mola rotacional Sj,ini/η (5.1.2). Sem rigidez válida, a ponta fica rígida e o motivo sai nas decisões."><span style="min-width:120px">Rigidez das ligações</span>' + seg("rigidezLig", e.ligacoes.rigidez === "sim" ? "sim" : "nao", [["nao", "Não considerar"], ["sim", "Considerar (mola Sj)"]]) + "</div>" + pontasHtml(G, e) + "</div>";
    return h;
  }
  /* #51 (15/10/2026): viga × pilar POR DIREÇÃO da planta — "Automático" mostra o que o motor decidiu agora (plano do pórtico) */
  function dirLigHtml(G, e) {
    var LD = G && G.ligDirecao, au = LD && LD.auto;
    function lin(d) { var v = e.ligacoes["vigaPilar" + d]; return '<div class="ml-lin" data-ml="vp' + d + '"><span style="min-width:150px">Vigas na direção ' + d + '</span>' + seg("vigaPilar" + d, v, [["auto", "Automático"], ["rotulada", "Rotulada"], ["rigida", "Rígida (pórtico)"]]) + (LD && v === "auto" ? '<span class="ml-nota">agora: ' + esc(LD[d].txt) + "</span>" : "") + "</div>"; }
    var nota = au ? (au.plano ? "Plano do pórtico identificado na direção " + au.plano + ": " + au.motivo + "." : "Não deu para identificar o plano do pórtico com segurança (" + au.motivo + "): no Automático as duas direções ficam rotuladas — escolha Rígida na direção do pórtico.") : "";
    return '<p class="ml-nota" style="margin:6px 0 0"><b>Viga × pilar</b> — no galpão: rígida no plano do pórtico, rotulada na longitudinal (o X do contraventamento segura). X e Y são os eixos da planta; a viga oblíqua usa a direção dominante; Ponta a ponta e a ligação desenhada mandam sobre a direção.</p>' +
      lin("X") + lin("Y") + (nota ? '<p class="ml-nota" data-ml="plano-portico">' + esc(nota) + "</p>" : "");
  }
  /* SIMULAÇÃO S2 (14/10/2026): a ligação de CADA PONTA de viga (sem ligação desenhada) — o pórtico espacial tem joelhos
     rígidos nos pórticos e as vigas de ligação rotuladas; só o padrão geral não dava para fazer isso pela tela */
  function pontasHtml(G, e) {
    if (!G) return "";
    var pt = e.ligacoes.pontas || {}, linhas = [];
    G.membros.forEach(function (m) {
      if (m.papelLivre !== "viga") return;
      var cel = ["ini", "fim"].map(function (k) {
        var c = (m.pontas || {})[k] || {}; if (c.tipo === "livre" || c.tipo === "apoio" || c.lig) return "<td>" + esc(c.tipo === "livre" ? "livre" : c.tipo === "apoio" ? "apoio" : "desenhada (" + (c.tipo === "continua" ? "contínua" : c.tipo) + ")") + "</td>";
        var ch = m.peca + ":" + k, v = pt[ch] || "";
        return '<td><select data-ml-campo="ponta" data-ml-chave="' + esc(ch) + '"><option value=""' + (!v ? " selected" : "") + ">padrão</option><option value=\"rigida\"" + (v === "rigida" ? " selected" : "") + ">rígida</option><option value=\"rotulada\"" + (v === "rotulada" ? " selected" : "") + ">rotulada</option></select></td>";
      }).join("");
      linhas.push('<tr data-ml-viga="' + esc(m.peca) + '"><td><b>' + esc(m.id) + "</b></td><td>" + esc(m.nome) + '</td><td class="n">' + fmt(m.L, 2) + " m</td>" + cel + "</tr>");
    });
    if (!linhas.length) return "";
    return '<details class="ml-card" data-ml="pontas" style="margin:10px 0 0"' + (Object.keys(pt).length ? " open" : "") + '><summary><b>Ponta a ponta</b> — a ligação de cada viga (quando uma é rígida e outra rotulada: pórtico com vigas de ligação)</summary>' +
      '<table class="ml-t"><thead><tr><th>Viga</th><th>Peça</th><th>L</th><th>Início</th><th>Fim</th></tr></thead><tbody>' + linhas.join("") + "</tbody></table></details>";
  }
  /* ---------------------------------------------------------- passo 2 */
  function opcoesUso(atual) {
    var M = ML(), gr = {}, h = '<option value=""' + (!atual ? " selected" : "") + ">sem sobrecarga de uso</option>";
    M.USOS.forEach(function (u) { (gr[u.grupo] = gr[u.grupo] || []).push(u); });
    Object.keys(gr).forEach(function (g) { h += '<optgroup label="' + esc(g) + '">' + gr[g].map(function (u) { return '<option value="' + u.id + '"' + (u.id === atual ? " selected" : "") + ">" + esc(u.local) + (u.q != null ? " — " + fmt(u.q, u.q < 1 ? 2 : 1) + " kN/m²" : "") + (u.pag ? " (p. " + u.pag + ")" : "") + "</option>"; }).join("") + "</optgroup>"; });
    return h;
  }
  function passoCargas() {
    var e = estado(), M = ML(), h = '<h3>Cargas</h3><p class="ml-d">Peso próprio automático (perfis + ' + fmt(num(e.acrescimo, 0.05) * 100, 0) + ' % de ligações). Por área: o revestimento (permanente) e o USO da NBR 6120 — a carga vai para as vigas por faixas. Pontual: na peça selecionada.</p>';
    h += '<div class="ml-card"><h4>Áreas carregadas</h4><div class="ml-lin"><button class="ml-bt" data-ml-acao="area-niveis">Um piso por nível</button><button class="ml-bt" data-ml-acao="area-sel">Área com as vigas selecionadas</button><span class="ml-nota">O contorno é o das vigas; a placa vence o menor vão entre vigas paralelas.</span></div>';
    if (!e.areas.length) h += '<p class="ml-nota">Nenhuma área ainda.</p>';
    e.areas.forEach(function (a, k) {
      var u = a.uso ? M.usoDe(a.uso) : null, uc = a.uso ? M.usoCarga({ uso: a.uso, qInformado: num(a.qInformado, null), alturaEstoque: num(a.alturaEstoque, null), inclinacaoPct: num(a.inclinacaoPct, 3) }) : null;
      h += '<div class="ml-card" style="background:var(--ml-sup2)" data-ml-area="' + k + '"><div class="ml-lin" style="justify-content:space-between"><b>' + esc(a.nome) + '</b><span class="ml-nota">' + fmt(M.areaPoligono(a.poligono), 2) + " m² · cota " + fmt(a.cota, 2) + " m · " + arr(a.vigas).length + ' vigas</span><button class="ml-bt mini" data-ml-acao="area-tirar" data-ml-v="' + k + '">Remover</button></div>' +
        '<div class="ml-lin"><label class="ml-campo">Revestimento / piso g (kN/m²)<input data-grandeza="superficie" data-ml-campo="area.g" data-ml-k="' + k + '" value="' + esc(fin(a.g)) + '" inputmode="decimal"></label>' +
        '<label class="ml-campo">γ do permanente<select data-ml-campo="area.gCategoria" data-ml-k="' + k + '">' + [["G-geral", "em geral / equipamentos (1,50)"], ["G-insitu", "industrializado + in loco, p. ex. steel deck com concreto (1,40)"], ["G-industrializado", "industrializado, p. ex. grade, chapa (1,35)"]].map(function (o) { return '<option value="' + o[0] + '"' + ((a.gCategoria || "G-geral") === o[0] ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") + "</select></label>" +
        '<label class="ml-campo">Uso — NBR 6120:2019, Tabela 10<select data-grandeza="superficie" data-ml-campo="area.uso" data-ml-k="' + k + '">' + opcoesUso(a.uso) + "</select></label>" +
        (u && (u.informado || u.q == null) && !u.cobertura ? '<label class="ml-campo">q informado (kN/m²)<input data-grandeza="superficie" data-ml-campo="area.qInformado" data-ml-k="' + k + '" value="' + esc(fin(a.qInformado)) + '" inputmode="decimal"></label>' : "") +
        (u && u.estoque ? '<label class="ml-campo">Altura de estoque (m)<input data-ml-campo="area.alturaEstoque" data-ml-k="' + k + '" value="' + esc(fin(a.alturaEstoque == null ? 2.5 : a.alturaEstoque)) + '" inputmode="decimal"></label>' : "") +
        (u && u.cobertura ? '<label class="ml-campo">Inclinação (%)<input data-ml-campo="area.inclinacaoPct" data-ml-k="' + k + '" value="' + esc(fin(a.inclinacaoPct == null ? 3 : a.inclinacaoPct)) + '" inputmode="decimal"></label>' : "") +
        '<label class="ml-campo">Direção da placa<select data-ml-campo="area.direcao" data-ml-k="' + k + '">' + [["auto", "automática (menor vão)"], ["x", "vigas em x"], ["z", "vigas em z"]].map(function (o) { return '<option value="' + o[0] + '"' + ((a.direcao || "auto") === o[0] ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") + "</select></label>" +
        '<label class="ml-lin" style="gap:6px;font-size:12.5px"><input type="checkbox" data-ml-campo="area.cobertura" data-ml-k="' + k + '"' + (a.cobertura ? " checked" : "") + "> é cobertura (flecha L/250; recebe o vento)</label></div>" +
        (uc ? (uc.ok ? '<p class="ml-nota" style="margin:2px 0 0">' + esc(uc.texto) + " — " + esc(uc.referencia) + (uc.avisos.length ? '<br><span class="ml-aviso">' + esc(uc.avisos.join(" ")) + "</span>" : "") + "</p>" : '<p class="ml-aviso" style="margin:2px 0 0">' + esc(uc.motivo) + "</p>") : "") + "</div>";
    });
    h += "</div>";
    h += '<div class="ml-card"><h4>Cargas pontuais (equipamento, talha, reação de outra estrutura)</h4><div class="ml-lin"><label class="ml-campo">Distância do início da peça (m)<input data-ml-campo="pt.s" value="' + esc(fin(U.ptS)) + '" inputmode="decimal" placeholder="meio"></label>' +
      '<label class="ml-campo">Fx (kN)<input data-grandeza="forca" data-ml-campo="pt.fx" value="' + esc(fin(U.ptF && U.ptF[0])) + '" inputmode="decimal" placeholder="0"></label><label class="ml-campo">Fy (kN, − para baixo)<input data-grandeza="forca" data-ml-campo="pt.fy" value="' + esc(fin(U.ptF && U.ptF[1])) + '" inputmode="decimal" placeholder="−10"></label><label class="ml-campo">Fz (kN)<input data-grandeza="forca" data-ml-campo="pt.fz" value="' + esc(fin(U.ptF && U.ptF[2])) + '" inputmode="decimal" placeholder="0"></label>' +
      '<label class="ml-campo">Caso<select data-ml-campo="pt.caso"><option value="G">permanente (equipamento fixo)</option><option value="Q"' + (U.ptCaso === "Q" ? " selected" : "") + '>variável</option></select></label><button class="ml-bt" data-ml-acao="pt-add">Na peça selecionada</button></div>' +
      (e.pontuais.length ? '<table class="ml-t"><thead><tr><th>Carga</th><th>Peça</th><th>s (m)</th><th>F x; y; z (kN)</th><th>Caso</th><th></th></tr></thead><tbody>' + e.pontuais.map(function (p, k) { return "<tr><td>" + esc(p.nome) + "</td><td>" + esc(p.peca) + '</td><td class="n">' + fmt(p.s, 2) + '</td><td class="n">' + p.F.map(function (x) { return fmt(x, 2); }).join("; ") + "</td><td>" + esc(p.caso) + '</td><td><button class="ml-bt mini" data-ml-acao="pt-tirar" data-ml-v="' + k + '">Remover</button></td></tr>'; }).join("") + "</tbody></table>" : "") + "</div>";
    /* SIMULAÇÃO S3 (14/10/2026): ESCADAS — as longarinas aos pares; o peso dos degraus do modelo e o uso da NBR 6120
       (Tabela 10, "Escadas e passarelas"); o pé apoia no piso */
    var M2 = ML(), usosEsc = M2.USOS.filter(function (u) { return /Escadas e passarelas/.test(u.grupo); });
    h += '<div class="ml-card" data-ml="escadas"><h4>Escadas (NBR 6120)</h4><div class="ml-lin"><button class="ml-bt" data-ml-acao="esc-achar">Achar as escadas</button><span class="ml-nota">Longarinas aos pares: cada uma leva (degraus + uso) × largura/2 por metro em planta; o pé apoia no piso.</span></div>' +
      (arr(e.escadas).length ? '<table class="ml-t"><thead><tr><th>Escada</th><th>Largura</th><th>Degraus (kN/m²)</th><th>Uso — NBR 6120:2019, Tabela 10</th><th></th></tr></thead><tbody>' + e.escadas.map(function (x, k) {
        return '<tr data-ml-escada="' + k + '"><td>' + esc(x.nome) + '</td><td class="n">' + fmt(num(x.largura, 0), 2) + ' m</td><td><input data-ml-campo="esc.g" data-ml-k="' + k + '" value="' + esc(fin(x.g)) + '" inputmode="decimal" style="width:6em"></td><td><select data-ml-campo="esc.uso" data-ml-k="' + k + '"><option value=""' + (!x.uso ? " selected" : "") + '>sem sobrecarga</option>' + usosEsc.map(function (u) { return '<option value="' + u.id + '"' + (x.uso === u.id ? " selected" : "") + ">" + esc(u.local) + " — " + fmt(u.q, 1) + " kN/m²</option>"; }).join("") + '</select></td><td><button class="ml-bt mini" data-ml-acao="esc-tirar" data-ml-v="' + k + '">Remover</button></td></tr>';
      }).join("") + "</tbody></table>" : '<p class="ml-nota">Nenhuma escada nesta obra ainda.</p>') + "</div>";
    var sitV = (e.envoltorio || {}).situacao === "interna";
    h += '<div class="ml-card" data-ml="vento-recado"><h4>Vento (NBR 6123)</h4><p class="ml-nota" style="margin:0">' + (sitV ? "Estrutura dentro de outra edificação: sem vento (o memorial diz isso)." : "O vento sai do envoltório: as faces que o sistema leu da geometria, o fechamento de cada uma e o local da obra — no passo 1.") + ' <button class="ml-bt mini" data-ml-acao="passo" data-ml-v="1">Envoltório e vento</button></p></div>';
    return h;
  }
  /* ---------------------------------------------------------- FRENTE S5: o que o sistema entendeu + envoltório e vento */
  function plantaSvg(env) {
    var c = env.caixa; if (!c) return "";
    var W = 300, Hh = 180, m = 26, dx = Math.max(0.5, c.x1 - c.x0), dz = Math.max(0.5, c.z1 - c.z0), k = Math.min((W - 2 * m) / dx, (Hh - 2 * m) / dz);
    function X(x) { return m + (x - c.x0) * k + ((W - 2 * m) - dx * k) / 2; } function Z(z) { return m + (z - c.z0) * k + ((Hh - 2 * m) - dz * k) / 2; }
    var h = '<svg viewBox="0 0 ' + W + " " + Hh + '" width="' + W + '" height="' + Hh + '" role="img" aria-label="Planta: contorno e faces" data-ml="planta-faces" style="background:var(--ml-sup2);border-radius:10px;flex:none">';
    arr(env.eixos).forEach(function (e) { h += '<line x1="' + X(e.x0).toFixed(1) + '" y1="' + Z(e.z0).toFixed(1) + '" x2="' + X(e.x1).toFixed(1) + '" y2="' + Z(e.z1).toFixed(1) + '" stroke="#8aa0b6" stroke-width="0.6" stroke-dasharray="6 2 1 2"/>'; var bx = e.dir === "x" ? X(e.c) : Math.max(9, X(e.x0) - 8), bz = e.dir === "x" ? Math.max(9, Z(e.z0) - 8) : Z(e.c); h += '<circle cx="' + bx.toFixed(1) + '" cy="' + bz.toFixed(1) + '" r="7" fill="var(--ml-sup)" stroke="#8aa0b6"/><text x="' + bx.toFixed(1) + '" y="' + (bz + 3.5).toFixed(1) + '" font-size="9" text-anchor="middle" fill="currentColor">' + esc(e.nome) + "</text>"; });
    if (arr(env.contorno).length >= 3) h += '<polygon points="' + env.contorno.map(function (q) { return X(q[0]).toFixed(1) + "," + Z(q[1]).toFixed(1); }).join(" ") + '" fill="rgba(13,110,189,.08)" stroke="none"/>';
    arr(env.faces).forEach(function (f, i) { var fa = (U.fechV || {})[f.id], cor = fa && fa !== "aberta" ? "#0d6ebd" : "#e9a23b"; h += '<line x1="' + X(f.a[0]).toFixed(1) + '" y1="' + Z(f.a[1]).toFixed(1) + '" x2="' + X(f.b[0]).toFixed(1) + '" y2="' + Z(f.b[1]).toFixed(1) + '" stroke="' + cor + '" stroke-width="' + (fa && fa !== "aberta" ? 3.2 : 1.6) + '"' + (fa && fa !== "aberta" ? "" : ' stroke-dasharray="5 3"') + "/>";
      var mx = (X(f.a[0]) + X(f.b[0])) / 2 + f.normal[0] * 11, mz = (Z(f.a[1]) + Z(f.b[1])) / 2 + f.normal[1] * 11; h += '<text x="' + mx.toFixed(1) + '" y="' + (mz + 3.5).toFixed(1) + '" font-size="9.5" font-weight="700" text-anchor="middle" fill="' + cor + '">' + (i + 1) + "</text>"; });
    var EVm = EV(); arr(EVm && U.G ? EVm.pilaresPlanta(U.G) : []).forEach(function (p) { h += '<rect x="' + (X(p.x) - 2.5).toFixed(1) + '" y="' + (Z(p.z) - 2.5).toFixed(1) + '" width="5" height="5" fill="currentColor"/>'; });
    return h + '<text x="' + (W - 6) + '" y="12" font-size="9" text-anchor="end" fill="#8aa0b6">N ↑ (z−)</text></svg>';
  }
  function envoltorioHtml() {
    var e = estado(), env = U.env, E = EV(); if (!E || !env || !U.G) return "";
    var f = E.casarFechamentos(env, e.envoltorio), sit = f.situacao, vt = e.vento;
    U.fechV = {}; Object.keys(f.faces).forEach(function (k) { U.fechV[k] = f.faces[k].tipo; });
    var h = '<div class="ml-card" data-ml="entendeu"><h4>O que o sistema entendeu da geometria</h4><div class="ml-lin" style="align-items:flex-start;gap:14px">' + plantaSvg(env) +
      '<ul class="ml-l" style="flex:1;min-width:240px">' + env.resumo.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></div></div>";
    h += '<div class="ml-card" data-ml="faces"><h4>Envoltório e vento (NBR 6123)</h4><div class="ml-lin">' + seg("situacao", sit, [["livre", "Ao ar livre (vento da NBR 6123)"], ["interna", "Dentro de outra edificação (sem vento)"]]) + "</div>";
    if (sit === "interna") return h + '<p class="ml-nota">Sem vento: o memorial registra que a estrutura fica protegida dentro de outra edificação (decisão do engenheiro).</p></div>';
    if (env.faces.length) h += '<table class="ml-t" data-ml="tabela-faces"><thead><tr><th>#</th><th>Face</th><th>Comprimento</th><th>Altura</th><th>Pilares</th><th>Fechamento</th><th>h (m)</th></tr></thead><tbody>' + env.faces.map(function (fc, i) {
      var d = f.faces[fc.id] || {}, F = E.fechamentoDe(d.tipo), ch = E.chaveFace(fc);
      return '<tr data-ml-face="' + esc(fc.id) + '"><td><b>' + (i + 1) + "</b></td><td>" + esc(fc.nome) + '</td><td class="n">' + fmt(fc.L, 2) + ' m</td><td class="n">' + fmt(fc.altura, 2) + ' m</td><td>' + esc(fc.marcas.join(", ") || "—") + "</td>" +
        '<td><select data-ml-campo="face.tipo" data-ml-face="' + esc(fc.id) + '" data-ml-chave="' + esc(ch) + '"' + (d.semEscolha ? ' style="border-color:var(--ml-erro)"' : "") + ">" + (d.semEscolha ? '<option value="" selected>— escolha —</option>' : "") + E.FECHAMENTOS.map(function (o) { return '<option value="' + o.id + '"' + (!d.semEscolha && o.id === F.id ? " selected" : "") + ">" + esc(o.nome) + "</option>"; }).join("") + "</select></td>" +
        "<td>" + (F.comH ? '<input data-ml-campo="face.h" data-ml-chave="' + esc(ch) + '" value="' + esc(fin(d.h != null ? d.h : Math.min(fc.altura, 1.2))) + '" inputmode="decimal" style="width:5em">' : "—") + "</td></tr>";
    }).join("") + "</tbody></table>";
    var cob = f.cobertura || { tipo: "sem" }, C0 = E.coberturaDe(cob.tipo), tI = C0.grupoTelha ? E.telhaInfo(cob.telha || E.telhaPadrao(C0.grupoTelha)) : null;
    if (env.cobertura) h += '<div class="ml-lin" data-ml="cobertura"><span style="min-width:120px"><b>Cobertura</b> (' + (env.cobertura.tipo === "plana" ? "topo a " + fmt(env.cobertura.cota, 2) + " m" : "vigas a " + fmt(env.cobertura.inclinacaoGraus, 1) + "°") + ')</span><label class="ml-campo">Fechamento<select data-ml-campo="cob.tipo">' + E.COBERTURAS.map(function (o) { return '<option value="' + o.id + '"' + (o.id === C0.id ? " selected" : "") + ">" + esc(o.nome) + "</option>"; }).join("") + "</select></label>" +
      (C0.id !== "sem" ? '<label class="ml-campo">Inclinação (%)<input data-ml-campo="cob.incl" value="' + esc(fin(cob.inclinacaoPct)) + '" placeholder="' + esc(env.cobertura.inclinacaoPct >= 1 ? fmt(env.cobertura.inclinacaoPct, 1) : (tI && tI.inclMin ? fmt(tI.inclMin, 0) + " (mín. da telha)" : "")) + '" inputmode="decimal" style="width:7em"></label><span class="ml-nota">' + esc(tI ? tI.nome + " — " + fmt(tI.peso, 4) + " kN/m² (" + tI.texto + ")" : "") + "</span>" : "") + "</div>";
    if ((e.envoltorio || {}).todasAbertas) h += '<p class="ml-aviso" data-ml="faces-todas-abertas">As faces sem fechamento escolhido estão DECLARADAS abertas (cálculo de plataforma dos Acessos). <button class="ml-bt mini" data-ml-acao="faces-escolher">Escolher face a face</button></p>';
    if (f.semEscolha.length) h += '<p class="ml-aviso" data-ml="faces-sem-escolha">' + f.semEscolha.length + ' face(s) sem fechamento escolhido — nada vira "aberta" sozinho. <button class="ml-bt mini" data-ml-acao="faces-abertas">As faces sem escolha são abertas</button></p>';
    var v = E.vento(env, f, { coberturaArea: arr(e.areas).some(function (a) { return a.cobertura; }) });
    h += v.ok ? '<p class="ml-nota" data-ml="vento-status">' + (v.coberturaIsolada ? "Vento: cobertura isolada (faces abertas) — NBR 6123, Tabelas 17/18." : "Vento: calculado pela NBR 6123 com o fechamento destas faces (Tabela 4 nas paredes, Tabelas 5/6 na cobertura, cpi pelo 6.2 e Anexo D).") + "</p>"
      : '<p class="ml-aviso" data-ml="vento-status"><b>Vento NÃO VERIFICADO:</b> ' + esc(v.naoVerificado) + ' <button class="ml-bt mini" data-ml-acao="situacao" data-ml-v="interna">É dentro de outra edificação</button></p>';
    h += localVentoHtml(vt) + '<div class="ml-lin"><label class="ml-campo">V0 (m/s)<input data-ml-campo="vento.v0" value="' + esc(fin(vt.v0)) + '" inputmode="decimal" placeholder="mapa"></label><label class="ml-campo">ou latitude<input data-ml-campo="vento.lat" value="' + esc(fin(vt.lat)) + '"></label><label class="ml-campo">longitude<input data-ml-campo="vento.lon" value="' + esc(fin(vt.lon)) + '"></label>' +
      '<label class="ml-campo">Rugosidade<select data-ml-campo="vento.categoria">' + ["I", "II", "III", "IV", "V"].map(function (c) { return '<option value="' + c + '"' + (vt.categoria === c ? " selected" : "") + ">Categoria " + c + "</option>"; }).join("") + "</select></label>" +
      '<label class="ml-campo">Uso (S3)<select data-ml-campo="vento.grupoS3">' + (global.AcoVento && global.AcoVento.opcoesS3 ? global.AcoVento.opcoesS3(vt.grupoS3) : [["20233", "3 (1,00)"]]).map(function (g) { return '<option value="' + g[0] + '"' + (String(vt.grupoS3) === g[0] ? " selected" : "") + ">" + esc(g[1]) + "</option>"; }).join("") + "</select></label></div>";
    return h + "</div>";
  }
  /* SIMULAÇÃO S2 (14/10/2026): o VENTO PELO ENDEREÇO — o endereço da obra (busca do servidor, com internet), o link do
     mapa ou as coordenadas → latitude e longitude → V0 no mapa de isopletas da NBR 6123 (js/acoisopletas.js) */
  function localVentoHtml(vt) {
    var o = obra() || {}, txt = vt.local || [o.endereco, o.cidade].filter(Boolean).join(", "), la = num(vt.lat, null), lo = num(vt.lon, null), Iso = global.AcoIsopletas, v0 = null;
    if ((la == null || lo == null) && num(vt.v0, null) == null) { var lO = localObra(); if (lO) { la = lO.lat; lo = lO.lon; vt = { fonte: lO.fonte, endereco: lO.endereco, local: vt.local }; } }
    if (la != null && lo != null && Iso && Iso.v0) { try { v0 = Iso.v0(la, lo); } catch (e) { v0 = null; } }
    return '<div class="ml-lin" data-ml="local-vento"><label class="ml-campo" style="flex:1;min-width:260px">Endereço da obra, link do mapa ou coordenadas<input data-ml-campo="vento.local" value="' + esc(txt) + '" placeholder="Rua, número, cidade/UF · link do Google Maps · −18,92, −48,28"></label>' +
      '<button class="ml-bt" data-ml-acao="vento-localizar"' + (U.localizando ? " disabled" : "") + ">" + (U.localizando ? "Procurando…" : "Localizar") + "</button></div>" +
      (la != null && lo != null ? '<p class="ml-nota" data-ml="v0-mapa">Obra em ' + fmt(la, 4) + "°; " + fmt(lo, 4) + "°" + (vt.fonte ? " (" + esc(vt.fonte) + ")" : "") + (vt.endereco ? " — " + esc(vt.endereco) : "") + (v0 && v0.v0Adotado ? " · V0 = " + fmt(v0.v0Adotado, 0) + " m/s no mapa de isopletas da NBR 6123" : "") + "</p>" : "") +
      (U.erroLocal ? '<p class="ml-aviso">' + esc(U.erroLocal) + "</p>" : "");
  }
  function localizarVento() {
    var e = estado(), vt = e.vento, inp = doc && doc.querySelector('#ml-veu [data-ml-campo="vento.local"]'), txt = String((inp && inp.value) || vt.local || "").replace(/[−–]/g, "-").trim();
    vt.local = txt; U.erroLocal = null;
    function usar(la, lo, fonte, end) { vt.lat = Math.round(la * 1e6) / 1e6; vt.lon = Math.round(lo * 1e6) / 1e6; vt.fonte = fonte || ""; vt.endereco = end || ""; vt.v0 = ""; salvar(); render(); toast("Obra localizada (" + (fonte || "coordenadas") + "): o V0 sai do mapa de isopletas.", "ok", 5000); }
    var G0 = global.IcarGeo, c = null;
    try { c = G0 && G0.lerCoordenada ? G0.lerCoordenada(txt) : null; } catch (eC) { c = null; }
    if (!c) { var m = /^\s*(-?\d+(?:[.,]\d+)?)\s*[;,\s]\s*(-?\d+(?:[.,]\d+)?)\s*$/.exec(txt); if (m) { var la0 = num(m[1], NaN), lo0 = num(m[2], NaN); if (Math.abs(la0) <= 90 && Math.abs(lo0) <= 180) c = { lat: la0, lon: lo0, fonte: "coordenadas" }; } }
    if (c) return usar(c.lat, c.lon, c.fonte, "");
    if (txt.length < 4) { U.erroLocal = "Escreva o endereço (rua, número, cidade/UF), cole o link do mapa ou as coordenadas."; render(); return; }
    var g = global.Gestao;
    if (!g || !g._icarGeoPost) { U.erroLocal = "A busca de endereço não está disponível aqui: cole o link do mapa ou as coordenadas."; render(); return; }
    U.localizando = true; render();
    g._icarGeoPost("/ia/geo/busca", { q: txt }).then(function (x) {
      U.localizando = false;
      var L = x && x.s === 200 && x.j && x.j.ok ? arr(x.j.resultados) : [];
      if (!L.length) { U.erroLocal = (x && x.s === 200 ? "Não achei esse endereço." : "A busca de endereço não respondeu.") + " Tente com cidade e estado, ou cole o link do mapa ou as coordenadas."; if (raiz()) render(); return; }
      usar(+L[0].lat, +L[0].lon, "endereço (OpenStreetMap)", L[0].nome);
    }, function () { U.localizando = false; U.erroLocal = "Sem conexão com a busca de endereço: cole o link do mapa ou as coordenadas."; if (raiz()) render(); });
  }
  /* ---------------------------------------------------------- passo 3 */
  function passoCalcular() {
    var e = estado(), L = U.lido || lerModelo(), G = U.G, gr = G ? Object.keys(G.grupos) : [];
    return '<h3>Calcular</h3><p class="ml-d">Combinações da NBR 8681, análise de 2ª ordem, verificação de todas as barras (NBR 8800 / NBR 14762), flechas (NBR 8800, Anexo C), reações e o memorial.</p>' +
      '<div class="ml-card"><label class="ml-lin" style="gap:6px"><input type="checkbox" data-ml-campo="otimizar"' + (e.otimizar ? " checked" : "") + "> <b>Achar o perfil mais leve</b> de cada grupo de peças iguais (mesmo papel e mesmo perfil) — o cálculo inteiro é refeito a cada troca</label>" +
      (gr.length ? '<table class="ml-t"><thead><tr><th>Grupo</th><th>Perfil</th><th>Peças</th></tr></thead><tbody>' + gr.map(function (k) { var g = G.grupos[k]; return "<tr><td>" + esc({ pilar: "Pilares", viga: "Vigas", terca: "Terças", diagonal: "Diagonais" }[g.papel] || g.papel) + "</td><td>" + esc(g.perfil) + '</td><td class="n">' + g.membros.length + "</td></tr>"; }).join("") + "</tbody></table>" : "") + "</div>" +
      '<div class="ml-card"><h4>Resumo</h4><ul class="ml-l"><li>' + esc(resumoPasso(1)) + "</li><li>" + esc(resumoPasso(2)) + "</li><li>Ligações sem desenho: viga × pilar X " + esc(e.ligacoes.vigaPilarX === "auto" ? "automático" : e.ligacoes.vigaPilarX) + " / Y " + esc(e.ligacoes.vigaPilarY === "auto" ? "automático" : e.ligacoes.vigaPilarY) + ", viga × viga " + esc(e.ligacoes.vigaViga) + "</li>" + (padraoNovo(e) ? '<li class="ml-aviso" data-ml="padrao-novo">' + esc(MSG_PADRAO) + "</li>" : "") + "</ul>" + (!e.areas.length && !e.pontuais.length ? '<p class="ml-aviso">Sem área nem carga pontual: só o peso próprio será calculado.</p>' : "") + "</div>";
  }
  /* ---------------------------------------------------------- resultado */
  function cor(r) { return r > 1 ? "var(--ml-erro)" : r > 0.9 ? "var(--ml-aviso)" : r > 0.7 ? "#d4a017" : "var(--ml-ok)"; }
  function barra(r) { return '<div class="ml-barra"><i style="width:' + Math.min(100, Math.round(r * 100)) + "%;background:" + cor(r) + '"></i></div>'; }
  function resultadoHtml(r) {
    if (!r) return '<p class="ml-nota">Ainda não há cálculo.</p>';
    var h = (U.pilhaSol || []).length ? '<div class="ml-lin" data-ml="sol-desfazer" style="margin-bottom:8px"><span class="ml-nota">Última solução: ' + esc(U.pilhaSol[U.pilhaSol.length - 1].texto.split(" (")[0]) + '</span><button class="ml-bt mini" data-ml-acao="sol-desfazer">Desfazer a solução</button></div>' : "";
    if (!r.ok) {
      /* BACKLOG #53: o cartão único (o que é · Mostrar no 3D · Corrigir: …); os atributos data-ml-* continuam (pre "ml") */
      var nTestDe = function (p) { return arr(p.solucoes).filter(function (s) { return RS() && RS().TESTAVEIS[s.id]; }).length; };
      h += PC() ? PC().lista(r.problemas, { pre: "ml", titulo: "O cálculo não seguiu", attrs: 'data-ml="problemas"', acoes: BOTAO_SOL, vazio: r.motivo || "",
        antes: function (p, kP) { var n = nTestDe(p); return (arr(p.pecas).length ? '<button class="ml-bt mini" data-ml-acao="selecionar" data-ml-v="' + esc(p.pecas.join(",")) + '">Selecionar no modelo</button>' : "") +
          (n >= 2 ? ' <button class="ml-bt mini pri" data-ml-acao="resolver" data-ml-p="' + kP + '" title="Testa cada solução numa cópia do modelo (o cálculo inteiro refeito, nada gravado) e propõe a mais leve que fecha">Resolver (testar ' + n + " soluções)</button>" : ""); },
        depois: function (p, kP) { return U.resolver && U.resolver.r === r && U.resolver.kP === kP ? resolverHtml(U.resolver) : ""; } })
        : '<div class="ml-prob" data-ml="problemas"><h3>O cálculo não seguiu</h3>' + arr(r.problemas).map(function (p) { return '<p data-ml-prob="' + esc(p.tipo) + '"><b>' + esc(p.texto) + "</b></p>"; }).join("") + "</div>";
      U.probExtra = U.probExtra || {}; h += autoHtml(r);
      return h;
    }
    var lmin = arr(r.flambagem).reduce(function (a, f) { return f.lambda > 0 && f.lambda < a ? f.lambda : a; }, Infinity);
    /* FRENTE S5: "aprovado" só com o vento verificado (ou a estrutura declarada interna) — senão "incompleto" */
    var sit = r.situacao ? r.situacao.id : (r.aprovado ? "aprovado" : "reprovado"), nvs = arr(r.naoVerificados);
    /* VÍNCULOS: o resultado de ANTES de o modelo mudar não é "aprovado" de nada — diz que está velho e oferece recalcular */
    if (velho()) {
      sit = "desatualizado";
      h += '<div class="ml-prob" data-ml="desatualizado" style="border-color:var(--ml-aviso);background:var(--ml-avbg)"><h3 style="margin:0 0 6px">DESATUALIZADO — recalcular</h3><p>O modelo mudou depois deste cálculo (peças movidas ou esticadas — inclusive as que acompanharam pelos vínculos — ou fundação deslocada). Os números abaixo são do modelo de antes e <b>não valem</b> para o de agora; memorial, pranchas e a troca de perfis ficam bloqueados até recalcular.</p><button class="ml-bt pri" data-ml-acao="calcular">Recalcular</button></div>';
    }
    var pr0 = r.parametros || {};
    if (padraoNovo({ apoios: pr0.apoios, ligacoes: pr0.ligacoes })) h += '<p class="ml-aviso" data-ml="padrao-novo" style="margin:0 0 10px"><b>' + esc(MSG_PADRAO) + "</b> Escolha a base e a ligação viga × pilar em Dados para tirar este aviso.</p>";
    h += '<div class="ml-kpis"><div class="ml-kpi" data-ml-kpi="situacao"><small>Situação</small><b style="color:' + (sit === "aprovado" ? "var(--ml-ok)" : sit === "incompleto" ? "var(--ml-aviso)" : "var(--ml-erro)") + '">' + ({ aprovado: "Aprovado", reprovado: "Reprovado", incompleto: "Incompleto", desatualizado: "Desatualizado" }[sit] || "Reprovado") + '</b><span class="ml-nota">' + (sit === "desatualizado" ? "o modelo mudou depois deste cálculo — recalcule" : sit === "aprovado" ? (tudoDimensionado(r) ? "barras, nós e ligações atendem — conferir e assinar pelo responsável técnico" : "as verificações das barras atendem — emitir só com as ligações e as placas de base dimensionadas (o memorial e as pranchas dizem o que falta)") : sit === "incompleto" ? "barras atendem; NÃO verificado: " + esc(nvs.map(function (x) { return x.tema; }).join(", ")) : r.falhas + " verificação(ões) não atende(m)") + "</span></div>" +
      '<div class="ml-kpi" data-ml-kpi="peso"><small>Aço dos perfis</small><b>' + fmt(r.peso, 0) + ' kg</b><span class="ml-nota">' + (r.taxa ? fmt(r.taxa, 1) + " kg/m² da área carregada" : "") + "</span></div>" +
      pesoTotalHtml(r) +
      '<div class="ml-kpi"><small>Flambagem global</small><b>' + (isFinite(lmin) ? "λcr " + fmt(lmin, 2) : "—") + '</b><span class="ml-nota">deslocabilidade ' + esc(r.deslocabilidade.classe) + " (Δ2/Δ1 " + fmt(r.deslocabilidade.razao, 2) + ")</span></div>" +
      '<div class="ml-kpi"><small>Modelo</small><b>' + r.modelo.membros.length + ' barras</b><span class="ml-nota">' + r.modelo.modelo.nos.length + " nós · " + r.combinacoes.length + " combinações · " + fmt(r.tempoMs / 1000, 1) + " s</span></div></div>";
    U.probExtra = {};
    h += autoHtml(r);
    if (r.estabilidadeGlobal && !r.estabilidadeGlobal.ok) h += probExtraHtml("estabilidade", { tipo: "estabilidade", titulo: "A estrutura se desloca demais de lado (grande deslocabilidade)", texto: r.estabilidadeGlobal.texto,
      solucoes: [{ id: "engastar-bases", texto: "Engastar as bases dos pilares", muda: "bases engastadas e novo cálculo (\"Desfazer a solução\" volta)" }, { id: "ligacoes-rigidas", texto: "Ligações viga × pilar rígidas", muda: "ligações rígidas e novo cálculo (\"Desfazer a solução\" volta)" }, { id: "contraventar", texto: "Gerar o contraventamento (X nos planos que se movem)", muda: "diagonais novas no modelo (Ctrl+Z desfaz)" }] }, 'data-ml="estabilidade"');
    if (nvs.length) h += PC() ? PC().lista(nvs.map(function (x, k) {
        var vento = /Vento/.test(x.tema), sols = vento ? [{ id: "interna", texto: "A estrutura fica dentro de outra edificação (sem vento)" }, { id: "vento-local", texto: "Informar o local da obra (vento)" }] : [];
        /* 20/11: "Rever o envoltório" só faz sentido no que vem do vento/envoltório; nas LIGAÇÕES da tipologia (e nos outros não
           verificados das peças) o botão era a ação errada — some até o dimensionamento das ligações existir */
        if (vento) sols.push({ id: "rever-envoltorio", texto: "Rever o envoltório (faces e fechamentos)" });
        var p = { tipo: "nao-verificado", titulo: x.tema + " não foi verificado", texto: x.motivo, gravidade: "aviso", solucoes: sols }; U.probExtra["nv" + k] = p; return p;
      }), { pre: "ml", titulo: "Não verificado", gravidade: "aviso", attrs: 'data-ml="nao-verificado"', acoes: BOTAO_SOL, prefixoIndice: "x:nv" })
      : '<div class="ml-prob" data-ml="nao-verificado"><h4>Não verificado</h4>' + nvs.map(function (x) { return "<p><b>" + esc(x.tema) + ":</b> " + esc(x.motivo) + "</p>"; }).join("") + "</div>";
    /* 21/11/2026: LIGAÇÕES DIMENSIONADAS (js/metalligdim.js) — resumo, as 12 mais solicitadas e o botão que leva o nº de parafusos,
       a placa e o chumbador CALCULADOS para o modelo 3D e para a lista de montagem */
    if (r.ligDim && r.ligDim.n && global.MetalLigDim) h += '<div class="ml-card" data-ml="lig-dim"><h4>Ligações dimensionadas (NBR 8800:2008)</h4><p class="ml-nota" style="margin-top:0">' + esc(r.ligDim.resumo) + "</p>" +
      (r.ligDim.pendencias.length ? '<ul class="ml-l">' + r.ligDim.pendencias.map(function (x) { return '<li class="ml-aviso">' + esc(x) + "</li>"; }).join("") + "</ul>" : "") +
      '<button class="ml-bt mini pri" data-ml-acao="ligdim-modelo">Atualizar parafusos, placas e chumbadores no modelo</button> <span class="ml-nota">memória completa de cada ligação: selecione a peça e abra a Ligação inteligente</span>' +
      MetalLigDim.memoriaHtml(r.ligDim, { max: 12 }) + "</div>";
    if (U.ligAuto && U.ligAuto.r === r && global.MetalLigAutoUI) { try { h += MetalLigAutoUI.quadroHtml(U.ligAuto); } catch (eQ) {} }
    var ajC = ajustesCota(); if (ajC.length) h += '<div class="ml-card" data-ml="ajuste-cota" style="border-color:var(--ml-aviso)"><h4>Ajuste de cota das fundações</h4><ul class="ml-l">' + ajC.map(function (x) { return '<li class="ml-aviso">' + esc(x.texto) + "</li>"; }).join("") + '</ul><button class="ml-bt mini pri" data-ml-acao="solucao" data-ml-v="ajustar-topos">Ajustar o topo das fundações (' + ajC.length + ")</button></div>";
    if (r.trocas) h += '<div class="ml-card" data-ml="trocas" style="border-color:var(--ml-aco)"><b>' + r.trocas + " peça(s) com perfil novo</b> (o mais leve que passa): " + esc(Object.keys(r.pecas).filter(function (k) { return r.pecas[k].mudou; }).map(function (k) { var mb = r.membros && r.membros[r.pecas[k].membro]; return r.pecas[k].membro + " " + r.pecas[k].de + " → " + r.pecas[k].para + (mb && isFinite(mb.razao) ? " (razão " + String(Math.round(mb.razao * 100) / 100).replace(".", ",") + ")" : ""); }).slice(0, 40).join("; ")) + (r.aplicado ? ' <span class="ml-chip ok">aplicado no modelo</span>' : ' — <button class="ml-bt mini pri" data-ml-acao="aplicar">Aplicar os perfis no modelo</button>') + "</div>";
    h += '<div class="ml-card"><h4>Barras (estado-limite último e deslocamentos)</h4><table class="ml-t" data-ml="barras"><thead><tr><th>Barra</th><th>Peça</th><th>Perfil</th><th>Razão</th><th></th><th>Governa</th><th>Flecha / desloc.</th></tr></thead><tbody>' +
      r.modelo.membros.map(function (m) {
        var v = r.membros[m.id] || {}, sv = r.servico.filter(function (s) { return s.membro === m.id; }).sort(function (a, b) { return b.razao - a.razao; })[0];
        return '<tr data-ml-membro="' + esc(m.id) + '"><td><b>' + esc(m.id) + "</b></td><td>" + esc(m.nome) + "</td><td>" + esc(m.secao.nome) + '</td><td class="n" style="color:' + cor(v.razao) + '">' + fmt(v.razao, 2) + "</td><td>" + barra(v.razao || 0) + "</td><td>" + esc(v.governante || "—") + (v.sugestao ? '<br><span class="ml-aviso">' + esc(v.sugestao) + "</span>" : "") + "</td><td>" + (sv ? '<span style="color:' + cor(sv.razao) + '">' + fmt(sv.valor * 1000, 1) + " / " + fmt(sv.limite * 1000, 1) + " mm</span>" : "—") + "</td></tr>";
      }).join("") + "</tbody></table></div>";
    var reac = Object.keys(r.reacoes);
    if (reac.length) h += '<div class="ml-card"><h4>Cargas na fundação (envoltória ELU)</h4><table class="ml-t"><thead><tr><th>Apoio</th><th>Pilar</th><th>Tipo</th><th>Fy mín./máx. (kN)</th><th>H máx. (kN)</th><th>M máx. (kN·m)</th></tr></thead><tbody>' + reac.map(function (n) {
      var R = r.reacoes[n], e = R.envELU, H = Math.max(Math.abs(e.Fx[0]), Math.abs(e.Fx[1]), Math.abs(e.Fz[0]), Math.abs(e.Fz[1])), Mm = Math.max(Math.abs(e.Mx[0]), Math.abs(e.Mx[1]), Math.abs(e.Mz[0]), Math.abs(e.Mz[1]));
      return "<tr><td>" + esc(n) + "</td><td>" + esc(R.membro || "") + "</td><td>" + esc(R.tipo || "") + '</td><td class="n">' + fmt(e.Fy[0], 1) + " / " + fmt(e.Fy[1], 1) + '</td><td class="n">' + fmt(H, 1) + '</td><td class="n">' + fmt(Mm, 1) + "</td></tr>";
    }).join("") + "</tbody></table></div>";
    h += '<div class="ml-card"><h4>Decisões do sistema</h4><table class="ml-t"><tbody>' + r.decisoes.map(function (d) { return "<tr><td><b>" + esc(d.tema) + "</b></td><td>" + esc(d.decisao) + '<br><span class="ml-nota">' + esc(d.motivo) + "</span></td></tr>"; }).join("") + "</tbody></table></div>";
    if (r.avisos.length) h += '<div class="ml-card"><h4>Avisos</h4><ul class="ml-l">' + r.avisos.map(function (a) { return '<li class="ml-aviso">' + esc(a) + "</li>"; }).join("") + "</ul></div>";
    h += '<div class="ml-card"><h4>Itens não abrangidos (vão para o memorial)</h4><ul class="ml-l">' + arr(r.naoAbrangidos).map(function (a) { return '<li class="ml-nota">' + esc(a) + "</li>"; }).join("") + "</ul></div>";
    if (r.otimizacao && r.otimizacao.log.length) h += '<details class="ml-card"><summary><b>Otimização</b> — ' + r.otimizacao.iteracoes + " rodadas</summary><ul class=\"ml-l\">" + r.otimizacao.log.map(function (x) { return '<li class="ml-nota">' + esc(x) + "</li>"; }).join("") + "</ul></details>";
    return h;
  }
  function rodapeResultado() {
    var r = U.r, ok = r && r.ok;
    return '<footer class="ml-rod"><span class="ml-msg">' + (ok ? "Memorial, pranchas (DXF/DWG) e vista 3D saem deste resultado." : "Resolva o problema e calcule de novo.") + '</span><button class="ml-bt" data-ml-acao="passo" data-ml-v="1">Dados</button>' +
      (ok ? '<button class="ml-bt" data-ml-acao="ver3d">Ver em 3D</button><button class="ml-bt" data-ml-acao="memorial">Memorial</button><button class="ml-bt" data-ml-acao="memorial-docx">Memorial em Word (.docx)</button>' + (global.MetalNativUI ? '<button class="ml-bt" data-ml-acao="nativ" title="Cada verificação do cálculo, o 3D por aproveitamento e o memorial no padrão NativBIM">Verificações NativBIM</button>' : "") + (PL() ? '<button class="ml-bt" data-ml-acao="pranchas">Pranchas</button>' : "") + '' : "") +
      '<button class="ml-bt pri" data-ml-acao="calcular">Calcular de novo</button></footer>';
  }

  /* ============================================================ AÇÕES */
  /* a janela única NATIV (js/metalnativui.js) */
  function abrirNativ() {
    if (!global.MetalNativUI || !U.r) return null;
    var r = U.r;
    return global.MetalNativUI.abrir("livre", { resultado: function () { return r; }, velho: function () { return U.r !== r || velho(); },
      podeMemorial: function () { return lic("gerar o memorial"); }, completo: function () { memorial(); } });
  }
  function campo(el) {
    var e = estado(), c = el.getAttribute("data-ml-campo"), k = +el.getAttribute("data-ml-k"), v = el.type === "checkbox" ? el.checked : (global.UnidadesUI ? UnidadesUI.texto(el) : el.value), rer = false;
    if (c === "soSelecao") { e.soSelecao = v; rer = true; }
    else if (c === "fckFundacao") { e.apoios.fckFundacao = String(v == null ? "" : v).trim(); rer = true; }
    else if (c === "base") { var p = el.getAttribute("data-ml-peca"); if (v) e.apoios.bases[p] = v; else delete e.apoios.bases[p]; }
    else if (c === "ponta") { var chv = el.getAttribute("data-ml-chave"); e.ligacoes.pontas = e.ligacoes.pontas || {}; if (v) e.ligacoes.pontas[chv] = v; else delete e.ligacoes.pontas[chv]; rer = true; }
    else if (/^area\./.test(c)) { var a = e.areas[k]; if (!a) return; var f = c.slice(5); a[f] = v; if (f === "uso" || f === "cobertura") rer = true; if (f === "qInformado" || f === "alturaEstoque" || f === "inclinacaoPct") rer = true; }
    else if (c === "pt.s") U.ptS = num(v, null);
    else if (/^pt\.f[xyz]$/.test(c)) { U.ptF = U.ptF || [0, 0, 0]; U.ptF["xyz".indexOf(c.slice(4))] = num(v, 0); }
    else if (c === "pt.caso") U.ptCaso = v;
    else if (c === "vento.ativo") { e.vento.ativo = v; rer = true; }
    else if (c === "face.tipo" && !v) { return; }
    else if (c === "face.tipo" || c === "face.h") { var chF = el.getAttribute("data-ml-chave"), env0 = e.envoltorio = e.envoltorio || copia(PADRAO.envoltorio); env0.porChave = env0.porChave || {}; var d0 = env0.porChave[chF] || { tipo: "aberta" }; if (c === "face.tipo") d0.tipo = v; else d0.h = num(v, null); env0.porChave[chF] = d0; rer = true; }
    else if (c === "cob.tipo" || c === "cob.incl") { var env1 = e.envoltorio = e.envoltorio || copia(PADRAO.envoltorio); env1.cobertura = env1.cobertura || { tipo: "sem" }; if (c === "cob.tipo") env1.cobertura.tipo = v; else env1.cobertura.inclinacaoPct = num(v, null); rer = true; }
    else if (c === "vento.face") e.vento.faces[el.getAttribute("data-ml-f")] = v;
    else if (c === "vento.local") e.vento.local = v;
    else if (/^esc\./.test(c)) { var es0 = e.escadas[k]; if (es0) es0[c.slice(4)] = v; }
    else if (/^vento\./.test(c)) e.vento[c.slice(6)] = v;
    else if (c === "otimizar") e.otimizar = v;
    else if (c === "ligAutoModo") { if (global.MetalLigAutoUI) MetalLigAutoUI.definir("aposCalculo", v === "sugerir" ? "sugerir" : "ajustar"); return; }
    salvar();
    /* o fechamento escolhido vira peça no modelo (VEDAÇÃO, js/acovedacao.js) */
    if (c === "face.tipo" || c === "face.h" || c === "cob.tipo") { try { vedacaoNoModelo(); } catch (eV) { toast("Fechamento no modelo: " + (eV && eV.message ? eV.message : eV), "erro", 8000); } }
    if (rer) render(); else atualizarResumos();
  }
  function atualizarResumos() { PASSOS.forEach(function (p) { var el = doc.querySelector('[data-ml-resumo="' + p.n + '"]'); if (el) el.textContent = resumoPasso(p.n); }); }
  function acao(a, v, el) {
    var e = estado();
    if (a === "fechar") return fechar();
    if (a === "janela-destacar") return destacarJanela();
    if (a === "janela-voltar") return voltarJanela();
    if (a === "galpao") { fechar(); if (global.MetalCalcUI) MetalCalcUI.abrir(); return; }
    if (a === "passo") { U.modo = "passos"; U.passo = Math.max(1, Math.min(3, +v)); render(); return; }
    if (a === "resultado") { U.modo = U.r ? "resultado" : "passos"; render(); return; }
    if (a === "basePadrao") { e.apoios.basePadrao = v; delete e.apoios.padraoNovo; salvar(); render(); return; }
    if (a === "vigaPilarX" || a === "vigaPilarY" || a === "vigaViga") { e.ligacoes[a] = v; if (a !== "vigaViga") delete e.ligacoes.padraoNovo; salvar(); render(); return; }
    if (a === "rigidezLig") { e.ligacoes.rigidez = v === "sim" ? "sim" : "nao"; salvar(); render(); return; }
    if (a === "selecionar") { selecionarNoModelo(String(v || "").split(",").filter(Boolean)); return; }
    if (a === "area-niveis") {
      if (!U.G) lerModelo(); if (!U.G) { toast("Nenhuma estrutura lida para achar os níveis.", "aviso"); return; }
      var ns = ML().areasPorNivel(U.G); if (!ns.length) { toast("Nenhuma viga horizontal para formar um piso.", "aviso"); return; }
      ns.forEach(function (n) { if (!e.areas.some(function (x) { return x.id === n.id; })) e.areas.push({ id: n.id, nome: n.nome, cota: n.cota, poligono: n.poligono, vigas: n.vigas, g: "", gCategoria: "G-geral", uso: "", direcao: "auto" }); });
      salvar(); render(); toast(ns.length + " piso(s) — escolha o revestimento e o uso de cada um.", "ok", 4000); return;
    }
    if (a === "area-sel") {
      if (!U.G) lerModelo(); var sel = selecao(); var ar = U.G ? ML().areaDasVigas(U.G, sel, "Área " + (e.areas.length + 1)) : null;
      if (!ar) { toast("Selecione no modelo as vigas (horizontais) da área.", "aviso", 5000); return; }
      ar.g = ""; ar.gCategoria = "G-geral"; ar.uso = ""; ar.direcao = "auto"; e.areas.push(ar); salvar(); render(); return;
    }
    if (a === "area-tirar") { e.areas.splice(+v, 1); salvar(); render(); return; }
    if (a === "pt-add") {
      var s0 = selecao(); if (s0.length !== 1) { toast("Selecione UMA peça no modelo para receber a carga.", "aviso", 5000); return; }
      var F = (U.ptF || [0, 0, 0]).slice(); if (!F.some(function (x) { return x; })) { toast("Informe a força (Fy negativa = para baixo).", "aviso"); return; }
      /* SIMULAÇÃO S1 (14/10/2026): guarda também o PONTO no espaço — a ligação que encurta a peça não leva a carga junto */
      var Pt = null; try { var cP = caixas().filter(function (c) { return String(c.id) === String(s0[0]); })[0], li = cP && global.MetalCriar ? MetalCriar.linhaAtual(cP) : null;
        if (li) { var dv = [li.b[0] - li.a[0], li.b[1] - li.a[1], li.b[2] - li.a[2]], Lp = Math.sqrt(dv[0] * dv[0] + dv[1] * dv[1] + dv[2] * dv[2]), sx = U.ptS == null ? Lp / 2 : Math.max(0, Math.min(Lp, U.ptS)); if (Lp > 0) Pt = [0, 1, 2].map(function (k) { return Math.round((li.a[k] + dv[k] * sx / Lp) * 1e6) / 1e6; }); } } catch (eP) { Pt = null; }
      /* REVISÃO C4: guarda também a linha da peça no lançamento (ref) — se a peça for movida, a carga a acompanha */
      var Ref = null; try { var cR = caixas().filter(function (c) { return String(c.id) === String(s0[0]); })[0], lR = cR && global.MetalCriar ? MetalCriar.linhaAtual(cR) : null; if (lR) Ref = { a: lR.a.map(function (v) { return Math.round(v * 1e6) / 1e6; }), b: lR.b.map(function (v) { return Math.round(v * 1e6) / 1e6; }) }; } catch (eR) { Ref = null; }
      e.pontuais.push({ nome: "Carga " + (e.pontuais.length + 1), peca: s0[0], s: U.ptS, P: Pt, ref: Ref, F: F, caso: U.ptCaso === "Q" ? "Q" : "G" }); salvar(); render(); return;
    }
    if (a === "pt-tirar") { e.pontuais.splice(+v, 1); salvar(); render(); return; }
    if (a === "vento-localizar") return localizarVento();
    if (a === "esc-achar") {
      if (!U.G) lerModelo(); var L2 = U.G && ML().escadas ? ML().escadas(caixas(), U.G) : [];
      if (!L2.length) { toast("Nenhuma escada no modelo (longarinas aos pares, paralelas).", "aviso", 5000); return; }
      e.escadas = L2.map(function (x) { var velho = arr(e.escadas).filter(function (y) { return y.pecas && y.pecas.join() === x.pecas.join(); })[0]; return { id: x.id, nome: x.nome, pecas: x.pecas, largura: x.largura, g: velho ? velho.g : x.g, gCategoria: "G-industrializado", uso: velho ? velho.uso : "passarela-sem-publico", kgDegraus: x.kgDegraus, nDegraus: x.nDegraus }; });
      salvar(); render(); toast(L2.length + " escada(s): degraus pelo peso das chapas do modelo; confira o uso.", "ok", 5000); return;
    }
    if (a === "esc-tirar") { e.escadas.splice(+v, 1); salvar(); render(); return; }
    if (a === "calcular") return calcular();
    if (a === "apoio-tirar") { var ex0 = e.apoios.extras || {}; U.pilhaApoios = U.pilhaApoios || []; U.pilhaApoios.push(copia(ex0)); if (v === "*") e.apoios.extras = {}; else delete ex0[v]; salvar(); lerModelo(); render(); return; }
    if (a === "apoio-desfazer") { desfazerApoios(); return; }
    if (a === "faces-abertas") { marcarFacesAbertas(); return; }
    if (a === "faces-escolher") { if (e.envoltorio) delete e.envoltorio.todasAbertas; salvar(); lerModelo(); render(); return; }
    if (a === "todas-pecas") { e.portico = null; salvar(); lerModelo(); render(); return; }   /* PÓRTICOS M4 */
    if (a === "situacao") { e.envoltorio = e.envoltorio || copia(PADRAO.envoltorio); e.envoltorio.situacao = v === "interna" ? "interna" : "livre"; salvar(); render(); return; }
    if (a === "solucao") return solucao(v, el);
    if (a === "mostrar3d") return mostrar3d(el);
    if (a === "resolver") return resolverIniciar(el);
    if (a === "resolver-cancelar") { if (U.resolver) U.resolver.cancelado = true; U.resolver = null; render(); return; }
    if (a === "resolver-aplicar") { var RZ = U.resolver, sA = RZ && arr(RZ.solucoes).filter(function (s) { return s.id === v; })[0]; if (!sA) return; U.resolver = null; return aplicarSolucao(sA); }
    if (a === "sol-desfazer") return desfazerSolucao();
    if (a === "pranchas") return pranchas();
    if (a === "pranchas-voltar") { U.modo = "pranchas"; render(); return; }
    if (a === "prancha-ver") { U.folha = +v || 0; U.modo = "folha"; render(); return; }
    if (a === "folha-nav") { var nf = U.pranchas ? U.pranchas.folhas.length : 1; U.folha = ((U.folha || 0) + (+v || 0) + nf) % nf; render(); return; }
    if (a === "pranchas-imprimir") return imprimirPranchas();
    if (a === "pranchas-svg") return baixarSvgs();
    if (a === "pranchas-dxf") return baixarDxf();
    if (a === "pranchas-dwg") return explicarDwg();
    if (a === "aplicar") return aplicar();
    if (a === "ligdim-modelo") { if (barrarVelho()) return; var PU0 = global.MetalPorticosUI; if (PU0 && PU0.atualizarLigacoes) { PU0.atualizarLigacoes(U.r); U.convergirLig = 3; } else toast("A biblioteca de pórticos não carregou.", "aviso"); return; }
    if (a === "corrigir") return calcularCorrigir();
    if (a === "ver3d") return verEm3D();
    if (a === "memorial") return memorial();
    if (a === "memorial-docx") return memorialDocx();
    if (a === "nativ") return abrirNativ();
    if (a === "cype") return cype();
  }
  /* ============================================================ FRENTE S5: as SOLUÇÕES com botão (nada de botão que não faz nada) */
  /* REVISÃO S5 A4: as faces sem fechamento escolhido (novas ou de um modelo que mudou) viram "aberta" só por este botão */
  function marcarFacesAbertas() {
    var e = estado(), E = EV(); lerModelo(); if (!E || !U.env) return;
    var env0 = e.envoltorio = e.envoltorio || copia(PADRAO.envoltorio); env0.porChave = env0.porChave || {};
    var f = E.casarFechamentos(U.env, env0), n = 0;
    U.env.faces.forEach(function (fc) { if (f.semEscolha.indexOf(fc.id) >= 0) { env0.porChave[E.chaveFace(fc)] = { tipo: "aberta" }; n++; } });
    salvar(); try { vedacaoNoModelo(); } catch (eV) {} render(); toast(n ? n + " face(s) sem escolha marcada(s) como ABERTAS." : "Todas as faces já têm fechamento.", "ok", 5000);
  }
  var BOTAO_SOL = { "engastar-bases": true, "ligacoes-rigidas": true, "completar-x": "Completar o X (diagonal do outro sentido)", "completar-x-todos": "Completar o X em todos os planos", "trocar-diagonais": "Trocar a barra redonda por cantoneira/tubo", contraventar: "Gerar o contraventamento (X nos planos que se movem)", "contraventar-plano": "Gerar o X no plano do piso",
                    ligar: "Ligar as peças soltas (a ponta vai à peça mais perto)", base: "Apoiar os cantos numa parede/estrutura existente", "aco-estrutura": true, "vento-local": true, interna: true, "faces-abertas": true, "rever-envoltorio": true, "informar-fck": true };
  /* BACKLOG #53: o problema do botão — índice do "O cálculo não seguiu" ou "x:<nome>" (estabilidade, não verificado, fck) */
  function probDoBotao(el) {
    var a = el && el.getAttribute ? String(el.getAttribute("data-ml-p") == null ? "" : el.getAttribute("data-ml-p")) : "";
    if (/^x:/.test(a)) return (U.probExtra || {})[a.slice(2)] || null;
    return a !== "" && U.r ? arr(U.r.problemas)[+a] || null : null;
  }
  function probExtraHtml(nome, p, attrs) {
    U.probExtra = U.probExtra || {}; U.probExtra[nome] = p;
    if (!PC()) return '<div class="ml-prob" ' + (attrs || "") + "><p><b>" + esc(p.texto || p.titulo) + "</b></p></div>";
    return PC().html(p, { pre: "ml", indice: "x:" + nome, acoes: BOTAO_SOL, attrs: attrs || "" });
  }
  function probSemFck(pil) {
    var ids = arr(pil).filter(function (b) { return b.tipo === "engastada"; }).map(function (b) { return b.peca; });
    return probExtraHtml("sem-fck", { tipo: "sem-fck", gravidade: "aviso", titulo: "Falta o fck da fundação", texto: "Com a base engastada, os chumbadores da placa ancoram no concreto da fundação. Sem o fck do concreto a ancoragem não é verificada e as placas de base ficam A CONFIRMAR.",
      pecas: ids, solucoes: [{ id: "informar-fck", texto: "Informar o fck da fundação" }] }, 'data-ml="sem-fck"');
  }
  function solucao(v, el) {
    var e = estado(), prob = probDoBotao(el);
    /* 15/10/2026: as soluções do mecanismo com dados (peças a criar/trocar, o que muda) vão pelo aplicador único — o mesmo do
       "Resolver": peças por um lote do editor (Ctrl+Z), apoios/ligações com "Desfazer a solução" */
    var sD = prob && arr(prob.solucoes).filter(function (s) { return s.id === v; })[0];
    /* REVISÃO (15/10/2026): engastar/rígidas da ESTABILIDADE (sem dados) também pelo aplicador único — com "Desfazer a solução" */
    if (sD && (sD.novas || sD.trocas || (RS() && RS().estadoDe(sD)))) return aplicarSolucao(sD);
    if (v === "engastar-bases") { e.apoios.basePadrao = "engastada"; delete e.apoios.padraoNovo; salvar(); return calcular(); }
    if (v === "ligacoes-rigidas") { e.ligacoes.vigaPilarX = "rigida"; e.ligacoes.vigaPilarY = "rigida"; delete e.ligacoes.padraoNovo; salvar(); return calcular(); }
    if (v === "aco-estrutura") { e.acoEstrutura = "ASTM A572 Gr.50"; salvar(); toast("Peças de aço da aba Estrutura: ASTM A572 Gr.50 (fy 345 MPa) — o padrão de pilar e viga da Metálica. Vai para as decisões do memorial.", "ok", 6000); if (U.modo === "passos") { lerModelo(); render(); return; } return calcular(); }
    if (v === "interna") { e.envoltorio = e.envoltorio || copia(PADRAO.envoltorio); e.envoltorio.situacao = "interna"; salvar(); return calcular(); }
    if (v === "vento-local") { U.modo = "passos"; U.passo = 1; render(); setTimeout(function () { var i = doc.querySelector('#ml-veu [data-ml-campo="vento.local"]'); if (i) { i.scrollIntoView({ block: "center" }); i.focus(); } }, 60); return; }
    if (v === "ajustar-topos") { var L0 = global.MetalLigSugUI && MetalLigSugUI.ajustarTopos ? MetalLigSugUI.ajustarTopos(ajustesCota()) : false; if (L0) { U.ajustesFeitos = true; render(); } return; }
    if (v === "contraventar" || v === "contraventar-plano") return gerarContraventamento(v === "contraventar-plano");
    if (v === "ligar") return ligarSoltas(prob ? arr(prob.pecas) : []);
    if (v === "base") return apoiarCantos(prob ? arr(prob.pecas) : []);
    if (v === "faces-abertas") { marcarFacesAbertas(); return calcular(); }
    if (v === "informar-fck") { U.modo = "passos"; U.passo = 1; render(); if (PC()) PC().irPara('[data-ml-campo="fckFundacao"]', raiz()); return; }
    if (v === "lig-todos") { if (global.MetalLigSugUI && MetalLigSugUI.lote) MetalLigSugUI.lote(); return; }
    if (v === "lig-tipos") { if (global.MetalLigSugUI && MetalLigSugUI.tipos) MetalLigSugUI.tipos(); return; }
    if (v === "recalcular") { U.modo = "passos"; U.passo = 3; render(); return; }
    if (v === "rever-envoltorio") { U.modo = "passos"; U.passo = 1; render(); setTimeout(function () { var c = doc.querySelector('#ml-veu [data-ml="faces"]'); if (c) c.scrollIntoView({ block: "start" }); }, 60); return; }
  }
  /* ============================================================ 15/10/2026: RESOLVER O MECANISMO (js/acoresolverlivre.js)
     Pedido do Rogério: "fala o problema e coloca o botão de corrigir o problema, mostrar no 3D". O Resolver refaz o cálculo
     INTEIRO numa cópia para cada solução (uma por vez, a tela atualiza entre elas — o cálculo não roda em Worker), descarta
     as que não fecham e PROPÕE a de menor acréscimo de aço (empate → menos mudança). Nada é aplicado sem o clique em
     "Aplicar"; peças vão num lote do editor (Ctrl+Z) e apoios/ligações têm "Desfazer a solução". */
  var LIM_RESOLVER = 45000;
  /* ⚠ o Resolver refaz o cálculo INTEIRO para cada solução: é cálculo, não consulta (revisão adversarial 21/10/2026 — sem esta
     trava, com o teste vencido, a proposta de solução saía de cálculos novos sem licença) */
  function resolverIniciar(el) {
    if (!lic("resolver o problema")) return;
    var R0 = RS(), D = DL(), r = U.r, kP = el ? +el.getAttribute("data-ml-p") : 0, prob = r && arr(r.problemas)[kP];
    if (!R0 || !D || !prob) { toast("O Resolver não carregou (js/acoresolverlivre.js).", "erro"); return; }
    if (barrarVelho()) return;
    var sols = arr(prob.solucoes).filter(function (s) { return R0.TESTAVEIS[s.id]; });
    if (!sols.length) { toast("Nenhuma solução deste problema tem teste automático.", "aviso"); return; }
    var Z = U.resolver = { r: r, kP: kP, solucoes: sols, ent: entrada(), testes: [], i: 0, t0: Date.now(), rodando: true, cancelado: false };
    render();
    function passo() {
      if (U.resolver !== Z || Z.cancelado) return;
      if (Z.i >= sols.length) { var esc0 = R0.escolher(Z.testes); Z.proposta = esc0.proposta; Z.porque = esc0.porque; Z.rodando = false; render(); status(Z.proposta ? "Resolver: proposta pronta — confira e aplique (nada foi mudado)." : "Resolver: nenhuma solução fecha a análise."); return; }
      var s = sols[Z.i];
      if (Date.now() - Z.t0 > LIM_RESOLVER) Z.testes.push({ id: s.id, texto: s.texto, muda: s.muda, massa: s.massa, fecha: false, naoTestada: true, motivo: "não testada: passou do limite de " + Math.round(LIM_RESOLVER / 1000) + " s" });
      else { try { Z.testes.push(R0.testar(Z.ent, s)); } catch (e) { Z.testes.push({ id: s.id, texto: s.texto, fecha: false, motivo: "erro: " + (e && e.message) }); } }
      Z.i++; render(); setTimeout(passo, 30);
    }
    setTimeout(passo, 40);
  }
  function resolverHtml(Z) {
    var h = '<div class="ml-card" data-ml="resolver" style="margin-top:10px;border-color:var(--ml-aco)"><h4 style="margin:0 0 6px">Resolver o problema</h4>';
    if (Z.rodando) {
      var s = Z.solucoes[Z.i];
      h += '<p class="ml-nota" data-ml="resolver-progresso">Testando ' + Math.min(Z.i + 1, Z.solucoes.length) + " de " + Z.solucoes.length + (s ? ": " + esc(s.texto.split(":")[0]) : "") + "… (o cálculo inteiro numa cópia do modelo; nada é gravado)</p>" +
        '<button class="ml-bt mini" data-ml-acao="resolver-cancelar">Cancelar</button></div>';
      return h;
    }
    var P = Z.proposta ? arr(Z.solucoes).filter(function (x) { return x.id === Z.proposta; })[0] : null, tP = P ? Z.testes.filter(function (t) { return t.id === P.id; })[0] : null;
    if (P) {
      h += '<p data-ml="resolver-proposta"><b>Proposta: ' + esc(P.texto) + '</b></p><ul class="ml-l"><li>O que muda: ' + esc(P.muda || "") + "</li>" +
        (arr(P.novas).length ? "<li>Peças criadas: " + P.novas.length + " (" + esc(P.novas[0].cat || "") + ")</li>" : "") +
        (arr(P.trocas).length ? "<li>Peças trocadas: " + esc(P.trocas.map(function (t) { return t.membro + " " + t.de + " → " + t.para; }).join("; ")) + "</li>" : "") +
        "<li>Aço a mais: " + fmt(tP ? tP.massa : P.massa, 1) + " kg (perfis)</li>" + (tP && tP.efeito ? '<li class="ml-aviso" data-ml="resolver-efeito">Efeito: ' + esc(tP.efeito) + "</li>" : "") +
        (tP ? "<li>Recalculada: a análise fecha — " + (tP.aprovado ? "barras aprovadas" : (tP.falhas || 0) + " verificação(ões) ainda não atende(m) (ajuste os perfis depois)") + "</li>" : "") + "</ul>" +
        '<p class="ml-nota">' + esc(Z.porque || "") + "</p>" +
        '<div class="ml-lin"><button class="ml-bt pri" data-ml-acao="resolver-aplicar" data-ml-v="' + esc(P.id) + '">Aplicar</button> <button class="ml-bt" data-ml-acao="resolver-cancelar">Cancelar</button></div>';
    } else h += '<p class="ml-aviso" data-ml="resolver-nenhuma"><b>Nenhuma solução automática fecha a análise.</b> ' + esc(Z.porque || "") + "</p>" + '<button class="ml-bt mini" data-ml-acao="resolver-cancelar">Fechar</button>';
    h += '<table class="ml-t" data-ml="resolver-testes" style="margin-top:8px"><thead><tr><th>Solução testada</th><th>Análise</th><th>Aço a mais</th><th></th></tr></thead><tbody>' + Z.testes.map(function (t) {
      return "<tr><td>" + esc(String(t.texto || t.id).split(" — ")[0].split(":")[0]) + (t.efeito ? '<br><span class="ml-nota">global — ' + esc(t.efeito) + "</span>" : "") + "</td><td>" + (t.fecha ? '<span style="color:var(--ml-ok)">fecha' + (t.aprovado ? ", aprovada" : ", " + (t.falhas || 0) + " falha(s)") + "</span>" : '<span class="ml-aviso">' + esc(t.naoTestada || t.inconsistente ? t.motivo : "não fecha") + "</span>") + '</td><td class="n">' + (t.fecha ? fmt(t.massa, 1) + " kg" : "—") + "</td><td>" +
        (t.fecha && t.id !== Z.proposta ? '<button class="ml-bt mini" data-ml-acao="resolver-aplicar" data-ml-v="' + esc(t.id) + '">Aplicar esta</button>' : "") + "</td></tr>";
    }).join("") + "</tbody></table></div>";
    return h;
  }
  /* o aplicador ÚNICO das soluções com dados (o botão da solução e o "Aplicar" do Resolver) */
  function aplicarSolucao(sol) {
    var R0 = RS(), M = MU(), e = estado(); if (!R0 || !sol) return;
    if (barrarVelho()) return;
    var est = R0.estadoDe(sol);
    if (est) {
      /* #57 (1) (16/10/2026): o "Desfazer a solução" volta SÓ os campos que a solução mudou (antes: a foto INTEIRA de apoios e
         ligações — perdia o que o engenheiro mudou no meio, ex.: a base de um pilar escolhida depois) */
      var campos = [];
      function muda(obj, k, novo, apagar) {
        var tinha = Object.prototype.hasOwnProperty.call(e[obj], k);
        campos.push({ o: obj, k: k, tinha: tinha, antes: tinha ? copiaV(e[obj][k]) : undefined, pos: apagar ? undefined : copiaV(novo), apagou: !!apagar });
        if (apagar) delete e[obj][k]; else e[obj][k] = novo;
      }
      if (est.basePadrao) { muda("apoios", "basePadrao", est.basePadrao); muda("apoios", "padraoNovo", null, true); }
      if (est.vigaPilar) { muda("ligacoes", "padraoNovo", null, true); muda("ligacoes", "vigaPilar", est.vigaPilar); muda("ligacoes", "vigaPilarX", est.vigaPilar); muda("ligacoes", "vigaPilarY", est.vigaPilar); }   /* 1.2.149: X/Y mandam sobre o vigaPilar antigo (#51) */
      U.pilhaSol = U.pilhaSol || []; U.pilhaSol.push({ campos: campos, texto: sol.texto });
      salvar(); toast("Aplicado: " + (sol.muda || sol.texto) + " — \"Desfazer a solução\" no resultado volta como estava. Calculando…", "ok", 8000);
      return calcular();
    }
    if (!M || !M.enviar) { toast("O editor do modelo não está aberto.", "erro"); return; }
    var lt = R0.opsModelo(sol, caixas(), function () { return M.novoId(); });
    if (!lt.lote) { toast("Nada a aplicar" + (lt.erros.length ? ": " + lt.erros.join("; ") : "."), "aviso", 8000); return; }
    if (!M.enviar(lt.lote)) { toast("O editor recusou a solução.", "erro"); return; }
    toast("Aplicado: " + (sol.muda || sol.texto) + (lt.erros.length ? " (não feito: " + lt.erros.join("; ") + ")" : "") + " — Ctrl+Z desfaz. Calculando…", "ok", 9000);
    setTimeout(calcular, 300);
  }
  function copiaV(v) { return v === undefined ? undefined : JSON.parse(JSON.stringify(v)); }
  /* volta campo a campo, do último ao primeiro; o campo que o engenheiro mexeu DEPOIS da solução (o valor de agora não é o
     que a solução pôs) fica como ele deixou — e o aviso diz qual */
  function desfazerCampos(e, campos) {
    var mantidos = [];
    campos.slice().reverse().forEach(function (c) {
      var alvo = e[c.o] = e[c.o] || {}, tem = Object.prototype.hasOwnProperty.call(alvo, c.k);
      var igual = c.apagou ? !tem : (tem && JSON.stringify(alvo[c.k]) === JSON.stringify(c.pos));
      if (!igual) { if (mantidos.indexOf(c.k) < 0) mantidos.push(c.k); return; }
      if (c.tinha) alvo[c.k] = copiaV(c.antes); else delete alvo[c.k];
    });
    return mantidos;
  }
  function desfazerSolucao() {
    var e = estado(), p = U.pilhaSol || []; if (!p.length) return false;
    var q = p.pop(), mant = [];
    if (q.campos) mant = desfazerCampos(e, q.campos);
    else { e.apoios = q.apoios; e.ligacoes = q.ligacoes; }   /* entrada antiga da pilha (foto inteira) */
    salvar(); toast("Desfeito: " + q.texto.split(" (")[0] + "." + (mant.length ? " Mantido o que você mudou depois: " + mant.join(", ") + "." : ""), "ok", 6000); calcular(); return true;
  }
  /* "Mostrar no 3D": seleciona as peças do problema (as do nó e as diagonais do plano) e enquadra; a janela do cálculo
     fecha para o 3D aparecer — o resultado fica guardado (reabrir o cálculo volta a ele) */
  function mostrar3d(el) {
    var prob = probDoBotao(el); if (!prob) return;
    var ids = PC() ? PC().pecasDe(prob) : arr(prob.pecas).map(String);
    if (!ids.length) { toast("Este problema não aponta peças no modelo.", "aviso"); return; }
    var uids = ids.map(function (id) { return "edit:" + id; }), feito = false;
    try { if (global.BIM && BIM.selecionar) { BIM.selecionar(uids, "trocar"); feito = true; } } catch (e1) {}
    var enq = false; try { if (global.BIM && BIM.enquadrarUids) enq = !!BIM.enquadrarUids(uids); } catch (e2) {}
    U.ultimoMostrar = { ids: ids, no: prob.no || null, selecionou: feito, enquadrou: enq };
    if (!feito && !enq) { toast("O 3D não está disponível aqui.", "aviso"); return; }
    fechar();
    toast(ids.length + " peça(s) do problema selecionada(s)" + (prob.no ? " (nó " + prob.no + ")" : "") + (enq ? " e enquadrada(s)" : "") + ". Reabra \"Calcular a estrutura desenhada\" para voltar ao resultado.", "ok", 8000);
  }
  function ajustesCota() {
    if (U.ajustesFeitos) return [];
    var o = [], vistos = {};
    var fu = {}; fundacoesModelo().forEach(function (f) { if (f && f.id != null) fu[String(f.id)] = f; });
    arr(U.ultimasLigacoes).concat(global.MetalLigSugUI && MetalLigSugUI.ajustesCota ? MetalLigSugUI.ajustesCota() : []).forEach(function (x) {
      var a = x && (x.ajusteCota || (x.fundacao != null && x.deslocTopoNovo != null ? x : null)); if (!a || vistos[a.fundacao]) return;
      var f = fu[String(a.fundacao)]; if (f && Math.abs(num(f.deslocTopo, 0) - num(a.deslocTopoNovo, 0)) < 1e-4) return;   /* já ajustada */
      vistos[a.fundacao] = true; o.push(a);
    });
    return o;
  }
  /* VEDAÇÃO DA ESTRUTURA DESENHADA (14/10/2026, js/acovedacao.js): o fechamento escolhido em cada face e a cobertura viram
     as MESMAS peças do galpão (telha, alvenaria, painel; tipo "vedacao") — refeitas a cada escolha, num lote só (Ctrl+Z
     desfaz) e só as desta tela (marca c.vedacaoDe = "livre"; as do galpão do assistente têm a marca do galpão). A face fica
     por fora dos pilares dela (meia largura do pilar na normal) e a telha da cobertura sobre as vigas do topo (meia altura
     da viga). O peso NÃO vai para o cálculo pelas peças: a cobertura entra pela área automática do envoltório, como antes. */
  function vedacaoNoModelo() {
    var M = MU(), E = EV(), VD = global.AcoVedacao; if (!M || !E || !VD || !M.enviar) return null;
    lerModelo(); if (!U.G || !U.env) return null;
    var e = estado(), fech = E.casarFechamentos(U.env, e.envoltorio || PADRAO.envoltorio), por = {}, alt = {};
    caixas().forEach(function (c) { if (c && c.id != null) por[String(c.id)] = c; });
    arr(U.lido && U.lido.pecas).forEach(function (p) { alt[String(p.id)] = num(p.alt, 0); });
    var af = {};
    U.env.faces.forEach(function (f) {
      var mx = 0, nx = Math.abs(num(f.normal[0], 0)), nz = Math.abs(num(f.normal[1], 0));
      arr(f.pilares).forEach(function (pid) { var c = por[String(pid)]; if (c) mx = Math.max(mx, (nx * num(c.comprimento, 0) + nz * num(c.espessura, 0)) / 2); });
      af[f.id] = mx > 0 ? mx : 0.10;
    });
    var ap = 0; arr(U.env.cobertura && U.env.cobertura.vigas).forEach(function (pid) { ap = Math.max(ap, num(alt[String(pid)], 0) / 2); });
    var r = VD.estrutura(U.env, fech, { membros: U.G.membros, afastamento: af, apoio: ap || 0.10 });
    var velhas = caixas().filter(function (c) { return c && c.tipo === "vedacao" && c.vedacaoDe === "livre"; });
    var ops = velhas.map(function (c) { return { op: "apagar", id: c.id }; }), erros = [];
    arr(r.pecas).forEach(function (p) { var c = VD.caixa(p); if (c.erro) { erros.push(p.nome + ": " + c.erro); return; } c.vedacaoDe = "livre"; ops.push({ op: "criar", id: String(M.novoId()), caixa: c }); });
    U.vedacao = { pecas: r.pecas.length - erros.length, quantidades: r.quantidades, avisos: arr(r.avisos).concat(erros) };
    if (!ops.length) return U.vedacao;
    if (!M.enviar({ op: "lote", id: String(M.novoId()), origem: "metal-calc-livre-vedacao", pedido: "Fechamento da estrutura desenhada (" + U.vedacao.pecas + " peças)", ops: ops })) { toast("O editor recusou as peças do fechamento.", "erro"); return U.vedacao; }
    var Q = r.quantidades, tx = [];
    if (Q.cobertura.area > 0) tx.push("cobertura " + fmt(Q.cobertura.area, 1) + " m²");
    if (Q.fechamento.area > 0) tx.push("fechamento " + fmt(Q.fechamento.area, 1) + " m²");
    if (Q.paredes.area > 0) tx.push("alvenaria " + fmt(Q.paredes.area, 1) + " m²");
    status(U.vedacao.pecas ? "Fechamento no modelo: " + U.vedacao.pecas + " peça(s) — " + tx.join(", ") + ". Ctrl+Z desfaz." : "Fechamento no modelo: nenhuma face fechada nem cobertura — as peças anteriores saíram. Ctrl+Z desfaz.");
    return U.vedacao;
  }
  function gerarContraventamento(soPlano) {
    var M = MU(), E = EV(), MC = global.MetalCriar; if (!M || !E || !MC) return;
    lerModelo(); if (!U.G || !U.env) { toast("Não deu para ler a estrutura para gerar o contraventamento.", "aviso"); return; }
    var L0 = E.contraventar(U.G, U.env); if (soPlano) L0 = L0.filter(function (q) { return Math.abs(q.a[1] - q.b[1]) < 1e-6; });
    /* barra redonda 5/8" em X (só tração — a do outro sentido trabalha), a mesma do cenário 2 das simulações; sem ela no
       catálogo, a cantoneira de partida da ferramenta Diagonal */
    var ops = [], erros = [], BR = 'BR 5/8" (D 15,88 mm) Gerdau', perfil = MC.perfilCat && MC.perfilCat(BR) ? BR : ((MC.FERRAMENTAS && MC.FERRAMENTAS.diagonal && MC.FERRAMENTAS.diagonal.perfil) || "L51X51X4.8");
    L0.forEach(function (q) { var c = MC.barra(q.a, q.b, { ferr: "diagonal", cat: perfil }); if (c && !c.erro) ops.push({ op: "criar", id: String(M.novoId()), caixa: c }); else erros.push(c && c.erro); });
    if (!ops.length) { toast("Nenhum plano para contraventar automaticamente" + (U.env.tipo === "plano" ? ": o pórtico é plano — fora do plano dele só engastando as bases" : "") + ".", "aviso", 8000); return; }
    if (!M.enviar({ op: "lote", id: String(M.novoId()), origem: "metal-calc-livre-contravento", ops: ops })) { toast("O editor recusou o contraventamento.", "erro"); return; }
    var planos = []; L0.forEach(function (q) { if (planos.indexOf(q.plano) < 0) planos.push(q.plano); });
    toast(ops.length + " diagonais " + (perfil === BR ? "de barra redonda 5/8\" em X (só tração)" : perfil.replace(/X/g, " × ")) + " em " + planos.join("; ") + " — Ctrl+Z desfaz; o cálculo confere (e o perfil mais leve acha outra se precisar). Calculando…", "ok", 8000);
    setTimeout(calcular, 300);
  }
  function ligarSoltas(pecas) {
    var M = MU(), E = EV(), MC = global.MetalCriar; if (!M || !E || !MC) return;
    lerModelo(); if (!U.G) return;
    var lg = E.ligarSoltas(U.G, pecas), por = {}; caixas().forEach(function (c) { por[String(c.id)] = c; });
    var ops = [], fora = lg.semAlvo.slice();
    lg.linhas.forEach(function (q) {
      var c = por[q.peca]; if (!c || c.tipo !== "metal") { fora.push(q.peca); return; }
      var li = MC.linhaAtual(c), n = MC.barra(q.a, q.b, { ferr: li.ferr || "viga", perfil: c.metal.perfil, giro: li.giro, just: li.just, lado: li.lado, espelhar: li.espelhar, papel: c.metal.papel, ifc: c.ifc, aco: c.metal.aco, nivel: li.nivel });
      if (n && !n.erro) ops.push(MC.opAjustar(q.peca, n)); else fora.push(q.peca);
    });
    if (ops.length && !M.enviar({ op: "lote", id: String(M.novoId()), origem: "metal-calc-livre-ligar", ops: ops })) { toast("O editor recusou a ligação das peças soltas.", "erro"); return; }
    toast((ops.length ? ops.length + " peça(s) ligada(s): a ponta foi até a peça mais perto (" + lg.linhas.map(function (q) { return fmt(q.d * 100, 0) + " cm"; }).join(", ") + ") — Ctrl+Z desfaz." : "") + (fora.length ? " Sem peça a até 1 m: " + fora.join(", ") + " — encoste à mão ou apague." : ""), ops.length ? "ok" : "aviso", 9000);
    if (ops.length) setTimeout(calcular, 300);
  }
  /* REVISÃO S5 C3 (14/10/2026): "Apoiar os cantos" só põe apoio em nó que é VÉRTICE do contorno da estrutura e onde
     nenhuma peça passa (antes a regra "≤ 2 peças no nó" pegava o nó em T no MEIO do vão da viga e aprovava a grelha —
     r3 do revisor: V1 1,376 → 0,036). Os apoios declarados ficam listados no passo 1 (remover um a um), Ctrl+Z desfaz o
     último "apoiar" e a decisão vai para o memorial. */
  function apoiarCantos(pecas) {
    lerModelo(); var G = U.G, e = estado(), env = U.env; if (!G) return;
    var ex = e.apoios.extras = e.apoios.extras || {}, antes = copia(ex), n = 0, E = EV();
    (E && E.cantosApoio ? E.cantosApoio(G, env, pecas) : []).forEach(function (c) { if (ex[c.chave] !== "fixo") { ex[c.chave] = "fixo"; n++; } });
    if (!n) { toast("Nenhum vértice do contorno sem peça passando para apoiar — marque o apoio na ponta certa ou desça um pilar.", "aviso", 9000); return; }
    U.pilhaApoios = U.pilhaApoios || []; U.pilhaApoios.push(antes); salvar();
    toast(n + " canto(s) do contorno apoiado(s) (apoio fixo: parede ou estrutura existente — declarado pelo engenheiro; lista no passo 1, Ctrl+Z desfaz).", "ok", 9000);
    calcular();
  }
  function desfazerApoios() {
    var e = estado(), p = U.pilhaApoios || []; if (!p.length) return false;
    e.apoios.extras = p.pop(); salvar(); toast("Apoios declarados desfeitos (o último \"Apoiar os cantos\").", "ok", 6000); if (U.modo === "resultado") calcular(); else { lerModelo(); render(); } return true;
  }
  function apoiosHtml() {
    var e = estado(), ex = (e.apoios && e.apoios.extras) || {}, ks = Object.keys(ex); if (!ks.length) return "";
    var G = U.G, pos = {}; if (G) G.membros.forEach(function (m) { [["ini", m.nos[0]], ["fim", m.nos[m.nos.length - 1]]].forEach(function (k) { var I = G.noInfo[k[1]]; if (I) pos[m.peca + ":" + k[0]] = { P: I.P, mid: m.id }; }); });
    return '<div class="ml-card" data-ml="apoios-declarados"><h4>Apoios declarados (parede ou estrutura existente)</h4><table class="ml-t"><thead><tr><th>Ponta</th><th>Posição (m)</th><th>Apoio</th><th></th></tr></thead><tbody>' + ks.map(function (k) { var q = pos[k]; return "<tr><td>" + esc(q ? q.mid + (/:ini$/.test(k) ? " (início)" : " (fim)") : k) + '</td><td class="n">' + (q ? fmt(q.P[0], 2) + "; " + fmt(q.P[1], 2) + "; " + fmt(q.P[2], 2) : "—") + "</td><td>" + esc(ex[k]) + '</td><td><button class="ml-bt mini" data-ml-acao="apoio-tirar" data-ml-v="' + esc(k) + '">Remover</button></td></tr>'; }).join("") + "</tbody></table>" +
      '<div class="ml-lin"><button class="ml-bt mini" data-ml-acao="apoio-tirar" data-ml-v="*">Remover todos</button>' + ((U.pilhaApoios || []).length ? '<button class="ml-bt mini" data-ml-acao="apoio-desfazer">Desfazer o último (Ctrl+Z)</button>' : "") + '<span class="ml-nota">Vão para as decisões do memorial: confirme na obra que a parede/estrutura recebe as reações.</span></div></div>';
  }
  /* ============================================================ FRENTE S5: PRANCHAS da estrutura desenhada (js/acopranchaslivre.js) */
  function hojeBR() { var d = new Date(), z = function (n) { return (n < 10 ? "0" : "") + n; }; return z(d.getDate()) + "/" + z(d.getMonth() + 1) + "/" + d.getFullYear(); }
  function opcoesPranchas() {
    var em = {}, logo = null, o = obra() || {}; try { if (global.Empresa && Empresa.dados) em = Empresa.dados() || {}; if (global.Empresa && Empresa.logo) logo = Empresa.logo(); } catch (e) {}
    var vt = estado().vento || {};
    var cb = carimboObra(o, em);
    return { empresa: em && em.nome ? em : "", responsavel: em.responsavel || "", registro: em.crea || "", tituloProfissional: em.titulo || "", obra: o.nome || "", proprietario: cb.cliente, contratante: cb.cliente,
             local: cb.local || vt.endereco || "", foto3d: global.BIM && global.BIM.fotoIso ? function (x) { return global.BIM.fotoIso(x); } : undefined, codigo: "EST-MET", revisao: "R00", data: hojeBR(), formato: "A1", logo: logo, ligacoes: U.ultimasLigacoesCompletas || null, caixas: caixas(), fundacoes: fundacoesModelo() };
  }
  /* 23/11/2026 (Estância Montalvão: o carimbo saía "PROPRIETÁRIO / CONTRATANTE: RA ENGENHARIA ESPECIAL LTDA" e "LOCAL: [a preencher]"):
     o MESMO caminho do concreto (js/concui.js ctxCarimbo) e da madeira — a obra do OrçaPRO (Store "obras"): o cliente é o clienteNome
     dela (ou o cadastro do clienteId, quando a obra antiga não guardou o nome) e o local é o `local` (o campo do cadastro da obra) ou o
     endereço + cidade. Sem cliente, o campo fica VAZIO para preencher à mão — e a própria empresa do projeto (a RA) nunca entra como
     proprietária/contratante. */
  function carimboObra(o, em) {
    o = o || {}; em = em || {};
    var cli = String(o.clienteNome || o.cliente || "").trim();
    if (!cli && o.clienteId) { try { var c = Store.obter(Auth.empresaId(), "clientes", o.clienteId); cli = String((c && (c.nome || c.razaoSocial)) || "").trim(); } catch (e) { cli = ""; } }
    var norm = function (v) { return String(v || "").toUpperCase().replace(/[^A-Z0-9]/g, ""); };
    if (cli && em.nome && norm(cli) === norm(em.nome)) cli = "";
    var local = String(o.local || "").trim() || [o.endereco, o.cidade].filter(Boolean).join(", ");
    return { cliente: cli, local: local };
  }
  function fundacoesModelo() { try { var st = global.BIM && BIM.editarEstado ? BIM.editarEstado().estado : null; return (st && st.fundacoes) || []; } catch (e) { return []; } }
  function pranchas() {
    if (!lic("gerar as pranchas")) return;
    var r = U.r, P = PL(); if (!r || !r.ok || !P) { toast("As pranchas saem de um cálculo que fechou.", "aviso"); return; }
    if (barrarVelho()) return;
    var ligs = []; try { if (global.MetalLigSugUI && MetalLigSugUI.ligacoesComCalculo) ligs = MetalLigSugUI.ligacoesComCalculo(r); } catch (eL) { ligs = []; }
    U.ultimasLigacoesCompletas = ligs;
    var x; try { x = P.gerar(r, opcoesPranchas()); } catch (e) { toast("Pranchas: " + e.message, "erro", 9000); return; }
    if (!x || !x.ok || !arr(x.folhas).length) { toast("Pranchas: " + ((x && arr(x.avisos)[0]) || "nada gerado") + ".", "erro", 9000); return; }
    U.pranchas = x; U.modo = "pranchas"; render();
    var env = null; try { env = global.MetalFolhasBim ? global.MetalFolhasBim.enviar(x, {}) : null; } catch (eF) { env = null; }
    status("Pranchas da estrutura desenhada: " + x.folhas.length + " folhas" + (env && env.cancelado ? " (as Folhas do BIM ficaram como estavam)." : env ? " (também em Navegador › Folhas)." : "."));
  }
  /* BACKLOG #59/#53 — os avisos das pranchas como CARTÕES: o que é, "Corrigir: …" só quando há ação real (ligar todos os nós, ver as
     ligações que não atendem, refazer o cálculo) e o resto como texto ("Sem correção automática — …"). Os avisos de desenho (folha com
     erro, valor inválido) não têm correção na tela: ficam como aviso simples. */
  function solucoesAvisoPrancha(a) {
    a = String(a);
    if (/Nenhuma ligação dimensionada/.test(a)) return [{ id: "lig-todos", texto: "Ligar todos os nós (dimensiona as ligações do modelo)" }];
    if (/ligação\(ões\) que NÃO atende|Ligações: \d+ verificação/.test(a)) return [{ id: "lig-tipos", texto: "Ver as ligações que não atendem, por Tipo" }];
    if (/O cálculo não está aprovado|SEM vento|casos de vento/.test(a)) return [{ id: "recalcular", texto: "Voltar ao cálculo e refazê-lo" }];
    if (/Correntes de terça|Correntes das terças|Mãos-francesas|Sem perfil no resultado/.test(a)) return [{ id: "sem-acao", texto: "o diâmetro / perfil é definido no dimensionamento das peças secundárias; a folha sai com a pendência em vermelho" }];
    return [];
  }
  function avisosPranchasHtml(avisos) {
    var P = PC();
    if (!P) return '<div class="ml-card" data-ml="pranchas-avisos"><h4>Avisos</h4><ul class="ml-l">' + avisos.map(function (a) { return '<li class="ml-aviso">' + esc(a) + "</li>"; }).join("") + "</ul></div>";
    function acoes(sol) {
      if (!sol) return false;
      if (sol.id === "lig-todos") return !!(global.MetalLigSugUI && MetalLigSugUI.lote);
      if (sol.id === "lig-tipos") return !!(global.MetalLigSugUI && MetalLigSugUI.tipos);
      return sol.id === "recalcular";
    }
    return '<div class="ml-card" data-ml="pranchas-avisos"><h4>Avisos das pranchas</h4>' + avisos.map(function (a, i) {
      U.probExtra = U.probExtra || {};
      var p = { tipo: "prancha-aviso", gravidade: "aviso", titulo: String(a), texto: "", solucoes: solucoesAvisoPrancha(a) };
      U.probExtra["prancha" + i] = p;
      return P.html(p, { pre: "ml", indice: "x:prancha" + i, acoes: acoes, attrs: 'data-ml="prancha-aviso"' });
    }).join("") + "</div>";
  }
  function pranchasHtml() {
    var x = U.pranchas || { folhas: [], avisos: [] };
    var h = '<h3>Pranchas do projeto executivo — estrutura desenhada</h3><p class="ml-d">' + x.folhas.length + " folhas " + esc((x.folhas[0] || {}).formato || "A1") + " no Padrão RA (carimbo RA). Abra uma folha, imprima em PDF ou baixe os desenhos (SVG, DXF com as penas por camada; DWG pelo DXF).</p>";
    if (arr(x.avisos).length) h += avisosPranchasHtml(x.avisos);
    h += '<div data-ml="pranchas" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px">' + x.folhas.map(function (f, i) {
      return '<div class="ml-card" style="margin:0;padding:8px" data-ml-folha="' + esc(f.id) + '"><div style="background:#fff;border:1px solid var(--ml-linha);border-radius:8px;overflow:hidden;cursor:zoom-in;aspect-ratio:841/594" data-ml-acao="prancha-ver" data-ml-v="' + i + '" title="Ver a folha grande">' + f.svg.replace("<svg ", '<svg style="width:100%;height:100%;display:block" ') + '</div><p style="margin:6px 2px 0"><b>' + esc(f.numero) + "</b> — " + esc(f.titulo) + '<br><span class="ml-nota">Escala ' + esc(f.escala || "indicada") + "</span></p></div>";
    }).join("") + "</div>";
    return h;
  }
  function folhaHtml() {
    var x = U.pranchas || { folhas: [] }, i = U.folha || 0, f = x.folhas[i];
    if (!f) return '<p class="ml-nota">Sem folha.</p>';
    return '<h3 style="margin-bottom:8px">' + esc(f.numero + " — " + f.titulo) + ' <span class="ml-nota">folha ' + (i + 1) + " de " + x.folhas.length + " · escala " + esc(f.escala || "indicada") + '</span></h3><div data-ml="folha" style="background:#fff;border-radius:8px;overflow:hidden">' + f.svg.replace("<svg ", '<svg style="width:100%;height:auto;display:block" ') + "</div>";
  }
  function imprimirPranchas() {
    var x = U.pranchas; if (!x) return;
    if (!lic("imprimir as pranchas")) return;
    var f0 = x.folhas[0] || {}, A = { A0: [1189, 841], A1: [841, 594], A2: [594, 420], A3: [420, 297] }[f0.formato || "A1"] || [841, 594];
    var html = '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Pranchas — estrutura metálica — ' + esc((obra() || {}).nome || "") + "</title><style>@page{size:" + A[0] + "mm " + A[1] + "mm;margin:0}html,body{margin:0;background:#888}.f{width:" + A[0] + "mm;height:" + A[1] + "mm;background:#fff;page-break-after:always;overflow:hidden;margin:0 auto 8mm}.f svg{width:100%;height:100%;display:block}@media print{body{background:#fff}.f{margin:0}}</style></head><body>" +
      x.folhas.map(function (f) { return '<div class="f">' + f.svg + "</div>"; }).join("") + "</body></html>";
    /* teste de 1 hora: a janela de impressão leva a marca; vencido não abre (o `baixar` de reserva marca sozinho) */
    var hP = global.TesteModulo && TesteModulo.marcarHtml ? TesteModulo.marcarHtml(html, "modela:metalica") : html;
    if (hP == null) return;
    U.ultimoPrint = hP;
    var w = null; try { w = global.open("", "_blank"); } catch (e) { w = null; }
    if (w && w.document) { w.document.open(); w.document.write(hP); w.document.close(); toast("Pranchas abertas em outra aba: imprima em PDF no tamanho " + (f0.formato || "A1") + ".", "ok", 7000); }
    else baixar(nomeArq() + "-pranchas-estrutura-desenhada.html", html, "text/html");
  }
  function nomeFolha(f, i, ext) { return (f.numero || ("folha-" + (i + 1))).replace(/[^\w.-]+/g, "-") + "-" + String(f.titulo || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w.-]+/g, "-").slice(0, 40) + "." + ext; }
  function baixarSvgs() {
    var x = U.pranchas; if (!x || !global.BimBcf || !BimBcf.zipEscrever) { toast("O gerador de .zip não carregou.", "erro"); return; }
    if (!lic("baixar as pranchas")) return;
    var arqs = {}; x.folhas.forEach(function (f, i) { arqs[nomeFolha(f, i, "svg")] = f.svg; });
    baixar(nomeArq() + "-pranchas-estrutura-desenhada-svg.zip", BimBcf.zipEscrever(arqs), "application/zip");
  }
  function baixarDxf() {
    var x = U.pranchas, P = PL(); if (!x || !P || !P.dxf) { toast("O DXF das pranchas não carregou.", "erro"); return; }
    if (!lic("baixar o DXF das pranchas")) return;
    var arqs = {}, nomes = [];
    try { x.folhas.forEach(function (f, i) { var n = nomeFolha(f, i, "dxf"); arqs[n] = P.dxf(f); nomes.push(n); }); } catch (e) { toast("DXF: " + e.message, "erro", 9000); return; }
    U.ultimoDxf = { nomes: nomes, bytes: Object.keys(arqs).reduce(function (t, k) { return t + arqs[k].length; }, 0), primeiro: arqs[nomes[0]], arquivos: arqs };
    if (global.BimBcf && BimBcf.zipEscrever) baixar(nomeArq() + "-pranchas-estrutura-desenhada-dxf.zip", BimBcf.zipEscrever(arqs), "application/zip");
    else nomes.forEach(function (n) { baixar(n, arqs[n], "application/dxf"); });
    toast(nomes.length + " DXF (R2000, mm de papel 1:1, camadas do Padrão RA com a pena e a cor do CTB, carimbo RA). O AutoCAD abre direto e salva em DWG.", "ok", 9000);
  }
  function explicarDwg() {
    var m = (global.BimDxf && BimDxf.DWG && BimDxf.DWG.motivo) || "Use o DXF: o AutoCAD abre direto e salva em DWG.";
    if (global.UI && UI.modal) UI.modal("DWG das pranchas", '<p style="font-size:13px;line-height:1.5">' + esc(m) + '</p><p class="muted" style="font-size:12px">O DXF das pranchas sai com as camadas do Padrão RA (pena = espessura de linha da camada; cor = a do CTB), o texto em RomanS e o carimbo RA: no AutoCAD, Abrir → Salvar como → DWG — as camadas, as espessuras e o carimbo vão junto.</p>',
      [{ texto: "Baixar o DXF", classe: "primary", onClick: function () { UI.fecharModal(); baixarDxf(); } }, { texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
    else baixarDxf();
  }
  function selecionarNoModelo(ids) { try { if (global.BIM && BIM.selecionar) BIM.selecionar(ids.map(function (id) { return "edit:" + id; }), "trocar"); toast(ids.length + " peça(s) selecionada(s) no modelo.", "ok", 3000); } catch (e) { toast("Não deu para selecionar: " + e.message, "aviso"); } }

  /* PROGRESSO E CANCELAR (20/11/2026): o cálculo roda no Web Worker (js/acolivreworker.js) e a barra (js/progresso.js,
     UI.progresso) mostra a etapa, a combinação/barra, o % e o tempo; Cancelar mata o processo (nada volta, nada é gravado).
     Sem Worker (arquivo local, política do navegador), roda na página como antes (a tela para enquanto calcula). */
  var ROT_FASE = { modelo: "Montando o modelo", analise: "Análise", analise80: "Análise com rigidez 0,8 (2ª ordem)", flambagem: "Flambagem global", verificacao: "Verificando as barras" };
  function textoProg(p) {
    var t = ROT_FASE[p.fase] || "Calculando";
    if (p.n && (p.fase === "analise" || p.fase === "analise80")) t += " — combinação " + p.k + " de " + p.n;
    if (p.n && p.fase === "verificacao") t += " — barra " + p.k + " de " + p.n;
    if (p.rodada > 1) t = "Otimizador, rodada " + p.rodada + ": " + t;
    return t;
  }
  function etapasProg(otim) {
    var P = global.Progresso, base = P ? P.ETAPAS_CALCULO.slice() : [];
    return otim ? base.map(function (e) { return { id: e.id, peso: e.peso * 0.3, rotulo: e.rotulo }; }).concat([{ id: "otimizador", peso: 70, rotulo: "Otimizador" }]) : base;
  }
  function progressoDe(pg, p) {
    if (!pg) return;
    if (p.rodada > 1) { pg.etapa("otimizador", 1 - Math.pow(0.85, p.rodada - 1), textoProg(p)); return; }   /* nº de rodadas desconhecido: aproxima de 100 % sem passar */
    var f = p.n ? p.k / p.n : 0.5; pg.etapa(p.fase === "flambagem" ? "flambagem" : p.fase, f, textoProg(p));
  }
  function calcular() {
    if (!lic("calcular a estrutura desenhada")) return false;
    var D = DL(); if (!D) { toast("O cálculo da estrutura desenhada não carregou (js/acodimlivre.js).", "erro", 8000); return false; }
    var ent = entrada(), idc = "c" + Date.now(), otim = !!ent.otimizar, pg = null, w = null;
    U.calculando = true; U.modo = "calculando"; U.calcId = idc; render();
    function concluir(r) {
      if (U.calcId !== idc) return;   /* cancelado ou substituído: nada é aplicado */
      if (w) { try { w.terminate(); } catch (eT) {} w = null; }
      if (pg) pg.fim();
      if (r) r._assin = assinaturaAgora();   /* VÍNCULOS: a geometria que este resultado verificou */
      /* LIGAÇÃO AO LANÇAR (15/10/2026, js/metalligautoui.js): as ligações "a confirmar" verificadas com os esforços da análise —
         confirmadas, trocadas (um lote, Ctrl+Z) ou sugeridas; balanço com rótula = CRÍTICO; sugestão de travamento (FLT). A troca
         não mexe na linha das barras (a assinatura não muda) e mantém a família do nó como o cálculo o tratou */
      U.ligAuto = null;
      if (r && r.ok && global.MetalLigAutoUI) { try { U.ligAuto = MetalLigAutoUI.aposCalculo(r); if (U.ligAuto) U.ligAuto.r = r; } catch (eLa) { U.ligAuto = null; toast("Ligações a confirmar: " + (eLa && eLa.message ? eLa.message : eLa), "aviso", 8000); } }
      U.calculando = false; U.r = r; U.modo = "resultado";
      /* CALCULAR E CORRIGIR (20/11/2026): o otimizador já trocou os grupos que não passavam (e aliviou os com folga) — aplica no modelo */
      var corr = U.corrigir; U.corrigir = false; if (corr) estado().otimizar = corr.otimizarAntes;
      render();
      if (corr && r && r.ok) { if (r.trocas) aplicar(); else toast("Calcular e corrigir: nenhuma peça precisou trocar.", "ok", 6000); }
      /* R10 (21/11/2026): depois de "Atualizar … no modelo", a placa/clip desenhados mudam a análise (a placa de base desenhada manda
         na rigidez do apoio) e o cálculo de agora pode pedir mais que o que foi posto — o modelo é atualizado de novo e recalculado
         (até 3 vezes) até o que está no modelo atender ao cálculo: a tela fecha na MESMA situação do Node */
      var faltaLig = r && r.ok ? arr(r.ligacoesDesatualizadas).filter(function (q) { return q.ligDim; }) : [];
      if (U.convergirLig > 0 && faltaLig.length && r.ligDim && global.MetalPorticosUI && MetalPorticosUI.atualizarLigacoes) {
        U.convergirLig--;
        toast("Ligações: o cálculo de agora pede mais que o posto em " + faltaLig.length + " ligação(ões) — atualizando o modelo e recalculando.", "info", 6000);
        try { MetalPorticosUI.atualizarLigacoes(r); } catch (eCv) { U.convergirLig = 0; }
        if (U.convergirLig >= 0) { setTimeout(function () { calcular(); }, 0); return; }
      }
      if (!faltaLig.length) U.convergirLig = 0;
      status(r && r.ok ? "Estrutura desenhada: " + (r.situacao && r.situacao.id === "incompleto" ? "INCOMPLETA (não verificado: " + arr(r.naoVerificados).map(function (x) { return x.tema; }).join(", ") + ")" : r.aprovado ? "APROVADA" : "REPROVADA") : "Estrutura desenhada: não calculou");
    }
    function erroCalc(msg) { return { ok: false, motivo: "Erro no cálculo: " + msg, problemas: [{ tipo: "erro", texto: "Erro no cálculo: " + msg, solucoes: [] }] }; }
    function cancelar() {
      if (U.calcId !== idc) return;
      U.calcId = null; if (w) { try { w.terminate(); } catch (eT) {} w = null; } if (wAnt) { try { wAnt.terminate(); } catch (eT2) {} wAnt = null; }
      U.calculando = false; U.corrigir = false; U.modo = U.r ? "resultado" : "passos"; render();
      toast("Cálculo cancelado — nada foi gravado.", "aviso", 6000);
    }
    function naPagina() {
      setTimeout(function () {
        if (U.calcId !== idc) return;
        var r; try { r = D.calcular(ent); } catch (e) { r = erroCalc(e && e.message); }
        concluir(r);
      }, 40);
    }
    setTimeout(function () {
      var el = document.querySelector('[data-ml="progresso"]');
      if (el && global.UI && UI.progresso) pg = UI.progresso(el, { titulo: otim ? "Calcular e otimizar" : "Calcular", etapas: etapasProg(otim), cancelar: cancelar, texto: "Montando o modelo", fundo: true });
      var podeW = typeof Worker === "function" && !(global.location && global.location.protocol === "file:");
      if (podeW) { try { w = new Worker("js/acolivreworker.js" + (global.ORCAPRO_VER ? "?v=" + global.ORCAPRO_VER : "")); } catch (eW) { w = null; } }
      if (!w) { if (pg) pg.texto("Calculando nesta tela (sem processo paralelo) — a tela fica parada até terminar"); naPagina(); return; }
      w.onmessage = function (ev) {
        var m = ev.data || {}; if (m.id !== idc || U.calcId !== idc) return;
        if (m.tipo === "progresso") progressoDe(pg, m);
        else if (m.tipo === "fim") { var r; try { r = JSON.parse(m.texto); } catch (eJ) { r = erroCalc("resultado ilegível do processo paralelo"); } concluir(r); }
        else if (m.tipo === "erro") { try { w.terminate(); } catch (eT) {} w = null; if (pg) pg.texto("O processo paralelo falhou (" + m.mensagem + ") — calculando nesta tela"); naPagina(); }
      };
      w.onerror = function (ev) { if (U.calcId !== idc) return; if (ev && ev.preventDefault) ev.preventDefault(); try { w.terminate(); } catch (eT) {} w = null; naPagina(); };
      w.postMessage({ tipo: "calcular", id: idc, entrada: JSON.parse(JSON.stringify(ent)), op: {} });
    }, 30);
    return true;
  }
  /* ============================================================ 21/11/2026: CALCULAR E CORRIGIR = A AUTOCORREÇÃO (js/acoautocorrige.js)
     Pedido do Rogério: "o módulo de cálculo da estrutura metálica deve ser capaz de solucionar os problemas que encontrar através de
     automação e corrigir de uma vez; aí somem todos os erros". Até 5 voltas: calcula (com o otimizador, no Worker), corrige o que tem
     correção (barra, nó de tubo, nó com chapa, mecanismo, ligações/placas) numa CÓPIA do modelo e recalcula; no fim o modelo recebe UM
     lote (um Ctrl+Z) com tudo o que o cálculo aprovou. O que não tem correção automática vira cartão (js/problemacard.js).
     Cancelar para o Worker: nada é gravado. Sem o motor (arquivo velho em cache): o "Calcular e corrigir" antigo (só os perfis). */
  var AUTO_VOLTAS = 5;
  function calcularCorrigir() {
    var AC = global.AcoAutoCorrigir, D = DL(), M = MU();
    if (!AC || !D || !M || !M.enviar) { var e0 = estado(); U.corrigir = { otimizarAntes: !!e0.otimizar }; e0.otimizar = true; return calcular(); }
    if (!lic("calcular a estrutura desenhada")) return false;
    var ent0 = entrada(), caixas0 = copia(caixas()), idc = "a" + Date.now(), pg = null, w = null, wAnt = null, porId = {}, idAnt = null, nCalc = 0, voltaAgora = 1, extras = [];
    U.calculando = true; U.modo = "calculando"; U.calcId = idc; U.auto = null; render();
    var cancelado = function () { return U.calcId !== idc; };
    /* medição (21/11/2026): localStorage "orcapro:metal:tempo" = "1" põe no console o tempo de cada fase de cada volta */
    var DBGT = null; try { if (global.localStorage && localStorage.getItem("orcapro:metal:tempo") === "1") DBGT = { t0: Date.now(), u: "" }; } catch (eD) {}
    function cancelar() {
      if (U.calcId !== idc) return;
      U.calcId = null; if (w) { try { w.terminate(); } catch (eT) {} w = null; }
      if (pg) pg.fim();
      U.calculando = false; U.modo = U.r ? "resultado" : "passos"; render();
      toast("Calcular e corrigir cancelado — nada foi gravado no modelo.", "aviso", 6000);
    }
    function etapas() { var l = []; for (var i = 1; i <= AUTO_VOLTAS; i++) l.push({ id: "v" + i, peso: 1, rotulo: "Volta " + i + " de " + AUTO_VOLTAS }); return l; }
    /* um cálculo (no Worker quando dá; o mesmo Worker serve às voltas): fim(r) */
    function umCalculo(e, fim) {
      if (cancelado()) return;
      var id = idc + "-" + (++nCalc), ok0 = false;
      function naPagina() { setTimeout(function () { if (cancelado()) return; var r; try { r = D.calcular(e); } catch (eC) { r = { ok: false, motivo: "Erro no cálculo: " + (eC && eC.message) }; } fim(r); }, 30); }
      var podeW = typeof Worker === "function" && !(global.location && global.location.protocol === "file:");
      /* 22/11/2026: um Worker NOVO por volta. No mesmo processo, depois das trocas de perfil da descida, a análise do modelo da volta
         seguinte ficava 9× mais lenta (o V8 desotimiza a fatoração: "dependent prototype chain changed"; Gabriel 22 s → 199 s por
         rodada, reproduzido no Node). O da volta anterior fica vivo só com a análise compactada (o resultado escolhido pode ser dele). */
      if (podeW) {
        if (w) { if (wAnt && wAnt !== w) { try { wAnt.terminate(); } catch (eT0) {} } wAnt = w; porId[idAnt] = wAnt; }
        try { w = new Worker("js/acolivreworker.js" + (global.ORCAPRO_VER ? "?v=" + global.ORCAPRO_VER : "")); } catch (eW) { w = null; }
        Object.keys(porId).forEach(function (k) { if (porId[k] !== wAnt) delete porId[k]; });
        if (w) { porId[id] = w; idAnt = id; }
      }
      if (!w) { if (pg) pg.texto("Volta " + voltaAgora + " de " + AUTO_VOLTAS + ": calculando nesta tela (sem processo paralelo)"); naPagina(); return; }
      w.onmessage = function (ev) {
        var m = ev.data || {}; if (m.id !== id || cancelado()) return;
        if (DBGT && m.tipo === "progresso" && m.fase + m.rodada !== DBGT.u) { DBGT.u = m.fase + m.rodada; console.log("[auto-tempo] " + ((Date.now() - DBGT.t0) / 1000).toFixed(1) + " s volta " + voltaAgora + " rodada " + m.rodada + " fase " + m.fase); }
        if (DBGT && m.tipo === "fim") console.log("[auto-tempo] " + ((Date.now() - DBGT.t0) / 1000).toFixed(1) + " s volta " + voltaAgora + " fim do Worker: " + m.ms + " ms no Worker, " + m.bytes + " bytes");
        if (m.tipo === "progresso") { if (pg) pg.etapa("v" + voltaAgora, m.rodada > 1 ? 1 - Math.pow(0.85, m.rodada - 1) : (m.n ? 0.3 * m.k / m.n : 0.1), "Volta " + voltaAgora + " de " + AUTO_VOLTAS + " — " + textoProg(m)); }
        else if (m.tipo === "fim") { ok0 = true; var r; try { r = JSON.parse(m.texto); } catch (eJ) { r = { ok: false, motivo: "resultado ilegível do processo paralelo" }; } fim(r); }
        else if (m.tipo === "erro") { try { w.terminate(); } catch (eT) {} w = null; naPagina(); }
      };
      w.onerror = function (ev) { if (cancelado() || ok0) return; if (ev && ev.preventDefault) ev.preventDefault(); try { w.terminate(); } catch (eT) {} w = null; naPagina(); };
      w.postMessage({ tipo: "calcular", id: id, entrada: JSON.parse(JSON.stringify(e)), op: { leve: true } });
    }
    /* o resultado escolhido sem r.analise (op.leve): a análise vem do Worker só agora, uma vez */
    function analiseDe(r, fim) {
      var wa = r && r._analiseNoWorker ? porId[r._analiseNoWorker] : null;
      if (!r || !r._analiseNoWorker || !wa) { if (r && r._analiseNoWorker && r.avisos) r.avisos.push("A análise completa desta volta não voltou do processo paralelo: calcule de novo para ver a deformada e o memorial completos."); fim(); return; }
      var de = r._analiseNoWorker, idA = idc + "-an";
      wa.onmessage = function (ev) {
        var m = ev.data || {}; if (m.id !== idA) return;
        var an = null; try { an = m.achou ? JSON.parse(m.texto) : null; } catch (eJ) { an = null; }
        if (an) { r.analise = an; delete r._analiseNoWorker; } else if (r.avisos) r.avisos.push("A análise completa desta volta não voltou do processo paralelo: calcule de novo para ver a deformada e o memorial completos.");
        fim();
      };
      wa.postMessage({ tipo: "analise", id: idA, de: de });
    }
    var io = {
      entrada: ent0,
      novoId: function () { return M.novoId(); },
      calcular: function (e, fim) { umCalculo(e, fim); },
      cancelado: cancelado,
      progresso: function (p) { voltaAgora = Math.max(1, Math.min(AUTO_VOLTAS, p.volta || 1)); if (pg) pg.etapa("v" + voltaAgora, p.etapa === "calculo" ? 0.02 : 0.95, p.texto); },
      /* as ligações dimensionadas no modelo: o pórtico da biblioteca refeito (na cópia) com r.ligDim.modelo */
      ligacoes: function (r, e) {
        var PU = global.MetalPorticosUI; if (!PU || !PU.ligacoesLote) return null;
        var L = PU.ligacoesLote(r, e.caixas); if (!L) return null;
        var sai = {}; L.alvo.pecas.forEach(function (id) { sai[String(id)] = true; });
        var e2 = copia(e); e2.caixas = arr(e.caixas).filter(function (c) { return c && !sai[String(c.id)]; }).concat(L.caixas);
        if (Array.isArray(e2.ids)) e2.ids = e2.ids.filter(function (id) { return !sai[String(id)]; }).concat(L.caixas.map(function (c) { return String(c.id); }));
        extras = L.extras;   /* os furos das ligações (metalFuros) do pórtico refeito vão no lote final */
        return { entrada: AC.reaplicar(e2, e), texto: L.lote.pedido || "" };
      }
    };
    setTimeout(function () {
      var el = document.querySelector('[data-ml="progresso"]');
      if (el && global.UI && UI.progresso) pg = UI.progresso(el, { titulo: "Calcular e corrigir", etapas: etapas(), cancelar: cancelar, texto: "Volta 1 de " + AUTO_VOLTAS + ": calculando", fundo: true });
      AC.rodar(io, { voltas: AUTO_VOLTAS, aoFim: function (res0) { if (U.calcId !== idc) return; analiseDe(res0.resultado, function () { fimAuto(res0); }); } });
    }, 30);
    function fimAuto(res) {
      {
        if (U.calcId !== idc) return;
        if (w) { try { w.terminate(); } catch (eT) {} w = null; } if (wAnt) { try { wAnt.terminate(); } catch (eT3) {} wAnt = null; }
        if (pg) pg.fim();
        U.calculando = false;
        if (res.cancelado) { U.modo = U.r ? "resultado" : "passos"; render(); return; }
        var r = res.resultado;
        /* o modelo recebe UM lote com o que o cálculo aprovou (um Ctrl+Z) */
        var tG = Date.now(), lt = AC.loteModelo(caixas0, res.entrada.caixas, function () { return M.novoId(); }), gravou = false;
        if (lt) {
          var vivos = {}; arr(res.entrada.caixas).forEach(function (c) { vivos[String(c.id)] = true; });
          extras.forEach(function (o) { if (o && o.id != null && vivos[String(o.id)]) lt.ops.push(o); });
          gravou = !!M.enviar(lt);
          if (!gravou) toast("O editor recusou as correções — o modelo ficou como estava.", "erro", 9000);
        }
        if (r) { r._assin = gravou || !lt ? assinaturaAgora() : null; if (gravou || !lt) r.aplicado = true; }
        U.auto = { tempos: res.tempos, gravarMs: Date.now() - tG, voltas: res.voltas, tempoMs: res.tempoMs, aplicadas: res.aplicadas, pendencias: res.pendencias, relatorio: res.relatorio, convergiu: res.convergiu, gravou: gravou, r: r };
        U.ligAuto = null;
        U.r = r; U.modo = "resultado"; render();
        var n = res.aplicadas.length;
        toast(res.convergiu ? "Calcular e corrigir: APROVADO em " + res.voltas + " volta(s)" + (n ? " — " + n + " correção(ões) no modelo (Ctrl+Z desfaz tudo)" : "") + "." : "Calcular e corrigir: " + res.voltas + " volta(s), " + n + " correção(ões); " + res.pendencias.length + " pendência(s) sem correção automática (ver abaixo).", res.convergiu ? "ok" : "aviso", 10000);
        status(r && r.ok ? "Estrutura desenhada: " + (r.aprovado ? "APROVADA" : r.situacao && r.situacao.id === "incompleto" ? "INCOMPLETA" : "REPROVADA") + " — Calcular e corrigir (" + res.voltas + " volta(s))" : "Estrutura desenhada: não calculou");
      }
    }
    return true;
  }
  /* o quadro do "Calcular e corrigir" no resultado: voltas, o que foi corrigido e as pendências (cartões com "Mostrar no 3D") */
  function autoHtml(r) {
    var A = U.auto; if (!A || A.r !== r) return "";
    var h = '<div class="ml-card" data-ml="autocorrigir" style="border-color:' + (A.convergiu ? "var(--ml-ok)" : "var(--ml-aviso)") + '"><h4>Calcular e corrigir — ' + A.voltas + " volta(s), " + fmt(A.tempoMs / 1000, 0) + " s</h4>" +
      (A.aplicadas.length ? '<ul class="ml-l" data-ml="auto-aplicadas">' + A.aplicadas.slice(0, 30).map(function (a) { return "<li>" + esc(a.texto) + "</li>"; }).join("") + "</ul>" + (A.gravou ? '<p class="ml-nota">Tudo isso foi para o modelo num lote só — Ctrl+Z desfaz de uma vez.</p>' : "") : '<p class="ml-nota">Nada precisou mudar.</p>') +
      '<details><summary class="ml-nota">Como foi cada volta</summary><ul class="ml-l">' + A.relatorio.map(function (t) { return '<li class="ml-nota">' + esc(t) + "</li>"; }).join("") + "</ul></details></div>";
    if (A.pendencias.length && PC()) {
      U.probExtra = U.probExtra || {};
      h += PC().lista(A.pendencias.map(function (p, k) { U.probExtra["auto" + k] = p; return p; }), { pre: "ml", titulo: "O que não tem correção automática", gravidade: "aviso", attrs: 'data-ml="auto-pendencias"', acoes: function () { return false; }, prefixoIndice: "x:auto" });
    }
    return h;
  }
  function aplicar() {
    var r = U.r, D = DL(), M = MU(); if (!r || !r.ok || !r.trocas || !D || !M) return;
    if (barrarVelho()) return;   /* VÍNCULOS: a troca de perfis de um modelo que já não existe */
    var lt = D.opsAplicar(r, caixas(), function () { return M.novoId(); });
    if (!lt || !lt.lote) { toast("Nada a aplicar" + (lt && lt.erros.length ? ": " + lt.erros.join("; ") : "."), "aviso", 7000); return; }
    if (!M.enviar(lt.lote)) { toast("O editor recusou a troca de perfis.", "erro"); return; }
    r.aplicado = true; render();
    toast(lt.n + " peça(s) trocada(s) no lugar — Ctrl+Z desfaz tudo de uma vez." + (lt.erros.length ? " Não trocadas: " + lt.erros.join("; ") : ""), "ok", 8000);
  }
  var vistaCtl = null;
  function soltarVista() { if (vistaCtl && vistaCtl.destruir) { try { vistaCtl.destruir(); } catch (e) {} } vistaCtl = null; }
  function verEm3D() {
    var r = U.r, V3 = global.MetalCalcVista; if (!r || !r.ok || !V3 || !V3.abrir) { toast("A vista 3D dos resultados não carregou.", "aviso"); return; }
    if (barrarVelho()) return;
    U.modo = "vista"; render();
    try { vistaCtl = V3.abrir(doc.querySelector("[data-ml='vista3d']"), r, { modo: "aproveitamento", tema: "auto" }); } catch (e) { toast("Vista 3D: " + e.message, "erro", 8000); U.modo = "resultado"; render(); }
  }
  function fotos(r) {
    var V3 = global.MetalCalcVista; if (!V3 || !V3.abrir || !doc) return Promise.resolve({});
    return new Promise(function (ok) {
      var box = doc.createElement("div"), c = null, img = {}; box.style.cssText = "position:fixed;left:-12000px;top:0;width:1400px;height:900px;pointer-events:none"; doc.body.appendChild(box);
      function fim() { try { if (c && c.destruir) c.destruir(); } catch (e) {} box.remove(); ok(img); }
      try { c = V3.abrir(box, r, { modo: "aproveitamento", tema: "claro", animar: false, barra: false }); } catch (e) { fim(); return; }
      setTimeout(function () {
        try { img.perspectiva = c.foto(1400, 900); } catch (e) {}
        try { c.modo("deformada"); img.deformada = c.foto(1400, 900); } catch (e) {}
        try { c.modo("flambagem"); if (c.animar) c.animar(false); img.flambagem = c.foto(1400, 900); } catch (e) {}
        Object.keys(img).forEach(function (k) { if (!/^data:image\/png/.test(String(img[k] || ""))) delete img[k]; });
        fim();
      }, 450);
    });
  }
  function nomeArq() { var o = obra(), n = String((o && o.nome) || "obra"); try { n = n.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (e) {} return n.replace(/[^\w.-]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "") || "obra"; }
  function baixar(nome, dados, mime) { var M = MU(); if (M && M.baixar) return M.baixar(nome, dados, mime); return false; }
  /* ⚠ TRAVA DE LICENÇA NA FUNÇÃO (21/10/2026, js/licencafuncao.js): igual à do cálculo do galpão (js/metalcalcui.js) — o cálculo e cada
     entrega da estrutura desenhada conferem sozinhos a disciplina Metálica (teste de 1 hora: libera e conta; vencido ou sem licença
     recusa e mostra a oferta). Consultar o que já foi calculado continua livre. Sem o módulo: não trava. */
  function lic(acao) { var L = global.LicencaFuncao; return L && L.guarda ? L.guarda("metalica", acao) : true; }
  /* o subtítulo do "Aprovado" depende das ligações — a MESMA régua da faixa "NÃO EMITIR" das pranchas
     (js/acopranchaslivre.js): todo encontro com ligação refeita com ESTE cálculo, atendendo, conferindo com o desenhado,
     sem verificação crítica pendente nem ajuste de cota. Sem isso continua "emitir só com as ligações…" */
  function tudoDimensionado(r) {
    var v = false;
    try {
      var ligs = global.MetalLigSugUI && MetalLigSugUI.ligacoesComCalculo ? arr(MetalLigSugUI.ligacoesComCalculo(r)) : [];
      var Mm = global.AcoMemorialLivre, encs = Mm && Mm._int && Mm._int.encontros ? arr(Mm._int.encontros(r, ligs)) : [];
      v = ligs.length > 0 && encs.length > 0 && !encs.some(function (e) { return !e.lig || e.incoerente; }) &&
        !ligs.some(function (l) { var R = l.resultado; return !(R && R.ok) || !l.comCalculo || l.confere === false || arr(R.naoVerificadoCritico).length || R.ajusteCota; });
    } catch (e) { v = false; }
    return v;
  }
  function memorial() {
    if (!lic("gerar o memorial")) return;
    var r = U.r, Mm = global.AcoMemorialLivre; if (!r || !r.ok || !Mm) { toast("O memorial sai de um cálculo que fechou.", "aviso"); return; }
    if (barrarVelho()) return;
    var w = null; try { w = global.open("", "_blank"); } catch (e) { w = null; }
    var emp = {}, logo = null; try { if (global.Empresa && Empresa.dados) emp = Empresa.dados() || {}; if (global.Empresa && Empresa.logo) logo = Empresa.logo(); } catch (e) {}
    var o = obra() || {};
    status("Montando o memorial (fotos do 3D, verificações)…");
    fotos(r).then(function (img) {
      /* SIMULAÇÃO S1 (14/10/2026): as ligações do modelo refeitas com os esforços DESTE cálculo (js/metalligsugui.js) */
      var ligs = []; try { if (global.MetalLigSugUI && MetalLigSugUI.ligacoesComCalculo) ligs = MetalLigSugUI.ligacoesComCalculo(r); } catch (eL) { ligs = []; }
      U.ultimasLigacoesCompletas = ligs;
      U.ultimasLigacoes = ligs.map(function (l) { return { id: l.id, tipologia: l.info && l.info.tipologia, ok: !!(l.resultado && l.resultado.ok), razao: l.resultado && l.resultado.razao, confere: l.confere, comCalculo: l.comCalculo, fundacao: l.resultado && l.resultado.fundacao ? l.resultado.fundacao.id : null, ajusteCota: l.resultado && l.resultado.ajusteCota ? l.resultado.ajusteCota : null }; });
      /* 1.2.149: a fixação das escadas calculada UMA vez — INCOMPLETA/A CONFIRMAR barra a emissão (situação + avisos) */
      var fxE = null, pendE = []; try { if (global.MetalEscadaLinhaUI && MetalEscadaLinhaUI.fixacoesDoModelo) { fxE = MetalEscadaLinhaUI.fixacoesDoModelo(); pendE = MetalEscadaLinhaUI.pendenciasMemorial ? MetalEscadaLinhaUI.pendenciasMemorial(fxE) : []; } } catch (eP) { fxE = null; pendE = []; }
      var x = Mm.gerar(r, { pendenciasExternas: pendE, ligacoes: ligs, obra: { nome: o.nome, endereco: o.endereco, cidade: o.cidade, cliente: o.cliente }, empresa: { nome: emp.nome || emp.razaoSocial, cnpj: emp.cnpj, logoDataUrl: logo }, responsavel: { nome: emp.responsavel, titulo: emp.titulo, crea: emp.crea }, imagens: img, versao: global.CONFIG && CONFIG.versao });
      if (x && x.ok && global.MetalEscadaLinhaUI && MetalEscadaLinhaUI.secaoMemorial) try { x.html = MetalEscadaLinhaUI.secaoMemorial(x.html, fxE); } catch (eE) {}   /* S6 (14/10/2026): a fixação das escadas — js/metalescadalinhaui.js */
      if (x && x.ok) try { x.html = secaoTiposLigacoes(x.html, ligs); } catch (eT) {}   /* relatório por Tipo das ligações dentro do memorial — js/acoliglote.js */
      if (x && x.ok && global.UnidadesMemorial) x.html = UnidadesMemorial.preparar(x.html);   /* aba SI | Técnica (kgf / tf) — js/unidadesmemorial.js */
      U.ultimoMemorial = x && x.ok ? { titulo: x.titulo, secoes: x.secoes.length, bytes: x.html.length, avisos: x.avisos.length, ids: x.secoes.map(function (q) { return q.id; }) } : null;
      U.ultimoHtml = x && x.ok ? x.html : null;
      if (!x || !x.ok) { if (w) try { w.close(); } catch (e) {} toast("Memorial: " + ((x && x.motivo) || "falhou"), "erro"); return; }
      /* teste de 1 hora (js/testemodulo.js): a janela nova leva a marca "Versão de teste"; vencido não abre (revisão adversarial
         21/10/2026 — esta tela abria o memorial limpo em teste). O U.ultimoHtml fica sem marca: o Word passa pelo `baixar`, que marca. */
      var hT = global.TesteModulo && TesteModulo.marcarHtml ? TesteModulo.marcarHtml(x.html, "modela:metalica") : x.html;
      if (hT == null) { if (w) try { w.close(); } catch (eW) {} return; }
      if (w && w.document) { w.document.open(); w.document.write(hT); w.document.close(); toast("Memorial aberto em outra aba: imprima ou salve em PDF (Ctrl+P).", "ok", 7000); }
      else { baixar(nomeArq() + "-memorial-estrutura-metalica.html", x.html, "text/html"); toast("Memorial baixado (.html).", "ok", 6000); }
      try { quadroEmissao(fxE, pendE, x); } catch (eQ) { if (global.console) global.console.error(eQ); }
    });
  }
  /* BACKLOG #59/#53 — o que BARRA a emissão do memorial, repetido na tela como cartões (o documento continua trazendo o texto, que é o
     lugar certo): cada fixação de escada pendente (fck → campo; reprovada → abrir a escada) e cada divergência do memorial. Só aparece
     se há algo a resolver; solução sem ação vira texto. */
  function quadroEmissao(fxE, pendE, x) {
    var P = PC(), EL = global.MetalEscadaLinhaUI; if (!P || !global.UI || !UI.modal || !x || !x.ok) return null;
    var probs = EL && EL.problemasFixacao ? EL.problemasFixacao(fxE) : [], jaDitos = arr(pendE).map(String);
    arr(x.avisos).filter(function (a) { return jaDitos.indexOf(String(a)) < 0; }).forEach(function (a) {
      var eq = /Equilíbrio do caso|Peso da lista/.test(a);
      probs.push({ tipo: "memorial-aviso", gravidade: "aviso", titulo: String(a), texto: "Divergência do memorial — não emita até resolver.",
        solucoes: [eq ? { id: "recalcular", texto: "Refazer o cálculo (passo 3)" } : { id: "sem-acao", texto: "o texto do motor ficou com valor indefinido: não emita e avise o suporte" }] });
    });
    if (!probs.length) return null;
    function acoes(sol) { return sol && sol.id === "recalcular" ? true : (EL && EL.acoesFixacao ? EL.acoesFixacao(sol) : false); }
    var bg = UI.modal("O que barra a emissão do memorial", P.lista(probs, { acoes: acoes, titulo: probs.length + " pendência(s) — o memorial saiu com o aviso \"não emitir\"", attrs: 'data-ml="emissao"' }), [{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
    P.ligar(bg, {
      corrigir: function (id, k) {
        var pr = probs[+k]; if (!pr) return;
        UI.fecharModal();
        if (id === "recalcular") { if (global.MetalCalcLivreUI) MetalCalcLivreUI.abrir(3); return; }
        if (EL && EL.corrigirFixacao) EL.corrigirFixacao(id, pr);
      },
      mostrar: function (ids) { UI.fecharModal(); var mo = P.mostrarNo3D(ids); toast(mo.selecionou ? ids.length + " peça(s) selecionada(s)" + (mo.enquadrou ? " e enquadrada(s)" : "") + "." : "O 3D não está disponível aqui.", mo.selecionou ? "ok" : "aviso", 6000); }
    });
    U.ultimaEmissao = probs;
    return probs;
  }
  /* RELATÓRIO POR TIPO DENTRO DO MEMORIAL: nós iguais viram um Tipo (js/acoliglote.js); a situação vem do motor, nunca é escrita aqui.
     Pura: sem AcoLigLote ou sem ligação com esforços, devolve o html como veio. */
  function secaoTiposLigacoes(html, ligs) {
    var LL = global.AcoLigLote; html = String(html == null ? "" : html);
    if (!LL || !LL.dimensionarTodas || !LL.relatorioHtml || !arr(ligs).length) return html;
    var itens = [];
    arr(ligs).forEach(function (l) {
      var info = (l && l.info) || {}; if (!info.tipologia) return;
      var no = String(l.titulo || l.id || ""), e = l.entrada || info.entrada;
      /* revisão 1.2.148: a ligação A CONFIRMAR, A DIMENSIONAR ou DESATUALIZADA (na ligação, na info ou no resultado) nunca sai PASSA no Tipo */
      var marca = l.aConfirmar || l.aDimensionar || l.desatualizada || info.aConfirmar || info.aDimensionar || (l.resultado && (l.resultado.aConfirmar || l.resultado.aDimensionar)) || null;
      if (e && arr(e.esforcos).length) { var ec = copia(e); if (marca && !ec.aConfirmar) ec.aConfirmar = String(marca); itens.push({ no: no, tipologia: info.tipologia, nome: info.nome || info.tipologia, entrada: ec, relacao: info.relacao || "", face: info.face || e.face || "" }); }
      else itens.push({ no: no, semOpcao: "sem esforços do cálculo" });
    });
    if (!itens.length) return html;
    var corpo = '<section id="ligacoes-por-tipo"><h2>Ligações por Tipo</h2><p>Nós iguais (mesma tipologia, perfis, aços e componentes) formam um Tipo; cada Tipo é verificado no nó de maior esforço e vale para todos os nós dele. A situação de cada Tipo é a do motor de cálculo.</p>' + LL.relatorioHtml(LL.dimensionarTodas(itens)) + "</section>";
    var i = html.lastIndexOf("</body>");
    return i < 0 ? html + corpo : html.slice(0, i) + corpo + html.slice(i);
  }
  /* MEMORIAL EM WORD: o mesmo html do memorial (U.ultimoHtml) passado pelo js/docx.js */
  function memorialDocx() {
    if (!lic("baixar o memorial em Word")) return false;
    if (!U.ultimoHtml) { toast("Gere o memorial primeiro.", "aviso"); return false; }
    if (!global.Docx || !Docx.deHtml) { toast("O gerador de Word não carregou (js/docx.js).", "erro"); return false; }
    var d; try { d = Docx.deHtml(U.ultimoHtml, { titulo: "Memorial — estrutura metálica" }); } catch (e) { toast("Memorial em Word: " + (e && e.message ? e.message : e), "erro", 9000); return false; }
    U.ultimoDocx = { bytes: d && d.bytes ? d.bytes.length : 0 };
    baixar(nomeArq() + "-memorial-estrutura-metalica.docx", d.bytes, "application/vnd.openxmlformats-officedocument.wordprocessingml.document");
    toast("Memorial baixado (.docx).", "ok", 6000); return true;
  }
  function cype() {
    if (!lic("exportar para o CYPE 3D")) return;
    var r = U.r, CY = global.AcoCype; if (!r || !r.ok || !CY) { toast("A exportação para o CYPE sai de um cálculo que fechou.", "aviso"); return; }
    if (barrarVelho()) return;
    var b = (nomeArq() + "-estrutura-cype3d").replace(/[^A-Za-z0-9_-]+/g, "_"), lista;
    try { lista = CY.arquivos(r, { base: b, arquivoIfc: b + ".ifc", obra: (obra() || {}).nome || "" }); } catch (e) { toast("CYPE: " + e.message, "erro", 9000); return; }
    U.ultimoCype = lista.map(function (x) { return x.nome; });
    if (global.BimBcf && BimBcf.zipEscrever) { var arqs = {}; lista.forEach(function (x) { arqs[x.nome] = x.conteudo; }); baixar(b + ".zip", BimBcf.zipEscrever(arqs), "application/zip"); }
    else lista.forEach(function (x) { baixar(x.nome, x.conteudo, x.tipo); });
    toast("Pacote para o CYPE 3D baixado: IFC analítico, texto da geometria e o roteiro com seções, cargas e combinações.", "ok", 8000);
  }

  /* ============================================================ API */
  var MetalCalcLivreUI = {
    localObra: localObra,   /* ANDAIME (E5.1): o local da obra (cadastro ou assistente do galpão) para o V0 do painel de traçado */
    /* #57 (2): o fck da fundação informado na tela (Bases dos pilares) — para a ligação analisada sem o resultado do cálculo */
    fckFundacao: function () { var e = estado(); return e && e.apoios ? e.apoios.fckFundacao : null; },
    abrir: function (passo) { estado(); garantir(); if (U.jd) { U.jd.focar(); } U.modo = "passos"; if (passo) U.passo = Math.max(1, Math.min(3, +passo)); lerModelo(); render(); return true; },
    /* PÓRTICOS M4 (14/10/2026, js/metalporticosui.js): a tipologia da biblioteca de pórticos manda o que ELA sabe — a base, as
       áreas de cobertura por água (as terças que recebem), o piso do mezanino, as cargas da ponte rolante, o fechamento de cada
       face do envoltório e as peças do pórtico (o cálculo fica só nelas) —, sem formulário. O local do vento e o terreno ficam
       como o engenheiro deixou. Devolve o estado. */
    preparar: function (d) {
      var e = estado(); d = d || {};
      if (d.apoios) e.apoios = copia(d.apoios);
      if (d.ligacoes) e.ligacoes = copia(d.ligacoes);
      migrar(e, { apoios: d.apoios || e.apoios, ligacoes: d.ligacoes || e.ligacoes });   /* #50/#51: o vigaPilar único da tipologia vira as duas direções; apoios sem basePadrao pegam o padrão */
      if (d.areas) e.areas = copia(d.areas);
      if (d.pontuais) e.pontuais = copia(d.pontuais);
      if (d.envoltorio) { var ev = e.envoltorio || copia(PADRAO.envoltorio); ev.situacao = d.envoltorio.situacao || ev.situacao || "livre"; ev.porChave = copia(d.envoltorio.porChave || {}); ev.cobertura = copia(d.envoltorio.cobertura || { tipo: "sem" }); e.envoltorio = ev; }
      if (d.vento) Object.keys(d.vento).forEach(function (k) { e.vento[k] = d.vento[k]; });
      e.portico = d.portico ? String(d.portico) : null; e.soSelecao = false;
      if (d.otimizar != null) e.otimizar = !!d.otimizar;
      U.r = null; salvar();
      return e;
    },
    calcular: function () { if (!lic("calcular a estrutura desenhada")) return false; estado(); garantir(); return calcular(); },
    calcularCorrigir: function () { if (!lic("calcular a estrutura desenhada")) return false; estado(); garantir(); return calcularCorrigir(); },
    /* a trava na função, para quem integra e para o teste */
    licenca: function (acao) { return lic(acao || "usar a função"); },
    resultado: function () { return U.r; },
    /* 21/11: o que o último "Calcular e corrigir" fez (a e2e lê) */
    autocorrecao: function () { var A = U.auto; return A ? { tempos: A.tempos || [], gravarMs: A.gravarMs, voltas: A.voltas, tempoMs: A.tempoMs, convergiu: A.convergiu, gravou: A.gravou, aplicadas: A.aplicadas.map(function (a) { return a.tipo + ": " + a.texto; }), pendencias: A.pendencias.map(function (p) { return p.titulo; }), relatorio: A.relatorio.slice() } : null; },
    convergindo: function () { return !!U.calculando || (U.convergirLig > 0 && arr(U.r && U.r.ligacoesDesatualizadas).some(function (q) { return q.ligDim; })); },
    /* LIGAÇÃO AO LANÇAR: o que o último cálculo fez com as ligações "a confirmar" (a e2e lê) */
    ligAuto: function () { return U.ligAuto || null; },
    /* VÍNCULOS: o resultado guardado é do modelo de antes? (o memorial das ligações e as e2e perguntam) */
    desatualizado: function () { return velho(); },
    estado: function () { return estado(); },
    fechar: fechar,
    destacar: destacarJanela, voltarJanela: voltarJanela, janela: function () { return U.jd || null; },
    tela: function () { return raiz() ? U.modo : null; },
    _avisosPranchasHtml: function (a) { return avisosPranchasHtml(arr(a)); },   /* só para os testes */
    _quadroEmissao: quadroEmissao,
    ultimas: function () { return { memorial: U.ultimoMemorial || null, cype: U.ultimoCype || null, ligacoes: U.ultimasLigacoes || null, html: U.ultimoHtml || null, pranchas: U.pranchas || null, dxf: U.ultimoDxf || null }; },
    envoltorio: function () { return U.env || null; },
    /* refaz as peças do fechamento escolhido (VEDAÇÃO) — a tela chama sozinha ao escolher; a e2e e o console chamam por aqui */
    vedacaoNoModelo: function () { estado(); return vedacaoNoModelo(); },
    pranchas: function () { estado(); garantir(); if (!U.r) { U.modo = "passos"; lerModelo(); render(); toast("Calcule primeiro: as pranchas saem do resultado.", "aviso"); return false; } pranchas(); return true; },
    /* BACKLOG #53: "Corrigir: Informar o fck da fundação" de outras telas (ligações A CONFIRMAR) — abre Dados e foca o campo */
    irParaFck: function () { estado(); garantir(); solucao("informar-fck", null); return true; },
    abrirResultado: function () { estado(); garantir(); if (!U.r) { U.modo = "passos"; lerModelo(); render(); return false; } U.modo = "resultado"; render(); return true; },
    memorial: function () { estado(); garantir(); if (!U.r || !U.r.ok) { U.modo = "passos"; lerModelo(); render(); toast("Calcule primeiro: o memorial sai do resultado.", "aviso"); return false; } U.modo = "resultado"; render(); memorial(); return true; },
    cype: function () { estado(); garantir(); if (!U.r || !U.r.ok) { U.modo = "passos"; lerModelo(); render(); toast("Calcule primeiro: o pacote do CYPE sai do resultado.", "aviso"); return false; } U.modo = "resultado"; render(); cype(); return true; },
    secaoTiposLigacoes: secaoTiposLigacoes,
    memorialDocx: memorialDocx,
    ultimoDocx: function () { return U.ultimoDocx || null; },
    /* 15/10/2026: o Resolver do mecanismo e o "Mostrar no 3D" (a e2e lê) */
    resolverEstado: function () { var Z = U.resolver; return Z ? { rodando: Z.rodando, proposta: Z.proposta || null, porque: Z.porque || "", testes: Z.testes.slice() } : null; },
    ultimoMostrar: function () { return U.ultimoMostrar || null; },
    entrada: entrada,
    /* #50/#51 (testes de Node): o padrão e a migração do estado salvo */
    _padrao: function () { return copia(PADRAO); },
    _msgPadrao: MSG_PADRAO, _padraoNovo: padraoNovo,
    _migrar: function (s) { var e = copia(PADRAO); if (s) Object.keys(s).forEach(function (k) { if (s[k] !== undefined) e[k] = copia(s[k]); }); return migrar(e, s); }
  };
  global.MetalCalcLivreUI = MetalCalcLivreUI;
  if (typeof module !== "undefined" && module.exports) module.exports = MetalCalcLivreUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
