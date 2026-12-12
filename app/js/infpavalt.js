/* =====================================================================
 * infpavalt.js — PAVIMENTO INTERTRAVADO E PERMEÁVEL: ESTRUTURA-TIPO EDITÁVEL, COMO PREMISSA (INF-9, NativBIM Infra). Motor PURO (ES5, Node-testável), sem DOM.
 *
 * ⚠ ESTE ARQUIVO NÃO DIMENSIONA. Procurado na biblioteca de normas da RA (texto de todas as normas e manuais; busca por "intertravad", "permeáv", "ABCP", "ET-27", "paver"):
 *   · NBR 15953 (pavimento intertravado com peças de concreto — execução e manutenção): só CITADA em normas-tecnicas (edição 2011), o PDF NÃO está na biblioteca;
 *   · ABCP ET-27 (dimensionamento de pavimentos com blocos de concreto intertravados): NÃO está na biblioteca (o IPR-714 só cita a ABCP para pavimento de concreto rígido);
 *   · NBR 16416 (pavimentos permeáveis de concreto — requisitos e procedimentos): só CITADA (2015), o PDF NÃO está na biblioteca.
 *   Sem a fonte lida, nenhuma espessura sai "de norma". O que há é uma ESTRUTURA-TIPO com os nomes das camadas, para a pessoa informar as espessuras do projeto dela;
 *   cada valor inicial do intertravado leva "valor inicial de catálogo comum — confirmar" (o mesmo rótulo da seção-tipo da via, js/infviasecao.js) e o permeável sai com as
 *   espessuras VAZIAS: sem espessura informada ele não aplica.
 * PEDIDO DE NORMA (para a biblioteca): ABNT NBR 15953:2011 (intertravado, execução), ABNT NBR 16416:2015 (permeável de concreto), ABCP ET-27 (dimensionamento do intertravado)
 *   — pelo portal Confea/ABNT; nunca cópia de pdfcoffee/scribd. Chegando o PDF, o dimensionamento do intertravado e a verificação hidráulica do permeável entram aqui, com a página.
 * Teste: node tools/test-infpavalt.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  var INICIAL = "valor inicial de catálogo comum — confirmar com o projeto do pavimento";
  var PEDIDO = "ABNT NBR 15953:2011 (intertravado, execução), ABNT NBR 16416:2015 (permeável de concreto) e ABCP ET-27 (dimensionamento do intertravado): fora da biblioteca de normas da RA — pedir pelo portal Confea/ABNT";

  /* estrutura-tipo (de cima para baixo). cm = espessura inicial em cm (null = a pessoa informa). */
  var ESTRUTURAS = {
    intertravado: {
      rotulo: "Intertravado (blocos de concreto)", premissa: true,
      camadas: [{ id: "rev", nome: "Bloco intertravado de concreto", material: "bloco intertravado de concreto", cm: 8, ini: true }, { id: "col", nome: "Colchão de areia de assentamento", material: "areia (colchão de assentamento)", cm: 5, ini: true },
        { id: "base", nome: "Base", material: "base granular", cm: 15, ini: true }, { id: "sub", nome: "Sub-base", material: "sub-base granular", cm: 15, ini: true }],
      pendencias: ["Espessuras iniciais são PREMISSA (" + INICIAL + "): o dimensionamento do intertravado (ABCP ET-27) e as exigências de execução (NBR 15953) não estão na biblioteca da RA.", "Confinamento (meio-fio) e junta/rejunte: dados do projeto, não calculados."]
    },
    permeavel: {
      rotulo: "Permeável (concreto permeável)", premissa: true,
      camadas: [{ id: "rev", nome: "Revestimento permeável", material: "revestimento permeável", cm: null }, { id: "col", nome: "Camada de assentamento", material: "camada de assentamento", cm: null },
        { id: "base", nome: "Base reservatório", material: "base reservatório (brita)", cm: null }, { id: "sub", nome: "Sub-base reservatório", material: "sub-base reservatório (brita)", cm: null }],
      pendencias: ["Espessuras NÃO informadas: o dimensionamento hidráulico e estrutural do permeável depende da NBR 16416 (fora da biblioteca)."]
    }
  };

  /* estruturaTipo(tipo, ed) → { ok, tipo, rotulo, camadas:[{id,nome,material,espessura(m),excesso}], premissa:true, pendencias[], fonteCamadas, fontes[], motivo? }
     ed = { <id da camada>: espessura em cm } sobrescreve; "" apaga (volta a vazio). */
  function estruturaTipo(tipo, ed, opc) {
    var E = ESTRUTURAS[tipo]; if (!E) return { ok: false, motivo: "Tipo de pavimento desconhecido: " + txt(tipo) };
    ed = ed || {}; var out = { ok: false, tipo: tipo, rotulo: E.rotulo, premissa: true, camadas: [], pendencias: E.pendencias.slice(), fontes: [PEDIDO], faltam: [] }, ini = false;
    E.camadas.forEach(function (c) {
      var cm = ed[c.id] !== undefined ? num(ed[c.id], null) : c.cm;
      if (cm == null || !(cm > 0)) { out.faltam.push(c.nome); return; }
      if (cm > 100) { out.faltam.push(c.nome + " (espessura acima de 100 cm?)"); return; }
      if (c.ini && ed[c.id] === undefined) ini = true;
      out.camadas.push({ id: c.id, nome: c.nome, material: c.material, espessura: Math.round(cm * 10) / 1000, excesso: 0 });
    });
    if (out.faltam.length) { out.motivo = "Informe a espessura de: " + out.faltam.join(", ") + ". " + (tipo === "permeavel" ? "O permeável só aplica com as espessuras do projeto (NBR 16416 pendente)." : ""); return out; }
    /* B5: as espessuras INICIAIS (8/5/15/15 no intertravado) são premissa do programa, não de norma: só entram DEPOIS que a pessoa confirmar, com a caixa da tela. Sem confirmar, não aplica */
    if (ini && !(opc && opc.confirmaPremissa === true)) { out.precisaConfirmar = true; out.motivo = "Confirme a premissa: as espessuras iniciais (" + INICIAL + ") não vêm de norma; marque a caixa de confirmação ou digite as espessuras do seu projeto."; return out; }
    out.ok = true;
    out.fonteCamadas = E.rotulo + ": estrutura-tipo como PREMISSA" + (ini ? " (" + INICIAL + ")" : " (espessuras informadas pelo projetista)") + "; sem dimensionamento por norma (" + PEDIDO + ")";
    return out;
  }
  function tipos() { return Object.keys(ESTRUTURAS).map(function (k) { return { id: k, rotulo: ESTRUTURAS[k].rotulo, camadas: ESTRUTURAS[k].camadas.map(function (c) { return { id: c.id, nome: c.nome, cm: c.cm }; }) }; }); }
  var InfPavAlt = { VERSAO: 1, ESTRUTURAS: ESTRUTURAS, PEDIDO: PEDIDO, INICIAL: INICIAL, estruturaTipo: estruturaTipo, tipos: tipos };
  global.InfPavAlt = InfPavAlt;
  if (typeof module !== "undefined" && module.exports) module.exports = InfPavAlt;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
