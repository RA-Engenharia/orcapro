/* =====================================================================
 * exaustui.js — a TELA do exaustor de banheiro (Fase 7 das folhas nas normas, 29/12/2026). Fiação fina: a conta está em js/exaustauto.js.
 *
 * Fita: Instalações › Ventilação › "Exaustor de banheiro" (comando exa-auto): lista os banheiros, mostra o caminho do duto em planta e coloca.
 * SOZINHO: js/bim.js chama ExaustUI.aoMudar(estado) depois de cada mudança do modelo. Banheiro novo, ou mudado, que ficou sem janela para fora ganha o exaustor num
 * lote só, com aviso na tela e botão Desfazer. Se depois entrar uma janela que serve, a tela PERGUNTA se tira o exaustor.
 *
 * ⚠ PROJETO ANTIGO ABRE IGUAL. A primeira leitura de um modelo só anota os banheiros que já existem; nada é colocado por abrir. Só mudança feita NESTA sessão, em
 *   banheiro que mudou de forma ou de abertura, dispara o lançamento. Trocar de obra ou abrir outro arquivo anota tudo de novo.
 * ⚠ CTRL+Z VALE. Banheiro já tentado com a mesma forma não é tentado outra vez: sem isso, desfazer traria o exaustor de volta na hora.
 * ⚠ A chave "Colocar sozinho" desliga o automático sem apagar nada; o comando continua funcionando.
 * ===================================================================== */
