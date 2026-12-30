/* =====================================================================
 * projlegalui.js — a TELA do painel "Projeto Legal e Segurança" (29/12/2026). Fiação fina: a conferência é do js/projlegal.js; as folhas são as mesmas de "Gerar pranchas".
 *
 * Fita: Analisar e Folhas (comando proj-legal). Quatro cartões: Prefeitura, Bombeiro, Acessibilidade e Folhas. Em cada um o estado, "Conferir" e "Gerar tudo".
 * Cada problema traz Corrigir (quando o programa sabe corrigir), Mostrar no 3D e Por quê (a norma e o item). O detalhe técnico nasce fechado.
 *
 * ⚠ CONFERIR E GERAR NÃO MEXEM NO MODELO. Só o botão Corrigir muda, num lote com um Ctrl+Z.
 * ⚠ A conferência vale para o modelo de quando foi feita: se o modelo mudou depois, o cartão diz "o modelo mudou" e não repete o estado antigo.
 * ⚠ Desligar um cartão (cada obra) só esconde a conferência e a geração. As folhas, as peças e os dados continuam guardados.
 * ===================================================================== */
(function (global) {
  "use strict";
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function esc(s) { return txt(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function U() { return global.IncAcsUI && global.IncAcsUI._ui; }
  function PL() { return global.ProjLegal; }
  function AP() { return global.ArqPranchasUI; }
  function status(t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); } catch (e) {} }
  function toast(t, k) { try { if (global.UI && global.UI.toast) global.UI.toast(t, k || "info"); } catch (e) {} }
  var TIT = "Projeto Legal e Segurança", CH = "raerp:bim:projlegal", DISC = ["civil", "hidraulica", "eletrica"], MAX = 6;
  var ROT = { pronto: ["Pronto", "#1f8a4c"], faltando: ["Faltando", "#b26a00"], erro: ["Erro", "#c62828"], fora: ["Não se aplica", "#5b6b7a"], novo: ["Não conferido", "#5b6b7a"], mudou: ["Mudou", "#b26a00"], conferindo: ["Conferindo…", "#1f6fd1"], desligado: ["Desligado", "#5b6b7a"] };
  var NIV = { erro: "Corrigir", falta: "Falta", aviso: "Melhorar", conferir: "Conferir com o responsável técnico" }, COR = { erro: "#c62828", falta: "#b26a00", aviso: "#1f6fd1", conferir: "#5b6b7a" };
  var S = { obra: null, cartoes: {}, aberto: null, todos: {}, ocupado: false };

  function obraKey() { try { var G = global.Gestao; return G && G._bimSel ? String(G._bimSel) : "geral"; } catch (e) { return "geral"; } }
  function ler() { try { var t = JSON.parse(global.localStorage.getItem(CH) || "{}") || {}; return t[obraKey()] || {}; } catch (e) { return {}; } }
  function gravar(o) { try { var t = JSON.parse(global.localStorage.getItem(CH) || "{}") || {}; t[obraKey()] = o; global.localStorage.setItem(CH, JSON.stringify(t)); } catch (e) {} }
  function marca() { try { var o = global.BIM.editarOps(); return o.length + "|" + JSON.stringify(o[o.length - 1] || null).slice(0, 300) + "|" + JSON.stringify(global.IncAcsUI.lerDados()); } catch (e) { return ""; } }
  function registros() { try { return global.BimFolhaUI && global.BimFolhaUI.registros ? arr(global.BimFolhaUI.registros()) : []; } catch (e) { return []; } }
  function geos() {
    var P = global.Prancha, L = []; L.geradas = 0; if (!P || !P.geometriaDe) return L;
    registros().forEach(function (pr) { arr(pr && pr.folhas).forEach(function (f, i) { if (f.imagemInteira) { L.geradas++; return; } /* folha gerada tem margem e selo próprios (prefeitura, Bombeiro): só é contada */ try { L.push({ id: f.id, nome: txt(f.codigo || f.nome || f.titulo || i + 1), geo: P.geometriaDe(pr, f) }); } catch (e) {} }); }); return L;
  }
  /* tudo o que a conferência precisa, lido na hora */
  function contexto() {
    var A = AP(), I = A && A._int, ctx = I ? I.ctxAtual() : null; if (!ctx || !ctx.modelo || !ctx.modelo.estado) return null;
    var cfg = I.lerMemoria(ctx.obraKey) || {}, ec = {}; try { ec = global.EsqAutoUI && global.EsqAutoUI.contexto ? global.EsqAutoUI.contexto() : {}; } catch (e) {}
    var IE = global.IncEstados, uf = (cfg.bombeiro && cfg.bombeiro.uf) || (IE ? IE.ufDe(ctx.obra) : "") || "MG", regs = registros();
    function cfgDe(jogo) { var q = {}, k; for (k in cfg) if (Object.prototype.hasOwnProperty.call(cfg, k)) q[k] = cfg[k]; q.jogo = jogo; if (jogo === "bombeiro") { var b = {}; for (k in (cfg.bombeiro || {})) b[k] = cfg.bombeiro[k]; b.uf = uf; q.bombeiro = b; } return q; }
    var FL = geos(); return { ctx: ctx, cfg: cfg, cfgDe: cfgDe, modelo: { estado: ctx.modelo.estado, ops: ctx.modelo.ops, avaliarFam: ctx.modelo.avaliarFam }, dados: global.IncAcsUI.lerDados(), uf: uf, municipio: ec.municipio, uso: ec.uso, prefeitura: cfg.legal && cfg.legal.prefeitura, folhas: FL, geradas: FL.geradas,
      temFolhaBombeiro: cfg.jogo === "bombeiro" && regs.some(function (r) { return r && r.origem === "arq"; }),
      gerar: function (jogo) { return global.ArqPranchas.gerar(ctx.modelo, I.opcoesDe(ctx, global.ArqPranchas.normalizarConfig(cfgDe(jogo)))); } };
  }

  /* ------------------------------------------------------------ a tela */
  function estadoDe(id) { var c = S.cartoes[id]; if (ler()[id] === false) return "desligado"; if (!c) return "novo"; if (c.conferindo) return "conferindo"; return c.marca !== marca() ? "mudou" : c.r.estado; }
  function selo(e) { return '<span data-pl-estado="' + e + '" style="display:inline-block;border-radius:10px;padding:1px 9px;font-size:11.5px;font-weight:600;color:#fff;background:' + ROT[e][1] + '">' + ROT[e][0] + "</span>"; }
  function problema(id, p, i) {
    var sol = arr(p.solucoes), faz = sol.filter(function (s) { return arr(s.ops).length || s.dados; }), dica = sol.filter(function (s) { return !(arr(s.ops).length || s.dados); });
    var pq = (p.porque ? "<div>" + esc(p.fonte ? p.porque.replace(" (" + p.fonte + ")", "") : p.porque) + "</div>" : "") + (p.fonte ? "<div><b>Norma e item:</b> " + esc(p.fonte) + (p.grau ? " · " + esc(p.grau) : "") + "</div>" : "") + dica.map(function (s) { return "<div>" + esc(s.texto) + "</div>"; }).join("");
    var TELA = { dados: "Escolher a ocupação", legal: "Preencher", bombeiro: "Preencher", "p11-divisa": "Desenhar a divisa", "acs-banheiro": "Montar o banheiro acessível", "inc-lancar": "Colocar no modelo", "inc-alarme": "Colocar no modelo", acessibilidade: "Preencher", executivo: "Abrir" };
    return '<li data-pl-prob="' + id + ":" + i + '" style="list-style:none;border-left:3px solid ' + COR[p.nivel] + ';padding:5px 0 5px 10px;margin:6px 0"><div>' + esc(p.titulo) + '</div><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:4px">' +
      faz.map(function (s) { return '<button type="button" class="btn sm primary" data-pl-corrigir="' + esc(s.id) + '" title="' + esc(s.muda || s.texto) + '">Corrigir' + (faz.length > 1 || s.texto ? ": " + esc(s.texto) : "") + "</button>"; }).join("") + (!faz.length && p.tela ? '<button type="button" class="btn sm primary" data-pl-tela="' + esc(p.tela) + '">' + (TELA[p.tela] || "Abrir") + "</button>" : "") + (p.folha ? '<button type="button" class="btn sm" data-pl-folha="' + esc(p.folha) + '">Abrir a folha</button>' : "") +
      (p.ids.length ? '<button type="button" class="btn sm" data-pl-ver>Mostrar no 3D</button>' : "") + "</div>" + (pq ? '<details style="margin-top:3px;font-size:12.5px"><summary>Por quê</summary>' + pq + "</details>" : "") + "</li>";
  }
  function detalhe(id, c) {
    var r = c.r, h = ""; ["erro", "falta", "aviso", "conferir"].forEach(function (nv) {
      var L = r.problemas.map(function (p, i) { return [p, i]; }).filter(function (q) { return q[0].nivel === nv; }); if (!L.length) return; var k = id + ":" + nv, tudo = S.todos[k], M = tudo ? L : L.slice(0, MAX);
      var corpo = '<ul style="margin:0;padding:0">' + M.map(function (q) { return problema(id, q[0], q[1]); }).join("") + "</ul>" + (L.length > M.length ? '<button type="button" class="btn ghost sm" data-pl-todos="' + k + '">Mostrar mais ' + (L.length - M.length) + "</button>" : "");
      h += nv === "conferir" ? "<details><summary>" + NIV[nv] + " (" + L.length + ")</summary>" + corpo + "</details>" : '<div style="font-weight:600;margin-top:8px;color:' + COR[nv] + '">' + NIV[nv] + " (" + L.length + ")</div>" + corpo;
    });
    return h || "<p>Nada a corrigir.</p>";
  }
  function cinco(X) {
    var c = S.cartoes.bombeiro, P = PL().passos(X, c && c.r && estadoDe("bombeiro") !== "mudou" ? c.r : null);
    return '<div style="font-weight:600;margin-top:12px">Bombeiro em 5 passos</div><ol data-pl-passos style="margin:6px 0 0;padding:0;list-style:none;display:flex;flex-wrap:wrap;gap:6px">' + P.map(function (p, i) { return '<li><button type="button" class="btn sm" data-pl-passo="' + p.cmd + '" title="' + esc(p.dica) + '" ><b style="color:' + (p.feito ? "#1f8a4c" : "#5b6b7a") + '">' + (p.feito ? "✓" : i + 1) + "</b> " + esc(p.nome) + "</button></li>"; }).join("") + "</ol>";
  }
  function html(X) {
    var lig = ler(), lista = "", h = '<div data-pl="tela"><div style="display:flex;gap:12px;align-items:center;justify-content:space-between;margin-bottom:10px"><span>Confere a obra e gera as folhas de cada órgão. Conferir e gerar não mudam o modelo.</span><button type="button" class="btn primary" style="white-space:nowrap" data-pl-tudo>Conferir tudo</button></div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px">';
    PL().CARTOES.forEach(function (C) {
      var e = estadoDe(C.id), c = S.cartoes[C.id], off = e === "desligado", ab = S.aberto === C.id && c && c.r && !c.conferindo && !off, n = c && c.r && e !== "mudou" && e !== "conferindo" ? c.r.resumo : e === "mudou" ? "O modelo ou os dados mudaram: confira de novo" : e === "novo" ? "Clique em Conferir" : "";
      h += '<section data-pl-cartao="' + C.id + '" style="border:1px solid var(--border,#d5dae1);border-radius:10px;padding:12px;' + (ab ? "outline:2px solid #1f6fd1;" : "") + (off ? "opacity:.6" : "") + '"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b style="font-size:15px">' + C.nome + "</b>" + selo(e) + '</div><div style="margin:6px 0;min-height:18px">' + esc(off ? "Os dados continuam guardados" : n) + "</div>" +
        (off ? '<button type="button" class="btn sm" data-pl-ligar="' + C.id + '">Ligar</button>' : '<div style="display:flex;flex-wrap:wrap;gap:6px"><button type="button" class="btn sm primary" data-pl-conferir="' + C.id + '">Conferir</button><button type="button" class="btn sm" data-pl-gerar="' + C.id + '"' + (e === "fora" ? " disabled" : "") + ">Gerar tudo</button>" + (c && c.r && c.r.problemas.length && !c.conferindo ? '<button type="button" class="btn ghost sm" data-pl-abrir="' + C.id + '" aria-expanded="' + !!ab + '">' + (ab ? "Fechar" : "Ver a lista") + "</button>" : "") + "</div>") +
        "</section>"; if (ab) lista = '<section data-pl-lista="' + C.id + '" style="margin-top:12px"><b style="font-size:15px">' + C.nome + ": o que a conferência achou</b>" + detalhe(C.id, c) + "</section>";
    });
    var eb = estadoDe("bombeiro"); if (eb !== "desligado" && eb !== "fora") lista = cinco(X) + lista;
    return h + '</div>' + lista + '<details style="margin-top:12px"><summary>Ligar e desligar nesta obra</summary>' + PL().CARTOES.map(function (C) { return '<label style="display:block;margin:3px 0"><input type="checkbox" data-pl-chave="' + C.id + '"' + (lig[C.id] === false ? "" : " checked") + "> " + C.nome + "</label>"; }).join("") + '<div class="muted" style="font-size:12px">Desligar esconde a conferência e a geração. Não apaga peça, folha nem dado.</div></details></div>';
  }
  function caixa() { return typeof document === "undefined" ? null : document.querySelector('[data-pl="tela"]'); }
  function pintar(X) { var c = caixa(); if (!c) return; var d = document.createElement("div"); d.innerHTML = html(X || contexto()); c.parentNode.replaceChild(d.firstChild, c); }

  function abrir(id) {
    if (!U() || !PL() || !AP()) { status("O painel não carregou. Recarregue a página."); return false; } if (S.obra !== obraKey()) S = { obra: obraKey(), cartoes: {}, aberto: null, todos: {}, ocupado: false };
    var X = contexto(); if (!X) { U().janela(TIT, "<p>Abra o modelo da obra no 3D e volte aqui.</p>"); return false; } if (id) S.aberto = id;
    var ov = U().janela(TIT, html(X)); if (!ov) return false; if (!ov._pl) { ov._pl = true; ov.addEventListener("click", clique); ov.addEventListener("change", function (e) { var k = e.target && e.target.getAttribute && e.target.getAttribute("data-pl-chave"); if (k) { var l = ler(); l[k] = !!e.target.checked; gravar(l); pintar(); } }); } return true;
  }
  /* um cartão por vez, com respiro entre eles: a tela mostra "Conferindo…" antes de o cálculo prender o navegador */
  function conferir(ids, fim) {
    if (S.ocupado) return; ids = ids.filter(function (i) { return ler()[i] !== false; }); if (!ids.length) { if (fim) fim(); return; } S.ocupado = true; ids.forEach(function (i) { S.cartoes[i] = { conferindo: true }; }); pintar(); var minha = S;
    (function prox(k) {
      setTimeout(function () {
        if (S !== minha || S.obra !== obraKey()) { minha.ocupado = false; return; }   /* trocou de obra no meio: o resultado não é desta */
        var m = marca(), X = contexto(), r = null; try { r = PL().conferir(ids[k], X); } catch (e) { r = { id: ids[k], estado: "faltando", contagem: {}, resumo: "A conferência parou", problemas: [{ nivel: "falta", titulo: "A conferência parou: " + txt(e && e.message), porque: "", fonte: "", ids: [], solucoes: [] }], folhas: 0 }; }
        S.cartoes[ids[k]] = { r: r, marca: m }; if (k + 1 < ids.length) { pintar(X); prox(k + 1); return; } S.ocupado = false; if (ids.length === 1 && r.problemas.length) S.aberto = ids[0]; pintar(X); if (fim) fim();
      }, 30);
    })(0);
  }
  function gerar(id) {
    var C = PL().CARTOES.filter(function (q) { return q.id === id; })[0], X = contexto(), c = S.cartoes[id]; if (!C || !X) return;
    if (id === "bombeiro" && !txt(X.dados.divisao)) { global.IncAcsUI.dados(); return; } if (id === "prefeitura" && !X.prefeitura) { AP().abrir(null, "legal"); return; }
    /* DWG só no programa instalado: pergunta antes, para não prometer um arquivo que não vem */
    Promise.resolve(AP().sondarDwg ? AP().sondarDwg() : null).then(function (d) { return !!(d && d.disponivel); }, function () { return false; }).then(function (dwg) { gerarJa(C, X, c, dwg); });
  }
  function gerarJa(C, X, c, dwg) {
    var id = C.id, erros = c && c.r && c.marca === marca() ? c.r.contagem.erro : 0, r = null; try { r = AP().gerar(X.ctx, X.cfgDe(C.jogo), { pdf: true, dxf: true, dwg: dwg, abas: true }); } catch (e) { r = { ok: false, avisos: [txt(e && e.message)] }; }
    if (!r || !r.ok) { if (r && r.cancelado) return; toast("Não gerou: " + arr(r && r.avisos).join(" "), "aviso"); return; }
    toast(C.nome + ": " + r.folhas.length + (r.folhas.length === 1 ? " folha gerada. " : " folhas geradas. ") + arr(r.arquivos).join(", ") + (erros ? " Ainda há " + erros + (erros === 1 ? " erro" : " erros") + " na conferência: corrija antes de protocolar." : ""), erros ? "aviso" : "ok"); pintar();
    if (AP().abrirResultado) AP().abrirResultado(X.ctx, X.cfgDe(C.jogo), r);
  }
  function clique(e) {
    var t = e.target; function q(a) { var n = t && t.closest ? t.closest("[" + a + "]") : null; return n ? (n.getAttribute(a) || "sim") : null; } var v, LI, P;
    if (q("data-pl-tudo")) { conferir(PL().CARTOES.map(function (c) { return c.id; })); return; } if ((v = q("data-pl-conferir"))) { conferir([v]); return; } if ((v = q("data-pl-gerar"))) { gerar(v); return; }
    if ((v = q("data-pl-abrir"))) { S.aberto = S.aberto === v ? null : v; pintar(); return; } if ((v = q("data-pl-todos"))) { S.todos[v] = true; pintar(); return; } if ((v = q("data-pl-ligar"))) { var l = ler(); l[v] = true; gravar(l); pintar(); return; }
    if ((v = q("data-pl-passo"))) { if (v === "conferir") conferir(["bombeiro"]); else if (v === "gerar") gerar("bombeiro"); else if (global.BimShell && global.BimShell.executar) global.BimShell.executar(v); return; }
    if ((v = q("data-pl-tela"))) { if (v === "dados") global.IncAcsUI.dados(); else if (/-/.test(v)) global.BimShell.executar(v); else AP().abrir(null, v); return; } if ((v = q("data-pl-folha"))) { if (global.BimFolhaUI) global.BimFolhaUI.abrir(v); return; }
    LI = t && t.closest ? t.closest("[data-pl-prob]") : null; if (!LI) return; v = LI.getAttribute("data-pl-prob").split(":"); P = S.cartoes[v[0]] && S.cartoes[v[0]].r && S.cartoes[v[0]].r.problemas[+v[1]]; if (!P) return;
    if (q("data-pl-ver")) { if (global.ProblemaCard) global.ProblemaCard.mostrarNo3D(P.ids, "proj-legal"); return; }
    var sid = q("data-pl-corrigir"); if (!sid) return; var s = P.solucoes.filter(function (z) { return z.id === sid; })[0]; if (!s) return;
    /* ⚠ a correção foi calculada para o modelo da conferência: se ele mudou, confere de novo em vez de aplicar peça em lugar velho */
    if (S.cartoes[v[0]].marca !== marca()) { status("O modelo mudou: conferi de novo antes de corrigir."); conferir([v[0]]); return; }
    if (s.dados) { global.IncAcsUI.gravarDados(global.IncAuto.aplicarDados(global.IncAcsUI.lerDados(), s)); status("Corrigido: " + s.texto + ". Muda de volta em Dados da edificação."); conferir([v[0]]); return; }
    if (U().aplicar({ op: "lote", id: "proj-legal-" + Date.now().toString(36), origem: "proj-legal", pedido: "Corrigir: " + s.texto, ops: s.ops }, DISC)) { status("Corrigido: " + s.texto + ". Ctrl+Z desfaz."); conferir([v[0]]); }
  }

  var ProjLegalUI = {
    registrar: function (reg) {
      var R = global.BimRibbon; if (!R || !reg || !PL()) return false;
      R.acrescentar("analisar", "Analisar", "Incêndio e acessibilidade", [{ id: "proj-legal", rotulo: "Projeto Legal\ne Segurança", icone: "prancha", grande: true, dica: "Prefeitura, Bombeiro, Acessibilidade e Folhas num painel só: confere, mostra o que corrigir e gera as folhas de cada órgão" }]);
      reg["proj-legal"] = function () { abrir(); return true; }; return true;
    },
    abrir: abrir, conferir: conferir, gerar: gerar, _S: function () { return S; }, _int: { html: html, detalhe: detalhe, contexto: contexto }
  };
  global.ProjLegalUI = ProjLegalUI;
  if (typeof module !== "undefined" && module.exports) module.exports = ProjLegalUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
