/* =====================================================================
 * projlegal.js — PAINEL "PROJETO LEGAL E SEGURANÇA": a conferência única (motor puro, ES5), 29/12/2026. Tela: js/projlegalui.js.
 *
 *   ProjLegal.conferir(id, X) → { id, estado: "pronto"|"faltando"|"erro"|"fora", resumo, problemas: [{ nivel, titulo, porque, fonte, ids, solucoes, tela }] }
 *     id = "prefeitura" | "bombeiro" | "acessibilidade" | "folhas"
 *     X  = { modelo: { estado, ops, avaliarFam }, dados (Dados da edificação), uf, municipio, uso, prefeitura (id do perfil), gerar: function (jogo) → resultado das folhas, folhas: [{ id, nome, geo }] | null, geradas: quantas o programa gerou }
 *   ProjLegal.passos(X, cartao) → os 5 passos do Bombeiro, cada um com feito: true|false
 *
 * ⚠ NÃO CALCULA NORMA: junta o que os auditores (esqauditor, incauditor, acsauditor) e os geradores de folha já disseram. Regra repetida aqui um dia diria outra coisa.
 * ⚠ "pronto" só sai quando não há erro, não há falta e o gerador rodou. Módulo que não carregou, gerador que falhou ou estado sem regra vira "faltando": dizer pronto sem ter
 *   conferido é o pior erro deste painel.
 * nivel: "erro" (corrigir) · "falta" (falta preencher ou modelar) · "aviso" (melhorar) · "conferir" (o responsável técnico confere)
 * ===================================================================== */
