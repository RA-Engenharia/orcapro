/*RA:b0ebd6e20b8b212cb64a8fe55d2a26d9:eab9f820a4a782f1395e1db9c8e9354a*/
(function (a) {
"use strict";
function b(Aa, Ba) { if (a[Aa]) return a[Aa]; if (typeof require === "function") { try { return require(Ba); } catch (Ca) {} } return null; }
function c() { var Aa = b("BimMetalNorma", "./metalnorma.js"); try { return Aa && Aa.norma8800 ? Aa.norma8800() : "NBR 8800:2008"; } catch (Ba) { return "NBR 8800:2008"; } }
function d() { return /2024/.test(c()) ? "0,45" : "0,40"; }
function e() { return b("AcoDim8800", "./acodim8800.js"); }
function f() { return b("AcoMateriais", "./acomateriais.js"); }
function g() { return b("PerfisAco", "./perfisaco.js"); }
function h() { return a.AcoCatalogoInd || null; }
function i(Aa, Ba) { if (Aa == null || Aa === "") return Ba; var Ca = Number(String(Aa).replace(",", ".")); return isFinite(Ca) ? Ca : Ba; }
function j(Aa) { return typeof Aa === "number" && isFinite(Aa); }
function k(Aa) { return Array.isArray(Aa) ? Aa : []; }
function l(Aa) { return Aa == null ? Aa : JSON.parse(JSON.stringify(Aa)); }
function m(Aa, Ba) { if (!j(Aa)) return "—"; Ba = Ba == null ? 2 : Ba; var Ca = (Math.round(Aa * Math.pow(10, Ba)) / Math.pow(10, Ba)).toFixed(Ba); return Ca.replace("-", "−").replace(".", ","); }
function n(Aa) { return m(Aa * 100, 1) + " cm"; }
function o(Aa) { return m(Aa, 2) + " m"; }
function p(Aa) { return Math.round(Aa * 1e4) / 1e4; }
var q = Math.PI / 180;
var r = {
nr12: { sigla: "NR-12", titulo: "Segurança no trabalho em máquinas e equipamentos — Anexo III: meios de acesso", edicao: "texto atualizado 2025 (Portaria MTb 3.214/1978 e alterações; Anexo III com a Portaria MTP 428/2021)", fonte: "gov.br/trabalho-e-emprego (NR-12); biblioteca RA: NR-12 (texto atualizado 2025).pdf; transcrito em docs/metalica/pesquisa/NORMAS-INDUSTRIAL.md (seção 4)", lido: true },
nbr6120: { sigla: "ABNT NBR 6120", titulo: "Ações para o cálculo de estruturas de edificações", edicao: "2019", fonte: "texto oficial na biblioteca RA (ABNT NBR 6120-2019.pdf); Tabelas 10 e 12 transcritas em docs/metalica/pesquisa/NORMAS-INDUSTRIAL.md", lido: true },
nr35: { sigla: "NR-35", titulo: "Trabalho em altura — Anexo III: escadas (escada fixa vertical de uso individual)", edicao: "texto atualizado 2025 (Anexo III com as Portarias MTE 1.680/2025 e 1.259/2026)", fonte: "gov.br/trabalho-e-emprego (NR-35); biblioteca RA: NR-35 (texto atualizado 2025).txt — itens 4.1.2, 4.1.2.1, 5.2.1.1, 5.2.1.2", lido: true },
nbr8800: { sigla: "ABNT NBR 8800", titulo: "Projeto de estruturas de aço e de estruturas mistas de aço e concreto de edificações", edicao: "2008 (opção central EDICAO_8800, js/metalnorma.js — decisão de 21/11/2026; o caminho 2024 fica para rollback)", fonte: "js/acodim8800.js", lido: false },
nbr9050: { sigla: "ABNT NBR 9050", titulo: "Acessibilidade a edificações, mobiliário, espaços e equipamentos urbanos", edicao: "2020 (Versão Corrigida:2021, com a Emenda 1 — catálogo ABNT, 14/10/2026; itens e valores conferidos na lista federal da IN MPDG 2/2017, que cita a 2015)", fonte: "https://bombinhas.sc.gov.br/uploads/sites/369/2023/06/2066489_Lista_de_Verificacao_de_Acessibilidade.pdf — conferir no texto da 2020", lido: false },
nbr14718: { sigla: "ABNT NBR 14718", titulo: "Esquadrias — Guarda-corpos para edificação — Requisitos, procedimentos e métodos de ensaio", edicao: "2019 (3ª edição, cancela a 2008)", fonte: "https://cbic.org.br/publicada-revisao-da-norma-de-guarda-corpos-para-edificacao/ (altura) — sem texto na biblioteca RA", lido: false },
nbr9077: { sigla: "ABNT NBR 9077", titulo: "Projeto de saídas de emergência", edicao: "2025 (Versão Corrigida:2026; a 9077:1993/2001 foi CANCELADA — catálogo ABNT, pesquisa P1 de 14/10/2026)", fonte: "sem texto na biblioteca RA — nenhum valor da 2025 foi conferido; os números do motor vêm da NPT 011/2024 (CBPMPR), que segue a IT-11/2019 (CBPMESP)", lido: false },
npt011: { sigla: "NPT 011 (CBPMPR)", titulo: "Norma de Procedimento Técnico 011 — Saídas de emergência (Corpo de Bombeiros do Paraná; referência: IT-11/2019 do CBPMESP)", edicao: "2024 (versão jan/2024, vigência 06/03/2024)", fonte: "https://www.bombeiros.pr.gov.br/sites/bombeiros/arquivos_restritos/files/documento/2024-03/npt-011-saidas_de_emergencia_versao_jan_2024.pdf — a IT do estado da obra prevalece", lido: true },
it11: { sigla: "IT-11 (CBPMESP)", titulo: "Instrução Técnica nº 11 — Saídas de emergência (Corpo de Bombeiros da PM do Estado de São Paulo; cada estado tem a sua)", edicao: "2019 (a citada pela NPT 011/2024; edição posterior não conferida)", fonte: "referência; pedir a IT do estado da obra", lido: false },
iso14122: { sigla: "ABNT NBR ISO 14122-1 a -4", titulo: "Safety of machinery — Permanent means of access to machinery (o Anexo III da NR-12 cita as partes 2 e 3 de 2016 nas Figuras 2 e 4; referência complementar)", edicao: "2023 (adoção brasileira da ISO 14122:2016; os valores foram lidos nas fontes da ISO 2016)", fonte: "previews do editor (cdn.standards.iteh.ai) e BS EN ISO 14122 White Paper 2021 (BSI) — sem texto completo na biblioteca RA", lido: false },
nbr7199: { sigla: "ABNT NBR 7199", titulo: "Vidros na construção civil — Projeto, execução e aplicações", edicao: "2025 (cancela a 2016 — catálogo e CBIC, 07/2025)", fonte: "sem texto na biblioteca RA (https://cbic.org.br/inovacao/2025/07/07/a-nova-abnt-nbr-7199-maior-seguranca-no-uso-de-vidros-na-construcao-civil/)", lido: false },
nbr14762: { sigla: "ABNT NBR 14762", titulo: "Dimensionamento de estruturas de aço constituídas por perfis formados a frio", edicao: "2010", fonte: "sem texto na biblioteca RA — as expressões do js/acodim14762.js (SANTOS, UFAL, notas de aula de perfis formados a frio, 2020)", lido: false },
nbr7195: { sigla: "ABNT NBR 7195", titulo: "Cores para segurança", edicao: "2018", fonte: "referência (a NR-26 remete às normas técnicas oficiais)", lido: false }
};
function s(Aa, Ba) { var Ca = r[Aa]; return (Ca ? Ca.sigla + (/^\d{4}/.test(Ca.edicao) ? ":" + Ca.edicao.slice(0, 4) : "") : Aa) + (Ba ? ", " + Ba : ""); }
var t = {
"nr12": { id: "nr12", rotulo: "Industrial — NR-12 (escada de 20° a 45°, item 12)", tipoEscada: "escada", norma: "nr12" },
"nr12-ingreme": { id: "nr12-ingreme", rotulo: "Industrial íngreme — NR-12 (escada de degraus de 45° a 75°, item 11)", tipoEscada: "escada-ingreme", norma: "nr12" },
"nbr9050": { id: "nbr9050", rotulo: "Rota acessível — NBR 9050:2020", tipoEscada: "escada", norma: "nbr9050" },
"nbr14718": { id: "nbr14718", rotulo: "Edificação — NBR 14718:2019 (guarda-corpo; uso público: vão-luz ≤ 0,11 m)", tipoEscada: "escada", norma: "nbr14718" },
"emergencia": { id: "emergencia", rotulo: "Escada de emergência — IT do Corpo de Bombeiros (NPT 011/2024 do PR; IT-11/2019 de SP; NBR 9077:2025 não lida)", tipoEscada: "escada", norma: "npt011" }
};
var u = [
{ id: "nr12-rampa-max", tipos: ["rampa"], perfis: ["nr12"], grandeza: "angulo", max: 20, un: "°", norma: "nr12", item: "Anexo III, 6.1", texto: "rampa com inclinação de no máximo 20° (proibida acima)", sev: "nc" },
{ id: "nr12-rampa-travessas", tipos: ["rampa"], perfis: ["nr12"], grandeza: "rampaTravessas", min: 0.40, max: 0.50, un: "m", norma: "nr12", item: "Anexo III, 6 (Figura 2)", texto: "entre 10° e 20°, quando for preciso mais resistência ao escorregamento: peças transversais a cada 0,40 a 0,50 m, com 0,01 a 0,02 m de altura", sev: "rec", quando: function (Aa) { return Aa.angulo > 10; } },
{ id: "nr12-escada-faixa", tipos: ["escada"], perfis: ["nr12"], grandeza: "angulo", min: 20, max: 45, un: "°", norma: "nr12", item: "Anexo III, 2 (Figura 1, letra C)", texto: "escada (\"com espelho\") para ângulo de lance de 20° a 45°", sev: "nc", nota: "Figura 1 e glossário do Anexo IV (escada de degraus com espelho: 20° a 45°)" },
{ id: "nr12-ingreme-faixa", tipos: ["escada-ingreme"], perfis: ["nr12-ingreme", "nr12"], grandeza: "angulo", min: 45, max: 75, un: "°", norma: "nr12", item: "Anexo III, 2 (Figura 1, letra D)", texto: "escada de degraus \"sem espelho\" para ângulo de lance de 45° a 75°", sev: "nc", nota: "Figura 1 e glossário do Anexo IV" },
{ id: "nr12-marinheiro-faixa", tipos: ["marinheiro"], perfis: ["nr12"], grandeza: "angulo", min: 75, max: 90, un: "°", norma: "nr12", item: "Anexo III, 2 (Figura 1, letra E) e 1.3", texto: "escada fixa tipo marinheiro (75° a 90°) só na impossibilidade técnica de rampa, passarela, plataforma ou escada de degraus", sev: "nc" },
{ id: "nr12-escada-angulo-iso", tipos: ["escada"], perfis: ["nr12"], grandeza: "angulo", min: 30, max: 38, un: "°", norma: "nr12", item: "Anexo III, Figura 1 (faixa escura 30°–38°)", texto: "faixa preferida da escada: 30° a 38° (a faixa marcada na figura, sem legenda)", sev: "rec", conferir: true },
{ id: "nr12-rampa-faixa", tipos: ["rampa"], perfis: ["nr12"], grandeza: "angulo", max: 20, un: "°", norma: "nr12", item: "Anexo III, Figura 1 (A: 0°–10°; B: 10°–20° com peças transversais)", texto: "rampa até 10°; de 10° a 20°, rampa com peças transversais", sev: "nc" },
{ id: "nr12-12a-largura", tipos: ["escada"], perfis: ["nr12"], grandeza: "largura", min: 0.60, un: "m", norma: "nr12", item: "Anexo III, 12 a) e 12.1", texto: "largura útil mínima de 0,60 m (0,50 m em lance único com altura abaixo de 1,50 m)", sev: "nc", minFn: function (Aa) { return Aa.lances === 1 && Aa.desnivel < 1.5 ? 0.50 : 0.60; } },
{ id: "nr12-12b-piso", tipos: ["escada"], perfis: ["nr12"], grandeza: "p", min: 0.20, un: "m", norma: "nr12", item: "Anexo III, 12 b)", texto: "degrau com profundidade mínima de 0,20 m", sev: "nc" },
{ id: "nr12-12d-espelho", tipos: ["escada"], perfis: ["nr12"], grandeza: "e", min: 0.20, max: 0.25, un: "m", norma: "nr12", item: "Anexo III, 12 d)", texto: "altura entre os degraus de 0,20 m a 0,25 m", sev: "nc" },
{ id: "nr12-12e-patamar", tipos: ["escada"], perfis: ["nr12"], grandeza: "desnivelEntrePatamares", max: 3.00, un: "m", norma: "nr12", item: "Anexo III, 12 e)", texto: "plataforma de descanso a intervalos de, no máximo, 3,00 m de altura", sev: "nc" },
{ id: "nr12-11e-patamar-larg", tipos: ["escada-ingreme"], perfis: ["nr12-ingreme", "nr12"], grandeza: "patamarLargura", min: 0.60, un: "m", norma: "nr12", item: "Anexo III, 11 e)", texto: "plataforma de descanso com largura útil mínima de 0,60 m", sev: "nc", quando: function (Aa) { return Aa.lances > 1; } },
{ id: "nr12-12e-patamar-larg", tipos: ["escada"], perfis: ["nr12"], grandeza: "patamarLargura", min: 0.60, un: "m", norma: "nr12", item: "Anexo III, 12 e)", texto: "plataforma de descanso com largura útil mínima de 0,60 m", sev: "nc", quando: function (Aa) { return Aa.lances > 1; } },
{ id: "iso-blondel", tipos: ["escada"], perfis: ["nr12"], grandeza: "blondel", min: 0.60, max: 0.66, un: "m", norma: "iso14122", item: "parte 3, 5.1–5.4 (600 ≤ g + 2h ≤ 660 mm)", texto: "600 ≤ g + 2h ≤ 660 mm (a mesma fórmula do item 11 g da NR-12)", sev: "rec", conferir: true },
{ id: "iso-piso-g", tipos: ["escada"], perfis: ["nr12"], grandeza: "p", min: 0.21, max: 0.31, un: "m", norma: "iso14122", item: "parte 3, 5.1–5.4 (g = 210 a 310 mm)", texto: "profundidade livre do degrau g de 210 a 310 mm", sev: "rec", conferir: true },
{ id: "iso-largura-escada", tipos: ["escada"], perfis: ["nr12"], grandeza: "largura", min: 0.80, un: "m", norma: "iso14122", item: "parte 3, 5.8 (w = 800 mm; 600 mm em uso ocasional)", texto: "largura livre de 800 mm (600 mm em uso ocasional; 1000 mm com várias pessoas)", sev: "rec", conferir: true },
{ id: "iso-altura-livre-escada", tipos: ["escada", "escada-ingreme"], perfis: ["nr12", "nr12-ingreme"], grandeza: "alturaLivre", min: 2.30, un: "m", norma: "iso14122", item: "parte 3 (altura livre sobre a linha dos bocéis)", texto: "altura livre mínima de 2,30 m sobre os degraus", sev: "rec", conferir: true },
{ id: "nr12-11a-largura", tipos: ["escada-ingreme"], perfis: ["nr12-ingreme", "nr12"], grandeza: "largura", min: 0.60, un: "m", norma: "nr12", item: "Anexo III, 11 a) e 11.1", texto: "largura útil mínima de 0,60 m (0,50 m em lance único abaixo de 1,50 m)", sev: "nc", minFn: function (Aa) { return Aa.lances === 1 && Aa.desnivel < 1.5 ? 0.50 : 0.60; } },
{ id: "nr12-11b-piso", tipos: ["escada-ingreme"], perfis: ["nr12-ingreme", "nr12"], grandeza: "p", min: 0.15, un: "m", norma: "nr12", item: "Anexo III, 11 b)", texto: "degrau com profundidade mínima de 0,15 m", sev: "nc" },
{ id: "nr12-11d-espelho", tipos: ["escada-ingreme"], perfis: ["nr12-ingreme", "nr12"], grandeza: "e", max: 0.25, un: "m", norma: "nr12", item: "Anexo III, 11 d)", texto: "altura máxima entre os degraus de 0,25 m", sev: "nc" },
{ id: "nr12-11e-patamar", tipos: ["escada-ingreme"], perfis: ["nr12-ingreme", "nr12"], grandeza: "desnivelEntrePatamares", max: 3.00, un: "m", norma: "nr12", item: "Anexo III, 11 e)", texto: "plataforma de descanso (largura útil ≥ 0,60 m) a intervalos de, no máximo, 3,00 m de altura", sev: "nc" },
{ id: "nr12-11g-blondel", tipos: ["escada-ingreme"], perfis: ["nr12-ingreme", "nr12"], grandeza: "blondel", min: 0.60, max: 0.66, un: "m", norma: "nr12", item: "Anexo III, 11 g)", texto: "600 ≤ g + 2h ≤ 660 (mm)", sev: "nc" },
{ id: "nr12-7c-altura", tipos: ["escada", "escada-ingreme", "plataforma", "passarela", "rampa", "guarda-corpo"], perfis: ["nr12", "nr12-ingreme"], grandeza: "guardaAltura", min: 1.10, max: 1.20, un: "m", norma: "nr12", item: "Anexo III, 7 c)", texto: "travessão superior de 1,10 m a 1,20 m do piso, em toda a extensão", sev: "nc", minFn: function (Aa) { return Aa.abastecimento ? 1.00 : 1.10; }, maxFn: function (Aa) { return Aa.abastecimento ? 1.10 : 1.20; }, nota: "plataforma de abastecimento ou que acumula sujidade: 1,00 a 1,10 m (item 9, Figura 3)" },
{ id: "nr12-7c-lados", tipos: ["escada", "escada-ingreme", "plataforma", "passarela", "rampa"], perfis: ["nr12", "nr12-ingreme"], grandeza: "guardaLadosLivres", max: 0, un: "lado(s) sem proteção", norma: "nr12", item: "Anexo III, 7 c)", texto: "proteção contra quedas em ambos os lados (todo lado livre)", sev: "nc" },
{ id: "nr12-7d-plano", tipos: ["escada", "escada-ingreme", "plataforma", "passarela", "rampa", "guarda-corpo"], perfis: ["nr12", "nr12-ingreme"], grandeza: "superiorPlano", max: 0, un: "", norma: "nr12", item: "Anexo III, 7 d)", texto: "o travessão superior não pode ter superfície plana (tubo ou perfil arredondado)", sev: "nc" },
{ id: "nr12-7e-rodape", tipos: ["escada", "escada-ingreme", "plataforma", "passarela", "rampa", "guarda-corpo"], perfis: ["nr12", "nr12-ingreme"], grandeza: "rodape", min: 0.20, un: "m", norma: "nr12", item: "Anexo III, 7 e)", texto: "rodapé de, no mínimo, 0,20 m", sev: "nc" },
{ id: "nr12-7e-intermediaria", tipos: ["escada", "escada-ingreme", "plataforma", "passarela", "rampa", "guarda-corpo"], perfis: ["nr12", "nr12-ingreme"], grandeza: "intermediaria", min: 0.68, max: 0.72, un: "m", norma: "nr12", item: "Anexo III, 7 e)", texto: "travessão intermediário a 0,70 m do piso, entre o rodapé e o travessão superior (tolerância de execução ± 2 cm adotada)", sev: "nc" },
{ id: "iso-montantes", tipos: ["escada", "escada-ingreme", "plataforma", "passarela", "rampa", "guarda-corpo"], perfis: ["nr12", "nr12-ingreme"], grandeza: "espacMontantes", max: 1.50, un: "m", norma: "iso14122", item: "parte 3, 7.1 (montantes)", texto: "distância entre montantes de no máximo 1,50 m", sev: "rec", conferir: true },
{ id: "iso-vao-trav", tipos: ["escada", "escada-ingreme", "plataforma", "passarela", "rampa", "guarda-corpo"], perfis: ["nr12", "nr12-ingreme"], grandeza: "vaoTravessas", max: 0.50, un: "m", norma: "iso14122", item: "parte 3, 7.1 (vão livre)", texto: "vão livre entre travessas (e entre a intermediária e o rodapé) de no máximo 0,50 m", sev: "rec", conferir: true },
{ id: "nr12-10a-largura", tipos: ["plataforma", "passarela", "rampa"], perfis: ["nr12", "nr12-ingreme"], grandeza: "largura", min: 0.60, un: "m", norma: "nr12", item: "Anexo III, 10 a) e 10.1", texto: "largura útil mínima de 0,60 m (0,50 m se o comprimento for menor que 2,00 m ou o espaço for restrito por canalizações/cabos)", sev: "nc", minFn: function (Aa) { return (Aa.comprimento > 0 && Aa.comprimento < 2) || Aa.espacoRestrito ? 0.50 : 0.60; } },
{ id: "iso-altura-livre-plat", tipos: ["plataforma", "passarela"], perfis: ["nr12", "nr12-ingreme"], grandeza: "alturaLivre", min: 2.10, un: "m", norma: "iso14122", item: "parte 2, 4.2.2 (altura livre ≥ 2100 mm)", texto: "altura livre mínima de 2,10 m sobre a plataforma/passarela", sev: "rec" },
{ id: "iso-largura-plat", tipos: ["plataforma", "passarela"], perfis: ["nr12", "nr12-ingreme"], grandeza: "largura", min: 0.80, un: "m", norma: "iso14122", item: "parte 2, 4.2.2 (w = 800 mm; 600 mm em uso ocasional)", texto: "largura livre de 800 mm (600 mm em uso ocasional: menos de 30 dias/ano e 2 h/dia)", sev: "rec" },
{ id: "nr12-13-impossibilidade", tipos: ["marinheiro"], perfis: ["nr12"], grandeza: "justificativa", max: 0, un: "", norma: "nr12", item: "Anexo III, 1.1 e 1.3", texto: "marinheiro só na impossibilidade técnica de elevador, rampa, passarela, plataforma ou escada de degraus — registre o motivo no projeto", sev: "nc" },
{ id: "nr35-412-hierarquia", tipos: ["marinheiro"], perfis: ["nr12"], grandeza: "justificativa", max: 0, un: "", norma: "nr35", item: "Anexo III, 4.1.2 e 4.1.2.1", texto: "escada fixa vertical só com COMPROVADA inviabilidade técnica dos outros meios (hierarquia: piso/solo → rampa ou escada coletiva → escada de inclinação elevada → escada fixa vertical)", sev: "nc" },
{ id: "nr35-5211f-spq", tipos: ["marinheiro"], perfis: ["nr12"], grandeza: "spq", max: 0, un: "", norma: "nr35", item: "Anexo III, 5.2.1.1 f) e 5.2.1.1.1", texto: "sistema de proteção contra quedas (SPQ) conforme o item 35.6, com a análise de risco específica (prazo da Portaria MTE 1.259/2026) — a gaiola sozinha não dispensa a análise", sev: "nc" },
{ id: "nr35-5211g-projeto", tipos: ["marinheiro"], perfis: ["nr12"], grandeza: "projetoHabilitado", max: 0, un: "", norma: "nr35", item: "Anexo III, 5.2.1.1 g)", texto: "projeto por profissional legalmente habilitado (dimensões, resistências, segurança nos acessos e o SPQ selecionado)", sev: "nc" },
{ id: "nr35-52122-descanso", tipos: ["marinheiro"], perfis: ["nr12"], grandeza: "descansoNaoLateral", max: 0, un: "", norma: "nr35", item: "Anexo III, 5.2.1.2 a 5.2.1.2.2", texto: "acima de 10 m, plataformas de descanso a no máximo 6 m, projetadas lateralmente ou basculantes", sev: "nc", quando: function (Aa) { return Aa.lances > 1; } },
{ id: "iso-abertura-cancela", tipos: ["plataforma", "passarela", "guarda-corpo"], perfis: ["nr12", "nr12-ingreme"], grandeza: "aberturaSemCancela", max: 0, un: "", norma: "iso14122", item: "parte 3, 7.1 (abertura de acesso no guarda-corpo)", texto: "abertura de acesso no guarda-corpo protegida (cancela de autofechamento ou o guarda-corpo da escada que chega)", sev: "rec", conferir: true, quando: function (Aa) { return Aa.tipo !== "guarda-corpo" || !!Aa.abertura; } },
{ id: "nr12-12b-borda", tipos: ["escada"], perfis: ["nr12"], grandeza: "pInterno", min: 0.20, un: "m", norma: "nr12", item: "Anexo III, 12 b) (escada curva: conferido também junto da borda de dentro — premissa conservadora)", texto: "profundidade mínima de 0,20 m também junto da borda de dentro da escada curva", sev: "nc", quando: function (Aa) { return j(Aa.pInterno); } },
{ id: "nr12-13c-gaiola", tipos: ["marinheiro"], perfis: ["nr12"], grandeza: "gaiolaFalta", max: 0, un: "", norma: "nr12", item: "Anexo III, 13 c)", texto: "gaiola de proteção obrigatória acima de 3,50 m de altura", sev: "nc" },
{ id: "nr12-13c-inicio", tipos: ["marinheiro"], perfis: ["nr12"], grandeza: "gaiolaInicio", max: 2.00, un: "m", norma: "nr12", item: "Anexo III, 13 c)", texto: "gaiola instalada a partir de 2,0 m do piso", sev: "nc", quando: function (Aa) { return !!(Aa.marinheiro && Aa.marinheiro.gaiola); } },
{ id: "nr12-13c-ultrapassa", tipos: ["marinheiro"], perfis: ["nr12"], grandeza: "gaiolaUltrapassa", min: 1.10, max: 1.20, un: "m", norma: "nr12", item: "Anexo III, 13 c)", texto: "a gaiola ultrapassa a plataforma de descanso ou o piso superior em 1,10 m a 1,20 m", sev: "nc", quando: function (Aa) { return !!(Aa.marinheiro && Aa.marinheiro.gaiola); } },
{ id: "nr12-13d-montantes", tipos: ["marinheiro"], perfis: ["nr12"], grandeza: "montantesUltrapassa", min: 1.10, max: 1.20, un: "m", norma: "nr12", item: "Anexo III, 13 d)", texto: "corrimão ou continuação dos montantes ultrapassando o piso superior em 1,10 m a 1,20 m", sev: "nc" },
{ id: "nr12-13e-largura", tipos: ["marinheiro"], perfis: ["nr12"], grandeza: "largura", min: 0.40, max: 0.60, un: "m", norma: "nr12", item: "Anexo III, 13 e)", texto: "largura de 0,40 m a 0,60 m", sev: "nc" },
{ id: "nr12-13f-lance", tipos: ["marinheiro"], perfis: ["nr12"], grandeza: "lanceUnico", max: 10.0, un: "m", norma: "nr12", item: "Anexo III, 13 f)", texto: "altura total máxima de 10,00 m em lance único", sev: "nc", quando: function (Aa) { return Aa.lances === 1; } },
{ id: "nr12-13g-lances", tipos: ["marinheiro"], perfis: ["nr12"], grandeza: "desnivelEntrePatamares", max: 6.0, un: "m", norma: "nr12", item: "Anexo III, 13 g)", texto: "em múltiplos lances, altura máxima de 6,00 m entre duas plataformas de descanso", sev: "nc", quando: function (Aa) { return Aa.lances > 1; } },
{ id: "nr12-13g-desloc", tipos: ["marinheiro"], perfis: ["nr12"], grandeza: "deslocLances", min: 0.70, un: "m", norma: "nr12", item: "Anexo III, 13 g)", texto: "lances consecutivos com eixos paralelos, distanciados no mínimo em 0,70 m", sev: "nc", quando: function (Aa) { return Aa.lances > 1; } },
{ id: "nr12-13h-espac", tipos: ["marinheiro"], perfis: ["nr12"], grandeza: "espacDegraus", min: 0.25, max: 0.30, un: "m", norma: "nr12", item: "Anexo III, 13 h)", texto: "espaçamento entre barras horizontais de 0,25 m a 0,30 m", sev: "nc" },
{ id: "nr12-13i-primeiro", tipos: ["marinheiro"], perfis: ["nr12"], grandeza: "primeiroDegrau", max: 0.55, un: "m", norma: "nr12", item: "Anexo III, 13 i)", texto: "do piso à primeira barra: no máximo 0,55 m", sev: "nc" },
{ id: "nr12-13j-afast", tipos: ["marinheiro"], perfis: ["nr12"], grandeza: "afastamento", min: 0.15, un: "m", norma: "nr12", item: "Anexo III, 13 j)", texto: "distância da estrutura em que é fixada de, no mínimo, 0,15 m", sev: "nc" },
{ id: "nr12-13k-diam", tipos: ["marinheiro"], perfis: ["nr12"], grandeza: "diamDegrau", min: 0.025, max: 0.038, un: "m", norma: "nr12", item: "Anexo III, 13 k)", texto: "barras horizontais de 25 mm a 38 mm de diâmetro ou espessura", sev: "nc" },
{ id: "nr12-13l-ranhura", tipos: ["marinheiro"], perfis: ["nr12"], grandeza: "degrauLiso", max: 0, un: "", norma: "nr12", item: "Anexo III, 13 l)", texto: "barras com superfície, forma ou ranhura contra deslizamento (especificar o degrau serrilhado/recartilhado)", sev: "nc" },
{ id: "nr12-131-diam", tipos: ["marinheiro"], perfis: ["nr12"], grandeza: "gaiolaDiametro", min: 0.65, max: 0.80, un: "m", norma: "nr12", item: "Anexo III, 13.1", texto: "gaiola com diâmetro de 0,65 m a 0,80 m", sev: "nc", quando: function (Aa) { return !!(Aa.marinheiro && Aa.marinheiro.gaiola); } },
{ id: "nr12-131a-vert", tipos: ["marinheiro"], perfis: ["nr12"], grandeza: "gaiolaEspacVert", max: 0.30, un: "m", norma: "nr12", item: "Anexo III, 13.1 a)", texto: "barras verticais da gaiola a no máximo 0,30 m entre si", sev: "nc", quando: function (Aa) { return !!(Aa.marinheiro && Aa.marinheiro.gaiola) && Aa.marinheiro.gaiolaArranjo !== "arcos"; } },
{ id: "nr12-131a-arcos", tipos: ["marinheiro"], perfis: ["nr12"], grandeza: "gaiolaEspacArcos", max: 1.50, un: "m", norma: "nr12", item: "Anexo III, 13.1 a)", texto: "arcos da gaiola a no máximo 1,50 m (com as verticais a 0,30 m); ou arcos a no máximo 0,30 m com barra vertical de sustentação (13.1 b)", sev: "nc", quando: function (Aa) { return !!(Aa.marinheiro && Aa.marinheiro.gaiola); }, maxFn: function (Aa) { return Aa.marinheiro && Aa.marinheiro.gaiolaArranjo === "arcos" ? 0.30 : 1.50; } },
{ id: "iso-cancela", tipos: ["marinheiro"], perfis: ["nr12"], grandeza: "semCancela", max: 0, un: "", norma: "iso14122", item: "parte 4 (saída no topo: portinhola de autofechamento)", texto: "acesso pela abertura do guarda-corpo do piso superior protegido por cancela de autofechamento", sev: "rec", conferir: true },
{ id: "iso-gaiola-3m", tipos: ["marinheiro"], perfis: ["nr12"], grandeza: "gaiolaFalta3", max: 0, un: "", norma: "iso14122", item: "parte 4, 4.2 (proteção contra queda a partir de 3,00 m)", texto: "dispositivo de proteção contra queda (gaiola ou trava-quedas guiado) quando a altura de queda passa de 3,00 m", sev: "rec" },
{ id: "iso-degrau-redondo", tipos: ["marinheiro"], perfis: ["nr12"], grandeza: "degrauRedondo", max: 0, un: "", norma: "iso14122", item: "parte 4, 5.2.2.4 (degrau de seção redonda não admitido)", texto: "degrau de seção redonda não é admitido pela ABNT NBR ISO 14122-4:2023 (= ISO 14122-4:2016) (a NR-12 13 k aceita barra de 25–38 mm) — preferir barra quadrada/serrilhada", sev: "rec", conferir: true },
{ id: "nbr9050-espelho", tipos: ["escada"], perfis: ["nbr9050"], grandeza: "e", min: 0.16, max: 0.18, un: "m", norma: "nbr9050", item: "6.8.2", texto: "espelho de 0,16 m a 0,18 m", sev: "nc", conferir: true },
{ id: "nbr9050-piso", tipos: ["escada"], perfis: ["nbr9050"], grandeza: "p", min: 0.28, max: 0.32, un: "m", norma: "nbr9050", item: "6.8.2", texto: "piso de 0,28 m a 0,32 m", sev: "nc", conferir: true },
{ id: "nbr9050-blondel", tipos: ["escada"], perfis: ["nbr9050"], grandeza: "blondel", min: 0.63, max: 0.65, un: "m", norma: "nbr9050", item: "6.8.2", texto: "0,63 m ≤ p + 2e ≤ 0,65 m", sev: "nc", conferir: true },
{ id: "nbr9050-largura", tipos: ["escada", "rampa"], perfis: ["nbr9050"], grandeza: "largura", min: 1.20, un: "m", norma: "nbr9050", item: "6.8.3 e 6.6.2.5", texto: "largura mínima de 1,20 m em rota acessível (rampa: 1,50 m recomendável)", sev: "nc", conferir: true },
{ id: "nbr9050-corrimao-interm", tipos: ["escada", "rampa"], perfis: ["nbr9050"], grandeza: "corrimaoIntermFalta", max: 0, un: "", norma: "nbr9050", item: "6.9.4", texto: "largura acima de 2,40 m: corrimão intermediário (com 0,80 m livre no mínimo de cada lado — 6.9.4.1)", sev: "nc", conferir: true },
{ id: "nbr9050-patamar", tipos: ["escada"], perfis: ["nbr9050"], grandeza: "desnivelEntrePatamares", max: 3.20, un: "m", norma: "nbr9050", item: "6.8.7", texto: "patamar a cada 3,20 m de desnível no máximo e sempre que houver mudança de direção", sev: "nc", conferir: true },
{ id: "nbr9050-patamar-comp", tipos: ["escada", "rampa"], perfis: ["nbr9050"], grandeza: "patamarComprimento", min: 1.20, un: "m", norma: "nbr9050", item: "6.8.8 e 6.6.4", texto: "patamar com comprimento mínimo de 1,20 m (e a largura do lance)", sev: "nc", conferir: true, quando: function (Aa) { return Aa.lances > 1; } },
{ id: "nbr9050-corrimao", tipos: ["escada", "rampa"], perfis: ["nbr9050"], grandeza: "corrimaoDuplo", max: 0, un: "", norma: "nbr9050", item: "6.9.3.2", texto: "corrimão dos dois lados, em duas alturas: 0,92 m e 0,70 m do piso (medidas da quina do degrau)", sev: "nc", conferir: true },
{ id: "nbr9050-corrimao-parede", tipos: ["corrimao"], perfis: ["nbr9050"], grandeza: "corrimaoAlturas", max: 0, un: "", norma: "nbr9050", item: "6.9.3.2", texto: "corrimão em duas alturas: 0,92 m e 0,70 m", sev: "nc", conferir: true },
{ id: "npt011-folga", tipos: ["corrimao"], perfis: ["nbr9050", "emergencia"], grandeza: "folgaParede", min: 0.04, un: "m", norma: "npt011", item: "5.8.2.4", texto: "afastamento do corrimão à parede de no mínimo 40 mm (a NBR 9050 pede o mesmo — conferir)", sev: "nc" },
{ id: "npt011-corrimao-alt", tipos: ["corrimao"], perfis: ["emergencia"], grandeza: "corrimaoAltMax", min: 0.80, max: 0.92, un: "m", norma: "npt011", item: "5.8.2.1", texto: "corrimão a 0,80 m – 0,92 m do piso", sev: "nc" },
{ id: "nbr9050-prolong", tipos: ["escada", "rampa", "corrimao"], perfis: ["nbr9050"], grandeza: "prolongamento", min: 0.30, un: "m", norma: "nbr9050", item: "6.9.3.2", texto: "corrimão prolongado no mínimo 0,30 m antes do início e depois do término", sev: "nc", conferir: true },
{ id: "nbr9050-diam", tipos: ["escada", "rampa", "corrimao"], perfis: ["nbr9050"], grandeza: "corrimaoDiam", min: 0.030, max: 0.045, un: "m", norma: "nbr9050", item: "4.6.5", texto: "corrimão de seção circular com diâmetro de 30 mm a 45 mm", sev: "nc", conferir: true },
{ id: "nbr9050-rampa-i", tipos: ["rampa"], perfis: ["nbr9050"], grandeza: "inclinacaoPct", max: 8.33, un: "%", norma: "nbr9050", item: "6.6.2.1 (Tabela 4)", texto: "inclinação máxima de 8,33 % (1:12), com desnível máximo de 0,80 m por segmento entre 6,25 % e 8,33 %", sev: "nc", conferir: true },
{ id: "nbr9050-rampa-seg", tipos: ["rampa"], perfis: ["nbr9050"], grandeza: "desnivelSegmento", max: 1.50, un: "m", norma: "nbr9050", item: "6.6.2.1 (Tabela 4)", texto: "desnível máximo por segmento: 1,50 m (i ≤ 5 %), 1,00 m (5 % < i ≤ 6,25 %), 0,80 m (6,25 % < i ≤ 8,33 %)", sev: "nc", conferir: true, maxFn: function (Aa) { var Ba = i(w(Aa, "inclinacaoPct"), 0); return Ba <= 5 ? 1.5 : (Ba <= 6.25 ? 1.0 : 0.8); } },
{ id: "nbr14718-altura", tipos: ["escada", "rampa", "plataforma", "passarela", "guarda-corpo"], perfis: ["nbr9050", "nbr14718"], grandeza: "guardaAltura", min: 1.10, un: "m", norma: "nbr14718", item: "altura de proteção (item a conferir)", texto: "guarda-corpo com altura mínima de 1,10 m do piso acabado onde houver lado livre (a edição 2008 pedia 1,00 m)", sev: "nc", conferir: true },
{ id: "nbr14718-vao", tipos: ["escada", "rampa", "plataforma", "passarela", "guarda-corpo"], perfis: ["nbr9050", "nbr14718"], grandeza: "vaoLuz", max: 0.11, un: "m", norma: "nbr14718", item: "vão-luz entre perfis (item a conferir)", texto: "vão-luz de no máximo 0,11 m entre os elementos do guarda-corpo (uso com público/crianças) — com travessas horizontais escaláveis, fechar até 0,45 m", sev: "rec", conferir: true, quando: function (Aa) { return !(Aa.guarda && Aa.guarda.publico); } },
{ id: "nbr14718-vao-publico", tipos: ["escada", "rampa", "plataforma", "passarela", "guarda-corpo"], perfis: ["nbr9050", "nbr14718"], grandeza: "vaoLuz", max: 0.11, un: "m", norma: "nbr14718", item: "vão-luz (gabarito de 25 × 11 × 11 cm do ensaio — Anexo C)", texto: "uso público: nenhuma abertura do guarda-corpo (entre barras, entre a peça e o montante, e do piso à 1ª peça) maior que 0,11 m", sev: "nc", conferir: true, quando: function (Aa) { return !!(Aa.guarda && Aa.guarda.publico); } },
{ id: "npt011-espelho", tipos: ["escada"], perfis: ["emergencia"], grandeza: "e", min: 0.16, max: 0.18, un: "m", norma: "npt011", item: "5.7.3.1", texto: "altura do degrau de 0,16 m a 0,18 m (tolerância de 0,5 cm)", sev: "nc" },
{ id: "npt011-blondel", tipos: ["escada"], perfis: ["emergencia"], grandeza: "blondel", min: 0.63, max: 0.64, un: "m", norma: "npt011", item: "5.7.3.1 (Blondel)", texto: "0,63 m ≤ 2h + b ≤ 0,64 m", sev: "nc" },
{ id: "npt011-largura", tipos: ["escada"], perfis: ["emergencia"], grandeza: "largura", min: 1.20, un: "m", norma: "npt011", item: "5.4.2.1 (largura mínima 1,20 m; N = P/C, unidade de passagem 0,55 m — 5.4.1.2)", texto: "largura mínima de 1,20 m nas ocupações em geral (1,65 m em H-2 e H-3); a largura pela população é N = P/C × 0,55 m (informe a população)", sev: "nc", minFn: function (Aa) { return Math.max(1.20, i(Aa.larguraPopulacao, 0)); } },
{ id: "npt011-patamar", tipos: ["escada"], perfis: ["emergencia"], grandeza: "desnivelEntrePatamares", max: 3.70, un: "m", norma: "npt011", item: "5.7.3.2", texto: "lance com no máximo 3,70 m de altura entre patamares (e no mínimo 3 degraus)", sev: "nc" },
{ id: "npt011-guarda", tipos: ["escada"], perfis: ["emergencia"], grandeza: "guardaAltura", min: 1.05, un: "m", norma: "npt011", item: "5.8.1.2 e 5.8.1.3", texto: "guarda-corpo com no mínimo 1,05 m (1,30 m em escada aberta externa a mais de 12 m do solo)", sev: "nc", minFn: function (Aa) { return Aa.externaAlta ? 1.30 : 1.05; } },
{ id: "npt011-esfera", tipos: ["escada"], perfis: ["emergencia"], grandeza: "vaoLuz", max: 0.15, un: "m", norma: "npt011", item: "5.8.1.4 a)", texto: "guarda-corpo vazado: uma esfera de 0,15 m não passa por nenhuma abertura", sev: "nc" },
{ id: "npt011-corrimao", tipos: ["escada"], perfis: ["emergencia"], grandeza: "corrimaoLados", min: 2, un: "lado(s)", norma: "npt011", item: "5.8.2.1", texto: "corrimão dos dois lados, a 0,80 m – 0,92 m do piso", sev: "nc" },
{ id: "npt011-diam", tipos: ["escada", "corrimao"], perfis: ["emergencia"], grandeza: "corrimaoDiam", min: 0.038, max: 0.065, un: "m", norma: "npt011", item: "5.8.2.3", texto: "corrimão circular de 38 mm a 65 mm de diâmetro", sev: "nc" }
];
function v(Aa, Ba) {
return u.filter(function (Ca) { return Ca.tipos.indexOf(Aa) >= 0 && (!Ba || Ca.perfis.indexOf(Ba) >= 0); });
}
function w(Aa, Ba) {
var Ca = Aa.guarda || {}, Da = Aa.corrimao || {}, Ea = Aa.marinheiro || {};
switch (Ba) {
case "angulo": if (j(Aa.angulo)) return Aa.angulo; if (Aa.e > 0 && Aa.p > 0) return Math.atan(Aa.e / Aa.p) / q; if (j(Aa.inclinacaoPct)) return Math.atan(Aa.inclinacaoPct / 100) / q; return null;
case "blondel": return Aa.e > 0 && Aa.p > 0 ? p(Aa.p + 2 * Aa.e) : null;
case "guardaAltura": return j(Ca.altura) ? Ca.altura : null;
case "guardaLadosLivres": return j(Ca.ladosLivres) ? Math.max(0, Ca.ladosLivres - i(Ca.ladosProtegidos, 0)) : null;
case "superiorPlano": return Ca.superiorPlano == null ? null : (Ca.superiorPlano ? 1 : 0);
case "rodape": return Ca.rodape == null ? null : i(Ca.rodape, 0);
case "intermediaria": if (!Ca.alturas) return null; var Fa = k(Ca.alturas).filter(function (Ma) { return Ma < i(Ca.altura, 1.1) - 0.05; }); if (!Fa.length) return 0; return Fa.reduce(function (Ma, Na) { return Math.abs(Na - 0.70) < Math.abs(Ma - 0.70) ? Na : Ma; });
case "espacMontantes": return j(Ca.espacMontantes) ? Ca.espacMontantes : null;
case "vaoLuz": if (j(Ca.vaoLuz)) return p(Math.max(Ca.vaoLuz, i(Ca.vaoInferior, 0))); return w(Aa, "vaoTravessas");
case "vaoTravessas": if (!Ca.alturas) return null; var Ga = [i(Ca.rodape, 0)].concat(k(Ca.alturas)).concat([i(Ca.altura, 1.1)]).sort(function (Ma, Na) { return Ma - Na; }), Ha = 0; for (var Ia = 1; Ia < Ga.length; Ia++) Ha = Math.max(Ha, Ga[Ia] - Ga[Ia - 1]); return p(Ha);
case "corrimaoDuplo": if (!Da.alturas) return 1; var Ja = function (Ma) { return k(Da.alturas).some(function (Na) { return Math.abs(Na - Ma) <= 0.011; }); }; return Ja(0.92) && Ja(0.70) && i(Da.lados, 0) >= 2 ? 0 : 1;
case "corrimaoLados": return j(Da.lados) ? Da.lados : null;
case "prolongamento": return j(Da.prolongamento) ? Da.prolongamento : 0;
case "corrimaoDiam": return j(Da.diametro) ? Da.diametro : null;
case "rampaTravessas": var Ka = (Aa.rampa || {}).travessas; return Ka && j(Ka.esp) ? Ka.esp : null;
case "inclinacaoPct": return j(Aa.inclinacaoPct) ? Aa.inclinacaoPct : (Aa.rampa && j(Aa.rampa.inclinacaoPct) ? Aa.rampa.inclinacaoPct : null);
case "desnivelSegmento": return j(Aa.desnivelEntrePatamares) ? Aa.desnivelEntrePatamares : Aa.desnivel;
case "patamarComprimento": return Aa.patamar && j(Aa.patamar.comprimento) ? Aa.patamar.comprimento : null;
case "patamarLargura": return Aa.patamar && j(Aa.patamar.largura) ? Aa.patamar.largura : null;
case "gaiolaFalta": return Aa.desnivel > 3.5 && !Ea.gaiola ? 1 : 0;
case "gaiolaInicio": return j(Ea.gaiolaInicio) ? Ea.gaiolaInicio : null;
case "gaiolaUltrapassa": return j(Ea.gaiolaUltrapassa) ? Ea.gaiolaUltrapassa : null;
case "montantesUltrapassa": return j(Ea.montantesUltrapassa) ? Ea.montantesUltrapassa : null;
case "lanceUnico": return Aa.desnivel;
case "deslocLances": return j(Ea.deslocLances) ? Ea.deslocLances : null;
case "espacDegraus": return j(Ea.espacDegraus) ? Ea.espacDegraus : null;
case "primeiroDegrau": return j(Ea.primeiroDegrau) ? Ea.primeiroDegrau : null;
case "afastamento": return j(Ea.afastamento) ? Ea.afastamento : null;
case "diamDegrau": return j(Ea.diamDegrau) ? Ea.diamDegrau : null;
case "degrauLiso": return Ea.antiderrapante ? 0 : 1;
case "gaiolaDiametro": return j(Ea.gaiolaDiametro) ? Ea.gaiolaDiametro : null;
case "gaiolaEspacVert": return j(Ea.gaiolaEspacVert) ? Ea.gaiolaEspacVert : null;
case "gaiolaEspacArcos": return j(Ea.gaiolaEspacArcos) ? Ea.gaiolaEspacArcos : null;
case "semCancela": return Ea.cancela ? 0 : 1;
case "justificativa": return Ea.justificado == null ? null : (Ea.justificado ? 0 : 1);
case "corrimaoIntermFalta": return i(Aa.largura, 0) > 2.40 + 1e-9 && !Da.intermediario ? 1 : 0;
case "corrimaoAlturas": if (!Da.alturas) return null; var La = function (Ma) { return k(Da.alturas).some(function (Na) { return Math.abs(Na - Ma) <= 0.011; }); }; return La(0.92) && La(0.70) ? 0 : 1;
case "folgaParede": return j(Da.folga) ? Da.folga : null;
case "corrimaoAltMax": return Da.alturas && Da.alturas.length ? Math.max.apply(null, Da.alturas) : null;
case "spq": return Ea.spq == null ? null : (Ea.spq ? 0 : 1);
case "projetoHabilitado": return Ea.projeto == null ? null : (Ea.projeto ? 0 : 1);
case "descansoNaoLateral": return Ea.descansoLateral == null ? null : (Ea.descansoLateral ? 0 : 1);
case "aberturaSemCancela": return Aa.aberturaSemCancela == null ? 0 : (Aa.aberturaSemCancela ? 1 : 0);
case "pInterno": return j(Aa.pInterno) ? Aa.pInterno : null;
case "gaiolaFalta3": return Aa.desnivel > 3.0 && !Ea.gaiola ? 1 : 0;
case "degrauRedondo": return Ea.secaoDegrau === "quadrada" ? 0 : 1;
default: return j(Aa[Ba]) ? Aa[Ba] : null;
}
}
function x(Aa, Ba) {
if (Aa == null) return "—";
if (Ba === "m") return Aa < 0.1 ? m(Aa * 1000, 0) + " mm" : m(Aa, 2) + " m";
if (Ba === "°") return m(Aa, 1) + "°";
if (Ba === "%") return m(Aa, 2) + " %";
return m(Aa, Aa % 1 ? 2 : 0) + (Ba ? " " + Ba : "");
}
function y(Aa, Ba, Ca, Da, Ea) {
var Fa = Aa.grandeza;
if (Fa === "angulo") { if (Ba.tipo === "escada" && Ca > Ea) return "Escada mais deitada (aumente o piso ou diminua o espelho) — ou use a escada de degraus de 45° a 75° (NR-12 item 11) se não houver espaço."; if (Ca < Da) return "Inclinação baixa para este tipo: troque pelo meio de acesso da faixa (Figura 1 da NR-12)."; return "Troque o meio de acesso pela faixa de ângulo: rampa até 20°, escada 20°–45°, escada de degraus 45°–75°, marinheiro 75°–90°."; }
if (Fa === "e" || Fa === "p" || Fa === "blondel") return "Refaça o degrau pela regra do perfil (AcoAcessos.degraus): espelho " + (Aa.min ? x(Aa.min, "m") : "") + (Aa.max ? " a " + x(Aa.max, "m") : "") + ".";
if (Fa === "desnivelEntrePatamares") return "Divida em lances com patamar a cada " + x(Ea, "m") + " de altura (forma \"com patamares\", em L ou em U).";
if (Fa === "largura") return Ca < Da ? "Aumente a largura para " + x(Da, "m") + "." : "Reduza a largura para " + x(Ea, "m") + ".";
if (Fa === "guardaAltura") return "Guarda-corpo com o travessão superior a " + x(Da, "m") + (Ea ? "–" + x(Ea, "m") : "") + " do piso.";
if (Fa === "guardaLadosLivres") return "Guarda-corpo nos dois lados (ou declare o lado encostado em parede).";
if (Fa === "rodape") return "Rodapé de chapa com " + x(Math.max(Da, 0.2), "m") + " de altura em todo o perímetro livre.";
if (Fa === "intermediaria") return "Travessão intermediário a 0,70 m do piso.";
if (Fa === "superiorPlano") return "Travessão superior em tubo redondo (sem superfície plana).";
if (Fa === "espacMontantes") return "Montantes a no máximo " + x(Ea, "m") + ".";
if (Fa === "vaoLuz") return "Feche o vão em no máximo " + x(Ea, "m") + ": barras verticais com o vão livre menor, tela, chapa perfurada ou vidro — o vão do piso à 1ª peça também conta.";
if (Fa === "vaoTravessas") return "Mais travessas (ou tela/chapa) para o vão livre ficar em no máximo " + x(Ea, "m") + ".";
if (Fa === "gaiolaFalta") return "Gaiola de proteção a partir de 2,00 m do piso, ultrapassando o piso superior em 1,10 m a 1,20 m.";
if (Fa === "lanceUnico" || (Fa === "desnivelEntrePatamares" && Ba.tipo === "marinheiro")) return "Lances de no máximo 6,00 m com plataforma de descanso, eixos deslocados de 0,70 m.";
if (Fa === "corrimaoIntermFalta") return "Corrimão intermediário no meio da largura (o gerador põe com a norma NBR 9050).";
if (Fa === "corrimaoDuplo") return "Corrimão dos dois lados nas alturas 0,92 m e 0,70 m.";
if (Fa === "prolongamento") return "Prolongue o corrimão 0,30 m antes do 1º e depois do último degrau.";
if (Fa === "degrauLiso") return "Especifique degrau serrilhado, recartilhado ou com ranhura.";
if (Fa === "justificativa") return "Registre no projeto por que rampa, escada e escada de degraus são tecnicamente inviáveis e marque a declaração no diálogo (NR-12 1.3; NR-35 Anexo III 4.1.2.1).";
if (Fa === "spq") return "Defina o SPQ pelo item 35.6 com a análise de risco específica (NR-35 Anexo III 5.2.1.1.1) e marque no diálogo.";
if (Fa === "projetoHabilitado") return "Projeto por profissional legalmente habilitado (com ART) — marque no diálogo.";
if (Fa === "aberturaSemCancela") return "Cancela de autofechamento na abertura (ou a escada chegando com o guarda-corpo dela).";
if (Fa === "pInterno") return "Escada mais larga do lado de dentro (raio maior) ou piso maior: o degrau junto da borda de dentro fica abaixo de 0,20 m.";
if (Fa === "degrauRedondo") return "Use degrau de barra quadrada (ou perfil com face plana serrilhada).";
if (Fa === "gaiolaFalta3") return "Gaiola ou trava-quedas guiado a partir de 3,00 m de altura de queda.";
if (Fa === "semCancela") return "Cancela de autofechamento na saída do topo.";
if (Fa === "rampaTravessas") return "Peças transversais de 1 a 2 cm a cada 0,40–0,50 m.";
return "Ajuste para " + (Da != null ? "≥ " + x(Da, Aa.un) : "") + (Da != null && Ea != null ? " e " : "") + (Ea != null ? "≤ " + x(Ea, Aa.un) : "") + ".";
}
function z(Aa) {
Aa = Aa || {};
if (!Aa.tipo) return { ok: false, motivo: "Geometria sem tipo de acesso." };
var Ba = Aa.perfil || "nr12", Ca = [];
if (Aa.lances == null) Aa.lances = 1;
if (Aa.desnivelEntrePatamares == null && j(Aa.desnivel)) Aa.desnivelEntrePatamares = Aa.desnivel / Math.max(1, Aa.lances);
v(Aa.tipo, Ba).forEach(function (Ka) {
if (Ka.quando && !Ka.quando(Aa)) return;
var La = w(Aa, Ka.grandeza), Ma = Ka.minFn ? Ka.minFn(Aa) : Ka.min, Na = Ka.maxFn ? Ka.maxFn(Aa) : Ka.max;
var Oa = { id: Ka.id, norma: s(Ka.norma, Ka.item), normaId: Ka.norma, item: Ka.item, requisito: Ka.texto, grandeza: Ka.grandeza, valor: La, valorTexto: x(La, Ka.un), min: Ma, max: Na,
limite: (Ma != null && Na != null ? x(Ma, Ka.un) + " a " + x(Na, Ka.un) : (Ma != null ? "≥ " + x(Ma, Ka.un) : (Na != null ? "≤ " + x(Na, Ka.un) : ""))), sev: Ka.sev, conferir: !!Ka.conferir, nota: Ka.nota || null };
if (["superiorPlano", "gaiolaFalta", "gaiolaFalta3", "degrauRedondo", "degrauLiso", "semCancela", "corrimaoDuplo", "guardaLadosLivres", "corrimaoIntermFalta", "corrimaoAlturas", "justificativa", "spq", "projetoHabilitado", "descansoNaoLateral", "aberturaSemCancela"].indexOf(Ka.grandeza) >= 0) Oa.limite = Ka.grandeza === "guardaLadosLivres" ? "nenhum lado livre sem proteção" : "exigido";
if (La == null) { Oa.ok = null; Oa.situacao = (Ka.sev === "nc" ? "INCOMPLETO — obrigatório sem dado" : "não verificado: falta o dado") + " (" + Ka.grandeza + ")"; if (Ka.sev === "nc") Oa.correcao = y(Ka, Aa, La, Ma, Na); }
else { Oa.ok = !((Ma != null && La < Ma - 1e-9) || (Na != null && La > Na + 1e-9)); Oa.situacao = Oa.ok ? "atende" : (Ka.sev === "nc" ? "NÃO ATENDE" : "fora do recomendado"); if (!Oa.ok) Oa.correcao = y(Ka, Aa, La, Ma, Na); }
if (["superiorPlano", "gaiolaFalta", "gaiolaFalta3", "degrauRedondo", "degrauLiso", "semCancela", "corrimaoDuplo", "corrimaoIntermFalta", "corrimaoAlturas", "justificativa", "spq", "projetoHabilitado", "descansoNaoLateral", "aberturaSemCancela"].indexOf(Ka.grandeza) >= 0 && La != null)
Oa.valorTexto = ({ superiorPlano: La ? "com superfície plana" : "tubo (sem superfície plana)", degrauRedondo: La ? "barra redonda" : "barra quadrada", degrauLiso: La ? "liso" : "antiderrapante", corrimaoIntermFalta: La ? "sem corrimão intermediário" : "atende", justificativa: La ? "não declarada" : "declarada", spq: La ? "não definido" : "definido", projetoHabilitado: La ? "não declarado" : "declarado", descansoNaoLateral: La ? "não lateral" : "lateral (lances deslocados)", aberturaSemCancela: La ? "abertura sem cancela" : "protegida", corrimaoAlturas: La ? "uma altura só" : "0,92 e 0,70 m", semCancela: La ? "sem cancela" : "com cancela", corrimaoDuplo: La ? "incompleto" : "duplo, dos dois lados" })[Ka.grandeza] || (La ? "sem gaiola" : "com gaiola");
Ca.push(Oa);
});
var Da = Ca.filter(function (Ka) { return Ka.ok === false && Ka.sev === "nc"; }), Ea = Ca.filter(function (Ka) { return Ka.ok === false && Ka.sev !== "nc"; }), Fa = Ca.filter(function (Ka) { return Ka.ok == null; });
var Ga = Fa.filter(function (Ka) { return Ka.sev === "nc"; }), Ha = Da.length ? "nao-conforme" : (Ga.length ? "incompleto" : (Ca.length ? "conforme" : "sem-requisitos"));
var Ia = Ca.filter(function (Ka) { return Ka.conferir; });
var Ja = [];
if (/^nr12/.test(Ba)) Ja.push("NR-12, Anexo III, 1.6: a máquina que atende norma técnica oficial ou internacional vigente em 30/07/2019 (ex.: ISO 14122) fica dispensada do Anexo III — este verificador aplica o Anexo III e a ISO 14122 como complemento.");
if (/^nr12/.test(Ba)) Ja.push("NR-12, Anexo III, 1.2: o Anexo III vale para os meios de acesso a MÁQUINAS e equipamentos; nos acessos do prédio e das estruturas industriais fixas ele não se aplica, exceto quando a função principal for dar acesso à máquina — fora disso, use a NBR 9077/IT do Corpo de Bombeiros (rota de fuga) e a NBR 9050 (rota acessível) onde couberem.");
if (Ba === "emergencia") Ja.push("Escada de emergência: os números são da NPT 011/2024 do Paraná (que segue a IT-11/2019 de SP); vale a IT do Corpo de Bombeiros do ESTADO DA OBRA. A largura sai da população (N = P/C × 0,55 m) e o tipo de escada (enclausurada, à prova de fumaça…) da ocupação — informe a população.");
if (Ba === "nbr9050") Ja.push("Rota acessível: a escada sozinha NÃO é rota acessível — a NBR 9050 pede rampa ou equipamento eletromecânico junto.");
return { ok: true, perfil: Ba, tipo: Aa.tipo, aprovado: Ha === "conforme", status: Ha, incompletos: Ga, itens: Ca, naoConformes: Da, recomendacoes: Ea, naoVerificados: Fa, conferir: Ia, avisos: Ja,
resumo: (Da.length ? Da.length + " não conformidade(s)" + (Ga.length ? " e " + Ga.length + " obrigatório(s) sem dado" : "") : (Ga.length ? "INCOMPLETO — " + Ga.length + " requisito(s) obrigatório(s) sem dado" : (Ca.length ? "conforme" : "sem requisito aplicável — não avaliado"))) + " — " + Ca.filter(function (Ka) { return Ka.ok; }).length + " de " + Ca.length + " requisitos atendidos" + (Ea.length ? "; " + Ea.length + " fora do recomendado" : "") + (Fa.length ? "; " + Fa.length + " sem dado" : "") };
}
var A = {
"nr12": { eMin: 0.20, eMax: 0.25, pMin: 0.20, pMax: 0.40, fMin: 0.60, fMax: 0.66, alvo: 0.63, angMax: 45, blondelObrig: false, ePref: 0.22, ref: s("nr12", "Anexo III, 12 b) e d) e Figura 1 C (até 45°)") + "; 600 ≤ g + 2h ≤ 660 como preferência (" + s("iso14122", "parte 3") + ")", conferir: false },
"nr12-ingreme": { eMin: 0.15, eMax: 0.25, pMin: 0.15, pMax: 0.25, fMin: 0.60, fMax: 0.66, alvo: 0.63, blondelObrig: true, ref: s("nr12", "Anexo III, 11 b), d) e g)"), conferir: false, anguloMin: 45 },
"nbr9050": { eMin: 0.16, eMax: 0.18, pMin: 0.28, pMax: 0.32, fMin: 0.63, fMax: 0.65, alvo: 0.64, blondelObrig: true, ref: s("nbr9050", "6.8.2"), conferir: true },
"emergencia": { eMin: 0.16, eMax: 0.18, pMin: 0.27, pMax: 0.32, fMin: 0.63, fMax: 0.64, alvo: 0.635, blondelObrig: true, ref: "NPT 011:2024 (CBPMPR), 5.7.3.1", conferir: false }
};
function B(Aa, Ba, Ca) {
Ca = Ca || {};
var Da = A[Ba] || A.nr12;
Aa = i(Aa, 0); if (!(Aa > 0.1)) return { ok: false, motivo: "Desnível inválido." };
var Ea = Math.max(2, Math.ceil(Aa / Da.eMax - 1e-9)), Fa = Math.max(Ea, Math.floor(Aa / Da.eMin + 1e-9)), Ga = null;
var Ha = i(Ca.n, 0) > 0 ? Math.round(i(Ca.n, 0)) : 0, Ia = i(Ca.p, 0) > 0 ? i(Ca.p, 0) : 0;
if (Ha && (Ha < Ea || Ha > Fa)) Ha = 0;
for (var Ja = Ha || Ea; Ja <= (Ha || Fa); Ja++) {
var Ka = Aa / Ja; if (Ka > Da.eMax + 1e-9 || Ka < Da.eMin - 1e-9) continue;
var La = Da.pMin, Ma = Da.pMax;
if (Da.angMax) La = Math.max(La, Ka / Math.tan(Da.angMax * q));
if (Da.anguloMin || Ca.anguloMin) Ma = Math.min(Ma, Ka / Math.tan(Math.max(i(Da.anguloMin, 0), i(Ca.anguloMin, 0)) * q));
if (Da.blondelObrig) { La = Math.max(La, Da.fMin - 2 * Ka); Ma = Math.min(Ma, Da.fMax - 2 * Ka); }
La = Math.ceil(La * 200 - 1e-6) / 200; Ma = Math.floor(Ma * 200 + 1e-6) / 200;
if (La > Ma + 1e-9) continue;
var Na = Math.min(Ma, Math.max(La, Math.round((Da.alvo - 2 * Ka) * 200) / 200));
if (Ia && Ia >= La - 1e-9 && Ia <= Ma + 1e-9) Na = Ia;
var Oa = Na + 2 * Ka, Pa = Oa >= Da.fMin - 1e-9 && Oa <= Da.fMax + 1e-9;
var Qa = { n: Ja, e: Ka, p: Na, f: Oa, blOk: Pa, pena: (Pa ? 0 : 10) + (Da.ePref && Ka > Da.ePref + 1e-9 ? 5 : 0) + Math.abs(Oa - Da.alvo) + Ja * 1e-4 };
if (Ca.preferir === "menosDegraus") { if (!Ga) Ga = Qa; }
else if (!Ga || Qa.pena < Ga.pena - 1e-9) Ga = Qa;
}
if (!Ga && Ha) return B(Aa, Ba, {});
if (!Ga) return { ok: false, motivo: "Não há degrau igual que atenda " + Da.ref + " para " + m(Aa, 2) + " m — ajuste o desnível (o espelho fica entre " + n(Da.eMin) + " e " + n(Da.eMax) + ")." };
var Ra = Math.atan(Ga.e / Ga.p) / q;
return { ok: true, n: Ga.n, e: Ga.e, p: Ga.p, blondel: p(Ga.f), blondelOk: Ga.blOk, angulo: Ra, perfil: Ba, regra: Da, ref: Da.ref, conferir: Da.conferir,
passos: [
{ rotulo: "Número de espelhos", formula: "n = H / e, com " + n(Da.eMin) + " ≤ e ≤ " + n(Da.eMax), valor: "n = " + Ga.n + "; e = " + m(Aa, 3) + " / " + Ga.n + " = " + n(Ga.e) },
{ rotulo: "Piso do degrau (múltiplo de 5 mm)", formula: m(Da.fMin, 2) + " ≤ p + 2e ≤ " + m(Da.fMax, 2) + " m" + (Da.blondelObrig ? "" : " (preferência)") + "; " + n(Da.pMin) + " ≤ p" + (Da.pMax < 0.4 ? " ≤ " + n(Da.pMax) : "") + (Da.angMax ? "; p ≥ e (α ≤ " + Da.angMax + "°)" : "") + (Da.anguloMin ? "; p ≤ e (α ≥ " + Da.anguloMin + "°)" : ""), valor: "p = " + n(Ga.p) + "; p + 2e = " + n(Ga.f) },
{ rotulo: "Ângulo de lance", formula: "α = atan(e/p)", valor: m(Ra, 1) + "°" }
] };
}
function C(Aa) {
Aa = Aa || {};
var Ba = i(Aa.desnivel, 0), Ca = i(Aa.espacoPlanta, 0), Da = Aa.frequencia || "habitual", Ea = [], Fa = [];
if (!(Ba > 0)) return { ok: false, motivo: "Informe o desnível (m)." };
function Ga(Ra) { return Ba / Math.tan(Ra * q); }
if (Aa.rotaAcessivel) {
var Ha = Math.ceil(Ba / 0.80 - 1e-9), Ia = Ba / 0.0833 + Math.max(0, Ha - 1) * 1.20;
Fa.push({ tipo: "rampa", perfil: "nbr9050", projecao: Ia, cabe: !Ca || Ia <= Ca, motivo: "rampa NBR 9050 a 8,33 % com patamar de 1,20 m a cada 0,80 m de desnível (" + Ha + " segmento(s))", ref: s("nbr9050", "6.6") });
var Ja = B(Ba, "nbr9050");
Fa.push({ tipo: "escada", perfil: "nbr9050", projecao: Ja.ok ? (Ja.n - 1) * Ja.p + Math.max(0, Math.ceil(Ba / 3.2 - 1e-9) - 1) * 1.2 : null, cabe: Ja.ok && (!Ca || (Ja.n - 1) * Ja.p <= Ca), motivo: "escada NBR 9050 + plataforma elevatória ou elevador (a escada sozinha não é rota acessível)", ref: s("nbr9050", "6.8") });
var Ka = Fa.filter(function (Ra) { return Ra.cabe; })[0] || Fa[0];
return { ok: true, tipo: Ka.tipo, perfil: Ka.perfil, angulo: Ka.tipo === "rampa" ? Math.atan(0.0833) / q : (Ja.ok ? Ja.angulo : null), motivo: Ka.motivo, ranking: Fa, avisos: Ca && !Fa[0].cabe ? ["A rampa não cabe em " + o(Ca) + " (precisa de " + o(Ia) + "): escada NBR 9050 + equipamento eletromecânico."] : [] };
}
if (Da === "emergencia") {
var La = B(Ba, "emergencia");
return { ok: La.ok, tipo: "escada", perfil: "emergencia", angulo: La.ok ? La.angulo : null, motivo: "escada de emergência (NBR 9077/IT do Corpo de Bombeiros): degrau " + (La.ok ? n(La.e) + " × " + n(La.p) : "—") + "; a largura vem da população", ranking: [], avisos: ["Informe a população e a IT do estado: a largura e o tipo de escada (enclausurada, à prova de fumaça…) saem dela."] };
}
var Ma = Ca > 0 ? Math.atan(Ba / Ca) / q : 0;
var Na = [
{ tipo: "rampa", perfil: "nr12", aMin: 0, aMax: 20, alvo: 10, motivo: "rampa (até 20°; acima de 10°, peças transversais) — a melhor para carregar material", ref: s("nr12", "Anexo III, 2 e 6") },
{ tipo: "escada", perfil: "nr12", aMin: 20, aMax: 45, alvo: 34, motivo: "escada de 20° a 45° (faixa preferida 30°–38°) — o acesso habitual a plataformas", ref: s("nr12", "Anexo III, 2 e 12") },
{ tipo: "escada-ingreme", perfil: "nr12-ingreme", aMin: 45, aMax: 75, alvo: 60, motivo: "escada de degraus íngreme (45° a 75°) — pouco espaço em planta", ref: s("nr12", "Anexo III, 2 e 11") },
{ tipo: "marinheiro", perfil: "nr12", aMin: 75, aMax: 90, alvo: 90, motivo: "escada tipo marinheiro (75° a 90°) — só na impossibilidade técnica dos outros", ref: s("nr12", "Anexo III, 1.3 e 13") }
];
var Oa = Math.max(1, Math.ceil(Ba / 3.0 - 1e-9));
function Pa(Ra) {
if (Ra.tipo === "escada") { var Sa = B(Ba, "nr12"); return Sa.ok ? { ang: Sa.angulo, pr: (Sa.n - Oa) * Sa.p + (Oa - 1) * 0.8 } : null; }
if (Ra.tipo === "escada-ingreme") { var Ta = Math.max(2, Math.ceil(Ba / 0.25 - 1e-9)), Ua = Ba / Ta, Va = Math.ceil(Math.max(0.15, 0.60 - 2 * Ua) * 200 - 1e-6) / 200; if (Va > Ua + 1e-9 || Va + 2 * Ua > 0.66 + 1e-9) return null; return { ang: Math.atan(Ua / Va) / q, pr: (Ta - Oa) * Va + (Oa - 1) * 0.8 }; }
if (Ra.tipo === "marinheiro") return { ang: 90, pr: 0.35 };
var Wa = Math.max(Ra.aMin + 1, Math.min(Ra.aMax, Math.max(Ma, Ra.alvo))); return { ang: Wa, pr: Ga(Wa) };
}
Na.forEach(function (Ra) {
var Sa = Pa(Ra), Ta = Sa ? Sa.ang : Ra.alvo, Ua = !Sa && (Ra.tipo === "escada" || Ra.tipo === "escada-ingreme");
var Va = Sa ? Sa.pr : Infinity;
var Wa = !!Sa && (!(Ca > 0) || Va <= Ca + 1e-6);
var Xa = (Wa ? 100 : 0) - Math.abs(Ta - Ra.alvo) * 0.5;
if (Ra.tipo === "rampa") Xa += (Aa.material ? 30 : -5) + (Ba <= 1.0 ? 15 : -Math.min(30, Ba * 6));
if (Ra.tipo === "escada") Xa += Da === "habitual" ? 30 : 20;
if (Ra.tipo === "escada-ingreme") Xa += Da === "eventual" ? 10 : -5;
if (Ra.tipo === "marinheiro") Xa -= Da === "habitual" ? 60 : 25;
Fa.push({ tipo: Ra.tipo, perfil: Ra.perfil, angulo: Ua ? null : p(Ta), projecao: isFinite(Va) ? p(Va) : null, cabe: Wa, semDegrau: Ua, pontos: Xa,
motivo: Ua ? "não há degrau uniforme pela NR-12 para esse desnível (" + (Ra.tipo === "escada" ? "item 12: espelho de 0,20 a 0,25 m" : "item 11: espelho até 0,25 m com 600 ≤ g + 2h ≤ 660") + ") — ajuste o desnível ou use outro meio" : Ra.motivo, ref: Ra.ref });
});
Fa.sort(function (Ra, Sa) { return Sa.pontos - Ra.pontos; });
var Qa = Fa[0];
if (Qa.tipo === "marinheiro") Ea.push("Marinheiro só na impossibilidade técnica de rampa, escada ou escada de degraus (NR-12, Anexo III, 1.3): registre por que os outros não cabem.");
if (Qa.tipo === "marinheiro" && Ba > 3.5) Ea.push("Acima de 3,50 m: gaiola obrigatória (13 c)" + (Ba > 10 ? "; acima de 10 m, lances de no máximo 6 m com plataforma de descanso (13 f e g)." : "."));
if ((Qa.tipo === "escada" || Qa.tipo === "escada-ingreme") && Ba > 3) Ea.push("Desnível acima de 3,00 m: plataforma de descanso a cada 3,00 m no máximo (NR-12, Anexo III, 11 e / 12 e).");
if (!Qa.cabe) Ea.push("Nenhum meio de acesso cabe em " + o(Ca) + " de projeção para " + o(Ba) + " de desnível.");
return { ok: true, tipo: Qa.tipo, perfil: Qa.perfil, angulo: Qa.angulo, projecao: Qa.projecao, motivo: Qa.motivo, ranking: Fa, angMin: p(Ma), avisos: Ea };
}
var D = [
{ id: "manutencao", rotulo: "Passarelas acessíveis apenas para inspeção e manutenção", f: 0.4 },
{ id: "sem-publico", rotulo: "Coberturas, terraços, passarelas etc. sem acesso público; escadas privativas ou sem acesso público, escadas de emergência", f: 1.0 },
{ id: "publico", rotulo: "Áreas com acesso público", f: 1.0 },
{ id: "fluxo-paralelo", rotulo: "Zonas de fluxo de pessoas em áreas de acesso público — barreira paralela ao fluxo", f: 2.0 },
{ id: "fluxo-perpendicular", rotulo: "Zonas de fluxo de pessoas em áreas de acesso público — barreira perpendicular ao fluxo", f: 3.0 },
{ id: "industrial", rotulo: "Áreas de estoque e atividades industriais", f: 2.0 },
{ id: "emergencia", rotulo: "Escadas de emergência em edifícios (NBR 6120:2019, Tabela 12 — a NPT 011, 5.8.3.1, pede 730 N/m a 1,05 m, menos: a NBR governa)", f: 1.0, altura: 1.1 }
];
function E(Aa) {
var Ba = D.filter(function (Da) { return Da.id === Aa; })[0] || D.filter(function (Da) { return Da.id === "industrial"; })[0];
var Ca = Ba.altura || 1.1;
return { f: Ba.f, uso: Ba.id, rotulo: Ba.rotulo, altura: Ca, ref: Ba.ref || s("nbr6120", "6.3 e Tabela 12"), texto: m(Ba.f, 2) + " kN/m horizontal a " + m(Ca, 2) + " m do piso acabado (" + Ba.rotulo + ")" };
}
var F = [
{ id: "escada-sem-publico", rotulo: "Escadas e passarelas sem acesso público", q: 2.5 },
{ id: "escada-publico", rotulo: "Escadas e passarelas com acesso público", q: 3.0 },
{ id: "area-tecnica", rotulo: "Áreas técnicas em geral (fora da projeção dos equipamentos)", q: 3.0 },
{ id: "informado", rotulo: "Valor do projeto (processo/equipamento)", q: null }
];
var G = { plataforma: { q: 3.0, rotulo: "áreas técnicas em geral" }, anelar: { q: 3.0, rotulo: "áreas técnicas em geral" } };
function H(Aa, Ba, Ca) {
var Da = F.filter(function (Ia) { return Ia.id === Aa; })[0] || F[0], Ea = G[Ca] || { q: 2.5, rotulo: "escadas e passarelas sem acesso público" };
var Fa = i(Ba, null), Ga = Da.q == null ? (Fa != null && Fa > 0 ? Fa : null) : Math.max(Da.q, i(Ba, 0)), Ha = [];
if (Ga != null && Ga < Ea.q - 1e-9) { Ha.push("Sobrecarga de " + m(Ga, 2) + " kN/m² abaixo do mínimo da NBR 6120:2019, Tabela 10 (" + Ea.rotulo + ": " + m(Ea.q, 1) + " kN/m²) para este tipo de acesso: usado " + m(Ea.q, 1) + " kN/m²"); Ga = Ea.q; }
return { q: Ga, P: 2.5, avisos: Ha, uso: Da.id, rotulo: Da.rotulo, ref: s("nbr6120", "Tabela 10" + (/escada/.test(Da.id) ? " e nota t" : "")), texto: (Ga == null ? "informe a carga" : m(Ga, 1) + " kN/m²") + " (" + Da.rotulo + "); degrau isolado: 2,5 kN concentrada na posição mais desfavorável, sem a distribuída (nota t)" };
}
var I = { g: 1.25, q: 1.50, ref: c() + ", Tabela 1 — expressão da 2008, sem mudança confirmada (γg = 1,25 peso próprio de estrutura metálica; γq = 1,50 ação variável de uso)" };
var J = { piso: 350, ref: c() + ", Anexo C — limite da 2008 (vigas de piso: L/350), sem mudança confirmada" };
var K = 7850;
function L(Aa) {
var Ba = h(); if (!Ba || !Ba.tiposGrade) return null;
var Ca = i(Aa.gradeH, 0.025) * 1000, Da = i(Aa.gradeT, 0.003) * 1000, Ea = i(Aa.gradeA, 0.030) * 1000, Fa = i(Aa.gradeB, 0.100) * 1000, Ga = {};
try { if (Ba.tiposComTabela) Ba.tiposComTabela().forEach(function (Ia) { Ga[Ia.id] = 1; }); } catch (Ia) {}
var Ha = [];
try { Ha = Ba.tiposGrade().filter(function (Ia) { return Math.abs(i(Ia.alturaBarra_mm, -9) - Ca) < 0.6 && Math.abs(i(Ia.espessuraBarra_mm, -9) - Da) < 0.35 && Math.abs(i(Ia.passoPortante_mm, -9) - Ea) < 1.5 && Math.abs(i(Ia.passoTransversal_mm, -9) - Fa) < 1.5; }); } catch (Ia) { return null; }
Ha.sort(function (Ia, Ja) { return (Ga[Ja.id] ? 1 : 0) - (Ga[Ia.id] ? 1 : 0); });
return Ha[0] ? { tipo: Ha[0], temTabela: !!Ga[Ha[0].id] } : null;
}
function M(Aa) { return Aa && Aa.fabricante ? (typeof Aa.fabricante === "object" ? Aa.fabricante.nome : Aa.fabricante) : ""; }
function N(Aa, Ba) {
Ba = Ba || {};
if (Aa === "grade") { var Ca = L(Ba); if (Ca && j(i(Ca.tipo.kgm2, NaN))) return { kgm2: i(Ca.tipo.kgm2, 0), fonte: M(Ca.tipo) + " " + (Ca.tipo.codigoFabricante || Ca.tipo.id) + " (catálogo industrial" + (Ca.tipo.pagina ? ", " + Ca.tipo.pagina : "") + ")", conferir: !!Ca.tipo.conferir, catalogo: Ca.tipo.id }; }
if (Aa === "grade") { var Da = i(Ba.gradeH, 0.025), Ea = i(Ba.gradeT, 0.003), Fa = i(Ba.gradeA, 0.030), Ga = i(Ba.gradeB, 0.100), Ha = i(Ba.gradeS, 0.005); return { kgm2: p(K * (Da * Ea / Fa + Ha * Ha / Ga)), fonte: "geometria da grade (barra portante " + m(Da * 1000, 0) + " × " + m(Ea * 1000, 0) + " mm a cada " + m(Fa * 1000, 0) + " mm; travessa " + m(Ha * 1000, 0) + " mm a cada " + m(Ga * 1000, 0) + " mm) — conferir com o fabricante", conferir: true }; }
if (Aa === "xadrez") { var Ia = i(Ba.t, 0.00635); return { kgm2: p(K * Ia * 1.07), fonte: "chapa lisa de " + m(Ia * 1000, 2) + " mm × 7.850 kg/m³ + 7 % do relevo (valor de partida — conferir na tabela da usina)", conferir: true }; }
if (Aa === "expandida") { var Ja = i(Ba.t, 0.003), Ka = i(Ba.cordao, 0.004), La = i(Ba.losangoMenor, 0.025); return { kgm2: p(K * Ja * 2 * Ka / La), fonte: "geometria da malha (cordão " + m(Ka * 1000, 1) + " mm, espessura " + m(Ja * 1000, 1) + " mm, losango menor " + m(La * 1000, 0) + " mm) — conferir com o fabricante", conferir: true }; }
if (Aa === "perfurada") { var Ma = i(Ba.t, 0.003), Na = i(Ba.furoD, 0.010), Oa = i(Ba.furoPasso, 0.015), Pa = Math.PI * Na * Na / 4 / (Oa * Oa * Math.sqrt(3) / 2); return { kgm2: p(K * Ma * (1 - Math.min(0.8, Pa))), aberta: p(Pa), fonte: "chapa de " + m(Ma * 1000, 1) + " mm com furos Ø " + m(Na * 1000, 0) + " mm a 60° no passo " + m(Oa * 1000, 0) + " mm (área aberta " + m(Pa * 100, 0) + " %)", conferir: false }; }
var Qa = i(Ba.t, 0.00635); return { kgm2: p(K * Qa), fonte: "chapa lisa de " + m(Qa * 1000, 2) + " mm", conferir: false };
}
function O(Aa) {
var Ba = h();
if (Ba) {
try {
var Ca = { marinheiro: "escada de marinheiro", escada: "escada de degraus", plataforma: "guarda-corpo", passarela: "guarda-corpo", anelar: "guarda-corpo" }[Aa] || "guarda-corpo";
var Da = Ba.corAplicacao ? Ba.corAplicacao(Ca) : null, Ea = Ba.sistemaPintura ? Ba.sistemaPintura("C3", "H") : null;
if (Da && Da.cor) {
var Fa = Ea && Ea.fonte ? (typeof Ea.fonte === "object" ? (Ea.fonte.titulo || "") + (Ea.fonte.url ? " — " + Ea.fonte.url : "") : String(Ea.fonte)) : null;
return { cor: Da.cor, munsell: Da.munsell || null, ref: (Da.justificativa || "catálogo industrial").slice(0, 220), conferir: !!Da.conferir, sistema: Ea ? "sistema " + Ea.id + " (ambiente C3, durabilidade alta — ISO 12944; confirme o ambiente da obra)" + (Ea.epsSoma_um ? ", " + Ea.epsSoma_um + " µm" : "") : "conforme o ambiente (catálogo industrial › pintura)", sistemaRef: Fa || "catálogo industrial", origem: "catálogo industrial (js/acocatalogoind.js)" };
}
} catch (Ga) {}
}
return { cor: "amarela (guarda-corpo, corrimão, rodapé e bordas de degrau que apresentem risco)", munsell: "5Y 8/12", ref: s("nbr7195", "amarelo — advertência") + " (a NR-26 remete às normas técnicas oficiais)", conferir: true,
sistema: "galvanização a fogo (grade e peças pequenas) ou primer epóxi rico em zinco + intermediário epóxi + acabamento poliuretano alifático, especificado pela categoria de corrosividade do ambiente", sistemaRef: "ABNT NBR 6323 (galvanização a fogo) e ISO 12944-5 (sistemas de pintura) — conferir", origem: "padrão do motor de acessos (sem js/acocatalogoind.js)" };
}
function P(Aa) { var Ba = f(), Ca = Ba ? Ba.aco(Aa || "ASTM A36") : null; return Ca || { id: Aa || "ASTM A36", fy: 250, fu: 400 }; }
function Q() { var Aa = f(); return Aa ? Aa.CONST.E : 200000; }
function R() { var Aa = f(); return Aa ? Aa.GAMA.a1 : 1.10; }
function S(Aa) {
var Ba = g(); if (!Ba || !Ba.completo) return null;
var Ca = Ba.completo(Aa); if (!Ca || !(Ca.A > 0)) return null;
Ca = l(Ca);
if ((Ca.forma === "U" || Ca.forma === "I") && !(Ca.h > 0) && Ca.d > 0 && Ca.tf > 0) Ca.h = Ca.d - 2 * Ca.tf;
return Ca;
}
function T(Aa, Ba, Ca, Da, Ea, Fa) {
var Ga = e(); if (!Ga || !Ba) return null;
var Ha = Ga.verificarBarra({ secao: Ba, aco: Ca, L: Da, estacoes: Ea, flambagem: Fa.flambagem || { Lx: Da, Ly: Da, Lz: Da }, travamentos: Fa.travamentos || { mais: [], menos: [] }, papel: Fa.papel || "viga", cb: Fa.cb });
if (!Ha || Ha.ok == null) return null;
return Ha;
}
function U(Aa, Ba, Ca, Da) {
var Ea = []; Da = Da || 8;
for (var Fa = 0; Fa <= Da; Fa++) { var Ga = Aa * Fa / Da; Ea.push({ x: Ga, N: -Ca * (Aa - Ga), Vy: Ba * (Aa / 2 - Ga), Mz: Ba * Ga * (Aa - Ga) / 2, comb: "ELU" }); }
return Ea;
}
function V(Aa, Ba, Ca, Da, Ea, Fa) {
var Ga = Q(), Ha = 5 * Ba * Math.pow(Ca * 1000, 4) / (384 * Ga * Da), Ia = Ca * 1000 / Ea;
return { nome: Aa, item: Fa, passos: [{ rotulo: "Flecha da sobrecarga (característica)", formula: "δ = 5·q·L⁴ / (384·E·I)", valor: "δ = " + m(Ha, 1) + " mm" }, { rotulo: "Limite", formula: "L/" + Ea, valor: m(Ia, 1) + " mm" }], resistencia: Ia, solicitante: Ha, unidade: "mm", razao: Ha / Ia, ok: Ha <= Ia + 1e-9, els: true };
}
function W(Aa, Ba, Ca) {
var Da = k(Ba && Ba.verificacoes).map(function (Ea) { var Fa = l(Ea); Fa.nome = Aa + " — " + Ea.nome; Fa.ok = !(Ea.razao > 1 + 1e-9); return Fa; });
return Da.concat(k(Ca));
}
function X(Aa) {
var Ba = S(Aa.perfil), Ca = P(Aa.aco), Da = { verificacoes: [], naoVerificados: [], avisos: [] };
if (!Ba) { Da.naoVerificados.push("não verificado: longarina — perfil \"" + Aa.perfil + "\" sem propriedades no catálogo (longarina em chapa: verificar à parte)"); return Da; }
if (!(i(Aa.e, 0) > 0.05 && i(Aa.p, 0) > 0.05 && i(Aa.Lh, 0) > 0.05)) { Da.naoVerificados.push("não verificado: longarina — geometria inválida (espelho, piso ou projeção nulos) (CRÍTICO)"); return Da; }
var Ea = Math.atan(Aa.e / Aa.p), Fa = i(Aa.Lh, 0), Ga = Fa / Math.cos(Ea), Ha = i(Aa.largura, 1);
var Ia = i(Aa.gPiso, 0.6), Ja = Ba.massa * 9.81 / 1000, Ka = i(Aa.q, 2.5);
var La = Ia * Ha / 2 + Ja / Math.cos(Ea), Ma = Ka * Ha / 2, Na = I.g * La + I.q * Ma;
var Oa = Na * Math.cos(Ea) * Math.cos(Ea), Pa = Na * Math.cos(Ea) * Math.sin(Ea);
var Qa = []; for (var Ra = Aa.p / Math.cos(Ea); Ra < Ga; Ra += Aa.p / Math.cos(Ea)) Qa.push(p(Ra));
var Sa = T("Longarina", Ba, Ca, Ga, U(Ga, Oa, Pa), { flambagem: { Lx: Ga, Ly: Aa.p / Math.cos(Ea), Lz: Aa.p / Math.cos(Ea) }, travamentos: { mais: Qa, menos: Qa }, papel: "viga" });
var Ta = { nome: "Longarina — cargas", item: I.ref, passos: [
{ rotulo: "Geometria", formula: "α = atan(e/p); L = Lh / cos α", valor: "α = " + m(Ea / q, 1) + "°; Lh = " + o(Fa) + "; L = " + o(Ga) },
{ rotulo: "Permanente por metro horizontal (meia largura)", formula: "g = gpiso·W/2 + peso próprio/cos α", valor: m(La, 3) + " kN/m (piso " + m(Ia, 2) + " kN/m²)" },
{ rotulo: "Sobrecarga (" + Aa.qRef + ")", formula: "q·W/2", valor: m(Ma, 3) + " kN/m" },
{ rotulo: "Combinação última", formula: "wd = 1,25·g + 1,50·q; w⊥ = wd·cos²α; wN = wd·cos α·sen α (compressão do pé ao topo)", valor: "wd = " + m(Na, 3) + " kN/m; w⊥ = " + m(Oa, 3) + " kN/m; MSd = " + m(Oa * Ga * Ga / 8, 2) + " kN·m" }
], resistencia: null, solicitante: null, razao: 0, ok: true, info: true };
Da.verificacoes = [Ta].concat(Sa ? W("Longarina", Sa) : []);
if (!Sa) Da.naoVerificados.push("não verificado: longarina — o js/acodim8800.js não carregou");
if (Sa && Sa.avisos) Da.avisos = Da.avisos.concat(Sa.avisos);
Da.verificacoes.push(V("Longarina — flecha", Ma * Math.cos(Ea) * Math.cos(Ea), Ga, Ba.Ix, J.piso, J.ref));
Da.avisos.push("Longarina: mesas travadas pelos degraus a cada " + n(Aa.p / Math.cos(Ea)) + " ao longo da barra (degrau soldado ou aparafusado nas duas longarinas — premissa)");
return Da;
}
var Y = [0.00475, 0.00635, 0.008, 0.0095, 0.0125, 0.016, 0.019];
var Z = [0.00265, 0.003, 0.00375, 0.00475, 0.00635, 0.008];
function _(Aa, Ba, Ca, Da) {
Da = Da || {};
var Ea = Da.material === "dobrada" ? Z : Y;
for (var Fa = 0; Fa < Ea.length; Fa++) {
var Ga = Ea[Fa]; if (Ga < i(Ca, 0) - 1e-9) continue;
var Ha = $({ material: Da.material === "dobrada" ? "dobrada" : "chapa", t: Ga, aba: Da.aba, vao: Aa, p: Ba });
if (Ha.verificacoes.length && Ha.verificacoes.every(function (Ia) { return Ia.ok; })) return { ok: true, t: Ga, verificacoes: Ha.verificacoes };
}
return { ok: false, motivo: "nenhuma chapa até " + m(Ea[Ea.length - 1] * 1000, 0) + " mm passa a flexão e a flecha com " + m(Aa, 2) + " m de largura e piso de " + n(Ba) + " — use degrau em GRADE" + (Da.material === "dobrada" ? " (ou enrijecedor sob o degrau dobrado)" : "") };
}
function $(Aa) {
var Ba = P(Aa.aco || "ASTM A36"), Ca = i(Aa.vao, 1), Da = i(Aa.p, 0.25), Ea = 2.5, Fa = i(Aa.q, 2.5), Ga = { verificacoes: [], naoVerificados: [], avisos: [] }, Ha = R();
if (Aa.material === "grade") {
var Ia = i(Aa.gradeH, 0.025), Ja = i(Aa.gradeT, 0.003), Ka = i(Aa.gradeA, 0.03), La = Math.max(2, Math.floor(Da / Ka) + 1), Ma = Ja * 1000 * Math.pow(Ia * 1000, 2) / 4, Na = Ja * 1000 * Math.pow(Ia * 1000, 3) / 12;
var Oa = Math.max(1, Math.min(La, Math.floor(0.20 / Ka) + 1)), Pa = I.q * Ea * Ca / 4 / Oa, Qa = 1.0 * Ma * Ba.fy / Ha / 1e6;
Ga.verificacoes.push({ nome: "Degrau em grade — carga concentrada", item: s("nbr6120", "Tabela 10, nota t (2,5 kN)") + "; " + c() + ", 5.4 (MRd = Z·fy/γa1, seção retangular cheia)", passos: [
{ rotulo: "Barras portantes no degrau", formula: "n = p/a + 1", valor: La + " barras de " + m(Ia * 1000, 0) + " × " + m(Ja * 1000, 0) + " mm" },
{ rotulo: "Barras que recebem a carga (premissa: 2,5 kN repartida pelas barras numa faixa de 20 cm)", formula: "nP = 0,20/a + 1", valor: Oa + " barras" },
{ rotulo: "Momento por barra", formula: "MSd = 1,5·P·W/4/nP", valor: m(Pa, 3) + " kN·m" },
{ rotulo: "Resistência da barra (seção retangular compacta, travada pelas travessas da grade)", formula: "MRd = Z·fy/γa1, Z = t·h²/4 (= 1,5·W)", valor: m(Qa, 3) + " kN·m" }], resistencia: Qa, solicitante: Pa, unidade: "kN·m", razao: Pa / Qa, ok: Pa <= Qa + 1e-9, conferir: true });
var Ra = Math.max(1, Math.min(La, Math.floor(0.10 / Ka) + 1)), Sa = 1.5 * 1000 / Ra * Math.pow(Ca * 1000, 3) / (48 * Q() * Na), Ta = Math.min(Ca * 1000 / 300, 6);
Ga.verificacoes.push({ nome: "Degrau em grade — flecha", item: s("iso14122", "parte 3, 4.2.1 (1,5 kN em 100 × 100 mm; flecha < W/300 e ≤ 6 mm)"), passos: [{ rotulo: "Barras sob a carga (100 mm)", formula: "n = 0,10/a + 1", valor: Ra + " barras" }, { rotulo: "δ = P·W³/(48·E·I) por barra", formula: "", valor: m(Sa, 1) + " mm ≤ " + m(Ta, 1) + " mm" }], resistencia: Ta, solicitante: Sa, unidade: "mm", razao: Sa / Ta, ok: Sa <= Ta, els: true, conferir: true });
Ga.avisos.push("Grade do degrau: confirmar na tabela de vão × carga do fabricante (a repartição da carga concentrada entre as barras é premissa)");
return Ga;
}
if (Aa.material === "dobrada") return aa(Aa, Ba, Ca, Da, Ea, Fa, Ga);
var Ua = i(Aa.t, 0.00635), Va = Da * 1000 * Math.pow(Ua * 1000, 2) / 4, Wa = Da * 1000 * Math.pow(Ua * 1000, 2) / 6, Xa = Math.min(Va, 1.5 * Wa) * Ba.fy / Ha / 1e6;
var Ya = I.q * Ea * Ca / 4, Za = (I.q * Fa * Da + I.g * 0.6 * Da) * Ca * Ca / 8, _a = Math.max(Ya, Za);
Ga.verificacoes.push({ nome: "Degrau em chapa — flexão", item: s("nbr6120", "Tabela 10, nota t") + "; " + c() + ", 5.4 (seção retangular cheia: MRd = Z·fy/γa1 ≤ 1,5·W·fy/γa1)", passos: [
{ rotulo: "Carga concentrada (nota t) e distribuída — a pior, separadas", formula: "MP = 1,5·2,5·W/4; Mq = (1,5·q + 1,25·g)·p·W²/8", valor: "MP = " + m(Ya, 3) + " kN·m; Mq = " + m(Za, 3) + " kN·m" },
{ rotulo: "Resistência (chapa plana sem dobra, largura = piso do degrau)", formula: "Z = p·t²/4", valor: "MRd = " + m(Xa, 3) + " kN·m" }], resistencia: Xa, solicitante: _a, unidade: "kN·m", razao: _a / Xa, ok: _a <= Xa + 1e-9 });
var $a = Da * 1000 * Math.pow(Ua * 1000, 3) / 12, ab = 1.5 * 1000 * Math.pow(Ca * 1000, 3) / (48 * Q() * $a), bb = Math.min(Ca * 1000 / 300, 6);
Ga.verificacoes.push({ nome: "Degrau em chapa — flecha", item: s("iso14122", "parte 3, 4.2.1 (1,5 kN em 100 × 100 mm; flecha < W/300 e ≤ 6 mm)"), passos: [{ rotulo: "δ = P·W³/(48·E·I), I = p·t³/12 (chapa plana sem dobra)", formula: "", valor: m(ab, 1) + " mm ≤ " + m(bb, 1) + " mm" }], resistencia: bb, solicitante: ab, unidade: "mm", razao: ab / bb, ok: ab <= bb + 1e-9, els: true, conferir: true });
if (_a > Xa || ab > bb) Ga.avisos.push("Degrau em chapa plana não passa: use chapa mais grossa, degrau com dobra (bocel) ou cantoneira de reforço por baixo");
return Ga;
}
function aa(Aa, Ba, Ca, Da, Ea, Fa, Ga) {
var Ha = i(Aa.t, 0.00475) * 1000, Ia = i(Aa.aba, 0.05) * 1000, Ja = Da * 1000, Ka = 1.10, La = Q(), Ma = Ba.fy;
var Na = Ja - Ha, Oa = Ia - Ha / 2, Pa = Math.max(1, Ja - 2 * (Ha + Ha)), Qa = (Pa / Ha) / (0.95 * Math.sqrt(4 * La / Ma)), Ra = Qa <= 0.673 ? Pa : Math.min(Pa, Pa * (1 - 0.22 / Qa) / Qa);
function Sa(hb) { var ib = Ha * (hb + 2 * Oa), jb = (2 * Ha * Oa * Oa / 2) / ib, kb = hb * Math.pow(Ha, 3) / 12 + hb * Ha * jb * jb + 2 * (Ha * Math.pow(Oa, 3) / 12 + Ha * Oa * Math.pow(Oa / 2 - jb, 2)); return { A: ib, yc: jb, I: kb, Wc: kb / (jb + Ha / 2), Wt: kb / (Oa - jb) }; }
var Ta = Sa(Na - (Pa - Ra)), Ua = Math.min(Ta.Wc, Ta.Wt), Va = Ua * Ma / Ka / 1e6;
var Wa = I.q * Ea * Ca / 4, Xa = (I.q * Fa * Da + I.g * 0.6 * Da) * Ca * Ca / 8, Ya = Math.max(Wa, Xa);
Ga.verificacoes.push({ nome: "Degrau em chapa dobrada — flexão (seção efetiva)", item: s("nbr6120", "Tabela 10, nota t") + "; " + s("nbr14762", "9.2.2 (largura efetiva, k = 4) e 9.8.2.1 (escoamento da seção efetiva, γ = 1,10)"), passos: [
{ rotulo: "Seção", formula: "U invertido: chapa de " + m(Ja, 0) + " mm com abas de " + m(Ia, 0) + " mm, t = " + m(Ha, 2) + " mm", valor: "b (parte plana comprimida) = " + m(Pa, 1) + " mm" },
{ rotulo: "Largura efetiva", formula: "λp = (b/t)/(0,95·√(k·E/fy)); bef = b·(1 − 0,22/λp)/λp", valor: "λp = " + m(Qa, 3) + "; bef = " + m(Ra, 1) + " mm" },
{ rotulo: "Módulo efetivo", formula: "Wef = mín(I/yc, I/(h − yc))", valor: m(Ua / 1000, 2) + " cm³" },
{ rotulo: "Cargas (a pior)", formula: "MP = 1,5·2,5·W/4; Mq = (1,5·q + 1,25·g)·p·W²/8", valor: "MP = " + m(Wa, 3) + " kN·m; Mq = " + m(Xa, 3) + " kN·m" },
{ rotulo: "Resistência", formula: "MRd = Wef·fy/1,10", valor: m(Va, 3) + " kN·m" }], resistencia: Va, solicitante: Ya, unidade: "kN·m", razao: Ya / Va, ok: Ya <= Va + 1e-9, conferir: true });
var Za = Pa, _a = 100, $a = 100, ab = I.q * Ea, bb = Za > $a ? ab * (2 * Za - $a) / 8 / 1000 : ab * Za / 8 / 1000, cb = _a * Ha * Ha / 4 * Ma / R() / 1e6;
Ga.verificacoes.push({ nome: "Degrau em chapa dobrada — flexão local da chapa entre as dobras", item: s("nbr6120", "Tabela 10, nota t (2,5 kN na posição mais desfavorável)") + "; " + c() + ", 5.4 (seção retangular cheia: MRd = Z·fy/γa1, Z = 1,5·W)", passos: [
{ rotulo: "Faixa da chapa entre as dobras", formula: "vão = parte plana b; faixa de 100 mm (a largura carregada); biapoiada nas dobras", valor: "vão " + m(Za, 1) + " mm; t = " + m(Ha, 2) + " mm" },
{ rotulo: "Momento (2,5 kN em 100 mm no meio do vão)", formula: "MSd = 1,5·P·(2·b − c)/8", valor: m(bb, 4) + " kN·m" },
{ rotulo: "Resistência", formula: "MRd = (100·t²/4)·fy/γa1", valor: m(cb, 4) + " kN·m" }], resistencia: cb, solicitante: bb, unidade: "kN·m", razao: bb / cb, ok: bb <= cb + 1e-9 });
var db = 1.5 * 1000 * Math.pow(Ca * 1000, 3) / (48 * La * Ta.I), eb = 1.5 * 1000 * Math.pow(Za, 3) / (48 * La * (_a * Math.pow(Ha, 3) / 12)), fb = db + eb, gb = Math.min(Ca * 1000 / 300, 6);
Ga.verificacoes.push({ nome: "Degrau em chapa dobrada — flecha (global + local da chapa)", item: s("iso14122", "parte 3, 4.2.1 (1,5 kN em 100 × 100 mm; flecha < W/300 e ≤ 6 mm)"), passos: [
{ rotulo: "Global: a peça entre as longarinas", formula: "δg = P·W³/(48·E·Ief) (inércia da seção efetiva, a favor)", valor: m(db, 2) + " mm" },
{ rotulo: "Local: a chapa entre as dobras (faixa de 100 mm, biapoiada)", formula: "δl = P·b³/(48·E·(100·t³/12))", valor: m(eb, 2) + " mm" },
{ rotulo: "Total sob a carga", formula: "δ = δg + δl ≤ mín(W/300; 6 mm)", valor: m(fb, 2) + " mm ≤ " + m(gb, 2) + " mm" }], resistencia: gb, solicitante: fb, unidade: "mm", razao: fb / gb, ok: fb <= gb + 1e-9, els: true, conferir: true });
if (bb > cb + 1e-9 || fb > gb + 1e-9) Ga.avisos.push("Degrau em chapa dobrada: a chapa de cima não aguenta sozinha entre as dobras — chapa mais grossa, enrijecedor (nervura) por baixo ou degrau em grade");
Ga.avisos.push("Degrau em chapa dobrada: a flambagem distorcional e lateral da peça inteira não governam (vão curto, a chapa larga comprimida e as abas tracionadas — premissa)");
Ga.naoVerificados.push("não verificado: ligação das abas do degrau dobrado nas longarinas (parafusos ou solda nas abas) — detalhar e verificar (CRÍTICO)");
return Ga;
}
function ba(Aa) {
var Ba = S(Aa.perfil), Ca = P(Aa.aco), Da = i(Aa.L, 3), Ea = i(Aa.faixa, 1), Fa = { verificacoes: [], naoVerificados: [], avisos: [] };
if (!Ba) { Fa.naoVerificados.push("não verificado: " + (Aa.nome || "viga") + " — perfil \"" + Aa.perfil + "\" sem propriedades"); return Fa; }
var Ga = i(Aa.gPiso, 0.6) * Ea + Ba.massa * 9.81 / 1000, Ha = i(Aa.q, 3) * Ea, Ia = I.g * Ga + I.q * Ha;
var Ja = Aa.travadaPeloPiso ? (function () { var La = []; for (var Ma = 0.3; Ma < Da; Ma += 0.3) La.push(p(Ma)); return La; })() : [];
var Ka = T(Aa.nome || "Viga", Ba, Ca, Da, U(Da, Ia, 0), { flambagem: { Lx: Da, Ly: Aa.travadaPeloPiso ? 0.3 : Da, Lz: Aa.travadaPeloPiso ? 0.3 : Da }, travamentos: { mais: Ja, menos: [] }, papel: "viga" });
Fa.verificacoes.push({ nome: (Aa.nome || "Viga") + " — cargas", item: I.ref, passos: [{ rotulo: "Faixa de influência", formula: "b", valor: o(Ea) }, { rotulo: "Cargas", formula: "g = gpiso·b + pp; q·b; wd = 1,25·g + 1,50·q", valor: "g = " + m(Ga, 3) + "; q = " + m(Ha, 3) + "; wd = " + m(Ia, 3) + " kN/m; MSd = " + m(Ia * Da * Da / 8, 2) + " kN·m" }], razao: 0, ok: true, info: true });
if (Ka) { Fa.verificacoes = Fa.verificacoes.concat(W(Aa.nome || "Viga", Ka)); Fa.avisos = Fa.avisos.concat(k(Ka.avisos)); } else Fa.naoVerificados.push("não verificado: " + (Aa.nome || "viga") + " — js/acodim8800.js ausente");
Fa.verificacoes.push(V((Aa.nome || "Viga") + " — flecha", Ha, Da, Ba.Ix, J.piso, J.ref));
if (!Aa.travadaPeloPiso) Fa.avisos.push((Aa.nome || "Viga") + ": FLT com a mesa comprimida destravada no vão inteiro (premissa a favor da segurança)");
return Fa;
}
function ca(Aa) {
var Ba = S(Aa.perfil), Ca = P(Aa.aco), Da = i(Aa.L, 1), Ea = { verificacoes: [], naoVerificados: [], avisos: [] };
if (!Ba) { Ea.naoVerificados.push("não verificado: console — perfil \"" + Aa.perfil + "\" sem propriedades"); return Ea; }
var Fa = i(Aa.area, Da * 1.5), Ga = i(Aa.gPiso, 0.6) * Fa + Ba.massa * 9.81 / 1000 * Da + i(Aa.gGuarda, 0.25) * i(Aa.espac, 1.5), Ha = i(Aa.q, 3) * Fa;
var Ia = I.g * Ga + I.q * Ha, Ja = [];
for (var Ka = 0; Ka <= 8; Ka++) { var La = Da * Ka / 8, Ma = Da - La; Ja.push({ x: La, N: 0, Vy: -(Ia * Ma / (2 * Da) + Ia / 2), Mz: -(Ia * Ma * Ma / (4 * Da) + Ia * Ma / 2), comb: "ELU" }); }
var Na = T("Console", Ba, Ca, Da, Ja, { flambagem: { Lx: 2 * Da, Ly: 2 * Da, Lz: 2 * Da }, travamentos: { mais: [], menos: [] }, papel: "viga", cb: 1 });
Ea.verificacoes.push({ nome: "Console — cargas", item: I.ref, passos: [{ rotulo: "Área de piso por console", formula: "A", valor: m(Fa, 2) + " m²" }, { rotulo: "Força de cálculo", formula: "Fd = 1,25·g + 1,50·q (metade distribuída, metade na ponta)", valor: m(Ia, 2) + " kN; MSd = " + m(Ia / 2 * Da / 2 + Ia / 2 * Da, 2) + " kN·m no engaste" }], razao: 0, ok: true, info: true });
if (Na) { Ea.verificacoes = Ea.verificacoes.concat(W("Console", Na)); Ea.avisos = Ea.avisos.concat(k(Na.avisos)); }
Ea.avisos.push("Console em balanço: FLT com Lb = 2·L e Cb = 1 (balanço livre na ponta — premissa a favor da segurança)");
Ea.naoVerificados.push("não verificado: ligação do console no costado/estrutura (solda, chapa de reforço e a parede do equipamento) — detalhar com o projeto do equipamento");
return Ea;
}
function da(Aa) {
var Ba = S(Aa.perfil), Ca = P(Aa.aco), Da = E(Aa.uso), Ea = 1.1, Fa = i(Aa.espac, 1.2), Ga = { verificacoes: [], naoVerificados: [], avisos: [] };
if (!Ba) { Ga.naoVerificados.push("não verificado: montante — perfil \"" + Aa.perfil + "\" sem propriedades"); return Ga; }
Ea = Da.altura || 1.1;
var Ha = Da.f * Fa, Ia = I.q * Ha, Ja = Ia * Ea, Ka = [];
if (Aa.corrimaoSo) { Ea = i(Aa.altura, 0.92); Ha = 0.9; Ia = I.q * Ha; Ja = Ia * Ea; Da = { f: 0.9, rotulo: "corrimão — 900 N em qualquer ponto", altura: Ea, ref: s("npt011", "5.8.3.2 (corrimão: 900 N)") }; }
for (var La = 0; La <= 6; La++) { var Ma = Ea * La / 6; Ka.push({ x: Ma, N: 0, Vy: Ia, Mz: Ia * (Ea - Ma), comb: "ELU" }); }
var Na = T("Montante", Ba, Ca, Ea, Ka, { flambagem: { Lx: 2 * Ea, Ly: 2 * Ea, Lz: 2 * Ea }, travamentos: { mais: [], menos: [] }, papel: "viga", cb: 1 });
Ga.verificacoes.push({ nome: Aa.corrimaoSo ? "Montante — carga do corrimão" : "Montante — força do guarda-corpo", item: Da.ref, passos: [Aa.corrimaoSo ? { rotulo: "Força horizontal (" + Da.rotulo + ")", formula: "F = 0,9 kN", valor: m(Ha, 2) + " kN a " + o(Ea) } : { rotulo: "Força horizontal (" + Da.rotulo + ")", formula: "F = f·s", valor: m(Da.f, 2) + " kN/m × " + o(Fa) + " = " + m(Ha, 2) + " kN a " + o(Ea) }, { rotulo: "Momento na base", formula: "MSd = 1,5·F·h", valor: m(Ja, 3) + " kN·m" }], razao: 0, ok: true, info: true });
if (Na) { Ga.verificacoes = Ga.verificacoes.concat(W("Montante", Na)); Ga.avisos = Ga.avisos.concat(k(Na.avisos)); }
var Oa = f(), Pa = Oa && Oa.ELETRODOS ? Oa.ELETRODOS.filter(function (gb) { return gb.id === "E70XX"; })[0] : null, Qa = Pa ? Pa.fw : 485, Ra = Oa && Oa.GAMA ? Oa.GAMA.w2 : 1.35;
var Sa = i(Aa.perna, 6), Ta = 0.707 * Sa, Ua = Ba.forma === "U" || Ba.forma === "I", Va, Wa, Xa, Ya;
if (Ba.forma === "tubo-circ") { Va = Ba.D || 48; Xa = Math.PI * Va * Va / 4 * Ta; Ya = Math.PI * Va * Ta; }
else if (Ua) { Va = Ba.d; Wa = Ba.bf; Xa = (Wa * Va + Va * Va / 3) * Ta * 0.5 + 2 * (i(Ba.h, Va - 2 * Ba.tf) * i(Ba.h, Va - 2 * Ba.tf) / 6) * Ta * 0.5; Ya = (2 * Wa + 2 * i(Ba.h, Va - 2 * Ba.tf)) * Ta; }
else { Va = Ba.h || Ba.d || 48; Wa = Ba.b || Va; Xa = (Wa * Va + Va * Va / 3) * Ta; Ya = 2 * (Wa + Va) * Ta; }
var Za = Wa;
var _a = Ja * 1e6 / Xa, $a = Ia * 1000 / Ya, ab = Math.sqrt(_a * _a + $a * $a), bb = 0.60 * Qa / Ra;
Ga.verificacoes.push({ nome: "Montante — solda da base (" + (Ua ? "filete no contorno da seção aberta" : "filete em volta") + ")", item: c() + ", 6.2.5.1 (metal da solda: 0,60·fw/γw2) — método da solda como linha", passos: [
{ rotulo: "Filete", formula: "a = 0,707·perna", valor: "perna " + m(Sa, 0) + " mm; a = " + m(Ta, 2) + " mm; eletrodo E70XX (fw = " + Qa + " MPa)" },
{ rotulo: "Tensões", formula: Ba.forma === "tubo-circ" ? "Sw = π·D²·a/4; Aw = π·D·a" : (Ua ? "seção aberta (bf × d): metade do Sw do contorno retangular + as duas linhas da alma (h²/6), a favor da segurança" : "Sw = (B·D + D²/3)·a; Aw = 2(B + D)·a"), valor: "σ = " + m(_a, 1) + " MPa; τ = " + m($a, 1) + " MPa; resultante " + m(ab, 1) + " MPa" },
{ rotulo: "Resistência", formula: "0,60·fw/γw2", valor: m(bb, 1) + " MPa" }], resistencia: bb, solicitante: ab, unidade: "MPa", razao: ab / bb, ok: ab <= bb + 1e-9 });
Ga.naoVerificados.push("não verificado: chapa de base/chumbadores do montante quando a fixação for aparafusada (aqui: montante soldado na estrutura)");
var cb = Aa.corrimao ? S(Aa.corrimao) : null;
if (cb && e()) {
var db = Aa.corrimaoSo ? I.q * 0.9 * Fa / 4 : I.q * Da.f * Fa * Fa / 8, eb = e().flexao(cb, P(Aa.aco), Q(), 77000, Fa * 1000, 1, "x"), fb = eb ? eb.MRd : 0;
(Aa.corrimaoSo ? ["corrimão de cima (0,92 m)", "corrimão de baixo (0,70 m)"] : ["travessão superior", "travessa intermediária"]).forEach(function (gb) {
Ga.verificacoes.push({ nome: "Guarda-corpo — " + gb + " entre montantes", item: Da.ref + " (a mesma força distribuída); " + c() + ", 5.4", passos: [{ rotulo: "Momento (vão entre montantes)", formula: Aa.corrimaoSo ? "MSd = 1,5·0,9·s/4" : "MSd = 1,5·f·s²/8", valor: m(db, 3) + " kN·m (" + (Aa.corrimaoSo ? "P = 0,9 kN" : "f = " + m(Da.f, 2) + " kN/m") + ", s = " + o(Fa) + ")" }, { rotulo: "Resistência (" + (cb.nome || Aa.corrimao) + ")", formula: "MRd (Anexo G)", valor: m(fb, 3) + " kN·m" }], resistencia: fb, solicitante: db, unidade: "kN·m", razao: db / fb, ok: db <= fb + 1e-9 });
});
} else Ga.naoVerificados.push("não verificado: travessão superior e intermediária — perfil do corrimão não informado (CRÍTICO)");
return Ga;
}
function ea(Aa) {
var Ba = P(Aa.aco || "ASTM A36"), Ca = i(Aa.vao, 1), Da = i(Aa.q, 3), Ea = { verificacoes: [], naoVerificados: [], avisos: [] }, Fa = R();
if (Aa.material === "grade") {
var Ga = h(), Ha = L(Aa);
if (Ga && Ha && Ha.temTabela && Ga.cargaGrade) {
var Ia = null; try { Ia = Ga.cargaGrade(Ha.tipo.id, Ca * 1000); } catch (cb) { Ia = null; }
if (Ia && Ia.ok && j(Ia.cargaUniforme)) {
var Ja = Ia.cargaUniforme * 9.80665 / 1000, Ka = Ia.fonte || {};
Ea.verificacoes.push({ nome: "Piso em grade — tabela do fabricante (" + (Ia.fabricante || M(Ha.tipo)) + " " + (Ha.tipo.codigoFabricante || Ha.tipo.id) + ")", item: (Ka.titulo || "catálogo do fabricante") + (Ka.pagina ? ", " + Ka.pagina : "") + (Ka.url ? " — " + Ka.url : ""), passos: [
{ rotulo: "Carga uniforme admissível no vão de " + m(Ca * 1000, 0) + " mm (interpolada na tabela; não extrapola)", formula: "tabela", valor: m(Ia.cargaUniforme, 0) + " kgf/m² = " + m(Ja, 2) + " kN/m²" },
{ rotulo: "Sobrecarga de projeto (característica)", formula: "q", valor: m(Da, 2) + " kN/m²" }, { rotulo: "Critério do fabricante", formula: "", valor: String(Ia.criterio || "").slice(0, 160) }], resistencia: Ja, solicitante: Da, unidade: "kN/m²", razao: Da / Ja, ok: Da <= Ja + 1e-9, conferir: !!Ia.conferir });
} else if (Ia && !Ia.ok) Ea.avisos.push("Grade " + (Ha.tipo.codigoFabricante || Ha.tipo.id) + ": " + Ia.motivo);
} else if (Ga) Ea.avisos.push("A grade " + m(i(Aa.gradeH, 0.025) * 1000, 0) + " × " + m(i(Aa.gradeT, 0.003) * 1000, 0) + " mm a " + m(i(Aa.gradeA, 0.03) * 1000, 0) + " × " + m(i(Aa.gradeB, 0.1) * 1000, 0) + " mm não está nas tabelas de vão × carga do catálogo — confira com o fabricante");
var La = i(Aa.gradeH, 0.025), Ma = i(Aa.gradeT, 0.003), Na = i(Aa.gradeA, 0.03), Oa = Ma * 1000 * Math.pow(La * 1000, 2) / 6, Pa = Ma * 1000 * Math.pow(La * 1000, 3) / 12, Qa = N("grade", Aa).kgm2;
var Ra = (I.q * Da + I.g * Qa * 9.81 / 1000) * Na, Sa = Ra * Ca * Ca / 8, Ta = Oa * Ba.fy / Fa / 1e6;
Ea.verificacoes.push({ nome: "Piso em grade — barra portante", item: c() + ", 5.4 (seção retangular, regime elástico); sobrecarga " + s("nbr6120", "Tabela 10"), passos: [
{ rotulo: "Carga por barra (faixa a)", formula: "wd = (1,5·q + 1,25·g)·a", valor: m(Ra, 3) + " kN/m" }, { rotulo: "Momento", formula: "MSd = wd·L²/8", valor: m(Sa, 4) + " kN·m" }, { rotulo: "Resistência", formula: "MRd = (t·h²/6)·fy/γa1", valor: m(Ta, 4) + " kN·m" }], resistencia: Ta, solicitante: Sa, unidade: "kN·m", razao: Sa / Ta, ok: Sa <= Ta + 1e-9, conferir: true });
var Ua = 5 * Da * Na * Math.pow(Ca * 1000, 4) / (384 * Q() * Pa), Va = Math.min(Ca * 1000 / 200, 10);
Ea.verificacoes.push({ nome: "Piso em grade — flecha", item: "limite L/200 e 10 mm adotado (premissa usual de fabricante — conferir na tabela)", passos: [{ rotulo: "δ = 5·q·a·L⁴/(384·E·I)", formula: "", valor: m(Ua, 1) + " mm ≤ " + m(Va, 1) + " mm" }], resistencia: Va, solicitante: Ua, unidade: "mm", razao: Ua / Va, ok: Ua <= Va, els: true, conferir: true });
Ea.avisos.push("Grade: o cálculo pelas barras portantes é de conferência; o vão × carga do fabricante manda (pedir a tabela da grade escolhida)");
return Ea;
}
if (Aa.material === "expandida" || Aa.material === "perfurada") { Ea.naoVerificados.push("não verificado: piso em chapa " + Aa.material + " — usar a tabela de vão × carga do fabricante"); return Ea; }
var Wa = i(Aa.t, 0.00635), Xa = 1000 * Math.pow(Wa * 1000, 2) / 4, Ya = 1000 * Math.pow(Wa * 1000, 3) / 12, Za = Xa * Ba.fy / Fa / 1e6, _a = I.q * Da + I.g * Wa * 78.5, $a = _a * Ca * Ca / 8;
Ea.verificacoes.push({ nome: "Piso em chapa — flexão (faixa de 1 m, biapoiada)", item: c() + ", 5.4; sobrecarga " + s("nbr6120", "Tabela 10"), passos: [{ rotulo: "Momento", formula: "MSd = (1,5·q + 1,25·g)·L²/8", valor: m($a, 3) + " kN·m/m" }, { rotulo: "Resistência", formula: "MRd = (t²/4)·fy/γa1 por metro", valor: m(Za, 3) + " kN·m/m" }], resistencia: Za, solicitante: $a, unidade: "kN·m/m", razao: $a / Za, ok: $a <= Za + 1e-9 });
var ab = 5 * Da * Math.pow(Ca * 1000, 4) / (384 * Q() * Ya), bb = Ca * 1000 / 200;
Ea.verificacoes.push({ nome: "Piso em chapa — flecha", item: "limite L/200 adotado (premissa — conferir no projeto)", passos: [{ rotulo: "δ = 5·q·L⁴/(384·E·I)", formula: "", valor: m(ab, 1) + " mm ≤ " + m(bb, 1) + " mm" }], resistencia: bb, solicitante: ab, unidade: "mm", razao: ab / bb, ok: ab <= bb, els: true, conferir: true });
return Ea;
}
function fa(Aa) {
var Ba = S(Aa.perfil), Ca = P(Aa.aco), Da = { verificacoes: [], naoVerificados: [], avisos: [] }, Ea = 0.9, Fa = R(), Ga = e();
if (!Ba || !Ga) { Da.naoVerificados.push("não verificado: corrimão — perfil \"" + Aa.perfil + "\" sem propriedades"); return Da; }
var Ha = i(Aa.vao, 1.2), Ia = I.q * Ea * Ha / 4, Ja = Ga.flexao(Ba, Ca, Q(), 77000, Ha * 1000, 1, "x"), Ka = Ja ? Ja.MRd : 0;
Da.verificacoes.push({ nome: "Corrimão — tubo entre suportes", item: "NPT 011:2024 (CBPMPR), 5.8.3.2 (900 N em qualquer ponto); " + c() + ", 5.4", passos: [{ rotulo: "Momento (carga no meio do vão entre suportes)", formula: "MSd = 1,5·0,9·L/4", valor: m(Ia, 3) + " kN·m (L = " + o(Ha) + ")" }, { rotulo: "Resistência do tubo", formula: "MRd (Anexo G)", valor: m(Ka, 3) + " kN·m" }], resistencia: Ka, solicitante: Ia, unidade: "kN·m", razao: Ia / Ka, ok: Ia <= Ka + 1e-9 });
var La = i(Aa.suporteD, 0.016), Ma = i(Aa.braco, 0.1), Na = I.q * Ea * Ma, Oa = Math.pow(La * 1000, 3) / 6, Pa = Math.min(Oa, 1.5 * Math.PI * Math.pow(La * 1000, 3) / 32) * Ca.fy / Fa / 1e6;
Da.verificacoes.push({ nome: "Corrimão — suporte em balanço (barra redonda)", item: "NPT 011:2024, 5.8.3.2; " + c() + ", 5.4 (seção circular cheia)", passos: [{ rotulo: "Momento no engaste da parede", formula: "MSd = 1,5·0,9·braço", valor: m(Na, 3) + " kN·m (braço " + m(Ma * 100, 1) + " cm)" }, { rotulo: "Resistência", formula: "Z = d³/6", valor: m(Pa, 3) + " kN·m (Ø " + m(La * 1000, 0) + " mm)" }], resistencia: Pa, solicitante: Na, unidade: "kN·m", razao: Na / Pa, ok: Na <= Pa + 1e-9 });
return Da;
}
function ga(Aa) {
var Ba = P(Aa.aco || "ASTM A36"), Ca = i(Aa.largura, 0.45), Da = i(Aa.diamDegrau, 0.025), Ea = Math.max(2.5, i(Aa.P, 2.5)), Fa = { verificacoes: [], naoVerificados: [], avisos: [] }, Ga = R();
var Ha = Aa.secaoDegrau === "quadrada", Ia = Ha ? Math.pow(Da * 1000, 3) / 4 : Math.pow(Da * 1000, 3) / 6, Ja = Ha ? Math.pow(Da * 1000, 3) / 6 : Math.PI * Math.pow(Da * 1000, 3) / 32, Ka = Math.min(Ia, 1.5 * Ja) * Ba.fy / Ga / 1e6, La = I.q * Ea * Ca / 4;
Fa.verificacoes.push({ nome: "Marinheiro — degrau (barra " + (Ha ? "quadrada" : "redonda") + ")", item: s("nbr6120", "Tabela 10, nota t (degrau isolado: 2,5 kN na posição mais desfavorável)") + "; a ISO 14122-4 pede 1,5 kN (menos: a NBR governa); " + c() + ", 5.4", passos: [
{ rotulo: "Momento", formula: "MSd = 1,5·P·W/4", valor: m(La, 3) + " kN·m (P = " + m(Ea, 1) + " kN, W = " + o(Ca) + ")" }, { rotulo: "Resistência", formula: Ha ? "Z = d³/4 ≤ 1,5·W" : "Z = d³/6 ≤ 1,5·W", valor: "MRd = " + m(Ka, 3) + " kN·m" }], resistencia: Ka, solicitante: La, unidade: "kN·m", razao: La / Ka, ok: La <= Ka + 1e-9, conferir: true });
var Ma = i(Aa.montB, 0.0635), Na = i(Aa.montT, 0.0095), Oa = i(Aa.espFixacao, 2.0);
var Pa = Na * 1000 * Math.pow(Ma * 1000, 2) / 6, Qa = I.q * Ea * Oa / 4, Ra = Math.min(Na * 1000 * Math.pow(Ma * 1000, 2) / 4, 1.5 * Pa) * Ba.fy / Ga / 1e6;
Fa.verificacoes.push({ nome: "Marinheiro — montante entre fixações (força do degrau para fora da parede)", item: c() + ", 5.4 (barra chata no eixo forte); fixação a cada " + o(Oa) + " (premissa)", passos: [
{ rotulo: "Momento", formula: "MSd = 1,5·P·Lf/4 (P no meio do vão entre fixações)", valor: m(Qa, 3) + " kN·m" }, { rotulo: "Resistência (barra " + m(Ma * 1000, 1) + " × " + m(Na * 1000, 1) + " mm)", formula: "Z = t·b²/4", valor: m(Ra, 3) + " kN·m" }], resistencia: Ra, solicitante: Qa, unidade: "kN·m", razao: Qa / Ra, ok: Qa <= Ra + 1e-9, conferir: true });
Fa.naoVerificados.push("não verificado: suportes (orelhas) e chumbadores da escada de marinheiro na estrutura/equipamento — detalhar com a parede onde fixa");
Fa.naoVerificados.push("não verificado: gaiola (arcos e barras verticais) — elemento de proteção sem carga de projeto definida no texto da NR-12");
return Fa;
}
function ha() { return b("MetalEscadaLinha", "./metalescadalinha.js"); }
function ia(Aa) { var Ba = ha(); if (!Ba || !Ba.fixacao) return { verificacoes: [], naoVerificados: ["não verificado: fixação da escada — js/metalescadalinha.js não carregou (CRÍTICO)"], avisos: [] }; var Ca = Ba.fixacao(Aa); return { verificacoes: Ca.verificacoes, naoVerificados: Ca.naoVerificados, avisos: Ca.avisos }; }
function ja(Aa) {
var Ba = S(Aa.perfil), Ca = P(Aa.aco), Da = i(Aa.h, 1), Ea = i(Aa.N, 0), Fa = { verificacoes: [], naoVerificados: [], avisos: [] };
if (!Ba) { Fa.naoVerificados.push("não verificado: pilarete do patamar — perfil \"" + Aa.perfil + "\" sem propriedades (CRÍTICO)"); return Fa; }
var Ga = []; for (var Ha = 0; Ha <= 4; Ha++) Ga.push({ x: Da * Ha / 4, N: -Ea, Vy: 0, Mz: 0, comb: "ELU" });
var Ia = T("Pilarete", Ba, Ca, Da, Ga, { flambagem: { Lx: Da, Ly: Da, Lz: Da }, travamentos: { mais: [], menos: [] }, papel: "pilar" });
Fa.verificacoes.push({ nome: "Pilarete do patamar — cargas", item: I.ref, passos: [{ rotulo: "Força no pilarete", formula: "N = wd·Lp·W/4 + V da longarina que chega no canto", valor: m(Ea, 2) + " kN (h = " + o(Da) + ", rotulado nas pontas, K = 1)" }], razao: 0, ok: true, info: true });
if (Ia) Fa.verificacoes = Fa.verificacoes.concat(W("Pilarete do patamar", Ia)); else Fa.naoVerificados.push("não verificado: pilarete do patamar — js/acodim8800.js ausente (CRÍTICO)");
var Ja = Math.min(i(Ba.Ix, Infinity), i(Ba.Iy, Infinity)), Ka = isFinite(Ja) && Ba.A > 0 ? Math.sqrt(Ja / Ba.A) : null;
if (Ka) { var La = Da * 1000 / Ka; Fa.verificacoes.push({ nome: "Pilarete do patamar — esbeltez KL/r", item: "NBR 8800:2008, 5.3.4.1 (KL/r ≤ 200)", passos: [{ rotulo: "KL/r", formula: "K = 1", valor: m(La, 0) }], resistencia: 200, solicitante: La, unidade: "", razao: La / 200, ok: La <= 200 + 1e-9 }); }
return Fa;
}
var ka = 1.2, la = s("npt011", "5.8.3.1 (painéis e balaústres: 1.200 Pa na área bruta)");
function ma(Aa) {
var Ba = P(Aa.aco || "ASTM A36"), Ca = R(), Da = ka, Ea = i(Aa.hFaixa, 0.9), Fa = i(Aa.espac, 1), Ga = { verificacoes: [], naoVerificados: [], avisos: [] };
if (Aa.preenchimento === "vidro") return Ga;
if (Aa.preenchimento === "barras") {
var Ha = i(Aa.barraD, 0.016) * 1000, Ia = i(Aa.passo, 0.11) * 1000, Ja = I.q * Da * (Ia / 1000) * Ea * Ea / 8, Ka = Math.pow(Ha, 3) / 6, La = Math.PI * Math.pow(Ha, 3) / 32, Ma = Math.min(Ka, 1.5 * La) * Ba.fy / Ca / 1e6;
Ga.verificacoes.push({ nome: "Preenchimento — barra vertical (Ø " + m(Ha, 0) + " mm)", item: la + "; " + c() + ", 5.4 (seção circular cheia)", passos: [
{ rotulo: "Carga na faixa da barra (passo s)", formula: "w = 1,2 kPa · s", valor: m(Da * Ia / 1000, 3) + " kN/m (s = " + m(Ia, 0) + " mm)" }, { rotulo: "Momento (barra biapoiada nas travessas, vão h)", formula: "MSd = 1,5·w·h²/8", valor: m(Ja, 4) + " kN·m (h = " + o(Ea) + ")" },
{ rotulo: "Resistência", formula: "Z = d³/6 ≤ 1,5·W", valor: "MRd = " + m(Ma, 4) + " kN·m" }], resistencia: Ma, solicitante: Ja, unidade: "kN·m", razao: Ja / Ma, ok: Ja <= Ma + 1e-9 });
} else if (Aa.preenchimento === "tela") {
var Na = i(Aa.fio, 0.004) * 1000, Oa = (i(Aa.malha, 0.05) + i(Aa.fio, 0.004)) * 1000, Pa = I.q * Da * (Oa / 1000) * Ea * Ea / 8, Qa = Math.min(Math.pow(Na, 3) / 6, 1.5 * Math.PI * Math.pow(Na, 3) / 32) * 250 / Ca / 1e6;
Ga.verificacoes.push({ nome: "Preenchimento — tela (fio Ø " + m(Na, 1) + " mm a cada " + m(Oa, 0) + " mm)", item: la + "; " + c() + ", 5.4 — fio vertical biapoiado nas travessas, sem a contribuição dos fios horizontais e com fy = 250 MPa (aço da tela não informado: a favor)", passos: [
{ rotulo: "Momento no fio", formula: "MSd = 1,5·1,2 kPa·a·h²/8", valor: m(Pa, 5) + " kN·m (h = " + o(Ea) + ")" }, { rotulo: "Resistência do fio", formula: "Z = d³/6", valor: m(Qa, 5) + " kN·m" }], resistencia: Qa, solicitante: Pa, unidade: "kN·m", razao: Pa / Qa, ok: Pa <= Qa + 1e-9 });
Ga.avisos.push("Tela do guarda-corpo: peso pela geometria do fio (valor de partida) — pedir a ficha do fabricante");
} else if (Aa.preenchimento === "perfurada") {
var Ra = i(Aa.t, 0.003) * 1000, Sa = Math.min(Ea, Math.max(0.1, Fa - 0.08)), Ta = Math.max(0.2, 1 - i(Aa.furoD, 0.008) / i(Aa.furoPasso, 0.012)), Ua = I.q * Da * Sa * Sa / 8, Va = 1000 * Ra * Ra / 4 * Ta * Ba.fy / Ca / 1e6;
Ga.verificacoes.push({ nome: "Preenchimento — chapa perfurada (" + m(Ra, 1) + " mm)", item: la + "; " + c() + ", 5.4 — faixa de 1 m no menor vão, a seção líquida pela perda dos furos (1 − d/passo)", passos: [
{ rotulo: "Momento (faixa de 1 m, vão " + o(Sa) + ")", formula: "MSd = 1,5·1,2 kPa·L²/8", valor: m(Ua, 4) + " kN·m/m" }, { rotulo: "Resistência", formula: "MRd = (t²/4)·(1 − d/passo)·fy/γa1", valor: m(Va, 4) + " kN·m/m (fator " + m(Ta, 2) + ")" }], resistencia: Va, solicitante: Ua, unidade: "kN·m/m", razao: Ua / Va, ok: Ua <= Va + 1e-9 });
}
var Wa = Aa.corrimao ? S(Aa.corrimao) : null;
if (Wa && e()) { var Xa = Da * Ea / 2, Ya = I.q * Xa * Fa * Fa / 8, Za = e().flexao(Wa, P(Aa.aco), Q(), 77000, Fa * 1000, 1, "x"), _a = Za ? Za.MRd : 0;
Ga.verificacoes.push({ nome: "Preenchimento — travessa entre montantes", item: la + " (metade da faixa em cada travessa); " + c() + ", 5.4", passos: [{ rotulo: "Momento", formula: "MSd = 1,5·(1,2·h/2)·s²/8", valor: m(Ya, 4) + " kN·m" }, { rotulo: "Resistência", formula: "MRd (Anexo G)", valor: m(_a, 4) + " kN·m" }], resistencia: _a, solicitante: Ya, unidade: "kN·m", razao: Ya / _a, ok: Ya <= _a + 1e-9 }); }
Ga.naoVerificados.push("não verificado: ensaio de impacto de corpo mole do preenchimento (NBR 14718:2019) — é ensaio de laboratório, não conta; pedir o laudo do fabricante");
return Ga;
}
function na(Aa) {
return { verificacoes: [], avisos: ["Vidro do guarda-corpo: laminado (a NPT 011:2024, 5.8.1.4 c, pede laminado ou aramado; a NBR 7199:2025 tirou o aramado dos vidros de segurança) — espessura, tipo (temperado laminado ou comum laminado) e fixação pelo fabricante"],
naoVerificados: ["não dimensionado: vidro laminado " + (Aa.composicao || "") + " mm (" + (Aa.fixacao === "perfil" ? "engastado no perfil de base" : "preso nos montantes por garras") + ") — espessura e fixação pela ABNT NBR 7199:2025 e ensaio da NBR 14718:2019; sem o texto das normas, não dimensionado (CRÍTICO)"].concat(Aa.fixacao === "perfil" ? ["não verificado: o perfil de base engastado no piso e a sua fixação (CRÍTICO)"] : ["não verificado: as garras do vidro e o furo do pino (fabricante)"]) };
}
function oa(Aa) {
var Ba = S(Aa.corrimao || "HSS48.3X3.7"), Ca = E(Aa.uso), Da = i(Aa.largura, 0.8), Ea = { verificacoes: [], naoVerificados: ["não verificado: dobradiças, mola de autofechamento e trinco da cancela — especificar pelo fabricante (o quadro foi verificado)"], avisos: [] };
if (!Ba || !e()) { Ea.naoVerificados.push("não verificado: quadro da cancela — perfil sem propriedades (CRÍTICO)"); return Ea; }
var Fa = I.q * Ca.f * Da * Da / 8, Ga = e().flexao(Ba, P(Aa.aco), Q(), 77000, Da * 1000, 1, "x"), Ha = Ga ? Ga.MRd : 0;
Ea.verificacoes.push({ nome: "Cancela — travessa de cima (vão da abertura)", item: Ca.ref + "; " + c() + ", 5.4", passos: [{ rotulo: "Momento", formula: "MSd = 1,5·f·L²/8", valor: m(Fa, 3) + " kN·m (f = " + m(Ca.f, 2) + " kN/m, L = " + o(Da) + ")" }, { rotulo: "Resistência", formula: "MRd (Anexo G)", valor: m(Ha, 3) + " kN·m" }], resistencia: Ha, solicitante: Fa, unidade: "kN·m", razao: Fa / Ha, ok: Fa <= Ha + 1e-9 });
return Ea;
}
function pa(Aa) {
Aa = Aa || {};
var Ba = [], Ca = [], Da = [], Ea = [], Fa = { longarina: X, degrau: $, viga: ba, console: ca, montante: da, piso: ea, marinheiro: ga, corrimao: fa, fixacao: ia, pilarete: ja,
preenchimento: ma, vidro: na, cancela: oa, baseMontante: function (Ma) { var Na = ha(); if (!Na || !Na.baseMontante) return { verificacoes: [], naoVerificados: ["não verificado: base do montante — js/metalescadalinha.js não carregou (CRÍTICO)"], avisos: [] }; var Oa = Na.baseMontante(Ma); return { verificacoes: Oa.verificacoes, naoVerificados: Oa.naoVerificados, avisos: Oa.avisos }; } };
k(Aa.itens).forEach(function (Ma) {
var Na = Fa[Ma.tipo]; if (!Na) { Ca.push("não verificado: " + Ma.tipo); return; }
if (Ma.q === null) { Ea.push("não verificado: " + Ma.tipo + " — sobrecarga não informada (CRÍTICO)"); return; }
var Oa; try { Oa = Na(Ma); } catch (Pa) { Ea.push("não verificado: " + Ma.tipo + " — erro no cálculo (" + (Pa && Pa.message ? Pa.message : Pa) + ")"); return; }
Ba = Ba.concat(Oa.verificacoes); Ca = Ca.concat(Oa.naoVerificados); Da = Da.concat(Oa.avisos);
if (Ma.tipo !== "vidro" && !(Ma.tipo === "preenchimento" && Ma.preenchimento === "vidro") && !Oa.verificacoes.filter(function (Pa) { return !Pa.info; }).length) Ea.push("não verificado: " + (Ma.nome || Ma.tipo) + " — nenhuma verificação calculada (CRÍTICO): " + (Oa.naoVerificados[0] || "sem dado"));
Oa.naoVerificados.forEach(function (Pa) { if (/CRÍTICO/.test(Pa)) Ea.push(Pa); });
});
k(Aa.naoVerificados).forEach(function (Ma) { Ca.push(Ma); if (/CRÍTICO/.test(Ma)) Ea.push(Ma); });
k(Aa.externas).forEach(function (Ma) { Ba.push(Ma); });
k(Aa.criticos).forEach(function (Ma) { Ea.push(Ma); });
Ba.forEach(function (Ma) { if (Ma.info) return; if (!(typeof Ma.razao === "number" && isFinite(Ma.razao))) { Ma.razao = 9.99; Ma.ok = false; Ma.naoFinita = true; } });
k(Aa.avisos).forEach(function (Ma) { Da.unshift(Ma); });
var Ga = Ba.filter(function (Ma) { return !Ma.info; }), Ha = Ga.reduce(function (Ma, Na) { return Math.max(Ma, i(Na.razao, 0)); }, 0), Ia = Ga.filter(function (Ma) { return Ma.ok === false; });
var Ja = Ga.slice().sort(function (Ma, Na) { return i(Na.razao, 0) - i(Ma.razao, 0); })[0];
var Ka = []; Da.forEach(function (Ma) { if (Ka.indexOf(Ma) < 0) Ka.push(Ma); });
Ea.forEach(function (Ma) { if (Ca.indexOf(Ma) < 0) Ca.unshift(Ma); });
var La = Ia.length ? "reprovado" : (Ea.length || !Ga.length ? "incompleto" : "aprovado");
return { ok: true, aprovado: La === "aprovado", status: La, criticos: Ea, razao: Ha, governante: Ja ? Ja.nome : null, falhas: Ia.length, verificacoes: Ba, naoVerificados: Ca, avisos: Ka,
resumo: (Ea.length && !Ia.length ? "INCOMPLETO — " + Ea.length + " verificação(ões) crítica(s) não feita(s); " : "") + (Ga.length ? (Ia.length ? Ia.length + " verificação(ões) não passam" : "todas as " + Ga.length + " verificações passam") + " — maior aproveitamento " + m(Ha * 100, 0) + " %" + (Ja ? " (" + Ja.nome + ")" : "") : "sem verificação") + (Ca.length ? "; " + Ca.length + " item(ns) não verificado(s)" : "") };
}
function qa(Aa) { return String(Aa == null ? "" : Aa).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
var ra = /(^|[^A-Za-z_\u00C0-\u024F])([tbh])([fw])(s|i|1|2)?(?![A-Za-z0-9_\u00C0-\u024F])/g;
function sa(Aa) { return String(Aa == null ? "" : Aa).replace(ra, function (Ba, Ca, Da, Ea, Fa) { return Ca + Da + "<sub>" + Ea + (Fa || "") + "</sub>"; }); }
function ta(Aa) { return qa(String(Aa == null ? "" : Aa).replace(/\b(undefined|NaN|null|Infinity)\b/g, "[valor indefinido]")); }
function ua(Aa, Ba) { return '<table class="t"><thead><tr>' + Aa.map(function (Ca) { return "<th>" + Ca + "</th>"; }).join("") + "</tr></thead><tbody>" + Ba.map(function (Ca) { return "<tr" + (Ca.cls ? ' class="' + Ca.cls + '"' : "") + ">" + (Ca.c || Ca).map(function (Da) { return "<td>" + (Da == null ? "" : Da) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>"; }
var va = "body{font-family:Arial,Helvetica,sans-serif;color:#1d2733;font-size:11pt;margin:24px}h1{font-size:16pt;margin:0 0 4px}h2{font-size:13pt;border-bottom:2px solid #1d2733;margin:22px 0 8px;padding-bottom:3px}h3{font-size:11pt;margin:14px 0 4px}" +
".t{border-collapse:collapse;width:100%;margin:6px 0 10px;font-size:9.5pt}.t th,.t td{border:1px solid #9aa5b1;padding:3px 5px;text-align:left;vertical-align:top}.t th{background:#e8edf2}tr.falha td{background:#fde8e8}tr.rec td{background:#fff6e0}" +
".ok{color:#15803d;font-weight:bold}.falha{color:#b91c1c;font-weight:bold}.caixa{border:1px solid #9aa5b1;padding:8px 10px;margin:8px 0;background:#f6f8fa}.alerta{border-color:#b91c1c;background:#fdf2f2}.ph{color:#b91c1c}.muted{color:#56606b;font-size:9.5pt}";
function wa(Aa, Ba) {
Aa = Aa || {}; Ba = Ba || {};
var Ca = Aa.conformidade, Da = Aa.dimensionamento, Ea = Aa.quantitativo || {}, Fa = [], Ga = "", Ha = [];
var Ia = "Memorial de cálculo — " + (Aa.titulo || "acesso industrial em aço");
Ga += "<h1>" + ta(Ia) + "</h1><p class=\"muted\">" + ta(Ba.obra || "[OBRA]") + " · " + ta(Ba.responsavel || "[RESPONSÁVEL TÉCNICO — CREA]") + " · " + ta(Ba.data || new Date().toISOString().slice(0, 10)) + "</p>";
Fa.push("objeto"); Ga += "<h2>1. Objeto e premissas</h2><p>" + ta(Aa.descricao || Aa.titulo || "") + ".</p>";
Ga += "<ul><li>Perfil de norma adotado: <b>" + ta((t[Aa.perfil] || {}).rotulo || Aa.perfil || "—") + "</b>.</li><li>Aço: " + ta((Aa.par && Aa.par.aco) || "ASTM A36") + " (propriedades do js/acomateriais.js). Unidades SI; vírgula decimal.</li>" +
"<li>Coeficientes: " + ta(I.ref) + "; γa1 = " + m(R(), 2) + ".</li><li>As peças vêm do modelo (a mesma geometria do BIM e do quantitativo).</li></ul>";
if (Aa.escolha) Ga += xa("Escolha do meio de acesso: <b>" + ta(Aa.escolha.tipo) + "</b> — " + ta(Aa.escolha.motivo) + (Aa.escolha.angulo != null ? " (ângulo " + m(Aa.escolha.angulo, 1) + "°)" : ""));
if (Aa.escopo) { Fa.push("escopo"); Ga += xa("<b>Escopo desta verificação.</b> Verifica: " + ta(k(Aa.escopo.verifica).join("; ")) + ".<br><b>Não verifica:</b> " + ta(k(Aa.escopo.naoVerifica).join("; ")) + ".", true); }
Fa.push("normas"); Ga += "<h2>2. Normas e edições</h2>" + ua(["Norma", "Título", "Edição"], Object.keys(r).map(function (Na) { var Oa = r[Na]; return [ta(Oa.sigla), ta(Oa.titulo), ta(String(Oa.edicao).split(" (")[0])]; }));
if (Ca && Ca.avisos) Ca.avisos.forEach(function (Na) { Ga += xa(ta(Na)); });
Fa.push("conformidade"); Ga += "<h2>3. Conformidade item a item</h2>";
if (Ca && Ca.ok) {
Ga += "<p><b>" + ta(Ca.resumo) + "</b></p>" + ua(["Requisito", "Norma / item", "Limite", "Projeto", "Situação", "Correção"], Ca.itens.map(function (Na) {
return { cls: Na.ok === false ? (Na.sev === "nc" ? "falha" : "rec") : "", c: [ta(Na.requisito) + (Na.nota ? '<br><span class="muted">' + ta(Na.nota) + "</span>" : ""), ta(Na.norma), ta(Na.limite), ta(Na.valorTexto), Na.ok == null ? ta(Na.situacao) : (Na.ok ? '<span class="ok">atende</span>' : '<span class="falha">' + ta(Na.situacao) + "</span>"), ta(Na.correcao || "")] };
}));
} else Ga += xa("Conformidade não avaliada.", true);
Fa.push("verificacoes"); Ga += "<h2>4. Verificações estruturais</h2>";
if (Da && Da.ok) {
Ga += "<p><b>" + ta(Da.resumo) + "</b></p>";
Da.verificacoes.forEach(function (Na) {
Ga += "<h3>" + sa(ta(Na.nome)) + (Na.info ? "" : " — " + (Na.ok ? '<span class="ok">atende</span>' : '<span class="falha">não atende</span>') + " (" + m(i(Na.razao, 0) * 100, 0) + " %)") + "</h3><p class=\"muted\">" + sa(ta(Na.item)) + "</p>";
Ga += ua(["Passo", "Fórmula", "Valor"], k(Na.passos).map(function (Oa) { return [sa(ta(Oa.rotulo)), sa(ta(Oa.formula || "")), sa(ta(Oa.valor || ""))]; }));
});
if (Da.avisos.length) Ga += "<h3>Premissas e avisos do cálculo</h3><ul>" + Da.avisos.map(function (Na) { return "<li>" + ta(Na) + "</li>"; }).join("") + "</ul>";
} else Ga += xa("Dimensionamento não executado.", true);
Fa.push("nao-verificado"); Ga += "<h2>5. Itens não verificados</h2>";
var Ja = k(Da && Da.naoVerificados).concat(k(Ca && Ca.naoVerificados).map(function (Na) { return "não verificado: " + Na.requisito + " (falta o dado)"; }));
Ga += Ja.length ? "<ul>" + Ja.map(function (Na) { return "<li>" + ta(Na) + "</li>"; }).join("") + "</ul>" : "<p>Nenhum.</p>";
Fa.push("quantitativo"); Ga += "<h2>6. Pesos, áreas de pintura e lista de materiais</h2>";
if (k(Ea.pecas).length) Ga += ua(["Peça", "Qtd.", "Peso (kg)", "Área de pintura (m²)"], Ea.pecas.map(function (Na) { return [ta(Na.papel), String(Na.n), m(Na.massa, 1), m(Na.area, 2)]; }).concat([["<b>Total</b>", "", "<b>" + m(i(Ea.massa, 0), 1) + "</b>", "<b>" + m(i(Ea.area, 0), 2) + "</b>"]]));
else Ga += "<p>Sem peças.</p>";
var Ka = O(Aa.uso);
Fa.push("pintura"); Ga += "<h2>7. Cor de segurança e proteção contra corrosão</h2><ul><li>Cor: " + ta(Ka.cor) + (Ka.munsell ? " (Munsell " + ta(Ka.munsell) + ")" : "") + " — " + ta(Ka.ref) + ".</li><li>Proteção: " + ta(Ka.sistema) + " — " + ta(Ka.sistemaRef) + ".</li><li class=\"muted\">Origem: " + ta(Ka.origem) + ".</li></ul>";
var La = k(Ca && Ca.itens).map(function (Na) { return Na.norma + " — " + Na.requisito; }).filter(function (Na, Oa, Pa) { return Pa.indexOf(Na) === Oa; });
Fa.push("pendencias"); Ga += "<h2>8. Requisitos aplicados (norma e item)</h2>" + (La.length ? "<ul>" + La.map(function (Na) { return "<li>" + ta(Na) + "</li>"; }).join("") + "</ul>" : "<p>Nenhum.</p>");
if (Ca && !Ca.aprovado) Ha.push(Ca.naoConformes.length + " não conformidade(s) de norma");
if (Da && !Da.aprovado && Da.falhas) Ha.push(Da.falhas + " verificação(ões) estrutural(is) não passam");
if (Da && !Da.aprovado && !Da.falhas && k(Da.criticos).length) Ha.push("INCOMPLETO — " + Da.criticos.length + " verificação(ões) crítica(s) não feita(s): " + Da.criticos[0]);
var Ma = '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>' + ta(Ia) + "</title><style>" + va + "</style></head><body>" + Ga + "</body></html>";
return { ok: true, html: Ma, titulo: Ia, secoes: Fa, avisos: Ha };
}
function xa(Aa, Ba) { return '<div class="caixa' + (Ba ? " alerta" : "") + '">' + Aa + "</div>"; }
function ya() { return u.filter(function (Aa) { return Aa.conferir; }).map(function (Aa) { return { id: Aa.id, norma: s(Aa.norma, Aa.item), texto: Aa.texto, fonte: (r[Aa.norma] || {}).fonte || "" }; }); }
var za = {
NORMAS: r, PERFIS: t, REQ: u, REGRA_DEG: A, USOS_GUARDA: D, USOS_PISO: F, GAMA: I, FLECHA: J,
ref: s, requisitos: v, ler: w, verificar: z, degraus: B, escolher: C,
forcaGuarda: E, sobrecarga: H, pisoKgM2: N, cores: O,
dimensionar: pa, corrimao: fa, espessuraDegrau: _, CHAPAS_DEGRAU: Y, longarina: X, degrau: $, viga: ba, console: ca, montante: da, piso: ea, marinheiro: ga,
memorial: wa, pendenciasNorma: ya
};
a.AcoAcessos = za;
if (typeof module !== "undefined" && module.exports) module.exports = za;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
