/*RA:4664bc8b8ae4a757879b3b4da5db43db:1447300e4f7c5b007fc54ab089defe8f*/
(function (a) {
"use strict";
function b(Q, R) {
if (a[Q]) return a[Q];
if (typeof require === "function") { try { return require("./" + R); } catch (S) { return null; } }
return null;
}
function c(Q) { return Q == null ? "" : String(Q); }
function d(Q) { return Array.isArray(Q) ? Q : []; }
function e(Q) { return c(Q).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
var f = "BIBLIOTECA TÉCNICA - CATÁLOGOS/", g = "site do fabricante, lido em 28/12/2026";
var h = {
tigre: { doc: "Tigre — Manual Técnico: Instalações Hidráulicas Prediais (2025)", arq: f + "Hidrossanitário/Tigre/Tigre - Manual Tecnico 2025.pdf", tipo: "fabricante", url: "https://tigresite.s3.amazonaws.com/2025/08/manual_tigre_2025.pdf" },
ppr: { doc: "Amanco Wavin — Ficha Técnica PPR", arq: f + "Hidrossanitário/Amanco Wavin/Amanco Wavin - FT PPR.pdf", tipo: "fabricante", url: "https://mediahub.wavin.com/m/74fcd9fb35745739/original/FT-PPR.pdf" },
cpvc: { doc: "Amanco Wavin — Ficha Técnica Super CPVC", arq: f + "Hidrossanitário/Amanco Wavin/Amanco Wavin - FT Super CPVC.pdf", tipo: "fabricante", url: "https://mediahub.wavin.com/m/7ffe656fe6279228/original/FT-Super-CPVC.pdf" },
amcx: { doc: "Amanco Wavin — Manual Técnico Caixas d'água", arq: f + "Hidrossanitário/Amanco Wavin/Amanco Wavin - Manual Tecnico Reservatorios.pdf", tipo: "fabricante", url: "https://mediahub.wavin.com/asset/33df8889-12a6-4bb4-95c2-601f3714c923/Manual-Tecnico-Reservatorios.pdf" },
fxcx: { doc: "Fortlev — Catálogo Técnico Caixa d'Água", arq: f + "Hidrossanitário/Fortlev/Fortlev - Manual Tecnico Caixa dAgua 2020.pdf", tipo: "fabricante" },
fxcis: { doc: "Fortlev — Catálogo Técnico Cisterna", arq: f + "Hidrossanitário/Fortlev/Fortlev - Manual Tecnico Cisterna 2020.pdf", tipo: "fabricante" },
fxfossa: { doc: "Fortlev — Catálogo Técnico Fossa Séptica (2024)", arq: f + "Tratamento/Fortlev/Fortlev - Manual Tecnico Fossa Septica 2024.pdf", tipo: "fabricante", url: "https://www.fortlev.com.br/wp-content/uploads/2024/08/manual_tecnico_fortlev_fossa-septica.pdf.pdf" },
midea: { doc: "Springer Midea — Manual de Instalação, Operação e Manutenção, Hi-Wall Inverter All Easy (09/20)", arq: f + "Climatização/Springer Midea/Midea - Manual Instalacao Hi-Wall All Easy Pro 12000.pdf", tipo: "fabricante" },
elgin: { doc: "Elgin — Manual de Instalação, Split High Wall HJFC/HJQC", arq: f + "Climatização/Elgin/Elgin - Manual Instalacao Split High Wall HJFC HJQC.pdf", tipo: "fabricante", url: "https://content.elgin.com.br/assets/arquivos/portal-apoio-novo/0A97E170674D8468DA7986CAE922C24C.pdf" },
tgcat: { doc: "Tigre — Catálogo Predial (2025)", arq: g, tipo: "fabricante", url: "https://tigresite.s3.amazonaws.com/2025%2F08%2FTG1.386-25-CATALOGO-PREDIAL-TC-2025_baixa-1.pdf" },
ftaf: { doc: "Amanco Wavin — Ficha Técnica Água Fria Soldável, FTC000001 (out/2025)", arq: g, tipo: "fabricante", url: "https://mediahub.wavin.com/m/1fdc60976edd69fd/original/FT-Soldavel-Agua-Fria.pdf" },
ftsn: { doc: "Amanco Wavin — Ficha Técnica Esgoto Série Normal, FTC000021 (out/2024)", arq: g, tipo: "fabricante", url: "https://mediahub.wavin.com/m/7995c83fae479437/original/FT-Esgoto-SN.pdf" },
ftsr: { doc: "Amanco Wavin — Ficha Técnica Esgoto Série Reforçada, FTC000022 (abr/2025)", arq: g, tipo: "fabricante", url: "https://mediahub.wavin.com/m/1eb846476e17e767/original/FT-Linha-Esgoto-SR.pdf" },
cpvcm: { doc: "Amanco Wavin — Manual Técnico Super CPVC FlowGuard", arq: g, tipo: "fabricante", url: "https://mediahub.wavin.com/m/4d00647b319c1299/original/Manual-CPVC.pdf" },
pprm: { doc: "Amanco — Manual Técnico PPR", arq: g, tipo: "fabricante", url: "https://mediahub.wavin.com/m/5d7238c1922f7082/original/Manual-Tecnico-PPR.pdf" },
mono: { doc: "Amanco Wavin — Ficha Técnica Registro Monobloco", arq: g, tipo: "fabricante", url: "https://mediahub.wavin.com/m/6a01c77492bd8384/original/FT-Registro-monobloco.pdf" },
amcg: { doc: "Amanco Wavin — Ficha Técnica Caixa de Gordura e Inspeção, FTC000003 (ago/2024)", arq: g, tipo: "fabricante", url: "https://mediahub.wavin.com/m/39134152730601d7/original/FT-Caixa-de-gordura-e-inspecao.pdf" },
tgcr: { doc: "Tigre — Ficha Técnica Caixas e Ralos (março/2019)", arq: g, tipo: "fabricante", url: "https://tigresite.s3.amazonaws.com/fichastecnica/default/files/produtos/ficha-tecnica/FT_Caixas%20e%20Ralos.pdf" },
amcs: { doc: "Amanco Wavin — Ficha Técnica Caixas Sifonadas, Ralos e Grelhas", arq: g, tipo: "fabricante", url: "https://mediahub.wavin.com/m/36ff7bd81a3767d4/original/FT-Caixas-sifonadas-ralos-prolongador-grelhas-e-porta-grelhas.pdf" },
fxcat: { doc: "Fortlev — Catálogo Técnico Caixa d'Água de Polietileno", arq: g, tipo: "fabricante", url: "https://api.aecweb.com.br/cls/catalogos/16555/25684/cat_caixa_agua_poliet.pdf" },
fxtq: { doc: "Fortlev — Catálogo Técnico Tanque de Polietileno", arq: g, tipo: "fabricante", url: "https://api.aecweb.com.br/cls/catalogos/fortlev/cat_fortplus.pdf" },
nbr5626: { doc: "ABNT NBR 5626:2020 — Sistemas prediais de água fria e água quente (2ª ed., 29.06.2020)", arq: "exemplar declarado comprado em 17/10/2026; falta o PDF com a marca de licença (transcrição de conferência em RA Brain)", tipo: "primária" },
nbr8160: { doc: "ABNT NBR 8160:1999 — Sistemas prediais de esgoto sanitário: projeto e execução", arq: "texto conferido em 17/10/2026; exemplar próprio pendente (cópia não arquivada; transcrição de conferência em RA Brain)", tipo: "primária" },
nbr13714: { doc: "ABNT NBR 13714:2000 — Sistemas de hidrantes e de mangotinhos para combate a incêndio", arq: "texto conferido em 17/10/2026; exemplar próprio pendente (cópia não arquivada; transcrição de conferência em RA Brain); vigência a conferir no catálogo ABNT", tipo: "primária" },
it17: { doc: "CBMMG IT 17 — Sistema de Hidrantes e Mangotinhos para Combate a Incêndio, 1ª ed. (Portaria 70/2022, Emenda 21) — prevalece em MG", arq: "dados-fonte/hidro/normas/incendio.json (in.it17.regras_dimensionamento)", tipo: "primária" },
hidnormas: { doc: "HidNormas — tabelas de norma do OrçaPRO (edição e página vêm da própria tabela)", arq: "js/hidnormasdados.js", tipo: "tabela do sistema" }
};
function i() { var Q = [], R; for (R = 0; R < arguments.length; R += 2) Q.push({ id: arguments[R], pag: arguments[R + 1] }); return Q; }
function j(Q, R, S) { var T = { t: Q, f: R }; if (S) T.se = S; return T; }
function k(Q, R) { return { t: Q, pend: R }; }
var l = "nbr5626", m = "nbr8160";
var n = {
caixaLimpeza: j("Limpeza do reservatório a cada 6 meses: esvaziar e limpar com pano e água para remover o limo; não usar escovas, objetos abrasivos nem produtos químicos, que deixam a parede áspera; manter filtro de entrada instalado no cavalete.", i("amcx", "30")),
caixaBase: j("Local do reservatório ventilado, com no mínimo 60 cm em volta e acesso para inspeção e limpeza; base rígida, plana e nivelada, maior que o fundo; reservatório com as quatro tubulações — entrada, saída, extravasor (ladrão) e limpeza; tampa sempre fechada.", i("fxcx", "5, 7")),
caixaVistoria: j("Reservatório, a cada 6 meses: adaptadores firmes e sem vazamento, com a borracha íntegra; torneira de boia fixa e ajustada; regulador de nível ligado e no nível correto; tampa firme, sem trincas.", i("amcx", "30")),
caixaIcar: j("Não içar nem empurrar a caixa com água dentro; não apoiar sobre terreno desnivelado, arenoso, base gradeada ou diretamente no solo.", i("fxcx", "4")),
cisternaBase: j("Cisterna: base de concreto armado de 10 cm, preenchimento em camadas de 25 cm e, depois de compactar, manter cheia de água por 24 h sem uso para estabilizar e verificar vazamentos; abertura de inspeção de no mínimo 90 cm.", i("fxcis", "4, 5")),
cisternaUso: j("Água de chuva armazenada em cisterna só para fins não potáveis (limpeza de pisos, descarga, irrigação); pontos de consumo identificados como \"água não potável\"; sistema independente do de água potável, sem conexão cruzada; a cisterna não vai sob edificação nem com lençol freático ou tráfego de veículos sem o modelo estrutural.", i("fxcis", "3")),
esferaAneis: j("Registro de esfera: trocar os anéis de vedação desrosqueando a porca de aperto, e nunca desmontar o registro com a rede cheia de água (a esfera é lançada para fora do corpo).", i("tigre", "97")),
caixasEsgoto: j("Caixas de gordura e de inspeção: limpar sem ferramentas de aresta cortante e sem produtos químicos (reagem com o PVC); usar água, sabão neutro, pano, balde e esponja. A frequência da limpeza da caixa de gordura depende da gordura gerada — observar a caixa e ajustar.", i("tigre", "165, 166")),
sifonada: j("Caixa sifonada: retirar a grelha, soltar a porca do antiespuma, lavá-lo em balde com água e reinstalar; no sifão copo, desrosquear o copo e lavar apenas com água, sem produto químico corrosivo.", i("tigre", "166")),
esgotoReparo: j("Reparo de ponto localizado em tubo de esgoto já instalado: abrir só um trecho curto, cortar o trecho danificado e substituir por tubo igual, com duas luvas de correr e pasta lubrificante nos anéis (nunca direto na virola).", i("tigre", "165"))
};
var o = {
agua_fria: {
nome: "Água fria",
montagem: [
j("Receber e armazenar os tubos com apoio contínuo em toda a extensão (caibros transversais a cada 1,50 m), ventilados e protegidos do sol; pilha de no máximo 1,50 m (tubo de PVC soldável).", i("tigre", "42")),
j("Instalação embutida em alvenaria: abrir o rasgo de modo que tubos e conexões fiquem livres de tensões; nunca curvar ou forçar o tubo depois de montado; fechar o rasgo só depois do teste de estanqueidade.", i("tigre", "42")),
j("Em concreto: prever as passagens antes da concretagem. A tubulação não se embute em laje maciça ou pré-moldada; quando for inevitável, atravessar perpendicularmente à armadura principal, prevista e compatibilizada com o projeto estrutural.", i("tigre", "42, 86")),
j("Tubulação independente da estrutura: folga ao redor do tubo nas travessias, preenchida com material flexível; nas vigas e lajes, passar o tubo dentro de um trecho de maior diâmetro.", i("tigre", "43, 44")),
j("Instalação aparente: abraçadeiras ou suportes com material resiliente entre tubo e apoio, sem pontos de tensão, que permitam a dilatação; peso concentrado (registros, válvulas) apoiado e ancorado independentemente do tubo.", i("tigre", "44, 88")),
j("Espaçamento máximo entre apoios, tubo soldável na horizontal (fabricante): DN 20 — 0,9 m; 25 — 1,0 m; 32 — 1,1 m; 40 — 1,3 m; 50 — 1,5 m; 60 — 1,7 m; 75 — 1,9 m; 85 — 2,1 m; 110 — 2,5 m. Confirmar com a norma vigente.", i("tigre", "87")),
j("Na transposição de portas e janelas, traçado retilíneo: desvio em forma de sifão forma bolsa de ar e prejudica a instalação quando falta abastecimento.", i("tigre", "45, 88")),
j("Ligação com bomba: intercalar mangote de borracha ou junta flexível entre a bomba e a tubulação, para absorver a vibração; não deixar a tubulação enterrada muito alinhada em trechos longos (formato de cobra, para absorver dilatação).", i("tigre", "88, 89")),
j("Antes de revestir com argamassa ou cerâmica, ou de ocultar em shaft, executar o teste de recebimento (ver adiante).", i("tigre", "95")),
j("Pintura de identificação das tubulações conforme a NBR 6493.", i(l, "7.4.3")),
j("Ao fim da obra, registrar a instalação como executada (as built).", i(l, "7.6"))
],
teste: [
j("Condições iniciais: tubulação limpa e cheia de água a 20 °C, sem bolhas de ar; ramais tampados nos pontos de consumo e registros abertos para circular a água e retirar o ar.", i("tigre", "95")),
j("Pressurização com bomba manual de teste e manômetro calibrado (aferido anualmente), injetando a água lentamente até a pressão de ensaio. O ar no sistema invalida o teste.", i("tigre", "95, 96")),
j("Estabilização: manter a pressão por no mínimo 1 h após estabilizar; sem queda no manômetro e sem vazamento nos pontos de inspeção. Havendo queda, localizar, refazer o trecho, aguardar a cura do adesivo e repetir.", i("tigre", "45, 95, 96", l, "7.3.1")),
j("Registro: identificar o ramal (obra, ambiente, horário), fotografar o manômetro estabilizado, preencher o formulário de teste e arquivar.", i("tigre", "96")),
j("Pressão de ensaio das tubulações: a MENOR entre 600 kPa e 1,5 vez a pressão máxima de trabalho (item 7.3.1 da NBR 5626:2020). Isso resolve a divergência do manual Tigre (p.45 diz \"a menor\", p.95 diz \"a maior\"): vale a menor.", i(l, "7.3.1", "tigre", "45, 95")),
j("Peças de utilização: ensaiar à pressão estática prevista por 1 h.", i(l, "7.3.2")),
j("Reservatório: ensaiar cheio até o nível máximo por 72 h, sem vazamento nem extravasamento.", i(l, "7.3.3"))
],
limpeza: [
n.caixaLimpeza,
n.caixaBase,
n.cisternaBase,
j("Desinfecção e limpeza do reservatório (Anexo F, informativo), F.3.1: interromper a entrada; bloquear a saída no nível mínimo; esvaziar, inclusive a reserva de incêndio; esfregar sem sabão nem detergente; retirar a água da pré-limpeza sem mandá-la pela rede; reabastecer com a saída bloqueada; dosar cloro livre a 1,0 mg/L; molhar paredes e teto 3 vezes, a cada 30 min; esvaziar, enxaguar, limpar a tampa e coletar amostra de potabilidade.", i(l, "F.3.1")),
j("Desinfecção da distribuição (F.3.2): escoar até a água sair cristalina; cloro livre de no mínimo 1 mg/L; repouso de no mínimo 2 h; escoar e coletar amostra nos pontos mais a jusante.", i(l, "F.3.2")),
j("Desinfecção química da distribuição (F.3.3): cloro de no mínimo 20 mg/L em todo ponto, abrindo do mais próximo ao mais distante; repouso de no mínimo 2 h; escoar e reabastecer; repouso de 12 h; escoar 4 min por ponto; coletar amostra.", i(l, "F.3.3")),
j("Desinfecção térmica (F.3.4): no mínimo 70 °C no ponto mais desfavorável, por 30 min em cada peça, depois coletar amostra. O produto químico segue a NBR 15784; a impermeabilização do reservatório, as NBR 9574 e 9575.", i(l, "F.3.4"))
],
manutencao: [
n.caixaVistoria,
j("Pesquisa de vazamento: ramal de entrada — fechar torneiras e ler o hidrômetro, nova leitura após 1 h; instalação alimentada pela caixa — vedar a boia, marcar o nível e conferir após 1 h; reservatório de edifício — marcar o nível com os registros de saída e limpeza fechados e conferir após 2 h; descarga — pó de café na bacia.", i("tigre", "96, 97")),
n.esferaAneis,
j("Reparo localizado em tubo já instalado (furo de prego ou de furadeira): luva de correr, sem desmontar a linha.", i("tigre", "95")),
j("Tabela 2 da NBR 5626:2020, periodicidade máxima e profissional — semestral, capacitado: limpeza de reservatórios e da distribuição, estanqueidade (reservatório, distribuição, registros e peças), funcionamento das peças, espaços de tubulação, limpeza de crivos e arejadores, deterioração e oxidação.", i(l, "8, Tabela 2")),
j("Tabela 2 — semestral, qualificado: filtros; válvulas redutoras de pressão (VRP); bombas e pressurizadores. Semestral, habilitado: alívio e segurança à pressão. Semestral, capacitado: simultaneidade das VRP em estação e vasos e tanques de pressão. Anual, qualificado: proteção contra refluxo.", i(l, "8, Tabela 2")),
j("Tabela 2 — temperatura, anual: válvulas termostáticas e limitadores (qualificado); liras e juntas, temperatura das fontes e isolamento (capacitado).", i(l, "8, Tabela 2")),
j("Plano de manutenção do manual: semestral — limpeza do reservatório e da distribuição, estanqueidade, peças, crivos e arejadores, VRP, bombas, filtros; anual — proteção contra refluxo, válvulas termostáticas, limitadores, liras e juntas, isolamento. Registrar cada execução e o profissional (capacitado, qualificado ou habilitado) conforme a Tabela 2.", i(l, "8, Tabela 2"))
],
uso: [
j("Manter o reservatório sempre fechado para preservar a qualidade da água.", i("fxcx", "7")),
j("Na limpeza da parede interna da caixa d'água, não usar produtos químicos de limpeza, escovas duras ou abrasivos (a desinfecção com cloro é a do Anexo F, feita à parte).", i("amcx", "30", l, "F.3.1")),
j("Consumo de aparelho maior que o previsto no projeto é responsabilidade do usuário (o memorial declara as vazões de projeto e as máximas nos pontos).", i(l, "6.7.1.3")),
n.caixaIcar
]
},
agua_quente: {
nome: "Água quente",
montagem: [
j("Tubulação de água quente isolada termicamente quando embutida, para não transferir calor às áreas vizinhas; sinalizar a rota nas plantas.", i("tigre", "43")),
j("Não transpor portas e janelas em forma de sifão: o ar retido prejudica o desempenho quando falta abastecimento.", i("tigre", "45")),
j("Dilatação térmica: em trechos aparentes evitar longos trechos retilíneos entre pontos fixos; usar junta de expansão ou liras (U ou S) sempre no plano horizontal, com curvas em vez de joelhos.", i("tigre", "46")),
j("Aquecedor, válvulas e dispositivos de proteção: instalar e ensaiar rigorosamente conforme o manual de cada fabricante.", i("tigre", "45"))
],
teste: [
j("Estanqueidade com água a no mínimo 80 °C, antes de a tubulação receber isolamento ou ser recoberta; pressão de ensaio a MENOR entre 600 kPa e 1,5 vez a pressão máxima de trabalho, por no mínimo 1 h após estabilizar.", i(l, "7.3.1", "tigre", "45")),
j("Peças de utilização de água quente: pressão estática prevista, por 1 h.", i(l, "7.3.2"))
],
limpeza: [],
manutencao: [
k("Plano de manutenção do aquecedor e do reservatório térmico.", "depende do equipamento escolhido; os manuais Rinnai, Komeco, Soletrol e Heliotek estão no acervo, mas o modelo da obra não vem do cálculo — seguir o manual do modelo instalado")
],
uso: [
j("Em ambiente sanitário com misturador convencional a água não passa de 70 °C; acima disso exige limitador automático. Ponto de uso corporal que possa passar de 45 °C leva limitador automático para 45 °C. Recomenda-se no máximo 38 °C em ducha higiênica, jardim de infância, clínica e hospital.", i(l, "6.10.3, 6.10.4.3, 6.10.4.4")),
j("A água fria que alimenta aquecedor ou misturador não pode alimentar válvula de descarga (risco de escaldamento); trecho que possa passar de 70 °C é identificado, isolado e protegido; isolamento térmico em toda a extensão da distribuição de água quente.", i(l, "6.10.4.1, 6.10.2, 6.12.3"))
]
},
esgoto: {
nome: "Esgoto sanitário e ventilação",
montagem: [
j("Série normal para ramais e coletores comuns; série reforçada para tubos de queda e subcoletores, que sofrem mais esforço. As duas têm o mesmo diâmetro externo e se encaixam, mas a água de regime não contínuo tem limite de 45 °C na série normal e de 75 °C na reforçada.", i("tigre", "135, 136")),
j("Junta elástica: chanfrar a ponta do tubo e aplicar pasta lubrificante no interior da bolsa e na ponta do tubo ou da conexão; nunca aplicar adesivo plástico em junta elástica.", i("tigre", "135, 136, 165")),
j("Junta soldável: solução limpadora (preparadora) e adesivo para PVC.", i("tigre", "135, 136")),
j("Tubulação embutida: mesmos cuidados da água fria — rasgo sem tensão no tubo, passagem prevista antes da concretagem, fechamento depois do teste.", i("tigre", "42")),
j("Ventilação: colunas e ramais de ventilação expulsam os gases e deixam entrar ar, evitando a pressão negativa que suga a água dos sifões; caixas sifonadas, ralos sifonados e sifões formam o fecho hídrico.", i("tigre", "167")),
j("Esgoto e águas pluviais são separador absoluto: nenhuma ligação entre os dois sistemas.", i(m, "4.1.3.1")),
j("É proibido ligar ramal de descarga ou de esgoto, por inspeção em joelho ou curva, ao ramal de descarga de bacia sanitária.", i(m, "4.2.3.5")),
j("Pia de cozinha e máquina de lavar louça: tubo de queda especial, com ventilação primária, descarregando em caixa de gordura coletiva; em prédio de vários pavimentos é proibida caixa de gordura individual nos andares.", i(m, "4.2.4.4, 4.2.6.1")),
j("As tubulações aparentes do sistema predial de esgoto sanitário devem ser pintadas conforme a NBR 6493.", i(m, "seção 6 (Execução)")),
k("Declividades, distâncias máximas de desconector e diâmetros mínimos.", "são os do dimensionamento (HidNormas: es.declividade_minima e demais chaves do esgoto); o manual não os repete para não divergir do cálculo")
],
teste: [
j("Todo sistema de esgoto e de ventilação, novo ou alterado, é inspecionado e ensaiado antes de entrar em funcionamento: verificar a fixação e a ausência de material estranho; ensaiar depois da inspeção final e antes de instalar os aparelhos sanitários.", i("tigre", "45", m, "Anexo G, G.1.1 a G.1.4, p.66")),
j("Ensaio com água: tampar todas as aberturas, exceto a mais alta; encher até transbordar; manter cheia por 15 minutos; a pressão estática não deve passar de 6 m.c.a.", i("tigre", "46")),
j("Ensaio com ar: tampar todas as entradas e saídas, exceto a de entrada de ar; injetar até 35 kPa (3,5 m.c.a.); manter por 15 minutos sem reintroduzir ar.", i("tigre", "46")),
],
limpeza: [],
manutencao: [
n.caixasEsgoto,
n.sifonada,
n.esgotoReparo,
j("Desobstrução (Anexo F): vara ou arame; bomba de borracha; haste flexível a partir de DN 75; martelo pneumático; raspagem a partir de DN 100; método químico somente com cuidado.", i(m, "Anexo F")),
j("Usar equipamento de proteção individual na manutenção; seguir as inspeções periódicas com roteiro e registrar cada serviço na ficha de manutenção.", i(m, "Anexo F")),
k("Prazo (periodicidade) das inspeções do sistema de esgoto.", "sem prazo na norma (NBR 8160, 4.1.3 e F.4 recomendam inspeção periódica); definir no plano de manutenção (NBR 5674)")
],
uso: [
j("O mau cheiro vem de sifão ou ralo sem fecho hídrico ou de ventilação ausente: manter a água nos sifões e as colunas de ventilação desobstruídas.", i("tigre", "167")),
j("Não lançar produtos químicos corrosivos na limpeza de sifões e caixas.", i("tigre", "165, 166"))
]
},
pluvial: {
nome: "Águas pluviais",
montagem: [
j("Esgoto e águas pluviais são separador absoluto: nenhuma ligação entre os dois sistemas.", i(m, "4.1.3.1")),
j("Tubos e conexões de esgoto série reforçada para os condutores verticais de águas pluviais em obras verticais (o fabricante a declara obrigatória para pluviais).", i("tigre", "136")),
j("Condutores aparentes alinhados com prumo; calhas instaladas respeitando o limite de encaixe marcado no corpo (o PVC dilata ao sol); suportes de calha com espaçamento máximo de 60 cm (calhas do fabricante).", i("tigre", "184")),
j("Ligação entre condutor vertical e tubulação horizontal com conexão de transição própria, não improvisada.", i("tigre", "185"))
],
teste: [
j("Verificar a estanqueidade de todas as juntas das calhas (anel de vedação ausente, torcido, fora de posição ou danificado; encaixe mal executado) e, depois de desobstruir um condutor, conferir com um pouco de água que ela chega à caixa de areia.", i("tigre", "184, 185")),
k("Ensaio de estanqueidade do sistema de águas pluviais segundo a norma.", "o texto da norma de pluviais não consta no acervo")
],
limpeza: [
j("Limpar periodicamente o interior das calhas (folhas e sujeira), sem danificar paredes e vedações; verificar a grelha flexível nos bocais; nos condutores aparentes entupidos, desmontar o trecho e lavar; nos embutidos, desentupir com arame ou haste sem danificar o condutor; nas caixas de areia e de inspeção, retirar a sujeira do fundo.", i("tigre", "185"))
],
manutencao: [
j("Conferir o espaçamento dos suportes e reapertar os frouxos; conferir o prumo dos condutores aparentes.", i("tigre", "184"))
],
uso: [
n.cisternaUso
]
},
incendio: {
nome: "Incêndio (hidrantes e chuveiros automáticos)",
montagem: [
j("Antes de instalar, consultar o Corpo de Bombeiros local: instruções técnicas, materiais, métodos e testes obrigatórios variam por estado e por município (informação genérica do fabricante; este manual não afirma que o projeto atende essas regras).", i("tigre", "190, 191")),
j("Obter a aprovação do projeto e o auto de vistoria (AVCB/CLCB) depois dos testes e vistorias exigidos.", i("tigre", "191")),
j("Lavagem interna da tubulação de hidrantes e mangotinhos antes da aceitação do sistema.", i("nbr13714", "5.10.1"), "hidrantes"),
k("Montagem da tubulação de aço (galvanizado ou preto) para hidrantes e chuveiros: cortes, roscas, soldas, suportes e pintura.", "o acervo não tem manual de montagem do tubo de aço; seguir a norma do tubo e o fabricante")
],
teste: [
j("Chuveiros automáticos: ensaio de estanqueidade a 1.380 kPa por 2 h, conforme o item 10.1.2 da NBR 10897 (informado pelo manual do fabricante); observar as legislações locais complementares.", i("tigre", "191"), "chuveiros"),
j("Hidrantes e mangotinhos, estanqueidade: pressão igual à MAIOR entre 1,5 vez a pressão máxima de trabalho e 1.500 kPa, por 2 h, sem vazamento. A IT 17 do CBMMG (que prevalece em MG) e a NBR 13714 trazem a mesma regra; vale a mais exigente.", i("it17", "5.18.6 (PDF p.16)", "nbr13714", "Anexo C, C.1.2"), "hidrantes"),
j("Hidrantes e mangotinhos, ensaio de funcionamento (aceitação): pressostatos da bomba jockey e da principal, alarmes e partida por gerador; nos 2 pontos mais desfavoráveis, medir com tubo de Pitot, e as pressões nos esguichos e na bomba devem ser iguais ou maiores que as do projeto.", i("nbr13714", "Anexo C, C.1.3 e C.1.3.2"), "hidrantes")
],
limpeza: [],
manutencao: [
j("Chuveiros automáticos (rotina sugerida pelo fabricante): verificação mensal das válvulas de controle; teste hidrostático anual; inspeção visual trimestral dos chuveiros (dano, corrosão, obstrução); limpeza regular de difusores e tubulação.", i("tigre", "204"), "chuveiros"),
j("Algumas regulamentações exigem ensaios periódicos obrigatórios, semestrais, anuais ou só na entrega da obra: registrar inspeções e testes para auditoria e renovação do certificado do Corpo de Bombeiros.", i("tigre", "191")),
j("Hidrantes e mangotinhos, vistoria: no máximo a cada 3 meses, com o questionário da norma.", i("nbr13714", "Anexo C, C.2"), "hidrantes"),
j("Bombas e alarmes: funcionamento quinzenal, por no mínimo 15 min.", i("nbr13714", "Anexo C, nota de C.2.2"), "hidrantes"),
j("Plano de manutenção do sistema de hidrantes e mangotinhos com ciclo de no máximo 1 ano.", i("nbr13714", "Anexo C, C.3.1"), "hidrantes"),
j("Checklist de vistoria — brigada (C.2.1), relatar: a) número de elementos treinados; b) vigias diurnos; c) vigias noturnos; d) bombeiro(s) profissional(ais); e) data do último exercício; f) número de operários residentes próximos ao risco.", i("nbr13714", "Anexo C, C.2.1"), "hidrantes"),
j("Checklist de vistoria — instalação (C.2.2), responder: a) hidrantes e mangotinhos desobstruídos e sinalizados? b) válvulas funcionam? c) engates em condições? d) válvulas de controle seccional abertas? e) válvulas angulares e de abertura rápida fechadas? f) mangueiras acondicionadas e prontas? g) mangueiras e pertences nos abrigos? h) esguichos reguláveis do tipo 1 acoplados? i) abrigos secos e desobstruídos? j) nível da água no máximo? l) cavalete de automatização em condições? m) automatização conforme especificado? Nota: bombas, acessórios e alarmes em funcionamento quinzenalmente, por no mínimo 15 min (os alarmes sonoros podem ser bloqueados depois de ativados).", i("nbr13714", "Anexo C, C.2.2"), "hidrantes"),
j("Plano de manutenção (C.3.2), garantir que: a) válvulas angulares e de abertura rápida abram totalmente e, ao fechar, tenham a vedação verificada (corrosão do corpo); b) válvulas seccionais sejam manobradas sem anormalidade nem vazamento (corpo, castelo, juntas); c) mangueiras sejam inspecionadas, mantidas e acondicionadas conforme a NBR 12779; d) esguichos sejam usados e a manobra verificada; e) abrigos íntegros; f) tubulações pintadas, sem dano, incluindo suportes; g) sinalização conforme especificado; h) dispositivos de controle de pressão verificados; i) instrumentos e medidores verificados; j) interligações elétricas inspecionadas e limpas (oxidação); l) gaxetas de motores e bombas verificadas, reguladas ou substituídas, com lubrificação conforme o fabricante; m) quadros de comando e alarme inspecionados.", i("nbr13714", "Anexo C, C.3.2"), "hidrantes"),
k("Periodicidade de manutenção própria da IT 17.", "a IT 17 carregada na base não traz periodicidade de manutenção; vale a da NBR 13714 como conferência, exemplar próprio pendente")
],
uso: [
k("Instruções ao usuário (sinalização, acesso livre aos hidrantes, treinamento de brigada).", "conforme a IT do Corpo de Bombeiros local — fora do acervo")
]
},
tratamento_fossa: {
nome: "Tratamento de esgoto — fossa, filtro anaeróbio, sumidouro e vala",
montagem: [
j("Fossa séptica totalmente enterrada, só a tampa para fora; com tráfego de veículos leves, laje de fechamento com tampa de inspeção, definida pelo responsável técnico.", i("fxfossa", "19")),
j("O esgoto da cozinha entra na fossa somente depois de passar por pelo menos uma caixa de gordura.", i("fxfossa", "19")),
j("Tubo de descarte de lodo sem curva, redução ou mudança de inclinação (pontos de entupimento, pois o lodo é pastoso).", i("fxfossa", "19")),
j("Leito de secagem: escavação de 0,8 m de altura (1 m sob tráfego, com laje); aterro com mistura de cimento e terra peneirada no traço 1:10, compactado em camadas de 25 cm.", i("fxfossa", "17")),
k("Sumidouro, vala de infiltração, filtro anaeróbio e ETE: sequência de montagem.", "o manual Fortlev da vala de infiltração está no acervo mas ainda não foi extraído para este manual; norma de projeto e execução fora do acervo")
],
teste: [
k("Teste de estanqueidade das unidades de tratamento.", "o manual da fossa não traz o procedimento; norma fora do acervo")
],
limpeza: [
j("Extração do lodo a cada 6 meses (ou com a fossa saturada): abrir o registro de descarga para o leito de secagem, esperar o lodo escuro sair e fechar quando voltar a sair água de cor bege; neutralizar o lodo no leito de secagem conforme o manual; sem leito, usar caminhão limpa-fossa pelo tubo guia.", i("fxfossa", "14, 19")),
j("Destino do lodo: se não for usado na agricultura, enviar a aterro; o destino do efluente tratado é definido pelo órgão ambiental municipal ou estadual.", i("fxfossa", "14, 19"))
],
manutencao: [
j("Manutenção resume-se à extração do lodo, a cada 6 meses.", i("fxfossa", "14"))
],
uso: [
j("Não lançar produtos de limpeza nem desinfetantes diretamente no sistema: prejudicam o processo biológico.", i("fxfossa", "15, 19"))
]
},
tratamento_ete: {
nome: "Tratamento de esgoto — ETE (reator UASB e pós-tratamento)",
montagem: [k("Montagem, partida e operação da ETE (preliminar, reator UASB, pós-tratamento, desinfecção).", "o acervo não tem manual de ETE; a fossa séptica Fortlev não se aplica a este tipo de unidade")],
teste: [k("Teste de estanqueidade e de partida da ETE.", "sem fonte no acervo")],
limpeza: [k("Descarte e manejo do lodo da ETE.", "sem fonte no acervo")],
manutencao: [k("Manutenção e monitoramento da ETE.", "sem fonte no acervo")],
uso: [k("Instruções de operação da ETE.", "sem fonte no acervo")]
},
tratamento_eta: {
nome: "Tratamento de água — ETA (floculador, decantador, filtros)",
montagem: [k("Montagem e operação da ETA (mistura rápida, floculação, decantação, filtração, desinfecção).", "o acervo não tem manual de ETA; a fossa séptica Fortlev não se aplica a este tipo de unidade")],
teste: [k("Teste de estanqueidade e de partida da ETA.", "sem fonte no acervo")],
limpeza: [k("Lavagem dos filtros, descarte de lodo e desinfecção.", "sem fonte no acervo")],
manutencao: [k("Manutenção e controle de qualidade da água tratada.", "sem fonte no acervo")],
uso: [k("Instruções de operação da ETA.", "sem fonte no acervo")]
},
tratamento_outro: {
nome: "Tratamento — tipo de unidade não identificado no resultado",
montagem: [k("Montagem das unidades de tratamento.", "o resultado não diz se é fossa, ETE ou ETA; o manual não escolhe por ele")],
teste: [k("Teste das unidades de tratamento.", "tipo de unidade não identificado")],
limpeza: [], manutencao: [k("Manutenção das unidades de tratamento.", "tipo de unidade não identificado")], uso: []
},
industrial: {
nome: "Fluidos industriais",
montagem: [
k("Montagem de rede de ar comprimido, vapor, condensado, óleo térmico, água gelada ou gás.", "o acervo não tem manual nem norma de montagem de tubulação industrial; seguir as normas do fluido (ASME B31 / ABNT) e o fabricante do tubo e dos acessórios")
],
teste: [k("Teste de pressão da rede industrial.", "sem fonte no acervo")],
limpeza: [],
manutencao: [k("Manutenção periódica da rede industrial.", "sem fonte no acervo")],
uso: [k("Instruções de operação da rede.", "sem fonte no acervo")]
},
climatizacao: {
nome: "Climatização (split, frigorígeno e dreno)",
montagem: [
j("Compatibilizar a capacidade do aparelho com o ambiente antes de instalar, de preferência por cálculo de carga térmica pela NBR 5858 (indicação do fabricante).", i("elgin", "4")),
j("Fixar as tubulações de interligação com suportes; isolar cada linha separadamente com borracha tubular (neoprene) e fita de acabamento; o tubo de dreno vai protegido abaixo dos tubos de conexão; usar \"loops\" ou tubo flexível para evitar ruído de vibração.", i("midea", "12, 17, 21")),
j("Brasagem com nitrogênio circulando, para impedir cavacos e óxido na tubulação; limpar a tubulação do sistema circulando nitrogênio antes do vácuo; raio de dobra mínimo e espessura de parede conforme o manual do modelo (o modelo citado: 100 mm e 0,80 mm).", i("midea", "17, 21")),
j("Dreno por gravidade com declividade contínua e sem sifão logo na saída da evaporadora; o fabricante orienta lançar o dreno na rede pluvial e não na de esgoto — conferir com o projeto de esgoto da obra.", i("midea", "12")),
j("Instalação por empresa qualificada, com preenchimento do controle técnico de instalação do fabricante; alimentação elétrica e aterramento dimensionados pela NBR 5410, por profissional qualificado.", i("elgin", "4"))
],
teste: [
j("Teste de vazamento com nitrogênio seco e regulador de pressão, antes de abrir as válvulas de serviço; verificar soldas e conexões; jamais usar chama, oxigênio, acetileno ou o fluido refrigerante da condensadora.", i("midea", "5, 21", "elgin", "19")),
j("Pressão de teste do modelo — Midea All Easy: máximo 3.792 kPa (550 psig); Elgin HJFC/HJQC: 1,38 MPa (200 psi). Vale a do manual do modelo instalado.", i("midea", "21", "elgin", "19")),
j("Vácuo, com as válvulas de serviço fechadas e vacuômetro: faixa de 33,3 a 66,7 Pa; estabilizar no mínimo 20 min; pressão estabilizada perto de 93,3 Pa indica umidade (quebrar o vácuo com nitrogênio e repetir); pressão que continua subindo indica vazamento. Nunca usar o compressor da unidade para fazer vácuo.", i("midea", "21, 22")),
j("Carga: acima do comprimento de fábrica, adicionar refrigerante por metro conforme a tabela do modelo, pesando em balança; recolher o fluido só com bomba recolhedora.", i("midea", "23"))
],
limpeza: [],
manutencao: [
j("Plano preventivo sugerido pelo fabricante — mensal: limpar grade e filtros de ar, limpar a parte externa da condensadora, verificar a drenagem, eliminar pontos de condensação no isolamento, conferir corrente elétrica; trimestral: limpar a ventoinha e as bandejas de drenagem, verificar serpentinas e filtros; semestral: testar capacitores, verificar vazamento de refrigerante, medir tensão, corrente, temperaturas de insuflamento e retorno e pressão de sucção; anual: limpar e higienizar evaporador e bandeja, medir isolação elétrica do compressor e do motor, substituir isolamentos danificados. Preencher relatório com cópia ao cliente.", i("elgin", "24")),
j("O fabricante exige manutenção preventiva mensal, trimestral, semestral e anual, preferencialmente pelo posto autorizado, sob pena de perda da garantia.", i("elgin", "22")),
k("PMOC — Plano de Manutenção, Operação e Controle (Lei 13.589/2018): alcance, responsável técnico e ART, periodicidades e parâmetros de qualidade do ar interior.", "o texto da lei e o do regulamento técnico não constam no acervo; a lei trata de ambientes climatizados de uso público e coletivo; conferir o enquadramento da obra")
],
uso: [
j("Orientar o cliente sobre o uso do aparelho e do controle remoto e sobre a limpeza dos filtros de ar.", i("elgin", "22")),
j("Avaliação parcial do rendimento: com o aparelho em velocidade média, o diferencial entre a temperatura de retorno e a de insuflamento deve ficar entre 10 e 15 °C (medir com termômetro de ao menos 4 sensores e tirar a média).", i("elgin", "22"))
]
}
};
function p(Q, R) {
return [
j("Junta soldável (sem o anel de borracha): cortar o tubo no esquadro e chanfrar a ponta; lixar a ponta e a bolsa; limpar com a solução preparadora; passar o adesivo na bolsa e depois na ponta; encaixar até o fundo, sem torcer, e tirar o excesso com um pano. Acima de DN 75, adesivo de PVC vermelho.", i(Q, "3")),
j("Depois da última junta soldada, aguardar 12 h para o teste; com o adesivo de grandes diâmetros, 24 h.", i(Q, "3")),
j("Junta com anel: limpar a ponta e a bolsa; marcar na ponta a profundidade da bolsa (DN 50, 46 mm; 75, 52 mm; 100, 59 mm; 150, 71 mm" + (R ? "; 200, 83 mm" : "") + "); encaixar o anel na canaleta; passar a pasta lubrificante na ponta e na parte visível do anel; empurrar até o fundo e recuar 1 cm, que é a folga da dilatação.", i(Q, "4")),
j("Pasta lubrificante por junta: DN 50, 12 g; 75, 15 g; 100, 20 g; 150, 30 g" + (R ? "; 200, 40 g" : "") + ".", i(Q, "4")),
j("Distância máxima entre abraçadeiras, na horizontal e na vertical: DN 40, 0,80 e 1,20 m; 50, 1,00 e 1,50 m; 75, 1,50 e 2,00 m; 100, 1,80 e 2,50 m; 150, 2,30 e 2,50 m; 200, 2,50 e 2,50 m. A abraçadeira fica no tubo, perto da bolsa e nunca sobre ela.", i(Q, "5")),
j("Tubo enterrado: fundo da vala firme, sem pedra nem entulho, com a declividade do projeto e berço de 15 cm de areia ou solo fino; vala 30 cm mais larga que o tubo; acima de 1,25 m de profundidade, escorar.", i(Q, "5")),
j("Terra sobre o tubo enterrado: 0,30 m dentro do lote; 0,60 m no passeio; 0,80 m com veículo leve; 1,20 m com tráfego pesado; 1,50 m sob ferrovia. Reaterro em camadas de 10 a 15 cm, sem pedra, compactando dos lados e não em cima do tubo. Não envolver o tubo direto em concreto.", i(Q, Q === "ftsn" ? "5, 6" : "6"))
];
}
var q = {
pvc_soldavel: { nome: "PVC soldável (marrom)", itens: [
j("Preparar a junta: lixar a ponta e a bolsa com lixa d'água nº 100, limpar com a solução preparadora, passar o adesivo, encaixar de uma vez e dar 1/4 de volta até a posição definitiva; tirar o excesso de adesivo.", i("tgcat", "10-11 (folha 6 do PDF)")),
j("Junta soldável com solução preparadora e adesivo plástico próprios; consumo por junta conforme o DN (tabela do fabricante); a partir de DN 60 nas linhas soldável e PBS, usar o adesivo CPVC (vermelho) no lugar do adesivo plástico comum.", i("tigre", "90, 91, 92")),
j("Aguardar 12 h depois da última junta para o teste de pressão; com o adesivo de grandes diâmetros, 24 h. Vazou: refazer o trecho e aguardar novo período de cura.", i("tgcat", "10-11 (folha 6 do PDF)", "ftaf", "4", "tigre", "96")),
j("Junta com rosca (adaptador, luva ou joelho com bucha de latão, registro): conferir se as duas roscas são do mesmo padrão, passar fita veda-rosca no sentido horário e apertar com as mãos, sem ferramenta. Nunca passar adesivo na rosca nem trava química, que trinca o plástico com o tempo.", i("ftaf", "4", "tgcat", "16-17 (folha 9 do PDF)"), "rosca"),
j("Tubo aparente na vertical: um suporte a cada 2,0 m. Em toda mudança de direção, dois suportes, um antes e um depois, sem prender a conexão. A abraçadeira com borracha deixa o tubo trabalhar e segura o ruído.", i("ftaf", "4"))
], uso: [
j("Tubo furado: fechar o registro, cortar o trecho e tirar as rebarbas; cortar um pedaço de tubo do mesmo tamanho, pôr nele duas luvas de correr com pasta lubrificante, encaixar no lugar e deslizar as luvas até cobrir os dois cortes; abrir o registro e conferir se não vaza.", i("ftaf", "5"))
] },
ppr: { nome: "PPR (polipropileno)", itens: [
j("Termofusão: limpar o termofusor com álcool; cortar o tubo perpendicularmente com a tesoura da bitola e eliminar as rebarbas; limpar ponta e bolsa; marcar no tubo a profundidade da bolsa; com o termofusor a 260 °C (leva 5 a 7 min para atingir), introduzir tubo e conexão ao mesmo tempo nos bocais, retirar juntos após o tempo da bitola e encaixar de imediato, dentro do intervalo de acoplamento.", i("ppr", "4, 5")),
j("Tempos por DN (aquecimento / intervalo / resfriamento): DN 20 — 5 s / 4 s / 2 min; 25 — 7 s / 4 s / 2 min; 32 — 8 s / 6 s / 4 min; 40 — 12 s / 6 s / 4 min; 50 — 18 s / 6 s / 4 min; 63 — 24 s / 8 s / 6 min; 75 — 30 s / 8 s / 6 min; 90 — 40 s / 8 s / 6 min; 110 — 50 s / 10 s / 8 min. Profundidade da bolsa: 15,0 · 16,5 · 18,5 · 21,0 · 24,0 · 28,0 · 31,5 · 36,0 · 42,0 mm, respectivamente.", i("ppr", "4, 5")),
j("A água pode ser liberada logo após a termofusão da última junta do trecho, sem tempo de cura. Circular água para tirar rebarbas e liberar lentamente para eliminar o ar antes do teste de pressão.", i("ppr", "5")),
j("Junta roscável: fita veda-rosca no sentido horário; evitar travas químicas, que podem causar fissuras por tensão (stress cracking). Empilhar os tubos até 1,0 m, ao abrigo do sol e da chuva.", i("ppr", "5")),
j("Tubo embutido: prender com massa forte de cimento de cura rápida nos joelhos, nos tês e a cada 50 cm, e depois fechar o rasgo (em parede fina, também com massa forte). Água quente e água fria no mesmo rasgo ficam afastadas pelo menos um diâmetro externo do tubo.", i("pprm", "56")),
j("Distância máxima entre apoios na horizontal, com água a 20, 60 e 80 °C (tubo PN 20; o PN 25 admite distância igual ou maior): DN 20, 60, 45 e 40 cm; 25, 70, 50 e 40 cm; 32, 80, 60 e 50 cm; 40, 100, 70 e 60 cm; 50, 110, 80 e 70 cm; 63, 130, 95 e 80 cm; 75, 150, 100 e 90 cm; 90, 165, 120 e 100 cm; 110, 240, 175 e 120 cm.", i("pprm", "47, Tabela 23"))
], uso: [
j("Reparo em lugar de difícil acesso, com luva de eletrofusão: cortar o tubo no esquadro, limpar a luva, marcar a medida da bolsa nas pontas, encaixar e ligar o eletrofusor. Não mexer na junta por 5 min e esperar 2 h depois da última antes de pôr a rede sob pressão.", i("pprm", "37"))
] },
cpvc: { nome: "CPVC", itens: [
j("Junta soldável: cortar o tubo perpendicularmente, remover rebarbas e fazer leve chanfro de aproximadamente 10° a 15°; limpar tubo e bolsa; marcar a profundidade da bolsa; conferir a interferência (a ponta deve ocupar de 1/3 a 2/3 do comprimento de soldagem).", i("cpvc", "4, 5")),
j("DN 15 a 54: adesivo CPVC em camada uniforme na ponta do tubo e na bolsa (consumo médio por junta: DN 15 — 2,0 g; 22 — 3,0; 28 — 4,0; 35 — 4,5; 42 — 5,0; 54 — 5,5); encaixar até o fundo, dar 1/4 de volta e pressionar cerca de 30 s; limpar o excesso; deve ficar um cordão de solda completo — interrompido, refazer a junta. Conferir a validade do adesivo.", i("cpvc", "4, 5")),
j("Aguardar 24 h depois da última junta antes de pôr a rede sob pressão.", i("cpvcm", "28")),
j("Linha Aquatherm, da Tigre: não lixar nem passar solução preparadora.", i("tgcat", "24-25 (folha 13 do PDF)")),
j("Transição para peça metálica (registro, misturador, aquecedor): limpar as roscas, passar de 5 a 8 voltas de fita veda-rosca no sentido horário e apertar com a mão; não deixar sobra de fita na ponta, que atrapalha a passagem da água.", i("cpvcm", "29"), "rosca"),
j("Distância máxima entre apoios na horizontal, com água a 20, 60 e 80 °C: DN 15, 1,2, 1,1 e 0,9 m; 22, 1,5, 1,2 e 0,9 m; 28, 1,7, 1,4 e 0,9 m; 35, 1,8, 1,5 e 1,2 m; 42, 2,0, 1,7 e 1,2 m; 54, 2,3, 2,0 e 1,2 m; 73, 2,4, 2,0 e 1,2 m; 89, 2,4, 2,1 e 1,2 m; 114, 2,7, 2,3 e 1,4 m. Na vertical, 2,0 m.", i("cpvcm", "33")),
j("Só um dos apoios prende o tubo; os outros deixam o tubo correr com a dilatação. O registro tem apoio próprio.", i("cpvcm", "33"))
], uso: [
j("Montado e usado conforme o manual do fabricante, o CPVC não pede manutenção de rotina.", i("cpvcm", "30")),
j("Tubo furado: fechar o registro, cortar o trecho no esquadro, tirar as rebarbas e limpar; pôr duas luvas de correr com pasta lubrificante no pedaço novo e deslizar as luvas sobre os dois cortes.", i("cpvcm", "30"))
] },
pvc_esgoto: { nome: "PVC esgoto série normal", itens: [
j("Série normal: água de regime não contínuo até 45 °C; juntas elásticas com pasta lubrificante, soldáveis com solução limpadora e adesivo.", i("tigre", "135"))
].concat(p("ftsn", true)) },
pvc_serie_r: { nome: "PVC série reforçada (R)", itens: [
j("Série reforçada: água de regime não contínuo até 75 °C; juntas elásticas com a ponta chanfrada e pasta lubrificante em ambas as extremidades.", i("tigre", "136"))
].concat(p("ftsr", false)) },
cobre_frigorigeno: { nome: "Cobre para refrigeração", itens: [
j("Brasagem com nitrogênio; raio de dobra e espessura de parede conforme o manual do modelo; isolar cada linha separadamente (a linha frigorígena é sempre isolada).", i("midea", "17, 21"))
] }
};
var r = "o acervo não tem manual de montagem deste tubo";
var s = { agua_fria: "agua_fria", agua_quente: "agua_quente", esgoto: "esgoto", pluvial: "pluvial", incendio: "incendio", tratamento: "tratamento", industrial: "industrial" };
var t = ["agua_fria", "agua_quente", "esgoto", "pluvial", "incendio", "tratamento", "industrial", "climatizacao"];
var u = { fossa: "tratamento_fossa", ete: "tratamento_ete", eta: "tratamento_eta", outro: "tratamento_outro" };
var v = [["montagem", "Sequência de montagem"], ["materiais", "Cuidados de instalação por material"], ["teste", "Teste de estanqueidade e de pressão"],
["limpeza", "Limpeza e desinfecção"], ["manutencao", "Manutenção periódica"], ["uso", "Uso correto"]];
function w(Q) {
var R = c(Q.tipo || Q.sistema).toLowerCase();
if (R === "fossa" || R === "ete" || R === "eta") return R;
var S = d(Q.unidades).map(function (U) { return c(U && U.tipo); });
function T(U) { return S.indexOf(U) >= 0; }
if (T("uasb") || T("preliminar") || T("pos_tratamento")) return "ete";
if (T("mistura_rapida") || T("floculador") || T("decantador") || T("filtro_rapido")) return "eta";
if (T("tanque_septico") || T("filtro_anaerobio") || T("sumidouro") || T("vala")) return "fossa";
return "outro";
}
function x(Q, R) {
var S = Q && typeof Q === "object" ? Q : {}, T = S.sistemas && typeof S.sistemas === "object" ? S.sistemas : {}, U = [];
t.forEach(function (V) {
if (V === "climatizacao") { if ((R && R.clima) || S.clima || T.climatizacao) U.push(V); return; }
if (T[V] && typeof T[V] === "object") U.push(V === "tratamento" ? u[w(T[V])] : V);
});
return U;
}
function y(Q, R) {
var S = b("BimInst", "biminst.js"), T = S ? S.SISTEMAS : {}, U = (R && R.materiais) || {}, V = [], W = {};
var X = { agua_fria: ["agua_fria"], agua_quente: ["agua_quente"], esgoto: ["esgoto", "ventilacao"], pluvial: ["pluvial"], incendio: ["incendio"], industrial: ["industrial"], climatizacao: ["frigorigeno", "dreno"] };
d(X[Q]).forEach(function (Y) {
var Z = U[Y] || (T[Y] && T[Y].material) || null;
if (Z && !W[Z]) { W[Z] = 1; V.push({ sistema: Y, material: Z }); }
});
return V;
}
function z() { return b("HidManualPecas", "hidmanualpecas.js"); }
function A(Q, R) { var S = z(); return S && R ? S.doSistema(Q, R.pecas) : []; }
var B = { azul: "#00406A", falha: "#a3352b", cinza: "#555", areia: "#A89868" };
function C(Q) {
return d(Q).map(function (R) {
var S = h[R.id];
return e(S ? S.doc : R.id) + (R.pag ? (/^(nbr|it17)/.test(R.id) ? (/^(seção|anexo|tabela|figura)/i.test(c(R.pag)) ? ", " : ", item ") : ", p. ") + e(R.pag) : "");
}).join("; ");
}
function D(Q, R) {
if (Q.pend) {
R.pend.push({ texto: Q.t, motivo: Q.pend });
return '<li style="color:' + B.falha + '"><b>PENDENTE</b> — ' + e(Q.t) + ' <i>(' + e(Q.pend) + ")</i></li>";
}
d(Q.f).forEach(function (S) { R.fontes[S.id] = 1; });
return "<li>" + e(Q.t) + (d(Q.f).length ? ' <span style="color:' + B.cinza + ';font-size:.85em">[' + C(Q.f) + "]</span>" : "") + "</li>";
}
function E(Q, R, S) { var T = d(Q).filter(function (U) { return !U.se || (S && S[U.se]); }); return T.length ? "<ul>" + T.map(function (U) { return D(U, R); }).join("") + "</ul>" : "<p><i>Não se aplica a este sistema.</i></p>"; }
var F = {
agua: function (Q, R) { return "☐ Ensaio com água (" + Q.item + "), depois da inspeção final e antes de instalar os aparelhos (em alternativa ao ensaio com ar): " + Q.procedimento + "; manter por " + R.dur + " min, com " + Q.pressao_regra + " " + R.p + " kPa. Critério: " + Q.criterio + "."; },
ar: function (Q, R) { return "☐ Ensaio com ar (" + Q.item + "), depois da inspeção final e antes de instalar os aparelhos (em alternativa ao ensaio com água): " + Q.procedimento + "; " + Q.pressao_regra + " " + R.p + " kPa por " + R.dur + " min, sem reposição de ar. Critério: " + Q.criterio + "."; },
fumaca: function (Q, R) { return "☐ Ensaio final com fumaça (" + Q.item + "), depois de instalados os aparelhos: fechos hídricos cheios — " + Q.procedimento + "; " + Q.pressao_regra + " " + R.p + " kPa por " + R.dur + " min. Critério: " + Q.criterio + "."; }
};
function G(Q) { return c(Q).replace(".", ","); }
function H(Q) {
var R = (Q && Q.normas) || b("HidNormas", "hidnormas.js"), S = [], T = null;
try { if (R && R.linhas) S = d(R.linhas("es8160.ensaios_recebimento")); if (R && R.tabela) T = R.tabela("es8160.ensaios_recebimento"); } catch (V) { S = []; }
if (!S.length) { return [k("Ensaios de recebimento do esgoto (NBR 8160, Anexo G).", "a tabela es8160.ensaios_recebimento não carregou do HidNormas")]; }
var U = T && T.fonte ? (/p\.\s*\d+/.exec(c(T.fonte.pagina)) || [""])[0] : "";
return S.filter(function (V) { return F[V.ensaio]; }).map(function (V) {
return j(F[V.ensaio](V, { p: G(V.pressao_kPa), dur: G(V.duracao_min) }), i(m, "Anexo G, " + V.item + (U ? ", " + U : "")));
});
}
function I(Q, R) {
if (Q !== "pluvial") return [];
var S = (R && R.normas) || b("HidNormas", "hidnormas.js"), T = [], U = null;
try { if (S && S.linhas) T = d(S.linhas("ch.frequencia_manutencao")); if (S && S.tabela) U = S.tabela("ch.frequencia_manutencao"); } catch (X) { T = []; }
if (!T.length) return [k("Frequência de manutenção do sistema de aproveitamento de água de chuva.", "a tabela ch.frequencia_manutencao não carregou do HidNormas")];
var V = U ? c(U.norma) + (U.edicao ? ":" + c(U.edicao) : "") : "";
var W = U && U.fonte && U.fonte.tipo ? c(U.fonte.tipo) : "";
return [j("Se houver aproveitamento de água de chuva (tabela do HidNormas" + (V ? ", " + V : "") + (W ? ", fonte " + W : "") + "): " +
T.map(function (X) { return c(X.componente) + " — " + c(X.frequencia); }).join("; ") + ".", i("hidnormas", "ch.frequencia_manutencao"))];
}
function J(Q, R) {
R = R || {};
var S = x(Q, R), T = { pend: [], fontes: {} }, U = [];
var V = Q && Q.sistemas ? Q.sistemas : {}, W = V.incendio && V.incendio.chuveiros;
var X = { chuveiros: !!(W && W.exigido === true), hidrantes: !!(V.incendio && V.incendio.hidrantes && V.incendio.hidrantes.exigido === true), rosca: true };
if (d(R.pecas).length && !z()) U.push("as instruções por peça não carregaram (js/hidmanualpecas.js): o manual saiu só com as do sistema e do tubo");
var Y = !!(Q && Q.ok === true);
if (!S.length) return { ok: false, titulo: "Manual de execução e uso", html: "", sistemas: [], pendencias: [], fontes: [], avisos: ["sem sistema no resultado: não há manual a gerar"] };
var Z = R.obra || {}, _ = R.documento || {}, $ = R.responsavel || {};
function aa(ea, fa) { return ea ? e(ea) : '<span style="color:' + B.falha + '">[' + e(fa) + "]</span>"; }
var ba = '<article style="font-family:Arial,Helvetica,sans-serif;color:#222;line-height:1.45;max-width:900px;margin:0 auto">';
ba += '<h1 style="color:' + B.azul + ';border-bottom:3px solid ' + B.areia + '">Manual de execução e de uso — instalações hidrossanitárias e climatização</h1>';
ba += "<p><b>Obra:</b> " + aa(Z.nome, "OBRA") + " · <b>Endereço:</b> " + aa(Z.endereco, "ENDEREÇO") + " · <b>Documento:</b> " + aa(_.numero, "Nº DO DOCUMENTO") +
" · <b>Revisão:</b> " + aa(_.revisao, "REV") + " · <b>Data:</b> " + aa(_.data, "DATA") + "<br><b>Responsável técnico:</b> " + aa($.nome, "RESPONSÁVEL TÉCNICO") + " · <b>CREA/CAU:</b> " + aa($.crea, "REGISTRO") + "</p>";
ba += '<p style="font-size:.9em;color:' + B.cinza + '">Cada instrução cita o documento e a página de onde veio. Instrução de <b>fabricante</b> vale para o produto dele e não substitui a norma; ' +
'o que o acervo não cobre aparece em vermelho como <b style="color:' + B.falha + '">PENDENTE</b>, com o motivo. Nenhum valor de norma é digitado neste manual.</p>';
if (!Y) ba += '<p style="color:' + B.falha + '"><b>Situação do cálculo: não concluído como "atende"</b> (pendência ou reprovação no resultado). Este manual traz procedimentos de execução e de uso; <b>não afirma conformidade</b> do projeto com norma nem com o Corpo de Bombeiros.</p>';
if (V.incendio && !X.chuveiros) ba += "<p><i>Chuveiros automáticos: não exigidos pelo cálculo deste resultado; as instruções de chuveiros foram omitidas.</i></p>";
ba += "<h2>Sistemas deste manual</h2><ul>" + S.map(function (ea) { return "<li>" + e(o[ea].nome) + "</li>"; }).join("") + "</ul>";
S.forEach(function (ea, fa) {
var ga = o[ea];
ba += '<section><h2 style="color:' + B.azul + '">' + (fa + 1) + ". " + e(ga.nome) + "</h2>";
v.forEach(function (ha) {
ba += "<h3>" + e(ha[1]) + "</h3>";
if (ha[0] === "materiais") {
var ia = y(ea, R), ja = false;
ia.forEach(function (la) {
var ma = q[la.material];
ba += "<p><b>" + e(ma ? ma.nome : la.material) + "</b> <span style=\"color:" + B.cinza + '">(sistema ' + e(la.sistema) + ")</span></p>";
if (ma) ba += E(ma.itens, T, X);
else ba += E([k("Montagem do tubo " + la.material + ".", r)], T, X);
ja = true;
});
if (!ja) ba += "<p><i>Sem material definido.</i></p>";
A(ea, R).forEach(function (la) { if (la.igualA || la.montagem.length) ba += "<p><b>" + e(la.nome) + "</b>" + (la.igualA ? ": montar como a peça “" + e(la.igualA) + "”, acima." : "") + "</p>" + (la.igualA ? "" : E(la.montagem, T, X)); });
return;
}
var ka = ga[ha[0]] || [];
if (ha[0] === "manutencao") ka = ka.concat(I(ea, R));
if (ha[0] === "teste" && ea === "esgoto") ka = ka.concat(H(R));
if (ha[0] === "uso") { y(ea, R).forEach(function (la) { ka = ka.concat(d((q[la.material] || {}).uso)); }); A(ea, R).forEach(function (la) { ka = ka.concat(la.uso); }); }
ba += E(ka, T, X);
});
ba += "</section>";
});
var ca = b("HidPecas", "./hidpecas.js");
if (d(R && R.pecas).length && ca && ca.htmlCatalogo) ba += "<h2>Peças especificadas</h2><p>Cada peça com a imagem da própria geometria do modelo, o código do fabricante, a composição SINAPI e a norma do produto (quando o catálogo a imprime).</p>" +
"<style>.catalogo-man td,.catalogo-man th{border-bottom:1px solid #d6dde4;padding:4px 6px;font-size:.88em;vertical-align:middle}.catalogo-man img.peca-ico{width:56px;height:56px;object-fit:contain}.catalogo-man .pend{color:#9a5b12}</style>" +
ca.htmlCatalogo(d(R.pecas).filter(function (ea) { return ea.classe !== "montagem"; }), R.icones, { classe: "catalogo-man", lado: 56 }) +
(d(R.pecas).some(function (ea) { return ea.classe === "montagem"; }) ? "<h3>Materiais de montagem e ferramentas</h3><ul>" + d(R.pecas).filter(function (ea) { return ea.classe === "montagem"; }).map(function (ea) { return "<li>" + e(ea.descricao) + ": " + e(String(ea.quantidade).replace(".", ",") + " " + ea.unidade) + "</li>"; }).join("") + "</ul>" : "");
var da = Object.keys(T.fontes);
ba += "<h2>Fontes consultadas</h2><table style=\"border-collapse:collapse;font-size:.9em\"><tr><th style=\"text-align:left;border-bottom:1px solid #999\">Documento</th><th style=\"text-align:left;border-bottom:1px solid #999\">Tipo</th><th style=\"text-align:left;border-bottom:1px solid #999\">Arquivo</th></tr>" +
da.map(function (ea) { var fa = h[ea]; return "<tr><td style=\"padding:2px 8px\">" + e(fa.doc) + "</td><td style=\"padding:2px 8px\">" + e(fa.tipo) + "</td><td style=\"padding:2px 8px\">" + e(fa.arq) + "</td></tr>"; }).join("") + "</table>";
ba += '<h2 style="color:' + B.falha + '">Pendências (' + T.pend.length + ")</h2>" + (T.pend.length ? "<ol>" + T.pend.map(function (ea) { return "<li>" + e(ea.texto) + " <i>(" + e(ea.motivo) + ")</i></li>"; }).join("") + "</ol>" : "<p>Nenhuma.</p>");
ba += "</article>";
if (/\b(undefined|NaN|null)\b/.test(ba.replace(/<[^>]+>/g, " "))) U.push("o texto gerado tem valor indefinido: defeito do manual");
return { ok: true, titulo: "Manual de execução e de uso", html: ba, sistemas: S.slice(), pendencias: T.pend, fontes: da, avisos: U };
}
function K(Q, R) { return J(Q, R).html; }
var L = {
agua_fria: [
j("Juntas soldáveis: solução limpadora (preparadora) e adesivo para PVC, da mesma linha do tubo.", i("tigre", "135, 136")),
j("Quantidade de adesivo e de solução preparadora por bitola: tabela de consumo do fabricante, pela contagem de juntas da obra.", i("tigre", "157"))
],
agua_quente: [
j("PPR: termofusor com as matrizes da bitola, aquecido ao ponto de fusão do material (260 °C); ler o manual do termofusor antes de usar.", i("tigre", "108")),
j("CPVC: união com o adesivo da linha, sem ferramenta de solda.", i("tigre", "105"))
],
esgoto: [
j("Junta elástica: pasta lubrificante no interior da bolsa e na ponta do tubo, com a ponta chanfrada. Junta soldável: solução limpadora e adesivo para PVC.", i("tigre", "135, 136")),
j("Quantidade de pasta lubrificante por junta e por diâmetro: tabela de consumo do fabricante.", i("tigre", "158")),
j("Nunca aplicar adesivo na junta elástica nem pasta lubrificante direto na virola: o anel se desloca ao entrar a ponta e a junta vaza.", i("tigre", "165"))
],
pluvial: [k("Ferramentas e insumos da rede pluvial.", "o acervo não lista ferramentas próprias da rede pluvial; seguir as do material escolhido (seção de cuidados por material)")],
incendio: [k("Ferramentas da rede de incêndio em aço.", "o acervo não tem manual de montagem do tubo de aço")],
tratamento_fossa: [k("Ferramentas da instalação da fossa, do filtro e do sumidouro.", "o manual do fabricante não traz a lista de ferramentas")],
tratamento_ete: [k("Ferramentas da ETE.", "sem fonte no acervo")],
tratamento_eta: [k("Ferramentas da ETA.", "sem fonte no acervo")],
tratamento_outro: [],
industrial: [k("Ferramentas da rede industrial.", "sem fonte no acervo")],
climatizacao: [
j("Ferramentas indicadas pelo fabricante: bomba de vácuo, conjunto manifold, cortador e curvador de tubos, flangeador, torquímetro, chaves Phillips, de fenda, Allen, de porca (duas) e de bornes, multímetro ou alicate amperímetro, vacuômetro, serra-copo para alvenaria e serra de metal, parafusadeira, furadeira e brocas, régua de nível, fitas isolante, veda-rosca e vinílica, trena, alicates, talhadeira e martelo, óleo refrigerante, maçarico (máquinas grandes), cilindro de refrigerante e cilindro de nitrogênio com regulador.", i("midea", "7")),
j("Depois de cortar o tubo de cobre, rebarbar as pontas com a ferramenta própria (rebarba no circuito danifica o compressor) e tampar o tubo flangeado até a ligação.", i("midea", "19"))
]
};
var M = {
esgoto: [
j("Caixas de gordura e de inspeção: limpar sem ferramenta de aresta cortante e sem produto químico (reage com o PVC); usar só água, sabão neutro, pano, balde e esponja.", i("tigre", "165")),
j("Caixa sifonada: bem instalada, não exige manutenção corretiva; no entupimento, retirar a grelha, a cesta de limpeza e o sifão e limpar à mão. Ralo com saída articulada: retirar a grelha e a cesta pela lingueta e lavar com água.", i("tigre", "166, 167")),
j("Mau cheiro: caixas e ralos sifonados e sifões guardam um volume de água (fecho hídrico) que barra os gases; a ventilação do esgoto expulsa os gases e evita o vácuo que esvazia os sifões. Não retirar sifões nem tampar a ventilação.", i("tigre", "167"))
],
tratamento_fossa: [
j("Não lançar restos de alimentos na fossa; o esgoto da cozinha passa antes pela caixa de gordura.", i("fxfossa", "7, 15")),
j("Não jogar no vaso sanitário material não degradável, como absorventes e embalagens plásticas; evitar lançar produtos de limpeza e desinfetantes, que prejudicam o tratamento; não usar desinfetante, detergente ou desodorizador nos vasos sanitários.", i("fxfossa", "15")),
j("Não lançar na fossa nenhum produto químico ou biológico: para o tratamento começar basta o esgoto.", i("fxfossa", "7"))
]
};
function N(Q) {
if (Q.pend) return { texto: Q.t, pend: Q.pend, fontes: [] };
return { texto: Q.t, fontes: d(Q.f).map(function (R) { var S = h[R.id] || {}; return { id: R.id, doc: S.doc || R.id, pag: R.pag, tipo: S.tipo || "", url: S.url || "", ref: C([R]) }; }) };
}
function O(Q, R) {
R = R || {};
var S = x(Q, R), T = Q && Q.sistemas ? Q.sistemas : {}, U = T.incendio && T.incendio.chuveiros;
var V = { chuveiros: !!(U && U.exigido === true), hidrantes: !!(T.incendio && T.incendio.hidrantes && T.incendio.hidrantes.exigido === true), rosca: true };
function W(Y) { return d(Y).filter(function (Z) { return !Z.se || V[Z.se]; }).map(N); }
var X = S.map(function (Y) {
var Z = o[Y];
var _ = v.filter(function (ba) { return ba[0] !== "materiais"; }).map(function (ba) {
var ca = Z[ba[0]] || [];
if (ba[0] === "manutencao") ca = ca.concat(I(Y, R));
if (ba[0] === "teste" && Y === "esgoto") ca = ca.concat(H(R));
return { id: ba[0], titulo: ba[1], itens: W(ca) };
});
var $ = y(Y, R).map(function (ba) {
var ca = q[ba.material];
return { sistema: ba.sistema, material: ba.material, nome: ca ? ca.nome : ba.material, uso: W(ca && ca.uso), itens: ca ? W(ca.itens) : [N(k("Montagem do tubo " + ba.material + ".", r))] };
});
var aa = A(Y, R).map(function (ba) { return { id: ba.id, nome: ba.nome, itens: ba.itens, igualA: ba.igualA, montagem: W(ba.montagem), uso: W(ba.uso) }; });
return { chave: Y, nome: Z.nome, secoes: _, materiais: $, pecas: aa, ferramentas: W(L[Y]), proprietario: W(M[Y]) };
});
return { sistemas: X, cond: V, conforme: !!(Q && Q.ok === true), semPecas: !!(d(R.pecas).length && !z()) };
}
var P = { VERSAO: 1, gerar: J, html: K, partes: O, presentes: x, FONTES: h, MANUAL: o, MATERIAL: q, FERRAMENTAS: L, PROPRIETARIO: M, COMUM: n, MATERIAL_SEM_FONTE: r,
Item: j, Pend: k, F: i, itemDados: N, ORDEM: t, SECOES: v };
a.HidManual = P;
if (typeof module !== "undefined" && module.exports) module.exports = P;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
