/* =====================================================================
 * incacsui.js — a TELA de "Incêndio e acessibilidade" (21/10/2026). Fiação fina: a conta está nos motores puros
 * (js/incregras.js, js/incgeo.js, js/incauto.js, js/incauditor.js, js/acsauditor.js). Molde: js/eleautoui.js.
 *
 * Fita: Arquitetura › "Incêndio e acessibilidade" (registrado pelo js/gestao.js, logo depois dos Pontos elétricos):
 *   inc-dados      Dados da edificação: divisão (Decreto 47.998), atividade (IT 09 → carga de incêndio), altura/área/população (vazios =
 *                  medidos no modelo), TRRF, compartimentação, chuveiros, detecção, hidráulico, construção até 2005, projeto acessível
 *   inc-lancar     Lançar extintores, placas e luminárias de emergência (um lote; rodar de novo não duplica)
 *   inc-auditar    Auditar incêndio (CBMMG) — cada achado: o que é + Corrigir + Mostrar no 3D (js/problemacard.js)
 *   acs-banheiro   Banheiro acessível: acha onde cabe cada peça (js/acsbanheiro.js), mostra as opções em planta e lança a escolhida
 *   acs-auditar    Auditar acessibilidade (NBR 9050 / 16537 / LBI)
 * Os dados ficam NESTE APARELHO, por obra (localStorage raerp:bim:incendio-dados:<obra>).
 * TRAVA POR LICENÇA NA FUNÇÃO (como js/eleautoui.js): incêndio vale se Arquitetura, Hidráulica ou Elétrica estiver liberada;
 * acessibilidade, se Arquitetura estiver — a fita esconde, e a função confere sozinha (atalho, "Corrigir").
 * ===================================================================== */
