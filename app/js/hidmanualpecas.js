/*RA:839c10f1c832c3751b476c1605ecd781:2171efe3fa5abdd1e8c1bdaf8e254cf8*/
(function (a) {
"use strict";
function b(o, p) {
if (a[o]) return a[o];
if (typeof require === "function") { try { return require(p); } catch (q) { } }
return null;
}
var c = null, d = null;
function e(o) { return Array.isArray(o) ? o : []; }
function f(o) { return o == null ? "" : String(o); }
function g() {
if (d) return d;
c = b("HidManual", "./hidmanual.js");
return c && c.COMUM ? (d = h()) : [];
}
function h() {
var o = c.Item, p = c.Pend, q = c.F, r = c.COMUM;
var s = "20-21 (folha 11 do PDF)", t = "52-53 (folha 27 do PDF)", u = "60-61 (folha 31 do PDF)";
var v = [
{ id: "registro_esfera", re: /^(ac\.registro_esfera|fam\.hid-registro-esfera)/, sis: "agua_fria", nome: "Registro de esfera de PVC",
montagem: [
o("Montar com o registro aberto. Soldável: lixar e limpar a bolsa do registro e a ponta do tubo, passar o adesivo nas duas e unir.", q("mono", "3, 4")),
o("Soldável: tirar o excesso de adesivo e aguardar 12 h para o teste de pressão.", q("tgcat", s)),
o("Com rosca: passar fita veda-rosca na ponta, pôr a conexão no registro e girar até rosquear por inteiro. Aperto só com a mão, sem ferramenta.", q("mono", "4")),
o("Até a hora de montar, guardar na embalagem, em lugar seco, limpo e sem sol; não bater nem deixar cair.", q("mono", "4"))
],
uso: [
o("Abre e fecha com 1/4 de volta. Trabalha com até 10 kgf/cm², com água a 20 °C; a água não pode passar de 45 °C.", q("mono", "3")),
o("Para consertar: fechar a rede que alimenta o registro e esvaziar o tubo. Nunca desmontar com pressão.", q("mono", "4"))
],
comum: { uso: [r.esferaAneis] } },
{ id: "registro_pvc", re: /^ac\.registro_pressao\.(soldavel|roscavel)/, sis: "agua_fria", nome: "Registro de pressão de PVC",
montagem: [
o("Soldável: lixar com lixa d'água nº 100, limpar com a solução preparadora, passar o adesivo, encaixar de uma vez e dar 1/4 de volta; tirar o excesso e aguardar 12 h para o teste de pressão. Com rosca: vedar com fita veda-rosca.", q("tgcat", s))
],
uso: [p("Uso e manutenção do registro de pressão de PVC.", "a ficha do fabricante não traz; seguir a folha que vem com a peça")] },
{ id: "registro_metal", re: /^(ac\.registro_(gaveta|pressao)\.(bruto|acabamento)|ac\.valvula_retencao\.(bronze|pe_crivo)|fam\.hid-registro-(gaveta|pressao))/, sis: "agua_fria", nome: "Registros e válvulas de metal",
montagem: [p("Montagem dos registros e das válvulas de metal e troca do reparo.", "o catálogo do fabricante traz medidas e pressões, sem instrução de montagem; seguir a folha que vem com a peça")], uso: [] },
{ id: "retencao_pvc", re: /^(ac\.valvula_retencao\.pvc|fam\.hid-sn-valvula-retencao)/, sis: "esgoto", nome: "Válvula de retenção de PVC",
montagem: [p("Montagem e limpeza da válvula de retenção de PVC.", "a ficha do fabricante traz só as medidas; seguir a folha que vem com a peça")], uso: [] },
{ id: "caixa_girafacil", re: /^fam\.hid-tg-girafacil/, sis: "esgoto", nome: "Caixa sifonada Girafácil",
montagem: [
o("Deixar o lugar sem ponta de ferro, resto de concreto nem pedra. As cinco entradas DN 40 já vêm prontas: girar o corpo até apontar para os tubos.", q("tgcr", "1, 3")),
o("Acertar o furo com lima meia-cana e soldar os tubos de entrada com adesivo para PVC. Nunca abrir furo com martelo nem com fogo.", q("tgcr", "3")),
o("A saída pode ser soldada ou com anel de vedação. Entradas e saída já têm 2% de caimento.", q("tgcr", "1, 3")),
o("Para subir até o piso, prolongar com tubo de esgoto do mesmo DN da caixa (100 ou 150).", q("tgcr", "3"))
],
uso: [
o("Limpar tirando a cesta pela lingueta; se precisar, o sifão também sai, pela alça. Devolver os dois no lugar: sem o sifão a caixa perde o fecho hídrico e o cheiro do esgoto volta.", q("tgcr", "1, 4")),
o("Se entupir: tirar a grelha, a cesta e o sifão antes de passar o desentupidor próprio para tubo de PVC.", q("tgcr", "4")),
o("Água de até 40 °C em uso contínuo.", q("tgcr", "1"))
],
comum: { uso: [r.sifonada] } },
{ id: "antiespuma", re: /^fam\.hid-tg-antiespuma/, sis: "esgoto", nome: "Antiespuma",
montagem: [
o("Tirar a grelha e soltar um pouco a porca do antiespuma. Encaixar na caixa com o ressalto sobre o sifão e pressionar até sobrar lugar para a grelha.", q("tgcr", "3")),
o("Apertar a porca e pôr a grelha nivelada com o piso. Se não nivelar, repetir.", q("tgcr", "3"))
],
uso: [o("Limpar: tirar a grelha, afrouxar a porca, lavar o antiespuma num balde com água, pôr de volta e recolocar a grelha.", q("tgcr", "4"))] },
{ id: "anti_infiltracao", re: /^fam\.hid-tg-anti-infiltracao/, sis: "esgoto", nome: "Anti-infiltração",
montagem: [
o("Com a laje curada, soldar o prolongamento na caixa sifonada. Fazer o contrapiso e, com a massa ainda verde, encaixar o anti-infiltração no prolongamento.", q("tgcr", "3")),
o("Levar a manta ou a argamassa polimérica até a aba da peça, como manda o fabricante da impermeabilização.", q("tgcr", "3")),
o("Soldar o porta-grelha no anti-infiltração com adesivo para PVC e pôr a grelha.", q("tgcr", "3"))
],
uso: [o("Bem instalado, não pede manutenção.", q("tgcr", "4"))] },
{ id: "luva_fixadores", re: /^fam\.hid-tg-luva-fixadores/, sis: "esgoto", nome: "Luva simples com fixadores",
montagem: [
o("Antes da concretagem: pregar a luva na fôrma pelos quatro olhais, no ponto do projeto, soldar um pedaço de tubo prolongador e concretar. Depois da desforma, soldar o tubo da caixa.", q("tgcr", "4")),
o("Depois da concretagem: prender a luva numa tábua, posicionar no furo, encher a folga com argamassa ou graute e, curada a argamassa, pôr o anel de vedação e o tubo.", q("tgcr", "4"))
],
uso: [] },
{ id: "grelha", re: /^fam\.hid-tg-(grelha|porta-grelha|tampa-cega)/, sis: "esgoto", nome: "Grelha, porta-grelha e tampa",
montagem: [o("Tirar da embalagem e encaixar no porta-grelha da caixa ou do ralo.", q("tgcr", "3, 4"))],
uso: [o("Limpar com pano, água e detergente. Nada de palha de aço, esponja abrasiva nem saponáceo em pó. Se usar água sanitária no piso, enxaguar bem a grelha.", q("tgcr", "4"))] },
{ id: "prolongamento", re: /^fam\.hid-tg-(prolongamento-cs|adaptador-linear)/, sis: "esgoto", nome: "Prolongamento da caixa e do ralo",
montagem: [o("Caixa sifonada DN 100 ou DN 150: usar o prolongamento. Girafácil: usar tubo de esgoto do mesmo DN. Ralo articulado: usar tubo DN 100.", q("tgcr", "3"))],
uso: [] },
{ id: "caixa_sifonada", re: /^(pc\.(caixa_sifonada|ralo_)|fam\.hid-(caixa-sifonada|ralo$|tg-ralo))/, sis: "esgoto", nome: "Caixa sifonada e ralo",
montagem: [
o("Abrir as entradas com serra-copo do diâmetro da caixa, com a sifonagem fora dela. Nunca abrir a entrada com martelo nem com fogo.", q("amcs", "4", "tgcat", t)),
o("Soldar os tubos de entrada com adesivo para PVC. A saída pode ser soldada ou com anel de vedação na virola da bolsa.", q("amcs", "4", "tgcat", t)),
o("Encaixar a grelha no porta-grelha, alinhada com o piso, fora do lugar onde se pisa. Grelha de plástico só em lugar coberto, sem sol. A grelha de inox tem canto cortante: usar luva.", q("amcs", "3, 4"))
],
uso: [
o("De tempos em tempos, com luva, tirar a sujeira do fundo da caixa, jogar no lixo e lavar com água corrente.", q("amcs", "4")),
o("Limpar a grelha com flanela, água e detergente neutro. Se usar água sanitária no piso, enxaguar bem a grelha. Nunca usar palha de aço, saponáceo nem produto com ácido.", q("amcs", "4")),
o("A água que entra na caixa, em descarga não contínua, não pode passar de 40 °C (Tigre) ou 45 °C (Amanco Wavin): não despejar água fervendo no ralo.", q("tgcat", t, "amcs", "2"))
],
comum: { uso: [r.sifonada] } },
{ id: "caixa_gordura", re: /^fam\.hid-(caixa-gordura|am-(cesto|sifonagem)-dn300)/, sis: "esgoto", nome: "Caixa de gordura", caixa: true, cesto: true },
{ id: "caixa_inspecao", re: /^(pc\.caixa_inspecao\.pvc|fam\.hid-(caixa-inspecao|caixa-areia))/, sis: "esgoto", nome: "Caixa de inspeção de PVC", caixa: true },
{ id: "caixa_alvenaria", re: /^(pc\.caixa_inspecao\.(alvenaria|premoldado)|fam\.hid-camara-)/, sis: "esgoto", nome: "Caixa de alvenaria ou de concreto",
montagem: [p("Execução da caixa de alvenaria ou de concreto pré-moldado.", "sem manual no acervo; seguir o detalhe da prancha")], uso: [] },
{ id: "caixa_dagua", re: /^fam\.hid-caixa-dagua/, sis: "agua_fria", nome: "Caixa d'água de polietileno",
montagem: [
o("Levar a caixa vazia até o lugar, segurando por todos os olhais, sem bater, sem deixar cair e sem arrastar sobre entulho ou pedra.", q("fxcat", "4")),
o("Furar só com serra-copo do tamanho do adaptador, nos painéis planos e nos pontos marcados. Não furar o fundo nem fora desses pontos.", q("fxcat", "5, 6")),
o("Maior adaptador na saída: 50 mm nas caixas de 100 a 1.000 L; 60 mm nas de 1.500 a 5.000 L; 110 mm nas de 7.500 a 15.000 L.", q("fxcat", "5")),
o("Os tubos da caixa ficam apoiados, sem cimentar nem travar. Se houver bomba, pôr junta flexível ou mangote: a vibração não pode chegar à parede da caixa.", q("fxcat", "6")),
o("Encaixar a tampa e pressionar até travar; não precisa de parafuso nem de amarra.", q("fxcat", "7"))
],
uso: [
o("Garantia da Fortlev: 5 anos, com a nota fiscal de compra. Não cobre transporte, mau uso, acidente, modificação nem conserto feito por terceiros: guardar a nota junto com este manual.", q("fxcat", "7"))
],
comum: { montagem: [r.caixaBase, r.caixaIcar], uso: [r.caixaLimpeza, r.caixaVistoria] } },
{ id: "tanque", re: /^fam\.hid-reservatorio-tanque/, sis: "agua_fria", nome: "Tanque de polietileno",
montagem: [
o("Levar o tanque vazio, sem bater e sem arrastar sobre entulho ou pedra; acima de 1.000 L, segurar pelas alças. Antes de instalar, limpar por dentro com esponja macia, sabão neutro e água, sem produto químico nem abrasivo.", q("fxtq", "5")),
o("Lugar ventilado e com acesso, com 60 cm livres em volta.", q("fxtq", "5")),
o("Base de concreto, plana, rígida e nivelada, maior que o fundo e calculada para o tanque cheio. Não apoiar direto no solo, em areia, em base gradeada ou em cruzeta, e não enterrar.", q("fxtq", "6")),
o("Furar com serra-copo do tamanho do adaptador, só nos pontos já preparados, e acertar a borda com lixa. Maior adaptador na saída: 50 mm nos tanques de 310 a 2.500 L; os de 5.000 a 15.000 L já vêm com o de 60 mm.", q("fxtq", "6"))
],
uso: [
o("Garantia da Fortlev: 5 anos a partir da nota fiscal, se o transporte e a instalação seguirem estas instruções: guardar a nota junto com este manual.", q("fxtq", "7"))
] },
{ id: "cisterna", re: /^fam\.hid-cisterna/, sis: "pluvial", nome: "Cisterna", montagem: [], uso: [], comum: { montagem: [r.cisternaBase], uso: [r.cisternaUso] } },
{ id: "loucas_metais", re: /^fam\.hid-(bacia|lavatorio|cuba|pia|tanque-lavar|mictorio|chuveiro|ducha|torneira|misturador|valvula-descarga|caixa-descarga)/, sis: "agua_fria", nome: "Louças e metais",
montagem: [p("Fixação, regulagem e troca de reparo das louças e dos metais.", "o catálogo do fabricante traz medidas e pontos, sem instrução de montagem; seguir a folha que vem com cada peça e guardá-la com este manual")], uso: [] },
{ id: "equipamentos", re: /^fam\.hid-(bomba|pressurizador|pz-(?!base|uniao|ponto)|motobomba|conjunto-reservatorios|aquecedor|boiler|central-agua)/, sis: "agua_fria", nome: "Bombas, pressurizadores e aquecedores",
montagem: [p("Instalação, partida e manutenção da bomba, do pressurizador e do aquecedor.", "vale o manual do modelo instalado, que ainda não foi lido para este documento")], uso: [] }
];
function w(x) {
var y = !!x.cesto;
x.montagem = [
o("Pôr a caixa na vala, conferir o alinhamento e o sentido de entrada e saída, tirar e fazer um berço de areia ou de concreto magro com cerca de 10 cm.", q("amcg", "3")),
o("Abrir a entrada com serra-copo. O tubo de entrada é soldado; a saída, DN 100, pode ser com anel de vedação.", q("amcg", "3, 4")),
o("Assentar a caixa e medir o prolongamento que falta para a tampa ficar no nível do piso, contando os 47 mm do porta-tampa. O prolongador pode ser cortado de 1 em 1 cm.", q("amcg", "4", "tgcat", u)),
o("Soldar o porta-tampa no corpo com adesivo para PVC e encaixar a tampa antes de concretar em volta. Proteger a tampa com espaçadores ou papelão enquanto o concreto seca, para ela não deformar, e deixar o piso no nível dela.", q("amcg", "4")),
o("Bolsa que aceita os dois jeitos de unir: com anel e pasta lubrificante, ou soldada com adesivo, sem o anel.", q("tgcat", u))
];
x.uso = (y ? [
o("Limpar a cada 6 meses. Tirar a tampa girando e puxando; levantar o cesto pela alça e deixar escorrer; virar o conteúdo num saco e jogar no lixo comum; lavar o cesto com água corrente, encaixar de volta e fechar a tampa.", q("amcg", "6")),
o("Não usar ferramenta cortante nem produto químico que ataque o PVC.", q("amcg", "6")),
o("O cesto pode ser lavado e usado de novo; gasto, compra-se só o cesto.", q("tgcat", u))
] : []).concat([
o("A tampa aguenta carga leve, até 500 kg (4,9 kN). Não serve para lugar por onde passa carro sem controle de peso, como estacionamento de condomínio.", q("amcg", "4"))
]);
x.comum = { uso: [r.caixasEsgoto] };
}
v.forEach(function (x) { if (x.caixa) w(x); });
return v;
}
function i(o) { var p = g(), q; o = f(o); for (q = 0; q < p.length; q++) if (p[q].re.test(o)) return p[q]; return null; }
function j(o) { return /rosca|bucha|adaptador|uniao/i.test(f(o.tipo) + " " + f(o.material)); }
function k(o) {
o = o || {}; var p = o.obj || {}, q = { montagem: [], uso: [] };
if (!g().length) return q;
if (o.classe === "tubo" || o.classe === "conexao") {
var r = c.MATERIAL[p.material];
if (!r) { if (p.material) q.montagem.push(c.Pend("Montagem deste material.", c.MATERIAL_SEM_FONTE)); return q; }
var s = j(p); function vale(v) { return v.se !== "rosca" || s; }
q.montagem = r.itens.filter(vale); q.uso = e(r.uso).filter(vale);
if (/^pvc_(esgoto|serie_r)$/.test(p.material)) q.uso = q.uso.concat([c.COMUM.esgotoReparo]);
return q;
}
var t = o.classe === "familia" ? "fam." + f(o.famId) : f(o.ficha && o.ficha.id);
if (/^fam\.hid-(sn-(curvar|adaptador|prolongamento)|tg-(bucha-longa|luva-correr))/.test(t)) return k({ classe: "conexao", obj: { material: /^fam\.hid-tg/.test(t) ? "pvc_serie_r" : "pvc_esgoto" } });
if (o.classe === "acessorio" && !t) t = "ac." + f(p.acessorio) + "." + f(p.variante) + ".";
var u = i(t); if (!u) return q;
["montagem", "uso"].forEach(function (v) { q[v] = e(u.comum && u.comum[v]).concat(e(u[v])); });
return q;
}
var l = { ventilacao: "esgoto" };
function m(o, p) {
var q = [];
g().forEach(function (r) {
var s = e(p).filter(function (v) { var w = l[v.sistema] || v.sistema || r.sis; return v.ficha && w === o && i(v.ficha) === r; });
if (!s.length || !(r.montagem.length + r.uso.length)) return;
var t = {}; s.forEach(function (v) { t[f(v.produto || v.descricao)] = 1; });
var u = r.montagem.length ? q.filter(function (v) { return v.montagem.length === r.montagem.length && v.montagem.every(function (w, x) { return w.t === r.montagem[x].t; }); })[0] : null;
q.push({ id: r.id, nome: r.nome, itens: Object.keys(t), montagem: u ? [] : r.montagem, igualA: u ? u.nome : "", uso: r.uso });
});
return q;
}
var n = { VERSAO: 1, pecas: g, daPeca: k, doSistema: m, achar: i };
a.HidManualPecas = n;
if (typeof module !== "undefined" && module.exports) module.exports = n;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