(function (global) {
  "use strict";
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  var CARTOES = [{ id: "prefeitura", nome: "Prefeitura", jogo: "legal" }, { id: "bombeiro", nome: "Bombeiro", jogo: "bombeiro" }, { id: "acessibilidade", nome: "Acessibilidade", jogo: "acessibilidade" }, { id: "folhas", nome: "Folhas", jogo: "executivo" }];
  var ORDEM = { erro: 0, falta: 1, aviso: 2, conferir: 3 };

  function doAuditor(p) {
    var nv = p.gravidade === "erro" ? "erro" : p.peso === "info" || p.peso === "pendente" ? "conferir" : "aviso";
    return { nivel: nv, titulo: txt(p.titulo || p.texto), porque: p.titulo ? txt(p.texto) : "", fonte: txt(p.fonte), grau: txt(p.nivelRotulo), ids: arr(p.pecas).map(String), solucoes: arr(p.solucoes) };
  }
  /* qual tela resolve o que a FOLHA disse: peça que falta se coloca no modelo, ocupação e atividade ficam nos Dados, campo do carimbo fica na tela das folhas. Sem tela certa, sem botão */
  function onde(t, jogo) {
    if (/nenhuma peça no modelo|ponha uma/i.test(t)) return jogo !== "bombeiro" ? "" : /alarme|detec/i.test(t) ? "inc-alarme" : /hidrante|chuveiro|brigada|escada/i.test(t) ? "" : "inc-lancar";
    if (/desenhe a divisa/i.test(t)) return "p11-divisa";
    if (/comando Banheiro acessível/i.test(t)) return "acs-banheiro";
    if (/ocupação|atividade/i.test(t) && jogo === "bombeiro") return "dados";
    return /preench|escolh|informe|em branco/i.test(t) ? jogo : "";
  }
  function daFolha(q, tela) { return { nivel: ORDEM[q.nivel] != null ? q.nivel : "conferir", titulo: txt(q.texto), porque: "", fonte: txt(q.fonte), grau: "", ids: arr(q.ids).map(String), solucoes: [], tela: onde(txt(q.texto), tela) }; }
  function auditar(nome, arq, X, L) {
    var A = dep(nome, arq); if (!A || !A.auditar) { L.push({ nivel: "falta", titulo: "A conferência do modelo não carregou.", porque: "Recarregue a página e confira de novo.", fonte: "", ids: [], solucoes: [] }); return null; }
    try { var r = A.auditar({ estado: X.modelo.estado, ops: X.modelo.ops, avaliarFam: X.modelo.avaliarFam, dados: X.dados || {}, municipio: X.municipio, uso: X.uso }); arr(r && r.problemas).forEach(function (p) { L.push(doAuditor(p)); }); return r; }
    catch (e) { L.push({ nivel: "falta", titulo: "A conferência do modelo parou no meio.", porque: txt(e && e.message), fonte: "", ids: [], solucoes: [] }); return null; }
  }
  function folhas(X, jogo, chave, L) {
    var r = null; try { r = X.gerar ? X.gerar(jogo) : null; } catch (e) { r = { ok: false, avisos: [txt(e && e.message)] }; }
    if (!r || !r.ok || !arr(r.folhas).length) { L.push({ nivel: "falta", titulo: arr(r && r.avisos).join(" ") || "As folhas ainda não saem deste modelo.", porque: "", fonte: "", ids: [], solucoes: [], tela: jogo }); return r; }
    arr(r[chave] && r[chave].conferencia).forEach(function (q) { L.push(daFolha(q, jogo)); }); return r;
  }
  /* o mesmo achado dito pelo auditor e pela folha sai uma vez só; o do auditor fica, porque tem correção e peças */
  var TEMAS = [[/^Extintores: exigida e não há/i, /sem extintor/i], [/^Iluminação de Emergência: exigida e não há/i, /sem iluminação de emergência/i]];
  function semRepetir(L) { var v = {}; return L.filter(function (p) {
    if (TEMAS.some(function (t) { return t[0].test(p.titulo) && L.some(function (o) { return o !== p && t[1].test(o.titulo) && o.solucoes.length; }); })) return false; var k = p.titulo.replace(/\s+/g, " ").toLowerCase() + "|" + p.ids.slice().sort().join(","); if (v[k]) return false; v[k] = 1; return true; }); }
  function fechar(id, L, resumo, r) {
    L = semRepetir(L); L.forEach(function (p, i) { p._i = i; }); L.sort(function (a, b) { return ORDEM[a.nivel] - ORDEM[b.nivel] || a._i - b._i; });
    var n = { erro: 0, falta: 0, aviso: 0, conferir: 0 }; L.forEach(function (p) { n[p.nivel]++; delete p._i; });
    return { id: id, estado: n.erro ? "erro" : n.falta ? "faltando" : "pronto", contagem: n, resumo: resumo, problemas: L, folhas: arr(r && r.folhas).length };
  }
  function plural(n, a, b) { return n + " " + (n === 1 ? a : b); }
  function frase(c) { var n = c.contagem, t = []; if (n.erro) t.push(plural(n.erro, "erro", "erros")); if (n.falta) t.push(plural(n.falta, "coisa faltando", "coisas faltando")); if (n.aviso) t.push(plural(n.aviso, "melhoria sugerida", "melhorias sugeridas")); if (n.conferir) t.push(plural(n.conferir, "item para o responsável técnico conferir", "itens para o responsável técnico conferir")); return t.join(", ") || "Nada a corrigir"; }

  function conferir(id, X) {
    var L = [], r = null, c; if (!X || !X.modelo || !X.modelo.estado) return { id: id, estado: "faltando", contagem: { erro: 0, falta: 1, aviso: 0, conferir: 0 }, resumo: "Abra o modelo da obra", problemas: [{ nivel: "falta", titulo: "Abra o modelo da obra no 3D.", porque: "", fonte: "", ids: [], solucoes: [] }], folhas: 0 };
    if (id === "prefeitura") {
      auditar("EsqAuditor", "./esqauditor.js", X, L);
      if (!X.prefeitura) L.push({ nivel: "falta", titulo: "Escolha a prefeitura.", porque: "O selo, as escalas e a lista de documentos mudam de cidade para cidade.", fonte: "", ids: [], solucoes: [], tela: "legal" });
      else { r = folhas(X, "legal", "legal", L); var XA = dep("ExaustAuto", "./exaustauto.js"); if (XA) { try { XA.documentos({ estado: X.modelo.estado, avaliarFam: X.modelo.avaliarFam, municipio: X.municipio, uso: X.uso }).forEach(function (d) { L.push({ nivel: "conferir", titulo: d.texto, porque: "", fonte: "", ids: [], solucoes: [] }); }); } catch (e) {} } }
    } else if (id === "bombeiro") {
      var IE = dep("IncEstados", "./incestados.js"), e = IE ? IE.de(X.uf || "MG") : null, div = txt(X.dados && X.dados.divisao).toUpperCase();
      if (!e || !e.pronto) { c = fechar(id, [{ nivel: "falta", titulo: "O Corpo de Bombeiros de " + (e ? e.nome : X.uf) + " está em preparação.", porque: e ? "Falta: " + e.falta.join("; ") + "." : "", fonte: "", ids: [], solucoes: [], tela: "bombeiro" }], ""); c.resumo = "Em preparação"; return c; }
      if (!div) L.push({ nivel: "falta", titulo: "Escolha a ocupação da edificação.", porque: "Loja, escola, prédio ou galpão: é ela que diz quais medidas o Bombeiro exige.", fonte: "CBMMG IT 01", ids: [], solucoes: [], tela: "dados" });
      else if (div === "A-1") { c = fechar(id, [], ""); c.estado = "fora"; c.resumo = "Casa de uma família só não precisa de projeto no Bombeiro (IT 01 A.4.1)"; return c; }
      else { auditar("IncAuditor", "./incauditor.js", X, L); r = folhas(X, "bombeiro", "bombeiro", L); }
    } else if (id === "acessibilidade") { auditar("AcsAuditor", "./acsauditor.js", X, L); r = folhas(X, "acessibilidade", "acessibilidade", L); }
    else {
      var FN = dep("FolhaNorma", "./folhanorma.js"), G = arr(X.folhas);
      /* a folha gerada pelo programa sai com a margem e o carimbo do próprio jogo: aqui ela é contada, e quem olha é a pessoa (não dizer que foi medida) */
      if (X.geradas) L.push({ nivel: "conferir", titulo: X.geradas === 1 ? "1 folha gerada pelo programa: olhe no PDF." : X.geradas + " folhas geradas pelo programa: olhe no PDF.", porque: "Esta conferência mede margem, dobra e carimbo das folhas montadas à mão.", fonte: "", ids: [], solucoes: [] });
      if (!G.length && !X.geradas) L.push({ nivel: "falta", titulo: "Nenhuma folha montada nesta obra.", porque: "Use Gerar tudo para montar as pranchas de arquitetura.", fonte: "", ids: [], solucoes: [], tela: "executivo" });
      else if (FN) G.forEach(function (g) {
        if (!g.geo || !g.geo.norma) { L.push({ nivel: "aviso", titulo: "Folha " + g.nome + ": está no padrão antigo.", porque: "Continua como sempre foi. Para mudar margem, dobra e carimbo, abra a folha e use Atualizar para a norma nova.", fonte: "", ids: [], solucoes: [], folha: g.id }); return; }
        FN.conferir(g.geo).itens.forEach(function (i) { if (!i.ok) L.push({ nivel: "erro", titulo: "Folha " + g.nome + ": " + i.texto, porque: "", fonte: "", ids: [], solucoes: [], folha: g.id }); });
      });
      r = { folhas: G };
    }
    c = fechar(id, L, "", r); c.resumo = frase(c); return c;
  }

  /* O BOMBEIRO EM 5 PASSOS, com o que já está no modelo e nos Dados da edificação: nenhum campo é pedido duas vezes */
  function passos(X, cartao) {
    var d = (X && X.dados) || {}, st = X && X.modelo && X.modelo.estado, fam = arr(st && st.familias), c = cartao || {}, n = c.contagem || {};
    function tem(re) { return fam.some(function (f) { return re.test(txt(f.famId)); }); }
    var P = [{ id: "dados", nome: "Ocupação e dados", dica: "O que funciona no prédio e a atividade", feito: !!txt(d.divisao), cmd: "inc-dados" }, { id: "lancar", nome: "Extintores, placas e luzes", dica: "O programa coloca no modelo", feito: tem(/^inc-(extintor|placa|luminaria)/), cmd: "inc-lancar" },
      { id: "alarme", nome: "Alarme", dica: "Só quando a tabela exigir", feito: tem(/^inc-(acionador|central)/), cmd: "inc-alarme" }, { id: "conferir", nome: "Conferir", dica: "Corrigir o que estiver em vermelho", feito: !!cartao && !!txt(d.divisao) && c.estado !== "fora" && !n.erro, cmd: "conferir" }, { id: "folhas", nome: "Gerar as folhas", dica: "PDF e DXF; DWG no programa instalado", feito: !!(X && X.temFolhaBombeiro), cmd: "gerar" }];
    return P;
  }
  var ProjLegal = { CARTOES: CARTOES, conferir: conferir, passos: passos };
  global.ProjLegal = ProjLegal;
  if (typeof module !== "undefined" && module.exports) module.exports = ProjLegal;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
