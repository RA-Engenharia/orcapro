/*RA:71c85196588eb9469f330b4a74a05548:ec4b37ed831624cd16e4b4e2d323d48e*/
(function (a) {
"use strict";
function b(ua) { return Object.prototype.toString.call(ua) === "[object Array]" ? ua : []; }
function c(ua) { return ua == null ? "" : String(ua); }
function d(ua) { return c(ua).replace(/[&<>"']/g, function (va) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[va]; }); }
function e() { return a.BimRibbon || null; }
function f() { return a.BimShell || null; }
function g() { return a.BimCmd || null; }
function h() { return a.BIM || null; }
function i() { return a.BimSelInst || null; }
function j() { return a.document || null; }
function k(ua) { try { var va = f(); if (va && va.status) va.status(ua); } catch (wa) {} }
function l(ua, va) { try { if (a.UI && a.UI.toast) a.UI.toast(ua, va || "info"); } catch (wa) {} }
function m(ua) { try { return a.localStorage ? a.localStorage.getItem(ua) : null; } catch (va) { return null; } }
function n(ua, va) { try { if (a.localStorage) { if (va == null) a.localStorage.removeItem(ua); else a.localStorage.setItem(ua, va); } } catch (wa) {} }
function o(ua, va, wa) {
va = !va || va < 20 ? 16 : (va > 28 ? 32 : 24);
if (a.IconesBim && a.IconesBim.get) { var xa = a.IconesBim.get(ua, va || 15, wa); if (xa) return xa; }
try { if (a.Icones && a.Icones.get) { var ya = a.Icones.get(ua, va || 15); if (ya) return ya; } } catch (Aa) {}
var za = va || 15;
return '<svg viewBox="0 0 16 16" width="' + za + '" height="' + za + '" fill="none" stroke="currentColor" aria-hidden="true"><path stroke-width="1" d="M2.5 2.5h11v11h-11z"/></svg>';
}
function p() { return a.Gestao || null; }
function q() { try { return !!(a.BimPrevia && a.BimPrevia.hidro && a.BimPrevia.hidro()); } catch (ua) { return false; } }
function r(ua) { return Math.round(ua * 10000) / 10000; }
function s(ua, va) { var wa = va.x - ua.x, xa = va.y - ua.y, ya = va.z - ua.z; return Math.sqrt(wa * wa + xa * xa + ya * ya); }
function t(ua) { return { x: ua.x, y: ua.y, z: ua.z }; }
var u = 0.02;
var v = ["arquivo", "arquitetura", "estrutura", "metalica", "instalacoes", "eletrica", "inserir", "anotar", "detalhar", "analisar", "massa-terreno",
"cobertura", "alvenaria", "acabamentos", "marcenaria", "volume", "infraestrutura", "icamento", "quantitativos", "vista", "exibir", "folhas", "gerenciar", "modificar"];
function w(ua, va, wa, xa, ya) {
var za = { id: ua, rotulo: va, icone: wa, dica: xa };
if (ya) for (var Aa in ya) if (ya.hasOwnProperty(Aa)) za[Aa] = ya[Aa];
return za;
}
var x = [
w("fx-modificar", "Modificar", "desSelecionarParedes", "Solta a ferramenta em uso e volta a selecionar: clique seleciona, Ctrl+clique soma, arrastar faz janela.", { grande: true }),
w("fx-propriedades", "Propriedades", "ajustes", "Mostra ou esconde a janela Propriedades: com seleção, os parâmetros dela; sem seleção, os da vista."),
w("fx-filtro-selecao", "Filtro", "categorias", "Filtro de seleção: com vários elementos selecionados, marque as categorias que ficam (ex.: só os tubos de uma janela que pegou paredes e louças)."),
w("fx-copiar-area", "Copiar", "copiar", "Copia os elementos selecionados para a área de transferência. Colar pede o ponto base e o destino."),
w("fx-colar", "Colar", "importar", "Cola o que foi copiado: os elementos ficam selecionados e a ferramenta Copiar pede o ponto base e o destino — dá para colar várias vezes."),
w("fx-colar-alinhado", "Colar alinhado", "niveis", "Cola o grupo copiado alinhado aos níveis escolhidos, na mesma posição em planta (crie o grupo antes: Modificar › Criar › Criar grupo)."),
w("fx-excluir", "Excluir", "lixeira", "Apaga os elementos selecionados (um Ctrl+Z desfaz tudo). Peça fixada não sai; parte de peça pronta pergunta antes; a peça do IFC importado fica oculta e marcada como removida (o arquivo não muda)."),
w("fx-ocultar", "Ocultar elemento", "olhoFechado", "Oculta temporariamente os selecionados nesta vista. Redefinir traz de volta."),
w("fx-isolar", "Isolar elemento", "olho", "Isola temporariamente os selecionados: o resto do modelo some. Redefinir traz de volta."),
w("fx-restaurar-temp", "Redefinir temporário", "ciclo", "Desfaz o ocultar/isolar temporário: tudo volta a aparecer."),
w("fx-sobrepor", "Sobrepor gráficos", "paleta", "Sobrepor gráficos: na vista 2D abre Visibilidade/Gráficos (cor, pena e meio-tom por categoria e por filtro)."),
w("fx-mao", "Ferramentas\nna mão", "ajustes", "Escolhe qual ferramenta de obra aparece no cursor em cada comando, ou a seta normal. O ponto do clique e a conta não mudam."),
w("fx-medir-longo", "Medir ao longo", "regua", "Mede ao longo de um caminho: na planta, corte ou elevação, cada clique soma um trecho (Backspace tira o último, Esc encerra); no 3D, soma o comprimento dos tubos selecionados."),
w("fx-caixa-selecao", "Caixa de\nseleção", "quadrado", "Isola os elementos selecionados na vista 3D com uma caixa de corte justa em volta deles. Selecione em qualquer vista (planta, corte ou 3D) e aperte BX. Para voltar, desligue a Caixa de corte (tecla C).", { grande: true }),
w("acabamento-ia", "Acabamento\ncom IA", "pincel", "Testa acabamentos na imagem desta vista com IA: o preço aparece ANTES de gerar e o resultado vai para a galeria de renders. Ilustração, não projeto executivo.", { grande: true, requer: "modelo" }),
w("fx-filtros", "Filtros", "categorias", "Filtros da vista: as regras de visibilidade e sobreposição por filtro, na Visibilidade/Gráficos da vista 2D ativa."),
w("fx-linhas-finas", "Linhas finas", "desLinha", "Mostra todas as linhas das vistas 2D com a espessura mínima, para conferir detalhe sem o peso das penas. Não muda a impressão nem o PDF.", { tipo: "alterna" }),
w("fx-linhas-ocultas-exibir", "Exibir linhas ocultas", "olho", "Mostra tracejadas, no {3D}, as arestas dos elementos selecionados que estão escondidas atrás de outros."),
w("fx-linhas-ocultas-remover", "Remover linhas ocultas", "olhoFechado", "Tira o tracejado das linhas ocultas dos selecionados (sem seleção: de todos)."),
w("fx-vista-3d", "Vista 3D", "vista3d", "Vista 3D padrão: volta para a vista {3D} e enquadra o modelo inteiro.", { grande: true }),
w("fx-recuperar-vista", "Recuperar\nvista 3D", "ciclo", "O 3D sumiu ou não volta? Desliga o que pode estar escondendo o modelo (caixa de corte, planta, corte, isolar/ocultar temporário, 4D), enquadra o modelo inteiro e, se a placa de vídeo descartou o desenho, cria o 3D de novo. Nada do modelo muda. Atalho: RV."),
w("fx-titulo-folha", "Título da vista", "nota", "Título da vista na folha (número, nome e escala debaixo do desenho): com uma vista posicionada selecionada, mostra ou esconde o dela; sem seleção, põe o título em todas as vistas da folha."),
w("fx-carimbo", "Carimbo", "assinar", "Carimbo da folha: com uma folha aberta, os campos do carimbo (obra, prancha, escala, revisão, responsável) ficam em Propriedades. Sem folha, abre as Pranchas."),
w("fx-alternar-janelas", "Alternar\njanelas", "camadas", "Lista as vistas abertas ({3D}, plantas, cortes, folhas) para ir direto a uma.", { grande: true }),
w("fx-fechar-inativas", "Fechar\ninativas", "fechar", "Fecha todas as vistas abertas menos a ativa (a {3D} principal fica).", { grande: true }),
w("fx-guia-vistas", "Guia de\nvistas", "lista", "As vistas abertas em guias (uma de cada vez) — o contrário de Vistas lado a lado.", { grande: true }),
w("fx-tema-desenho", "Tema da área\nde desenho", "tema", "Troca só o fundo da área de desenho entre claro e escuro, sem mexer no tema da interface. Fica guardado neste computador. A folha, o PDF e o DXF não mudam.", { grande: true, tipo: "alterna" }),
w("fx-interface", "Interface do\nusuário", "ajustes", "Liga e desliga o Navegador de projeto, Propriedades e a barra de status; tamanho da interface, estilo clássico e painéis no padrão.", { grande: true, tipo: "menu", menu: ["tamanho-ui", "pele-revit", "paineis"] })
];
var y = [
w("ctx-tipo", "Trocar\ntipo", "editar", "Troca o tipo do elemento selecionado (no tubo: o material; na peça: o tamanho) — em Propriedades, vale para toda a seleção (um Ctrl+Z).", { grande: true }),
w("ctx-dn", "Diâmetro", "medir", "Diâmetro (DN) do tubo ou tamanho da peça, em Propriedades. O dimensionamento pela norma fica no painel Instalações.", { grande: true }),
w("ctx-inclinacao", "Inclinação", "angulo", "Muda a inclinação dos trechos selecionados (%): a ponta final desce a partir da inicial e as pontas ligadas nela vão junto (um Ctrl+Z)."),
w("ctx-isolamento", "Isolamento", "camadas", "Põe ou tira o isolamento dos trechos selecionados, quando o material tem as duas opções (cobre, duto de chapa)."),
w("ctx-ajustar-caixa", "Ajustar caixa\nao tubo", "medir", "Caixa (gordura, inspeção, sifonada) + tubo selecionados (Ctrl+clique): a CAIXA desce pelo prolongador até a boca ficar na cota do tubo; o tubo não mexe (um Ctrl+Z). Atalho AJ."),
w("ctx-trocar-caixa", "Conexão\npor caixa", "conexao", "Troca a conexão do esgoto (ou as que estão na área selecionada) por caixa de inspeção, de gordura, sifonada ou de areia: os tubos entram na caixa e a altura e o caimento são acertados, com a prévia antes (um Ctrl+Z desfaz).", { alias: "hid-trocar-caixa" }),
w("ctx-ligar-pontas", "Ligar pontas\nsoltas", "conexao", "Liga as pontas soltas da seleção (marcadas em vermelho): estica o tubo, desce a caixa, põe o prolongador ou um desvio curto, sem mudar diâmetro nem caimento, com a prévia antes (um Ctrl+Z desfaz).", { alias: "hid-ligar-pontas" }),
w("ctx-conectar", "Conectar a", "link", "Liga a ponta livre do 1º tubo selecionado ao 2º (Ctrl+clique): na ponta dele ou no meio, que é dividido no nó (um Ctrl+Z)."),
w("ctx-conectar-altura", "Conectar\npela altura", "link", "Liga a ponta livre do 1º tubo ao 2º (Ctrl+clique) NA COTA DO 2º: desce/sobe na vertical e corre em L até ele (tê no meio; no esgoto, junção 45° a favor do escoamento e a declividade mínima), sem diagonal no ar — e recusa se as conexões não couberem (um Ctrl+Z)."),
w("ctx-ed-dividir", "Dividir\ntubo", "regua", "Parte o tubo selecionado em dois, a uma distância da ponta, SEM luva (nenhuma conexão a mais). No botão direito sobre o tubo na planta, divide no ponto clicado. Atalho: DV."),
w("ctx-ed-unir", "Unir\ntubos", "link", "Une dois tubos em linha (o 2º com Ctrl+clique; ou um tubo que encosta noutro) num só: mesmo sistema, DN e material, e nenhum tê, peça ou registro no nó. A luva do nó sai do orçamento. Atalho: UN."),
w("ctx-ed-estender", "Estender\naté", "eixo", "A ponta solta do 1º tubo selecionado cresce na própria direção até o eixo do 2º (Ctrl+clique) e liga: tê na água, junção de 45° no esgoto (com a declividade). Recusa dizendo a cota ou o ângulo que não fecha. Atalho: ET."),
w("ctx-ed-desvio", "Desvio\n45°", "angulo", "No tubo deitado: 45° + reta paralela + 45° (4 joelhos de 45°). Abre a janela com lado A, lado B, por cima e por baixo à vista, as duas medidas para digitar e a prévia na hora; o que não dá aparece apagado com o motivo. Lateral em qualquer sistema (o esgoto mantém a declividade pelo caminho mais longo); por cima ou por baixo só na água. Enter aplica, um Ctrl+Z desfaz. Atalho: DS."),
w("ctx-ed-alinhar", "Alinhar\ncota", "camadas", "Põe os tubos de água selecionados na cota do ÚLTIMO selecionado (Ctrl+clique), pelo eixo, topo ou fundo (Tab). As verticais ligadas esticam ou encolhem. O esgoto fica de fora: a cota vem da declividade. Atalho: AT."),
w("ctx-ed-unirconexao", "Unir à\nconexão", "link", "Unir à conexão: clique no que fica ESTÁTICO — caixa, ralo, conexão (joelho, tê, junção) ou aparelho, do traçado ou de família — e depois no TUBO. Ele vem até o ponto de ligação livre mais perto, mantendo a inclinação que tinha. Sem nada ligado e sem mexer na inclinação de outros tubos: faz direto. Com tubos ligados (ou se mexer na inclinação de algum): pergunta A mover tudo junto (cada trecho mantém a inclinação; o que sai de ponto fixo só ganha inclinação e é nomeado) ou B ajustar só o tubo (a inclinação dele muda e é dita). Caixa de família precisa ter prolongador para descer. Um Ctrl+Z desfaz tudo. Esc cancela. Atalho: UB."),
w("ctx-ed-inspecao", "Ponto de\ninspeção", "buscar", "Põe o tê de inspeção do catálogo no tubo de esgoto deitado (NBR 8160) — só onde a peça existe (DN 75, 100 e 150). Entra no orçamento. Atalho: TS."),
w("ctx-desconexoes", "Mostrar\ndesconexões", "alerta", "Mostra as pontas livres da rede (o mesmo de Instalações › Sistemas).", { grande: true, alias: "desconexoes" }),
w("ctx-inspetor", "Inspetor de\nsistema", "buscar", "Confere o sistema da seleção: inclinação mínima, desconexões, diâmetros e o que falta (o mesmo de Instalações › Verificar sistemas).", { grande: true, alias: "verificar-sistemas" }),
w("ctx-cotar-tubo", "Cotar\ntubo", "regua", "Cota o tubo selecionado (diâmetro, inclinação e comprimento) — o mesmo de Instalações › Rede.", { grande: true, alias: "cota" }),
w("ctx-girar90", "Girar\n90°", "ciclo", "Gira 90° a peça solta selecionada em volta do centro dela (piscina, casa de máquinas, móvel, equipamento). Atalho: Espaço. Um Ctrl+Z desfaz.", { grande: true }),
w("ctx-sel-tipo", "Selecionar\ndo tipo", "lista", "Seleciona no projeto todos os elementos do mesmo tipo do selecionado.", { grande: true }),
w("ctx-sel-trecho", "Selecionar\ntrecho", "link", "Seleciona o trecho do tubo: todos os tubos e conexões encadeados até a próxima ramificação (tê, junção), caixa, aparelho, registro ou ponta solta — joelho e luva não param. Atalho: ST. Tab no tubo selecionado amplia: trecho → sistema → tubo.", { grande: true }),
w("ctx-sel-sistema", "Selecionar\nsistema", "categorias", "Seleciona o sistema inteiro ligado ao tubo (AF-1, ES-2…): os tubos, as conexões, os registros e as caixas dele. Atalho: SS.", { grande: true }),
w("ctx-sel-dn", "Selecionar\nmesmo DN", "lista", "Seleciona no projeto todos os tubos do mesmo sistema e do mesmo diâmetro (DN) do tubo selecionado. Na vista: botão direito › Selecionar todas as instâncias › Do mesmo sistema e DN.", { grande: true }),
w("ctx-isolar-sistema", "Isolar\nsistema", "olho", "Seleciona o sistema do tubo e isola na vista (temporário): o resto do modelo some. Mostrar todos (Restaurar visibilidade temporária) traz de volta.", { grande: true }),
w("ctx-trocar-sistema", "Trocar\nsistema", "ciclo", "Troca o sistema dos tubos selecionados (água fria ↔ água quente; esgoto ↔ pluvial ↔ ventilação) num lote só: mostra antes o material que muda e, no esgoto e no pluvial, os tubos abaixo da declividade mínima. Se a seleção é só parte da rede, oferece trocar a rede inteira.", { grande: true }),
w("ctx-nome-prumada", "Nome da\nprumada", "nota", "Dá nome à prumada (tubo vertical): AF-1, TQ-2, TV-1, AP-1… ou o nome que você quiser (Coluna Cozinha). O nome vale na planta, no isométrico, no esquema vertical e nas pranchas; vazio volta ao automático. Um Ctrl+Z desfaz.", { grande: true }),
w("ctx-hid-pavimentos", "Copiar para\npavimentos", "copiar", "Copia os tubos, conexões, registros e louças selecionados para outros pavimentos do projeto, num gesto só: a cota de cada cópia acompanha o nível de destino, o ramal liga na prumada que já passa em cada pavimento e o que não ligar vira aviso (\"ponta solta a 12 cm da TQ-1\"). A prumada que já passa não é duplicada. Um Ctrl+Z desfaz todos os pavimentos.", { grande: true }),
w("ctx-hid-atribuir-pav", "Atribuir\npavimento", "niveis", "Marca os tubos, conexões, peças e louças selecionados como parte de um pavimento do projeto, SEM mover nada: só o pavimento a que cada peça pertence é gravado (a cópia para outro pavimento usa essa marca como origem). As peças criadas numa planta já nascem com o pavimento dela. Um Ctrl+Z desfaz.", { grande: true }),
w("ctx-andaime-pranchas", "Pranchas\nexecutivas", "grade", "Gera o jogo completo de pranchas (AND-01..05, A1) do andaime selecionado: PDF para imprimir e DXF com o carimbo RA. Só vale para uma peça de andaime.", { grande: true }),
w("ctx-sel-cat", "Selecionar\na categoria", "categorias", "Seleciona no projeto todos os elementos da mesma categoria do selecionado.", { grande: true })
];
var z = [
{ id: "fx-cortar-geometria", nome: "Cortar geometria (um elemento recorta o outro)", hoje: "Para volumes: Modelar volume › Subtrair corta um pelo outro; para o shaft: Arquitetura › Furo na laje." },
{ id: "fx-espelhar-eixo", nome: "Espelhar por eixo (escolhendo um eixo existente)", hoje: "Espelhar (MM) pela linha de dois cliques: com o snap, clique em cima do eixo que já existe." },
{ id: "fx-perfil-corte", nome: "Perfil de corte (a forma do corte só nesta vista)", hoje: "A hachura e a pena do corte se mudam em Vista › Gráficos › Estilos de objeto." },
{ id: "fx-caixa-escopo", nome: "Caixa de escopo (limitar níveis, eixos e vistas por uma caixa nomeada)", hoje: "Para limitar o 3D: Caixa de corte (tecla C) ou Caixa de seleção (BX)." },
{ id: "ctx-justificar", nome: "Justificar o tubo (geratriz de cima, de baixo ou eixo)", hoje: "O tubo é traçado pelo eixo; para encostar a geratriz use Alinhar (AL)." },
{ id: "ctx-desconectar", nome: "Desconectar o tubo do que está ligado nele", hoje: "Apague o trecho (Delete) ou mova a ponta; Mostrar desconexões lista as pontas livres." },
{ id: "mc-segmentar", nome: "Corte com degrau (segmentar a marca de corte)", hoje: "Faça dois cortes e posicione cada um no trecho que interessa." }
];
var A = {};
var B = [
{ nome: "Selecionar", ids: ["fx-modificar"] },
{ nome: "Propriedades", ids: ["fx-propriedades", "fx-filtro-selecao", "fx-caixa-selecao"] },
{ nome: "Área de transferência", ids: ["fx-colar", "fx-copiar-area", "fx-colar-alinhado"] },
{ nome: "Geometria", ids: ["unir-geometria", "desunir-geometria", "juntas-parede", "fechar-cantos", "alternar-uniao", "converter-ifc", "demolir"] },
{ nome: "Modificar", ids: ["alinhar", "mover-preciso", "deslocamento", "copiar", "espelhar", "girar", "aparar-canto", "aparar-varios",
"dividir-elemento", "matriz", "escala", "fixar", "desafixar", "fx-excluir", "elevar", "apoiar", "snaps-editor"] },
{ nome: "Vista", ids: ["fx-ocultar", "fx-isolar", "fx-restaurar-temp", "fx-sobrepor"] },
{ nome: "Criar", ids: ["criar-similar", "criar-grupo", "editar-grupo", "desagrupar", "colar-niveis"] }
];
var C = [
{ nome: "Explodida", ids: ["explodir", "explodir-montar", "cotas-vivas"] },
{ nome: "Navegar", ids: ["home", "zoom-janela", "zoom-anterior", "fx-recuperar-vista", "orbita", "voo", "nav-mouse", "pessoa", "mesa", "imersivo", "vistas", "atalhos", "travar-vista"] },
{ nome: "Exibir", ids: ["visibilidade", "pavimentos", "disciplinas", "sistemas", "conjuntos", "cores-categoria", "cores-categoria-paleta", "foco-categorias", "cotas-ocultar", "ambientes-3d", "alv-ver"] },
{ nome: "Estilo e projeção", ids: ["estilo", "ceu", "materiais", "ultra", "ortogonal", "grade", "contorno-linhas", "caixa-corte"] }
];
var D = [
{ nome: "Gráficos da vista", ids: ["visual-pronto", "modelos-vista", "vg-vista", "fx-filtros", "fx-linhas-finas", "fx-linhas-ocultas-exibir", "fx-linhas-ocultas-remover",
"estilos-objeto", "vista-ocultos", "vista-recortar", "vista-regiao"] },
{ nome: "Apresentação", ids: ["cena", "twvivo", "twjanelas", "unreal", "render-fisico", "render-ia", "acabamento-ia", "galeria-ia", "apresentar-reforma"] },
{ nome: "Plantas e cortes", ids: ["fx-vista-3d", "planta-2d", "planta-nova", "planta-forro", "planta-estrutural", "corte-2d", "chamada-detalhe", "chamada-circular"] },
{ nome: "Elevações e outras vistas", ids: ["elevacao-vista", "elevacao-interior", "vista-desenho", "duplicar-vista", "salvar-vista-3d"] },
{ nome: "Janelas", ids: ["fx-alternar-janelas", "fx-fechar-inativas", "fx-guia-vistas", "lado-a-lado", "fx-tema-desenho", "tela-revit", "fx-interface", "nova-vista", "max-3d", "janela-3d", "navegador-org"] }
];
var E = [
{ nome: "Folhas", ids: ["nova-folha", "duplicar-folha", "excluir-folha", "posicionar-vista", "fx-titulo-folha", "fx-carimbo", "gerar-pranchas", "revisoes-folha", "lista-folhas", "lista-vistas", "construir-demolir", "tabela-demolicao", "tabela-cobertura", "tabela-construcao", "tabela-esquadrias", "prancha-viva"] },
{ nome: "Exportar", ids: ["exportar-dxf", "exportar-cad", "exportar-dwg", "pdf-lote", "plotar", "pdf-folha"] }
];
var F = { "visual-pronto": 1, "modelos-vista": 1, "vg-vista": 1, "render-fisico": 1, "cena": 1, "apresentar-reforma": 1, "fx-vista-3d": 1, "corte-2d": 1, "planta-2d": 1, "chamada-detalhe": 1,
"nova-folha": 1, "posicionar-vista": 1, "fx-alternar-janelas": 1, "fx-fechar-inativas": 1, "fx-guia-vistas": 1, "lado-a-lado": 1, "fx-interface": 1, "fx-tema-desenho": 1,
"home": 1, "orbita": 1, "voo": 1, "gerar-pranchas": 1, "estilo": 1 };
var G = [
{ nome: "Construir", ids: ["parede", "porta", "janela", "componente", "cobertura", "forro", "piso", "rodape"] },
{ nome: "Circulação", ids: ["guarda-corpo", "rampa", "escada", "escada-u", "esc-folhas"] },
{ nome: "Modelo", ids: ["tipos-parede", "editar-tipo", "combinar"] },
{ nome: "Ambiente e área", ids: ["ambiente", "separador-ambiente", "identificador-ambiente", "esquema-cores"] },
{ nome: "Abertura", ids: ["abertura-parede", "furo-laje"] },
{ nome: "Referência", ids: ["niveis", "eixo", "nivel-atual"] },
{ nome: "Plano de trabalho", ids: ["plano-trabalho"] },
{ nome: "Automação", ids: ["modelar-ia", "gerar-ambientes", "esq-auto", "esq-auditar", "esq-criterios", "esc-auto"] }
];
var H = { "parede": 1, "porta": 1, "janela": 1, "componente": 1, "cobertura": 1, "forro": 1, "piso": 1, "guarda-corpo": 1, "rampa": 1, "escada": 1,
"ambiente": 1, "furo-laje": 1, "plano-trabalho": 1, "modelar-ia": 1 };
var I = [
{ nome: "Cobertura", ids: ["telhado-modelo", "telhado-borda", "telhado-unir"] },
{ nome: "Estrutura e telhas", ids: ["cob-estrutura", "cob-telha", "cob-platibanda", "cob-quant"] },
{ nome: "Calhas e pluvial", ids: ["cob-calha", "cob-calha-calc", "cob-pluvial", "cob-descida"] },
{ nome: "Contorno", ids: ["editar-contorno", "ajustar-paredes", "ajustar-tudo-paredes"] },
{ nome: "Automação", ids: ["telhado-auto", "telhado-ambientes", "telhado-param", "mad-cob"] }
];
var J = [
{ nome: "Paginação", ids: ["elevacoes", "alvenaria-assentada"] },
{ nome: "Alvenaria estrutural", ids: ["alv-pecas", "graute", "alv-vergas", "alv-cinta", "alv-estrutural", "alv-arrimo", "alv-caderno"] },
{ nome: "Blocok", ids: ["blocok", "blocok-exec", "blocok-pecas", "blocok-docs"] },
{ nome: "Wood Frame", ids: ["wf-quadro", "wf-aplicar", "wf-memorial", "wf-pranchas", "wf-pranchas-dxf"] },
{ nome: "Steel Frame", ids: ["sf-parede"] },
{ nome: "Automação", ids: ["paginar-alvenaria", "conferir-modulacao"] }
];
var K = [
{ nome: "Elementos", ids: ["pilar", "viga", "trelica"] },
{ nome: "Fundação", ids: ["fundacao", "fund-sapata", "fund-bloco", "fund-corrida", "fund-baldrame", "fund-radier", "fund-tubulao", "fund-estaca", "fund-recalque", "sondagem"] },
{ nome: "Concreto armado", ids: ["conc-escada", "conc-reservatorio", "conc-consolo", "conc-puncao", "conc-gamaz", "conc-protendido"] },
{ nome: "Armadura", ids: ["nativ-armaduras", "conc-ferros", "ver-armadura"] },
{ nome: "Cálculo e critérios", ids: ["conc-calcular", "conc-memorial", "conc-criterios", "conc-opc"] },
{ nome: "Ver no 3D", ids: ["conc-ocultar", "conc-sim-def", "conc-sim-diag", "conc-sim-util", "conc-sim-laje", "conc-sim-limpar"] },
{ nome: "Projeto estrutural", ids: ["estrutural", "conc-vista", "conc-pranchas", "detalhe-peca"] },
{ nome: "Automação", ids: ["conc-sugerir", "conc-prelancar", "conc-auditar", "conc-quant", "conc-ifc"] }
];
var L = { "pilar": 1, "viga": 1, "trelica": 1, "fundacao": 1, "nativ-armaduras": 1, "conc-sugerir": 1, "conc-prelancar": 1, "conc-calcular": 1, "estrutural": 1 };
var M = [
{ nome: "Pintar e revestir", ids: ["revestimentos", "pintar-face", "dividir-face", "remover-pintura"] },
{ nome: "Camadas e padrões", ids: ["parede-cebola", "presets-acabamento", "aplicar-ambiente"] },
{ nome: "Piso e revestimento", ids: ["paginar-piso", "paginar-parede", "pranchas-paginacao", "rodape-acab"] },
{ nome: "Forro", ids: ["cob-sanca", "cob-forro-estrutura", "cob-luminarias"] },
{ nome: "Marmoraria", ids: ["marm-ambiente", "marm-banho", "marm-cozinha", "marm-executivo", "marm-precos", "marm-orcamento"] },
{ nome: "Automação", ids: ["mob-auto", "mob-opcoes", "mob-auditar"] }
];
var N = [
{ nome: "Modelar", ids: ["componentes", "tubo", "conexao", "aparelho", "acessorio-tubo", "hid-parede", "linha-ref", "hid-perfil"] },
{ nome: "Ligar e corrigir", ids: ["hid-ligar-selecao", "hid-religar", "hid-ligar-pontas", "hid-desvio45", "hid-trocar-caixa", "loucas-presas", "hid-apagar-caminho", "hid-apagar-tracado"] },
{ nome: "Importar", ids: ["hid-cad-tubo", "ifc-instalacoes-hid"] },
{ nome: "Rede de tubos", ids: ["cota", { grupo: "gm-cota-rede", rotulo: "Cotar a\nrede", icone: "regua", disc: "hidraulica", grande: true,
dica: "Cota e numera a rede de uma vez: os trechos iguais ao último tocado, a rede inteira à vista, a numeração R01-T001…, a planilha por ramal e a limpeza das cotas.",
itens: ["cota-iguais", "cota-todas", "cota-numerar", "cota-planilha", "cota-limpar"] },
{ grupo: "gm-etq-rede", rotulo: "Etiquetar\nos tubos", icone: "nota", disc: "hidraulica", grande: true,
dica: "Etiqueta os tubos da planta aberta (sistema, DN e inclinação): todos, só os que faltam, arrumar as etiquetas, seta de escoamento e cota de fundo.",
itens: ["hid-etq-todos", "hid-etq-faltam", "hid-etq-arrumar", "hid-etq-seta", "hid-etq-cf"] }] },
{ nome: "Ventilação", ids: ["exa-auto", "vent-renovacao", "vent-exaustao", "vent-coifa", "vent-dutos", "vent-piso"] },
{ nome: "Verificar e documentar", ids: ["hid-detalhe", "verificar-sistemas", "desconexoes", "hid-vista-calculo", "hid-simular-corte", "legenda-mep", "tabela-mep"] },
{ nome: "Automação", ids: ["tracar-auto", "tracar-ambiente", "tracar-projeto", "tracar-zero", "montar-barrilete", "hid-equipar", "hid-equipar-auditar"] }
];
var O = [
{ nome: "Elétrica · Modelar", ids: ["eletroduto", "ele-perfil", "eletrocalha", "ele-m-caixa", "dispositivo-eletrico", "luminaria-mep", "quadro-eletrico", "ele-m-aparelhos"] },
{ nome: "Elétrica · Dimensionar", ids: ["ele-circ", "ele-criterios", "ele-circ-criterios"] },
{ nome: "Elétrica · Força e média tensão", ids: ["ele-alim", "ele-quadro-alim", "ele-curto", "ele-capacitor", "ele-subestacao", "ele-aterramento"] },
{ nome: "Elétrica · SPDA e energia", ids: ["ele-spda", "ele-spda-risco", "ele-fv"] },
{ nome: "Elétrica · Dados e segurança", ids: ["ele-cab"] },
{ nome: "Elétrica · Documentos", ids: ["ele-docs", "ele-circ-pranchas"] },
{ nome: "Elétrica · Ver", ids: ["ele-fiacao"] },
{ nome: "Automação", ids: ["ele-projeto", "ele-ramal", "ele-auto", "ele-ilum", "ele-aparelho-ponto", "ele-auditar", "ele-circ-auditar"] }
];
var P = [
{ nome: "Modelar", ids: ["met-pilar", "met-viga", "met-diagonal", "met-terca",
{ grupo: "gm-met-pecas", rotulo: "Chapa e\npeças", icone: "chapa", disc: "metalica", dica: "Chapa por cliques ou por diálogo, perfil avulso, enrijecedor, vigas entre pilares e peça mecânica.",
itens: ["met-chapa-cliques", "met-chapa", "met-perfil", "met-enrijecedor", "met-vigas-pilares", "met-mecanica"] },
{ grupo: "gm-met-eixos", rotulo: "Eixos e\nvista", icone: "grade", disc: "metalica", dica: "Plano das peças de aço, grade de eixos, cotas dos eixos, níveis no 3D e mostrar/ocultar os parafusos.",
itens: ["met-plano", "met-grade-eixos", "met-cotas-eixos", "met-niveis-3d", "met-parafusos-ver"] }] },
{ nome: "Projeto", ids: [
{ grupo: "gm-met-prontas", rotulo: "Peças\nprontas", icone: "camadas", disc: "metalica", dica: "Treliça, escada, mezanino, viga de rolamento, rack, skid, tanques e andaimes (tubo-roll e multidirecional).",
itens: ["met-pronta-trelica", "met-pronta-escada", "met-pronta-mezanino", "met-pronta-rolamento", "met-pronta-rack", "met-pronta-skid", "met-pronta-editar",
"met-tq-novo", "met-tq-modelos", "met-tq-editar", "met-tq-calcular", "met-andaime", "met-andaime-contorno", "met-andaime-pranchas", "met-andaime-ifc", "met-andaime-multi"] },
{ grupo: "gm-met-acessos", rotulo: "Acessos", icone: "escada", disc: "metalica", dica: "Escadas, marinheiro, helicoidal, rampa, plataforma, passarela, guarda-corpo, corrimão, piso e a verificação dos acessos (NR-12).",
itens: ["met-ac-escolher", "met-ac-galeria", "met-ac-escada", "met-ac-escada-linha", "met-ac-marinheiro", "met-ac-helicoidal", "met-ac-rampa",
"met-ac-plataforma", "met-ac-anelar", "met-ac-passarela", "met-ac-guarda", "met-ac-corrimao", "met-ac-piso", "met-ac-verificar"] }] },
{ nome: "Calcular", grande: true, ids: ["met-calc-calcular", "met-calc-resultados", "met-dados-obra", "met-calc-normas",
{ grupo: "gm-met-outros", rotulo: "Outros\ncálculos", icone: "calculadora", disc: "metalica", dica: "Viga mista, torre treliçada e os demais cálculos de aço na janela única.",
itens: ["met-lig-avulsa", "met-misto", "met-torre", "met-incendio"] }] },
{ nome: "Documentar", ids: [
{ grupo: "gm-met-pranchas", rotulo: "Pranchas", icone: "prancha", disc: "metalica", dica: "As pranchas do cálculo, as pranchas executivas do pórtico e a vista isolada de um pórtico.",
itens: ["met-calc-pranchas", "met-executivo", "met-vista-portico"] },
"met-calc-memorial", "met-desenho"] },
{ nome: "Fabricar", ids: ["met-numerar",
{ grupo: "gm-met-pacote", rotulo: "Pacote da\nfábrica", icone: "pasta", disc: "metalica", dica: "Tudo o que vai para a fábrica: o pacote .zip, DSTV, DXF, nesting, lista de corte, chapa dobrada, planificação, pintura e peso, listas, relação para a metalúrgica, IFC e lista de montagem.",
itens: ["met-pacote", "met-dstv", "met-dxf", "met-nesting", "met-corte", "met-dobrada", "met-planif", "met-pintura", "met-listas", "met-relacao", "met-ifc", "met-lista-montagem"] },
{ grupo: "gm-met-producao", rotulo: "Produção\npor QR", icone: "grafico", disc: "metalica", dica: "Acompanhar a fábrica por marca e etapa e imprimir as etiquetas com QR.",
itens: ["met-producao", "met-etiquetas"] }] },
{ nome: "Custo", ids: ["met-orcamento",
{ grupo: "gm-met-montagem", rotulo: "Montagem", icone: "guindaste", disc: "metalica", dica: "Plano de montagem (içamento) e o orçamento de fábrica.",
itens: ["met-montagem", "met-orcfab"] }] },
{ nome: "Automação", ids: ["met-galpao-portico",
{ grupo: "gm-met-ligacao", rotulo: "Ligação\ninteligente", icone: "link", disc: "metalica", dica: "A ligação sugerida e calculada pelo sistema, em lote ou uma a uma; as ligações manuais (placa de base, chapa de extremidade, cantoneira dupla, emenda, clip, contraventamento, nó); conferir furos e o catálogo de ligações.",
itens: ["met-lig-inteligente", "met-lig-lote", "met-lig-config", "met-lig-tipos", "met-lig-biblio", "met-lig-memorial",
"met-placa-base", "met-chapa-ext", "met-cant-dupla", "met-emenda", "met-clip", "met-contravento", "met-no", "met-conferir", "met-apagar-lig", "met-lig-catalogo"] }] }
];
var Q = [
{ nome: "Módulos", ids: ["marc-inserir", "marc-editar", "marc-explodir"] },
{ nome: "Chapas e fitas", ids: ["marc-catalogo"] },
{ nome: "Corte", ids: ["marc-plano", "marc-planilha", "marc-cortecloud", "marc-csv", "marc-dxf", "marc-etiquetas", "marc-ferragens"] },
{ nome: "Carpintaria", ids: ["marc-pergolado", "marc-deck", "marc-tesoura", "marc-serradas"] },
{ nome: "Estruturas de madeira", ids: ["mad-eng-abrir", "mad-eng-exemplo", "mad-eng-calcular"] },
{ nome: "Cálculo da madeira", ids: ["mad-calc-abrir", "mad-calc-exemplo", "mad-calc-calcular", "mad-calc-resultados", "mad-calc-memorial", "mad-calc-pranchas", "mad-calc-manual", "mad-calc-cype", "mad-calc-compra"] }
];
var R = [
{ nome: "Formas", ids: ["extrusao", "revolucao", "varredura"] },
{ nome: "Combinar", ids: ["unir", "subtrair", "empurrar"] }
];
var S = [
{ nome: "Modelar terreno", ids: ["p11-topo", "p11-dxf", "p11-csv", "p11-subregiao", "p11-rotular", "p11-entorno", "p11-entorno-ver", "p11-entorno-remover"] },
{ nome: "Terraplenagem", ids: ["p11-plataforma"] },
{ nome: "Implantação", ids: ["p11-divisa", "p11-norte", "p11-comp", "vaga-estacionamento", "p11-cerca", "p11-cerca-divisa", "p11-cercas"] },
{ nome: "Superfícies", ids: ["inf-sup-abrir", "inf-sup-calor", "inf-sup-xml"] },
{ nome: "Terreno pelo mapa", ids: ["inf-mapa-abrir"] },
{ nome: "Vias", ids: ["inf-via-secao", "inf-via-corredor", "inf-via-intersecao", "inf-via-eixo-ver", "inf-via-familias"] },
{ nome: "Eixos e greides", ids: ["p11-eixo", "inf-greide", "inf-curvas", "inf-notas", "inf-prancha"] }
];
var T = [
{ nome: "Chuva e drenagem", ids: ["inf-agua-abrir", "inf-quim-abrir", "inf-dren-abrir"] },
{ nome: "Redes", ids: ["inf-rede-abrir", "inf-esgoto-abrir"] },
{ nome: "Lagos e tanques", ids: ["inf-tanque-abrir"] },
{ nome: "Loteamento", ids: ["inf-lote-abrir"] },
{ nome: "Bueiros", ids: ["inf-bueiro-abrir"] },
{ nome: "Iluminação e sinalização", ids: ["inf-ilum-abrir", "inf-sinal-abrir"] },
{ nome: "Contenções", ids: ["inf-cont-abrir", "cont-muro", "cont-cortina", "cont-tirante", "cont-grampeado", "cont-rebaixo"] },
{ nome: "Terraplenagem", ids: ["terra-equip", "terra-aterro"] },
{ nome: "Barragens", ids: ["barragem-terra"] },
{ nome: "Ferrovias e túneis", ids: ["ferrovia-via", "tunel-ferradura"] },
{ nome: "Pontes", ids: ["inf-ponte-abrir"] },
{ nome: "Pavimentação", ids: ["inf-pav-abrir"] },
{ nome: "Mapa e entorno", ids: ["inf-entorno-abrir"] }
];
var U = [
{ nome: "Medir", ids: ["medir", "area", "angulo", "snap", "fx-medir-longo", "limpar-medidas"] },
{ nome: "Cotas", ids: ["p7-cota-alinhada", "cota-continua", "cotar-selecao", "cotar-vista", "cotas-automaticas", "p7-cota-linear"] },
{ nome: "Cotas especiais", ids: ["p7-cota-angular", "p7-cota-radial", "p7-cota-diametro", "p7-cota-arco", "p7-cota-elevacao", "p7-nivel-cota", "p7-cota-inclinacao", "cota-coordenada", "cota-furacao"] },
{ nome: "Padrão das cotas", ids: ["cotas-padrao", "padrao-cotas-projeto", "p7-tipos"] },
{ nome: "Texto e símbolos", ids: ["p7-texto", "p7-simbolo", "p7-nota-chave"] },
{ nome: "Identificar", ids: ["identificar-categoria", "identificar-todos"] }
];
var V = [
{ nome: "Detalhe 2D", ids: ["detalhe-area", "p7-linha-detalhe", "p7-regiao", "p7-mascara", "p7-componente", "p7-estilos-linha", "p7-padroes-linha"] },
{ nome: "Desenho na folha", ids: ["folha-linha", "folha-retangulo", "folha-circulo",
{ grupo: "folha-formas", rotulo: "Formas", icone: "editar", grande: true, dica: "Polilinha, arco, elipse, polígono regular, seta e hachura na folha (orto F8, encaixe F3, medida digitada).",
itens: ["folha-polilinha", "folha-arco", "folha-elipse", "folha-poligono", "folha-seta", "folha-hachura"] },
{ grupo: "folha-cotar", rotulo: "Cotar", icone: "regua", grande: true, dica: "Cotas na folha (na escala da vista embaixo) e chamada com várias setas.",
itens: ["folha-cota-linear", "folha-cota-alinhada", "folha-cota-cadeia", "folha-chamada"] },
{ grupo: "folha-tabelas", rotulo: "Tabela", icone: "tabela", grande: true, dica: "Tabela na folha: livre ou colada do Excel, e quantitativos ligados ao modelo (tubos, conexões, acessórios).",
itens: ["folha-tabela", "folha-tab-tubos", "folha-tab-conexoes", "folha-tab-acessorios", "folha-tab-modelo"] },
{ grupo: "folha-editar", rotulo: "Editar", icone: "editar", grande: true, dica: "Girar, espelhar, repetir, alinhar, distribuir, agrupar, travar e ordem do que está selecionado na folha (Shift+clique soma).",
itens: ["folha-ed-girar", "folha-ed-espelhar", "folha-ed-repetir", "folha-ed-alinhar", "folha-ed-distribuir", "folha-ed-agrupar", "folha-ed-desagrupar", "folha-ed-travar", "folha-ed-soltar", "folha-ed-frente", "folha-ed-tras", "folha-ed-vistas-x", "folha-ed-vistas-y"] },
{ grupo: "folha-bib", rotulo: "Biblioteca", icone: "estrela", grande: true, dica: "Detalhes típicos, símbolos, legenda, notas gerais e os seus blocos.",
itens: ["folha-biblioteca", "folha-salvar-bloco", "folha-legenda", "folha-notas"] },
{ grupo: "folha-saida", rotulo: "Folha", icone: "prancha", dica: "Formato do papel digitado e exportação em PNG.",
itens: ["folha-formato", "folha-renumerar", "folha-png"] },
"folha-imagem", "folha-norte", "folha-escala", "folha-nuvem"] },
{ nome: "Revisões", ids: ["p7-nuvem", "p7-revisoes"] },
{ nome: "Documentar", ids: ["anotacao", "foto", "pranchas"] }
];
var W = [
{ nome: "Compatibilizar", ids: ["clash", "conferir-ids"] },
{ nome: "Cortes no 3D", ids: ["planta", "corte"] },
{ nome: "Tempo e custo", ids: ["quatro-d", "tarefas4d", "curva-s", "seis-d"] },
{ nome: "Incêndio e acessibilidade", ids: ["proj-legal", "inc-dados", "inc-lancar", "inc-alarme", "inc-folhas", "inc-auditar", "acs-banheiro", "acs-folhas", "acs-auditar"] }
];
var X = [
{ nome: "Levantar", ids: ["qto", "insumos-modelo", "quant-ilustrado", "peso-total"] },
{ nome: "Orçamento", ids: ["orc-vivo", "orc-modelo", "eap", "rastrear", "req-bim"] },
{ nome: "Equipamentos", ids: ["equipamentos"] },
{ nome: "Tabelas e legenda", ids: ["tabela-quantidades", "levantamento-material", "p7-legenda"] }
];
var Y = [
{ nome: "Peso", ids: ["peso-pecas", "peso-coletar", "peso-tipo", "peso-relatorio"] },
{ nome: "Plano de içamento", ids: ["icar-equipamento", "icar-posicao", "icar-pontos", "icar-vento", "icar-simular", "icar-plano"] }
];
var Z = [
{ nome: "Vínculo", ids: ["modelos", "remover-modelos"] },
{ nome: "Importar", ids: ["ifc-instalacoes", "qib-importar", "carimbo-carregar"] },
{ nome: "Carregar da biblioteca", ids: ["acervo", "familias-param", "familias", "templates", "materiais-proj"] },
{ nome: "Criar família", ids: ["editor-familia", "familia-ia"] }
];
var _ = [
{ nome: "Colaborar", ids: ["compartilhar", "reuniao"] },
{ nome: "Fases e opções", ids: ["fases", "filtro-fase", "opcoes-projeto"] },
{ nome: "Consultar e limpar", ids: ["selecionar-id", "localizar-substituir", "advertencias", "limpar-nao-usados", "vista-inicial"] },
{ nome: "Configurações", ids: ["unidades-projeto", "fx-mao"] },
{ nome: "Estilos de linha", ids: ["gerenc-estilos-linha", "gerenc-padroes-linha"] },
{ nome: "Metálica", ids: ["met-calc-livre", "met-catalogo-br", "met-catalogo", "met-fontes"] }
];
var $ = [
{ id: "modificar", rotulo: "Modificar", paineis: B },
{ id: "arquitetura", rotulo: "Arquitetura", paineis: G, grandes: H },
{ id: "cobertura", rotulo: "Cobertura", paineis: I },
{ id: "alvenaria", rotulo: "Alvenaria", paineis: J },
{ id: "estrutura", rotulo: "Estrutura", paineis: K, grandes: L },
{ id: "acabamentos", rotulo: "Acabamentos", paineis: M },
{ id: "instalacoes", rotulo: "Hidrossanitário", paineis: N },
{ id: "eletrica", rotulo: "Elétrica", paineis: O },
{ id: "metalica", paineis: P },
{ id: "marcenaria", paineis: Q },
{ id: "volume", paineis: R },
{ id: "massa-terreno", paineis: S },
{ id: "infraestrutura", rotulo: "Infraestrutura", paineis: T },
{ id: "inserir", rotulo: "Inserir", paineis: Z },
{ id: "anotar", rotulo: "Anotar", paineis: U },
{ id: "detalhar", rotulo: "Detalhar", paineis: V },
{ id: "vista", rotulo: "Vista", paineis: D, grandes: F },
{ id: "exibir", rotulo: "Exibir", paineis: C, grandes: F },
{ id: "folhas", rotulo: "Folhas", paineis: E, grandes: F },
{ id: "analisar", rotulo: "Analisar", paineis: W },
{ id: "quantitativos", rotulo: "Quantitativos", paineis: X },
{ id: "icamento", rotulo: "Içamento", paineis: Y },
{ id: "gerenciar", rotulo: "Gerenciar", paineis: _ }
];
var aa = ["met-eixo", "met-cotas", "met-galpao", "met-calc-assistente", "met-calc-modelos", "met-porticos"];
var ba = {
"fx-copiar-area": "Copiar\npara colar", "copiar": "Copiar\nelemento",
"met-pilar": "Pilar\nde aço", "met-viga": "Viga\nde aço", "met-plano": "Plano das\npeças de aço",
"met-ac-guarda": "Guarda-corpo\nde aço", "met-ac-rampa": "Rampa\nde aço",
"met-calc-calcular": "Calcular\ne corrigir", "met-calc-resultados": "Resultados e\npendências", "met-calc-normas": "Normas",
"tracar-auto": "Traçado\nautomático",
"hid-cad-tubo": "Tubos do DWG",
"hid-parede": "Na parede",
"conc-criterios": "Critérios"
};
var ca = {
"esq-auto": "Automáticas", "esq-auditar": "Auditar", "esq-criterios": "Critérios",
"separador-ambiente": "Separador", "identificador-ambiente": "Identificador", "esquema-cores": "Cores",
"foco-categorias": "Categorias", "cores-categoria-paleta": "Paleta de cores",
"folha-nuvem": "Nuvem na folha"
};
var da = { "fx-modificar": "g", "fx-propriedades": "m", "fx-filtro-selecao": "m", "fx-caixa-selecao": "m", "fx-colar": "g", "fx-copiar-area": "i", "fx-colar-alinhado": "i",
"unir-geometria": "p", "desunir-geometria": "p", "juntas-parede": "p", "fechar-cantos": "i", "alternar-uniao": "i", "converter-ifc": "i", "demolir": "i",
"alinhar": "m", "mover-preciso": "m", "deslocamento": "m", "copiar": "m", "espelhar": "m", "girar": "m", "aparar-canto": "m", "aparar-varios": "m",
"dividir-elemento": "i", "matriz": "i", "escala": "i", "fixar": "i", "desafixar": "i", "fx-excluir": "i", "elevar": "i", "apoiar": "i", "snaps-editor": "i",
"fx-ocultar": "m", "fx-isolar": "m", "fx-restaurar-temp": "m", "fx-sobrepor": "m", "criar-similar": "m", "criar-grupo": "m", "editar-grupo": "i", "desagrupar": "i", "colar-niveis": "i" };
var ea = { "arquitetura": 1, "estrutura": 1 };
var fa = { "instalacoes|Modelar": { "componentes": 1, "tubo": 1, "conexao": 1, "aparelho": 1, "acessorio-tubo": 1 },
"eletrica|Elétrica · Modelar": { "eletroduto": 1, "dispositivo-eletrico": 1, "luminaria-mep": 1, "quadro-eletrico": 1 } };
var ga = { "instalacoes": { "Importar": 3, "Ventilação": 2, "Rede de tubos": 1, "Verificar e documentar": 2 },
"eletrica": { "Força e média tensão": 3, "SPDA e energia": 2, "Dados e segurança": 1 } };
var ha = "Automação";
var ia = {
tubos: [{ nome: "Tubo", ids: ["ctx-tipo", "ctx-dn", "ctx-inclinacao", "ctx-isolamento"] },
{ nome: "Copiar", ids: ["ctx-hid-pavimentos", "ctx-hid-atribuir-pav"] },
{ nome: "Conexões", ids: ["ctx-trocar-caixa", "ctx-ajustar-caixa", "ctx-conectar", "ctx-conectar-altura", "ctx-ligar-pontas", "ctx-desconexoes"] },
{ nome: "Editar", ids: ["ctx-ed-dividir", "ctx-ed-unir", "ctx-ed-estender", "ctx-ed-desvio", "ctx-ed-alinhar", "ctx-ed-inspecao", "ctx-ed-unirconexao"] },
{ nome: "Sistema", ids: ["ctx-inspetor", "ctx-cotar-tubo", "ctx-sel-tipo", "ctx-sel-trecho", "ctx-sel-sistema", "ctx-sel-dn", "ctx-isolar-sistema", "ctx-trocar-sistema", "ctx-nome-prumada"] }],
pecas: [{ nome: "Andaime", ids: ["ctx-andaime-pranchas"] }, { nome: "Posição", ids: ["ctx-girar90"] }, { nome: "Peça", ids: ["ctx-tipo", "ctx-dn"] },
{ nome: "Copiar", ids: ["ctx-hid-pavimentos", "ctx-hid-atribuir-pav"] },
{ nome: "Conexões", ids: ["ctx-trocar-caixa", "ctx-ajustar-caixa", "ctx-ed-unirconexao", "ctx-ligar-pontas", "ctx-desconexoes"] },
{ nome: "Sistema", ids: ["ctx-inspetor", "ctx-sel-tipo", "ctx-sel-cat", "ctx-sel-sistema"] }],
geral: [{ nome: "Tipo", ids: ["ctx-tipo"] }, { nome: "Andaime", ids: ["ctx-andaime-pranchas"] }, { nome: "Posição", ids: ["ctx-girar90"] }, { nome: "Caixa", ids: ["ctx-trocar-caixa", "ctx-ajustar-caixa"] }, { nome: "Copiar", ids: ["ctx-hid-pavimentos", "ctx-hid-atribuir-pav"] }, { nome: "Seleção", ids: ["ctx-sel-tipo", "ctx-sel-cat"] }]
};
var ja = "orcapro:bim:acesso-rapido:v1";
var ka = ["abrir-opbim", "salvar-modelo", "fx-modificar", "desfazer", "refazer", "plotar", "pdf-folha", "medir", "p7-cota-alinhada", "identificar-categoria", "p7-texto",
"fx-vista-3d", "corte-2d", "fx-linhas-finas", "fx-fechar-inativas", "fx-alternar-janelas"];
var la = "orcapro:bim:acesso-rapido:novos", ma = "2026-12-23";
var na = { "abrir-opbim": 1, "salvar-modelo": 1, "fx-modificar": 2, "desfazer": 2, "refazer": 2, "plotar": 3, "pdf-folha": 3, "pdf-lote": 3, "medir": 4, "p7-cota-alinhada": 4, "identificar-categoria": 4, "p7-texto": 4,
"fx-vista-3d": 5, "corte-2d": 5, "fx-linhas-finas": 5, "fx-fechar-inativas": 5, "fx-alternar-janelas": 5 };
var oa = { "fx-medir": "medir", "fx-cota": "p7-cota-alinhada" };
var pa = { "salvar-modelo": "Salvar no projeto", "desfazer": "Desfazer", "refazer": "Refazer" };
var qa = { "desfazer": "Ctrl+Z", "refazer": "Ctrl+Y", "fx-modificar": "Esc", "fx-excluir": "Delete", "medir": "M",
"caixa-corte": "C", "fx-ocultar": "H", "fx-isolar": "I", "home": "F", "nav-mouse": "N", "grade": "G", "atalhos": "?", "fx-copiar-area": "Ctrl+C", "fx-colar": "Ctrl+V" };
var ra = { BX: "fx-caixa-selecao", TL: "fx-linhas-finas", RV: "fx-recuperar-vista",
DR: "porta", WN: "janela", SB: "piso", CL: "pilar", GR: "eixo", LL: "niveis", TX: "p7-texto", DL: "p7-linha-detalhe",
VG: "vg-vista", EH: "fx-ocultar", UG: "desagrupar", ZF: "home", PP: "fx-propriedades", KS: "atalhos", ZR: "zoom-janela", ZP: "zoom-anterior" };
var sa = "orcapro:bim:linhas-finas2";
var ta = {
ORDEM: v, FX: x, CTX: y, ABA_MODIFICAR: B, ABA_VISTA: D, ABA_FOLHAS: E, ABA_EXIBIR: C, ABA_COBERTURA: I, ABA_DETALHAR: V, ABA_INSERIR: Z, ABA_ARQUITETURA: G,
ABA_MAE: { cobertura: "arquitetura", detalhar: "anotar", folhas: "vista", exibir: "vista" }, CTX_PAINEIS: ia, ORG: $, REMOVIDOS_ORG: aa, ROTULOS_ORG: ba, ROTULOS_CURTOS: ca,
QA_PADRAO: ka, ALTERNATIVA: A, ATALHOS_FX: ra, EM_DESENVOLVIMENTO: z,
_clip: null, _ctx: null, _ctxAssin: "", _G: null,
_achar: function (ua) {
var va = e(); if (!va) return null;
var wa = va.ABAS;
for (var xa = 0; xa < wa.length; xa++) {
var ya = b(wa[xa].paineis);
for (var za = 0; za < ya.length; za++) {
var Aa = b(ya[za].comandos);
for (var Ba = 0; Ba < Aa.length; Ba++) if (Aa[Ba].id === ua) return { aba: wa[xa], painel: ya[za], i: Ba, c: Aa[Ba] };
}
}
return null;
},
_tirar: function (ua) { var va = this._achar(ua); if (!va) return null; va.painel.comandos.splice(va.i, 1); return va.c; },
_novo: function (ua) {
var va = x.concat(y);
for (var wa = 0; wa < va.length; wa++) if (va[wa].id === ua) {
var xa = {}; for (var ya in va[wa]) if (va[wa].hasOwnProperty(ya)) xa[ya] = va[wa][ya];
if (xa.alias) { var za = this._achar(xa.alias); if (za && za.c.tipo === "alterna") xa.tipo = "alterna"; }
if (xa.menu) { var Aa = this; xa.itens = xa.menu.map(function (Ba) { return Aa._tirar(Ba); }).filter(Boolean); }
return xa;
}
return null;
},
_copia: function (ua, va) { var wa = {}; for (var xa in ua) if (ua.hasOwnProperty(xa)) wa[xa] = ua[xa]; for (var ya in va) if (va.hasOwnProperty(ya)) wa[ya] = va[ya]; return wa; },
_novoGrupo: function (ua) {
var va = this;
var wa = this._tirar(ua.grupo) || { id: ua.grupo, rotulo: ua.rotulo, icone: ua.icone || "camadas", tipo: "menu", grande: ua.grande !== false, dica: ua.dica || "", itens: [] };
b(ua.itens).forEach(function (xa) {
if (wa.itens.some(function (za) { return za.id === xa; })) return;
var ya = va._tirar(xa); if (ya) wa.itens.push(ya);
});
return wa.itens.length ? wa : null;
},
_montarAba: function (ua, va, wa, xa) {
var ya = e(), za = this, Aa = ya.ABAS, Ba = ya.aba(ua);
var Ca = wa.map(function (Ea) {
var Fa = [];
Ea.ids.forEach(function (Ga) {
var Ha = typeof Ga === "object" ? za._novoGrupo(Ga) : (za._tirar(Ga) || za._novo(Ga));
if (!Ha) return;
if (xa) {
var Ia = !!xa[Ha.id];
if (!!Ha.grande !== Ia) Ha = za._copia(Ha, { grande: Ia });
}
if (Ea.grande === true && !Ha.grande) Ha = za._copia(Ha, { grande: true });
if (ba[Ha.id] && Ha.rotulo !== ba[Ha.id]) Ha = za._copia(Ha, { rotulo: ba[Ha.id] });
if (ca[Ha.id] && Ha.rotulo !== ca[Ha.id]) {
var Ja = String(Ha.rotulo || "").split("\n").join(" ");
Ha = za._copia(Ha, { rotulo: ca[Ha.id], dica: Ja + ": " + String(Ha.dica || "") });
}
Fa.push(Ha);
});
return { nome: Ea.nome, comandos: Fa };
}).filter(function (Ea) { return Ea.comandos.length; });
if (Ba) {
var Da = [];
b(Ba.paineis).forEach(function (Ea) { b(Ea.comandos).forEach(function (Fa) { Da.push(Fa); }); });
if (Da.length) Ca.push({ nome: "Mais", comandos: Da });
Ba.paineis = Ca; if (va) Ba.rotulo = va;
} else if (Ca.length) {
Ba = { id: ua, rotulo: va || ua, paineis: Ca };
Aa.push(Ba);
}
return Ba;
},
_limparVazios: function () {
var ua = e(), va = ua.ABAS;
va.forEach(function (wa) { if (wa.paineis) wa.paineis = wa.paineis.filter(function (xa) { return b(xa.comandos).length; }); });
},
_ordenar: function () {
var ua = e(), va = ua.ABAS, wa = function (ya, za) { var Aa = v.indexOf(ya.id); return Aa >= 0 ? Aa * 100 : (v.indexOf("gerenciar") * 100 - 50 + za * 0.1); };
var xa = va.map(function (ya, za) { return { a: ya, p: wa(ya, za) }; }).sort(function (ya, za) { return ya.p - za.p; }).map(function (ya) { return ya.a; });
va.length = 0; xa.forEach(function (ya) { va.push(ya); });
},
organizado: function () { var ua = e(), va = ua && ua.aba ? ua.aba("modificar") : null; return !!(va && b(va.paineis).length && va.paineis[0].nome === "Selecionar"); },
_assinFita: function () {
var ua = e(), va = this; if (!ua || !ua.ABAS) return "";
return ua.ABAS.map(function (wa) { return wa.id + ":" + b(wa.paineis).filter(function (xa) { return !va._ehCtx(xa); }).map(function (xa) { return xa.nome + "=" + b(xa.comandos).map(function (ya) { return ya.id; }).join(","); }).join(";"); }).join("|");
},
_ehCtx: function (ua) { return b(ua.comandos).length > 0 && b(ua.comandos).every(function (va) { return /^ctx-/.test(va.id); }); },
organizar: function () {
var ua = e();
if (!ua || !ua.ABAS || !ua.reorganizado || !ua.reorganizado()) return { ok: false, motivo: "fita de sempre" };
if (this._assinFita() === this._orgAssin) return { ok: true, ja: true };
var va = this._ctx, wa = this;
if (va) this.aplicarContexto(null);
var xa = ua.ids().length;
aa.forEach(function (Da) { var Ea = ua.SUBSTITUIDOS_B1 && ua.SUBSTITUIDOS_B1[Da]; if (Ea && !ua.comando(Ea)) return; wa._tirar(Da); });
$.forEach(function (Da) { wa._montarAba(Da.id, Da.rotulo, Da.paineis, Da.grandes || null); });
this._limparVazios();
var ya = ua.ABAS;
for (var za = ya.length - 1; za >= 0; za--) if (ya[za].tipo !== "backstage" && !b(ya[za].paineis).length) ya.splice(za, 1);
this._ordenar();
this._orgAssin = this._assinFita();
this._ligarGrupos();
if (va) this.aplicarContexto(va);
var Aa = ua.ids(), Ba = {}, Ca = [];
Aa.forEach(function (Da) { if (Ba[Da]) Ca.push(Da); Ba[Da] = 1; });
return { ok: !Ca.length, repetidos: Ca, antes: xa, depois: Aa.length };
},
_ligarGrupos: function () {
var ua = e(), va = g(), wa = this, xa = {}, ya = 0; if (!ua || !va || !va.tem || !this._G) return 0;
this.grupos().forEach(function (za) { if (ua.comando(za.grupo) && !va.tem(za.grupo)) { xa[za.grupo] = function () { return wa.menuGrupo(za.grupo); }; ya++; } });
if (ya) va.registrar(xa);
return ya;
},
_selecao: function () { var ua = h(); try { return (ua && ua.selecao ? ua.selecao().uids : []) || []; } catch (va) { return []; } },
_instEstado: function () { var ua = h(); try { var va = ua && ua.editarEstado ? ua.editarEstado() : null; return va && va.estado ? (va.estado.instalacoes || null) : null; } catch (wa) { return null; } },
_catDe: function (ua, va) {
var wa = c(ua), xa = wa.replace(/^edit:/, ""), ya = a.BimInstUI, za = null;
try { za = ya && ya.ehInst && ya.ehInst(wa) ? this._instEstado() : null; } catch (Da) { za = null; }
if (za || /^edit:(t|k|ac|cx)\d/.test(wa)) {
var Aa = function (Da) { return b(Da).some(function (Ea) { return Ea && Ea.id === xa; }); };
if (za && Aa(za.trechos)) return { k: "tubos", rot: "Tubos" };
if (za && Aa(za.acessorios)) return { k: "pecas", rot: "Acessórios de tubo" };
if (za && Aa(za.pecas)) return { k: "pecas", rot: "Aparelhos e peças" };
if (/^edit:t\d/.test(wa)) return { k: "tubos", rot: "Tubos" };
return { k: "pecas", rot: "Conexões de tubo" };
}
var Ba = va ? va[wa] : null, Ca = Ba ? (Ba.catNome || Ba.cat || "") : "";
if (/equip|bomba|tanque|aquecedor|reservat/i.test(Ca)) return { k: "pecas", rot: "Equipamentos" };
return { k: "geral", rot: /^flow ?storage/i.test(Ca) ? "Equipamentos" : Ca || "Elemento" };
},
categoriaSelecao: function (ua) {
ua = b(ua || this._selecao());
if (!ua.length) return null;
var va = null, wa = i();
if (ua.some(function (Da) { return !/^edit:(t|k|ac|cx)\d/.test(Da); }) && wa && wa.itens) {
try { va = {}; wa.itens(null, ua).forEach(function (Da) { va[Da.uid] = Da; }); } catch (Da) { va = null; }
}
var xa = this, ya = ua.map(function (Da) { return xa._catDe(Da, va); }), za = ya[0];
var Aa = ya.every(function (Da) { return Da.rot === za.rot; });
if (Aa) return { k: za.k, rot: za.rot, n: ua.length };
var Ba = ya.every(function (Da) { return Da.k === za.k; });
var Ca = ya.every(function (Da) { return Da.k === "tubos" || (Da.k === "pecas" && Da.rot !== "Equipamentos"); }) && ya.some(function (Da) { return Da.k === "tubos"; });
if (!Ba && Ca) return { k: "tubos", rot: "Tubos e conexões (" + ua.length + ")", n: ua.length };
return { k: Ba ? za.k : "geral", rot: "Vários (" + ua.length + ")", n: ua.length };
},
aplicarContexto: function (ua) {
var va = e(), wa = va && va.aba ? va.aba("modificar") : null;
if (!wa) return false;
var xa = this;
wa.paineis = b(wa.paineis).filter(function (Ba) { return !xa._ehCtx(Ba); });
var ya = B.map(function (Ba) { return Ba.nome; }), za = function (Ba) { var Ca = ya.indexOf(Ba.nome); return Ca < 0 ? 999 : Ca; };
wa.paineis = wa.paineis.map(function (Ba, Ca) { return { p: Ba, i: Ca }; }).sort(function (Ba, Ca) { return (za(Ba.p) - za(Ca.p)) || (Ba.i - Ca.i); }).map(function (Ba) { return Ba.p; });
if (ua) {
var Aa = wa.paineis.length;
(ia[ua.k] || ia.geral).forEach(function (Ba) {
if (Ba.nome === "Andaime") {
var Ca = null; try { Ca = a.MetalProntasUI && MetalProntasUI.prontaSelecionada ? MetalProntasUI.prontaSelecionada() : null; } catch (Ea) { Ca = null; }
if (!Ca || Ca.tipo !== "andaime") return;
}
if (Ba.nome === "Posição" && !(a.BimGirar90 && BimGirar90.pode())) return;
if (Ba.nome === "Caixa" && !(xa._selecao().length === 2 && xa._trechosSel().length === 1)) return;
if (Ba.nome === "Copiar" && ua.k === "geral" && !(a.HidPavimentosUI && HidPavimentosUI.pode && HidPavimentosUI.pode())) return;
var Da = Ba.ids.map(function (Ea) { return xa._ctxCmd(Ea); }).filter(Boolean);
if (Da.length) wa.paineis.splice(Aa++, 0, { nome: Ba.nome, comandos: Da });
});
}
this._ctx = ua || null;
wa.rotulo = this._rotuloMod();
return true;
},
CONTORNO: { laje: 1, furo: 1, forro: 1, telhado: 1, cobertura: 1, extrusao: 1, revolucao: 1, varredura: 1 },
TRANSFORMAR: { mover: 1, copiar: 1, espelhar: 1, girar: 1, matriz: 1, escala: 1, alinhar: 1, deslocar: 1, aparar: 1, aparar2: 1, "aparar-varios": 1, dividir: 1, apagar: 1, unir: 1, subtrair: 1, empurrar: 1,
volprops: 1, pintar: 1, "remover-pintura": 1, "dividir-face": 1, elevar: 1, apoiar: 1,
fixar: 1, desafixar: 1, similar: 1, "corresp-tipo": 1, juntas: 1, "alternar-uniao": 1, "unir-geo": 1, "desunir-geo": 1 },
NOME_TRANSF: { similar: "Criar similar", "corresp-tipo": "Igualar tipo", juntas: "Juntas de parede", "alternar-uniao": "Alternar união", "unir-geo": "Unir geometria", "desunir-geo": "Desunir geometria" },
TAM_MODIFICAR: da, FIXO: ha,
_ferr: null, _abaOrigem: null, _tinhaCtx: false, CHAVE_ABA: "orcapro:bim:aba-contexto",
armou: function (ua, va) {
this._ferr = ua ? { sub: String(ua), nome: this.NOME_TRANSF[ua] || String(va || ua), modo: this.CONTORNO[ua] ? "contorno" : (this.TRANSFORMAR[ua] ? "transformar" : "colocar") } : null;
},
abaSegue: function (ua) { if (ua != null) n(this.CHAVE_ABA, ua ? null : "0"); return m(this.CHAVE_ABA) !== "0"; },
abaManual: function () { this._abaOrigem = null; },
abaBase: function () { var ua = e(); return this._abaOrigem || (ua ? ua.abaAtiva() : ""); },
_rotuloMod: function () {
var ua = this._ferr, va = this._ctx;
if (ua && ua.modo === "contorno") return "Modificar | Contorno: " + ua.nome;
if (ua && ua.modo === "colocar") return "Modificar | Colocar " + ua.nome;
if (va) return "Modificar | " + va.rot;
return ua ? "Modificar | " + ua.nome : "Modificar";
},
_seguirAba: function (ua) {
var va = e(), wa = this._ferr, xa = !!(wa || this._ctx), ya = va.aba("modificar"); if (!ya) return;
ya.rotulo = this._rotuloMod();
var za = wa ? (wa.modo === "contorno" ? "contorno" : "comando") : (xa ? "selecao" : "");
if ((ua.getAttribute("data-rv-contexto") || "") !== za) { if (za) ua.setAttribute("data-rv-contexto", za); else ua.removeAttribute("data-rv-contexto"); }
var Aa = wa ? wa.sub : (xa ? "sel" : "");
if (Aa !== this._ctxChave) {
var Ba = !!wa && Aa !== this._ctxChave;
if (this.abaSegue()) {
if (xa && (!this._tinhaCtx || Ba) && va.abaAtiva() !== "modificar") { this._abaOrigem = va.abaAtiva(); va.irPara("modificar"); }
else if (!xa && this._tinhaCtx && this._abaOrigem && va.abaAtiva() === "modificar") va.irPara(this._abaOrigem);
}
if (!xa) this._abaOrigem = null;
this._ctxChave = Aa; this._tinhaCtx = xa;
}
if (this.abaSegue()) ua.removeAttribute("data-rv-aba-fixa"); else ua.setAttribute("data-rv-aba-fixa", "1");
if (ua.getAttribute("data-rv-aba-ativa") !== va.abaAtiva()) ua.setAttribute("data-rv-aba-ativa", va.abaAtiva());
},
tamanhos: function (ua, va) {
if (!this.organizado()) return null;
var wa = this, xa = !!(this._ferr || this._ctx);
if (ua === "modificar" && !this._ehCtx(va) && va.nome !== "Mais") return b(va.comandos).map(function (za) {
var Aa = da[za.id] || "p";
return xa && Aa === "p" && va.nome === "Geometria" ? "i" : Aa;
});
var ya = fa[ua + "|" + va.nome];
if (ya) return b(va.comandos).map(function (za) { return ya[za.id] ? "g" : "p"; });
if (ea[ua]) return b(va.comandos).map(function (za) { return za.grande ? "g" : "p"; });
if (ua === "vista" && va.nome === "Janelas") return b(va.comandos).map(function (za) { return { "fx-alternar-janelas": 1, "lado-a-lado": 1, "fx-interface": 1, "fx-tema-desenho": 1 }[za.id] ? "g" : "i"; });
void wa; return null;
},
recolhe: function (ua, va) { return va === ha ? -1 : ((ga[ua] || {})[va] || 0); },
painelSelecionar: function () {
var ua = e(); if (!this.organizado() || !ua.comando("fx-modificar")) return null;
var va = ua.comando("fx-modificar"), wa = ua.disponibilidade("fx-modificar");
return { nome: "Selecionar", comandos: [{ id: "fx-modificar", rotulo: c(va.rotulo), linhas: [c(va.rotulo)], icone: va.icone || "quadrado", dica: c(va.dica), tipo: "alterna", grande: true, pro: false,
ativo: !this._ferr && !this._m2, habilitado: wa.ok, motivo: wa.motivo, emBreve: false, itens: [] }] };
},
_ctxObjs: null,
_ctxCmd: function (ua) {
if (!this._ctxObjs) this._ctxObjs = {};
if (!this._ctxObjs[ua]) this._ctxObjs[ua] = this._novo(ua);
return this._ctxObjs[ua];
},
_api: function () { var ua = h(); try { return ua && ua.precisao ? ua.precisao() : null; } catch (va) { return null; } },
_exec: function (ua) { var va = f(); if (va && va.executar) return va.executar(ua); var wa = g(); return wa ? wa.executar(ua) : null; },
_vx: function () { var ua = p(); try { return ua && ua._bimVxEst ? ua._bimVxEst() : null; } catch (va) { return null; } },
_ativa2d: function () {
var ua = this._vx(), va = a.Bim2D;
try { return ua && va && va.ehVista2d && va.ehVista2d(ua.ativa) ? ua.ativa : null; } catch (wa) { return null; }
},
_precisaSel: function (ua) {
var va = this._selecao();
if (!va.length) { var wa = "Selecione um ou mais elementos primeiro (clique; Ctrl+clique soma; arraste em janela)" + (ua ? " e use " + ua : "") + "."; k(wa); l(wa, "aviso"); }
return va;
},
_garantirProps: function () {
var ua = f(); if (!ua || !ua._raiz) return;
var va = ua.doca && ua.doca();
if (va && va.mostrar) { va.mostrar("props"); return; }
try { if (ua._raiz.getAttribute("data-rv-lateral-off") === "1") ua.alternarLateralFixa(false); } catch (wa) {}
ua._raiz.removeAttribute("data-fx-sem-props");
},
_focarProp: function (ua, va) {
var wa = f(), xa = j();
this._garantirProps();
var ya = null;
for (var za = 0; xa && za < ua.length && !ya; za++) ya = xa.querySelector('.rv-props [data-rv-p="' + ua[za] + '"]');
if (!ya) return false;
try { ya.scrollIntoView({ block: "center" }); } catch (Aa) {}
try { ya.focus(); } catch (Aa) {}
ya.classList.add("fx-realce");
setTimeout(function () { try { ya.classList.remove("fx-realce"); } catch (Aa) {} }, 1600);
k(va);
return true;
},
acoes: function () {
var ua = this, va = {};
va["fx-modificar"] = function () {
var wa = 0, xa = g(); try { wa = xa ? xa.cancelar() : 0; } catch (Aa) {}
if (ua._m2) { ua.medir2d(false); wa++; }
try { if (a.BimInstUI && BimInstUI.sairDaFerramenta && BimInstUI.sairDaFerramenta()) wa++; } catch (Aa) {}
var ya = ua._api(), za = j();
try { if (ya && ya.ferramenta && ya.ferramenta() && za) za.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true })); } catch (Aa) {}
k((wa ? "Ferramenta solta. " : "") + "Modificar: clique seleciona, Ctrl+clique soma, arrastar faz janela; Esc limpa.");
return true;
};
va["fx-propriedades"] = function () {
var wa = f(); if (!wa || !wa._raiz) return false;
var xa = wa.doca && wa.doca();
if (xa) {
var ya = !!(xa.layout() && xa.layout().rec.props);
if (ya) xa.mostrar("props"); else xa.recolher("props", true);
k(ya ? "Propriedades à vista." : "Propriedades recolhida na borda (a aba traz de volta; o botão também).");
return true;
}
var za = wa._raiz.getAttribute("data-rv-lateral-off") === "1" || wa._raiz.getAttribute("data-fx-sem-props") === "1";
if (za) { wa._raiz.removeAttribute("data-fx-sem-props"); if (wa._raiz.getAttribute("data-rv-lateral-off") === "1") wa.alternarLateralFixa(false); }
else { wa._raiz.setAttribute("data-fx-sem-props", "1"); if (wa._raiz.getAttribute("data-fx-sem-nav") === "1") wa.alternarLateralFixa(true); }
ua._relayout();
k(za ? "Propriedades à vista." : "Propriedades escondida (o botão traz de volta).");
return true;
};
va["fx-filtro-selecao"] = function () { return ua.filtroSelecao(); };
va["fx-copiar-area"] = function () {
var wa = ua._api(), xa = [];
try { xa = wa && wa.selecao ? wa.selecao() : []; } catch (za) { xa = []; }
if (!xa.length) {
var ya = ua._selecao().length ? "A área de transferência leva elementos modelados aqui; a peça do IFC importado não se copia (o arquivo é de outro programa)." : "Selecione o que vai copiar.";
k(ya); l(ya, "aviso"); return true;
}
ua._clip = { ids: xa.slice(), em: Date.now() };
k(xa.length + (xa.length === 1 ? " elemento copiado" : " elementos copiados") + " para a área de transferência. Colar pede o ponto base e o destino.");
return true;
};
va["fx-colar"] = function () {
var wa = ua._clip, xa = h();
if (!wa || !wa.ids.length) { var ya = "A área de transferência está vazia: selecione e use Copiar (Ctrl+C) antes."; k(ya); l(ya, "aviso"); return true; }
var za = []; try { za = xa.selecionar(wa.ids.map(function (Ba) { return "edit:" + Ba; }), "trocar") || []; } catch (Ba) { za = []; }
if (!za.length) { var Aa = "Os elementos copiados não existem mais no modelo (apagados ou desfeitos)."; k(Aa); l(Aa, "aviso"); ua._clip = null; return true; }
ua._exec("copiar");
k("Colar: clique o ponto base e depois o destino (" + za.length + (za.length === 1 ? " elemento" : " elementos") + "). Esc encerra.");
return true;
};
va["fx-colar-alinhado"] = function () {
var wa = ua._clip, xa = h();
if (wa && wa.ids.length) { try { xa.selecionar(wa.ids.map(function (za) { return "edit:" + za; }), "trocar"); } catch (za) {} }
if (!ua._selecao().length) { var ya = "Copie (ou selecione) o grupo que vai colar nos níveis."; k(ya); l(ya, "aviso"); return true; }
ua._exec("colar-niveis");
return true;
};
va["fx-excluir"] = function () {
var wa = ua._precisaSel("Excluir"); if (!wa.length) return true;
var xa = i(); if (xa && xa.apagar) { xa.apagar(xa.alvos ? xa.alvos() : wa); return true; }
return false;
};
va["fx-ocultar"] = function () { var wa = i(), xa = ua._precisaSel("Ocultar"); if (xa.length && wa) wa.ocultar(wa.alvos()); return true; };
va["fx-isolar"] = function () { var wa = i(), xa = ua._precisaSel("Isolar"); if (xa.length && wa) wa.isolar(wa.alvos()); return true; };
va["fx-restaurar-temp"] = function () { var wa = i(); if (wa && wa.mostrarTodos) wa.mostrarTodos(); else { var xa = h(); if (xa && xa.restaurarVisibilidade) xa.restaurarVisibilidade(); k("Tudo visível de novo."); } return true; };
va["fx-sobrepor"] = function () {
if (ua._ativa2d()) return ua._exec("vg-vista") !== false;
var wa = "Sobrepor gráficos vale na vista 2D (planta, corte, elevação): abra uma e use de novo. No 3D, use Vista › Gráficos › Cores por categoria (a sobreposição por elemento ainda não existe).";
k(wa); l(wa, "aviso"); return true;
};
va["fx-filtros"] = function () {
if (ua._ativa2d()) return ua._exec("vg-vista") !== false;
var wa = "Os filtros da vista ficam na Visibilidade/Gráficos da vista 2D (aba Filtros): abra uma planta, corte ou elevação e use de novo.";
k(wa); l(wa, "aviso"); return true;
};
va["fx-caixa-selecao"] = function () { ua.caixaSelecao(); return true; };
va["fx-linhas-finas"] = function (wa) { ua.linhasFinas(wa && wa.ligado != null ? !!wa.ligado : null); return true; };
va["fx-vista-3d"] = function () {
var wa = p(), xa = h();
try { if (wa && wa._bimVxAtivar) wa._bimVxAtivar("3d"); } catch (ya) {}
try { if (xa && xa.home) xa.home(); } catch (ya) {}
k("Vista {3D}: o modelo inteiro enquadrado.");
return true;
};
va["fx-recuperar-vista"] = function () {
var wa = p(), xa = h(), ya = null;
try { if (wa && wa._bimVxAtivar) wa._bimVxAtivar("3d"); } catch (za) {}
try { ya = (xa && xa.recuperarVista) ? xa.recuperarVista({ origem: "comando" }) : null; } catch (za) { ya = null; }
if (!ya || !ya.ok) { k("O 3D não está aberto — abra um modelo ou a área de teste."); return true; }
k(ya.feito.length ? "Vista 3D recuperada (" + ya.feito.join(", ") + "). O modelo inteiro está enquadrado." : "Vista 3D recuperada: nada estava escondendo o modelo. O modelo inteiro está enquadrado.");
return true;
};
va["fx-carimbo"] = function () {
var wa = ua._vx(), xa = null, ya = p(), za = f();
if (wa) wa.lista.forEach(function (Aa) { if (Aa.id === wa.ativa && Aa.tipo === "folha") xa = Aa; });
if (xa) {
try { ua._garantirProps(); } catch (Aa) {}
k("Carimbo da folha \"" + (xa.nome || "") + "\": os campos estão em Propriedades.");
return true;
}
try { if (ya && ya.bimPranchas) ya.bimPranchas(); } catch (Aa) {}
k("Abra uma folha nas Pranchas: os campos do carimbo aparecem em Propriedades.");
return true;
};
va["fx-alternar-janelas"] = function () { ua.menuJanelas(); return true; };
va["fx-fechar-inativas"] = function () {
var wa = ua._vx(), xa = p(); if (!wa || !xa || !xa._bimVxFechar) return false;
var ya = wa.lista.filter(function (Aa) { return Aa.id !== wa.ativa; }).map(function (Aa) { return Aa.id; });
ya.forEach(function (Aa) { try { xa._bimVxFechar(Aa); } catch (Ba) {} });
var za = wa.lista.length;
k(ya.length ? ya.length + (ya.length === 1 ? " vista inativa fechada" : " vistas inativas fechadas") + (za ? "." : " — fica a {3D}.") : "Nenhuma vista inativa para fechar.");
return true;
};
va["fx-guia-vistas"] = function () {
var wa = ua._vx(), xa = p(); if (!wa || !xa || !xa._bimVxLayout) return false;
wa.lado = false; wa.max = null; xa._bimVxLayout();
k("Vistas em guias: uma de cada vez (Vistas lado a lado volta à grade).");
return true;
};
va["fx-tema-desenho"] = function () {
var wa = f(); if (!wa || !wa.trocarTemaDesenho) return false;
var xa = wa.trocarTemaDesenho(); k("Área de desenho " + (xa === "escuro" ? "escura" : "clara") + " (a interface, a folha e o PDF continuam como estão)."); return true;
};
va["fx-interface"] = function () { ua.menuInterface(); return true; };
va["ctx-tipo"] = function () {
if (ua._ctx && ua._ctx.k !== "geral" && ua._focarProp(["itp:material", "it:material", "ik:dn", "ik:material"], "Tipo/material do elemento em Propriedades: a troca vale para a seleção (um Ctrl+Z).")) return true;
var wa = i(); if (wa && wa.trocarTipo) { wa.trocarTipo(); return true; }
return false;
};
va["ctx-dn"] = function () {
if (ua._focarProp(["it:dn", "ik:dn"], "Diâmetro/tamanho em Propriedades: escolha na lista (um Ctrl+Z desfaz).")) return true;
var wa = "Este elemento não tem diâmetro para trocar."; k(wa); l(wa, "aviso"); return true;
};
va["ctx-girar90"] = function () {
if (a.BimGirar90 && BimGirar90.girar(90)) return true;
var wa = "Selecione uma peça solta para girar (a porta e a janela seguem a parede)."; k(wa); l(wa, "aviso"); return true;
};
va["ctx-andaime-pranchas"] = function () {
var wa = a.AndaimeUI;
if (!wa || !wa.pranchasExecutivas) { var xa = "Pranchas do andaime: o módulo não carregou."; k(xa); l(xa, "erro"); return true; }
try { wa.pranchasExecutivas(); } catch (ya) { l("Andaime: " + (ya && ya.message ? ya.message : ya), "erro", 8000); }
return true;
};
va["ctx-sel-tipo"] = function () { return ua._selPor("tipo"); };
va["ctx-sel-cat"] = function () { return ua._selPor("cat"); };
va["ctx-sel-trecho"] = function () { var wa = a.HidSelRedeUI; return !!wa && (wa.selecionarTrecho() || true); };
va["ctx-sel-sistema"] = function () { var wa = a.HidSelRedeUI; return !!wa && (wa.selecionarSistema() || true); };
va["ctx-sel-dn"] = function () { var wa = a.HidSelRedeUI; return !!wa && (wa.selecionarDn() || true); };
va["ctx-isolar-sistema"] = function () { var wa = a.HidSelRedeUI; return !!wa && (wa.isolarSistema() || true); };
va["ctx-trocar-sistema"] = function () { var wa = a.HidSelRedeUI; return !!wa && (wa.trocarSistema() || true); };
va["ctx-nome-prumada"] = function () { var wa = a.HidEtiquetasUI; return !!wa && (wa.nomePrumada() || true); };
va["ctx-hid-pavimentos"] = function () { var wa = a.HidPavimentosUI; return !!wa && (wa.abrir() || true); };
va["ctx-hid-atribuir-pav"] = function () { var wa = a.HidPavimentosUI; return !!wa && (wa.abrirAtribuir() || true); };
va["fx-medir-longo"] = function () { return ua.medirAoLongo(); };
va["fx-mao"] = function () { var wa = a.FerramaoUI; if (!wa) { ua._aviso("Ferramentas na mão: o módulo js/ferramaoui.js não carregou."); return true; } wa.abrir(); return true; };
va["fx-linhas-ocultas-exibir"] = function () { return ua.linhasOcultas(true); };
va["fx-linhas-ocultas-remover"] = function () { return ua.linhasOcultas(false); };
va["fx-titulo-folha"] = function () { return ua.tituloFolha(); };
va["ctx-inclinacao"] = function () { return ua.inclinacaoTela(); };
va["ctx-isolamento"] = function () { return ua.isolamentoTela(); };
va["ctx-conectar"] = function () { return ua.conectarTela(); };
va["ctx-ajustar-caixa"] = function () { return ua.ajustarCaixaTela(); };
va["ctx-conectar-altura"] = function () { return ua.conectarAlturaTela(); };
["dividir", "unir", "estender", "desvio", "alinhar", "inspecao", "unirconexao"].forEach(function (wa) { va["ctx-ed-" + wa] = function () { var xa = a.HidEditarUI; if (xa && xa.fita) return xa.fita(wa); ua._aviso("Editar tubo: o módulo js/hideditarui.js não carregou."); return true; }; });
this.grupos().forEach(function (wa) { va[wa.grupo] = function () { return ua.menuGrupo(wa.grupo); }; });
x.concat(y).forEach(function (wa) {
if (!wa.alias || va[wa.id]) return;
va[wa.id] = function () {
var xa = g(), ya = xa ? xa.executar(wa.alias) : null;
if (ya && !ya.ok && ya.motivo) { k(ya.motivo); l(ya.motivo, "aviso"); }
return true;
};
});
return va;
},
medirTrena: function (ua, va) {
if (this._ativa2d()) {
var wa = !(this._m2 && !this._m2.longo);
this.medir2d(wa);
try { var xa = e(); if (xa && xa.comando("medir")) xa.setAtivo("medir", wa); } catch (ya) {}
return true;
}
if (this._m2) this.medir2d(false);
return va ? va(ua) : false;
},
grupos: function () {
var ua = [];
$.forEach(function (va) { b(va.paineis).forEach(function (wa) { b(wa.ids).forEach(function (xa) { if (xa && typeof xa === "object") ua.push(xa); }); }); });
return ua;
},
menuGrupo: function (ua) {
var va = this, wa = e(), xa = wa ? wa.comando(ua) : null; if (!xa) return false;
var ya = [{ tit: c(xa.rotulo).replace(/\s*\n\s*/g, " ") }].concat(b(xa.itens).map(function (za) {
var Aa = wa.disponibilidade(za.id), Ba = va.tecla(za.id);
return { id: za.id, rot: c(za.rotulo).replace(/\s*\n\s*/g, " "), dir: Ba || "", check: za.tipo === "alterna" ? wa.ativo(za.id) : null,
off: Aa.ok || Aa.emBreve ? "" : Aa.motivo,
fn: function () { va._exec(za.id); } };
}));
this._abrirMenu(this._ancora(ua), ya, "grupo");
return true;
},
_selPor: function (ua) {
var va = i(), wa = this._selecao();
if (!wa.length || !va || !va.selecionarPor) { this._precisaSel(); return true; }
var xa = va.selecionarPor(wa[wa.length - 1], ua, "projeto", null, false);
if (!xa || !xa.length) k("Nenhum outro elemento com o mesmo " + (ua === "tipo" ? "tipo" : "categoria") + " para selecionar.");
return true;
},
caixaSelecao: function () {
var ua = this._precisaSel("a Caixa de seleção (BX)"); if (!ua.length) return { ok: false, motivo: "sem selecao" };
var va = h(), wa = p();
if (!va || !va.caixaUids || !va.caixaCorteEm) { k("A caixa de seleção precisa do visualizador 3D carregado."); return { ok: false }; }
var xa = va.caixaUids(ua);
if (!xa) { var ya = "Os elementos selecionados não têm geometria no 3D (anotação, cota ou vista)."; k(ya); l(ya, "aviso"); return { ok: false, motivo: "sem geometria" }; }
var za = Math.max(0.1, (xa.max[0] - xa.min[0]) * 0.05), Aa = Math.max(0.1, (xa.max[1] - xa.min[1]) * 0.05), Ba = Math.max(0.1, (xa.max[2] - xa.min[2]) * 0.05);
var Ca = [xa.min[0] - za, xa.min[1] - Aa, xa.min[2] - Ba], Da = [xa.max[0] + za, xa.max[1] + Aa, xa.max[2] + Ba];
try { if (wa && wa._bimVxAtivar && wa._bimVxEst && wa._bimVxEst().ativa !== "3d") wa._bimVxAtivar("3d"); } catch (Ga) {}
var Ea = !!va.caixaCorteEm(Ca, Da, [0.62, 0.48, 0.62]);
try { var Fa = e(); if (Fa && Ea) { Fa.setAtivo("caixa-corte", true); } } catch (Ga) {}
k(Ea ? "Caixa de seleção: " + ua.length + (ua.length === 1 ? " elemento isolado" : " elementos isolados") + " na vista {3D} por uma caixa de corte justa. Desligue a Caixa de corte (tecla C) para ver tudo." : "Não consegui ligar a caixa de corte.");
return { ok: Ea, min: Ca, max: Da, n: ua.length };
},
comprimentoPolilinha: function (ua) {
var va = 0, wa = b(ua);
for (var xa = 1; xa < wa.length; xa++) { var ya = wa[xa].x - wa[xa - 1].x, za = wa[xa].y - wa[xa - 1].y; va += Math.sqrt(ya * ya + za * za); }
return va;
},
comprimentoTubos: function (ua, va) {
var wa = {}; b(ua && ua.instalacoes && ua.instalacoes.trechos).forEach(function (Aa) { wa["edit:" + Aa.id] = Aa; });
var xa = 0, ya = 0, za = 0;
b(va).forEach(function (Aa) { var Ba = wa[Aa]; if (!Ba || !Ba.p1 || !Ba.p2) { za++; return; } xa += s(Ba.p1, Ba.p2); ya++; });
return { total: xa, n: ya, outros: za };
},
titulosNaFolha: function (ua, va) {
var wa = JSON.parse(JSON.stringify(ua || {})), xa = b(wa.blocos), ya = [];
xa.forEach(function (Ba, Ca) { if (Ba && Ba.tipo === "viewport") ya.push(Ca); });
if (!ya.length) return { n: 0, folha: wa, msg: "Esta folha não tem vista posicionada: arraste uma planta ou um corte do Navegador para ela (ou Folhas › Posicionar vista)." };
if (va >= 0 && xa[va] && xa[va].tipo === "viewport") {
var za = xa[va].mostrarTitulo === false;
xa[va].mostrarTitulo = za;
return { n: 1, folha: wa, acao: za ? "mostrar" : "ocultar", msg: "Título da vista \"" + (xa[va].tituloVista || "") + "\" " + (za ? "posto na folha." : "escondido (o botão traz de volta).") };
}
var Aa = 0; ya.forEach(function (Ba) { if (xa[Ba].mostrarTitulo === false) { xa[Ba].mostrarTitulo = true; Aa++; } });
return { n: Aa, folha: wa, acao: "mostrar", msg: Aa ? "Título posto em " + Aa + (Aa === 1 ? " vista" : " vistas") + " da folha." : "Todas as vistas desta folha já mostram o título (selecione uma vista na folha para esconder o dela)." };
},
_trechos: function (ua) { var va = {}; b(ua && ua.instalacoes && ua.instalacoes.trechos).forEach(function (wa) { if (wa && wa.id != null) va[wa.id] = wa; }); return va; },
opsInclinacao: function (ua, va, wa, xa) {
var ya = Number(String(xa == null ? "" : xa).replace(",", "."));
if (String(xa == null ? "" : xa).trim() === "" || !isFinite(ya) || ya < 0 || ya > 100) return { ok: false, erro: "Inclinação inválida: digite de 0 a 100 (%).", ops: [] };
if (!ua || !ua.moverCota) return { ok: false, erro: "O motor das instalações não está carregado.", ops: [] };
var za = b(va && va.instalacoes && va.instalacoes.trechos).map(function (Ja) { var Ka = {}; for (var La in Ja) if (Ja.hasOwnProperty(La)) Ka[La] = Ja[La]; Ka.p1 = t(Ja.p1); Ka.p2 = t(Ja.p2); return Ka; });
var Aa = { instalacoes: { trechos: za } }, Ba = {}, Ca = {}, Da = [], Ea = 0;
za.forEach(function (Ja) { Ba[Ja.id] = Ja; });
for (var Fa = 0; Fa < b(wa).length; Fa++) {
var Ga = Ba[wa[Fa]]; if (!Ga) continue;
var Ha = Math.sqrt(Math.pow(Ga.p2.x - Ga.p1.x, 2) + Math.pow(Ga.p2.z - Ga.p1.z, 2));
if (!(Ha > u)) return { ok: false, erro: "O trecho " + Ga.id + " é vertical (prumada): inclinação não se aplica.", ops: [] };
var Ia = ua.moverCota(Aa, Ga.id, "p2", r(Ga.p1.y - Ha * ya / 100));
if (!Ia || !Ia.ok) return { ok: false, erro: (Ia && Ia.erro) || "A inclinação não coube.", ops: [] };
Ia.ops.forEach(function (Ja) { var Ka = Ba[Ja.id]; if (Ka) { Ka.p1 = t(Ja.p1); Ka.p2 = t(Ja.p2); } if (!Ca[Ja.id]) Da.push(Ja.id); Ca[Ja.id] = Ja; });
Ea++;
}
if (!Ea) return { ok: false, erro: "Selecione um tubo para mudar a inclinação.", ops: [] };
return { ok: true, n: Ea, ops: Da.map(function (Ja) { return Ca[Ja]; }) };
},
opsIsolamento: function (ua, va, wa) {
if (!ua || !ua.MATERIAIS) return { ok: false, erro: "O motor das instalações não está carregado.", ops: [], nao: [] };
var xa = this._trechos(va), ya = [], za = [], Aa = {};
b(wa).forEach(function (Ba) {
var Ca = xa[Ba]; if (!Ca) return;
var Da = ua.MATERIAIS[Ca.material] || {}, Ea = b(Da.isos), Fa = Da.nome || Ca.material;
if (Ea.length < 2) { var Ga = Ea.length ? Fa + ": sempre " + (Ea[0] === "com" ? "isolado" : Ea[0]) : Fa + ": não tem opção de isolamento"; if (!Aa[Ga]) { Aa[Ga] = 1; za.push(Ga); } return; }
var Ha = Ea.indexOf(Ca.iso) >= 0 ? Ca.iso : (Ea.indexOf(Da.iso) >= 0 ? Da.iso : Ea[0]);
ya.push({ op: "instAlterar", id: Ca.id, iso: Ea[(Ea.indexOf(Ha) + 1) % Ea.length] });
});
if (!ya.length) return { ok: false, erro: za.length ? "Nada mudou — " + za.join("; ") + "." : "Selecione um tubo para pôr ou tirar o isolamento.", ops: [], nao: za };
return { ok: true, ops: ya, nao: za };
},
opsConectar: function (ua, va, wa, xa) {
if (!ua || !ua.opDoTrecho || !ua.dividirTrecho) return { ok: false, erro: "O motor das instalações não está carregado.", ops: [] };
var ya = b(va && va.instalacoes && va.instalacoes.trechos), za = this._trechos(va), Aa = za[wa], Ba = za[xa];
if (!Aa || !Ba || Aa === Ba) return { ok: false, erro: "Selecione dois tubos: o que vai ligar e, com Ctrl+clique, o de destino.", ops: [] };
if (Aa.sistema !== Ba.sistema) return { ok: false, erro: "Os tubos são de sistemas diferentes (" + Aa.sistema + " × " + Ba.sistema + "): não se ligam.", ops: [] };
if (["p1", "p2"].some(function (Ia) { return s(Aa[Ia], Ba.p1) <= u || s(Aa[Ia], Ba.p2) <= u; })) return { ok: false, erro: "Os dois tubos já estão ligados.", ops: [] };
var Ca = function (Ia) { return !ya.some(function (Ja) { return Ja.id !== Aa.id && (s(Ja.p1, Aa[Ia]) <= u || s(Ja.p2, Aa[Ia]) <= u); }); };
var Da = ["p1", "p2"].filter(Ca);
if (!Da.length) return { ok: false, erro: "O 1º tubo não tem ponta livre: as duas já estão ligadas.", ops: [] };
var Ea = null;
Da.forEach(function (Ia) {
var Ja = Aa[Ia];
["p1", "p2"].forEach(function (Pa) { var Qa = s(Ja, Ba[Pa]); if (!Ea || Qa < Ea.d) Ea = { k: Ia, d: Qa, P: t(Ba[Pa]), meio: false }; });
var Ka = { x: Ba.p2.x - Ba.p1.x, y: Ba.p2.y - Ba.p1.y, z: Ba.p2.z - Ba.p1.z }, La = Ka.x * Ka.x + Ka.y * Ka.y + Ka.z * Ka.z;
if (La > 0) {
var Ma = ((Ja.x - Ba.p1.x) * Ka.x + (Ja.y - Ba.p1.y) * Ka.y + (Ja.z - Ba.p1.z) * Ka.z) / La;
if (Ma > 0.001 && Ma < 0.999) { var Na = { x: Ba.p1.x + Ka.x * Ma, y: Ba.p1.y + Ka.y * Ma, z: Ba.p1.z + Ka.z * Ma }, Oa = s(Ja, Na); if (Oa < Ea.d - 1e-9) Ea = { k: Ia, d: Oa, P: Na, meio: true }; }
}
});
if (Ea.d <= u) return { ok: false, erro: "Os dois tubos já estão ligados.", ops: [] };
var Fa = [];
if (Ea.meio) {
var Ga = ua.dividirTrecho(va, Ba.id, Ea.P);
if (!Ga || Ga.length !== 2) return { ok: false, erro: "Não deu para dividir o 2º tubo nesse ponto (perto demais da ponta).", ops: [] };
Fa = Fa.concat(Ga); Ea.P = t(Ga[0].p2);
}
var Ha = ua.opDoTrecho(Aa); Ha[Ea.k] = t(Ea.P);
if (Ha.continua === Ea.k) delete Ha.continua; else if (Ha.continua === "ambos") Ha.continua = Ea.k === "p1" ? "p2" : "p1";
if (!(s(Ha.p1, Ha.p2) > u)) return { ok: false, erro: "O 1º tubo ficaria sem comprimento.", ops: [] };
Fa.push(Ha);
return { ok: true, ops: Fa, meio: Ea.meio, ponta: Ea.k, d: Ea.d };
},
_estadoEd: function () { var ua = h(); try { var va = ua && ua.editarEstado ? ua.editarEstado() : null; return va ? va.estado : null; } catch (wa) { return null; } },
_trechosSel: function () { var ua = this._trechos(this._estadoEd()), va = []; this._selecao().forEach(function (wa) { var xa = String(wa).replace(/^edit:/, ""); if (/^edit:/.test(wa) && ua[xa] && va.indexOf(xa) < 0) va.push(xa); }); return va; },
_despachar: function (ua, va) {
var wa = a.BimPropsUI, xa = h();
var ya = ua.some(function (za) { return za && za.op === "trecho"; });
try { if (wa && wa.despachar && !ya) return !!wa.despachar(ua, va); } catch (za) {}
try { return !!(xa && xa.editarLote && xa.editarLote({ op: "lote", id: "fx-" + Date.now().toString(36), origem: "fita", pedido: va, ops: ua })); } catch (za) { return false; }
},
_aviso: function (ua) { k(ua); l(ua, "aviso"); },
medirAoLongo: function () {
if (this._ativa2d()) { this.medir2d(!(this._m2 && this._m2.longo), true); return true; }
if (this._m2) this.medir2d(false);
var ua = this.comprimentoTubos(this._estadoEd(), this._selecao());
if (!ua.n) { this._aviso("Medir ao longo: abra uma planta, corte ou elevação (cada clique soma um trecho) ou selecione tubos no 3D (soma o comprimento deles)."); return true; }
var va = "Ao longo: " + (Math.round(ua.total * 1000) / 1000).toFixed(3).replace(".", ",") + " m em " + ua.n + (ua.n === 1 ? " tubo" : " tubos") + (ua.outros ? " (" + ua.outros + " outro(s) elemento(s) da seleção fora da soma)" : "") + ".";
this._medLongo = ua; k(va);
return true;
},
linhasOcultas: function (ua) {
var va = h(), wa = this._selecao(), xa = p();
if (!va || !va.linhasOcultas) { k("As linhas ocultas precisam do visualizador 3D carregado."); return false; }
if (ua) {
if (!wa.length) { this._precisaSel("Exibir linhas ocultas"); return true; }
try { if (xa && xa._bimVxAtivar && xa._bimVxEst && xa._bimVxEst().ativa !== "3d") xa._bimVxAtivar("3d"); } catch (Ba) {}
var ya = va.linhasOcultas(wa, true);
var za = false; try { za = !!(va.linhasOcultasEstado && va.linhasOcultasEstado().cortou); } catch (Ba) {}
if (ya) k("Linhas ocultas: as arestas de " + ya + (ya === 1 ? " elemento" : " elementos") + " tracejadas no {3D}, também o que está atrás de outro." + (za ? " A seleção é grande: o resto ficou de fora (selecione menos)." : "") + " Remover linhas ocultas tira.");
else this._aviso("Os selecionados não têm geometria no 3D (anotação, cota ou vista).");
return true;
}
var Aa = va.linhasOcultas(wa.length ? wa : null, false);
k(Aa ? "Linhas ocultas removidas de " + Aa + (Aa === 1 ? " elemento." : " elementos.") : "Nenhuma linha oculta para remover" + (wa.length ? " nos selecionados." : "."));
return true;
},
tituloFolha: function () {
var ua = this._vx(), va = null, wa = p(), xa = a.BimFolhaUI;
if (ua) ua.lista.forEach(function (Ba) { if (Ba.id === ua.ativa && Ba.tipo === "folha") va = Ba; });
var ya = va && xa && xa.achar ? xa.achar(va.id) : null;
if (!ya) {
try { if (wa && wa.bimPranchas) wa.bimPranchas(); } catch (Ba) {}
k("Título da vista: abra uma folha. Com uma vista posicionada selecionada, mostra ou esconde o título dela; sem seleção, põe o título em todas.");
return true;
}
var za = xa._sel && xa._sel.id === va.id ? xa._sel.ix : -1, Aa = this.titulosNaFolha(ya.folha, za);
if (Aa.n) { xa.gravarFolha(ya, Aa.folha); xa.pintar(va.id); if (za >= 0 && xa._pintarProps) xa._pintarProps(); }
k(Aa.msg);
return true;
},
inclinacaoTela: function () {
var ua = this._trechosSel(), va = this, wa = this._estadoEd();
if (!ua.length) { this._aviso("Inclinação: selecione um ou mais tubos."); return true; }
var xa = this._trechos(wa)[ua[0]], ya = xa ? Math.sqrt(Math.pow(xa.p2.x - xa.p1.x, 2) + Math.pow(xa.p2.z - xa.p1.z, 2)) : 0;
var za = ya > u ? (Math.round((xa.p1.y - xa.p2.y) / ya * 10000) / 100) : 0;
if (!a.UI || !a.UI.modal) return false;
a.UI.modal("Inclinação do trecho", '<label style="display:flex;gap:8px;align-items:center">Inclinação (%) <input data-fx-incl type="text" inputmode="decimal" style="width:7em" value="' + d(String(za).replace(".", ",")) + '"></label>' +
'<p class="muted" style="margin:8px 0 0">' + ua.length + (ua.length === 1 ? " trecho" : " trechos") + ". A ponta final desce a partir da inicial (esgoto e pluvial escoam da inicial para a final); as pontas ligadas nela vão junto. Um Ctrl+Z desfaz.</p>", [
{ texto: "Cancelar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } },
{ texto: "Aplicar", onClick: function () { var Aa = j(), Ba = Aa && Aa.querySelector("[data-fx-incl]"), Ca = Ba ? Ba.value : ""; a.UI.fecharModal(); va.aplicarInclinacao(ua, Ca); } }
]);
return true;
},
aplicarInclinacao: function (ua, va) {
var wa = this.opsInclinacao(a.BimInst, this._estadoEd(), ua, va);
if (!wa.ok) { this._aviso(wa.erro); return wa; }
if (!this._despachar(wa.ops, "Inclinação")) { this._aviso("O editor recusou a mudança de inclinação."); return { ok: false }; }
k("Inclinação " + String(va).replace(".", ",") + " % em " + wa.n + (wa.n === 1 ? " trecho" : " trechos") + " (" + wa.ops.length + " trecho(s) acompanharam). Um Ctrl+Z desfaz.");
return wa;
},
isolamentoTela: function () {
var ua = this._trechosSel();
if (!ua.length) { this._aviso("Isolamento: selecione um ou mais tubos."); return true; }
var va = this.opsIsolamento(a.BimInst, this._estadoEd(), ua);
if (!va.ok) { this._aviso(va.erro); return true; }
if (!this._despachar(va.ops, "Isolamento")) { this._aviso("O editor recusou a troca do isolamento."); return true; }
k("Isolamento trocado em " + va.ops.length + (va.ops.length === 1 ? " trecho" : " trechos") + " (" + va.ops.map(function (wa) { return wa.iso; }).join(", ") + ")" + (va.nao.length ? "; sem mudança — " + va.nao.join("; ") : "") + ".");
return true;
},
conectarTela: function () {
var ua = this._trechosSel();
if (ua.length < 2) { this._aviso("Conectar a: selecione o tubo que vai ligar e, com Ctrl+clique, o tubo de destino; depois clique em Conectar a."); return true; }
var va = this.opsConectar(a.BimInst, this._estadoEd(), ua[0], ua[1]);
if (!va.ok) { this._aviso(va.erro); return true; }
if (!this._despachar(va.ops, "Conectar a")) { this._aviso("O editor recusou a ligação."); return true; }
k("Ligado: a ponta livre do " + ua[0] + " foi " + (va.meio ? "ao meio do " + ua[1] + " (dividido no nó)" : "à ponta do " + ua[1]) + ". Um Ctrl+Z desfaz.");
return true;
},
ajustarCaixaTela: function () {
var ua = a.HidSelRede, va = h();
if (!ua || !ua.ajustarCaixaAoTubo || !va || !va.familiaAvaliar) { this._aviso("O motor de ajuste da caixa (js/hidselrede.js) não carregou nesta página."); return true; }
var wa = ua.ajustarCaixaAoTubo(this._estadoEd(), function (xa, ya, za) { return va.familiaAvaliar(xa, ya, za); }, this._selecao());
if (!wa.ok) { this._aviso(wa.erro); return true; }
if (wa.ops.length && !this._despachar(wa.ops, "Ajustar caixa ao tubo")) { this._aviso("O editor recusou o ajuste da caixa."); return true; }
k(wa.texto + (wa.ops.length ? " Um Ctrl+Z desfaz." : ""));
return true;
},
conectarAlturaTela: function () {
var ua = this._trechosSel(), va = a.BimInstConectar;
if (ua.length < 2) { this._aviso("Conectar pela altura: selecione o tubo que vai ligar e, com Ctrl+clique, o tubo de destino (a cota de referência é a dele); depois clique em Conectar pela altura."); return true; }
if (!va || !va.conectarRef) { this._aviso("O motor de conexão pela altura (js/biminstconectar.js) não carregou nesta página."); return true; }
var wa = va.conectarRef(this._estadoEd(), ua[0], ua[1]);
if (!wa.ok) { this._aviso(wa.erro); return true; }
if (!this._despachar(wa.ops, "Conectar pela altura")) { this._aviso("O editor recusou a ligação."); return true; }
k("Ligado na cota " + String(wa.cota).replace(".", ",") + " m do " + ua[1] + " (" + (wa.ligacao === "juncao45" ? "junção 45°" : wa.ligacao === "te" ? "tê no meio dele" : "na ponta dele") + "), em " + (wa.rota.length - 1) + " trecho(s) ortogonais" + (wa.avisos.length ? " — " + wa.avisos.join("; ") : "") + ". Um Ctrl+Z desfaz.");
return true;
},
_m2: null,
medir2d: function (ua, va) {
var wa = this, xa = j(), ya = this._m2;
if (!ua) {
if (ya) {
try { ya.cont.removeEventListener("pointerdown", ya.down, true); ya.cont.removeEventListener("pointermove", ya.move, true); } catch (Qa) {}
try { xa.removeEventListener("keydown", ya.tecla, true); } catch (Qa) {}
try { if (ya.g && ya.g.parentNode) ya.g.parentNode.removeChild(ya.g); } catch (Qa) {}
try { ya.cont.style.cursor = ya.cursor || ""; } catch (Qa) {}
if (!ya.longo && a.FerramaoUI) a.FerramaoUI.m2("desliga");
}
this._m2 = null;
try { var za = e(); if (za && za.comando("fx-medir")) za.setAtivo("fx-medir", false); if (za && za.comando("fx-medir-longo")) za.setAtivo("fx-medir-longo", false); } catch (Qa) {}
return false;
}
if (ya) this.medir2d(false);
var Aa = this._ativa2d(); if (!Aa || !xa) return false;
var Ba = xa.querySelector('.bim-tela[data-ativa="1"] .d2-vista-tela svg'), Ca = Ba ? Ba.parentNode : null;
if (!Ba || !Ca) { k("Abra uma planta, corte ou elevação para medir nela."); return false; }
try { var Da = g(); if (Da) Da.cancelar(); } catch (Qa) {}
var Ea = "http://www.w3.org/2000/svg";
var Fa = xa.createElementNS(Ea, "g"); Fa.setAttribute("class", "fx-med2d"); Fa.setAttribute("pointer-events", "none"); Ba.appendChild(Fa);
ya = { id: Aa, svg: Ba, cont: Ca, g: Fa, a: null, b: null, cursor: Ca.style.cursor, pts: null, longo: !!va, lista: [] };
this._m2 = ya;
var Ga = function (Qa, Ra) { var Sa = Ba.getScreenCTM(); if (!Sa) return null; var Ta = Ba.createSVGPoint(); Ta.x = Qa; Ta.y = Ra; Ta = Ta.matrixTransform(Sa.inverse()); return { x: Ta.x, y: Ta.y }; };
var Ha = function () { var Qa = Ba.getScreenCTM(); return Qa ? Math.max(1e-9, Math.sqrt(Qa.a * Qa.a + Qa.b * Qa.b)) : 1; };
var Ia = function () {
if (ya.pts) return ya.pts;
var Qa = [], Ra = Ba.getScreenCTM(); if (!Ra) return Qa;
var Sa = Ra.inverse();
var Ta = function (Ua, Va, Wa) { var Xa = Ua.getScreenCTM(); if (!Xa) return; var Ya = Ba.createSVGPoint(); Ya.x = +Va; Ya.y = +Wa; Ya = Ya.matrixTransform(Sa.multiply(Xa)); if (isFinite(Ya.x) && isFinite(Ya.y)) Qa.push({ x: Ya.x, y: Ya.y }); };
[].slice.call(Ba.querySelectorAll("line,polyline,polygon,path,rect")).some(function (Ua) {
if (Ua.closest && Ua.closest(".fx-med2d")) return false;
var Va = Ua.tagName.toLowerCase();
try {
if (Va === "line") { Ta(Ua, Ua.getAttribute("x1"), Ua.getAttribute("y1")); Ta(Ua, Ua.getAttribute("x2"), Ua.getAttribute("y2")); }
else if (Va === "rect") { var Wa = +Ua.getAttribute("x") || 0, Xa = +Ua.getAttribute("y") || 0, Ya = +Ua.getAttribute("width") || 0, Za = +Ua.getAttribute("height") || 0; Ta(Ua, Wa, Xa); Ta(Ua, Wa + Ya, Xa); Ta(Ua, Wa, Xa + Za); Ta(Ua, Wa + Ya, Xa + Za); }
else if (Va === "path") { var _a = Ua.getAttribute("d") || "", $a = /[MLml]\s*(-?[\d.]+(?:e-?\d+)?)[\s,]+(-?[\d.]+(?:e-?\d+)?)/g, ab; if (!/[ml]/.test(_a.replace(/[eE]-?\d/g, ""))) while ((ab = $a.exec(_a))) Ta(Ua, ab[1], ab[2]); }
else { var bb = (Ua.getAttribute("points") || "").trim().split(/[\s,]+/); for (var cb = 0; cb + 1 < bb.length; cb += 2) Ta(Ua, bb[cb], bb[cb + 1]); }
} catch (db) {}
return Qa.length > 40000;
});
ya.pts = Qa;
return Qa;
};
var Ja = function (Qa) {
var Ra = 10 / Ha(), Sa = null, Ta = Ra;
Ia().forEach(function (Ua) { var Va = Ua.x - Qa.x, Wa = Ua.y - Qa.y, Xa = Math.sqrt(Va * Va + Wa * Wa); if (Xa < Ta) { Ta = Xa; Sa = Ua; } });
return Sa ? { x: Sa.x, y: Sa.y, snap: true } : { x: Qa.x, y: Qa.y, snap: false };
};
var Ka = function (Qa) { return (Math.round(Qa * 1000) / 1000).toFixed(3).replace(".", ","); };
ya.vao = function (Qa) {
var Ra = a.Ferramao; if (!Ra || !Ra.vaoDesenho || !Qa) return null;
if (!ya.cortes) {
var Sa = Ba.getScreenCTM(); if (!Sa) return null; var Ta = Sa.inverse(); ya.cortes = [];
[].slice.call(Ba.querySelectorAll("path.d2-corte")).forEach(function (Va) {
var Wa = Va.getClientRects().length ? Va.getScreenCTM() : null; if (!Wa) return; Wa = Ta.multiply(Wa);
ya.cortes.push(Ra.contornos(Va.getAttribute("d")).map(function (Xa) { return { f: Xa.f, pts: Xa.pts.map(function (Ya) { return [Ya[0] * Wa.a + Ya[1] * Wa.c + Wa.e, Ya[0] * Wa.b + Ya[1] * Wa.d + Wa.f]; }) }; }));
});
}
var Ua = Ra.vaoDesenho(ya.cortes, Qa, 14 / Ha()); if (Ua.ok) Ua.texto = Ka(Ua.d) + " m"; return Ua;
};
var La = function (Qa, Ra) {
Fa.innerHTML = "";
if (!Qa) return;
var Sa = 1 / Ha(), Ta = function (Wa, Xa) { var Ya = xa.createElementNS(Ea, Wa); for (var Za in Xa) if (Xa.hasOwnProperty(Za)) Ya.setAttribute(Za, Xa[Za]); Fa.appendChild(Ya); return Ya; };
Ta("circle", { cx: Qa.x, cy: Qa.y, r: 4 * Sa, fill: "none", stroke: "#d97706", "stroke-width": 1.5 * Sa });
if (!Ra) { Ma(Qa, null); return; }
Ta("line", { x1: Qa.x, y1: Qa.y, x2: Ra.x, y2: Ra.y, stroke: "#d97706", "stroke-width": 1.5 * Sa, "stroke-dasharray": (6 * Sa) + " " + (3 * Sa) });
Ta("circle", { cx: Ra.x, cy: Ra.y, r: 4 * Sa, fill: "none", stroke: "#d97706", "stroke-width": 1.5 * Sa });
var Ua = Math.sqrt((Ra.x - Qa.x) * (Ra.x - Qa.x) + (Ra.y - Qa.y) * (Ra.y - Qa.y));
var Va = Ta("text", { x: (Qa.x + Ra.x) / 2, y: (Qa.y + Ra.y) / 2 - 6 * Sa, "font-size": 12 * Sa, "text-anchor": "middle", fill: "#b45309", stroke: "#fff", "stroke-width": 3 * Sa, "paint-order": "stroke" });
Va.textContent = Ka(Ua) + " m";
Ma(Qa, Ra);
};
var Ma = function (Qa, Ra) { if (!ya.longo && a.FerramaoUI) a.FerramaoUI.m2("fita", { a: Qa, b: Ra, fim: !!Ra && Ra === ya.b, txt: Ra ? Fa.lastChild.textContent : "" }); };
var Na = function (Qa) {
Fa.innerHTML = "";
var Ra = ya.lista.concat(Qa ? [Qa] : []); if (!Ra.length) return;
var Sa = 1 / Ha(), Ta = function (Xa, Ya) { var Za = xa.createElementNS(Ea, Xa); for (var _a in Ya) if (Ya.hasOwnProperty(_a)) Za.setAttribute(_a, Ya[_a]); Fa.appendChild(Za); return Za; };
Ta("polyline", { points: Ra.map(function (Xa) { return Xa.x + "," + Xa.y; }).join(" "), fill: "none", stroke: "#d97706", "stroke-width": 1.5 * Sa, "stroke-dasharray": (6 * Sa) + " " + (3 * Sa) });
ya.lista.forEach(function (Xa) { Ta("circle", { cx: Xa.x, cy: Xa.y, r: 3.5 * Sa, fill: "none", stroke: "#d97706", "stroke-width": 1.5 * Sa }); });
var Ua = wa.comprimentoPolilinha(Ra), Va = Ra[Ra.length - 1];
if (Ra.length > 1) { var Wa = Ta("text", { x: Va.x, y: Va.y - 8 * Sa, "font-size": 12 * Sa, "text-anchor": "middle", fill: "#b45309", stroke: "#fff", "stroke-width": 3 * Sa, "paint-order": "stroke" }); Wa.textContent = "Σ " + Ka(Ua) + " m"; }
};
ya.down = function (Qa) {
if (Qa.button !== 0) return;
Qa.preventDefault(); Qa.stopPropagation(); if (Qa.stopImmediatePropagation) Qa.stopImmediatePropagation();
var Ra = Ga(Qa.clientX, Qa.clientY); if (!Ra) return;
var Sa = !ya.longo && (!ya.a || ya.b) && a.FerramaoUI && a.FerramaoUI.m2vao ? a.FerramaoUI.m2vao(Ra) : null;
Ra = Sa && Sa.ok ? Sa.b : Ja(Ra);
if (ya.longo) {
ya.lista.push({ x: Ra.x, y: Ra.y }); Na(null);
var Ta = wa.comprimentoPolilinha(ya.lista), Ua = ya.lista.length - 1;
wa._med2d = { d: Ta, longo: true, trechos: Ua, pts: ya.lista.slice(), vista: ya.id };
k(Ua ? "Ao longo: " + Ka(Ta) + " m em " + Ua + (Ua === 1 ? " trecho" : " trechos") + ". Clique o próximo ponto; Backspace tira o último; Esc encerra." : "Medir ao longo: clique o 2º ponto (cada clique soma um trecho). Esc encerra.");
return;
}
if (Sa && Sa.ok) { ya.a = Sa.a; ya.b = null; }
else if (!ya.a || ya.b) { ya.a = Ra; ya.b = null; La(Ra, null); k((Sa ? (Sa.motivo === "aberto" ? "Não há peça cortada em frente a esta linha. " : "O vão livre sai da linha de uma peça cortada. ") + "A medida segue entre dois pontos: clique o 2º" : "Medir: clique o 2º ponto") + (Ra.snap ? " (1º ponto na ponta da linha)" : "") + ". Esc encerra."); return; }
ya.b = Ra; La(ya.a, ya.b);
var Va = ya.b.x - ya.a.x, Wa = ya.b.y - ya.a.y, Xa = Math.sqrt(Va * Va + Wa * Wa);
wa._med2d = { d: Xa, dx: Va, dy: Wa, a: ya.a, b: ya.b, vista: ya.id };
k("Medida: " + Ka(Xa) + " m (Δx " + Ka(Math.abs(Va)) + " · Δy " + Ka(Math.abs(Wa)) + "). Clique de novo para outra; Esc encerra.");
};
ya.move = function (Qa) {
if (ya.longo) { if (!ya.lista.length) return; var Ra = Ga(Qa.clientX, Qa.clientY); if (Ra) Na(Ja(Ra)); return; }
var Sa = Ga(Qa.clientX, Qa.clientY); if (!Sa) return;
if (!ya.a || ya.b) { if (a.FerramaoUI) a.FerramaoUI.m2("mira", Sa); return; }
La(ya.a, Ja(Sa));
};
ya.tecla = function (Qa) {
if (Qa.key === "Escape") { Qa.stopPropagation(); var Ra = ya.longo && wa._med2d && wa._med2d.longo ? " Ao longo: " + Ka(wa._med2d.d) + " m." : ""; wa.medir2d(false); k("Medir encerrado." + Ra); return; }
if (ya.longo && Qa.key === "Backspace" && ya.lista.length) { Qa.preventDefault(); Qa.stopPropagation(); ya.lista.pop(); Na(null); var Sa = wa.comprimentoPolilinha(ya.lista); wa._med2d = { d: Sa, longo: true, trechos: Math.max(0, ya.lista.length - 1), pts: ya.lista.slice(), vista: ya.id }; k("Ao longo: " + Ka(Sa) + " m (último ponto tirado)."); }
};
Ca.addEventListener("pointerdown", ya.down, true);
Ca.addEventListener("pointermove", ya.move, true);
xa.addEventListener("keydown", ya.tecla, true);
Ca.style.cursor = "crosshair";
if (!ya.longo && a.FerramaoUI) a.FerramaoUI.m2("liga", ya);
try { var Oa = e(), Pa = ya.longo ? "fx-medir-longo" : "fx-medir"; if (Oa && Oa.comando(Pa)) Oa.setAtivo(Pa, true); } catch (Qa) {}
k(ya.longo ? "Medir ao longo na vista 2D: clique o 1º ponto; cada clique soma um trecho (encaixa nas pontas das linhas). Esc encerra." : "Medir na vista 2D: clique o 1º ponto (encaixa nas pontas das linhas). Esc encerra.");
return true;
},
linhasFinas: function (ua) {
var va = f(), wa = va && va._raiz; if (!wa) return false;
var xa = ua == null ? wa.getAttribute("data-fx-linhas-finas") !== "1" : !!ua;
if (xa) wa.setAttribute("data-fx-linhas-finas", "1"); else wa.removeAttribute("data-fx-linhas-finas");
n(sa, xa ? "1" : "0");
try { var ya = e(); if (ya) ya.setAtivo("fx-linhas-finas", xa); } catch (za) {}
k(xa ? "Linhas finas: as vistas 2D com a espessura mínima (a impressão e o PDF continuam com as penas)." : "Linhas finas desligadas: as penas voltam.");
return xa;
},
filtroSelecao: function () {
var ua = this, va = this._selecao(), wa = h();
if (!va.length) { this._precisaSel("o Filtro"); return true; }
var xa = null, ya = i();
try { if (ya && ya.itens) { xa = {}; ya.itens(null).forEach(function (Ca) { xa[Ca.uid] = Ca; }); } } catch (Ca) { xa = null; }
var za = {}, Aa = [];
va.forEach(function (Ca) { var Da = ua._catDe(Ca, xa).rot; if (!za[Da]) { za[Da] = []; Aa.push(Da); } za[Da].push(Ca); });
if (!a.UI || !a.UI.modal) return false;
var Ba = '<p class="muted" style="margin:0 0 8px">Marque as categorias que continuam selecionadas.</p><div data-fx-filtro="lista">' +
Aa.map(function (Ca, Da) { return '<label style="display:flex;gap:8px;align-items:center;padding:4px 0"><input type="checkbox" checked data-fx-filtro-cat="' + Da + '"> ' + d(Ca) + ' <span class="muted">(' + za[Ca].length + ")</span></label>"; }).join("") +
'</div><p class="muted" style="margin:8px 0 0">' + va.length + " selecionado(s) no total.</p>";
a.UI.modal("Filtro de seleção", Ba, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } },
{ texto: "Aplicar", onClick: function () {
var Ca = j(), Da = [];
Aa.forEach(function (Fa, Ga) { var Ha = Ca.querySelector('[data-fx-filtro-cat="' + Ga + '"]'); if (Ha && Ha.checked) Da = Da.concat(za[Fa]); });
a.UI.fecharModal();
try { wa.selecionar(Da, "trocar"); } catch (Fa) {}
k(Da.length + " de " + va.length + " ficaram selecionados.");
try { var Ea = f(); if (Ea) Ea.pintarFita(); } catch (Fa) {}
} }
]);
return true;
},
_fecharMenu: function () {
var ua = this._menu; this._menu = null;
if (ua && ua.el && ua.el.parentNode) ua.el.parentNode.removeChild(ua.el);
var va = j(); if (va && this._menuFora) { va.removeEventListener("pointerdown", this._menuFora, true); va.removeEventListener("keydown", this._menuFora, true); this._menuFora = null; }
},
_abrirMenu: function (ua, va, wa) {
var xa = this, ya = j(); if (!ya) return null;
this._fecharMenu();
var za = ya.createElement("div"); za.className = "fx-menu"; za.setAttribute("role", "menu"); za.setAttribute("data-fx-menu", wa || "menu");
va.forEach(function (Da) {
if (Da.sep) { var Ea = ya.createElement("div"); Ea.className = "fx-sep"; za.appendChild(Ea); return; }
if (Da.tit) { var Fa = ya.createElement("div"); Fa.className = "fx-tit"; Fa.textContent = Da.tit; za.appendChild(Fa); return; }
if (Da.no) { za.appendChild(Da.no); return; }
var Ga = ya.createElement("button"); Ga.type = "button";
Ga.setAttribute("role", Da.check != null ? "menuitemcheckbox" : "menuitem");
if (Da.check != null) Ga.setAttribute("aria-checked", Da.check ? "true" : "false");
if (Da.id) Ga.setAttribute("data-fx-op", Da.id);
Ga.innerHTML = (Da.check != null ? '<span class="fx-check">' + (Da.check ? "✓" : "") + "</span>" : "") + (Da.ico ? o(Da.ico, 14) : "") + "<span>" + d(Da.rot) + "</span>" + (Da.dir ? '<span class="fx-dir">' + d(Da.dir) + "</span>" : "");
if (Da.off) { Ga.setAttribute("aria-disabled", "true"); Ga.setAttribute("data-motivo", Da.off); Ga.title = Da.off; }
Ga.onclick = function (Ha) { if (Ha) Ha.stopPropagation(); if (Da.off) return; if (!Da.manter) xa._fecharMenu(); try { Da.fn(); } catch (Ia) {} };
za.appendChild(Ga);
});
ya.body.appendChild(za);
var Aa = ua && ua.getBoundingClientRect ? ua.getBoundingClientRect() : { left: 80, bottom: 60 };
var Ba = a.innerWidth || 1200;
za.style.left = Math.max(4, Math.min(Aa.left, Ba - za.offsetWidth - 8)) + "px";
za.style.top = (Aa.bottom + 2) + "px";
this._menu = { el: za, nome: wa };
this._menuFora = function (Da) {
if (Da.type === "keydown") { if (Da.key === "Escape") { Da.stopPropagation(); xa._fecharMenu(); } return; }
if (!za.contains(Da.target) && !(ua && ua.contains && ua.contains(Da.target))) xa._fecharMenu();
};
ya.addEventListener("pointerdown", this._menuFora, true);
ya.addEventListener("keydown", this._menuFora, true);
var Ca = za.querySelector("button"); try { if (Ca) Ca.focus(); } catch (Da) {}
return za;
},
_ancora: function (ua) {
var va = j(); if (!va) return null;
return va.querySelector('[data-rv-qa="' + ua + '"]') || va.querySelector('[data-rv-cmd="' + ua + '"]') || va.querySelector(".rv-abas");
},
menuJanelas: function () {
var ua = this, va = this._vx(), wa = p();
if (!va || !wa) return false;
var xa = [{ id: "3d", nome: "{3D}" }].concat(va.lista.map(function (za) { return { id: za.id, nome: za.nome || za.id }; }));
var ya = [{ tit: "Vistas abertas (" + xa.length + ")" }].concat(xa.map(function (za) {
return { id: "vista:" + za.id, rot: za.nome, check: za.id === va.ativa, fn: function () { try { wa._bimVxAtivar(za.id); } catch (Aa) {} k("Vista ativa: " + za.nome + "."); } };
}));
ya.push({ sep: true });
ya.push({ id: "fechar-inativas", rot: "Fechar inativas", fn: function () { ua._exec("fx-fechar-inativas"); } });
ya.push({ id: "lado", rot: va.lado ? "Vistas em guias" : "Vistas lado a lado", fn: function () { ua._exec(va.lado ? "fx-guia-vistas" : "lado-a-lado"); } });
this._abrirMenu(this._ancora("fx-alternar-janelas"), ya, "janelas");
return true;
},
menuInterface: function () {
var ua = this, va = f(); if (!va || !va._raiz) return false;
var wa = va._raiz, xa = va.doca && va.doca(), ya = xa && xa.layout ? xa.layout() : null;
var za = wa.getAttribute("data-fx-sem-status") !== "1";
var Aa = function (Da) { return ya ? !ya.rec[Da] : !(wa.getAttribute("data-rv-lateral-off") === "1" || wa.getAttribute("data-fx-sem-" + Da) === "1"); };
var Ba = function (Da, Ea) {
var Fa = Aa(Da);
if (xa) { if (Fa) xa.recolher(Da, true); else xa.mostrar(Da); }
else { if (Fa) wa.setAttribute("data-fx-sem-" + Da, "1"); else wa.removeAttribute("data-fx-sem-" + Da); }
k(Fa ? Ea + " recolhido na borda (a aba traz de volta)." : Ea + " à vista.");
ua._relayout();
};
var Ca = [
{ tit: "Interface do usuário" },
{ id: "nav", rot: "Navegador de projeto", check: Aa("nav"), fn: function () { Ba("nav", "Navegador de projeto"); } },
{ id: "props", rot: "Propriedades", check: Aa("props"), fn: function () { Ba("props", "Propriedades"); } },
{ id: "status", rot: "Barra de status", check: za, fn: function () { if (za) wa.setAttribute("data-fx-sem-status", "1"); else wa.removeAttribute("data-fx-sem-status"); ua._relayout(); } }]
.concat(a.BimCaixaUI && a.BimCaixaUI.elemento && a.BimCaixaUI.elemento() ? [{ id: "caixa", rot: "Caixa de ferramentas (lateral)", check: !a.BimCaixaUI.recolhida(), fn: function () { a.BimCaixaUI.recolher(); } }] : [])
.concat([{ id: "aba-segue", rot: "Ir para a aba Modificar ao escolher ferramenta ou peça", check: ua.abaSegue(), fn: function () { ua.abaSegue(!ua.abaSegue()); } }])
.concat([{ sep: true }]).concat(b((e().comando("fx-interface") || {}).itens).map(function (Da) {
var Ea = Da.tipo === "alterna";
return { id: Da.id, rot: c(Da.rotulo).replace(/\s*\n\s*/g, " "), check: Ea ? e().ativo(Da.id) : null, fn: function () { ua._exec(Da.id); } };
}));
if (xa) {
Ca.push({ sep: true }); Ca.push({ tit: "Layouts prontos (arraste os painéis pela barra para onde quiser)" });
b(a.BimDoca && a.BimDoca.PRONTOS).forEach(function (Da) { Ca.push({ id: "layout-" + Da.id, rot: Da.rotulo, fn: function () { xa.pronto(Da.id); } }); });
Ca.push({ id: "fita-rec", rot: "Fita só com as abas (Ctrl+F1)", check: !!(ya && ya.fita.rec), fn: function () { xa.fitaRec(); } });
Ca.push({ id: "modo-modelagem", rot: "Modo modelagem: só a vista (F11)", fn: function () { va.alternarFoco(); } });
}
Ca.push({ id: "atalhos", rot: "Atalhos do teclado e do mouse", dir: "?", fn: function () { ua._exec("atalhos"); } });
Ca.push({ id: "padrao-ui", rot: "Tudo à vista de novo (layout padrão)", fn: function () {
wa.removeAttribute("data-fx-sem-nav"); wa.removeAttribute("data-fx-sem-props"); wa.removeAttribute("data-fx-sem-status");
try { if (a.BimCaixaUI && a.BimCaixaUI.recolhida && a.BimCaixaUI.recolhida()) a.BimCaixaUI.recolher(false); } catch (Da) {}
if (xa) xa.restaurar(); else if (wa.getAttribute("data-rv-lateral-off") === "1") va.alternarLateralFixa(false);
ua._relayout();
} });
this._abrirMenu(this._ancora("fx-interface"), Ca, "interface");
return true;
},
_relayout: function () {
var ua = f();
try { if (ua && ua._opts && typeof ua._opts.onLayout === "function") ua._opts.onLayout(); } catch (va) {}
},
qaLista: function () {
var ua = m(ja), va = null;
try { va = ua ? JSON.parse(ua) : null; } catch (za) { va = null; }
if (!b(va).length) return ka.slice();
var wa = {}, xa = [];
b(va).forEach(function (za) {
if (typeof za !== "string" || !za) return;
za = oa[za] || za;
if (!wa[za]) { wa[za] = 1; xa.push(za); }
});
if (m(la) !== ma) {
var ya = Math.max(xa.indexOf("refazer"), xa.indexOf("desfazer"), xa.indexOf("salvar-modelo")) + 1;
["plotar", "pdf-folha"].forEach(function (za) { if (!wa[za]) xa.splice(ya++, 0, za); });
if (!wa["abrir-opbim"]) xa.unshift("abrir-opbim");
n(ja, JSON.stringify(xa)); n(la, ma);
}
return xa;
},
qaGravar: function (ua) {
var va = [], wa = {};
b(ua).forEach(function (xa) { if (xa && !wa[xa]) { wa[xa] = 1; va.push(xa); } });
n(ja, JSON.stringify(va)); n(la, ma);
this._qaAssin = "";
this.pintarQa();
return va;
},
qaAdicionar: function (ua) { var va = this.qaLista(); if (va.indexOf(ua) < 0) va.push(ua); this.qaGravar(va); k("\"" + this._nome(ua) + "\" na barra de acesso rápido."); return va; },
qaRemover: function (ua) { var va = this.qaLista().filter(function (wa) { return wa !== ua; }); this.qaGravar(va); k("\"" + this._nome(ua) + "\" saiu da barra de acesso rápido."); return va; },
qaPadrao: function () { n(ja, null); this._qaAssin = ""; this.pintarQa(); k("Barra de acesso rápido no padrão."); return this.qaLista(); },
_nome: function (ua) {
if (pa[ua]) return pa[ua];
var va = e(), wa = va ? va.comando(ua) : null;
return wa ? c(wa.rotulo).replace(/\/\s*\n\s*/g, "/").replace(/\s*\n\s*/g, " ") : ua;
},
montarQa: function () {
var ua = f(), va = j(); if (!ua || !ua._raiz || !va) return null;
var wa = ua._raiz, xa = wa.querySelector(".rv-qa");
if (xa) return xa;
var ya = wa.querySelector(".rv-titulo > .rv-qat"); if (!ya) return null;
xa = va.createElement("div"); xa.className = "rv-qat rv-qa"; xa.setAttribute("role", "toolbar"); xa.setAttribute("aria-label", "Barra de acesso rápido");
ya.parentNode.insertBefore(xa, ya);
this._qaAssin = "";
return xa;
},
pintarQa: function () {
var ua = this, va = f(), wa = j(), xa = e(); if (!va || !va._raiz || !wa || !xa) return;
var ya = this.montarQa(); if (!ya) return;
var za = va._raiz, Aa = za.querySelector(".rv-titulo > .rv-qat:not(.rv-qa)");
var Ba = this.qaLista().filter(function (Fa) { return pa[Fa] || xa.comando(Fa); });
var Ca = Ba.join("|");
if (Ca !== this._qaAssin) {
this._qaAssin = Ca;
Object.keys(pa).forEach(function (Fa) { var Ga = za.querySelector('[data-rv-qat="' + Fa + '"]'); if (Ga && Aa) { Ga.style.display = "none"; if (Ga.parentNode !== Aa) Aa.insertBefore(Ga, Aa.querySelector(".rv-qat-pranchas")); } });
ya.innerHTML = "";
var Da = 0;
Ba.forEach(function (Fa) {
var Ga = na[Fa] || Da;
if (Da && Ga !== Da) { var Ha = wa.createElement("i"); Ha.className = "rv-qa-fio"; Ha.setAttribute("aria-hidden", "true"); ya.appendChild(Ha); }
Da = Ga;
if (pa[Fa]) {
var Ia = za.querySelector('[data-rv-qat="' + Fa + '"]');
if (Ia) { Ia.style.display = ""; Ia.setAttribute("data-rv-qa", Fa); ya.appendChild(Ia); }
return;
}
var Ja = xa.comando(Fa);
var Ka = wa.createElement("button"); Ka.type = "button"; Ka.setAttribute("data-rv-qa", Fa);
Ka.innerHTML = o((a.Icones && a.Icones.deComando ? a.Icones.deComando(Fa, Ja.icone) : Ja.icone) || "quadrado", 16, Fa);
Ka.setAttribute("aria-label", ua._nome(Fa));
Ka.onclick = function () { ua.qaExecutar(Fa); };
ya.appendChild(Ka);
if (Fa === "medir") {
var La = wa.createElement("button"); La.type = "button"; La.className = "fx-qa-seta"; La.setAttribute("data-rv-qa-seta", Fa);
La.setAttribute("aria-label", "Opções de medir"); La.textContent = "▾";
La.onclick = function () {
ua._abrirMenu(La, [{ tit: "Medir" },
{ id: "medir", ico: "medir", rot: "Medir entre dois pontos", dir: "M", fn: function () { ua.qaExecutar("medir"); } },
{ id: "fx-medir-longo", ico: "regua", rot: "Medir ao longo de um elemento", fn: function () { ua.qaExecutar("fx-medir-longo"); } },
{ tit: "O que aparece no cursor" }].concat([["trena", "Trena de obra"], ["laser", "Trena a laser"], ["linha", "Só a linha"]].map(function (Ma) {
return { id: "fx-mao-" + Ma[0], check: !!a.FerramaoUI && a.FerramaoUI.prefs().itens.medir === Ma[0], rot: Ma[1], off: a.FerramaoUI ? "" : "Abra um modelo antes.", fn: function () { if (a.FerramaoUI) a.FerramaoUI.escolher("medir", Ma[0]); if (!xa.ativo("medir")) ua.qaExecutar("medir"); } };
}), [{ id: "fx-mao", ico: "ajustes", rot: "Ferramentas na mão…", fn: function () { ua.qaExecutar("fx-mao"); } }]), "medir");
};
ya.appendChild(La);
}
});
var Ea = wa.createElement("button"); Ea.type = "button"; Ea.className = "fx-qa-seta"; Ea.setAttribute("data-rv-qa-menu", "1");
Ea.setAttribute("aria-label", "Personalizar a barra de acesso rápido"); Ea.textContent = "▾";
Ea.onclick = function () { ua.menuQa(Ea); };
ya.appendChild(Ea);
}
[].slice.call(ya.querySelectorAll("[data-rv-qa]")).forEach(function (Fa) {
var Ga = Fa.getAttribute("data-rv-qa"); if (pa[Ga]) return;
var Ha = xa.comando(Ga), Ia = xa.disponibilidade(Ga), Ja = Ha && Ha.alias ? Ha.alias : Ga;
Fa.disabled = !Ia.ok && !Ia.emBreve;
if (Ia.emBreve) Fa.setAttribute("data-rv-embreve", "1"); else Fa.removeAttribute("data-rv-embreve");
var Ka = ua._nome(Ga) + (ua.tecla(Ga) ? " (" + ua.tecla(Ga) + ")" : "") + (Ia.ok ? "" : " — " + Ia.motivo);
if (Fa.getAttribute("data-fx-title") != null) Fa.setAttribute("data-fx-title", Ka); else Fa.title = Ka;
if (Ha && Ha.tipo === "alterna") Fa.setAttribute("aria-pressed", xa.ativo(Ja) || xa.ativo(Ga) ? "true" : "false"); else Fa.removeAttribute("aria-pressed");
});
},
qaExecutar: function (ua) {
var va = e(), wa = f(), xa = va ? va.comando(ua) : null;
if (xa && xa.emBreve && wa && wa._emBreve) { wa._emBreve(xa); return { ok: false, emBreve: true }; }
return wa ? wa.executar(ua) : null;
},
menuQa: function (ua) {
var va = this, wa = this.qaLista(), xa = ka.concat(wa.filter(function (Ea) { return ka.indexOf(Ea) < 0; }));
var ya = j();
var za = [{ tit: "Barra de acesso rápido" }].concat(xa.map(function (Ea) {
var Fa = wa.indexOf(Ea) >= 0;
return { id: "qa:" + Ea, rot: va._nome(Ea), check: Fa, fn: function () { if (Fa) va.qaRemover(Ea); else va.qaAdicionar(Ea); } };
}));
var Aa = ya.createElement("div");
var Ba = ya.createElement("input"); Ba.type = "search"; Ba.placeholder = "Adicionar comando… (digite o nome)"; Ba.setAttribute("data-fx-qa-busca", "1");
var Ca = ya.createElement("div");
Ba.oninput = function () {
Ca.innerHTML = "";
var Ea = Ba.value.trim(); if (Ea.length < 2) return;
b(e().buscar(Ea)).slice(0, 8).forEach(function (Fa) {
var Ga = ya.createElement("button"); Ga.type = "button"; Ga.setAttribute("data-fx-op", "add:" + Fa.id);
Ga.innerHTML = "<span>" + d(Fa.rotulo) + '</span><span class="fx-dir">' + d(Fa.abaRotulo + " › " + Fa.painel) + "</span>";
Ga.onclick = function (Ha) { if (Ha) Ha.stopPropagation(); va._fecharMenu(); va.qaAdicionar(Fa.id); };
Ca.appendChild(Ga);
});
};
Ba.addEventListener("keydown", function (Ea) { Ea.stopPropagation(); if (Ea.key === "Escape") va._fecharMenu(); });
Aa.appendChild(Ba); Aa.appendChild(Ca);
za.push({ sep: true }, { no: Aa }, { sep: true },
{ id: "padrao", rot: "Restaurar o padrão", fn: function () { va.qaPadrao(); } });
var Da = this._abrirMenu(ua, za, "acesso-rapido");
try { Ba.focus(); } catch (Ea) {}
return Da;
},
_mapaTeclas: null,
tecla: function (ua) {
if (qa[ua]) return qa[ua];
var va = this._mapaTeclas;
if (!va) {
va = {};
var wa = a.BimPrecisao, xa = {};
try { if (wa && wa.FITA) Object.keys(wa.FITA).forEach(function (ya) { b(wa.FITA[ya]).forEach(function (za) { if (za && za.sub && !xa[za.sub]) xa[za.sub] = za.id; }); }); } catch (ya) {}
try { if (wa && wa.ATALHOS) Object.keys(wa.ATALHOS).forEach(function (ya) { var za = wa.ATALHOS[ya]; va[xa[za] || za] = va[xa[za] || za] || ya; }); } catch (ya) {}
try { if (wa && wa.ATALHOS_CMD) Object.keys(wa.ATALHOS_CMD).forEach(function (ya) { var za = wa.ATALHOS_CMD[ya]; va[za] = va[za] || ya; }); } catch (ya) {}
Object.keys(ra).forEach(function (ya) { va[ra[ya]] = ya; });
if (va["p7-cota-alinhada"] == null && va["cota-alinhada"]) va["p7-cota-alinhada"] = va["cota-alinhada"];
this._mapaTeclas = va;
}
return va[ua] || "";
},
_tt: null,
_ttMostrar: function (ua) {
var va = j(), wa = e(); if (!va || !wa || !ua) return;
var xa = ua.getAttribute("data-rv-cmd") || ua.getAttribute("data-rv-qa") || ua.getAttribute("data-rv-rap");
if (!xa) return;
var ya = wa.comando(xa), za = ya ? wa.disponibilidade(xa) : { ok: true }, Aa = this._nome(xa), Ba = this.tecla(xa);
var Ca = ya ? c(ya.dica) : (ua.getAttribute("data-fx-title") || "");
if (!ya && pa[xa]) Ca = xa === "salvar-modelo" ? "Guarda o modelo e as edições dentro da obra." : (xa === "desfazer" ? "Desfaz a última alteração do modelo." : "Refaz o que foi desfeito.");
var Da = a.IconesReais, Ea = ya ? (a.Icones && a.Icones.deComando ? a.Icones.deComando(xa, ya.icone) : ya.icone) : "", Fa = ya && Da && Da.doComando ? Da.doComando(Ea, xa) : "";
if (Fa && this._ttFalta && this._ttFalta[Fa]) Fa = "";
if (Fa) { var Ga = /^[\s\S]*?[.!?](?=\s|$)/.exec(Ca); if (Ga) Ca = Ga[0]; }
var Ha = this._tt;
if (!Ha) { Ha = va.createElement("div"); Ha.className = "fx-tt"; Ha.setAttribute("role", "tooltip"); this._tt = Ha; }
if (Fa) Ha.setAttribute("data-real", Fa); else Ha.removeAttribute("data-real");
Ha.innerHTML = (Fa ? '<div class="fx-tt-real"><img width="148" height="148" alt="' + d(Da.nome(Fa)) + '" src="' + d(Da.url(Fa, true)) + '"></div>' : "") + '<div class="fx-tt-cab"><b>' + d(Aa) + "</b>" + (Ba ? ' <kbd>' + d(Ba) + "</kbd>" : "") + "</div>" +
'<div class="fx-tt-corpo">' + (Fa ? "" : '<div class="fx-tt-ico">' + o(ya ? (ya.icone || "quadrado") : (xa === "desfazer" ? "voltar" : xa === "refazer" ? "avancar" : "salvar"), 32, xa) + "</div>") +
"<div>" + d(Ca) + (za && !za.ok && za.motivo ? '<div class="fx-tt-motivo">' + d(za.motivo) + (A[xa] ? " " + d(A[xa]) : "") + "</div>" : "") + "</div></div>" +
(ua.getAttribute("data-rv-cmd") ? '<div class="fx-tt-pe">Botão direito: ' + (this.qaLista().indexOf(xa) >= 0 ? "tirar da" : "pôr na") + " barra de acesso rápido</div>" : "");
var Ia = Fa ? Ha.querySelector(".fx-tt-real img") : null, Ja = this;
if (Ia) Ia.onerror = function () { (Ja._ttFalta || (Ja._ttFalta = {}))[Fa] = 1; if (Ha.getAttribute("data-real") === Fa && Ha.style.display !== "none") Ja._ttMostrar(ua); };
if (!Ha.parentNode) va.body.appendChild(Ha);
Ha.style.display = "block";
var Ka = ua.getBoundingClientRect(), La = a.innerWidth || 1200, Ma = a.innerHeight || 800;
var Na = Math.max(6, Math.min(Ka.left, La - Ha.offsetWidth - 8)), Oa = Ka.bottom + 6;
if (Oa + Ha.offsetHeight > Ma - 6) Oa = Math.max(6, Ka.top - Ha.offsetHeight - 6);
Ha.style.left = Na + "px"; Ha.style.top = Oa + "px";
},
_ttEsconder: function () { if (this._tt) this._tt.style.display = "none"; },
_instalarEventos: function (ua) {
if (!ua || ua._fxEventos) return;
ua._fxEventos = true;
var va = this, wa = null, xa = null;
var ya = function (Aa) { return Aa && Aa.closest ? Aa.closest("[data-rv-cmd],[data-rv-qa],[data-rv-rap]") : null; };
ua.addEventListener("mouseover", function (Aa) {
var Ba = ya(Aa.target); if (Ba === xa) return;
if (xa && xa.getAttribute("data-fx-title") != null) { xa.title = xa.getAttribute("data-fx-title"); xa.removeAttribute("data-fx-title"); }
xa = Ba; clearTimeout(wa); va._ttEsconder();
if (!Ba) return;
if (Ba.title) { Ba.setAttribute("data-fx-title", Ba.title); Ba.title = ""; }
wa = setTimeout(function () { if (xa === Ba && Ba.isConnected) va._ttMostrar(Ba); }, 450);
});
ua.addEventListener("mouseleave", function () { clearTimeout(wa); va._ttEsconder(); if (xa && xa.getAttribute("data-fx-title") != null) { xa.title = xa.getAttribute("data-fx-title"); xa.removeAttribute("data-fx-title"); } xa = null; });
ua.addEventListener("pointerdown", function () { clearTimeout(wa); va._ttEsconder(); }, true);
ua.addEventListener("contextmenu", function (Aa) {
var Ba = Aa.target && Aa.target.closest ? Aa.target.closest(".rv-fita [data-rv-cmd]") : null; if (!Ba) return;
Aa.preventDefault();
var Ca = Ba.getAttribute("data-rv-cmd"), Da = va.qaLista().indexOf(Ca) >= 0;
va._abrirMenu(Ba, [{ id: Da ? "qa-tirar" : "qa-por", rot: Da ? "Tirar da barra de acesso rápido" : "Adicionar à barra de acesso rápido", fn: function () { if (Da) va.qaRemover(Ca); else va.qaAdicionar(Ca); } }], "fita");
});
var za = function () { setTimeout(function () { if (va._assinSel() !== va._ctxAssin) { try { var Aa = f(); if (Aa) Aa.pintarFita(); } catch (Ba) {} } }, 90); };
ua.addEventListener("pointerup", za, true);
ua.addEventListener("keyup", za, true);
},
_teclado: function () {
var ua = j(); if (!ua || this._ouvindo) return;
this._ouvindo = true;
var va = this, wa = "", xa = 0;
ua.addEventListener("keydown", function (ya) {
var za = ya.target || {};
if (/^(INPUT|TEXTAREA|SELECT)$/.test(za.tagName || "") || za.isContentEditable) return;
if (ua.getElementById("modal-bg")) return;
var Aa = f(), Ba = Aa && Aa._raiz;
if (!Ba || !ua.body.contains(Ba) || !Ba.getClientRects().length) return;
if ((ya.ctrlKey || ya.metaKey) && !ya.altKey && !ya.shiftKey && /^[cv]$/i.test(ya.key || "")) {
var Ca = ""; try { Ca = String(a.getSelection ? a.getSelection() : ""); } catch (Ha) {}
if (Ca) return;
var Da = va._api(), Ea = []; try { Ea = Da && Da.selecao ? Da.selecao() : []; } catch (Ha) {}
if (/c/i.test(ya.key) && Ea.length) { ya.preventDefault(); Aa.executar("fx-copiar-area"); }
else if (/v/i.test(ya.key) && va._clip) { ya.preventDefault(); Aa.executar("fx-colar"); }
return;
}
if (ya.ctrlKey || ya.metaKey || ya.altKey || !/^[a-zA-Z]$/.test(ya.key || "")) return;
var Fa = Date.now(); wa = (Fa - xa < 1200 ? wa : "") + ya.key.toUpperCase(); xa = Fa;
var Ga = ra[wa.slice(-2)];
if (!Ga) return;
wa = ""; ya.preventDefault();
Aa.executar(Ga);
});
},
_css: function () {
var ua = j(); if (!ua || ua.getElementById("fx-css")) return;
var va = ua.createElement("style"); va.id = "fx-css";
va.textContent = [
".rv-qa{margin-left:6px;padding-left:6px;border-left:1px solid var(--rv-linha-forte)}",
".rv-qa .fx-qa-seta{min-width:14px;width:14px;padding:0;font-size:var(--t-micro,10px);line-height:1}",
".rv-qa button[aria-pressed=\"true\"]{background:var(--rv-ativo);color:var(--rv-fita-tx);opacity:1}",
".rv-qa button[data-rv-embreve=\"1\"]{opacity:.5}",
".fx-menu{position:fixed;z-index:100001;min-width:230px;max-width:380px;max-height:70vh;overflow:auto;background:var(--rv-painel-bg,var(--card,#fff));color:var(--rv-painel-tx,var(--texto,#1a1a1a));border:1px solid var(--rv-linha-forte,var(--linha,#b4b4b4));box-shadow:0 8px 24px var(--rv-sombra,rgba(0,0,0,.18));border-radius:6px;padding:4px;font-size:var(--t-mini,11.5px)}",
".fx-menu button{display:flex;align-items:center;gap:8px;width:100%;text-align:left;padding:6px 8px;background:transparent;border:0;border-radius:4px;color:inherit;cursor:pointer;font:inherit}",
".fx-menu button:hover,.fx-menu button:focus-visible{background:var(--rv-hover,var(--aco-claro,#d8e6f2));outline:none}",
".fx-menu .fx-check{display:inline-block;width:14px;text-align:center}",
".fx-menu .fx-dir{margin-left:auto;color:var(--rv-tx-fraco,var(--texto-2,#6a6a6a));padding-left:12px}",
".fx-menu .fx-sep{height:1px;background:var(--rv-linha,var(--linha,#d4d4d4));margin:4px 2px}",
".fx-menu .fx-tit{padding:6px 8px 2px;font-weight:600;color:var(--rv-tx-fraco,var(--texto-2,#6a6a6a))}",
".fx-menu input[type=search]{width:100%;box-sizing:border-box;margin:2px 0 4px;padding:5px 7px;border:1px solid var(--rv-linha-forte,var(--linha,#b4b4b4));border-radius:4px;font:inherit;background:var(--rv-tela,#fff);color:inherit}",
".fx-tt{position:fixed;z-index:100002;max-width:360px;display:none;background:var(--rv-painel-bg,#f7f7f7);color:var(--rv-painel-tx,#1a1a1a);border:1px solid var(--rv-linha-forte,#b4b4b4);box-shadow:0 8px 22px var(--rv-sombra,rgba(0,0,0,.2));border-radius:5px;padding:8px 10px;font-size:var(--t-mini,11.5px);line-height:1.45;pointer-events:none}",
".fx-tt-cab{margin-bottom:6px}.fx-tt kbd{font:inherit;font-weight:600;border:1px solid var(--rv-linha-forte,#b4b4b4);border-radius:3px;padding:0 4px;margin-left:4px}",
".fx-tt-corpo{display:flex;gap:10px;align-items:flex-start}.fx-tt-ico{flex:0 0 auto;width:44px;height:44px;display:flex;align-items:center;justify-content:center;border:1px solid var(--rv-linha,#d4d4d4);border-radius:4px;background:var(--rv-tela,#fff)}",
".fx-tt[data-real]{width:340px;max-width:340px;min-height:170px;padding:12px 12px 10px 172px;box-sizing:border-box}.fx-tt-real{position:absolute;left:10px;top:10px;width:148px;height:148px;display:flex;align-items:center;justify-content:center;background:var(--rv-tela,#fff);border:1px solid var(--rv-linha,#d4d4d4);box-sizing:border-box;border-radius:4px}.fx-tt-real img{display:block}",
".fx-tt[data-real] .fx-tt-corpo{display:block}",
".fx-tt-motivo{margin-top:6px;color:var(--rv-tx-fraco,#6a6a6a)}.fx-tt-pe{margin-top:6px;padding-top:5px;border-top:1px solid var(--rv-linha,#d4d4d4);color:var(--rv-tx-fraco,#6a6a6a)}",
".bim-revit[data-fx-linhas-finas=\"1\"] .bim-tela svg:not(.ic-svg):not(.dl-svg) *:not(text):not(tspan){stroke-width:1px !important;vector-effect:non-scaling-stroke}",
".bim-revit[data-fx-sem-nav=\"1\"] .rv-nav,.bim-revit[data-fx-sem-nav=\"1\"] .rv-split-h,.bim-revit[data-fx-sem-props=\"1\"] .rv-props,.bim-revit[data-fx-sem-props=\"1\"] .rv-split-h{display:none !important}",
".bim-revit[data-fx-sem-props=\"1\"] .rv-nav,.bim-revit[data-fx-sem-nav=\"1\"] .rv-props{flex:1 1 auto !important;height:auto !important}",
".bim-revit[data-fx-sem-status=\"1\"] .rv-status{display:none !important}",
".bim-revit .rv-painel[data-fx-compacto] .rv-cmd-sm .rv-cmd-rot{display:none}",
".bim-revit .rv-painel[data-fx-compacto] .rv-cmd-sm{width:auto;min-width:28px;padding:3px 5px}",
".rv-props .fx-realce{outline:2px solid var(--rv-foco,#1a6cb5);outline-offset:1px}"
].join("\n");
(ua.head || ua.documentElement).appendChild(va);
},
registrar: function (ua, va) {
this._G = va || this._G;
if (!q()) return false;
var wa = e(); if (!wa) return false;
var xa = this.organizar();
if (!xa.ok) return false;
var ya = this.acoes(), za = this;
x.forEach(function (Ga) { if (ya[Ga.id] && wa.comando(Ga.id)) ua[Ga.id] = ya[Ga.id]; });
this.grupos().forEach(function (Ga) { if (ya[Ga.grupo] && wa.comando(Ga.grupo)) ua[Ga.grupo] = ya[Ga.grupo]; });
if (wa.comando("medir")) { var Aa = ua["medir"]; ua["medir"] = function (Ga) { return za.medirTrena(Ga, Aa); }; }
this.aplicarContexto({ k: "tubos", rot: "—" });
var Ba = {};
y.forEach(function (Ga) { if (ya[Ga.id]) Ba[Ga.id] = ya[Ga.id]; });
["pecas", "geral"].forEach(function (Ga) { ia[Ga].forEach(function (Ha) { Ha.ids.forEach(function (Ia) { if (!wa.comando(Ia)) { var Ja = wa.aba("modificar"); Ja.paineis.push({ nome: "_reg", comandos: [za._ctxCmd(Ia)] }); } }); }); });
try { var Ca = g(); if (Ca) Ca.registrar(Ba); } catch (Ga) {}
this.aplicarContexto(null);
this._ctxAssin = "";
try {
var Da = a.BimDisciplinas;
if (Da && Da.declarar) {
Da.declarar(x.concat(y).map(function (Ga) { return Ga.id; }), Da.COMUM || "comum");
Da.declarar(["ctx-andaime-pranchas"], "metalica");
this.grupos().forEach(function (Ga) { Da.declarar([Ga.grupo], Ga.disc || Da.COMUM || "comum"); });
}
} catch (Ga) {}
try { var Ea = f(); if (Ea) { Ea._ALTERNATIVA = Ea._ALTERNATIVA || {}; Object.keys(A).forEach(function (Ga) { Ea._ALTERNATIVA[Ga] = A[Ga]; }); } } catch (Ga) {}
try { var Fa = a.BimPrecisao; if (Fa) { Fa.ATALHOS_CMD = Fa.ATALHOS_CMD || {}; Object.keys(ra).forEach(function (Ga) { if (!Fa.ATALHOS_CMD[Ga] && !(Fa.ATALHOS && Fa.ATALHOS[Ga])) Fa.ATALHOS_CMD[Ga] = ra[Ga]; }); } } catch (Ga) {}
this._mapaTeclas = null;
this._css();
this._teclado();
return true;
},
_assinSel: function () { return this._selecao().join(","); },
antesDePintar: function () {
if (!q()) return;
var ua = f(), va = e(); if (!ua || !ua._raiz || !va) return;
if (va.reorganizado && va.reorganizado()) this.organizar();
if (this.organizado()) {
var wa = this._assinSel();
if (wa !== this._ctxAssin) {
this._ctxAssin = wa;
var xa = wa ? this.categoriaSelecao() : null;
this.aplicarContexto(xa);
if (a.BimGirar90) BimGirar90.atualizar();
if (xa) ua._raiz.setAttribute("data-fx-ctx", "1"); else ua._raiz.removeAttribute("data-fx-ctx");
}
this._seguirAba(ua._raiz);
var ya = this;
if (this._m2 && this._ativa2d() !== this._m2.id) this.medir2d(false);
x.concat(y).forEach(function (Ca) { if (Ca.alias && va.comando(Ca.id)) { var Da = va.ativo(Ca.alias); if (va.ativo(Ca.id) !== Da) va.setAtivo(Ca.id, Da); } });
if (va.comando("medir") && this._ativa2d()) { var za = !!(this._m2 && !this._m2.longo); if (va.ativo("medir") !== za) va.setAtivo("medir", za); }
if (va.comando("fx-tema-desenho") && ua.temaDesenho) va.setAtivo("fx-tema-desenho", ua.temaDesenho() === "escuro");
if (va.comando("fx-linhas-finas")) va.setAtivo("fx-linhas-finas", ua._raiz.getAttribute("data-fx-linhas-finas") === "1");
if (va.comando("fx-medir-longo")) va.setAtivo("fx-medir-longo", !!(this._m2 && this._m2.longo));
}
this._css();
this._instalarEventos(ua._raiz);
if (m(sa) === "1" && !ua._raiz.hasAttribute("data-fx-finas-init")) { ua._raiz.setAttribute("data-fx-finas-init", "1"); ua._raiz.setAttribute("data-fx-linhas-finas", "1"); try { var Aa = e(); if (Aa && Aa.comando("fx-linhas-finas")) Aa.setAtivo("fx-linhas-finas", true); } catch (Ca) {} }
try { this.pintarQa(); } catch (Ca) {}
var Ba = this;
Promise.resolve().then(function () { Ba._marcarCtx(); });
},
_marcarCtx: function () {
var ua = f(); if (!ua || !ua._raiz) return;
var va = this, wa = {}, xa = false; b((e().aba("modificar") || {}).paineis).forEach(function (ya) { if (va._ehCtx(ya)) wa[ya.nome] = 1; });
[].slice.call(ua._raiz.querySelectorAll(".rv-fita .rv-painel")).forEach(function (ya) {
var za = ya.querySelector(".rv-painel-nome"), Aa = e().abaAtiva() === "modificar" && za && wa[za.textContent];
if (Aa) ya.setAttribute("data-fx-ctx-painel", "1"); else ya.removeAttribute("data-fx-ctx-painel");
var Ba = e().abaAtiva() === "modificar" && za && za.textContent === "Modificar" && !ya.hasAttribute("data-rv-grade");
if (Ba !== ya.hasAttribute("data-fx-compacto")) xa = true;
if (Ba) ya.setAttribute("data-fx-compacto", "1"); else ya.removeAttribute("data-fx-compacto");
});
if (xa && ua._ajustarFita) { try { ua._ajustarFita(); } catch (ya) {} }
}
};
a.BimFita = ta;
if (typeof module !== "undefined" && module.exports) module.exports = ta;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
