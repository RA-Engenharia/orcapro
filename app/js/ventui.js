/* =====================================================================
 * ventui.js — TELAS da ventilação e exaustão na janela única NATIV (27/12/2026). Só tela: as contas estão nos motores
 * js/vent*.js e os desenhos no js/ventdesenho.js. Fita: Instalações › Ventilação (ids vent-*).
 * ===================================================================== */
(function (global) {
  "use strict";
  var CHAVE = "raerp:climatizacao:";
  var TRANCADA = "Os cálculos de ventilação fazem parte do NativBIM Hidráulica e Climatização: a disciplina não está liberada nesta conta.";
  function status(t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); else if (global.UI && global.UI.toast) global.UI.toast(t); } catch (e) { /* sem barra */ } }
  function liberada() { try { var Dd = global.BimDisciplinas; return !(Dd && typeof Dd.trancada === "function" && Dd.trancada("hidraulica")); } catch (e) { return true; } }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function f0(v) { return v == null || !isFinite(v) ? "-" : String(Math.round(v)); }
  function f1(v) { return v == null || !isFinite(v) ? "-" : (Math.round(v * 10) / 10).toFixed(1).replace(".", ","); }
  function f2(v) { return v == null || !isFinite(v) ? "-" : (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }
  function assinar(r, e) { if (r && r.ok && global.NativCalc) r.assinatura = global.NativCalc.assinatura(e); return r; }
  function destaques(lista) { return '<div class="nc-destaques">' + lista.map(function (x) { return "<div><b>" + esc(x[1]) + "</b><span>" + esc(x[0]) + "</span></div>"; }).join("") + "</div>"; }
  function tabela(cab, linhas) { return '<table class="nc-tab"><thead><tr>' + cab.map(function (c) { return "<th>" + esc(c) + "</th>"; }).join("") + "</tr></thead><tbody>" + linhas.map(function (l) { return "<tr>" + l.map(function (c) { return "<td>" + esc(c) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>"; }
  function c(k, rotulo, tipo, padrao, grupo, extra) { var o = { k: k, rotulo: rotulo, tipo: tipo, padrao: padrao, grupo: grupo }; for (var x in extra || {}) o[x] = extra[x]; return o; }
  function D() { return global.VentDesenho; }
  function copiar(v) { var o = {}; Object.keys(v).forEach(function (k) { o[k] = v[k]; }); return o; }
  function lerLista(s) { try { var L = JSON.parse(s || "[]"); return Object.prototype.toString.call(L) === "[object Array]" ? L : []; } catch (e) { return []; } }

  /* ---------------------------------------------------------------- AMBIENTES DO MODELO */
  function estado() { var B = global.BIM, Ed = global.BimEdit; if (!B || !B.editarOps || !Ed) return null; try { return Ed.aplicar(B.editarOps()); } catch (e) { return null; } }
  function ambientesDoModelo() {
    var st = estado(); if (!st) return { erro: "Abra o projeto no 3D do BIM." };
    var L = (st.ambientes || []).filter(function (a) { return a && a.calc && a.calc.area > 0; }).map(function (a) {
      return { nome: a.nome || a.ocupacao || ("Ambiente " + a.id), area: f2(a.calc.area), altura: a.calc.altura > 0 ? f2(a.calc.altura) : "" };
    });
    return L.length ? { lista: L } : { erro: "O modelo não tem ambiente delimitado (Arquitetura › Ambiente)." };
  }

  /* lista editável: campo oculto "lista" (JSON) + seletor para tirar + botões. Mesmo padrão do quadro elétrico. */
  var LISTA_ATUAL = {};
  function camposLista(id, titulo, descrever) {
    return [{ k: "remover", rotulo: titulo, tipo: "sel", padrao: "", grupo: "Lista", se: function (v) { LISTA_ATUAL[id] = lerLista(v.lista); return true; },
      opcoes: function () { var L = LISTA_ATUAL[id] || []; return L.length ? L.map(function (x, i) { return [String(i), (i + 1) + ". " + descrever(x)]; }) : [["", "nada na lista ainda"]]; } },
      { k: "lista", rotulo: "lista", tipo: "txt", padrao: "", se: function () { return false; } }];
  }
  function tirar(v) { var L = lerLista(v.lista), i = Number(v.remover); if (v.remover === "" || !(i >= 0 && i < L.length)) i = 0; if (!L.length) return { erro: "A lista está vazia." }; var x = L.splice(i, 1)[0]; return { valores: { lista: JSON.stringify(L), remover: "" }, msg: x.nome + " saiu da lista." }; }
  function acrescentar(campos, validar) {
    return function (v) {
      var it = {}; campos.forEach(function (k) { it[k] = v[k]; });
      var L = lerLista(v.lista); it.nome = String(it.nome || "").trim() || ("Ambiente " + (L.length + 1));
      var err = validar(it); if (err) return { erro: err };
      L.push(it); return { valores: { lista: JSON.stringify(L), nome: "" }, msg: it.nome + " entrou na lista (" + L.length + ")." };
    };
  }

  function opcoes(obj) { return Object.keys(obj).map(function (k) { return [k, obj[k].nome]; }); }
  var METODOS = [["ashrae", "ASHRAE 62.1: por pessoa e por área"], ["re9", "27 m³/h por pessoa (critério da RE 9, revogada)"], ["residencial", "Residência (ASHRAE 62.2)"]];
  function naoRes(v) { return v.metodo !== "residencial"; }
  function eRes(v) { return v.metodo === "residencial"; }

  var REN_DADOS = [
    c("metodo", "Critério", "sel", "ashrae", "Critério", { opcoes: METODOS }),
    c("ez", "Distribuição do ar", "sel", "frio_teto", "Critério", { opcoes: function () { return opcoes(global.VentDados.EZ); }, se: function (v) { return v.metodo === "ashrae"; } }),
    c("atenderCO2", "Aumentar a vazão até o CO2 ficar no limite da NBR 17037", "check", true, "Critério", { se: naoRes }),
    c("areaRes", "Área útil da residência", "num", "", "Residência", { un: "m²", se: eRes }),
    c("quartos", "Número de quartos", "num", "", "Residência", { se: eRes }),
    c("equipamento", "Vazão do equipamento de ar externo (opcional)", "num", "", "Equipamento", { un: "m³/h" })];
  var REN_ITEM = ["nome", "uso", "area", "altura", "pessoas"];
  var REN_CARGAS = camposLista("ren", "Ambientes na lista", function (x) { var u = global.VentDados.USOS[x.uso]; return x.nome + " — " + (u ? u.nome : x.uso) + ", " + x.area + " m²" + (x.pessoas ? ", " + x.pessoas + " pessoas" : ""); }).concat([
    c("nome", "Nome", "txt", "", "Ambiente a acrescentar"),
    c("uso", "Uso", "sel", "escritorio", "Ambiente a acrescentar", { opcoes: function () { return opcoes(global.VentDados.USOS); } }),
    c("area", "Área", "num", "", "Ambiente a acrescentar", { un: "m²" }),
    c("altura", "Pé-direito (para trocas por hora)", "num", "", "Ambiente a acrescentar", { un: "m" }),
    c("pessoas", "Pessoas (vazio = pela densidade)", "num", "", "Ambiente a acrescentar")]);
  var USOS_RE = [["reuniao", /reuni/i], ["aula", /aula|classe/i], ["loja", /loja|venda/i], ["restaurante", /restaur|refeit/i], ["saguao", /saguão|saguao|lobby|recep/i], ["ginastica", /gin[aá]stica|aer[oó]bica|dan[cç]a/i], ["musculacao", /academia|muscula/i], ["quadra", /quadra|gin[aá]sio/i], ["deposito", /dep[oó]sito|almox/i], ["escritorio", /./]];
  function usoPeloNome(n) { for (var i = 0; i < USOS_RE.length; i++) if (USOS_RE[i][1].test(n)) return USOS_RE[i][0]; return "escritorio"; }
  var NAO_OCUPADO = /banh|wc|lavabo|sanit|circula|corredor|escada|garag|shaft|dml/i;

  var RENOVACAO = {
    id: "vent-renovacao", chave: CHAVE, titulo: "Renovação de ar externo", dados: REN_DADOS, cargas: REN_CARGAS,
    abas: ["dados", "cargas", "resultados", "simulacao", "detalhe", "docs"],
    acoesCargas: [
      { rotulo: "Acrescentar à lista", fn: acrescentar(REN_ITEM, function (it) { var t = global.VentAr.renovacao({ itens: [it] }); return t.ok ? "" : t.motivo; }) },
      { rotulo: "Tirar o escolhido", fn: tirar },
      { rotulo: "Puxar ambientes do modelo", fn: function (v) {
        var m = ambientesDoModelo(); if (m.erro) return m;
        var L = m.lista.filter(function (a) { return !NAO_OCUPADO.test(a.nome); }).map(function (a) { return { nome: a.nome, uso: usoPeloNome(a.nome), area: a.area, altura: a.altura, pessoas: "" }; });
        return { valores: { lista: JSON.stringify(L) }, msg: L.length + " ambiente(s) do modelo na lista (banheiros, circulação e garagem ficam na exaustão). Confira o uso e as pessoas de cada um." };
      } }],
    entrada: function (v) { return { metodo: v.metodo, ez: v.ez, atenderCO2: v.atenderCO2, areaRes: v.areaRes, quartos: v.quartos, equipamento: v.equipamento, itens: lerLista(v.lista) }; },
    calcular: function (e) { return assinar(global.VentAr.renovacao(e), e); },
    resumo: function (r) {
      if (r.metodo === "residencial") return destaques([["Ar externo", f0(r.total_m3h) + " m³/h"], ["Em L/s", f1(r.total_ls)]]);
      return destaques([["Ar externo total", f0(r.total_m3h) + " m³/h"], ["Pessoas", String(r.pessoas)], ["Por pessoa", r.pessoas ? f1(r.total_m3h / r.pessoas) + " m³/h" : "-"]]) +
        tabela(["Ambiente", "Pessoas", "m³/h", "Trocas/h", "CO2 (+ppm)"], r.zonas.map(function (z) { return [z.nome, z.pessoas + (z.estimada ? " (est.)" : ""), f0(z.m3h), f1(z.trocas), f0(z.dco2)]; }));
    },
    opcoes3d: [["solo", "Piso e nomes", true]], legenda3d: function () { return '<p class="nc-nota">Cada ambiente com a mesma área do projeto; a seta mostra o ar externo entrando. Laranja: CO2 acima de 700 ppm em ocupação contínua.</p>'; },
    cena: function (r) { return D().cena(r); }, figuras: function (r) { return [{ titulo: "Ar externo por ambiente", svg: D().barras(r) }]; },
    docsTexto: "Memorial com o critério, a vazão de cada ambiente, a conferência do CO2 e as fontes.",
    memorial: function (r) {
      var F = global.VentDados.FONTES, secoes = r.zonas && r.zonas.length ? [{ titulo: "Ambientes", html: tabelaDoc(["Ambiente", "Uso", "Área (m²)", "Pessoas", "Conta", "m³/h", "CO2 (+ppm)"], r.zonas.map(function (z) { return [z.nome, z.usoNome, f1(z.area), String(z.pessoas), z.passos, f0(z.m3h), f0(z.dco2)]; })) }] : [];
      return { titulo: "Renovação de ar externo", secoes: secoes, figuras: [{ titulo: "Ar externo por ambiente", svg: D().barras(r) }], tituloQuantidades: "Resumo",
        quantitativos: [["Ar externo total", f0(r.total_m3h) + " m³/h"]], fontes: [r.metodo === "re9" ? F.re9 : (r.metodo === "residencial" ? F.ashrae622 : F.ashrae621), F.nbr17037, F.co2] };
    }
  };
  function tabelaDoc(cab, linhas) { return '<table class="t"><thead><tr>' + cab.map(function (x) { return "<th>" + esc(x) + "</th>"; }).join("") + "</tr></thead><tbody>" + linhas.map(function (l) { return "<tr>" + l.map(function (x) { return "<td>" + esc(x) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>"; }

  var EX_ITEM = ["nome", "tipo", "qtd", "area", "altura", "regime", "trocas", "aberta"];
  function porPeca(v) { var t = global.VentDados.EXAUSTAO[v.tipo]; return !t || t.por === "un"; }
  var EX_CARGAS = camposLista("ex", "Ambientes na lista", function (x) { var t = global.VentDados.EXAUSTAO[x.tipo]; return x.nome + " — " + (t ? t.nome : x.tipo) + (t && t.por === "un" ? ", " + (x.qtd || 1) + " " + t.unidade : ", " + x.area + " m²"); }).concat([
    c("nome", "Nome", "txt", "", "Ambiente a acrescentar"),
    c("tipo", "Tipo", "sel", "banheiro", "Ambiente a acrescentar", { opcoes: function () { return opcoes(global.VentDados.EXAUSTAO); } }),
    c("qtd", "Quantidade de peças", "num", "1", "Ambiente a acrescentar", { se: porPeca }),
    c("regime", "Funcionamento", "sel", "inter", "Ambiente a acrescentar", { opcoes: [["inter", "Intermitente ou uso pesado"], ["cont", "Contínuo"]] }),
    c("area", "Área", "num", "", "Ambiente a acrescentar", { un: "m²" }),
    c("altura", "Pé-direito", "num", "", "Ambiente a acrescentar", { un: "m" }),
    c("trocas", "Trocas por hora exigidas (opcional)", "num", "", "Ambiente a acrescentar", { ajuda: "do Código de Obras; vale a maior vazão" }),
    c("aberta", "Garagem com 2 lados ou mais pelo menos 50 % abertos", "check", false, "Ambiente a acrescentar", { se: function (v) { return v.tipo === "garagem"; } })]);
  var EXAUSTAO = {
    id: "vent-exaustao", chave: CHAVE, titulo: "Exaustão mecânica", cargas: EX_CARGAS,
    dados: [c("equipamento", "Vazão do exaustor escolhido (opcional)", "num", "", "Equipamento", { un: "m³/h", ajuda: "do catálogo, na pressão do sistema" })],
    acoesCargas: [
      { rotulo: "Acrescentar à lista", fn: acrescentar(EX_ITEM, function (it) { var t = global.VentAr.exaustao({ itens: [it] }); return t.ok ? "" : t.motivo; }) },
      { rotulo: "Tirar o escolhido", fn: tirar },
      { rotulo: "Puxar banheiros e garagem do modelo", fn: function (v) {
        var m = ambientesDoModelo(); if (m.erro) return m;
        var L = [];
        m.lista.forEach(function (a) {
          var t = /banh|wc|lavabo/i.test(a.nome) ? "banheiro" : /sanit/i.test(a.nome) ? "sanitario" : /garag/i.test(a.nome) ? "garagem" : /cozinha|copa/i.test(a.nome) ? "cozinha_res" : /dml|lixo/i.test(a.nome) ? "dml" : null;
          if (t) L.push({ nome: a.nome, tipo: t, qtd: "1", area: a.area, altura: a.altura, regime: "inter", trocas: "", aberta: false });
        });
        return L.length ? { valores: { lista: JSON.stringify(L) }, msg: L.length + " ambiente(s) na lista. Confira a quantidade de peças de cada um." } : { erro: "Não achei banheiro, sanitário, cozinha, garagem ou DML entre os ambientes do modelo." };
      } }],
    entrada: function (v) { return { equipamento: v.equipamento, itens: lerLista(v.lista) }; },
    calcular: function (e) { return assinar(global.VentAr.exaustao(e), e); },
    resumo: function (r) {
      return destaques([["Exaustão total", f0(r.total_m3h) + " m³/h"], ["Ar de reposição", f0(r.total_m3h) + " m³/h"]]) +
        tabela(["Ambiente", "Tipo", "m³/h", "Trocas/h"], r.linhas.map(function (l) { return [l.nome, l.tipoNome, f0(l.m3h), f1(l.trocas)]; }));
    },
    opcoes3d: [["solo", "Piso e nomes", true]], legenda3d: function () { return '<p class="nc-nota">Cada ambiente com a mesma área; a seta mostra o ar sendo retirado.</p>'; },
    cena: function (r) { return D().cena(r); }, figuras: function (r) { return [{ titulo: "Exaustão por ambiente", svg: D().barras(r) }]; },
    docsTexto: "Memorial com a vazão de cada ambiente, o ar de reposição e as fontes.",
    memorial: function (r) {
      return { titulo: "Exaustão mecânica", secoes: [{ titulo: "Ambientes", html: tabelaDoc(["Ambiente", "Tipo", "Conta", "m³/h", "Trocas/h"], r.linhas.map(function (l) { return [l.nome, l.tipoNome, l.passos, f0(l.m3h), f1(l.trocas)]; })) }],
        figuras: [{ titulo: "Exaustão por ambiente", svg: D().barras(r) }], tituloQuantidades: "Resumo", quantitativos: [["Exaustão total", f0(r.total_m3h) + " m³/h"]], fontes: [global.VentDados.FONTES.ashrae621ex] };
    }
  };

  /* ---------------------------------------------------------------- COIFA DE COZINHA PROFISSIONAL */
  function eI(v) { return v.metodo !== "II"; }
  function eII(v) { return v.metodo === "II"; }
  function usaI(k) { return function (v) { if (v.metodo === "II") return k === "b" || k === "h"; var x = global.VentDados.COIFA1[v.coifa || "parede"]; return !!x && (!x.usa ? true : !!x.usa[k]); }; }
  function temBeiral(v) { var x = v.metodo === "II" ? v.tipo : v.coifa; return x !== "lavaloucas" && x !== "prateleira"; }
  var COIFA = {
    id: "vent-coifa", chave: CHAVE, titulo: "Coifa de cozinha profissional", abas: ["dados", "resultados", "simulacao", "detalhe", "docs"],
    dados: [
      c("metodo", "Forma de calcular", "sel", "I", "Critério", { opcoes: [["I", "Pela geometria da coifa (NBR 14518)"], ["II", "Pela severidade da cocção (vazão por metro)"]] }),
      c("coifa", "Tipo de coifa", "sel", "parede", "Coifa", { opcoes: function () { return opcoes(global.VentDados.COIFA1); }, se: eI }),
      c("tipo", "Tipo de coifa", "sel", "parede", "Coifa", { opcoes: function () { return opcoes(global.VentDados.COIFA2); }, se: eII }),
      c("severidade", "Severidade da cocção", "sel", "moderado", "Coifa", { opcoes: function () { var s = global.VentDados.SEVERIDADE; return Object.keys(s).map(function (k) { return [k, s[k]]; }); }, se: eII }),
      c("L", "Comprimento da coifa", "num", "", "Coifa", { un: "m", ajuda: "na lava-louça, a largura da boca" }),
      c("b", "Largura da coifa", "num", "", "Coifa", { un: "m", se: usaI("b") }),
      c("h", "Altura da borda da coifa até a cocção", "num", "1", "Coifa", { un: "m", se: usaI("h"), ajuda: "na lava-louça, a altura da boca" }),
      c("bocas", "Quantidade de bocas", "num", "1", "Coifa", { se: function (v) { return v.metodo !== "II" && v.coifa === "lavaloucas"; } }),
      c("La", "Comprimento do conjunto de equipamentos", "num", "", "Equipamentos embaixo (para o beiral)", { un: "m", se: temBeiral }),
      c("ba", "Largura do conjunto de equipamentos", "num", "", "Equipamentos embaixo (para o beiral)", { un: "m", se: temBeiral }),
      c("duto", "Formato do duto", "sel", "redondo", "Duto e exaustor", { opcoes: [["redondo", "Redondo"], ["retangular", "Retangular"]] }),
      c("d", "Diâmetro interno do duto", "num", "", "Duto e exaustor", { un: "mm", se: function (v) { return v.duto !== "retangular"; } }),
      c("dl", "Largura interna do duto", "num", "", "Duto e exaustor", { un: "mm", se: function (v) { return v.duto === "retangular"; } }),
      c("da", "Altura interna do duto", "num", "", "Duto e exaustor", { un: "mm", se: function (v) { return v.duto === "retangular"; } }),
      c("equipamento", "Vazão do exaustor escolhido (opcional)", "num", "", "Duto e exaustor", { un: "m³/h" })],
    entrada: function (v) { return copiar(v); },
    calcular: function (e) { return assinar(global.VentCoifa.calcular(e), e); },
    resumo: function (r) {
      return destaques([["Exaustão", f0(r.total_m3h) + " m³/h"], ["Ar de reposição", f0(r.reposicao[0]) + " a " + f0(r.reposicao[1]) + " m³/h"], r.duto.v != null ? ["Velocidade no duto", f1(r.duto.v) + " m/s"] : ["Duto sugerido", "Ø " + r.duto.dSugerido + " mm"]]) +
        '<p class="nc-nota">' + esc(r.nomeCoifa + ": " + r.passos) + "</p>";
    },
    opcoes3d: [["solo", "Piso, parede e nomes", true]],
    legenda3d: function () { return '<p class="nc-nota">Coifa em azul, equipamentos embaixo e a saída do duto, nas medidas informadas (o que não foi informado aparece em tamanho ilustrativo).</p>'; },
    cena: function (r) { return D().cenaCoifa(r); }, figuras: function (r) { return [{ titulo: "Coifa: frente e planta", svg: D().coifa(r) }]; },
    docsTexto: "Memorial com a vazão da coifa, o duto, o ar de reposição e as fontes.",
    memorial: function (r) {
      var F = global.VentDados.FONTES;
      return { titulo: "Coifa de cozinha profissional", secoes: [{ titulo: "Coifa", html: tabelaDoc(["Item", "Valor"], [["Tipo", r.nomeCoifa], ["Conta", r.passos], ["Medidas", f2(r.L) + (r.b ? " × " + f2(r.b) : "") + " m" + (r.h ? ", h " + f2(r.h) + " m" : "")], ["Exaustão", f0(r.total_m3h) + " m³/h"], ["Ar de reposição", f0(r.reposicao[0]) + " a " + f0(r.reposicao[1]) + " m³/h"]]) }],
        figuras: [{ titulo: "Coifa: frente e planta", svg: D().coifa(r) }], tituloQuantidades: "Resumo", quantitativos: [["Exaustão da coifa", f0(r.total_m3h) + " m³/h"]], fontes: r.metodo === "I" ? [F.nbr14518, F.nbr14518p] : [F.nbr14518p] };
    }
  };

  /* ---------------------------------------------------------------- REDE DE DUTOS */
  var TRECHO = ["nome", "pai", "q", "L", "c90", "c45", "derivacao", "k", "dp"];
  var DUTO_CARGAS = camposLista("duto", "Trechos na lista", function (x) { return x.nome + " — sai de " + (x.pai || "ventilador") + ", " + x.L + " m" + (x.q ? ", boca de " + x.q + " m³/h" : ""); }).concat([
    c("nome", "Nome do trecho", "txt", "", "Trecho a acrescentar"),
    c("pai", "Sai de", "sel", "", "Trecho a acrescentar", { opcoes: function () { return [["", "Ventilador"]].concat((LISTA_ATUAL.duto || []).map(function (x) { return [x.nome, x.nome]; })); } }),
    c("L", "Comprimento", "num", "", "Trecho a acrescentar", { un: "m" }),
    c("q", "Vazão da boca no fim do trecho", "num", "", "Trecho a acrescentar", { un: "m³/h", ajuda: "vazio se o trecho só leva o ar adiante" }),
    c("dp", "Perda da grelha ou difusor", "num", "", "Trecho a acrescentar", { un: "Pa", ajuda: "do catálogo, na vazão da boca" }),
    c("c90", "Curvas de 90°", "num", "", "Trecho a acrescentar"),
    c("c45", "Curvas de 45°", "num", "", "Trecho a acrescentar"),
    c("derivacao", "É um ramal que sai do tronco (derivação)", "check", false, "Trecho a acrescentar"),
    c("k", "Outros coeficientes K (reduções, registros)", "num", "", "Trecho a acrescentar")]);
  function acrescentarTrecho(v) {
    var L = lerLista(v.lista), it = {}; TRECHO.forEach(function (k) { it[k] = v[k]; });
    it.nome = String(it.nome || "").trim() || ("T" + (L.length + 1));
    if (L.some(function (x) { return x.nome === it.nome; })) return { erro: "Já existe um trecho com o nome \"" + it.nome + "\". Dê outro nome." };
    var comp = global.VentAr.num(it.L); if (comp == null || comp < 0) return { erro: "Informe o comprimento do trecho (m)." };
    if (it.pai && !L.some(function (x) { return x.nome === it.pai; })) it.pai = "";
    L.push(it);
    return { valores: { lista: JSON.stringify(L), nome: "", q: "", c90: "", c45: "", k: "", pai: it.nome, derivacao: false }, msg: it.nome + " entrou na rede (" + L.length + " trecho(s))." };
  }
  /* tirar um trecho do meio não pode deixar os de baixo soltos: eles passam a sair de onde ele saía */
  function tirarTrecho(v) {
    var L = lerLista(v.lista), i = Number(v.remover); if (!L.length) return { erro: "A lista está vazia." }; if (v.remover === "" || !(i >= 0 && i < L.length)) i = 0;
    var x = L.splice(i, 1)[0]; L.forEach(function (y) { if (y.pai === x.nome) y.pai = x.pai; });
    return { valores: { lista: JSON.stringify(L), remover: "", pai: "" }, msg: x.nome + " saiu da rede." };
  }
  var DUTOS = {
    id: "vent-dutos", chave: CHAVE, titulo: "Rede de dutos e ventilador", cargas: DUTO_CARGAS,
    abas: ["dados", "cargas", "resultados", "simulacao", "detalhe", "docs"],
    dados: [
      c("uso", "Tipo de prédio (velocidade máxima)", "sel", "publico", "Critério", { opcoes: function () { var u = global.VentDados.DUTO.usos; return Object.keys(u).map(function (k) { return [k, u[k]]; }); } }),
      c("R", "Perda por metro de projeto", "num", "1,0", "Critério", { un: "Pa/m" }),
      c("forma", "Formato do duto", "sel", "redondo", "Duto", { opcoes: [["redondo", "Redondo"], ["retangular", "Retangular"]] }),
      c("altura", "Altura do duto retangular", "num", "300", "Duto", { un: "mm", se: function (v) { return v.forma === "retangular"; } }),
      c("material", "Rugosidade", "sel", "galvanizado", "Duto", { opcoes: [["galvanizado", "Chapa galvanizada (0,09 mm)"], ["abaco", "Chapa, valor de ábaco (0,15 mm)"]] }),
      c("curva", "Tipo das curvas", "sel", "raio", "Duto", { opcoes: function () { var u = global.VentDados.DUTO.curvas; return Object.keys(u).map(function (k) { return [k, u[k]]; }); } }),
      c("dpEquip", "Filtro, serpentina e acessórios no ventilador", "num", "", "Ventilador", { un: "Pa", ajuda: "do catálogo; 0 se não houver" }),
      c("rendimento", "Rendimento do ventilador", "num", "", "Ventilador", { un: "%", ajuda: "do catálogo" }),
      c("fanQ", "Vazão do ventilador escolhido (opcional)", "num", "", "Ventilador", { un: "m³/h" }),
      c("fanP", "Pressão estática nessa vazão (opcional)", "num", "", "Ventilador", { un: "Pa" })],
    acoesCargas: [{ rotulo: "Acrescentar trecho", fn: acrescentarTrecho }, { rotulo: "Tirar o escolhido", fn: tirarTrecho }],
    entrada: function (v) { var e = copiar(v); delete e.lista; TRECHO.concat(["remover"]).forEach(function (k) { delete e[k]; }); e.trechos = lerLista(v.lista); return e; },
    calcular: function (e) { return assinar(global.VentDutos.calcular(e), e); },
    resumo: function (r) {
      return destaques([["Vazão do ventilador", f0(r.total_m3h) + " m³/h"], ["Pressão", f0(r.dpTotal) + " Pa"], r.motorCv ? ["Motor", String(r.motorCv).replace(".", ",") + " cv"] : ["Potência no ar", f0(r.potAr_W) + " W"]]) +
        '<p class="nc-nota">Caminho que define a pressão: ' + esc(r.caminho.join(" → ")) + ".</p>" +
        tabela(["Trecho", "m³/h", "Duto (mm)", "m/s", "Pa"], r.trechos.map(function (t) { return [t.nome, f0(t.Q), t.medida, f1(t.v), f1(t.dp)]; })) +
        (r.bocas.length > 1 ? tabela(["Boca", "Sobra a regular (Pa)"], r.bocas.map(function (b) { return [b.nome, f0(b.sobra)]; })) : "");
    },
    opcoes3d: [["solo", "Bocas, ventilador e nomes", true]], legenda3d: function () { return '<p class="nc-nota">Arranjo ilustrativo com os comprimentos e diâmetros calculados; em vermelho, o caminho que define a pressão.</p>'; },
    cena: function (r) { return D().cenaRede(r); }, figuras: function (r) { return [{ titulo: "Esquema da rede", svg: D().rede(r) }]; },
    docsTexto: "Memorial com os trechos, a pressão do ventilador, a regulagem das bocas e as fontes.",
    memorial: function (r) {
      var F = global.VentDados.FONTES;
      return { titulo: "Rede de dutos e ventilador", secoes: [{ titulo: "Trechos", html: tabelaDoc(["Trecho", "Sai de", "m³/h", "L (m)", "Duto (mm)", "m/s", "Pa/m", "K", "Δp (Pa)"], r.trechos.map(function (t) { return [t.nome, t.pai || "ventilador", f0(t.Q), f1(t.L), t.medida, f1(t.v), f2(t.r), f2(t.K), f1(t.dp)]; })) },
        { titulo: "Bocas", html: tabelaDoc(["Boca", "m³/h", "Perda até ela (Pa)", "Sobra a regular (Pa)"], r.bocas.map(function (b) { return [b.nome, f0(b.q), f0(b.acum), f0(b.sobra)]; })) }],
        figuras: [{ titulo: "Esquema da rede", svg: D().rede(r) }], tituloQuantidades: "Ventilador",
        quantitativos: [["Vazão", f0(r.total_m3h) + " m³/h"], ["Pressão", f0(r.dpTotal) + " Pa"]].concat(r.motorCv ? [["Motor", String(r.motorCv).replace(".", ",") + " cv"]] : []), fontes: [F.duto, F.dutoK, F.atrito] };
    }
  };

  /* ---------------------------------------------------------------- PISO RADIANTE */
  var PISO_ITEM = ["nome", "area", "carga", "zona", "dist"];
  var PISO_CARGAS = camposLista("piso", "Ambientes na lista", function (x) { return x.nome + " — " + x.area + " m², " + x.carga + " W"; }).concat([
    c("nome", "Nome", "txt", "", "Ambiente a acrescentar"),
    c("area", "Área de piso aquecida", "num", "", "Ambiente a acrescentar", { un: "m²" }),
    c("carga", "Carga térmica de aquecimento", "num", "", "Ambiente a acrescentar", { un: "W" }),
    c("zona", "Tipo de área", "sel", "ocupada", "Ambiente a acrescentar", { opcoes: function () { return opcoes(global.VentDados.PISO.zonas); } }),
    c("dist", "Distância até o coletor", "num", "", "Ambiente a acrescentar", { un: "m" })]);
  var PISO = {
    id: "vent-piso", chave: CHAVE, titulo: "Piso radiante (água)", cargas: PISO_CARGAS,
    abas: ["dados", "cargas", "resultados", "simulacao", "detalhe", "docs"],
    dados: [
      c("passo", "Passo entre os tubos", "sel", "20", "Tubo", { opcoes: [["10", "10 cm"], ["15", "15 cm"], ["20", "20 cm"], ["25", "25 cm"], ["30", "30 cm"]] }),
      c("dint", "Diâmetro interno do tubo", "num", "12", "Tubo", { un: "mm", ajuda: "tubo de 16 × 2 = 12 mm" }),
      c("compMax", "Comprimento máximo do circuito", "num", "", "Tubo", { un: "m", ajuda: "do fabricante do tubo" }),
      c("sigma", "Queda de temperatura da água", "num", "5", "Água", { un: "K", ajuda: "até 5 K (EN 1264)" }),
      c("perdas", "Perdas para baixo da laje", "num", "", "Água", { un: "%", ajuda: "dependem do isolamento" })],
    acoesCargas: [{ rotulo: "Acrescentar à lista", fn: acrescentar(PISO_ITEM, function (it) { var t = global.VentPiso.calcular({ ambientes: [it] }); return t.ok ? "" : t.motivo; }) }, { rotulo: "Tirar o escolhido", fn: tirar }],
    entrada: function (v) { return { ambientes: lerLista(v.lista), passo: v.passo, sigma: v.sigma, dint: v.dint, perdas: v.perdas, compMax: v.compMax }; },
    calcular: function (e) { return assinar(global.VentPiso.calcular(e), e); },
    resumo: function (r) {
      return destaques([["Potência no circuito", f0(r.total_W) + " W"], ["Vazão da bomba", f0(r.total_lh) + " L/h"], ["Tubo", f0(r.total_m) + " m em " + r.circuitos + " circuito(s)"]]) +
        tabela(["Ambiente", "W/m²", "Piso °C", "Circuitos", "L/h cada", "kPa"], r.ambientes.map(function (a) { return [a.nome, f0(a.q), f1(a.tPiso), a.circuitos + " × " + f0(a.comprimento) + " m", f0(a.vazao_lh), f1(a.dp_kPa)]; }));
    },
    opcoes3d: [["solo", "Piso e nomes", true]], legenda3d: function () { return '<p class="nc-nota">Cada ambiente num quadrado de mesma área, com a serpentina no passo escolhido. Vermelho: pede mais calor do que o piso pode dar.</p>'; },
    cena: function (r) { return D().cenaPiso(r); }, figuras: function (r) { return [{ titulo: "Serpentinas", svg: D().piso(r) }]; },
    docsTexto: "Memorial com o calor por m², a temperatura do piso, os circuitos, a vazão e as fontes.",
    memorial: function (r) {
      var F = global.VentDados.FONTES;
      return { titulo: "Piso radiante (água)", secoes: [{ titulo: "Ambientes", html: tabelaDoc(["Ambiente", "Área (m²)", "Carga (W)", "W/m²", "Limite", "Piso °C", "Circuitos", "L/h cada", "m/s", "kPa"], r.ambientes.map(function (a) { return [a.nome, f1(a.area), f0(a.carga), f0(a.q), f0(a.qLim), f1(a.tPiso), a.circuitos + " × " + f0(a.comprimento) + " m", f0(a.vazao_lh), f2(a.v), f1(a.dp_kPa)]; })) }],
        figuras: [{ titulo: "Serpentinas", svg: D().piso(r) }], tituloQuantidades: "Quantidades",
        quantitativos: [["Tubo (sem perdas de corte)", f0(r.total_m) + " m"], ["Circuitos", String(r.circuitos)], ["Vazão", f0(r.total_lh) + " L/h"]], fontes: [F.en1264, F.agua] };
    }
  };

  var FERRAMENTAS = [
    { id: "vent-renovacao", f: RENOVACAO, rotulo: "Renovação\nde ar", icone: "calculadora", dica: "Ar externo por ambiente (por pessoa e por área, ou por residência), conferência do CO2 pela NBR 17037, 3D e memorial. Cálculo de apoio: o engenheiro confere e assina (ART)." },
    { id: "vent-exaustao", f: EXAUSTAO, rotulo: "Exaustão", icone: "calculadora", dica: "Vazão de exaustão de banheiros, sanitários, chuveiros, cozinha, garagem e depósitos, ar de reposição, 3D e memorial." },
    { id: "vent-coifa", f: COIFA, rotulo: "Coifa de\ncozinha", icone: "calculadora", dica: "Vazão da coifa de cozinha profissional (NBR 14518), beiral, velocidade no duto, ar de reposição, 3D e memorial." },
    { id: "vent-dutos", f: DUTOS, rotulo: "Rede de\ndutos", icone: "calculadora", dica: "Dimensiona a rede de dutos trecho a trecho, acha a pressão do ventilador e o motor, com a regulagem de cada boca, 3D e memorial." },
    { id: "vent-piso", f: PISO, rotulo: "Piso\nradiante", icone: "calculadora", dica: "Piso radiante com água: calor por m², temperatura do piso, circuitos, vazão e perda de carga (EN 1264), 3D e memorial." }];

  function abrir(f) { if (!liberada()) { status(TRANCADA); return null; } return global.NativCalcUI ? global.NativCalcUI.abrir(f) : null; }
  function registrar(reg) {
    var R = global.BimRibbon; if (!R || !reg || !global.VentAr) return false;
    var lista = FERRAMENTAS;
    R.acrescentar("instalacoes", "Instalações", "Ventilação", lista.map(function (x) { return { id: x.id, rotulo: x.rotulo, icone: x.icone, grande: true, dica: x.dica }; }));
    lista.forEach(function (x) { reg[x.id] = function () { abrir(x.f); return true; }; });
    return true;
  }

  var VentUI = { registrar: registrar, abrir: abrir, FERRAMENTAS: FERRAMENTAS, RENOVACAO: RENOVACAO, EXAUSTAO: EXAUSTAO, COIFA: COIFA, DUTOS: DUTOS, PISO: PISO, liberada: liberada };
  global.VentUI = VentUI;
  if (typeof module !== "undefined" && module.exports) module.exports = VentUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