(function (global) {
  "use strict";
  function arr(v) { return Array.isArray(v) ? v : []; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function f2(v) { var x = Number(v); return isFinite(x) ? x.toFixed(2).replace(".", ",") : "—"; }
  function status(t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); } catch (e) {} }
  var PREF = "raerp:bim:incendio-dados:";
  var DISC_INC = ["civil", "hidraulica", "eletrica"], DISC_ACS = ["civil"];
  var TRANCADA = "Incêndio e acessibilidade fazem parte do NativBIM (Arquitetura, Hidráulica ou Elétrica): a disciplina não está liberada nesta conta.";
  function liberada(discs) { try { var D = global.BimDisciplinas; if (!D || typeof D.trancada !== "function") return true; return discs.some(function (d) { return !D.trancada(d); }); } catch (e) { return true; } }
  function trancou(titulo, discs) { if (liberada(discs)) return false; status(TRANCADA); janela(titulo, "<p>" + esc(TRANCADA) + "</p>"); return true; }

  function estado() { var B = global.BIM, E = global.BimEdit; if (!B || !B.editarOps || !E) return null; try { return E.aplicar(B.editarOps()); } catch (e) { return null; } }
  function opsDoModelo() { var B = global.BIM; try { return B && B.editarOps ? B.editarOps() : null; } catch (e) { return null; } }
  function avaliar() { var B = global.BIM; return B && B.familiaAvaliar ? function (f, t, i) { return B.familiaAvaliar(f, t, i); } : null; }
  function aplicar(lote, discs) { var B = global.BIM; if (!liberada(discs || DISC_INC)) { status(TRANCADA); return false; } if (!B || !B.editarLote) { status("O editor 3D não está aberto."); return false; } return !!B.editarLote(lote); }
  function obraId() { try { var G = global.Gestao; return G && G._bimSel ? String(G._bimSel) : "geral"; } catch (e) { return "geral"; } }
  function lerDados() { try { var t = global.localStorage && global.localStorage.getItem(PREF + obraId()); return t ? JSON.parse(t) || {} : {}; } catch (e) { return {}; } }
  function gravarDados(o) { try { if (global.localStorage) global.localStorage.setItem(PREF + obraId(), JSON.stringify(o || {})); } catch (e) {} }

  function janela(titulo, html) {
    if (typeof document === "undefined") return null;
    /* JANELAS (16/11/2026): janela FLUTUANTE do gerenciador único (js/janflut.js) — sem véu, encostada à direita,
       arrastável, minimiza/maximiza/destaca; "Mostrar no 3D" a minimiza. O código abaixo fica só de reserva. */
    var JF = global.JanelasFlut; if (JF && JF.abrir) { var jn = JF.abrir({ tipo: "inc", id: "inc-modal", titulo: titulo, html: html, attrCorpo: "data-inc-caixa", attrFechar: "data-inc-fechar", largura: 600 }); if (jn) return jn; }
    var velho = document.getElementById("inc-modal"); if (velho && velho.parentNode) velho.parentNode.removeChild(velho);
    var ov = document.createElement("div"); ov.id = "inc-modal";
    ov.setAttribute("style", "position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:16px");
    ov.innerHTML = '<div role="dialog" aria-label="' + esc(titulo) + '" data-inc-caixa style="background:var(--surface,#fff);color:var(--text,#16202a);max-width:1080px;width:100%;max-height:88vh;overflow:auto;border-radius:10px;padding:16px 18px;box-shadow:0 10px 40px rgba(0,0,0,.35);font:13px/1.45 system-ui,sans-serif">' +
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:8px"><strong style="font-size:15px">' + esc(titulo) + '</strong><button type="button" data-inc-fechar class="btn sm">Fechar</button></div>' + html + '</div>';
    ov.addEventListener("click", function (e) { if (e.target === ov || (e.target && e.target.hasAttribute && e.target.hasAttribute("data-inc-fechar"))) { if (ov.parentNode) ov.parentNode.removeChild(ov); } });
    document.body.appendChild(ov);
    return ov;
  }
  function lista(titulo, itens) {
    itens = arr(itens); if (!itens.length) return "";
    return '<h4 style="margin:10px 0 4px">' + esc(titulo) + '</h4><ul style="margin:0 0 0 18px;padding:0">' + itens.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
  }
  var COR = { A: "#1e7a3c", N: "#1e5a7a", C: "#2d6a9c", X: "#8a1c1c" };
  function selo(n) { var k = String(n || "X").charAt(0), R = global.IncRegras; return '<span title="' + esc(R ? R.rotuloNivel(k) : k) + '" style="display:inline-block;min-width:18px;text-align:center;border-radius:4px;padding:0 4px;color:#fff;background:' + (COR[k] || "#555") + ';font-weight:700">' + esc(k) + "</span>"; }
  function legenda() {
    var R = global.IncRegras; if (!R) return "";
    return '<p style="margin:4px 0 6px;font-size:12px">' + ["A", "N", "C", "X"].map(function (k) { return selo(k) + " " + esc(R.NIVEIS[k]); }).join(" &nbsp; ") + "</p>" +
      '<p data-inc-aviso-norma style="margin:0 0 8px;padding:6px 8px;border-radius:6px;background:rgba(30,90,122,.10);font-size:12px">Em MG vale a <b>IT do CBMMG</b> (Decreto 47.998/2020): IT 01 v10.5, IT 08, IT 09, IT 13, IT 15, IT 16 — PDFs oficiais. A NBR 9077 da biblioteca (1993/2001) está cancelada e <b>não é usada</b>. NBR 10898: a IT 13 da biblioteca (1ª ed., Portaria 5/2005) cita a NBR 10898/1999; edição adotada em MG: conferir; os valores de lux e autonomia são da 2023 em cópia <b>não licenciada</b> e saem como "conferir".</p>';
  }
  function cabecalho(K) {
    if (!K) return "";
    return '<p style="margin:4px 0 8px;font-size:12px"><b>Edificação:</b> ' + esc(K.divisao || "divisão NÃO informada") + (K.descricao ? " — " + esc(K.descricao) : "") + " · altura " + f2(K.altura) + " m · área " + f2(K.area) + " m² · população " + (K.populacao != null ? Math.ceil(K.populacao - 1e-9) : "?") +
      (K.isentaA1 ? " · <b>isenta</b> das medidas (IT 01 A.4.1): sem nível de risco nem PSCIP" : " · carga " + (K.qfi != null ? K.qfi + " MJ/m² (risco " + esc(K.risco.rotulo.toLowerCase()) + ")" : "?") + " · nível " + esc(K.nivel.nivel) + " · " + esc(K.pscip.tipo)) + ' &nbsp; <button type="button" class="btn ghost sm" data-inc-abrir-dados>Dados da edificação</button></p>';
  }
  function ligarDados(ov) { if (!ov) return; ov.addEventListener("click", function (e) { var t = e.target; if (t && t.hasAttribute && t.hasAttribute("data-inc-abrir-dados")) dadosTela(); }); }

  /* ----------------------------------------------------------- comandos */
  function lancar() {
    if (trancou("Lançar extintores, placas e luminárias", DISC_INC)) return;
    var st = estado(), IA = global.IncAuto; if (!st || !IA) { status("O editor 3D não está aberto."); return; }
    var res = IA.gerar({ estado: st, avaliarFam: avaliar(), dados: lerDados() });
    if (!res.ok) { janela("Extintores, placas e luminárias", "<p>" + esc(res.motivo) + "</p>"); status(res.motivo); return; }
    var aplicado = res.lote ? aplicar(res.lote, DISC_INC) : false, z = res.resumo;
    /* "o que existe já atende" só quando o auditor concorda (27/10/2026): sem nada a lançar mas com erro/aviso (capacidade B, extintor sem rótulo...), a tela diz o que falta */
    var pendAud = null;
    if (!res.lote && global.IncAuditor) { try { var ra = global.IncAuditor.auditar({ estado: st, avaliarFam: avaliar(), dados: lerDados() }); if (ra.resumo.erros + ra.resumo.avisos > 0) pendAud = ra.resumo; } catch (e) { pendAud = null; } }
    var ROT = { extintor: "Extintor", placa: "Placa", luminaria: "Luminária de emergência" };
    var linhas = res.itens.map(function (x) { return "<tr><td>" + esc(x.id) + "</td><td>" + esc(x.ambienteNome) + "</td><td>" + esc(ROT[x.tipo] || x.tipo) + " · " + esc(x.tipoId) + " · " + f2(x.altura) + " m</td><td style=\"font-size:12px\">" + arr(x.regras).map(esc).join("<br>") + "</td></tr>"; }).join("");
    var html = legenda() + cabecalho(res.classe) + "<p><b>" + z.extintores + "</b> extintor(es), <b>" + z.placas + "</b> placa(s) e <b>" + z.luminarias + "</b> luminária(s) de emergência" +
      (aplicado ? " — aplicado num lote (Ctrl+Z desfaz)." : (res.lote ? " — <b>não aplicado</b>." : ": " + (pendAud ? "nada a lançar automaticamente, mas o auditor ainda aponta <b>" + pendAud.erros + "</b> erro(s) e <b>" + pendAud.avisos + "</b> aviso(s) — rode <b>Auditar incêndio</b>." : "nada a lançar (o que existe já atende)."))) + "</p>" +
      (linhas ? '<table class="tbl" style="width:100%;border-collapse:collapse"><thead><tr><th>Peça</th><th>Ambiente</th><th>O quê</th><th>Regras aplicadas</th></tr></thead><tbody>' + linhas + "</tbody></table>" : "") +
      '<p style="font-size:12px;margin-top:8px">Orçamento: ' + selo("A") + " extintor de água/PQS BC/CO2 e luminária pela composição SINAPI 06/2026 do tipo; " + selo("C") + " extintor de pó ABC e placas pelo <b>maior preço público lido</b>, marcado PROVISÓRIO (cotar com o fornecedor) — a SINAPI não tem composição deles.</p>" +
      lista("Pendências", res.pendencias.map(function (p) { return p.texto; })) + lista("Avisos", res.avisos);
    ligarDados(janela("Extintores, placas e luminárias", html));
    status("Incêndio: " + z.extintores + " extintor(es), " + z.placas + " placa(s), " + z.luminarias + " luminária(s).");
    return res;
  }
  /* ALARME (29/12/2026): lança e, na mesma janela, confere o que ficou no modelo. A janela diz o que não foi lido (NBR 17240) em vez de "tudo certo" */
  function alarme() {
    var TIT = "Alarme de incêndio"; if (trancou(TIT, DISC_INC)) return;
    var st = estado(), AL = global.IncAlarme; if (!st || !AL) { status("O editor 3D não está aberto."); return; }
    var res = AL.gerar({ estado: st, avaliarFam: avaliar(), dados: lerDados() }); if (!res.ok) { janela(TIT, "<p>" + esc(res.motivo) + "</p>"); status(res.motivo); return; }
    var aplicado = res.lote ? aplicar(res.lote, DISC_INC) : false, z = res.resumo, depois = aplicado ? estado() : st, prob = AL.conferir({ estado: depois || st, avaliarFam: avaliar(), dados: lerDados() }).filter(function (p) { return p.gravidade !== "pendente"; });
    var ROT = { acionador: "Acionador manual", avisador: "Avisador audiovisual", central: "Central de alarme" };
    var linhas = res.itens.map(function (x) { return "<tr><td>" + esc(ROT[x.tipo] || x.tipo) + "</td><td>" + esc(x.ambienteNome) + "</td><td>" + f2(x.altura) + " m</td><td style=\"font-size:12px\">" + esc(x.regras.join("; ")) + "</td></tr>"; }).join("");
    janela(TIT, "<p><b>" + z.acionadores + "</b> acionador(es), <b>" + z.avisadores + "</b> avisador(es) e <b>" + z.centrais + "</b> central" + (aplicado ? ": lançados. Ctrl+Z desfaz tudo de uma vez.</p>" : (res.lote ? ": <b>não aplicados</b>.</p>" : ": nada a lançar.</p>")) +
      (linhas ? '<table class="tbl" style="width:100%;border-collapse:collapse"><thead><tr><th>Peça</th><th>Ambiente</th><th>Altura</th><th>Por quê</th></tr></thead><tbody>' + linhas + "</tbody></table>" : "") +
      lista("A corrigir", prob.map(function (p) { return p.texto + " (" + p.fonte + ")"; })) + lista("Avisos", res.avisos) + lista("Pendências", res.pendencias.map(function (p) { return p.texto; })));
    status("Alarme: " + z.acionadores + " acionador(es), " + z.avisadores + " avisador(es), " + z.centrais + " central.");
    return res;
  }
  function mostrarAuditoria(titulo, res, discs, refazer, origem) {
    var PC = global.ProblemaCard, probs = res.problemas;
    var erros = probs.filter(function (p) { return p.gravidade === "erro"; }), avs = probs.filter(function (p) { return p.gravidade !== "erro" && p.peso !== "info" && p.peso !== "pendente"; }), infos = probs.filter(function (p) { return p.peso === "info" || p.peso === "pendente"; });
    function bloco(L, tit, grav, pre) {
      if (!L.length) return "";
      var o = { acoes: function (s) { return s && (arr(s.ops).length || s.dados) ? (s.texto || true) : false; }, titulo: tit, gravidade: grav, prefixoIndice: pre };
      o.depois = function (p) { return '<p style="font-size:11px;margin:2px 0 0">' + selo(p.nivel) + " " + esc(p.nivelRotulo) + " · <code>" + esc(p.codigo) + "</code></p>"; };
      return PC ? PC.lista(L, o) : lista(tit, L.map(function (p) { return p.titulo; }));
    }
    var html = legenda() + cabecalho(res.classe) + (erros.length || avs.length ? "" : "<p><b>Nenhum erro nem aviso</b> no modelo.</p>") +
      bloco(erros, "Erros (" + erros.length + ")", "erro", "e") + bloco(avs, "Avisos (" + avs.length + ")", "aviso", "a") + bloco(infos, "Informações e pendências (" + infos.length + ")", "aviso", "i");
    var ov = janela(titulo, html);
    ligarDados(ov);
    if (ov && PC) PC.ligar(ov, {
      corrigir: function (solId, k) {
        var c = String(k).charAt(0), L = c === "a" ? avs : c === "i" ? infos : erros, p = L[+String(k).slice(1)], s = p && arr(p.solucoes).filter(function (x) { return x.id === solId; })[0];
        if (!s || (!arr(s.ops).length && !s.dados)) return;
        /* Corrigir de DADOS (divisão, atividade): grava em Dados da edificação — não mexe no modelo, então não há Ctrl+Z; a tela de dados desfaz */
        if (s.dados) { if (!liberada(discs || DISC_INC)) { status(TRANCADA); return; } gravarDados(global.IncAuto.aplicarDados(lerDados(), s)); status("Corrigido: " + s.texto + " (desfaz em Dados da edificação)."); refazer(); return; }
        if (aplicar({ op: "lote", id: origem + "-corr-" + Date.now().toString(36), origem: origem, pedido: "Corrigir: " + s.texto, ops: s.ops }, discs)) { status("Corrigido: " + s.texto + " (Ctrl+Z desfaz)."); refazer(); }
      },
      mostrar: function (ids) { PC.mostrarNo3D(ids); }
    });
    status(titulo + ": " + erros.length + " erro(s), " + avs.length + " aviso(s).");
  }
  function auditarInc() {
    if (trancou("Auditar incêndio", DISC_INC)) return;
    var st = estado(), AU = global.IncAuditor; if (!st || !AU) { status("O editor 3D não está aberto."); return; }
    var res = AU.auditar({ estado: st, ops: opsDoModelo(), avaliarFam: avaliar(), dados: lerDados() });
    mostrarAuditoria("Auditar incêndio (CBMMG)", res, DISC_INC, auditarInc, "inc-auditor");
    return res;
  }
  /* BANHEIRO ACESSÍVEL (29/12/2026): a pessoa escolhe o cômodo, vê até 3 arranjos em planta e clica em "Usar este". A janela diz ANTES quais louças dela
     saem, e quando não cabe diz quanto falta em cada parede. ⚠ nada muda no modelo ao abrir a janela: só o "Usar este" lança (um lote, um Ctrl+Z) */
  var banho = { id: null, boxe: false, bacia: "" };
  function banheiroAcs(sel) {
    var TIT = "Banheiro acessível"; if (trancou(TIT, DISC_ACS)) return;
    var st = estado(), AB = global.AcsBanheiro, IA = global.IncAuto; if (!st || !AB || !IA) { status("O editor 3D não está aberto."); return; }
    var L = IA.leitura(st, avaliar(), lerDados()), bs = L.ambientes.filter(function (a) { return a.tipo.id === "banheiro" || a.tipo.id === "lavabo" || a.acessivel; });
    if (!bs.length) { janela(TIT, "<p>Não achei nenhum banheiro com nome no modelo. Use o comando <b>Ambiente</b>, clique dentro do cômodo e dê o nome \"Banheiro\". Depois volte aqui.</p>"); return; }
    if (sel && sel.id) banho.id = sel.id; if (!bs.some(function (a) { return a.id === banho.id; })) banho.id = (bs.filter(function (a) { return a.acessivel; })[0] || bs.slice().sort(function (a, b) { return b.area - a.area; })[0]).id;
    var r = AB.resolver({ estado: st, avaliarFam: avaliar(), dados: lerDados(), ambienteId: banho.id, boxe: banho.boxe, bacia: banho.bacia || undefined });
    var html = '<div style="display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;margin-bottom:8px"><label>Cômodo <select data-acsb="id">' + bs.map(function (a) { return '<option value="' + esc(a.id) + '"' + (a.id === banho.id ? " selected" : "") + ">" + esc(a.nome) + " (" + f2(a.area) + " m²)</option>"; }).join("") + "</select></label>" +
      '<label>Bacia <select data-acsb="bacia">' + [["caixa", "com caixa acoplada"], ["valvula", "com válvula na parede"]].map(function (x) { return '<option value="' + x[0] + '"' + ((banho.bacia || r.bacia) === x[0] ? " selected" : "") + ">" + x[1] + "</option>"; }).join("") + '</select></label><label><input type="checkbox" data-acsb="boxe"' + (banho.boxe ? " checked" : "") + "> Com chuveiro (boxe acessível)</label></div>";
    if (!r.ok) html += "<p><b>" + esc(r.motivo) + "</b></p>" + lista("O que resolve", r.falta.map(function (f) { return f.texto; })) + '<p style="font-size:12px">A conta usa bacia e lavatório acessíveis de catálogo, o giro de 1,50 m e a passagem da cadeira para a bacia, sem apertar nenhuma folga.</p>';
    else {
      html += '<div style="display:flex;flex-wrap:wrap;gap:12px">' + r.opcoes.map(function (o, k) {
        return '<div data-acsb-op="' + k + '" style="border:1px solid var(--border,#d5dae1);border-radius:10px;padding:10px;width:262px"><div style="font-weight:600;margin-bottom:6px">Opção ' + (k + 1) + '</div>' + AB.svg(o, 238) + '<div style="font-size:12px;margin:6px 0">' + esc(o.nome) + '</div><button type="button" class="btn primary sm" data-acsb-usar="' + k + '"' + (o.lote ? "" : " disabled") + ">" + (o.lote ? "Usar este" : "Já está no modelo") + "</button></div>";
      }).join("") + "</div>";
      if (r.opcoes[0].saem.length) html += "<p><b>Atenção:</b> " + r.opcoes[0].saem.length + " peça(s) que já estão neste banheiro saem para dar lugar às acessíveis. Ctrl+Z traz tudo de volta.</p>";
      html += lista("Avisos", r.avisos) + '<details style="margin-top:8px"><summary>O que entra e as medidas conferidas</summary>' + lista("Peças", r.opcoes[0].itens.map(function (i) { return i.nome + (i.fonte ? " (" + i.fonte + ")" : ""); })) + lista("Medidas", r.opcoes[0].medidas.map(function (m) { return m.texto + ": " + m.valor + " (" + m.fonte + ")"; })) + "</details>";
    }
    var ov = janela(TIT, html); if (!ov) return r;
    ov.addEventListener("change", function (e) { var t = e.target, k = t && t.getAttribute && t.getAttribute("data-acsb"); if (!k) return; banho[k] = k === "boxe" ? !!t.checked : t.value; banheiroAcs(); });
    ov.addEventListener("click", function (e) {
      var t = e.target && e.target.closest ? e.target.closest("[data-acsb-usar]") : null; if (!t) return; var op = r.opcoes[+t.getAttribute("data-acsb-usar")]; if (!op || !op.lote) return;
      /* ⚠ o modelo pode ter mudado com a janela aberta: recalcula e só lança se a opção ainda for a mesma */
      var r2 = AB.resolver({ estado: estado(), avaliarFam: avaliar(), dados: lerDados(), ambienteId: r.ambiente.id, boxe: r.boxe, bacia: r.bacia }), o2 = arr(r2.opcoes)[+t.getAttribute("data-acsb-usar")];
      if (!o2 || JSON.stringify(o2.ops) !== JSON.stringify(op.ops)) { status("O banheiro mudou com a janela aberta: veja as opções de novo."); banheiroAcs(); return; }
      if (aplicar(op.lote, DISC_ACS)) { status("Banheiro acessível lançado: " + op.itens.length + " peça(s). Ctrl+Z desfaz tudo de uma vez."); banheiroAcs(); } else status("Não foi possível lançar o banheiro acessível.");
    });
    return r;
  }
  function auditarAcs() {
    if (trancou("Auditar acessibilidade", DISC_ACS)) return;
    var st = estado(), AU = global.AcsAuditor; if (!st || !AU) { status("O editor 3D não está aberto."); return; }
    var res = AU.auditar({ estado: st, avaliarFam: avaliar(), dados: lerDados() });
    mostrarAuditoria("Auditar acessibilidade (NBR 9050)", res, DISC_ACS, auditarAcs, "acs-auditor");
    return res;
  }
  function dadosTela() {
    var R = global.IncRegras; if (!R) return;
    var d = lerDados(), divs = R.divisoes(), ats = d.divisao ? R.atividades(d.divisao) : [];
    function chk(k, rot) { return '<label style="display:block;margin:2px 0"><input type="checkbox" data-inc-d="' + k + '"' + (d[k] ? " checked" : "") + "> " + esc(rot) + "</label>"; }
    /* uso público: marcado por padrão nas divisões abertas ao público (comercial, serviços, saúde, educação, reunião...) e desmarcado em residencial; a escolha do usuário (inclusive desmarcar) fica gravada */
    function chkU(k, rot, div) { var marcado = d[k] != null ? !!d[k] : !!(div && R.usoPublicoPadrao && R.usoPublicoPadrao(div)); return '<label style="display:block;margin:2px 0"><input type="checkbox" data-inc-d="' + k + '"' + (marcado ? " checked" : "") + "> " + esc(rot) + "</label>"; }
    function nm(k, rot, dica) { return '<label style="display:inline-block;margin:2px 12px 2px 0">' + esc(rot) + ' <input type="number" step="0.01" data-inc-d="' + k + '" value="' + (d[k] != null && d[k] !== "" ? esc(d[k]) : "") + '" placeholder="' + esc(dica) + '" style="width:90px"></label>'; }
    /* ENTRADA PRINCIPAL (IT 16 5.2.2.9, revisão 11/12/2026): só ela leva o extintor a ≤ 10 m; as demais portas entram na distância máxima a percorrer.
       Lista as portas de saída lidas do modelo (a mesma leitura do lançador e do auditor). Sem marca, o motor adota a de maior vão e avisa. */
    var entradas = [];
    try { var st0 = estado(), IA0 = global.IncAuto; if (st0 && IA0) { var L0 = IA0.leitura(st0, avaliar(), d); Object.keys(L0.saidas).forEach(function (k) { arr(L0.saidas[k]).forEach(function (sx) { if (sx.v) entradas.push({ id: sx.id, pav: L0.pavs[k] ? L0.pavs[k].nome : "Pav. " + (+k + 1), larg: sx.v.largura, principal: !!sx.principal, inferida: !!sx.inferida }); }); }); arr(L0.portasAltas).forEach(function (sx) { entradas.push({ id: sx.id, pav: L0.pavs[sx.pav] ? L0.pavs[sx.pav].nome : "Pav. " + (sx.pav + 1), larg: sx.v.largura, alta: true }); }); } } catch (e0) { entradas = []; }
    var htmlEnt = entradas.length ? '<div data-inc-entradas style="margin:6px 0"><b>Entrada principal</b> (IT 16 5.2.2.9 — o extintor a ≤ 10 m vale só para ela; marque uma ou mais por pavimento)' + entradas.map(function (x) { return '<label style="display:block;margin:2px 0"><input type="checkbox" data-inc-ent="' + esc(x.id) + '"' + (x.principal && !x.inferida ? " checked" : "") + "> " + esc(x.pav + " — porta " + x.id + " (vão " + f2(x.larg) + " m)") + (x.inferida ? " <i>— sugerida (a de maior vão): marque para confirmar</i>" : "") + (x.alta ? " <i>— fica no alto: marque só se der para a rua (terreno em declive); sacada não é saída</i>" : "") + "</label>"; }).join("") + "</div>" : "";
    var html = legenda() +
      '<p><label>Divisão de ocupação (Decreto 47.998/2020, Anexo) <select data-inc-d="divisao"><option value="">— escolha —</option>' + divs.map(function (x) { return '<option value="' + esc(x.divisao) + '"' + (d.divisao === x.divisao ? " selected" : "") + ">" + esc(x.divisao + " — " + x.descricao) + "</option>"; }).join("") + "</select></label>" + (d.divisao === "A-1" ? '<br><span data-inc-a1 style="font-size:12px">Residência unifamiliar: <b>isenta</b> das medidas de segurança contra incêndio (CBMMG IT 01 A.4.1) — não depende de área nem de altura. Áreas comuns de condomínio (guarita, salão de festas) seguem a regra normal.</span>' : "") + "</p>" +
      '<p><label>Atividade (IT 09 Tabela A.1 → carga de incêndio) <select data-inc-d="atividade"><option value="">— a maior carga da divisão (lado seguro) —</option>' + ats.map(function (x) { return '<option value="' + x.i + '"' + (String(d.atividade) === String(x.i) ? " selected" : "") + ">" + esc(x.descricao + (x.qfi != null ? " — " + x.qfi + " MJ/m²" : " — método do Anexo B/C")) + "</option>"; }).join("") + "</select></label></p>" +
      "<p>" + nm("altura", "Altura (m)", "do modelo") + nm("area", "Área total (m²)", "do modelo") + nm("populacao", "População", "IT 08 T4") + nm("qfi", "Carga (MJ/m²)", "da atividade") + nm("unidades", "Unidades (1 = uma casa)", "casa x hospedagem") + "</p>" + htmlEnt +
      '<div style="display:flex;gap:24px;flex-wrap:wrap"><div>' + chk("trrf", "TRRF (estrutura com resistência ao fogo — IT 06)") + chk("compartimentacaoVertical", "Compartimentação vertical completa (IT 07)") + chk("chuveiros", "Chuveiros automáticos (IT 18)") + chk("deteccao", "Detecção de incêndio (IT 14)") + chk("hidraulico", "Há projeto de sistema hidráulico (hidrantes/chuveiros)") + "</div><div>" +
      chk("ate2005", "Construída até 01/07/2005 (IT 01 A.2)") + chk("subsoloComUso", "Subsolo com uso diferente de estacionamento") + chk("patrimonio", "Patrimônio histórico cultural") + chk("acessivel", "Projeto acessível (NBR 9050), mesmo se não obrigatório") + chkU("usoPublico", "Uso PÚBLICO — aberto ao público em geral, propriedade pública ou privada (NBR 9050:2020 3.1.37): corredor 1,50 m. Padrão por critério RA (o Decreto 47.998 não define uso público): marque quando a sala atende o público", d.divisao) + "</div></div>" +
      '<p style="font-size:12px">Vazio = medido no modelo (altura pelos pavimentos, área pela soma dos ambientes, população pela IT 08 Tabela 4). Fica neste aparelho, por obra.</p>' +
      '<div style="display:flex;gap:8px"><button type="button" class="btn primary sm" data-inc-salvar>Salvar</button><button type="button" class="btn ghost sm" data-inc-limpar>Limpar</button></div>';
    var ov = janela("Dados da edificação (incêndio e acessibilidade)", html); if (!ov) return;
    function ler() {
      var o = {};
      /* NodeList não é Array: o arr() daqui devolvia [] e o Salvar gravava vazio (achado 11/12/2026) */
      Array.prototype.slice.call(ov.querySelectorAll("[data-inc-d]")).forEach(function (i) {
        var k = i.getAttribute("data-inc-d");
        if (i.type === "checkbox") { if (i.checked) o[k] = true; else if (k === "usoPublico") o[k] = false; return; }   /* desmarcar o uso público é escolha (o padrão da divisão é marcado) */
        var v = String(i.value || "").trim(); if (v === "") return;
        if (i.type === "number") { var n = parseFloat(v.replace(",", ".")); if (isFinite(n)) o[k] = n; } else o[k] = k === "atividade" ? Number(v) : v;
      });
      var ent = []; Array.prototype.slice.call(ov.querySelectorAll("[data-inc-ent]")).forEach(function (i) { if (i.checked) ent.push(i.getAttribute("data-inc-ent")); });
      if (ent.length) o.entradasPrincipais = ent;
      return o;
    }
    ov.addEventListener("change", function (e) { var t = e.target; if (t && t.getAttribute && t.getAttribute("data-inc-d") === "divisao") { var o = ler(); delete o.atividade; gravarDados(o); dadosTela(); } });
    ov.addEventListener("click", function (e) {
      var t = e.target; if (!t || !t.hasAttribute) return;
      if (t.hasAttribute("data-inc-salvar")) { gravarDados(ler()); status("Dados da edificação gravados neste aparelho."); if (ov.parentNode) ov.parentNode.removeChild(ov); }
      if (t.hasAttribute("data-inc-limpar")) { gravarDados({}); status("Dados da edificação apagados."); dadosTela(); }
    });
  }

  var IncAcsUI = {
    registrar: function (reg) {
      var R = global.BimRibbon;
      if (!R || !reg || !global.IncAuto) return false;
      R.acrescentar("arquitetura", "Arquitetura", "Incêndio e acessibilidade", [
        { id: "inc-dados", rotulo: "Dados da\nedificação", icone: "regua", grande: true, dica: "Divisão de ocupação, atividade (carga de incêndio da IT 09), altura, área, população, TRRF, chuveiros, detecção e projeto acessível — o que classifica a edificação no CBMMG (nível de risco e PT/PTS/PTD)." },
        { id: "inc-lancar", rotulo: "Extintores, placas\ne luminárias", icone: "mais", grande: true, dica: "Lança extintores (IT 16: a ≤ 10 m da entrada e cobertura pelo percurso real), placas de saída e de orientação (IT 15) e luminárias de emergência (IT 13: 15 m) — com preço. Um Ctrl+Z desfaz; rodar de novo não duplica." },
        { id: "inc-alarme", rotulo: "Alarme de\nincêndio", icone: "mais", grande: true, dica: "Lança acionadores (IT 14: todo ponto a até 30 m, a 1,20 m do piso), avisadores e a central perto da entrada, num lote só. Os detectores ficam por conta de quem projeta" },
        { id: "inc-folhas", rotulo: "Folhas do\nBombeiro", icone: "prancha", grande: true, dica: "Gera as folhas para o Corpo de Bombeiros a partir do modelo: quadro informativo, legenda, plantas com rota de fuga e lotação, memória de população e saídas, implantação, corte, fachada e detalhes de instalação (IT 03 do CBMMG)." },
        { id: "inc-auditar", rotulo: "Auditar\nincêndio", icone: "calculadora", grande: true, dica: "Saídas (distância de caminhamento, larguras, portas, sentido de abertura, escadas, rampas), extintores, iluminação e sinalização de emergência pelas ITs do CBMMG — cada item com Corrigir e Mostrar no 3D." },
        { id: "acs-banheiro", rotulo: "Banheiro\nacessível", icone: "varinha", grande: true, dica: "Escolha o banheiro: o programa testa as posições da bacia, do lavatório e das barras, mostra até 3 opções em que a cadeira de rodas gira e passa, e lança a que você escolher. Se não couber, diz quanto falta" },
        { id: "acs-folhas", rotulo: "Folhas de\nacessibilidade", icone: "prancha", grande: true, dica: "Gera o projeto de acessibilidade a partir do modelo: planta com a rota da cadeira de rodas, giros e vão das portas, banheiro acessível em 1/25 com todas as vistas cotadas, detalhe de cada peça e quadro exigido x projeto (NBR 9050:2020)." },
        { id: "acs-auditar", rotulo: "Auditar\nacessibilidade", icone: "calculadora", grande: true, dica: "Rota acessível, portas 0,80 m, espaço da maçaneta, corredores, desníveis, rampas, escadas e corrimãos, sanitário acessível (giro Ø 1,50) pela NBR 9050:2020 e a lei — cada item com Corrigir e Mostrar no 3D." }
      ]);
      reg["inc-dados"] = function () { dadosTela(); return true; };
      reg["inc-lancar"] = function () { lancar(); return true; };
      reg["inc-alarme"] = function () { alarme(); return true; };
      reg["inc-folhas"] = function () { if (trancou("Folhas do Bombeiro", DISC_INC)) return true; if (global.ArqPranchasUI && global.ArqPranchasUI.abrir) global.ArqPranchasUI.abrir(null, "bombeiro"); return true; };
      reg["inc-auditar"] = function () { auditarInc(); return true; };
      reg["acs-banheiro"] = function () { banheiroAcs(); return true; };
      reg["acs-folhas"] = function () { if (trancou("Folhas de acessibilidade", DISC_ACS)) return true; if (global.ArqPranchasUI && global.ArqPranchasUI.abrir) global.ArqPranchasUI.abrir(null, "acessibilidade"); return true; };
      reg["acs-auditar"] = function () { auditarAcs(); return true; };
      return true;
    },
    lancar: lancar, alarme: alarme, auditarIncendio: auditarInc, auditarAcessibilidade: auditarAcs, banheiroAcessivel: banheiroAcs, dados: dadosTela, lerDados: lerDados, gravarDados: gravarDados, liberada: liberada
  };
  IncAcsUI._ui = { janela: janela, estado: estado, avaliar: avaliar, aplicar: aplicar, trancou: trancou };   /* js/escautoui.js usa a mesma janela e a mesma trava */
  global.IncAcsUI = IncAcsUI;
  if (typeof module !== "undefined" && module.exports) module.exports = IncAcsUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
