/* =====================================================================
 * incestados.js — O CORPO DE BOMBEIROS DE CADA ESTADO: o que já foi lido, de onde, e o que falta (Fase 8, 29/12/2026). Só dados e leitura, ES5.
 *
 *   IncEstados.lista() → as 27 UFs em ordem      IncEstados.de(uf) → { uf, nome, orgao, pronto, normas[], regras[], falta[] }
 *   IncEstados.html(uf) → o quadro que a tela das folhas mostra
 *
 * ⚠ SÓ GERA FOLHA o estado com perfil COMPLETO em js/pscipdados.js (hoje, Minas Gerais). Estar aqui NÃO libera nada: `pronto` é lido de lá, nunca escrito aqui.
 *   Emprestar as regras de Minas para outro estado daria folha bonita e protocolo recusado: Goiás pede DWF em camadas, o Espírito Santo pede DWG de 2012, o Pará pede DWFx.
 * conf: "lido" = o texto oficial foi lido inteiro nesse ponto · "extrato" = tirado do documento oficial por leitura automática, conferir no PDF antes de usar ·
 *       "conferir" = veio de levantamento de terceiro, o texto oficial não foi lido · "titulo" = a lei existe e vigora, o conteúdo não foi lido
 * Pesquisa de 29/12/2026.
 * ===================================================================== */
