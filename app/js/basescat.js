/*RA:bcafdd6e3543b6f3d45f2b352e69da38:2ebb3ab1afc07c3750d682431269bde1*/
(function (a) {
"use strict";
var b = [
{ id: "nacional", titulo: "Bases Nacionais" },
{ id: "sudeste", titulo: "Bases do Sudeste" },
{ id: "nordeste", titulo: "Bases do Nordeste" },
{ id: "centro-oeste", titulo: "Bases do Centro-oeste" },
{ id: "norte", titulo: "Bases do Norte" },
{ id: "sul", titulo: "Bases do Sul" },
{ id: "autoral", titulo: "Sua base" }
];
var c = 1, d = 2, e = 3;
var f = ["data/sinapi-sample.json", "data/sudecap-BH-2026-01.json"];
var g = [/^data\/orcamento[-_]/i];
function h(q) {
var r = String(q == null ? "" : q).trim();
if (!r) return false;
var s;
for (s = 0; s < f.length; s++) if (f[s] === r) return true;
for (s = 0; s < g.length; s++) if (g[s].test(r)) return true;
return false;
}
var i = [
{
id: "SINAPI", nome: "SINAPI", orgao: "Sistema Nacional de Pesquisa de Custos e Índices da Construção Civil — CAIXA/IBGE",
regiao: "nacional", uf: "BR", localRotulo: "Todos os estados",
entrega: { local: "data/sinapi-<UF>-<COMP>.json", manifesto: "data/estados.json" },
chaveStatus: "sinapi", coleta: "manual",
versaoPacote: "2026-06", itens: 413910, pesoMb: 3.13,
eixos: [{ id: "uf", rotulo: "Local", de: "estados", padrao: "" }],
principal: true,
nota: "Vem no app o regime NÃO DESONERADO (abas CSD/ISD da CAIXA). O desonerado (CCD/ICD) o gerador já sabe produzir, mas ainda não é distribuído."
},
{
id: "SINAPI_DES", nome: "SINAPI desonerada", orgao: "SINAPI — encargos sociais COM desoneração (abas CCD/ICD da Referência da CAIXA)",
regiao: "nacional", uf: "BR", localRotulo: "",
entrega: { vps: "sinapi-<UF>-<COMP>-desonerada.json" },
chaveStatus: "sinapiDes", coleta: "diario",
versaoPacote: "2026-06", itens: 413910, pesoMb: 3.12,
eixos: [{ id: "uf", rotulo: "Local", de: "sinapiDesUfs", padrao: "MG", opcoes: [] },
{ id: "competencia", rotulo: "Competência", de: "sinapiDesComps", padrao: "", opcoes: [] }],
nota: "O par desonerado da SINAPI. Em Minas, 7.740 dos 12.815 preços diferem do regime não desonerado (−2,4% em média). Baixa do servidor: 3 MB do estado escolhido. O detalhamento (composição → insumos) deste regime é um arquivo à parte, um por estado. Onde ele não estiver disponível, o app avisa — nunca abre o desdobramento do outro regime."
},
{
id: "SICRO", nome: "SICRO", orgao: "Sistema de Custos Referenciais de Obras — DNIT",
regiao: "nacional", uf: "BR", localRotulo: "",
entrega: { local: "data/sicro-<UF>-current.json", vps: "sicro-<UF>-current.json" },
chaveStatus: "sicro", coleta: "cron",
versaoPacote: "2026-04", itens: 6618, pesoMb: 1.44,
eixos: [{ id: "uf", rotulo: "Local", de: "sicroUfs", padrao: "ES", opcoes: [{ v: "ES", r: "Espírito Santo" }] },
{ id: "competencia", rotulo: "Competência", de: "sicroComps", padrao: "", opcoes: [] }],
nota: "Publicação trimestral do DNIT (jan/abr/jul/out)."
},
{
id: "SETOP", nome: "SETOP", orgao: "Secretaria de Estado de Transportes e Obras Públicas de Minas Gerais",
regiao: "sudeste", uf: "MG", localRotulo: "Minas Gerais",
entrega: { local: { desonerada: "data/setop-MG-current.json", onerada: "data/setop-MG-onerada-current.json" } },
coleta: "manual", versaoPacote: "2023-08", itens: 3977, pesoMb: 1.37,
eixos: [
{
id: "regiao", rotulo: "Local", padrao: "Triangulo", opcoes: [
{ v: "Triangulo", r: "MG · Triângulo/Alto Paranaíba" },
{ v: "Central", r: "MG · Central" },
{ v: "Norte", r: "MG · Norte" },
{ v: "Sul", r: "MG · Sul" },
{ v: "Leste", r: "MG · Leste" },
{ v: "Jequitinhonha", r: "MG · Jequitinhonha/Mucuri" }
]
},
{ id: "regime", rotulo: "Regime", padrao: "desonerada", tipo: "arquivo", opcoes: [{ v: "desonerada", r: "Desonerada" }, { v: "onerada", r: "Onerada" }] }
],
nota: "Congelada em 08/2023: de 2024 em diante o portal de MG passou a exigir login no SICOR e o coletor não tem credencial."
},
{
id: "SUDECAP", nome: "SUDECAP", orgao: "Superintendência de Desenvolvimento da Capital — Prefeitura de Belo Horizonte",
regiao: "sudeste", uf: "MG", localRotulo: "Belo Horizonte (MG)",
entrega: { local: "data/sudecap-BH-current.json" },
coleta: "manual", versaoPacote: "2026-04", itens: 3590, pesoMb: 0.63,
eixos: [],
nota: "Competência híbrida declarada pelo próprio órgão: construção 01/26 com insumos 04/26."
},
{
id: "SIURB", nome: "SIURB Edificações", orgao: "Secretaria Municipal de Infraestrutura Urbana e Obras — Prefeitura de São Paulo",
regiao: "sudeste", uf: "SP", localRotulo: "São Paulo (capital)",
entrega: { local: { desonerada: "data/siurb-SP-current.json", onerada: "data/siurb-SP-onerada-current.json" },
vps: { desonerada: "siurb-SP-current.json", onerada: "siurb-SP-onerada-current.json" } },
chaveStatus: "siurb", coleta: "robo", versaoPacote: "2026-07", itens: 2630, pesoMb: 0.43,
eixos: [{ id: "regime", rotulo: "Regime", padrao: "desonerada", tipo: "arquivo", opcoes: [{ v: "desonerada", r: "Desonerada" }, { v: "onerada", r: "Onerada" }] }],
nota: "Data-base julho/2026 (publicada em 16/09/2026). Custo direto da tabela; a SIURB publica o BDI à parte."
},
{
id: "SIURB_INFRA", nome: "SIURB Infraestrutura Urbana", orgao: "Secretaria Municipal de Infraestrutura Urbana e Obras — Prefeitura de São Paulo",
regiao: "sudeste", uf: "SP", localRotulo: "São Paulo (capital)",
entrega: { local: { desonerada: "data/siurb-SP-infra-current.json", onerada: "data/siurb-SP-infra-onerada-current.json" },
vps: { desonerada: "siurb-SP-infra-current.json", onerada: "siurb-SP-infra-onerada-current.json" } },
chaveStatus: "siurbInfra", coleta: "robo", versaoPacote: "2026-07", itens: 864, pesoMb: 0.16,
eixos: [{ id: "regime", rotulo: "Regime", padrao: "desonerada", tipo: "arquivo", opcoes: [{ v: "desonerada", r: "Desonerada" }, { v: "onerada", r: "Onerada" }] }],
nota: "Tabela de infraestrutura urbana (vias, drenagem, obras de arte), data-base julho/2026. Os códigos desta tabela NÃO são os da SIURB Edificações."
},
{
id: "CPOS", nome: "CPOS / CDHU", orgao: "Companhia de Desenvolvimento Habitacional e Urbano do Estado de São Paulo (CDHU/CPOS)",
regiao: "sudeste", uf: "SP", localRotulo: "São Paulo (estado)",
entrega: { local: "data/cpos-SP-current.json", vps: "cpos-SP-current.json" },
chaveStatus: "cpos", coleta: "robo", versaoPacote: "2026-08", itens: 2313, pesoMb: 0.37, eixos: [],
nota: "Tabela de Composição Sintética de Serviços PADRÃO, data-base agosto/2026. O preço oficial traz BDI de 20,81%; o OrçaPRO guarda o custo direto (preço oficial dividido pelo BDI). A planilha não informa se os encargos são desonerados ou onerados. Serviços ESPECIAIS (sem preço na planilha) e a composição analítica (só coeficientes) não estão incluídos."
},
{
id: "SCO", nome: "SCO-Rio", orgao: "Sistema de Custos para Obras e Serviços de Engenharia — Prefeitura do Rio de Janeiro (CGM-Rio / FGV)",
regiao: "sudeste", uf: "RJ", localRotulo: "Rio de Janeiro (capital)",
entrega: { local: { desonerada: "data/sco-RJ-current.json", onerada: "data/sco-RJ-onerada-current.json" },
vps: { desonerada: "sco-RJ-current.json", onerada: "sco-RJ-onerada-current.json" } },
chaveStatus: "sco", coleta: "robo", versaoPacote: "2026-09", itens: 4863, pesoMb: 1.45,
eixos: [{ id: "regime", rotulo: "Regime", padrao: "desonerada", tipo: "arquivo", opcoes: [{ v: "desonerada", r: "Desonerada" }, { v: "onerada", r: "Onerada" }] }],
nota: "Catálogo de Itens de Serviço, referência setembro/2026 (a tabela é mensal). Custo direto, sem BDI. ATENÇÃO: o mesmo serviço tem código diferente no desonerado e no onerado (ex.: AD 04.05.0050 × AD 05.05.0050); não troque de regime pelo código. A composição analítica não está incluída."
},
{
id: "IOPES", nome: "DER-ES Edificações (antigo IOPES)", orgao: "Departamento de Edificações e de Rodovias do Espírito Santo — DER-ES (sucessor do IOPES, LC 926/2019)",
regiao: "sudeste", uf: "ES", localRotulo: "Espírito Santo",
entrega: { local: "data/iopes-ES-current.json", vps: "iopes-ES-current.json" },
chaveStatus: "iopes", coleta: "cron", versaoPacote: "2026-05", itens: 1363, pesoMb: 0.37, eixos: []
},
{
id: "ORSE", nome: "ORSE", orgao: "Orçamento de Obras de Sergipe — CEHOP",
regiao: "nordeste", uf: "SE", localRotulo: "Sergipe",
entrega: { local: "data/orse-SE-current.json", vps: "orse-SE-current.json" },
chaveStatus: "orse", coleta: "cron", versaoPacote: "2026-05", itens: 16944, pesoMb: 4.0, eixos: []
},
{
id: "SEINFRA", nome: "SEINFRA", orgao: "Secretaria da Infraestrutura do Estado do Ceará",
regiao: "nordeste", uf: "CE", localRotulo: "Ceará",
entrega: { local: "data/seinfra-CE-current.json" },
coleta: "manual", versaoPacote: "028.1", itens: 15389, pesoMb: 2.58, eixos: [],
nota: "A SEINFRA numera tabela em vez de datar competência — \"028.1\" é o número oficial, não uma data."
},
{
id: "CAERN", nome: "CAERN", orgao: "Companhia de Águas e Esgotos do Rio Grande do Norte",
regiao: "nordeste", uf: "RN", localRotulo: "Rio Grande do Norte",
entrega: { local: { desonerada: "data/caern-RN-current.json", onerada: "data/caern-RN-onerada-current.json" },
vps: { desonerada: "caern-RN-current.json", onerada: "caern-RN-onerada-current.json" } },
coleta: "manual", versaoPacote: "2026-07", itens: 697, pesoMb: 0.17,
eixos: [{ id: "regime", rotulo: "Regime", padrao: "onerada", tipo: "arquivo", opcoes: [{ v: "onerada", r: "Sem desoneração" }, { v: "desonerada", r: "Desonerada" }] }],
nota: "Banco de Preços de julho/2026 (sem BDI), séries próprias da CAERN. O órgão só publica PDF, por semestre; o OrçaPRO converte e confere cada preço na composição publicada."
},
{
id: "AGETOP", nome: "AGETOP Rodoviária", orgao: "Agência Goiana de Infraestrutura e Transportes — GOINFRA",
regiao: "centro-oeste", uf: "GO", localRotulo: "Goiás",
entrega: {
local: { onerada: "data/goinfra-GO-onerada-current.json", desonerada: "data/goinfra-GO-current.json" },
vps: { onerada: "goinfra-GO-onerada-current.json", desonerada: "goinfra-GO-current.json" },
rotaVps: "/goinfra/"
},
chaveStatus: "goinfra", coleta: "cron", versaoPacote: "2026-04", itens: 567, pesoMb: 0.14,
eixos: [
{ id: "regime", rotulo: "Regime", padrao: "onerada", tipo: "arquivo", opcoes: [{ v: "onerada", r: "Onerada" }, { v: "desonerada", r: "Desonerada" }] },
{ id: "preco", rotulo: "Preço", padrao: "direto", opcoes: [{ v: "direto", r: "Custo direto" }, { v: "comBDI", r: "Com BDI oficial" }] }
],
nota: "Só a tabela rodoviária (terraplenagem, pavimentação e OAE). No detalhamento, os coeficientes são da EQUIPE POR HORA e o preço é por unidade de serviço — a soma dos insumos não fecha com o preço porque falta o divisor: a produção horária da equipe, que ainda não é coletada."
},
{
id: "AGESUL", nome: "AGESUL", orgao: "Agência Estadual de Gestão de Empreendimentos — Mato Grosso do Sul",
regiao: "centro-oeste", uf: "MS", localRotulo: "Mato Grosso do Sul",
entrega: { local: { desonerada: "data/agesul-MS-current.json", onerada: "data/agesul-MS-onerada-current.json" },
vps: { desonerada: "agesul-MS-current.json", onerada: "agesul-MS-onerada-current.json" } },
chaveStatus: "agesul", coleta: "robo", versaoPacote: "2026-06", itens: 1564, pesoMb: 0.4,
eixos: [{ id: "regime", rotulo: "Regime", padrao: "desonerada", tipo: "arquivo", opcoes: [{ v: "desonerada", r: "Desonerada" }, { v: "onerada", r: "Onerada" }] }],
nota: "Boletim de Preços sem BDI de junho/2026 (publicado em 14/09/2026). O órgão só publica em PDF; o OrçaPRO converte o PDF e confere a soma de cada linha. Itens recodificados da SINAPI trazem só o total."
},
{
id: "SEDOP", nome: "SEDOP / SEOP-PA", orgao: "Secretaria de Estado de Obras Públicas do Pará (antiga SEDOP)",
regiao: "norte", uf: "PA", localRotulo: "Pará",
entrega: { local: "data/sedop-PA-onerada-current.json", vps: "sedop-PA-onerada-current.json" },
chaveStatus: "sedop", coleta: "robo", versaoPacote: "2026-03", itens: 1361, pesoMb: 0.18, eixos: [],
nota: "Planilha Padrão de março/2026 (sem BDI), SÓ sem desoneração (o órgão não publica a desonerada). A SEDOP passou a se chamar SEOP; o código dos itens é o da planilha oficial. O órgão só publica PDF; o OrçaPRO converte e confere."
},
{
id: "DERPR", nome: "DER-PR", orgao: "Departamento de Estradas de Rodagem do Paraná",
regiao: "sul", uf: "PR", localRotulo: "Paraná",
entrega: { local: { desonerada: "data/derpr-PR-current.json", onerada: "data/derpr-PR-onerada-current.json" },
vps: { desonerada: "derpr-PR-current.json", onerada: "derpr-PR-onerada-current.json" } },
chaveStatus: "derpr", coleta: "robo", versaoPacote: "2026-08", itens: 697, pesoMb: 0.11,
eixos: [{ id: "regime", rotulo: "Regime", padrao: "desonerada", tipo: "arquivo", opcoes: [{ v: "desonerada", r: "Desonerada" }, { v: "onerada", r: "Onerada" }] }],
nota: "Referencial de Custos de agosto/2026, tabela de obras rodoviárias (data-base 31/08/2026). Em parte dos serviços o transporte vem \"a acrescer\" e não está no custo unitário. O órgão só publica PDF; o OrçaPRO converte e confere a soma de cada linha."
},
{
id: "PROPRIA", nome: "Suas composições", orgao: "Base autoral da sua empresa",
regiao: "autoral", uf: "BR", localRotulo: "Vale em qualquer estado",
entrega: { autoral: true }, coleta: "", versaoPacote: "", itens: 0, eixos: [],
nota: "Nasce vazia e cresce com o que você cria. Não vem de órgão nenhum e nunca é desativada pela troca de estado."
}
];
var j = [
{ id: "SBC", nome: "SBC", orgao: "Sistema Brasileiro de Custos", regiao: "nacional", uf: "BR" },
{ id: "FDE", nome: "FDE", orgao: "Fundação para o Desenvolvimento da Educação — SP", regiao: "sudeste", uf: "SP" },
{ id: "EMOP", nome: "EMOP", orgao: "Empresa de Obras Públicas do Estado do Rio de Janeiro", regiao: "sudeste", uf: "RJ" },
{ id: "CAEMA", nome: "CAEMA", orgao: "Companhia de Saneamento Ambiental do Maranhão", regiao: "nordeste", uf: "MA" },
{ id: "EMBASA", nome: "EMBASA", orgao: "Empresa Baiana de Águas e Saneamento", regiao: "nordeste", uf: "BA" },
{ id: "COMPESA", nome: "COMPESA", orgao: "Companhia Pernambucana de Saneamento", regiao: "nordeste", uf: "PE" },
{ id: "AGETOP_CIVIL", nome: "AGETOP Civil", orgao: "GOINFRA — tabela de edificações", regiao: "centro-oeste", uf: "GO" }
];
var k = [
{
id: "FDE", nome: "FDE", orgao: "Fundação para o Desenvolvimento da Educação — SP", regiao: "sudeste", uf: "SP",
entrega: { assinatura: true },
assinatura: {
url: "https://produtostecnicos.fde.sp.gov.br/Login.aspx",
pede: "Assinatura da Listagem de Preços e Insumos na plataforma Produtos Técnicos. Cadastro de pessoa jurídica (CNPJ e senha) ou pessoa física com conta gov.br. Contato do órgão: no próprio site.",
precos: [], precoVistoEm: "10/11/2026",
precoNota: "A página de entrada não informa preço; consulte no site depois do cadastro.",
preset: { documentado: false, obs: "Leiaute da Listagem de Preços da FDE não confirmado em arquivo real: confirme as colunas na prévia." }
}
},
{
id: "SBC", nome: "SBC", orgao: "Informativo SBC — Sistema Brasileiro de Custos", regiao: "nacional", uf: "BR",
entrega: { assinatura: true },
assinatura: {
url: "https://www.informativosbc.com.br/",
pede: "Assinatura no site do Informativo SBC (empresa privada). A RA não tem licença para distribuir a tabela.",
precos: [{ produto: "Assinatura da base", valores: "R$ 122,60 (trimestral) · R$ 191,50 (semestral) · R$ 306,50 (anual)" }],
precoVistoEm: "02/12/2026",
precoNota: "Valores cheios da página em 02/12/2026, que anunciava 10% de desconto de fim de ano. Confirme no site.",
preset: { documentado: false, obs: "Leiaute do arquivo da SBC não confirmado em arquivo real: confirme as colunas na prévia." }
}
},
{
id: "EMOP", nome: "EMOP", orgao: "Empresa de Obras Públicas do Estado do Rio de Janeiro", regiao: "sudeste", uf: "RJ",
entrega: { assinatura: true },
assinatura: {
url: "https://www.rj.gov.br/emop/catalogos-emop",
pede: "Compra à vista por guia de recolhimento, por produto: a EMOP tem exclusividade de expedir os Boletins mensais de custos e os catálogos; o arquivo digital para programas é vendido pelo órgão.",
precos: [
{ produto: "Boletim Mensal de Custos", valores: "R$ 47,03 (avulso) · R$ 268,73 (semestral) · R$ 537,46 (anual)" },
{ produto: "Catálogo de Referência", valores: "R$ 295,60 · R$ 335,91 · R$ 604,64" },
{ produto: "Catálogo de Composição e Serviços", valores: "R$ 429,97 · R$ 470,28 · R$ 671,83" },
{ produto: "Catálogo de Materiais", valores: "R$ 100,77 · R$ 134,37 · R$ 201,55" }
],
precoVistoEm: "10/11/2026",
precoNota: "Valores na ordem avulso, semestral, anual, como a página listava em 10/11/2026.",
preset: { documentado: false, obs: "Leiaute do boletim/catálogo da EMOP não confirmado em arquivo real: confirme as colunas na prévia." }
}
}
];
function l(q) { return String(q == null ? "" : q).trim().toUpperCase(); }
var m = {
SINAPI_DES: { arquivo: "sinapi-<UF>-<COMP>-desonerada.json", regime: "desonerado" },
SICRO: { arquivo: "sicro-<UF>-<COMP>.json", atual: "sicro-<UF>-current.json", regime: "" },
SETOP: { arquivos: { desonerado: "setop-<UF>-<COMP>.json", onerado: "setop-<UF>-<COMP>-onerada.json" },
atuais: { desonerado: "setop-<UF>-current.json", onerado: "setop-<UF>-onerada-current.json" }, padrao: "desonerado", regime: "", uf: "MG" },
SUDECAP: { arquivos: { desonerado: "sudecap-<UF>-<COMP>.json", onerado: "sudecap-<UF>-<COMP>-onerada.json" }, padrao: "desonerado", regime: "", uf: "BH" },
ORSE: { arquivo: "orse-<UF>-<COMP>.json", atual: "orse-<UF>-current.json", regime: "", uf: "SE" },
IOPES: { arquivo: "iopes-<UF>-<COMP>.json", atual: "iopes-<UF>-current.json", regime: "", uf: "ES" },
AGESUL: { arquivos: { desonerado: "agesul-<UF>-<COMP>.json", onerado: "agesul-<UF>-<COMP>-onerada.json" },
atuais: { desonerado: "agesul-<UF>-current.json", onerado: "agesul-<UF>-onerada-current.json" }, padrao: "desonerado", regime: "", uf: "MS" }
};
function n(q, r) {
if (!q.arquivos) return { arquivo: q.arquivo, atual: q.atual || "" };
var s = (r === "onerado" || r === "desonerado") ? r : (q.padrao || "desonerado");
return { arquivo: q.arquivos[s] || "", atual: (q.atuais && q.atuais[s]) || "" };
}
function o(q) { return String(q == null ? "" : q).trim().replace(/\/+$/, ""); }
var p = {
REGIOES: b,
CATALOGO: i,
AUSENTES: j,
ASSINATURAS: k,
NUNCA: f,
NUNCA_PADRAO: g,
ehProibido: h,
AUSENTE: c, PACOTE: d, SERVIDOR: e,
get: function (q) {
var r = l(q);
for (var s = 0; s < i.length; s++) { if (i[s].id === r) return i[s]; }
return null;
},
assinatura: function (q) {
var r = l(q);
for (var s = 0; s < k.length; s++) { if (k[s].id === r) return k[s]; }
return null;
},
ausente: function (q) {
var r = l(q);
for (var s = 0; s < j.length; s++) { if (j[s].id === r) return j[s]; }
return null;
},
fmtVersao: function (q) {
var r = String(q == null ? "" : q).trim();
if (!r) return "";
var s = r.match(/^(\d{4})-(\d{2})$/);
if (s) return s[2] + "/" + s[1];
if (/^\d{2}\/\d{4}$/.test(r)) return r;
return r;
},
_iso: function (q) {
var r = String(q == null ? "" : q).trim();
if (/^\d{4}-\d{2}$/.test(r)) return r;
var s = r.match(/^(\d{2})\/(\d{4})$/);
return s ? (s[2] + "-" + s[1]) : "";
},
idadeMeses: function (q, r) {
var s = this._iso(q);
if (!s) return null;
var t = String(r || "").match(/^(\d{4})-(\d{2})/);
if (!t) {
var u = new Date();
t = [null, String(u.getFullYear()), ("0" + (u.getMonth() + 1)).slice(-2)];
}
var v = Number(s.slice(0, 4)), w = Number(s.slice(5, 7));
var x = Number(t[1]), y = Number(t[2]);
if (!v || !w || !x || !y) return null;
var z = (x - v) * 12 + (y - w);
return z < 0 ? 0 : z;
},
idadeTexto: function (q, r) {
var s = this.idadeMeses(q, r);
if (s == null) return "";
if (s < 1) return "deste mês";
if (s < 12) return s + (s === 1 ? " mês" : " meses");
var t = Math.floor(s / 12), u = s % 12;
var v = t + (t === 1 ? " ano" : " anos");
return u ? v + " e " + u + (u === 1 ? " mês" : " meses") : v;
},
cmpVersao: function (q, r) {
var s = this._iso(q), t = this._iso(r);
if (!s || !t) {
var u = String(q == null ? "" : q).trim(), v = String(r == null ? "" : r).trim();
if (u && v && u === v) return 0;
return null;
}
return s === t ? 0 : (s > t ? 1 : -1);
},
selPadrao: function (q, r) {
var s = this.get(q); if (!s) return null;
var t = {}, u = this;
(s.eixos || []).forEach(function (v) {
var w = u.opcoesDoEixo(s, v, r);
var x = v.padrao || (w.length ? w[0].v : "");
var y = false;
for (var z = 0; z < w.length; z++) { if (w[z].v === x) y = true; }
t[v.id] = y ? x : (w.length ? w[0].v : "");
});
return t;
},
opcoesDoEixo: function (q, r, s) {
s = s || {};
if (r.de && s[r.de] && s[r.de].length) {
return s[r.de].map(function (t) {
return (t && typeof t === "object" && t.v !== undefined) ? t : { v: String(t), r: String(t) };
});
}
return (r.opcoes || []).slice();
},
resolver: function (q, r, s) {
var t = this.get(q); if (!t || !t.entrega) return null;
r = r || this.selPadrao(q, s) || {};
var u = t.entrega.local, v = t.entrega.vps;
if (u && typeof u === "object") {
var w = "";
(t.eixos || []).forEach(function (D) { if (D.tipo === "arquivo") w = r[D.id] || D.padrao; });
u = u[w] || null;
if (v && typeof v === "object") v = v[w] || null;
}
var x = (t.eixos || []).filter(function (D) { return D.id === "uf" && D.de !== "estados"; })[0];
if (x) {
var y = l(r.uf || x.padrao || "");
if (y) {
if (u) u = String(u).replace("<UF>", y);
if (v) v = String(v).replace("<UF>", y);
}
}
if (v && String(v).indexOf("<COMP>") >= 0) {
var z = (t.chaveStatus && s && s.servidor && s.servidor[t.chaveStatus]) || null;
var A = String((z && z.competencia) || t.versaoPacote || "");
var B = /^(\d{2})\/(\d{4})$/.exec(A);
if (B) A = B[2] + "-" + B[1];
if (!/^\d{4}-\d{2}$/.test(A)) return null;
v = String(v).replace("<COMP>", A);
}
var C = "";
(t.eixos || []).forEach(function (D) {
if (D.tipo === "arquivo" || D.de) return;
if (r[D.id]) C = r[D.id];
});
return { arquivo: u || null, vps: v || null, soServidor: !u && !!v, rotaVps: t.entrega.rotaVps || "/bases/", remap: C || null };
},
avaliar: function (q, r) {
r = r || {};
var s = (typeof q === "string") ? this.get(q) : q;
if (!s) return { grau: c, podeUsar: false, rotulo: "Sem fonte conectada", coletaServidor: "", atualizacaoCliente: "", versao: "", versaoOrigem: "", temNova: false, versaoServidor: "" };
var t = !!(s.entrega && (s.entrega.local || s.entrega.autoral));
var u = !!(s.entrega && s.entrega.vps);
var v = u ? e : (t ? d : c);
var w = (r.instaladas && r.instaladas[s.id]) || null;
var x = (w && w.competencia) ? w.competencia : (s.versaoPacote || "");
var y = !!(s.entrega && s.entrega.autoral);
var z = (w && w.competencia) ? "instalada" : ((t && !y) ? "pacote" : "");
var A = (s.chaveStatus && r.servidor && r.servidor[s.chaveStatus]) || null;
var B = (A && A.competencia) ? String(A.competencia) : "";
var C = !!(B && this.cmpVersao(B, x) === 1);
var D = s.coleta === "cron"
? "Coletor semanal no servidor da RA"
: (s.coleta === "diario" ? "Coletor diário no servidor da RA"
: (s.coleta === "robo" ? "Robô no servidor da RA confere a página oficial todo dia"
: (v === c ? "" : (s.entrega && s.entrega.autoral ? "" : "Publicada à mão pela RA"))));
var E = v === c ? ""
: (s.entrega && s.entrega.autoral ? "Sua base — só muda quando você mexe"
: (s.id === "SINAPI" ? "O app avisa e baixa sozinho"
: (s.chaveStatus ? "O app atualiza sozinho (confere todo dia)"
: (v === e ? "Você atualiza em 🗂 Tabelas (o servidor já tem a nova)" : "Você atualiza em 🗂 Tabelas"))));
var F = v === c ? "Sem fonte conectada"
: (w ? "Instalada" : (v === e ? "Pronta — baixa do servidor" : "Pronta — vem no app"));
return {
grau: v,
podeUsar: v !== c,
instalada: !!w,
itensInstalados: w ? (w.total || 0) : 0,
rotulo: F,
coletaServidor: D,
atualizacaoCliente: E,
versao: x,
versaoOrigem: z,
versaoServidor: B,
temNova: C,
nota: s.nota || ""
};
},
HISTORICO: m,
temHistorico: function (q) { return Object.prototype.hasOwnProperty.call(m, l(q)); },
fontesCompetencia: function (q, r, s, t, u) {
var v = m[l(q)];
var w = this._iso(s), x = l(r);
if (!v || !w || !/^[A-Z]{2}$/.test(x)) return [];
t = t || {};
var y = o(t.servidor), z = o(t.espelho);
var A = n(v, u);
if (!A.arquivo) return [];
var B = [], C = [A.arquivo.replace("<UF>", x).replace("<COMP>", w)];
if (A.atual) C.push(A.atual.replace("<UF>", x));
C.forEach(function (D, E) {
var F = E > 0;
B.push({ origem: "disco", url: "data/" + D, gz: true, atual: F });
if (y) B.push({ origem: "servidor", url: y + "/bases/" + D, gz: false, atual: F });
if (z) B.push({ origem: "espelho", url: z + "/data/" + D, gz: true, atual: F });
});
return B;
},
pacoteConfere: function (q, r) {
r = r || {};
if (!q || !Array.isArray(q.dados) || !q.dados.length) return { ok: false, motivo: "o arquivo não tem itens" };
if (l(q.uf) !== l(r.uf)) return { ok: false, motivo: "o arquivo é de " + (l(q.uf) || "UF não declarada") + ", não de " + l(r.uf) };
var s = this._iso(q.mes || q.competencia), t = this._iso(r.competencia);
if (!s || s !== t) return { ok: false, competenciaAchada: s || "", motivo: "o arquivo é de " + (this.fmtVersao(s) || "competência não declarada") + ", não de " + this.fmtVersao(t) };
var u = r.regime;
if (u === "desonerado" || u === "onerado") {
var v = (q.desonerado === true || q.desonerado === false) ? q.desonerado : null;
for (var w = 0; v === null && w < q.dados.length && w < 50; w++) {
var x = q.dados[w];
if (x && (x.desonerado === true || x.desonerado === false)) v = x.desonerado;
}
if (v !== null && v !== (u === "desonerado")) return { ok: false, motivo: "o arquivo é do regime " + (v ? "desonerado" : "onerado") + ", não " + u };
}
return { ok: true, competencia: s };
},
competenciasConhecidas: function (q, r, s, t) {
s = s || {};
var u = l(q), v = l(r), w = this, x = [];
var y = function (F) { var G = w._iso(F); if (G && x.indexOf(G) < 0) x.push(G); };
var z = function (F) { return !v || !F || !F.uf || l(F.uf) === v; };
(s.instaladas || []).forEach(function (F) {
if (!F || l(F.fonte) !== u || !z(F)) return;
if ((t === "onerado" || t === "desonerado") && (F.desonerado === true || F.desonerado === false) && F.desonerado !== (t === "desonerado")) return;
y(F.competencia);
});
var A = s.historico && s.historico.bases && s.historico.bases[u];
if (A) Object.keys(A).forEach(function (F) {
if (v && l(F) !== v) return;
(A[F] || []).forEach(function (G) {
if (!G) return;
if ((t === "onerado" || t === "desonerado") && Array.isArray(G.regimes) && G.regimes.indexOf(t) < 0) return;
y(G.competencia);
});
});
var B = u === "SINAPI_DES" ? "sinapiDes" : (u === "SICRO" ? "sicro" : (u === "ORSE" ? "orse" : ""));
var C = B && s.servidor ? s.servidor[B] : null;
if (C) { y(C.competencia); (C.competencias || []).forEach(y); }
var D = s.disco || {};
(u === "SINAPI_DES" ? (D.desoneradas || []) : (u === "SICRO" ? (D.sicro || []).concat(D.sicroCurrent || []) : []))
.forEach(function (F) { if (z(F)) y(F.competencia); });
var E = s.espelho || {};
(E.acervo || []).forEach(function (F) {
var G = u === "SINAPI_DES" ? F.desonerada : (u === "SICRO" ? F.sicro : null);
if (Array.isArray(G) && (!v || G.indexOf(v) >= 0)) y(F.competencia);
});
x.sort(function (F, G) { return F < G ? 1 : (F > G ? -1 : 0); });
return x;
},
porRegiao: function (q, r) {
var s = this, t = [];
b.forEach(function (u) {
var v = [];
i.forEach(function (w) {
if (w.regiao !== u.id) return;
v.push({ entrada: w, ausente: false, av: s.avaliar(w, q) });
});
if (r) {
j.forEach(function (w) {
if (w.regiao !== u.id) return;
v.push({ entrada: w, ausente: true, av: s.avaliar(null, q) });
});
}
if (v.length) t.push({ regiao: u, linhas: v });
});
return t;
}
};
a.BasesCat = p;
if (typeof module !== "undefined" && module.exports) module.exports = p;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