(function (global) {
  "use strict";
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function esc(s) { return txt(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function U() { return global.IncAcsUI && global.IncAcsUI._ui; }
  function X() { return global.ExaustAuto; }
  function status(t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); } catch (e) {} }
  var TIT = "Exaustor de banheiro", DISC = ["civil", "hidraulica"], CH = "raerp:bim:exaustor", ESPERA = 900;
  function obra() { try { var G = global.Gestao; return G && G._bimSel ? String(G._bimSel) : "geral"; } catch (e) { return "geral"; } }
  function ler() { try { return JSON.parse(global.localStorage.getItem(CH) || "{}") || {}; } catch (e) { return {}; } }
  function gravar(o) { try { global.localStorage.setItem(CH, JSON.stringify(o)); } catch (e) {} }
  function codigo() { try { var E = global.EsqAutoUI; return E && E.contexto ? E.contexto() : {}; } catch (e) { return {}; } }
  function pedido(st, id) { var p = ler(), c = codigo(); return { estado: st, avaliarFam: U().avaliar(), ambienteId: id, tipo: p.tipo || "auto", acionamento: p.acionamento || "luz", tensao: p.tensao || 127, destino: p.destino || "auto", entrada: p.entrada || "grelha", municipio: c.municipio }; }
  function lista(t, L) { return arr(L).length ? '<h4 style="margin:10px 0 4px">' + esc(t) + '</h4><ul style="margin:0 0 0 18px;padding:0">' + L.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : ""; }

  var sel = null;
  function abrir(id) {
    if (!U() || !X()) { status("O exaustor não carregou. Recarregue a página."); return null; } if (U().trancou(TIT, DISC)) return null; var st = U().estado(); if (!st) { status("O editor 3D não está aberto."); return null; }
    var bs = X().varrer({ estado: st, avaliarFam: U().avaliar() }), p = ler();
    if (!bs.length) { U().janela(TIT, "<p>Não achei nenhum banheiro com nome no modelo. Use o comando <b>Ambiente</b>, clique dentro do cômodo e dê o nome \"Banheiro\". Depois volte aqui.</p>"); return null; }
    if (id) sel = String(id); if (!bs.some(function (b) { return b.id === sel; })) sel = (bs.filter(function (b) { return b.falta; })[0] || bs[0]).id;
    var b = bs.filter(function (q) { return q.id === sel; })[0], r = X().resolver(pedido(st, sel)), faltam = bs.filter(function (q) { return q.falta; });
    function cmp(k, rot, ops, v) { return "<label>" + esc(rot) + ' <select data-exa="' + k + '">' + ops.map(function (q) { return '<option value="' + esc(q[0]) + '"' + (txt(q[0]) === txt(v) ? " selected" : "") + ">" + esc(q[1]) + "</option>"; }).join("") + "</select></label>"; }
    function sit(q) { return q.temJanela ? (q.nossos.length ? "tem janela e exaustor" : "tem janela") : q.exaustor.length ? "com exaustor" : "sem janela"; }
    var h = '<div style="display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;margin-bottom:10px">' + cmp("comodo", "Cômodo", bs.map(function (q) { return [q.id, q.nome + " (" + sit(q) + ")"]; }), sel) +
      cmp("tipo", "Aparelho", [["auto", "o programa escolhe"], ["parede", "na parede"], ["teto", "no forro"], ["luminaria", "no forro, com luminária"], ["linha", "em linha, dentro do forro"]], p.tipo || "auto") + cmp("destino", "Sai por", [["auto", "o caminho mais curto"], ["fachada", "fachada"], ["cobertura", "cobertura"], ["shaft", "shaft"]], p.destino || "auto") +
      cmp("acionamento", "Liga", [["luz", "com a luz"], ["tempo", "com a luz e desliga depois"], ["sempre", "sempre ligado"]], p.acionamento || "luz") + cmp("tensao", "Tensão", [["127", "127 V"], ["220", "220 V"]], p.tensao || 127) + cmp("entrada", "Entrada de ar", [["grelha", "grelha na porta"], ["vao", "vão embaixo da porta"]], p.entrada || "grelha") + "</div>";
    if (!r.ok) h += '<p data-exa-motivo><b>' + esc(r.motivo) + "</b></p>" + (r.conflitos.length ? '<button type="button" class="btn sm" data-exa-ver>Mostrar no 3D onde bate</button>' : "");
    else {
      h += '<div style="display:flex;flex-wrap:wrap;gap:16px"><div style="width:230px">' + X().svg(r, 230) + '<div style="font-size:12px;color:var(--muted,#51606f)">Verde: exaustor. Vermelho: por onde o ar sai. Azul: o ar que entra pela porta.</div></div><div style="flex:1;min-width:240px"><div style="font-weight:600;margin-bottom:4px">' + esc(r.equipamento.nome) + "</div>" +
        '<table class="tbl" style="width:100%;border-collapse:collapse"><tbody>' + r.medidas.map(function (m) { return "<tr><td>" + esc(m.texto) + "</td><td><b>" + esc(m.valor) + "</b></td></tr>"; }).join("") + "</tbody></table>" + (r.equipamento.link ? '<p style="margin:6px 0"><a href="' + esc(r.equipamento.link) + '" target="_blank" rel="noopener">Ficha do fabricante</a></p>' : "") +
        '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px"><button type="button" class="btn primary sm" data-exa-usar' + (r.lote ? "" : " disabled") + ">" + (r.lote ? (b.nossos.length ? "Atualizar" : "Colocar") : "Já está assim") + "</button>" + (faltam.length > 1 ? '<button type="button" class="btn sm" data-exa-todos>Colocar nos ' + faltam.length + " sem janela</button>" : "") + (b.nossos.length ? '<button type="button" class="btn sm" data-exa-tirar>Tirar</button><button type="button" class="btn sm" data-exa-ver>Mostrar no 3D</button>' : "") + "</div></div></div>" +
        lista("Avisos", r.avisos) + '<details style="margin-top:8px"><summary>Peças e de onde vem cada número</summary>' + lista("Peças", r.itens.map(function (i) { return i.nome + (i.fonte ? " (" + i.fonte + ")" : ""); })) + lista("Medidas", r.medidas.map(function (m) { return m.texto + ": " + m.valor + " (" + m.fonte + ")"; })) + "</details>";
    }
    h += '<label style="display:block;margin-top:12px"><input type="checkbox" data-exa="sozinho"' + (p.sozinho === false ? "" : " checked") + "> Colocar sozinho quando eu fizer um banheiro sem janela</label>";
    var ov = U().janela(TIT, h); if (!ov) return r;
    ov.addEventListener("change", function (e) { var t = e.target, k = t && t.getAttribute && t.getAttribute("data-exa"); if (!k) return; if (k === "comodo") { abrir(t.value); return; } var q = ler(); q[k] = k === "sozinho" ? !!t.checked : t.value; gravar(q); if (k !== "sozinho") abrir(sel); });
    ov.addEventListener("click", function (e) {
      function tem(s) { return e.target && e.target.closest && e.target.closest(s); }
      if (tem("[data-exa-usar]")) {
        /* ⚠ o modelo pode ter mudado com a janela aberta: recalcula e lança o que vale AGORA */
        var r2 = X().resolver(pedido(U().estado(), sel)); if (!r2.ok || !r2.lote) { abrir(sel); return; } if (U().aplicar(r2.lote, DISC)) status("Exaustor colocado em " + r2.ambiente.nome + ". Ctrl+Z desfaz tudo de uma vez."); abrir(sel);
      } else if (tem("[data-exa-todos]")) {
        /* um lote para todos: um Ctrl+Z só. Cada banheiro é calculado no modelo de agora (as peças de um não atrapalham o outro: ids por cômodo) */
        var s2 = U().estado(), ops = [], nao = []; faltam.forEach(function (q) { var z = X().resolver(pedido(s2, q.id)); if (z.ok) ops = ops.concat(z.ops); else nao.push(q.nome + ": " + z.motivo); });
        if (ops.length) U().aplicar({ op: "lote", id: "exaustor-todos", origem: "exaustor-auto", pedido: "Exaustores dos banheiros sem janela", ops: ops }, DISC); abrir(sel); status(nao.length ? "Sem caminho em " + nao.join(" / ") : "Exaustores colocados. Ctrl+Z desfaz tudo de uma vez.");
      } else if (tem("[data-exa-tirar]")) { var l = X().remover({ estado: U().estado(), ambienteId: sel }); if (l && U().aplicar(l, DISC)) status("Exaustor tirado. Ctrl+Z traz de volta."); abrir(sel); }
      else if (tem("[data-exa-ver]") && global.ProblemaCard) global.ProblemaCard.mostrarNo3D(r.ok ? b.nossos : r.conflitos.map(function (k) { return k.id; }), "exa-auto");
    });
    return r;
  }

  /* ------------------------------------------------------------ O CARTÃO de aviso, embaixo da tela: o que foi feito, e os botões */
  function cartao(t, bot) {
    if (typeof document === "undefined") return null; var v = document.getElementById("exa-cartao"); if (v && v.parentNode) v.parentNode.removeChild(v); var d = document.createElement("div"); d.id = "exa-cartao"; d.setAttribute("role", "status");
    d.setAttribute("style", "position:fixed;left:50%;bottom:54px;transform:translateX(-50%);z-index:99999;max-width:min(640px,94vw);background:var(--surface,#fff);color:var(--text,#16202a);border:1px solid var(--border,#d5dae1);border-left:5px solid #1f8a4c;border-radius:10px;padding:12px 14px;box-shadow:0 8px 28px rgba(0,0,0,.28);font:13px/1.45 system-ui,sans-serif");
    d.innerHTML = "<div>" + esc(t) + '</div><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px">' + bot.map(function (q, i) { return '<button type="button" class="btn sm' + (i ? "" : " primary") + '" data-exa-b="' + i + '">' + esc(q[0]) + "</button>"; }).join("") + "</div>";
    d.addEventListener("click", function (e) { var q = e.target && e.target.closest ? e.target.closest("[data-exa-b]") : null; if (!q) return; if (d.parentNode) d.parentNode.removeChild(d); var f = bot[+q.getAttribute("data-exa-b")][1]; if (f) f(); }); document.body.appendChild(d); return d;
  }

  /* ------------------------------------------------------------ SOZINHO */
  var base = null, timer = null, ocupado = false;
  function marca(ops) { var o = arr(ops)[0]; try { return JSON.stringify(o || null).slice(0, 400); } catch (e) { return ""; } }
  /* A decisão, sem tela, para o teste: compara o que havia com o que há. mem = { obra, n, um, vistos: { cômodo: { chave: 1 } }, perguntado } */
  function decidir(mem, agora, bs) {
    var novo = !mem || mem.obra !== agora.obra || Math.abs(agora.n - mem.n) > 3 || (mem.n > 0 && agora.n > 0 && mem.um !== agora.um), m = novo ? { vistos: {}, perguntado: {} } : mem, out = { mem: m, colocar: [], perguntar: [], anotou: novo };
    m.obra = agora.obra; m.n = agora.n; m.um = agora.um;
    bs.forEach(function (b) {
      var V = m.vistos[b.id] = m.vistos[b.id] || {};   /* ⚠ toda forma já vista fica anotada, e não só a última: desfazer até a forma de antes também não pode lançar exaustor */
      if (!novo && b.falta && !V[b.chave]) out.colocar.push(b.id);
      if (!novo && b.sobra && m.perguntado[b.id] !== b.chave) { m.perguntado[b.id] = b.chave; out.perguntar.push(b.id); }
      V[b.chave] = 1;
    });
    return out;
  }
  function aoMudar() { if (ocupado) return; if (timer) clearTimeout(timer); timer = setTimeout(conferir, base ? ESPERA : 0); }
  function conferir() {
    timer = null; if (!U() || !X() || !global.BIM || !global.IncAcsUI.liberada(DISC)) return; var ops = null; try { ops = global.BIM.editarOps(); } catch (e) { return; }
    var st = U().estado(); if (!st) return; var temNome = arr(st.ambientes).some(function (a) { return a && /banh|lavab|wc|sanit|su[ií]te/i.test(txt(a.nome)); }), bs = temNome ? X().varrer({ estado: st, avaliarFam: U().avaliar() }) : [];   /* sem banheiro com nome não há o que ler: não pesa em cada clique */
    var d = decidir(base, { obra: obra(), n: arr(ops).length, um: marca(ops) }, bs); base = d.mem; if (d.anotou || ler().sozinho === false) return;
    if (d.colocar.length) {
      var feitos = [], nao = [], L = [], ult = null; d.colocar.forEach(function (id) { var r = X().resolver(pedido(st, id)); if (r.ok && r.lote) { L = L.concat(r.ops); feitos.push(r); ult = id; } else if (!r.ok) nao.push([id, r]); });
      ocupado = true; try { if (L.length && U().aplicar({ op: "lote", id: "exaustor-" + feitos.map(function (r) { return r.ambiente.id; }).join("-"), origem: "exaustor-auto", pedido: "Exaustor de banheiro sem janela", ops: L }, DISC)) {
        base.n = arr(global.BIM.editarOps()).length; var r0 = feitos[0];
        cartao(feitos.map(function (r) { return r.ambiente.nome; }).join(", ") + " sem janela para fora: coloquei " + (feitos.length > 1 ? "os exaustores" : "o exaustor (" + r0.equipamento.modelo + ", " + r0.caminho.nome + ")") + (r0.posicao && r0.posicao.forroNovo ? ", com forro para esconder o duto" : "") + ".", [["Ver e ajustar", function () { abrir(ult); }], ["Desfazer", function () { if (global.BIM.desfazer) global.BIM.desfazer(); }], ["Está bom", null]]);
      } } finally { ocupado = false; }
      if (!feitos.length && nao.length) cartao(nao[0][1].ambiente.nome + " ficou sem janela para fora e sem exaustor. " + nao[0][1].motivo, [["Ver opções", function () { abrir(nao[0][0]); }], ["Agora não", null]]);
    }
    if (d.perguntar.length) { var q = d.perguntar[0], bq = bs.filter(function (b) { return b.id === q; })[0]; cartao(bq.nome + " agora tem janela que abre para fora. Quer tirar o exaustor?", [["Tirar", function () { var l = X().remover({ estado: U().estado(), ambienteId: q }); if (l) U().aplicar(l, DISC); }], ["Deixar", null]]); }
  }

  var ExaustUI = {
    registrar: function (reg) {
      var R = global.BimRibbon; if (!R || !reg || !X()) return false;
      R.acrescentar("instalacoes", "Instalações", "Ventilação", [{ id: "exa-auto", rotulo: "Exaustor de\nbanheiro", icone: "varinha", grande: true, dica: "Banheiro sem janela para fora: o programa escolhe o exaustor pela vazão, acha o caminho mais curto do duto sem furar viga, põe a grelha na porta, a veneziana do lado de fora e o ponto elétrico ligado com a luz" }]);
      reg["exa-auto"] = function () { abrir(); return true; }; return true;
    },
    abrir: abrir, aoMudar: aoMudar, decidir: decidir, _reset: function () { base = null; }
  };
  global.ExaustUI = ExaustUI;
  if (typeof module !== "undefined" && module.exports) module.exports = ExaustUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