(function (global) {
  "use strict";
  var LIDO_EM = "29/12/2026", CONF = { lido: "lido no texto oficial", extrato: "extraído do texto oficial, conferir no PDF", conferir: "texto oficial não lido, conferir", titulo: "só o título foi conferido" };
  function n(t, conf, link) { return { texto: t, conf: conf, link: link || "" }; }
  function r(tema, t, item, conf) { return { tema: tema, texto: t, item: item, conf: conf }; }
  var GOK = "https://www.bombeiros.go.gov.br/wp-content/uploads/2026/05/NT-01_2026_-_Procedimentos_Administrativos-ANEXO-K.pdf";
  var D = {
    AC: { nome: "Acre", orgao: "CBMAC", normas: [n("NT 01, Anexo K: análise digital de projeto", "extrato", "https://www.cbmac.ac.gov.br/wp-content/uploads/2025/03/NT-01-Anexo-K-Analise-digital-de-projeto-de-seguranca-contra-incendio-e-panico.pdf"), n("NT 04: símbolos gráficos", "titulo", "https://cbmac.ac.gov.br/wp-content/uploads/2025/03/NT-04-Simbolos-graficos.pdf")],
      regras: [r("Arquivo", "um DWF com todas as pranchas, até 10 MB", "1.10 e 2.1.1", "extrato"), r("Escala", "planta, corte e elevação até 1/125; cobertura 1/200; implantação 1/500", "2.3", "extrato"), r("Cor", "medidas em vermelho, rotas de fuga em verde, áreas frias em azul, o resto preto ou cinza", "2.4", "extrato"), r("Camadas", "uma por sistema, com nomes INC_", "2.1.2.2", "extrato")] },
    AL: { nome: "Alagoas", orgao: "CBMAL" }, AP: { nome: "Amapá", orgao: "CBMAP" }, AM: { nome: "Amazonas", orgao: "CBMAM" },
    BA: { nome: "Bahia", orgao: "CBMBA", normas: [n("Lei 12.929 e Decreto 16.302, de 27/08/2015", "titulo", "https://www.legisweb.com.br/legislacao/?id=302697")] },
    CE: { nome: "Ceará", orgao: "CBMCE", normas: [n("Lei 13.556, de 29/12/2004", "titulo", "https://www.legisweb.com.br/legislacao/?id=122456"), n("Portaria 618, de 14/08/2025: fiscalização e multa, sem regra de desenho", "extrato", "https://www.normasbrasil.com.br/norma/portaria-618-2025-ce_485141.html")] },
    DF: { nome: "Distrito Federal", orgao: "CBMDF", normas: [n("Decreto 21.361, de 20/07/2000", "titulo", "https://www.legisweb.com.br/legislacao/?id=123666")] },
    ES: { nome: "Espírito Santo", orgao: "CBMES", normas: [n("Decreto 2.423-R, de 15/12/2009, alterado pelo 3.823-R", "titulo", "https://www.normasbrasil.com.br/norma/decreto-2423-2009-es_126165.html"), n("NT 01/2015, Parte 2: apresentação de projeto técnico", "extrato", "https://cb.es.gov.br/Media/CBMES/PDF's/Legislacao/378%20-%20R%20-%20Anexo%20-%20NT01-PARTE02.pdf")],
      regras: [r("Arquivo", "um DWG, versão 2012 ou anterior, tudo no espaço Model", "5.5.2.1.2 a) e c)", "extrato"), r("Escala", "desenho em 1:1; impressão de planta e corte no mínimo em 1/100", "5.5.2.1.2 e) e 5.5.1.1.1.2 f)", "extrato"), r("Cor", "medidas e notas de incêndio em vermelho, o resto em branco ou cinza", "5.5.2.1.2 h)", "extrato"), r("Folha", "de A4 a A1, carimbo acima da legenda", "5.5.1.1.1.2", "extrato"), r("Primeira folha", "quadro de áreas, legenda de símbolos e quadro-resumo", "5.5.1.1.1.2 g)", "extrato")] },
    GO: { nome: "Goiás", orgao: "CBMGO", normas: [n("NT 01/2026, Anexo K: apresentação das medidas no projeto", "lido", GOK), n("NT 04/2026: símbolos gráficos (Portaria 3923, de 23/06/2026)", "lido", "https://www.bombeiros.go.gov.br/wp-content/uploads/2026/06/NT-04_2026_-_Simbolos_graficos.pdf")],
      regras: [r("Arquivo", "um DWF com todas as pranchas, uma por página, até 40 MB", "1.1.1 e 1.1.2.3", "lido"), r("Camadas", "uma por sistema: INC_extintores de incêndio, INC_hidrantes e mangotinhos, INC_saídas de emergência e outras", "1.1.2.3", "lido"), r("Carimbo", "chancela do site do CBMGO sem mudar o tamanho, com endereço e todos os responsáveis técnicos", "1.1.2.3.1 e 1.2", "lido"), r("Escala", "a das normas oficiais", "1.3", "lido"), r("Cor", "medidas de segurança em vermelho", "1.4.1", "lido"), r("Desenhos", "planta baixa, implantação, situação, cobertura, dois cortes e fachadas", "1.5.1", "lido"), r("Primeira folha", "legenda, quadro de áreas, detalhe de extintor, hidrante e bomba, isométrico", "1.5.5.1", "lido")],
      falta: ["Gravar DWF com camadas (o programa grava DWG, DXF e PDF)", "Tabelas de exigência por ocupação de Goiás", "Chancela oficial do CBMGO"] },
    MA: { nome: "Maranhão", orgao: "CBMMA", normas: [n("Lei 11.390, de 21/12/2020", "titulo", "https://www.normasbrasil.com.br/norma/lei-11390-2020-ma_406995.html")] },
    MT: { nome: "Mato Grosso", orgao: "CBMMT", normas: [n("Lei 10.402, de 25/05/2016", "titulo", "https://www.normasbrasil.com.br/norma/lei-10402-2016-mt_324180.html"), n("NTCB 05/2025: símbolos gráficos", "conferir")] },
    MS: { nome: "Mato Grosso do Sul", orgao: "CBMMS", normas: [n("Lei 4.335, de 10/04/2013", "titulo", "https://www.normasbrasil.com.br/norma/lei-4335-2013-ms_253259.html")] },
    MG: { nome: "Minas Gerais", orgao: "CBMMG", normas: [n("Decreto 47.998/2020; IT 01, 10ª edição; IT 03, 2ª edição (2026)", "lido", "https://bombeiros.mg.gov.br/storage/files/shares/intrucoestecnicas/IT_01_10a_Ed_portaria_72.pdf")] },
    PA: { nome: "Pará", orgao: "CBMPA", normas: [n("Portaria 734, de 20/10/2020: análise de projeto digital", "extrato", "https://bombeiros.pa.gov.br/wp-content/uploads/2021/02/Portaria-no-734-de-20-de-outubro-de-2020-Analise-de-projeto-em-formato-digital.pdf"), n("IT 01, Parte V: símbolos gráficos", "titulo", "https://www.bombeiros.pa.gov.br/wp-content/uploads/2021/04/IT-01-PARTE-V-SIMBOLOS-GRAFICOS-1.pdf")],
      regras: [r("Arquivo", "um DWF ou DWFx, uma prancha por página, até 100 MB", "2.2", "extrato"), r("Camadas e cores", "uma camada por sistema, com sigla e cor de tabela própria", "3.2 e 3.3", "extrato"), r("Carimbo", "chancela no canto inferior direito, com latitude e longitude", "2.4 e 2.20", "extrato"), r("Folha", "A0 de preferência, numeradas", "2.2 i) e o)", "extrato")] },
    PB: { nome: "Paraíba", orgao: "CBMPB", normas: [n("Lei 9.625, de 27/12/2011", "titulo", "https://www.normasbrasil.com.br/norma/lei-9625-2011-pb_145699.html")] },
    PR: { nome: "Paraná", orgao: "CBMPR", normas: [n("NPA 002 (Portaria 260/2023): projeto técnico e memorial simplificado", "extrato", "https://www.bombeiros.pr.gov.br/sites/bombeiros/arquivos_restritos/files/documento/2023-06/npa_002_1.pdf"), n("NPT 001, Parte 2: minuta em consulta pública de abril de 2024", "extrato", "https://www.bombeiros.pr.gov.br/sites/bombeiros/arquivos_restritos/files/documento/2024-04/consulta_publica_norma_npt001_parte2_1.pdf"), n("NPT 004: símbolos gráficos", "titulo", "https://www.bombeiros.pr.gov.br/sites/bombeiros/arquivos_restritos/files/documento/2018-12/NPT_004.pdf")],
      regras: [r("Arquivo", "PDF, em folhas de A4 a A0 (minuta)", "5.2.6.1", "conferir"), r("Cor", "medidas em vermelho (minuta)", "5.2.6.2.1", "conferir")], falta: ["A versão da NPT 001 que ficou valendo depois da consulta pública"] },
    PE: { nome: "Pernambuco", orgao: "CBMPE", normas: [n("COSCIP: Decreto 19.644, de 13/03/1997", "titulo", "https://www.normasbrasil.com.br/norma/decreto-19644-1997-pe_148062.html"), n("Decreto 58.690, de 27/05/2025: altera o COSCIP", "extrato", "https://www.normasbrasil.com.br/norma/decreto-58690-2025-pe_478787.html")] },
    PI: { nome: "Piauí", orgao: "CBMEPI" },
    RJ: { nome: "Rio de Janeiro", orgao: "CBMERJ", normas: [n("COSCIP: Decreto 42, de 17/12/2018", "titulo", "https://www.legisweb.com.br/legislacao/?id=372879"), n("NT 1-01, Parte 1: regularização, alterada pela Portaria 1317/2025", "extrato", "https://www.cbmerj.rj.gov.br/wp-content/uploads/2026/01/NT_1-01_Parte1_alterada_Portaria_1317_2025.pdf"), n("NT 1-03, 2ª edição (2023): símbolos gráficos", "extrato", "https://www.cbmerj.rj.gov.br/wp-content/uploads/2024/05/NT1-03_2Edio_2023.pdf")],
      regras: [r("Desenhos", "situação, plantas baixas, cortes, telhado, isométrico e fachada", "NT 1-01, 5.3.7 h)", "extrato"), r("Quadro", "quadro-resumo na planta de situação ou na prancha 01, e em PDF", "NT 1-01, 5.3.7 h) e 5.3.14", "extrato"), r("Carimbo", "nome, conselho e registro do profissional", "NT 1-01, 5.3.12", "extrato"), r("Símbolos", "na escala do desenho, com legenda", "NT 1-03, 5.2 e 5.4", "extrato")] },
    RN: { nome: "Rio Grande do Norte", orgao: "CBMRN", normas: [n("Lei Complementar 601, de 07/08/2017", "titulo", "https://www.normasbrasil.com.br/norma/lei-complementar-601-2017-rn_347291.html")] },
    RS: { nome: "Rio Grande do Sul", orgao: "CBMRS", normas: [n("Lei Complementar 14.376/2013 e Decreto 51.803/2014", "titulo", "https://estado.rs.gov.br/upload/arquivos/20170704/2014091118251451803-regulamenta-lc-14-376-13-prevencao-contra-incendio.pdf"), n("RTCBMRS 01/2024: diretrizes básicas, versão corrigida em 08/06/2026", "titulo", "https://bombeiros.rs.gov.br/upload/arquivos/202606/10144001-rtcbmrs-n-01-2024-diretrizes-basicas-de-seguranca-contra-incendio-versao-corrigida-08-06-2026.pdf")] },
    RO: { nome: "Rondônia", orgao: "CBMRO", normas: [n("Lei 3.924, de 17/10/2016, e Decreto 21.425, de 29/11/2016", "titulo", "https://www.normasbrasil.com.br/norma/lei-3924-2016-ro_329895.html")] },
    RR: { nome: "Roraima", orgao: "CBMRR" },
    SC: { nome: "Santa Catarina", orgao: "CBMSC", falta: ["As Instruções Normativas do CBMSC: o site recusou a leitura automática"] },
    SP: { nome: "São Paulo", orgao: "CBPMESP", normas: [n("Decreto 69.118, de 09/12/2024", "extrato", "https://www.al.sp.gov.br/repositorio/legislacao/decreto/2024/decreto-69118-09.12.2024.html"), n("Orientações para análise eletrônica: planta em DWF, conforme a IT 01", "extrato", "https://viafacil2.policiamilitar.sp.gov.br/sgsci/Orientacoes_analise_eletronica.pdf"), n("IT 01/2025 e IT 04/2025; há minuta da IT 04 de 2026", "conferir")],
      regras: [r("Arquivo", "DWF até 2 MB, desenho em 1:1", "IT 01/2025", "conferir"), r("Traço", "linhas de 0,05 mm, papel de tamanho livre", "IT 01/2025", "conferir"), r("Cor", "medidas em vermelho, áreas frias descontadas em azul, o resto em preto", "IT 01/2025", "conferir")],
      falta: ["O texto da IT 01/2025 e da IT 04 no site do Corpo de Bombeiros", "Gravar DWF (o programa grava DWG, DXF e PDF)", "Tabelas de exigência por ocupação do Decreto 69.118/2024"] },
    SE: { nome: "Sergipe", orgao: "CBMSE" },
    TO: { nome: "Tocantins", orgao: "CBMTO", normas: [n("Lei 3.798, de 2021", "titulo", "https://sapl.al.to.leg.br/media/sapl/public/normajuridica/2021/212/lei_3798-2021.pdf")] }
  };
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function esc(s) { return txt(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function perfis() { var P = global.PscipDados; if (!P && typeof require === "function") { try { P = require("./pscipdados.js"); } catch (e) { P = null; } } return (P && P.PERFIS) || {}; }
  function de(uf) {
    uf = txt(uf).toUpperCase(); if (!Object.prototype.hasOwnProperty.call(D, uf)) return null; var d = D[uf], pronto = Object.prototype.hasOwnProperty.call(perfis(), uf), regras = arr(d.regras), falta = arr(d.falta).slice();
    if (!pronto) { if (!arr(d.normas).length) falta.unshift("A legislação do estado, no site oficial"); if (!regras.length) falta.push("As regras de apresentação das folhas (arquivo, escala, cor, carimbo e quadros)"); else if (regras.some(function (q) { return q.conf !== "lido"; })) falta.push("Conferir no PDF oficial as regras marcadas"); if (!falta.some(function (q) { return /Tabelas de exig/.test(q); })) falta.push("Tabelas de exigência por ocupação do estado"); }
    return { uf: uf, nome: d.nome, orgao: d.orgao, pronto: pronto, normas: arr(d.normas), regras: regras, falta: pronto ? [] : falta, pesquisa: LIDO_EM };
  }
  function lista() { return Object.keys(D).sort().map(de); }
  /* "Uberlândia/MG", "Goiânia - GO" ou a UF do cadastro da obra → a sigla; sem pista, "" (nunca Minas por engano) */
  function ufDe(obra) { var o = obra || {}, u = txt(o.uf).toUpperCase().trim(); if (D[u]) return u; var m = /[\/\-–,]\s*([A-Z]{2})\s*$/.exec(txt(o.cidade || o.municipio || o.local || o.endereco).trim()); return m && D[m[1]] ? m[1] : ""; }
  function html(uf) {
    var e = de(uf); if (!e || e.pronto) return "";
    function li(L, f) { return '<ul style="margin:2px 0 6px 18px;padding:0">' + L.map(function (q) { return "<li>" + f(q) + "</li>"; }).join("") + "</ul>"; }
    return '<div data-bom="estado" style="border-left:4px solid #c98a00;padding:6px 10px;margin:6px 0"><b>' + esc(e.nome) + " (" + esc(e.orgao) + ") está em preparação.</b> O programa ainda não gera folha para esse Corpo de Bombeiros, porque uma folha com regra de outro estado volta do protocolo." +
      '<details style="margin-top:4px"><summary>O que já temos e o que falta</summary>' + (e.normas.length ? "<div>Normas</div>" + li(e.normas, function (q) { return (q.link ? '<a href="' + esc(q.link) + '" target="_blank" rel="noopener">' + esc(q.texto) + "</a>" : esc(q.texto)) + ' <span class="muted">(' + esc(CONF[q.conf]) + ")</span>"; }) : "") +
      (e.regras.length ? "<div>Como a folha tem de ser</div>" + li(e.regras, function (q) { return "<b>" + esc(q.tema) + ":</b> " + esc(q.texto) + ' <span class="muted">(' + esc(q.item) + "; " + esc(CONF[q.conf]) + ")</span>"; }) : "") + "<div>Falta</div>" + li(e.falta, esc) + '<div class="muted">Pesquisa de ' + e.pesquisa + ".</div></details></div>";
  }
  var IncEstados = { lista: lista, de: de, ufDe: ufDe, html: html, CONF: CONF };
  global.IncEstados = IncEstados;
  if (typeof module !== "undefined" && module.exports) module.exports = IncEstados;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
