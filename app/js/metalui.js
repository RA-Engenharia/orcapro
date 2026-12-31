/*RA:bd9202cf7f0c5ad3fb8e2e6372554e66:b4bb8d5d367be997cc77a6982f3a6bef*/
(function (a) {
"use strict";
function b() { var q = a.BimMetalNorma || (typeof require === "function" ? (function () { try { return require("./metalnorma.js"); } catch (r) { return null; } })() : null); return q && q.ed8800 ? q.ed8800() : "2008"; }
function c() { return a.BIM; }
function d() { return a.BimMetal; }
function e() { return a.BimMetalLig; }
function f() { return a.BimMetalFab; }
function g() { return a.BimMetalNorma; }
function h(q, r) { if (q == null || q === "") return r; var s = Number(String(q).replace(",", ".")); return isFinite(s) ? s : r; }
function i(q) { return String(q == null ? "" : q).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function j(q, r) { return (Math.round(h(q, 0) * Math.pow(10, r == null ? 2 : r)) / Math.pow(10, r == null ? 2 : r)).toFixed(r == null ? 2 : r).replace(".", ","); }
function k(q, r) { Object.keys(r || {}).forEach(function (s) { q[s] = r[s]; }); return q; }
function l(q) { try { if (a.BimShell && BimShell.status) BimShell.status(q); } catch (r) {} }
function m(q, r, s) { try { if (a.UI) UI.toast(q, r || "ok", s || 6000); } catch (t) {} }
var n = '<p class="muted" style="font-size:12px;margin:0 0 8px" data-met="nao-calculo">Modelagem, detalhamento e fabricação — <b>não é cálculo estrutural</b>. Os valores que vêm preenchidos são de <b>partida</b> (editáveis); quem garante perfis, parafusos, chapas e soldas é o projeto estrutural.</p>';
function o() { var q = a.BimPrevia; if (!q || !q.modelador || !q.modelador()) return false; if (q.disciplina) { try { return q.disciplina("metalica") !== false; } catch (r) { return true; } } return true; }
var p = {
_G: null, _n: 0, ultimo: null,
estado: function () { var q = c(), r = q && q.editarEstado ? q.editarEstado() : null; return r ? r.estado : null; },
novoId: function () { p._n++; return "met-" + Date.now().toString(36) + "-" + p._n; },
selecao: function () {
var q = [], r = c();
try { var s = r && r.precisao ? r.precisao() : null; if (s) q = s.selecao().map(String); } catch (v) {}
if (!q.length) { var t = this._G || a.Gestao, u = t && t._bimSelecao && t._bimSelecao.uid; if (u && /^edit:/.test(u)) q = [String(u).slice(5)]; }
return q;
},
caixas: function (q) { var r = this.estado(), s = {}; ((r && r.caixas) || []).forEach(function (t) { s[String(t.id)] = t; }); return q.map(function (t) { return s[String(t)]; }).filter(Boolean); },
enviar: function (q) {
var r = c(); if (!r || !q) return false;
if (q.op === "lote") return !!(r.editarLote && r.editarLote(q));
return !!(r.b2Op && r.b2Op(q));
},
baixar: function (q, r, s) {
if (a.TesteModulo && TesteModulo.marcarArquivo) { var t = TesteModulo.marcarArquivo(q, r, s, (arguments[3] || "modela:metalica")); if (!t) return false; q = t.nome; r = t.dados; }
var u = this._G || a.Gestao;
if (u && u._opBaixar) return u._opBaixar(q, r, s);
try { var v = new Blob([r], { type: s || "application/octet-stream" }), w = URL.createObjectURL(v), x = document.createElement("a"); x.href = w; x.download = q; document.body.appendChild(x); x.click(); x.remove(); setTimeout(function () { URL.revokeObjectURL(w); }, 5000); return true; } catch (y) { return false; }
},
nomeObra: function () { var q = this._G || a.Gestao, r = null; try { r = q && q._bimSel && a.Store ? Store.obter(Auth.empresaId(), "obras", q._bimSel) : null; } catch (s) {} return (r && r.nome) || "obra"; },
arqBase: function () { var q = this.nomeObra(); return (a.OpFormato ? OpFormato.nomeSeguro(q) : q.replace(/[^\w.-]+/g, "-")); },
COMANDOS: {
"Peças": [
{ id: "met-pilar", rotulo: "Pilar", icone: "pilar", grande: true, tipo: "alterna", dica: "Pilar de perfil do catálogo: escolha o perfil (busca por nome, série ou fabricante) e clique onde ele nasce — no 3D ou na planta. Encaixa no cruzamento dos eixos; base e topo pelos níveis (Propriedades)." },
{ id: "met-viga", rotulo: "Viga", icone: "estrutura", grande: true, tipo: "alterna", dica: "Viga de perfil: clique o início e o fim (encaixa no topo dos pilares, nas pontas, nos meios e nos eixos). O topo fica na linha clicada; digite o comprimento e Tab o ângulo." },
{ id: "met-diagonal", rotulo: "Diagonal", icone: "desLinha", grande: true, tipo: "alterna", dica: "Diagonal / contraventamento: clique as duas pontas — encaixa em pontas de barras em cotas diferentes (base de um pilar ao topo do outro). Com plano vertical, desenha no plano do pórtico." },
{ id: "met-vigas-pilares", rotulo: "Vigas entre\npilares", icone: "grade", grande: true, dica: "Selecione os pilares (dois ou mais) e lance as vigas entre eles de uma vez: em X, em Y ou nos dois sentidos, cada viga de eixo a eixo, parada na face do pilar (mesa ou alma) com a ligação parafusada da Ligação inteligente. Prévia antes de aplicar; Ctrl+Z desfaz o lote. Mover o pilar estica a viga." },
{ id: "met-terca", rotulo: "Terça /\ntravessa", icone: "regua", grande: true, tipo: "alterna", dica: "Terça ou travessa (Ue, U, C…): clique o início e o fim; a base da terça fica na linha (apoia em cima da viga). Giro em Propriedades para acompanhar o telhado." },
{ id: "met-chapa-cliques", rotulo: "Chapa", icone: "desRetangulo", grande: true, tipo: "alterna", dica: "Chapa por dois cantos opostos: no plano de trabalho ou na face de uma peça (o 1º clique na face leva a chapa para ela). Espessura e lado em Propriedades." },
{ id: "met-chapa", rotulo: "Chapa\nparamétrica", icone: "quadrado", dica: "Chapa paramétrica por medidas: retângulo ou contorno, espessura, furos em grade (furo-padrão = parafuso + 1,5 mm, NBR 8800), recortes e chanfros. Vai para o DXF de corte e para o DSTV." },
{ id: "met-perfil", rotulo: "Perfil por\ncoordenadas", icone: "regua", dica: "Barra de perfil do catálogo pelas coordenadas do início, com corte reto ou inclinado (ângulo na alma e na aba). Vai para o DSTV (serra e furação)." },
{ id: "met-enrijecedor", rotulo: "Enrijecedor", icone: "estrutura", dica: "Enrijecedor no perfil I/U selecionado: chapas no plano da seção, soldadas na alma e nas mesas, com chanfro para livrar a concordância." },
{ id: "met-mecanica", rotulo: "Peça\nmecânica", icone: "ajustes", dica: "Família paramétrica de peça mecânica: flange (disco com furação), suporte em L, eixo maciço e bucha." }
],
"Referência": [
{ id: "met-plano", rotulo: "Plano de\ntrabalho", icone: "camadas", grande: true, dica: "Onde o próximo clique cai: horizontal no nível da ferramenta, na face de uma peça ou vertical por dois pontos. A grade do plano aparece no 3D com o nome." },
{ id: "met-eixo", rotulo: "Eixo", icone: "grade", grande: true, dica: "Um eixo da grade por dois cliques, com a bolinha e o nome (número na vertical, letra na horizontal). Mover leva o pilar que está sobre ele." },
{ id: "met-grade-eixos", rotulo: "Grade de\neixos", icone: "planta", grande: true, dica: "A grade inteira de uma vez: os vãos entre os eixos numerados e entre os de letra (6; 6; 6 ou 3x6), a origem e a extensão." },
{ id: "met-cotas-eixos", rotulo: "Cotas dos\neixos", icone: "medir", tipo: "alterna", dica: "Cotas entre os eixos paralelos (e a total), no 3D e na planta." },
{ id: "met-niveis-3d", rotulo: "Níveis\nno 3D", icone: "niveis", tipo: "alterna", dica: "Cada nível da obra como um plano no 3D, com o nome e a cota; o nível atual em destaque." }
],
"Ligações": [
{ id: "met-placa-base", rotulo: "Placa\nde base", icone: "pilar", grande: true, dica: "Placa de base no pilar selecionado: placa, chumbadores (comprimento pela placa + ancoragem), furos alargados e solda em volta do pilar." },
{ id: "met-chapa-ext", rotulo: "Chapa de\nextremidade", icone: "bloco", grande: true, dica: "Selecione a VIGA e depois o PILAR (ou a outra viga, na cumeeira): chapa soldada na ponta da viga, parafusos no gage e furos no apoio. A viga encosta na chapa." },
{ id: "met-cant-dupla", rotulo: "Cantoneira\ndupla", icone: "camadas", grande: true, dica: "Selecione a VIGA e o PILAR: duas cantoneiras na alma da viga, aparafusadas na viga e no pilar." },
{ id: "met-emenda", rotulo: "Emenda\ncobrejunta", icone: "link", grande: true, dica: "Selecione as DUAS vigas colineares: talas na alma (dos dois lados) e nas mesas, parafusos dos dois lados da emenda." },
{ id: "met-clip", rotulo: "Clip de\nterça", icone: "ima", grande: true, dica: "Selecione a TERÇA e a VIGA de cobertura: cantoneira soldada na mesa da viga e aparafusada na alma da terça." },
{ id: "met-contravento", rotulo: "Contra-\nventamento", icone: "grade", grande: true, dica: "Selecione a DIAGONAL e o APOIO: chapa gusset soldada no apoio, a diagonal aparafusada no gusset (a ponta recua do apoio)." },
{ id: "met-no", rotulo: "Nó de\ntreliça", icone: "alvo", grande: true, dica: "Selecione as barras que chegam no nó: um gusset aparafusado em todas; as pontas recuam até os grupos de parafusos não se tocarem." },
{ id: "met-conferir", rotulo: "Conferir\nfuros", icone: "checklist", grande: true, dica: "Confere as distâncias de TODOS os furos do modelo (entre furos e às bordas) pela NBR 8800 — aviso, não bloqueio." },
{ id: "met-apagar-lig", rotulo: "Desfazer\nligação", icone: "lixeira", grande: true, dica: "Apaga a ligação inteira da peça selecionada: chapas, parafusos e os furos que ela abriu." }
],
"Galpão": [
{ id: "met-galpao", rotulo: "Assistente\nde galpão", icone: "casa", grande: true, dica: "Galpão de duas águas: pórticos de alma cheia ou treliçados, terças, tirantes, contraventamentos e colunas de tapamento, com os perfis do catálogo que você escolher e as ligações padrão aplicadas. Não dimensiona — para calcular, use Cálculo › Assistente de cálculo." }
],
"Cálculo": [
{ id: "met-calc-assistente", rotulo: "Assistente\nde cálculo", icone: "calculadora", grande: true, dica: "Galpão de aço calculado de ponta a ponta: o endereço dá o vento (NBR 6123); você diz as faces, a telha e os aços. O sistema decide terças, travamentos, flambagem e o perfil mais leve que passa (NBR 8800)." },
{ id: "met-calc-livre", rotulo: "Estrutura\ndesenhada", icone: "estrutura", grande: true, dica: "Calcula QUALQUER estrutura de aço desenhada no modelo (mezanino, passarela, plataforma, pórtico avulso, cobertura simples): o sistema lê as peças, monta os nós, decide flambagem e travamentos; você diz as bases e as cargas por área (NBR 6120) e calcula. O perfil mais leve que passa volta para as peças, no lugar." },
{ id: "met-calc-modelos", rotulo: "Modelos\nprontos", icone: "camadas", grande: true, dica: "Galpões prontos para só ajustar: cobertura aberta, fechado com telha, misto alvenaria + telha, centro logístico, uma água e oficina em bloco." },
{ id: "met-calc-calcular", rotulo: "Calcular", icone: "raio", grande: true, dica: "Calcula o galpão desta obra com os dados do assistente, em paralelo (a tela continua livre), e mostra o resultado." },
{ id: "met-calc-resultados", rotulo: "Resultados", icone: "grafico", grande: true, dica: "Aprovado ou não, peso e kg/m², aproveitamento por grupo, as decisões do sistema com o motivo e os problemas com as soluções." },
{ id: "met-calc-memorial", rotulo: "Memorial", icone: "relatorio", grande: false, dica: "Memorial de cálculo: ações, vento com o mapa, combinações, verificações passo a passo, cargas na fundação e as normas usadas." },
{ id: "met-calc-pranchas", rotulo: "Pranchas", icone: "prancha", grande: false, dica: "Pranchas no padrão da casa: locação, cobertura, elevações, pórtico típico, detalhes e lista de materiais. Saem na tela do cálculo e também em Navegador › Folhas (gerar de novo atualiza as mesmas folhas; entram no CAD único e no PDF em lote)." },
{ id: "met-calc-normas", rotulo: "Normas", icone: "livro", grande: true, dica: "As normas configuradas: a edição em vigor, a que o motor usa e o que falta conferir." }
],
"Fabricação": [
{ id: "met-numerar", rotulo: "Numerar\npeças", icone: "lista", grande: true, dica: "Marca as peças (iguais = mesma marca: P1, CH12…) e os conjuntos de montagem (peça principal + o que é soldado nela = A1…). Sempre a mesma marca para o mesmo modelo." },
{ id: "met-desenho", rotulo: "Desenho de\nfabricação", icone: "prancha", grande: true, dica: "Uma folha A3 por marca e por conjunto soldado no Padrão RA, com o carimbo: vista com a furação cotada da ponta, cortes, chanfros, dobras, solda AWS A2.4 e a lista de material — caderno em PDF, PDF por marca ou nas Pranchas do projeto." },
{ id: "met-corte", rotulo: "Lista de\ncorte", icone: "regua", grande: true, dica: "Aproveitamento de barras: as peças de cada perfil e aço encaixadas nas barras comerciais (6 m e 12 m), com a serra; barras a comprar, sobras reaproveitáveis e a perda em kg e % — .xlsx e PDF." },
{ id: "met-dobrada", rotulo: "Chapa\ndobrada", icone: "desLinha", grande: true, dica: "Peça de chapa dobrada (L, U, Ue, Z, cartola ou polilinha livre) com espessura e raio interno — no 3D, no peso e no IFC; na fábrica ela é a chapa planificada." },
{ id: "met-planif", rotulo: "Planifi-\ncação", icone: "camadas", grande: true, dica: "O comprimento desenvolvido das chapas dobradas pelo fator K (0,33 de partida, tabela por ri/t ou o da dobradeira), as linhas de dobra com ângulo e sentido e o DXF da planificação." },
{ id: "met-nesting", rotulo: "Nesting de\nchapas", icone: "grade", grande: true, dica: "As chapas planas e planificadas arrumadas nas chapas comerciais (1200 × 3000, 1500 × 3000, 1500 × 6000 — editável) pelo retângulo envolvente, com o aproveitamento % — PDF e .xlsx." },
{ id: "met-pintura", rotulo: "Pintura\ne peso", icone: "calculadora", grande: true, dica: "Área de pintura e peso por peça, por marca e total (perímetro do perfil × comprimento; chapas dos dois lados) e a tinta por demão pelo rendimento — .xlsx e lançar no orçamento." },
{ id: "met-dstv", rotulo: "DSTV\n(.nc1)", icone: "exportar", grande: true, dica: "Arquivos DSTV NC1 para serra, furadeira e corte — um por marca (perfis e chapas), num .zip." },
{ id: "met-dxf", rotulo: "DXF de\nchapas", icone: "baixar", grande: true, dica: "DXF 1:1 em mm para laser/plasma: CUT_OUTSIDE, CUT_INSIDE e ETCH, um por marca, e o aproveitamento numa chapa padrão." },
{ id: "met-listas", rotulo: "Listas\n(.xlsx)", icone: "planilha", grande: true, dica: "Lista de peças, de conjuntos, de parafusos/porcas/arruelas, de chapas e o resumo de peso por material (o mesmo peso do içamento)." },
{ id: "met-relacao", rotulo: "Relação\nfábrica", icone: "planilha", grande: true, dica: "Relação de materiais no formato da metalúrgica: componentes da estrutura (tesoura, terças, colunas, linha de corrente) e materiais (barras de 6/12 m, chapas, cachorros, parafusos, calha, consumíveis) — .xlsx e HTML. Consumíveis por índice editável; sem preço." },
{ id: "met-parafusos-ver", rotulo: "Mostrar\nparafusos", icone: "olho", grande: true, dica: "Liga e desliga os parafusos, porcas e arruelas no 3D. No automático eles aparecem só de perto (a cena não pesa com milhares de parafusos); ligado, aparecem sempre; desligado, somem." },
{ id: "met-etiquetas", rotulo: "Etiquetas\nde produção", icone: "lista", grande: true, dica: "Uma etiqueta com QR (obra + marca) para cada peça e conjunto soldado numerado, numa folha para imprimir ou salvar em PDF. O QR abre a marca no OrçaPRO do celular para marcar a etapa cumprida (corte, furação, solda/montagem, pintura, expedição, montado em campo)." },
{ id: "met-producao", rotulo: "Produção\npor QR", icone: "grafico", grande: true, dica: "Acompanhamento da fábrica por marca e por etapa: % do peso concluído, filtro por etapa e situação, marcar a próxima etapa e baixar .xlsx. Cada marcação guarda quem, quando e a quantidade (idempotente, com histórico)." },
{ id: "met-executivo", rotulo: "Pranchas\nexecutivas", icone: "prancha", grande: true, dica: "Jogo de pranchas executivas do pórtico da biblioteca (1 clique): planta de montagem da cobertura, elevações, tesoura e coluna tipo cotadas, detalhes das ligações recortados do modelo, base e chumbadores, seções dos perfis e quadro de materiais. Vai para Navegador › Folhas; as ligações saem como A DIMENSIONAR - NÃO VERIFICADAS." },
{ id: "met-vista-portico", rotulo: "Vista do\npórtico", icone: "alvo", grande: true, dica: "Com UMA peça do pórtico selecionada (dois cliques no 3D), isola no 3D todas as peças do mesmo pórtico (a tesoura inteira) e oferece Salvar como vista 3D, para arrastar para uma prancha. Acha o pórtico pela referência da biblioteca de pórticos ou, sem ela, pelo plano (mesmo Z)." },
{ id: "met-ifc", rotulo: "IFC de\nfabricação", icone: "estrutura", grande: true, dica: "IFC4 com IfcPlate, IfcMember, IfcBeam e IfcColumn agrupados em conjuntos (IfcElementAssembly), parafusos como IfcMechanicalFastener e os furos como aberturas." },
{ id: "met-pacote", rotulo: "Pacote da\nfábrica", icone: "pasta", grande: true, dica: "Tudo num .zip: DSTV, DXF, nesting, listas em Excel e o IFC de fabricação." },
{ id: "met-orcamento", rotulo: "Orçamento\nda estrutura", icone: "calculadora", grande: true, dica: "Orçamento 100 % da estrutura de aço por peso: fornecimento, fabricação e montagem (por tipo de perfil), parafusos e chumbadores por diâmetro, pintura por demão ou galvanização, içamento pelo plano de montagem e frete. O que a base pública não tem sai pelo maior preço público, marcado provisório." },
{ id: "met-orcfab", rotulo: "Orçamento\nde fábrica", icone: "calculadora", grande: true, dica: "Orçamento da metalúrgica por kg e por hora: aço por família de perfil, horas de cada posto (corte, furação, montagem e solda, pintura, expedição, campo), consumíveis e BDI — a tabela de preços e produtividades é da sua empresa e nasce vazia (campo em branco = pendente, nada é inventado). Sai custo, preço de venda, R$/kg e R$/m² — .xlsx e HTML." },
{ id: "met-lista-montagem", rotulo: "Lista de\nmontagem", icone: "lista", grande: true, dica: "Lista para a fábrica e a obra por marca de montagem (PT-1, TS-1, TR-1, CV-1…): quantidade, peças, massa, fase e localização (eixo/fila), e os parafusos, porcas, arruelas e chumbadores por fase e por ligação — iguais à Relação fábrica — com a reserva de obra à parte. Tela, .xlsx e PDF." },
{ id: "met-montagem", rotulo: "Plano de\nmontagem", icone: "estrutura", grande: true, dica: "A estrutura de aço vira os içamentos do plano de içamento, na ordem de montagem: o vão contraventado primeiro, linha a linha; acessórios sobem com a peça, terças em feixe. Depois o sistema sugere o guindaste ou munck pela tabela de carga, e as horas vão para o orçamento." },
{ id: "met-fontes", rotulo: "De onde vem\ncada número", icone: "livro", grande: true, dica: "As fontes de cada regra (NBR 8800, catálogos, DSTV) e o que é valor de partida a conferir." }
]
},
ids: function () { var q = []; var r = this.COMANDOS; Object.keys(r).forEach(function (s) { r[s].forEach(function (t) { q.push(t.id); }); }); return q; },
registrar: function (q, r) {
this._G = r || this._G;
var s = a.BimRibbon, t = this;
if (!o() || !s || !d() || !e()) return false;
var u = a.MetalProntasUI && a.MetalProntas ? a.MetalProntasUI : null;
var v = a.MetalPorticosUI && a.MetalPorticos ? a.MetalPorticosUI : null;
var w = a.MetalTanqueUI && a.MetalTanque && a.AcoTanque ? a.MetalTanqueUI : null;
var x = u && a.MetalAcessosUI && a.MetalAcessosUI.pronto && a.MetalAcessosUI.pronto() ? a.MetalAcessosUI : null;
var y = u && a.Andaime && a.Andaime.UI && a.Andaime.UI.pronto() ? a.Andaime.UI : null;
var z = a.MetalLigSugUI && a.AcoLigSugere && a.AcoLigCalc2 && a.AcoLigTipos ? a.MetalLigSugUI : null;
Object.keys(this.COMANDOS).forEach(function (C) {
if (C === "Ligações" && z) s.acrescentar("metalica", "Metálica & Mecânica", "Ligação inteligente", z.COMANDOS.map(function (D) { return { id: D.id, rotulo: D.rotulo, icone: D.icone, grande: D.grande, dica: D.dica }; }));
s.acrescentar("metalica", "Metálica & Mecânica", C, t.COMANDOS[C]);
if (C === "Galpão" && v) s.acrescentar("metalica", "Metálica & Mecânica", "Pórticos", v.COMANDOS.map(function (D) { return { id: D.id, rotulo: D.rotulo, icone: D.icone, grande: D.grande, dica: D.dica }; }));
if (C === "Galpão" && u) s.acrescentar("metalica", "Metálica & Mecânica", "Peças prontas", u.COMANDOS.map(function (D) { return { id: D.id, rotulo: D.rotulo, icone: D.icone, grande: D.grande, dica: D.dica }; }));
if (C === "Galpão" && x) s.acrescentar("metalica", "Metálica & Mecânica", "Acessos", x.COMANDOS.map(function (D) { return { id: D.id, rotulo: D.rotulo, icone: D.icone, grande: D.grande, dica: D.dica }; }));
if (C === "Galpão" && y) s.acrescentar("metalica", "Metálica & Mecânica", "Andaime", y.COMANDOS.map(function (D) { return { id: D.id, rotulo: D.rotulo, icone: D.icone, grande: D.grande, dica: D.dica, emBreve: !!D.emBreve, requer: D.requer }; }));
if (C === "Galpão" && y && y.COMANDOS_MULTI) s.acrescentar("metalica", "Metálica & Mecânica", "Andaime multidirecional", y.COMANDOS_MULTI.map(function (D) { return { id: D.id, rotulo: D.rotulo, icone: D.icone, grande: D.grande, dica: D.dica }; }));
if (C === "Galpão" && w) s.acrescentar("metalica", "Metálica & Mecânica", "Tanques", w.COMANDOS.map(function (D) { return { id: D.id, rotulo: D.rotulo, icone: D.icone, grande: D.grande, dica: D.dica }; }));
});
if (a.BimDisciplinas && a.BimDisciplinas.declarar) { try { a.BimDisciplinas.declarar(this.ids().concat(v ? v.ids() : []).concat(u ? u.ids() : []).concat(x ? x.ids() : []).concat(y ? y.ids() : []).concat(y && y.idsMulti ? y.idsMulti() : []).concat(w ? w.ids() : []).concat(z ? z.ids() : []), "metalica"); } catch (C) {} }
var A = a.MetalCatalogoUI && a.AcoCatalogoInd ? a.MetalCatalogoUI : null;
if (A) {
s.acrescentar("metalica", "Metálica & Mecânica", "Catálogo", A.COMANDOS.map(function (C) { return { id: C.id, rotulo: C.rotulo, icone: C.icone, grande: C.grande, dica: C.dica }; }));
if (a.BimDisciplinas && a.BimDisciplinas.declarar) { try { a.BimDisciplinas.declarar(A.ids(), "metalica"); } catch (C) {} }
}
var B = {
"met-chapa": function () { t.dlgChapa(); }, "met-perfil": function () { t.dlgPerfil(); }, "met-enrijecedor": function () { t.dlgLigacao("enrijecedor"); }, "met-mecanica": function () { t.dlgMecanica(); },
"met-placa-base": function () { t.dlgLigacao("placaBase"); }, "met-chapa-ext": function () { t.dlgLigacao("chapaExtremidade"); }, "met-cant-dupla": function () { t.dlgLigacao("cantoneiraDupla"); },
"met-emenda": function () { t.dlgLigacao("emendaCobrejunta"); }, "met-clip": function () { t.dlgLigacao("clipTerca"); }, "met-contravento": function () { t.dlgLigacao("contraventamento"); }, "met-no": function () { t.dlgLigacao("noTrelica"); },
"met-conferir": function () { t.conferirTudo(); }, "met-apagar-lig": function () { t.apagarLigacao(); },
"met-galpao": function () { t.dlgGalpao(); },
"met-calc-assistente": function () { t.calc("abrir"); }, "met-calc-livre": function () { if (!a.MetalCalcLivreUI) { m("O cálculo da estrutura desenhada não carregou (js/metalcalclivreui.js).", "erro", 8000); return; } a.MetalCalcLivreUI.abrir(); }, "met-calc-modelos": function () { t.calc("modelos"); }, "met-calc-calcular": function () { t.calcRota("calcular"); },
"met-calc-resultados": function () { t.calcRota("resultados"); }, "met-calc-memorial": function () { t.calcRota("memorial"); }, "met-calc-pranchas": function () { t.calcRota("pranchas"); },
"met-calc-cype": function () { t.calcRota("cype"); }, "met-calc-normas": function () { t.calc("normas"); },
"met-numerar": function () { t.numerar(); }, "met-desenho": function () { t.fab("desenhos"); }, "met-corte": function () { t.fab("corte"); }, "met-dobrada": function () { t.fab("dobrada"); },
"met-planif": function () { t.fab("planificacao"); }, "met-nesting": function () { t.fab("nesting"); }, "met-pintura": function () { t.fab("pintura"); }, "met-dstv": function () { t.exportar("dstv"); }, "met-dxf": function () { t.exportar("dxf"); },
"met-listas": function () { t.listas(); }, "met-relacao": function () { t.fab("relacao"); }, "met-lista-montagem": function () { t.fab("listaMontagem"); },
"met-parafusos-ver": function () { var C = a.BimParafusosVer; if (!C) { m("O controle dos parafusos no 3D não carregou.", "erro", 8000); return; } var D = C.alternar(); m("Parafusos no 3D: " + C.rotulo(D) + ".", "ok", 4000); }, "met-vista-portico": function () { t.fab("vistaPortico"); }, "met-executivo": function () { t.fab("executivo"); }, "met-ifc": function () { t.ifc(); }, "met-pacote": function () { t.pacote(); }, "met-fontes": function () { t.fontes(); },
"met-orcamento": function () { if (!a.MetalOrc || !a.MetalOrc.abrir) { m("O orçamento da estrutura não carregou (js/metalorc.js).", "erro", 8000); return; } a.MetalOrc.abrir(); },
"met-etiquetas": function () { if (!a.MetalProducaoUI) { m("O controle de produção não carregou (js/metalproducaoui.js).", "erro", 8000); return; } a.MetalProducaoUI.etiquetas(); }, "met-producao": function () { if (!a.MetalProducaoUI) { m("O controle de produção não carregou (js/metalproducaoui.js).", "erro", 8000); return; } a.MetalProducaoUI.acompanhar(); },
"met-orcfab": function () { if (!a.MetalOrcFabUI || !a.MetalOrcFabUI.abrir) { m("O orçamento de fábrica não carregou (js/metalorcfabui.js).", "erro", 8000); return; } a.MetalOrcFabUI.abrir(); },
"met-montagem": function () {
var C = t._G || a.Gestao;
if (!a.MetalMontagem || !C || !C._icarMontagem) { m("O plano de montagem não carregou (js/metalmontagem.js).", "erro", 8000); return; }
if (C._icarLigado && !C._icarLigado()) { m("O plano de içamento ainda está em preparação nesta instalação — chega numa próxima versão.", "aviso", 8000); return; }
if (C._icarAbrir) C._icarAbrir("icamentos");
C._icarMontagem();
}
};
Object.keys(B).forEach(function (C) { q[C] = function () { try { B[C](); } catch (D) { m("Metálica: " + (D && D.message ? D.message : D), "erro", 8000); } return true; }; });
if (u && u.registrar) { try { u.registrar(q); } catch (C) { m("Metálica (peças prontas): " + (C && C.message ? C.message : C), "erro", 8000); } }
if (v && v.registrar) { try { v.registrar(q); } catch (C) { m("Metálica (pórticos): " + (C && C.message ? C.message : C), "erro", 8000); } }
if (w && w.registrar) { try { w.registrar(q); } catch (C) { m("Metálica (tanques): " + (C && C.message ? C.message : C), "erro", 8000); } }
if (x && x.registrar) { try { x.registrar(q); } catch (C) { m("Metálica (acessos): " + (C && C.message ? C.message : C), "erro", 8000); } }
if (y && y.registrar) { try { y.registrar(q); } catch (C) { m("Metálica (andaime): " + (C && C.message ? C.message : C), "erro", 8000); } }
if (A && A.registrar) { try { A.registrar(q); } catch (C) { m("Metálica (catálogo industrial): " + (C && C.message ? C.message : C), "erro", 8000); } }
if (z && z.registrar) { try { z.registrar(q); } catch (C) { m("Metálica (ligação inteligente): " + (C && C.message ? C.message : C), "erro", 8000); } }
if (a.MetalFabUI && a.MetalFabUI.registrarDicas) { try { a.MetalFabUI.registrarDicas(); } catch (C) {} }
if (a.MetalVigasPilaresUI && a.MetalVigasPilaresUI.registrar) { try { a.MetalVigasPilaresUI.registrar(q); } catch (C) { m("Metálica (vigas entre pilares): " + (C && C.message ? C.message : C), "erro", 8000); } }
if (a.MetalCriarUI && a.MetalCriarUI.registrar) { try { a.MetalCriarUI.registrar(q); } catch (C) { m("Metálica (criar clicando): " + (C && C.message ? C.message : C), "erro", 8000); } }
setTimeout(function () {
try { var C = a.BimShell; if (C && C._raiz && typeof C._sincAbas === "function") C._sincAbas(); } catch (D) {}
}, 0);
return true;
},
fab: function (q) {
var r = a.MetalFabUI;
if (!r || typeof r[q] !== "function") { m("As ferramentas de fabricação não carregaram (js/metalfabui.js).", "erro", 8000); return false; }
return r[q]();
},
calcRota: function (q) {
var r = a.MetalCalcLivreUI, s = this.estado ? this.estado() : null, t = (s && s.caixas) || [], u = 0, v = 0, w = 0;
t.forEach(function (C) {
if (!C) return;
if (C.galpao) { v++; return; }
if (C.tipo === "metal" && C.metal && C.metal.kind === "perfil" && !C.metal.lig) { u++; if (/ — (pórtico|vão) \d+/.test(String(C.metal.nome || ""))) w++; }
else if ((C.tipo === "pilar" || C.tipo === "viga") && C.material === "aco") u++;
});
var x = this;
function y() {
if (!r) { m("O cálculo da estrutura desenhada não carregou (js/metalcalclivreui.js).", "erro", 8000); return false; }
if (q === "calcular") return r.abrir(1);
if (q === "resultados") return r.abrirResultado() || true;
if (q === "memorial") return r.memorial();
if (q === "pranchas") return r.pranchas();
if (q === "cype") return r.cype();
return r.abrir();
}
if (!u || !r) return this.calc(q);
var z = false;
if (!v) { try { var A = a.Gestao, B = a.localStorage && JSON.parse(a.localStorage.getItem("orcapro:metal:calc:" + String((A && A._bimSel) || "geral")) || "null"); z = !!(B && B.estado); } catch (C) { z = false; } }
if (!v && !z && !w) return y();
if (a.UI && UI.modal) {
UI.modal("Qual estrutura?", '<p style="font-size:13px;line-height:1.5">' + (v ? "O modelo tem um <b>galpão do assistente</b> (" + v + " peças) e <b>" + u + " barra(s) desenhada(s)</b> fora dele." : "O modelo tem <b>" + u + " barra(s) de aço</b> e " + (w ? "<b>" + w + "</b> delas têm o nome que o gerador do <b>galpão do assistente</b> dá" : "esta obra tem um <b>galpão do assistente</b> salvo") + " (um galpão gerado antes desta versão não leva a marca de galpão e aparece como barras).") + " Qual você quer " + ({ calcular: "calcular", resultados: "ver", memorial: "no memorial", pranchas: "nas pranchas", cype: "exportar" }[q] || "abrir") + "?</p>",
[{ texto: "Estrutura desenhada", classe: "primary", onClick: function () { UI.fecharModal(); y(); } }, { texto: "Galpão do assistente", onClick: function () { UI.fecharModal(); x.calc(q); } }]);
return true;
}
return y();
},
calc: function (q) {
var r = a.MetalCalcUI;
if (!r || typeof r[q] !== "function") { m("O cálculo da metálica não carregou nesta tela (js/metalcalcui.js).", "erro", 8000); return false; }
return r[q]();
},
form: function (q, r, s, t, u) {
var v = n + (t || "") + '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:8px 12px">';
r.forEach(function (w) {
v += '<label style="display:flex;flex-direction:column;font-size:12px;gap:3px"><span>' + i(w.rotulo) + (w.partida ? ' <i class="muted" title="valor de partida, editável">(partida)</i>' : "") + '</span>';
if (w.opcoes) v += '<select data-met-campo="' + w.id + '">' + w.opcoes.map(function (x) { return '<option value="' + i(x[0]) + '"' + (String(x[0]) === String(w.valor) ? " selected" : "") + ">" + i(x[1]) + "</option>"; }).join("") + "</select>";
else if (w.lista) v += '<input data-met-campo="' + w.id + '" list="met-dl-' + w.id + '" value="' + i(w.valor) + '"><datalist id="met-dl-' + w.id + '">' + w.lista.map(function (x) { return '<option value="' + i(x) + '">'; }).join("") + "</datalist>";
else if (w.tipo === "check") v += '<input type="checkbox" data-met-campo="' + w.id + '"' + (w.valor ? " checked" : "") + ">";
else v += '<input data-met-campo="' + w.id + '" value="' + i(w.valor) + '"' + (w.num ? ' inputmode="decimal"' : "") + ">";
v += "</label>";
});
v += "</div>";
UI.modal(q, v, [
{ texto: u || "Aplicar", classe: "primary", onClick: function () {
var w = {};
r.forEach(function (x) { var y = document.querySelector('[data-met-campo="' + x.id + '"]'); if (!y) return; w[x.id] = x.tipo === "check" ? y.checked : y.value; });
UI.fecharModal(); s(w);
} },
{ texto: "Cancelar", onClick: function () { UI.fecharModal(); } }
]);
},
parafusos: function () { return g().PARAFUSOS.map(function (q) { return [q.id, q.id + (q.sistema === "POL" ? " (pol.)" : "")]; }); },
classes: function () { var q = g().CLASSES; return Object.keys(q).map(function (r) { return [r, q[r].nome]; }); },
catalogo: function (q) { var r = a.PerfisAco; if (!r) return []; return q ? r.listar(q) : ["W", "C", "L", "HSSR", "HSSC", "GERDAU"].reduce(function (s, t) { return s.concat(r.listar(t)); }, []); },
pontoPadrao: function () {
var q = this.caixas(this.selecao())[0], r = c();
if (q) return [h(q.cx, 0), h(q.cy, 0), h(q.cz, 0)];
return [0, r && r.editarBase ? r.editarBase() : 0, 0];
},
dlgChapa: function () {
var q = this, r = this.pontoPadrao();
this.form("Chapa paramétrica", [
{ id: "L", rotulo: "Comprimento (mm)", valor: 300, num: 1 }, { id: "B", rotulo: "Largura (mm)", valor: 200, num: 1 }, { id: "t", rotulo: "Espessura (mm)", valor: 12.5, num: 1, partida: 1 },
{ id: "plano", rotulo: "Plano", valor: "h", opcoes: [["h", "Horizontal (deitada)"], ["x", "Vertical, ao longo de X"], ["z", "Vertical, ao longo de Z"]] },
{ id: "parafuso", rotulo: "Parafuso dos furos", valor: "M20", opcoes: this.parafusos() }, { id: "furo", rotulo: "Furo", valor: "padrao", opcoes: [["padrao", "Padrão (db + 1,5)"], ["alargado", "Alargado"], ["pouco", "Pouco alongado"], ["muito", "Muito alongado"]] },
{ id: "nx", rotulo: "Furos ao longo (colunas)", valor: 2, num: 1 }, { id: "ny", rotulo: "Furos na largura (linhas)", valor: 2, num: 1 },
{ id: "borda", rotulo: "Borda até o furo (mm)", valor: g().partida(20, "laminada").borda, num: 1, partida: 1 }, { id: "chanfro", rotulo: "Chanfro nos 4 cantos (mm)", valor: 0, num: 1 },
{ id: "recorte", rotulo: "Recorte central Ø (mm, 0 = sem)", valor: 0, num: 1 },
{ id: "x", rotulo: "Origem X (m)", valor: j(r[0], 3), num: 1 }, { id: "y", rotulo: "Origem Y (m)", valor: j(r[1], 3), num: 1 }, { id: "z", rotulo: "Origem Z (m)", valor: j(r[2], 3), num: 1 },
{ id: "aco", rotulo: "Aço", valor: "ASTM A36", lista: ["ASTM A36", "ASTM A572 Gr.50", "SAE 1020", "SAE 1045", "Inox AISI 304"] }
], function (s) { q.criarChapa(s); }, "", "Criar");
},
criarChapa: function (q) {
var r = h(q.L, 300) / 1000, s = h(q.B, 200) / 1000, t = h(q.borda, 30) / 1000, u = Math.max(0, Math.round(h(q.nx, 0))), v = Math.max(0, Math.round(h(q.ny, 0))), w = g().parafuso(q.parafuso || "M20");
var x = [];
for (var y = 0; y < u; y++) for (var z = 0; z < v; z++) x.push({ u: u === 1 ? r / 2 : t + y * (r - 2 * t) / (u - 1), v: v === 1 ? s / 2 : t + z * (s - 2 * t) / (v - 1), db: w.d, tipo: q.furo || "padrao" });
var A = h(q.chanfro, 0) / 1000, B = h(q.recorte, 0) / 1000;
var C = q.plano === "x" ? { ex: [1, 0, 0], ey: [0, 1, 0] } : (q.plano === "z" ? { ex: [0, 0, 1], ey: [0, 1, 0] } : { ex: [1, 0, 0], ey: [0, 0, -1] });
var D = d().chapa({ origem: [h(q.x, 0), h(q.y, 0), h(q.z, 0)], ex: C.ex, ey: C.ey, t: h(q.t, 12.5) / 1000, ret: { L: r, B: s }, furos: x, aco: q.aco,
chanfros: A > 0 ? [0, 1, 2, 3].map(function (F) { return { i: F, c: A }; }) : [], recortes: B > 0 ? [d().pol.circ(r / 2, s / 2, B / 2, 48)] : [], papel: "Chapa" });
if (D.erro) { m(D.erro, "aviso"); return null; }
var E = e().conferirChapa(D);
return this.criarPecas([D], "Chapa " + Math.round(r * 1000) + " × " + Math.round(s * 1000) + " × " + j(h(q.t, 12.5), 1) + " mm com " + x.length + " furo(s)", E.avisos);
},
criarPecas: function (q, r, s) {
var t = this, u = q.map(function (w) { return { op: "criar", id: t.novoId(), caixa: w }; });
u.forEach(function (w, x) { if (w.caixa.metal && w.caixa.metal.soldadaEm === "@base" && x > 0) w.caixa.metal.soldadaEm = u[0].id; });
var v = { op: "lote", id: this.novoId(), origem: "metal-peca", ops: u };
if (!this.enviar(v)) { m("O editor recusou a peça.", "erro"); return null; }
l(r + "." + (s && s.length ? " Atenção: " + s.map(function (w) { return w.texto || w; }).join("; ") + "." : "") + " Ctrl+Z desfaz.");
if (s && s.length) this.mostrarAvisos(r, s.map(function (w) { return w.texto ? w.texto + " — NBR 8800 " + w.item : w; }));
return v;
},
dlgPerfil: function () {
var q = this, r = this.pontoPadrao();
this.form("Perfil cortado", [
{ id: "cat", rotulo: "Perfil (catálogo)", valor: "W200X26.6", lista: this.catalogo() }, { id: "L", rotulo: "Comprimento (mm)", valor: 3000, num: 1 },
{ id: "dir", rotulo: "Direção do eixo", valor: "x", opcoes: [["x", "Ao longo de X"], ["z", "Ao longo de Z"], ["y", "Vertical (Y)"]] },
{ id: "almaIni", rotulo: "Corte na alma, início (°)", valor: 0, num: 1 }, { id: "almaFim", rotulo: "Corte na alma, fim (°)", valor: 0, num: 1 },
{ id: "abaIni", rotulo: "Corte na aba, início (°)", valor: 0, num: 1 }, { id: "abaFim", rotulo: "Corte na aba, fim (°)", valor: 0, num: 1 },
{ id: "x", rotulo: "Início X (m)", valor: j(r[0], 3), num: 1 }, { id: "y", rotulo: "Início Y (m)", valor: j(r[1], 3), num: 1 }, { id: "z", rotulo: "Início Z (m)", valor: j(r[2], 3), num: 1 },
{ id: "aco", rotulo: "Aço", valor: "ASTM A572 Gr.50", lista: ["ASTM A36", "ASTM A572 Gr.50", "ASTM A992"] }
], function (s) {
var t = s.dir === "z" ? { ex: [0, 0, 1], ey: [0, 1, 0] } : (s.dir === "y" ? { ex: [0, 1, 0], ey: [1, 0, 0] } : { ex: [1, 0, 0], ey: [0, 1, 0] });
var u = d().perfil({ origem: [h(s.x, 0), h(s.y, 0), h(s.z, 0)], ex: t.ex, ey: t.ey, cat: s.cat, L: h(s.L, 3000) / 1000, aco: s.aco, papel: "Perfil", ifc: s.dir === "y" ? "IFCCOLUMN" : "IFCMEMBER",
cortes: { almaIni: h(s.almaIni, 0), almaFim: h(s.almaFim, 0), abaIni: h(s.abaIni, 0), abaFim: h(s.abaFim, 0) } });
if (u.erro) { m(u.erro, "aviso"); return; }
q.criarPecas([u], "Perfil " + s.cat + " × " + Math.round(h(s.L, 3000)) + " mm");
}, "", "Criar");
},
dlgMecanica: function () {
var q = this, r = this.pontoPadrao();
this.form("Peça mecânica", [
{ id: "tipo", rotulo: "Peça", valor: "flange", opcoes: [["flange", "Flange (disco com furação)"], ["suporte", "Suporte em L (2 chapas soldadas)"], ["eixo", "Eixo maciço"], ["bucha", "Bucha (tubo)"]] },
{ id: "D", rotulo: "Diâmetro externo / largura (mm)", valor: 200, num: 1 }, { id: "d", rotulo: "Furo central / interno (mm)", valor: 60, num: 1 },
{ id: "L", rotulo: "Comprimento / espessura (mm)", valor: 16, num: 1 }, { id: "n", rotulo: "Furos na flange", valor: 4, num: 1 }, { id: "Dc", rotulo: "Círculo de furação (mm)", valor: 150, num: 1 },
{ id: "parafuso", rotulo: "Parafuso", valor: "M12", opcoes: this.parafusos() },
{ id: "x", rotulo: "X (m)", valor: j(r[0], 3), num: 1 }, { id: "y", rotulo: "Y (m)", valor: j(r[1], 3), num: 1 }, { id: "z", rotulo: "Z (m)", valor: j(r[2], 3), num: 1 },
{ id: "aco", rotulo: "Material", valor: "SAE 1045", lista: ["SAE 1020", "SAE 1045", "ASTM A36", "Inox AISI 304"] }
], function (s) {
var t = [h(s.x, 0), h(s.y, 0), h(s.z, 0)], u = function (w, x) { return h(s[w], x) / 1000; }, v;
if (s.tipo === "flange") v = d().flange({ origem: t, ex: [1, 0, 0], ey: [0, 0, -1], D: u("D", 200), d: u("d", 60), t: u("L", 16), n: h(s.n, 4), Dc: u("Dc", 150), db: g().parafuso(s.parafuso).d, aco: s.aco });
else if (s.tipo === "suporte") v = d().suporte({ origem: t, ex: [1, 0, 0], ey: [0, 0, 1], L: u("D", 150), B: u("Dc", 100), H: u("Dc", 100), t: u("L", 9.5), db: g().parafuso(s.parafuso).d, aco: s.aco });
else v = d().mecanica({ tipoMec: s.tipo, origem: t, ex: [1, 0, 0], ey: [0, 1, 0], D: u("D", 50), d: u("d", 20), L: u("L", 200), aco: s.aco });
if (v && v.erro) { m(v.erro, "aviso"); return; }
q.criarPecas(Array.isArray(v) ? v : [v], "Peça mecânica: " + s.tipo);
}, "", "Criar");
},
PARAMS: {
placaBase: [["t", "Espessura da placa (mm)", 25, 1], ["parafuso", "Chumbador", "3/4\"", 0, "par"], ["nChumb", "Chumbadores", 4, 0, [[4, "4"], [6, "6"]]], ["ancoragem", "Ancoragem no concreto (mm)", 400, 1], ["graute", "Graute (mm)", 25, 1], ["furo", "Furo", "alargado", 1, "furo"]],
chapaExtremidade: [["t", "Espessura da chapa (mm)", 16, 1], ["parafuso", "Parafuso", "M20", 0, "par"], ["classe", "Classe", "8.8", 0, "classe"], ["linhas", "Linhas (0 = automático)", 0, 1], ["ext", "Chapa estendida além das mesas (mm)", 0, 1]],
cantoneiraDupla: [["cat", "Cantoneira", "L89X89X7.9", 1, "L"], ["parafuso", "Parafuso", "M20", 0, "par"], ["classe", "Classe", "8.8", 0, "classe"], ["linhas", "Linhas (0 = automático)", 0, 1], ["folga", "Folga da viga ao pilar (mm)", 12.7, 1]],
emendaCobrejunta: [["tAlma", "Tala da alma (mm)", 8, 1], ["tMesa", "Tala da mesa (mm)", 12.5, 1], ["colunas", "Colunas de parafuso por lado", 2, 1], ["parafuso", "Parafuso", "M20", 0, "par"], ["classe", "Classe", "8.8", 0, "classe"]],
clipTerca: [["cat", "Cantoneira do clip", "L76X76X6.4", 1, "L"], ["parafuso", "Parafuso", "M12", 0, "par"], ["parafusos", "Parafusos por terça", 2, 1]],
contraventamento: [["t", "Espessura do gusset (mm)", 9.5, 1], ["parafuso", "Parafuso", "M16", 0, "par"], ["parafusos", "Parafusos na diagonal", 2, 1], ["folga", "Folga da ponta ao apoio (mm)", 20, 1]],
noTrelica: [["t", "Espessura do gusset (mm)", 9.5, 1], ["parafuso", "Parafuso", "M16", 0, "par"], ["parafusos", "Parafusos por barra", 2, 1]],
enrijecedor: [["t", "Espessura (mm)", 8, 1], ["x", "Posição a partir do início (mm, vazio = meio)", "", 0], ["lados", "Lados", "ambos", 0, [["ambos", "Os dois lados da alma"], ["um", "Um lado"]]], ["chanfro", "Chanfro (mm, vazio = raio + 5)", "", 1]]
},
dlgLigacao: function (q) {
var r = this, s = e().MACROS[q], t = this.selecao(), u = this.caixas(t);
var v = q === "noTrelica" ? 2 : s.pede.length;
if (u.length < v) { m(s.rotulo + ": selecione " + s.pede.join(" e depois ") + " (com Ctrl para somar à seleção).", "aviso", 8000); l(s.rotulo + ": selecione " + s.pede.join(" + ") + "."); return; }
var w = this.PARAMS[q].map(function (y) {
var z = { id: y[0], rotulo: y[1], valor: y[2], partida: !!y[3] };
if (y[4] === "par") z.opcoes = r.parafusos(); else if (y[4] === "classe") z.opcoes = r.classes(); else if (y[4] === "L") z.lista = r.catalogo("L");
else if (y[4] === "furo") z.opcoes = [["padrao", "Padrão (db + 1,5)"], ["alargado", "Alargado"], ["pouco", "Pouco alongado"], ["muito", "Muito alongado"]]; else if (Array.isArray(y[4])) z.opcoes = y[4];
return z;
});
var x = '<p style="font-size:12px;margin:0 0 8px">Peças: ' + u.map(function (y, z) { return "<b>" + i((s.pede[z] || "barra") + ": ") + "</b>" + i(y.tipo === "metal" ? d().nome(y) : (y.tipo === "pilar" ? "Pilar " : "Viga ") + y.id); }).join(" · ") + "</p>";
this.form(s.rotulo, w, function (y) { r.aplicarLigacao(q, u, r.parDe(q, y)); }, x);
},
parDe: function (q, r) {
var s = {}, t = ["t", "ext", "folga", "tAlma", "tMesa", "ancoragem", "graute", "x", "chanfro"];
Object.keys(r).forEach(function (u) {
if (r[u] === "" || r[u] == null) return;
s[u] = t.indexOf(u) >= 0 ? h(r[u], 0) / 1000 : (/^(linhas|colunas|parafusos|nChumb)$/.test(u) ? h(r[u], 0) : r[u]);
});
if (s.linhas === 0) delete s.linhas;
return s;
},
aplicarLigacao: function (q, r, s) {
var t = e().aplicar(q, r, k({ lig: this.novoId() }, s));
if (!t.ok && r.length === 2 && /chapaExtremidade|cantoneiraDupla|clipTerca|contraventamento/.test(q)) { var u = e().aplicar(q, [r[1], r[0]], k({ lig: this.novoId() }, s)); if (u.ok) t = u; }
if (!t.ok) { m(e().MACROS[q].rotulo + ": " + t.motivo, "aviso", 8000); return t; }
var v = e().ops(t, this.novoId.bind(this));
if (!this.enviar(v)) { m("O editor recusou a ligação.", "erro"); t.ok = false; return t; }
this.ultimo = { tipo: q, resumo: t.resumo, avisos: t.avisos, lig: t.lig };
l(t.resumo + "." + (t.avisos.length ? " " + t.avisos.length + " aviso(s) da NBR 8800." : " Distâncias conferidas pela NBR 8800.") + " Ctrl+Z desfaz.");
if (t.avisos.length) this.mostrarAvisos(t.resumo, t.avisos);
else m(t.resumo + ".", "ok", 7000);
return t;
},
mostrarAvisos: function (q, r) {
UI.modal("Conferência — NBR 8800", n + '<p style="font-size:13px"><b>' + i(q) + '</b></p><ul data-met="avisos" style="font-size:12px;max-height:50vh;overflow:auto">' + r.map(function (s) { return "<li>" + i(s) + "</li>"; }).join("") + "</ul>" +
'<p class="muted" style="font-size:11px">Aviso, não bloqueio: quem decide é o projeto. As distâncias de partida estão em “De onde vem cada número”.</p>', [{ texto: "Ok", classe: "primary", onClick: function () { UI.fecharModal(); } }]);
},
conferirTudo: function () {
var q = this.estado(); if (!q) { m("Abra o modelador primeiro.", "aviso"); return; }
var r = [], s = 0;
q.caixas.forEach(function (t) {
if (t.tipo === "metal" && t.metal && t.metal.kind === "chapa" && t.metal.furos.length) { s++; r = r.concat(e().conferirChapa(t).avisos.map(function (w) { return w.texto + " — NBR 8800 " + w.item; })); }
var u = d().membro(t), v = d().furosDe(t);
if (u && v.length) { s++; r = r.concat(e().conferirMembro(u, v, t.tipo === "metal" ? d().nome(t) : (t.tipo === "pilar" ? "Pilar " : "Viga ") + t.id).map(function (w) { return w.texto + " — NBR 8800 " + w.item; })); }
});
if (!r.length) { m(s + " peça(s) com furos conferidas: nenhuma distância fora da NBR 8800.", "ok", 7000); return r; }
this.mostrarAvisos(s + " peça(s) com furos conferidas", r);
return r;
},
apagarLigacao: function () {
var q = this.caixas(this.selecao())[0], r = q && q.metal && q.metal.lig;
if (!r && q && q.metalFuros && q.metalFuros.length) r = q.metalFuros[0].lig;
if (!r) { m("Selecione uma chapa, um parafuso ou uma peça da ligação.", "aviso"); return; }
if (!this.enviar({ op: "lote", id: this.novoId(), origem: "metal-lig", ops: [{ op: "metalApagarLig", lig: r }] })) { m("O editor recusou.", "erro"); return; }
l("Ligação apagada (chapas, parafusos e furos). Ctrl+Z desfaz.");
},
dlgGalpao: function () {
var q = this, r = a.BimMetalGalpao.PADRAO, s = this.pontoPadrao();
var t = this.caixas(this.selecao())[0], u = t && t.galpao ? this.galpao(t.galpao) : null;
if (u && u.info && u.info.calc) { m("Este galpão veio do Cálculo do galpão: edite os dados lá (Metálica › Cálculo) e use “Atualizar o galpão no modelo”.", "aviso", 9000); if (a.MetalCalcUI && MetalCalcUI.abrir) MetalCalcUI.abrir(); return; }
if (u && u.info && u.info.par) {
var v = u.info.par, w = {}; Object.keys(r).forEach(function (x) { w[x] = r[x]; }); Object.keys(v).forEach(function (x) { if (v[x] != null) w[x] = v[x]; });
r = w; s = [h(v.x0, s[0]), h(v.base, s[1]), h(v.z0, s[2])];
}
this.form(u ? "Editar galpão (" + u.n + " peças)" : "Assistente de galpão", [
{ id: "vao", rotulo: "Vão (m, eixo a eixo)", valor: r.vao, num: 1 }, { id: "comprimento", rotulo: "Comprimento (m)", valor: r.comprimento, num: 1 }, { id: "espacamento", rotulo: "Espaçamento dos pórticos (m)", valor: r.espacamento, num: 1 },
{ id: "peDireito", rotulo: "Pé-direito (m)", valor: r.peDireito, num: 1 }, { id: "inclinacao", rotulo: "Inclinação do telhado (%)", valor: r.inclinacao, num: 1 },
{ id: "tipo", rotulo: "Pórtico", valor: r.tipo, opcoes: [["alma-cheia", "Alma cheia"], ["trelicado", "Treliçado"]] },
{ id: "pilar", rotulo: "Perfil do pilar", valor: r.pilar, lista: this.catalogo(), partida: 1 }, { id: "viga", rotulo: "Perfil da viga (alma cheia)", valor: r.viga, lista: this.catalogo(), partida: 1 },
{ id: "banzo", rotulo: "Banzos (treliçado)", valor: r.banzo, lista: this.catalogo("L"), partida: 1 }, { id: "diagonal", rotulo: "Diagonais e montantes", valor: r.diagonal, lista: this.catalogo("L"), partida: 1 },
{ id: "alturaTrelica", rotulo: "Altura da treliça na ponta (m)", valor: r.alturaTrelica, num: 1, partida: 1 },
{ id: "terca", rotulo: "Perfil da terça", valor: r.terca, lista: this.catalogo(), partida: 1 }, { id: "espTercas", rotulo: "Espaçamento máx. das terças (m)", valor: r.espTercas, num: 1, partida: 1 },
{ id: "contravento", rotulo: "Perfil do contraventamento", valor: r.contravento, lista: this.catalogo("L"), partida: 1 }, { id: "tirante", rotulo: "Tirante Ø (mm, 0 = sem)", valor: r.tirante * 1000, num: 1, partida: 1 },
{ id: "tapamentos", rotulo: "Colunas de tapamento por oitão", valor: r.tapamentos, num: 1 }, { id: "tapamento", rotulo: "Perfil da coluna de tapamento", valor: r.tapamento, lista: this.catalogo(), partida: 1 },
{ id: "contraventos", rotulo: "Contraventamentos nos vãos extremos", valor: r.contraventos, tipo: "check" }, { id: "ligacoes", rotulo: "Aplicar as ligações padrão", valor: r.ligacoes, tipo: "check" },
{ id: "x0", rotulo: "Origem X (m)", valor: j(s[0], 2), num: 1 }, { id: "z0", rotulo: "Origem Z (m)", valor: j(s[2], 2), num: 1 }, { id: "base", rotulo: "Cota da base (m)", valor: j(s[1], 2), num: 1 }
].concat(this.camposVedacao(r)), function (x) { q.gerarGalpao(x, u ? { substituir: u.id } : {}); }, "", u ? "Atualizar este galpão" : "Gerar galpão");
},
FECH_FITA: [["aberto", "Aberto (só os pilares)"], ["telha", "Telha"], ["misto", "Alvenaria até h + telha acima"], ["alvenaria", "Alvenaria até o telhado"]],
camposVedacao: function (q) {
var r = a.AcoFechamentos, s = a.AcoVedacao, t = r && r.telhas ? r.telhas().map(function (w) { return [w.id, r.nome(w)]; }) : [];
if (!r || !s || !t.length) return [];
var u = s.PARTIDA, v = function (w, x) { return q[w] != null ? q[w] : x; };
return [
{ id: "cobertura", rotulo: "Telha da cobertura", valor: v("cobertura", r.PADRAO_TELHA), opcoes: [["", "Sem telha (só a estrutura)"]].concat(t) },
{ id: "fechLateral", rotulo: "Fechamento das laterais", valor: v("fechLateral", "aberto"), opcoes: this.FECH_FITA },
{ id: "fechOitao", rotulo: "Fechamento dos oitões", valor: v("fechOitao", "aberto"), opcoes: this.FECH_FITA },
{ id: "alturaAlvenaria", rotulo: "Altura da alvenaria (m, no misto)", valor: j(v("alturaAlvenaria", u.alturaAlvenaria), 2), num: 1, partida: 1 },
{ id: "telhaFech", rotulo: "Telha do fechamento", valor: v("telhaFech", ""), opcoes: [["", "A mesma da cobertura"]].concat(t) },
{ id: "portaoL", rotulo: "Portão no oitão da frente — largura (m, 0 = sem)", valor: j(v("portaoL", 0), 2), num: 1 },
{ id: "portaoA", rotulo: "Portão — altura (m)", valor: j(v("portaoA", 4.5), 2), num: 1 },
{ id: "beiral", rotulo: "Beiral lateral (m)", valor: j(v("beiral", u.beiral), 2), num: 1, partida: 1 },
{ id: "beiralOitao", rotulo: "Beiral no oitão (m)", valor: j(v("beiralOitao", u.beiralOitao), 2), num: 1, partida: 1 },
{ id: "calha", rotulo: "Calha nos beirais", valor: !!v("calha", false), tipo: "check" }
];
},
vedacaoDaFita: function (q) {
var r = h(q.alturaAlvenaria, 3), s = q.telhaFech || "", t = q.cobertura ? { telhaId: String(q.cobertura) } : null;
function u(z) { return { tipo: z || "aberto", alturaAlvenaria: r, telhaId: s, bloco: "vedacao-concreto", aberturas: [] }; }
var v = { esquerda: u(q.fechLateral), direita: u(q.fechLateral), frente: u(q.fechOitao), fundo: u(q.fechOitao) };
var w = h(q.portaoL, 0), x = h(q.portaoA, 0), y = h(q.vao, 12);
if (w > 0 && x > 0 && v.frente.tipo !== "aberto") v.frente.aberturas = [{ s0: Math.max(0, y / 2 - w / 2), s1: Math.min(y, y / 2 + w / 2), altura: x }];
return { cobertura: t, faces: v, beiral: h(q.beiral, null), beiralOitao: h(q.beiralOitao, null), calha: !!q.calha };
},
galpoes: function () {
var q = this.estado(), r = {}, s = [];
((q && q.caixas) || []).forEach(function (t) {
if (!t || !t.galpao) return; var u = String(t.galpao);
if (!r[u]) { r[u] = { id: u, pecas: [], info: null }; s.push(u); }
r[u].pecas.push(String(t.id)); if (t.galpaoInfo) r[u].info = t.galpaoInfo;
});
return s.map(function (t) {
var u = r[t], v = (u.info && u.info.par) || {};
u.n = u.pecas.length; u.x0 = h(v.x0, 0); u.z0 = h(v.z0, 0); u.base = h(v.base, 0); u.vao = h(v.vao, 0); u.comprimento = h(v.comprimento, 0);
return u;
});
},
galpao: function (q) { return this.galpoes().filter(function (r) { return r.id === String(q); })[0] || null; },
gerarGalpao: function (q, r) {
r = r || {};
var s = {};
Object.keys(q || {}).forEach(function (y) { s[y] = q[y]; });
var t = r.substituir ? this.galpao(r.substituir) : null;
if (r.substituir && !t) { m("O galpão que este cálculo desenhou não está mais no modelo — use “Gerar o modelo 3D”.", "aviso", 8000); return { ok: false, motivo: "galpão não encontrado" }; }
if (t && t.info && t.info.par) ["x0", "z0", "base"].forEach(function (y) { if (t.info.par[y] != null) s[y] = t.info.par[y]; });
["vao", "comprimento", "espacamento", "peDireito", "inclinacao", "alturaTrelica", "espTercas", "tapamentos", "x0", "z0", "base"].forEach(function (y) { if (s[y] != null) s[y] = h(s[y], undefined); });
if (!r.doCalculo) {
if (s.tirante != null) s.tirante = h(s.tirante, 0) / 1000;
if (s.tirante === 0) s.tirantes = false;
if (s.cobertura != null || s.fechLateral != null || s.fechOitao != null) s.vedacao = this.vedacaoDaFita(s);
}
var u = a.BimMetalGalpao.gerar(s, this.novoId.bind(this));
if (!u.ok) { m("Galpão: " + u.motivo, "aviso", 8000); return u; }
var v = t ? t.id : "galpao-" + this.novoId(), w = true, x = { id: v, par: JSON.parse(JSON.stringify(s)), calc: r.calc ? JSON.parse(JSON.stringify(r.calc)) : null, em: new Date().toISOString() };
if (r.porticoTipo) { x.porticoTipo = String(r.porticoTipo); x.porticoPar = JSON.parse(JSON.stringify(r.porticoPar || {})); }
(function y(z) { (z || []).forEach(function (A) {
if (!A) return;
if (A.op === "criar" && A.caixa) { A.caixa.galpao = v; if (w) { A.caixa.galpaoInfo = x; w = false; } }
if (A.op === "lote") y(A.ops);
}); })(u.op.ops);
if (t) {
u.op.ops = t.pecas.map(function (y) { return { op: "apagar", id: y }; }).concat(u.op.ops);
u.op.pedido = "Atualizar o galpão (" + t.n + " peças refeitas)";
}
u.galpaoId = v; u.atualizou = !!t;
if (!this.enviar(u.op)) { m("O editor recusou o galpão.", "erro"); u.ok = false; return u; }
this.ultimo = { tipo: "galpao", resumo: u.resumo, avisos: u.avisos.concat(u.avisosLigacoes), doCalculo: !!r.doCalculo, galpaoId: v };
l(u.resumo + (r.doCalculo ? " Modelo do cálculo: perfis, terças, travessas, contraventamento e ligações dimensionadas. Ctrl+Z desfaz." : " Não dimensiona: confira os perfis no projeto estrutural. Ctrl+Z desfaz."));
if (r.doCalculo) { this.enquadrarGalpao(u); return u; }
if (u.avisos.length || u.avisosLigacoes.length) this.mostrarAvisos(u.resumo, u.avisos.concat(u.avisosLigacoes));
else m(u.resumo, "ok", 9000);
this.enquadrarGalpao(u);
return u;
},
enquadrarGalpao: function (q) {
var r = c(); if (!r || !r.olharPara || !q) return false;
var s = q.par || {}, t = h(s.vao, 0), u = h(s.comprimento, 0), v, w;
if (t > 0 && u > 0) {
var x = h(s.peDireito, 0) + t / 2 * h(s.inclinacao, 0) / 100;
v = [h(s.x0, 0), h(s.base, 0), h(s.z0, 0)]; w = [v[0] + t, v[1] + x, v[2] + u];
} else {
v = [Infinity, Infinity, Infinity]; w = [-Infinity, -Infinity, -Infinity];
(q.pecas || []).forEach(function (E) { [E.cx, E.cy, E.cz].forEach(function (F, G) { F = Number(F); if (isFinite(F)) { v[G] = Math.min(v[G], F); w[G] = Math.max(w[G], F); } }); });
if (!isFinite(v[0])) return false;
}
var y = r.cameraAtual ? r.cameraAtual() : null, z = y && y.fov > 0 ? y.fov : 50;
var A = w[0] - v[0], B = w[1] - v[1], C = w[2] - v[2], D = Math.max(Math.sqrt(A * A + B * B + C * C) / 2, 1);
try { r.olharPara([(v[0] + w[0]) / 2, (v[1] + w[1]) / 2, (v[2] + w[2]) / 2], D / Math.sin(z * Math.PI / 360) * 1.1); return true; } catch (E) { return false; }
},
numerar: function () {
var q = this.estado(); if (!q) { m("Abra o modelador primeiro.", "aviso"); return null; }
var r = f().numerar(q), s = f().opNumerar(q);
if (!s) { m("Não há peça de aço para numerar.", "aviso"); return r; }
if (!this.enviar(s)) { m("O editor recusou a numeração.", "erro"); return r; }
l(r.grupos.length + " marca(s) de peça para " + r.pecas.length + " peça(s) e " + r.conjuntos.length + " conjunto(s) de montagem. Peças iguais têm a mesma marca. Ctrl+Z desfaz.");
m("Numeração: " + r.grupos.length + " marcas de peça, " + r.conjuntos.length + " conjuntos de montagem.", "ok");
return r;
},
zip: function (q) {
var r = a.BimBcf; if (!r || !r.zipEscrever) return null;
return r.zipEscrever(q);
},
exportar: function (q) {
var r = this.estado(); if (!r) { m("Abra o modelador primeiro.", "aviso"); return null; }
var s = f().arquivos(r, { pedido: this.nomeObra().slice(0, 20) }), t = {};
Object.keys(s.arquivos).forEach(function (y) { if (q === "dstv" ? /^DSTV\//.test(y) : /^DXF\//.test(y)) t[y] = s.arquivos[y]; });
var u = Object.keys(t).length, v = q === "dstv" ? (s.avisos || []) : [];
if (!u) { m(q === "dstv" ? (v.length ? "Nenhum .nc1 gerado: " + v[0] + (v.length > 1 ? " (+" + (v.length - 1) + " aviso(s))" : "") : "Não há perfil nem chapa para o DSTV.") : "Não há chapa para o DXF.", "aviso", v.length ? 12000 : 5000); return null; }
this.ultimo = { tipo: q, arquivos: t, nesting: s.nesting, avisos: v };
var w = this.zip(t); if (!w) { m("O gerador de .zip (js/bimbcf.js) não carregou.", "erro"); return null; }
this.baixar(this.arqBase() + (q === "dstv" ? "-dstv.zip" : "-dxf-chapas.zip"), w, "application/zip");
var x = q === "dxf" && s.nesting.length ? " Nesting nas chapas comerciais (valores de partida, Fabricação › Nesting de chapas): " + s.nesting.map(function (y) { return y.grupo + " " + y.chapas + " chapa(s), " + j(y.aproveitamento, 1) + " %"; }).join("; ") + "." : "";
m((q === "dstv" ? u + " arquivo(s) DSTV NC1" : u + " DXF de corte") + " no .zip." + x + " Confira o sentido dos ângulos e o cabeçalho de chapa no pós-processador da máquina." + (v.length ? " ATENÇÃO — " + v.length + " aviso(s): " + v.slice(0, 3).join("; ") + (v.length > 3 ? "; …" : "") + "." : ""), v.length ? "aviso" : "ok", v.length ? 15000 : 10000);
return t;
},
listas: function () {
var q = this.estado(), r = this; if (!q) { m("Abra o modelador primeiro.", "aviso"); return; }
var s = f().listas(q);
if (!s.pecas.length) { m("Não há peça de aço no modelo.", "aviso"); return; }
this.ultimo = { tipo: "listas", listas: s };
var t = function () {
f().xlsx(s, a.ExcelJS).xlsx.writeBuffer().then(function (u) {
r.baixar(r.arqBase() + "-listas-fabricacao.xlsx", u, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
m("Listas: " + s.pecas.length + " marcas, " + s.conjuntos.length + " conjuntos, " + s.parafusos.reduce(function (v, w) { return v + w.quantidade; }, 0) + " parafusos — " + j(s.totais.peso, 1) + " kg de aço (" + j(s.totais.kN, 1) + " kN).", "ok", 9000);
}, function (u) { m("Não gerei a planilha: " + u.message, "erro"); });
};
if (a.ExcelJS) t(); else if (a.ExcelOrc && ExcelOrc.ensureExcelJS) ExcelOrc.ensureExcelJS(t); else m("O gerador de Excel não carregou.", "erro");
},
ifc: function (q) {
var r = c(), s = this, t = this._G || a.Gestao; if (!r || !r.ifcSaida) { m("Abra o BIM primeiro.", "aviso"); return Promise.resolve(null); }
var u = t && t._nivLer ? t._nivLer().map(function (v) { return { id: v.id, nome: v.nome, elevacao: Number(v.elevacao) }; }) : [];
return r.ifcSaida({ fabricacao: true, niveis: u, projeto: this.nomeObra(), semente: "obra:" + ((t && t._bimSel) || "geral"), arquivo: this.arqBase() + "-fabricacao.ifc" }).then(function (v) {
if (!v || !v.ok) { m("Não exportei o IFC: " + ((v && v.erro) || "erro"), "aviso"); return null; }
if (!q) {
s.baixar(s.arqBase() + "-fabricacao.ifc", v.texto, "application/x-step");
var w = v.resumo.porEntidade;
m("IFC de fabricação: " + ["IFCELEMENTASSEMBLY", "IFCPLATE", "IFCMEMBER", "IFCBEAM", "IFCCOLUMN", "IFCMECHANICALFASTENER", "IFCOPENINGELEMENT"].filter(function (x) { return w[x]; }).map(function (x) { return w[x] + " " + x.replace("IFC", "").toLowerCase(); }).join(", ") + ".", "ok", 9000);
}
return v;
});
},
pacote: function () {
var q = this.estado(), r = this; if (!q) { m("Abra o modelador primeiro.", "aviso"); return; }
if (!f().listas(q).pecas.length) { m("Não há peça de aço no modelo para o pacote da fábrica.", "aviso"); return; }
var s = f().arquivos(q, { pedido: this.nomeObra().slice(0, 20) }), t = {};
Object.keys(s.arquivos).forEach(function (C) { t[C] = s.arquivos[C]; });
var u = a.MetalFabUI, v = a.BimMetalCorte, w = a.BimMetalFabDes, x = null;
try { if (u && v && s.numeracao) x = v.planoBarras(s.numeracao, u.cfg()); } catch (C) { x = null; }
try { if (u && w && a.SvgPdf) { var y = w.folhasFabricacao(q, (function () { var C = u.opFolhas(); C.numeracao = s.numeracao; return C; })()); if (y.ok && y.folhas.length) t["desenhos-fabricacao.pdf"] = w.pdf(y.folhas, "Desenhos de fabricação"); } } catch (C) {}
var z = function (C, D) {
if (C) t["listas-fabricacao.xlsx"] = new Uint8Array(C);
if (D) t["lista-de-corte.xlsx"] = new Uint8Array(D);
r.ifc(true).then(function (E) {
if (E && E.texto) t["fabricacao.ifc"] = E.texto;
t["LEIA-ME.txt"] = "NativBIM - Metalica & Mecanica\r\nDSTV/: um .nc1 por marca (DSTV NC1, 7a ed. jul/1998). Conferir no pos-processador da maquina o sentido dos angulos de corte e o cabecalho de chapa.\r\nDXF/: chapas 1:1 em mm (CUT_OUTSIDE, CUT_INSIDE, ETCH; BEND nas chapas dobradas planificadas) e o nesting nas chapas comerciais.\r\nlista-de-corte.xlsx: aproveitamento de barras (barras a comprar, plano de corte, sobras). desenhos-fabricacao.pdf: uma folha por marca e por conjunto (Padrao RA).\r\nNao e calculo estrutural: perfis, parafusos, chapas e soldas de partida devem ser conferidos pelo projeto.\r\n";
var F = r.zip(t); if (!F) { m("O gerador de .zip não carregou.", "erro"); return; }
r.ultimo = { tipo: "pacote", arquivos: Object.keys(t) };
r.baixar(r.arqBase() + "-pacote-fabrica.zip", F, "application/zip");
m("Pacote da fábrica: " + Object.keys(t).length + " arquivos (DSTV, DXF, nesting, listas, lista de corte, desenhos e IFC).", "ok", 9000);
});
};
var A = s.listas;
var B = function () {
f().xlsx(A, a.ExcelJS).xlsx.writeBuffer().then(function (C) {
if (!x || !x.grupos.length) { z(C, null); return; }
v.xlsxCorte(x, a.ExcelJS, { obra: r.nomeObra() }).xlsx.writeBuffer().then(function (D) { z(C, D); }, function () { z(C, null); });
}, function () { z(null, null); });
};
if (a.ExcelJS) B(); else if (a.ExcelOrc && ExcelOrc.ensureExcelJS) ExcelOrc.ensureExcelJS(B); else z(null);
},
desenhosPrancha: function () {
var q = this.estado(), r = this._G || a.Gestao; if (!q) { m("Abra o modelador primeiro.", "aviso"); return null; }
var s = f().numerar(q); if (!s.grupos.length) { m("Não há peça de aço no modelo.", "aviso"); return null; }
var t = [], u = {}, v = "metfab:" + Date.now().toString(36) + ":";
function w(z, A, B) {
if (!z || !z.svg) return;
var C = v + A, D = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(z.svg);
u[C] = D;
t.push({ id: "f" + (t.length + 1), conteudo: B, escala: "1:" + z.escala, blocos: [
{ tipo: "imagem", x: 30, y: 15, w: 270, h: 170, titulo: z.titulo, chave: C },
{ tipo: "tabela", x: 30, y: 192, w: 270, h: 80, titulo: "Lista", cabecalho: z.tabela.cabecalho, linhas: z.tabela.linhas.slice(0, 24) }
] });
}
s.grupos.forEach(function (z, A) { var B = z.rep; w(B.kind === "perfil" ? f().desenhoPerfil(B, z.marca, z.ids.length) : (B.kind === "chapa" ? f().desenhoChapa(B, z.marca, z.ids.length) : null), "p" + A, "Peça " + z.marca); });
s.conjuntos.forEach(function (z, A) { w(f().desenhoConjunto(q, z, s), "c" + A, "Conjunto " + z.marca); });
var x = { id: "", obraId: String((r && r._bimSel) || ""), nome: "Fabricação — metálica (" + s.grupos.length + " peças, " + s.conjuntos.length + " conjuntos)", formato: "A3", orientacao: "paisagem", origem: "metalica", criadoEm: new Date().toISOString(),
carimbo: { projeto: "Desenho de fabricação — estrutura metálica", obra: this.nomeObra(), data: new Date().toLocaleDateString("pt-BR") }, folhas: t };
this.ultimo = { tipo: "desenho", folhas: t.length, prancha: x, imagens: u };
var y = function () {
try { if (a.Store && a.Auth) a.Store.salvar(Auth.empresaId(), "bim_pranchas", a.Prancha ? Prancha.normalizar(x) : x); } catch (z) { m("Não gravei a prancha: " + z.message, "erro"); return; }
try { if (r && r._bimAbrirPainel) { r._bimAbrirPainel("pranchas"); r._prRender(); } } catch (z) {}
m("Desenho de fabricação: " + t.length + " folha(s) A3 em Pranchas do projeto (furação cotada a partir da origem).", "ok", 9000);
};
if (a.Idb && Idb.set) Promise.all(Object.keys(u).map(function (z) { return Idb.set(z, u[z])["catch"](function () {}); })).then(y);
else y();
return x;
},
fontes: function () {
var q = g().fontes(), r = n + '<table class="tabela" data-met="fontes"><thead><tr><th>Regra</th><th>Fonte</th><th>Situação</th></tr></thead><tbody>' +
q.map(function (s) { return "<tr><td>" + i(s.regra) + "</td><td>" + i(s.item) + "</td><td>" + i(s.situacao) + "</td></tr>"; }).join("") +
"<tr><td>Formato DSTV (blocos ST, BO, AK, IK, SI, EN)</td><td>DSTV — Standard Description for Steel Structure Pieces for the Numerical Controls, 7ª ed., jul/1998</td><td>conferido; ângulo de corte, cabeçalho de chapa e oblongo: conferir no pós-processador</td></tr>" +
"<tr><td>Perfis</td><td>" + i((a.PerfisAco && PerfisAco.FONTE) || "catálogo") + " · Gerdau (folder técnico 10/18)</td><td>catálogo</td></tr>" +
"<tr><td>Massa específica do aço</td><td>7 850 kg/m³</td><td>usada no peso de todas as peças</td></tr></tbody></table>" +
'<p class="muted" style="font-size:11px">Cálculo pela ABNT NBR 8800:' + b() + ' em todas as verificações (a edição 2024 também está publicada).</p>';
UI.modal("De onde vem cada número", r, [{ texto: "Ok", classe: "primary", onClick: function () { UI.fecharModal(); } }]);
}
};
a.BimMetalUI = p;
if (typeof module !== "undefined" && module.exports) module.exports = p;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
