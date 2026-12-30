/* =====================================================================
 * escautoui.js — a TELA de "Escadas e rampas" (Fase 6 das folhas nas normas, 29/12/2026). Fiação fina: a conta está em js/escauto.js.
 *
 * Fita: Arquitetura › Circulação › "Escadas e rampas" (comando esc-auto). A pessoa escolhe o modelo, clica o começo e a direção no 3D ou na planta, vê a
 * prévia com o quadro exigido × projeto e coloca. Tudo sai em UM lote: um Ctrl+Z tira a escada, o vão da laje, o guarda-corpo, o corrimão e o piso tátil.
 *
 * O clique vem do js/bim.js (ferramenta Escada): com EscadaAutoUI.armada() ele entrega o começo e o ângulo para ponto() em vez de criar a escada comum.
 * ⚠ Só armada pela janela desta tela: o botão Escada da fita desarma (js/bimarqui.js armar), senão a ferramenta comum pararia de criar escada.
 * ===================================================================== */
(function (global) {
  "use strict";
  function arr(v) { return Array.isArray(v) ? v : []; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function f2(v) { var x = Number(v); return isFinite(x) ? x.toFixed(2).replace(".", ",") : "—"; }
  function U() { return global.IncAcsUI && global.IncAcsUI._ui; }
  function A() { return global.EscadaAuto; }
  function status(t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); } catch (e) {} }
  var TIT = "Escadas e rampas", arqUI = null, armado = false;
  var esc0 = { modelo: "u", giro: "direita", largura: "", material: "", de: null, ate: null, desnivel: "0,60", inclinacao: "" }, onde = null, ultimo = null;

  function niveis() { try { return arr(arqUI && arqUI.niveis && arqUI.niveis()).slice().sort(function (a, b) { return a.elevacao - b.elevacao; }); } catch (e) { return []; } }
  function numero(t) { var v = parseFloat(String(t == null ? "" : t).replace(",", ".")); return isFinite(v) ? v : null; }
  /* o de/até: o nível ativo e o de cima; sem nível de cima, o pé-direito do ativo */
  function cotas() {
    var L = niveis(), at = arqUI && arqUI.nivelAtivo ? arqUI.nivelAtivo() : null, i, de = L.filter(function (n) { return String(n.id) === String(esc0.de); })[0] || at, ate = L.filter(function (n) { return String(n.id) === String(esc0.ate); })[0];
    if (!de) return { base: 0, topo: 2.88, nomeDe: "piso", nomeAte: "2,88 m" }; var b = Number(de.elevacao) || 0;
    if (!ate || ate.elevacao <= b + 0.3) for (i = 0, ate = null; i < L.length; i++) if (L[i].elevacao > b + 0.3) { ate = L[i]; break; }
    return { base: b, topo: ate ? Number(ate.elevacao) : b + (Number(de.peDireito) || 2.88), nivelId: String(de.id), nivelTopoId: ate ? String(ate.id) : null, nomeDe: de.nome, nomeAte: ate ? ate.nome : "pé-direito" };
  }
  function pedido(x) {
    var M = A().modelo(esc0.modelo), c = cotas(), o = { estado: U().estado(), avaliarFam: U().avaliar(), modelo: esc0.modelo, giro: esc0.giro, base: c.base, topo: c.topo, nivelId: c.nivelId, nivelTopoId: c.nivelTopoId };
    if (M.tipo !== "escada") { o.topo = c.base + (numero(esc0.desnivel) || 0); o.nivelTopoId = null; } if (numero(esc0.largura) > 0) o.largura = numero(esc0.largura); if (numero(esc0.inclinacao) > 0 && M.tipo === "rampa") o.inclinacao = numero(esc0.inclinacao); if (esc0.material) o.material = esc0.material;
    Object.keys(x || {}).forEach(function (k) { o[k] = x[k]; }); return o;
  }

  /* a miniatura de cada modelo sai do próprio motor, com uma escada de 2,88 m em um terreno vazio: nunca um desenho que não é o que será criado */
  var minis = {};
  function mini(M) {
    if (minis[M.id] != null) return minis[M.id]; var t = "";
    try { if (M.tipo === "escada" || M.tipo === "rampa") { var r = A().resolver({ estado: { caixas: [] }, modelo: M.id, x: 0, z: 0, ang: 0, giro: "direita", base: 0, topo: M.tipo === "escada" ? 2.88 : (M.soleira ? 0.06 : 0.5) }); if (r.peca) t = A().svg(r, null, true); } } catch (e) { t = ""; }
    if (!t) t = '<div style="height:74px;display:flex;align-items:center;justify-content:center;background:#fff;color:#51606f;font-size:12px">' + esc(M.id === "marinheiro" ? "vertical, com gaiola" : "peça pronta") + "</div>";
    return (minis[M.id] = t);
  }

  function abrir() {
    if (!U() || !A()) { status("Escadas e rampas não carregou. Recarregue a página."); return null; } if (U().trancou(TIT, ["civil"])) return null;
    armado = false; var st = U().estado(); if (!st) { status("O editor 3D não está aberto."); return null; }
    var M = A().modelo(esc0.modelo), L = niveis(), c = cotas(), gr = {}, h = "";
    A().MODELOS.forEach(function (m) { (gr[m.grupo] = gr[m.grupo] || []).push(m); });
    h += '<p style="margin:0 0 8px">Escolha o modelo, clique em <b>Marcar no desenho</b> e depois clique o <b>começo</b> e a <b>direção</b> da subida.</p>';
    Object.keys(gr).forEach(function (g) {
      h += '<h4 style="margin:10px 0 6px">' + esc(g) + '</h4><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(128px,1fr));gap:8px">' + gr[g].map(function (m) {
        var s = m.id === M.id; return '<button type="button" data-esc-mod="' + m.id + '" aria-pressed="' + s + '" style="text-align:left;cursor:pointer;border:2px solid ' + (s ? "var(--primary,#1f5fbf)" : "var(--border,#d5dae1)") + ';border-radius:10px;padding:6px;background:var(--surface,#fff);color:inherit">' + mini(m) + '<div style="font-weight:600;font-size:13px;margin-top:6px">' + esc(m.nome) + '</div><div style="font-size:12px;color:var(--muted,#51606f)">' + (m.rota ? "Rota acessível" : m.id === "marinheiro" ? "Acesso técnico" : "Não é rota acessível") + "</div></button>";
      }).join("") + "</div>";
    });
    function sel(k, rot, ops, v) { return '<label>' + esc(rot) + ' <select data-esc-op="' + k + '">' + ops.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (String(o[0]) === String(v == null ? "" : v) ? " selected" : "") + ">" + esc(o[1]) + "</option>"; }).join("") + "</select></label>"; }
    function txt(k, rot, v, dica) { return '<label>' + esc(rot) + ' <input type="text" inputmode="decimal" data-esc-op="' + k + '" value="' + esc(v) + '" placeholder="' + esc(dica) + '" style="width:74px"></label>'; }
    h += '<div style="display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;margin:14px 0 8px">';
    if (L.length) h += sel("de", M.tipo === "escada" ? "Do nível" : "No nível", L.map(function (n) { return [n.id, n.nome + " (" + f2(n.elevacao) + " m)"]; }), c.nivelId);
    if (M.tipo === "escada" && L.length > 1) h += sel("ate", "Até o nível", L.filter(function (n) { return n.elevacao > c.base + 0.3; }).map(function (n) { return [n.id, n.nome + " (" + f2(n.elevacao) + " m)"]; }), c.nivelTopoId);
    if (M.tipo === "rampa") h += txt("desnivel", "Desnível (m)", esc0.desnivel, "0,60") + txt("inclinacao", "Inclinação (%)", esc0.inclinacao, "8,33");
    if (M.tipo !== "familia" && M.tipo !== "comando") { h += txt("largura", "Largura (m)", esc0.largura, f2(M.largura || 1.2)) + sel("material", "Material", [["", "o do modelo"], ["concreto", "Concreto"], ["aco", "Aço"]].concat(M.tipo === "escada" ? [["madeira", "Madeira"]] : []), esc0.material); if (["reta", "retaP"].indexOf(M.forma) < 0) h += sel("giro", "Vira para a", [["direita", "Direita"], ["esquerda", "Esquerda"]], esc0.giro); }
    h += "</div>"; if (M.saida) h += "<p>" + esc(M.saida) + "</p>";
    h += '<p><button type="button" class="btn primary" data-esc-marcar>' + (M.tipo === "comando" ? "Abrir a ferramenta" : "Marcar no desenho") + "</button></p>";
    var ja = arr(st.caixas).filter(function (q) { var i = q && (q.escada || q.rampa); return i && i.par && i.par.modelo; });
    if (ja.length) h += '<h4 style="margin:14px 0 4px">Já no modelo</h4><ul style="margin:0 0 0 18px;padding:0">' + ja.map(function (q) { var i = q.escada || q.rampa, m = A().modelo(i.par.modelo); return "<li>" + esc(q.id + ": " + (m ? m.nome : "")) + ' <button type="button" class="btn ghost sm" data-esc-ver="' + esc(q.id) + '">Conferir ou trocar</button></li>'; }).join("") + "</ul>";
    var ov = U().janela(TIT, h); if (!ov) return h;
    function ler() { Array.prototype.slice.call(ov.querySelectorAll("[data-esc-op]")).forEach(function (i) { esc0[i.getAttribute("data-esc-op")] = i.value; }); }
    ov.addEventListener("change", function (e) { var t = e.target; if (!t || !t.getAttribute || !t.getAttribute("data-esc-op")) return; ler(); if (t.getAttribute("data-esc-op") === "de") { esc0.ate = null; abrir(); } });
    ov.addEventListener("click", function (e) {
      var t = e.target && e.target.closest ? e.target.closest("[data-esc-mod],[data-esc-marcar],[data-esc-ver]") : null; if (!t) return; ler();
      if (t.hasAttribute("data-esc-mod")) { esc0.modelo = t.getAttribute("data-esc-mod"); esc0.largura = ""; esc0.material = ""; abrir(); return; }
      if (t.hasAttribute("data-esc-ver")) { rever(t.getAttribute("data-esc-ver")); return; }
      marcar();
    });
    return h;
  }
  function marcar() {
    var M = A().modelo(esc0.modelo); onde = null; ultimo = null;
    if (M.tipo === "comando") { try { global.BimShell.executar(M.comando); } catch (e) { status("Abra a aba Estrutura metálica, painel Acessos, e escolha Marinheiro."); } return false; }
    try { global.BIM.selecionar([]); } catch (e1) {}   /* peça selecionada abre alças (contorno da laje) por cima do clique */
    if (!arqUI || !arqUI.armar("escada")) { status("O editor 3D não está aberto."); return false; }
    armado = true; try { if (global.JanelasFlut && global.JanelasFlut.minimizar) global.JanelasFlut.minimizar("inc-modal"); } catch (e2) {}
    status(M.nome + ": clique o começo e depois a direção da subida."); return true;
  }
  /* o js/bim.js entrega o começo e o ângulo. Direção quase reta (até 6°) vira reta; perto de uma parede paralela, a escada encosta nela */
  function ponto(p) {
    armado = false; try { if (global.BIM && global.BIM.editarArmar) global.BIM.editarArmar(null); } catch (e) {}
    var q = Math.PI / 2, k = Math.round(p.ang / q) * q; if (Math.abs(p.ang - k) < 0.105) p.ang = k;
    onde = { x: p.x, z: p.z, ang: p.ang }; var M = A().modelo(esc0.modelo); if (M.tipo !== "familia") { var pe = A().encostar(U().estado(), pedido(onde)); onde.x = pe.x; onde.z = pe.z; }
    return mostrar();
  }
  function rever(id) {
    var q = arr(U().estado().caixas).filter(function (c) { return String(c.id) === String(id); })[0], i = q && (q.escada || q.rampa); if (!i) return null; var p = i.par;
    esc0.modelo = p.modelo; esc0.giro = p.giro || "direita"; esc0.largura = f2(p.largura); esc0.material = p.material || ""; esc0.de = q.nivelBase || q.nivelId || null; esc0.ate = q.restricaoSuperior || null; if (q.rampa) { esc0.desnivel = String(p.desnivel).replace(".", ","); esc0.inclinacao = String(p.inclinacao || "").replace(".", ","); }
    onde = { x: p.x, z: p.z, ang: p.ang, id: String(id) }; return mostrar();
  }
  function tabela(L) {
    if (!L.length) return ""; return '<table class="tbl" style="width:100%;font-size:13px;border-collapse:collapse"><thead><tr>' + ["Item", "Exigido", "Projeto", "", "Fonte"].map(function (t) { return '<th style="text-align:left;padding:4px 6px;border-bottom:1px solid var(--border,#d5dae1)">' + t + "</th>"; }).join("") + "</tr></thead><tbody>" + L.map(function (q) {
      var s = q.ok === true ? ["#1e7a3c", "atende"] : q.ok === false ? ["#b3261e", "não atende"] : ["#8a5a00", /serve/.test(q.projeto) ? "informação" : "conferir"]; return "<tr>" + [q.item, q.exigido, q.projeto].map(function (t) { return '<td style="padding:4px 6px;border-bottom:1px solid var(--border,#eceff3)">' + esc(t) + "</td>"; }).join("") + '<td style="padding:4px 6px;border-bottom:1px solid var(--border,#eceff3);color:' + s[0] + ';font-weight:600;white-space:nowrap">' + s[1] + '</td><td style="padding:4px 6px;border-bottom:1px solid var(--border,#eceff3);font-size:12px">' + esc(q.fonte) + "</td></tr>";
    }).join("") + "</tbody></table>";
  }
  function lista(t, L) { return L && L.length ? '<h4 style="margin:12px 0 4px">' + esc(t) + '</h4><ul style="margin:0 0 0 18px;padding:0">' + L.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : ""; }
  function resumo(r) {
    var K = r.calc, c = r.peca; if (!c) return r.modelo.nome; if (c.escada) return K.n + " espelhos de " + (Math.round(K.e * 1000) / 10).toFixed(1).replace(".", ",") + " cm e piso de " + (Math.round(K.p * 1000) / 10).toFixed(1).replace(".", ",") + " cm, largura de " + f2(c.escada.par.largura) + " m, altura de " + f2(c.escada.par.desnivel) + " m";
    return K.segmentos + " segmento(s) de " + f2(K.comprimentoSegmento) + " m a " + f2(K.inclinacao) + "%, desnível de " + f2(c.rampa.par.desnivel) + " m, largura de " + f2(c.rampa.par.largura) + " m";
  }
  function mostrar() {
    var r = A().resolver(pedido(onde)); ultimo = r; var h = "", g = r.guardas || {};
    if (r.ok) {
      h += '<p style="margin:0 0 8px"><b>' + esc(r.modelo.nome) + ":</b> " + esc(resumo(r)) + ".</p>";
      if (r.peca) { var it = []; if (r.vaoArea) it.push("abre um vão de " + f2(r.vaoArea) + " m² na laje"); if (g.guarda) it.push(g.guarda + " trecho(s) de guarda-corpo"); if (g.corrimao) it.push(g.corrimao + " trecho(s) de corrimão na parede"); it.push("piso tátil no pé e no topo"); h += '<p style="margin:0 0 8px">Junto vai: ' + esc(it.join(", ")) + ".</p>"; }
    } else h += '<p style="margin:0 0 8px;color:#b3261e"><b>' + esc(r.motivo) + "</b></p>";
    h += r.peca ? A().svg(r, U().estado()) : "";
    if (!r.ok) {
      h += lista("O que falta", arr(r.faltam).slice(1).map(function (q) { return q.texto; })); var bt = "";
      if (r.sugestao) bt += '<button type="button" class="btn primary sm" data-esc-mover>' + esc(r.sugestao.texto) + "</button> "; arr(r.alternativas).forEach(function (a, i) { bt += '<button type="button" class="btn sm" data-esc-alt="' + i + '">' + esc(a.nome) + "</button> "; });
      h += bt ? '<h4 style="margin:12px 0 6px">Cabe assim</h4><div style="display:flex;flex-wrap:wrap;gap:8px">' + bt + "</div>" : "<p>Não achei posição a menos de 3 m nem outro modelo que caiba aqui. Escolha outro ponto.</p>";
    }
    h += '<div style="display:flex;flex-wrap:wrap;gap:8px;margin:12px 0">' + (r.ok ? '<button type="button" class="btn primary" data-esc-por>' + (onde.id ? "Trocar" : "Colocar") + "</button>" : "") + '<button type="button" class="btn" data-esc-virar>Virar para o outro lado</button><button type="button" class="btn" data-esc-modelos>Outro modelo</button><button type="button" class="btn ghost" data-esc-marcar>Marcar outro ponto</button></div>';
    h += tabela(arr(r.medidas)) + lista("Avisos", r.avisos) + (r.ok ? lista("Falta conferir", r.conferencia) : "");
    var ov = U().janela(TIT, h); if (!ov) return r;
    ov.addEventListener("click", function (e) {
      var t = e.target && e.target.closest ? e.target.closest("button") : null; if (!t) return;
      if (t.hasAttribute("data-esc-por")) colocar(); else if (t.hasAttribute("data-esc-virar")) { esc0.giro = esc0.giro === "direita" ? "esquerda" : "direita"; mostrar(); } else if (t.hasAttribute("data-esc-modelos")) abrir(); else if (t.hasAttribute("data-esc-marcar")) marcar();
      else if (t.hasAttribute("data-esc-mover")) { onde.x = r.sugestao.x; onde.z = r.sugestao.z; mostrar(); } else if (t.hasAttribute("data-esc-alt")) { var a = r.alternativas[+t.getAttribute("data-esc-alt")]; esc0.modelo = a.modelo; esc0.giro = a.giro; esc0.largura = ""; esc0.material = ""; mostrar(); }
    });
    return r;
  }
  /* ⚠ o modelo pode ter mudado com a janela aberta: recalcula e só coloca se o resultado ainda for o mesmo que a pessoa viu */
  function colocar() {
    if (!onde || !ultimo || !ultimo.ok) return false; var r = A().resolver(pedido(onde)); if (!r.ok || JSON.stringify(r.ops) !== JSON.stringify(ultimo.ops)) { status("O modelo mudou com a janela aberta: confira de novo."); mostrar(); return false; }
    var tinha = onde.id; if (!U().aplicar(r.lote, ["civil"])) { status("Não foi possível colocar a escada."); return false; } onde.id = r.id;
    status(r.modelo.nome + (tinha ? " trocada" : " colocada") + " (" + r.id + "). Ctrl+Z desfaz tudo de uma vez."); rever(r.peca ? r.id : null); if (!r.peca) abrir(); return true;
  }

  var EscadaAutoUI = {
    registrar: function (reg, ui) {
      var R = global.BimRibbon; arqUI = ui || arqUI; if (!R || !reg || !A()) return false;
      R.acrescentar("arquitetura", "Arquitetura", "Circulação", [{ id: "esc-auto", rotulo: "Escadas e\nrampas", icone: "varinha", grande: true, dica: "Escolha entre 21 modelos, clique o começo e a direção: o programa calcula os degraus, abre a laje, põe patamar, guarda-corpo, corrimão duplo e piso tátil, e diz quanto falta quando não cabe" }, { id: "esc-folhas", rotulo: "Folhas de\nescadas", icone: "prancha", grande: true, dica: "Gera a folha de cada escada e rampa do modelo: plantas, cortes, guarda-corpo, corrimão, degrau, perspectiva, quadro exigido x projeto e quantitativo" }]);
      reg["esc-auto"] = function () { abrir(); return true; };
      reg["esc-folhas"] = function () { if (U() && U().trancou("Folhas de escadas", ["civil"])) return true; if (global.ArqPranchasUI && global.ArqPranchasUI.abrir) global.ArqPranchasUI.abrir(null, "escadas"); return true; }; return true;
    },
    abrir: abrir, marcar: marcar, armada: function () { return armado; }, soltar: function () { armado = false; }, ponto: ponto, rever: rever, colocar: colocar, escolher: function (o) { Object.keys(o || {}).forEach(function (k) { esc0[k] = o[k]; }); }, resultado: function () { return ultimo; }
  };
  global.EscadaAutoUI = EscadaAutoUI;
  if (typeof module !== "undefined" && module.exports) module.exports = EscadaAutoUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
