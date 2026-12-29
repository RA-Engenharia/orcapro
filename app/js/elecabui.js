/* =====================================================================
 * elecabui.js — TELA do cabeamento estruturado na janela única NATIV (28/12/2026). Só tela: a conta é do js/elecab.js, os
 * desenhos do js/elecabdesenho.js. Fita: Elétrica › Dados e segurança (ele-cab).
 * ===================================================================== */
(function (global) {
  "use strict";
  function qtos(n, um, varios) { return n + " " + (n === 1 ? um : varios); }
  var TRANCADA = "Os cálculos elétricos fazem parte do NativBIM Elétrica & Dados: a disciplina não está liberada nesta conta.";
  function E() { return global.EleCab; }
  function D() { return global.EleCabDesenho; }
  function status(t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); else if (global.UI && global.UI.toast) global.UI.toast(t); } catch (e) { /* sem barra */ } }
  function liberada() { try { var Dd = global.BimDisciplinas; return !(Dd && typeof Dd.trancada === "function" && Dd.trancada("eletrica")); } catch (e) { return true; } }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function f1(v) { return v == null || !isFinite(v) ? "-" : (Math.round(v * 10) / 10).toFixed(1).replace(".", ","); }
  function f2(v) { return v == null || !isFinite(v) ? "-" : (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }
  function assinar(r, e) { if (r && r.ok && global.NativCalc) r.assinatura = global.NativCalc.assinatura(e); return r; }
  function destaques(lista) { return '<div class="nc-destaques">' + lista.map(function (x) { return "<div><b>" + esc(x[1]) + "</b><span>" + esc(x[0]) + "</span></div>"; }).join("") + "</div>"; }
  function c(k, rotulo, tipo, padrao, grupo, extra) { var o = { k: k, rotulo: rotulo, tipo: tipo, padrao: padrao, grupo: grupo }; for (var x in extra || {}) o[x] = extra[x]; return o; }
  var FONTES = ["ABNT NBR 14565 (cabeamento estruturado) — limites conferidos em material de referência (regra geral do CeTI/USP, 2024); conferir no texto oficial",
    "IEEE 802.3 (distâncias de fibra e PoE af/at/bt)", "TIA-569 (caminhos e espaços) e TIA-607 (aterramento de telecomunicações)"];
  var CAMPOS_PAV = ["pontos", "area", "cameras", "aps", "tel", "dmin", "dmax", "dbk"];

  function lerLista(s) { try { var L = JSON.parse(s || "[]"); return Object.prototype.toString.call(L) === "[object Array]" ? L : []; } catch (e) { return []; } }
  var LISTA_ATUAL = [];
  var PAVS = [
    { k: "remover", rotulo: "Pavimentos na lista", tipo: "sel", padrao: "", grupo: "Lista de pavimentos", se: function (v) { LISTA_ATUAL = lerLista(v.lista); return true; },
      opcoes: function () { return LISTA_ATUAL.length ? LISTA_ATUAL.map(function (x, i) { return [String(i), (i + 1) + ". " + x.nome + " — " + (x.pontos || 0) + " pontos, " + (x.cameras || 0) + " câmeras, " + (x.aps || 0) + " Wi-Fi, até " + x.dmax + " m"]; }) : [["", "vazia: o cálculo usa o pavimento abaixo"]]; } },
    { k: "lista", rotulo: "lista", tipo: "txt", padrao: "", se: function () { return false; } },
    c("nome", "Nome do pavimento", "txt", "", "Pavimento"), c("pontos", "Tomadas de dados e voz (RJ45)", "num", "", "Pavimento"),
    c("tel", "das quais, telefones alimentados por PoE", "num", "", "Pavimento"), c("cameras", "Câmeras IP", "num", "", "Pavimento"), c("aps", "Pontos de acesso Wi-Fi", "num", "", "Pavimento"),
    c("area", "Área do pavimento (opcional)", "num", "", "Pavimento", { un: "m²" }),
    c("dmin", "Menor distância do rack ao ponto", "num", "10", "Pavimento", { un: "m", ajuda: "pelo caminho do cabo" }),
    c("dmax", "Maior distância do rack ao ponto", "num", "", "Pavimento", { un: "m" }),
    c("dbk", "Distância até a sala principal (0 = é a principal)", "num", "0", "Pavimento", { un: "m" })];
  var DADOS = [
    c("categoria", "Categoria do cabo", "sel", "6", "Rede", { opcoes: [["5e", "5e"], ["6", "6"], ["6a", "6A"]] }),
    c("velocidade", "Velocidade até o ponto", "sel", "1", "Rede", { opcoes: [["1", "1 Gbit/s"], ["2.5", "2,5 Gbit/s"], ["10", "10 Gbit/s"]] }),
    c("portas", "Portas por switch", "sel", "24", "Rede", { opcoes: [["24", "24"], ["48", "48"]] }),
    c("reserva", "Reserva para crescimento", "num", "20", "Rede", { un: "%" }),
    c("patch", "Patch cords (soma das duas pontas)", "num", "10", "Rede", { un: "m" }), c("folga", "Folga de cabo por lance", "num", "3", "Rede", { un: "m" }),
    c("backbone", "Meio do backbone", "sel", "om3", "Rede", { opcoes: [["om3", "Fibra multimodo OM3"], ["om4", "Fibra multimodo OM4"], ["os2", "Fibra monomodo OS2"], ["utp", "Par trançado 6A"]] }),
    c("velBk", "Velocidade do backbone", "sel", "10", "Rede", { opcoes: [["1", "1 Gbit/s"], ["10", "10 Gbit/s"]] }),
    c("nobreak", "Nobreak no rack", "check", true, "Rede"),
    c("poeSw", "Orçamento PoE de cada switch", "num", "370", "PoE e câmeras", { un: "W", ajuda: "folha do switch" }),
    c("wCam", "Consumo de cada câmera", "num", "8", "PoE e câmeras", { un: "W" }), c("wAp", "Consumo de cada ponto de acesso", "num", "25", "PoE e câmeras", { un: "W" }),
    c("wTel", "Consumo de cada telefone", "num", "7", "PoE e câmeras", { un: "W" }),
    c("bitrate", "Taxa de gravação por câmera", "num", "4", "PoE e câmeras", { un: "Mbit/s" }), c("dias", "Dias guardados", "num", "30", "PoE e câmeras"),
    c("grava", "Tempo gravando", "num", "100", "PoE e câmeras", { un: "%" })];

  function pavimentoDosCampos(v, i) { var o = { nome: String(v.nome || "").trim() || "Pavimento " + (i + 1) }; CAMPOS_PAV.forEach(function (k) { o[k] = v[k]; }); return o; }
  function entrada(v) {
    var o = {}; DADOS.forEach(function (x) { o[x.k] = v[x.k]; });
    var L = lerLista(v.lista);
    o.pavimentos = L.length ? L : [pavimentoDosCampos(v, 0)];
    return o;
  }
  function figuras(r) { return [{ titulo: "Topologia", svg: D().topologia(r) }, { titulo: "Elevação dos racks", svg: D().racks(r) }]; }
  function quantidades(r) {
    var t = r.tot, L = [["Cabo " + r.cat.nome + " U/UTP, caixa de 305 m", t.caixas + " cx (" + Math.round(t.cabo) + " m)"], ["Tomada RJ45 " + r.cat.nome, t.enlaces + " un"],
      ["Patch panel 24 portas", t.panels + " un"], ["Switch " + Math.round(r.e.portas) + " portas" + (t.poe > 0 ? " PoE" : ""), t.switches + " un"], ["Organizador de cabos 1U", t.organizadores + " un"],
      ["Patch cord no rack", t.enlaces + " un"], ["Patch cord na área de trabalho", t.enlaces + " un"]];
    var porU = {}; r.andares.forEach(function (a) { porU[a.rack] = (porU[a.rack] || 0) + a.racks; });
    Object.keys(porU).forEach(function (u) { L.push(["Rack " + u + "U", porU[u] + " un"]); });
    if (r.e.nobreak) L.push(["Nobreak de rack", t.nobreaks + " un"]);
    if (t.distrib) L.push(["Switch de distribuição (sala principal)", t.distrib + " un"]);
    if (t.caboBk > 0) L.push(["Cabo categoria 6A para o backbone, caixa de 305 m", t.caixasBk + " cx (" + Math.round(t.caboBk) + " m)"]);
    if (t.fibra > 0) L.push(["Cabo " + r.bk.nome + " (" + r.andares.filter(function (a) { return a.fibras; }).map(function (a) { return a.fibras; }).join("/") + " fibras)", t.fibra + " m"], ["DIO óptico", t.dio + " un"]);
    if (t.cameras) L.push(["Câmera IP", t.cameras + " un"], ["Gravador (NVR) e discos", f2(r.tb) + " TB úteis"]);
    if (t.aps) L.push(["Ponto de acesso Wi-Fi", t.aps + " un"]);
    return L;
  }
  var CAB = {
    id: "ele-cab", chave: "raerp:eletrica:", titulo: "Cabeamento estruturado, Wi-Fi e câmeras", dados: DADOS, cargas: PAVS, rotulos: { cargas: "Pavimentos" },
    acoesCargas: [
      { rotulo: "Acrescentar à lista", fn: function (v) {
        var L = lerLista(v.lista), it = pavimentoDosCampos(v, L.length);
        var t = E().calcular((function () { var o = entrada(v); o.pavimentos = [it]; return o; })());
        if (!t.ok) return { erro: t.motivo };
        L.push(it); return { valores: { lista: JSON.stringify(L), nome: "" }, msg: it.nome + " entrou na lista (" + qtos(L.length, "pavimento", "pavimentos") + ")." };
      } },
      { rotulo: "Tirar o escolhido", fn: function (v) { var L = lerLista(v.lista), i = Number(v.remover); if (!L.length) return { erro: "A lista está vazia." }; if (v.remover === "" || !(i >= 0 && i < L.length)) i = 0; var x = L.splice(i, 1)[0]; return { valores: { lista: JSON.stringify(L), remover: "" }, msg: x.nome + " saiu da lista." }; } }],
    entrada: entrada, calcular: function (e) { return assinar(E().calcular(e), e); },
    resumo: function (r) {
      return destaques([["Enlaces", String(r.tot.enlaces)], ["Caixas de cabo", String(r.tot.caixas)], ["Switches", String(r.tot.switches)], ["PoE", Math.round(r.tot.poe) + " W"], ["Gravação", r.tot.cameras ? f2(r.tb) + " TB" : "sem câmeras"]]) +
        '<table class="nc-tab"><thead><tr><th>Pavimento</th><th>Enlaces</th><th>Lance médio</th><th>Rack</th><th>Calha</th></tr></thead><tbody>' + r.andares.map(function (a) { return "<tr><td>" + esc(a.nome) + "</td><td>" + a.enlaces + "</td><td>" + f1(a.lance) + " m</td><td>" + (a.racks > 1 ? a.racks + " × " : "") + a.rack + "U</td><td>" + (a.calha ? a.calha[0] + " × " + a.calha[1] : "dividir") + "</td></tr>"; }).join("") + "</tbody></table>" +
        '<table class="nc-tab"><thead><tr><th>Material</th><th>Quantidade</th></tr></thead><tbody>' + quantidades(r).map(function (x) { return "<tr><td>" + esc(x[0]) + "</td><td>" + esc(x[1]) + "</td></tr>"; }).join("") + "</tbody></table>";
    },
    opcoes3d: [], legenda3d: function () { return '<p class="nc-nota">Esquema: piso, rack (cinza escuro), lances (azul), pontos (verde) e a prumada do backbone. Até 40 lances por piso no desenho.</p>'; },
    cena: function (r) { return D().cena(r); }, figuras: figuras,
    docsTexto: "Memorial com verificações por pavimento, topologia, elevação dos racks e lista de materiais.",
    memorial: function (r) { return { titulo: "Cabeamento estruturado — " + qtos(r.andares.length, "pavimento", "pavimentos") + ", " + qtos(r.tot.enlaces, "enlace", "enlaces"), secoes: [], figuras: figuras(r), tituloQuantidades: "Materiais", quantitativos: quantidades(r), fontes: FONTES }; }
  };

  function abrir(f) { if (!liberada()) { status(TRANCADA); return null; } return global.NativCalcUI ? global.NativCalcUI.abrir(f) : null; }
  function registrar(reg) {
    var R = global.BimRibbon; if (!R || !reg || !global.EleCab) return false;
    R.acrescentar("instalacoes", "Instalações", "Dados e segurança", [
      { id: "ele-cab", rotulo: "Rede\nde dados", icone: "conexao", grande: true, dica: "Cabeamento estruturado: enlaces por pavimento, caixas de cabo, patch panels, switches, racks, PoE, câmeras e gravação, calhas, backbone, topologia, 3D e memorial. Cálculo de apoio — o engenheiro confere e assina (ART)." }]);
    reg["ele-cab"] = function () { abrir(CAB); return true; };
    return true;
  }

  var EleCabUI = { registrar: registrar, abrir: abrir, CAB: CAB, entrada: entrada, liberada: liberada };
  global.EleCabUI = EleCabUI;
  if (typeof module !== "undefined" && module.exports) module.exports = EleCabUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
