/*RA:eaa6339c330322c25dc2a4a68303a13c:2290ed07724fda15f693708d0a42eb60*/
(function (a) {
"use strict";
var b = [
{
id: "ra-porta-giro", nome: "Porta de giro (madeira)", categoria: "porta", hospedagem: "parede",
descricao: "Porta de uma folha, de giro, com batente e guarnição. Abre o vão na parede.",
parametros: [
{ nome: "Largura", tipoDado: "comprimento", escopo: "tipo", valor: 0.80, grupo: "Dimensões", descricao: "Largura livre da folha" },
{ nome: "Altura", tipoDado: "comprimento", escopo: "tipo", valor: 2.10, grupo: "Dimensões" },
{ nome: "Espessura_folha", tipoDado: "comprimento", escopo: "tipo", valor: 0.035, grupo: "Dimensões" },
{ nome: "Batente", tipoDado: "comprimento", escopo: "tipo", valor: 0.05, grupo: "Dimensões", descricao: "Largura da peça do batente" },
{ nome: "Espessura_parede", tipoDado: "comprimento", escopo: "instancia", valor: 0.15, grupo: "Hospedeiro", descricao: "Vem da parede onde a porta é colocada" },
{ nome: "Abre_para_fora", tipoDado: "simnao", escopo: "instancia", valor: false, grupo: "Construção" },
{ nome: "Material_folha", tipoDado: "material", escopo: "tipo", valor: "Madeira", grupo: "Materiais" },
{ nome: "Material_batente", tipoDado: "material", escopo: "tipo", valor: "Madeira", grupo: "Materiais" },
{ nome: "Lado_folha", tipoDado: "numero", escopo: "instancia", formula: "se(Abre_para_fora; 1; -1)", grupo: "Construção" },
{ nome: "Mao_direita", tipoDado: "simnao", escopo: "instancia", valor: false, grupo: "Construção", descricao: "Mão: ligado = dobradiça (ou o lado em que a folha corre) à direita. Espelha a folha, a maçaneta, o arco da planta e o giro." }, { nome: "Sinal_mao", tipoDado: "numero", escopo: "instancia", formula: "se(Mao_direita; -1; 1)", grupo: "Construção" },
{ nome: "Area_vao", tipoDado: "area", escopo: "tipo", formula: "(Largura + 2*Batente) * (Altura + Batente)", grupo: "Quantidades" }
],
tipos: [
{ id: "p70", nome: "0,70 × 2,10", valores: { Largura: 0.70 } },
{ id: "p80", nome: "0,80 × 2,10", valores: { Largura: 0.80 } },
{ id: "p90", nome: "0,90 × 2,10", valores: { Largura: 0.90 } },
{ id: "p60", nome: "0,60 × 2,10", valores: { Largura: 0.60 } },
{ id: "p80a", nome: "0,80 × 2,30", valores: { Largura: 0.80, Altura: 2.30 } },
{ id: "p90a", nome: "0,90 × 2,40", valores: { Largura: 0.90, Altura: 2.40 } }
],
abertura: { largura: "Largura + 2*Batente", altura: "Altura + Batente", peitoril: "0" },
solidos: [
{ id: "be", nome: "Batente esquerdo", forma: "caixa", x: "-(Largura + Batente)/2", y: "0", z: "0", dx: "Batente", dy: "Altura + Batente", dz: "Espessura_parede", material: "Material_batente" },
{ id: "bd", nome: "Batente direito", forma: "caixa", x: "(Largura + Batente)/2", y: "0", z: "0", dx: "Batente", dy: "Altura + Batente", dz: "Espessura_parede", material: "Material_batente" },
{ id: "bs", nome: "Batente superior", forma: "caixa", x: "0", y: "Altura", z: "0", dx: "Largura", dy: "Batente", dz: "Espessura_parede", material: "Material_batente" },
{ id: "fo", nome: "Folha", forma: "caixa", x: "0", y: "0.008", z: "Lado_folha*(Espessura_parede - Espessura_folha)/2", dx: "Largura - 0.006", dy: "Altura - 0.012", dz: "Espessura_folha", material: "Material_folha" },
{ id: "ma", nome: "Maçaneta", forma: "cilindro", eixo: "z", x: "Sinal_mao*(Largura/2 - 0.07)", y: "1.05", z: "Lado_folha*(Espessura_parede/2 + 0.002)", raio: "0.012", altura: "0.06", material: "Metal" }
],
quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: "Porta de madeira de giro" }
},
{
id: "ra-janela-correr", nome: "Janela de correr 2 folhas", categoria: "janela", hospedagem: "parede",
descricao: "Janela de correr de duas folhas com marco e peitoril (pingadeira). Abre o vão na parede.",
parametros: [
{ nome: "Largura", tipoDado: "comprimento", escopo: "tipo", valor: 1.20, grupo: "Dimensões" },
{ nome: "Altura", tipoDado: "comprimento", escopo: "tipo", valor: 1.00, grupo: "Dimensões" },
{ nome: "Peitoril", tipoDado: "comprimento", escopo: "instancia", valor: 1.10, grupo: "Dimensões", descricao: "Altura do piso até a base do vão" },
{ nome: "Marco", tipoDado: "comprimento", escopo: "tipo", valor: 0.045, grupo: "Dimensões" },
{ nome: "Espessura_parede", tipoDado: "comprimento", escopo: "instancia", valor: 0.15, grupo: "Hospedeiro" },
{ nome: "Com_pingadeira", tipoDado: "simnao", escopo: "tipo", valor: true, grupo: "Construção" },
{ nome: "Material_marco", tipoDado: "material", escopo: "tipo", valor: "Alumínio", grupo: "Materiais" },
{ nome: "Material_vidro", tipoDado: "material", escopo: "tipo", valor: "Vidro", grupo: "Materiais" },
{ nome: "Area_vao", tipoDado: "area", escopo: "tipo", formula: "Largura * Altura", grupo: "Quantidades" },
{ nome: "Abre_para_fora", tipoDado: "simnao", escopo: "instancia", valor: false, grupo: "Construção", descricao: "Lado: ligado = folha/abertura para fora; desligado = para dentro" }, { nome: "Lado_folha", tipoDado: "numero", escopo: "instancia", formula: "se(Abre_para_fora; 1; -1)", grupo: "Construção" },
{ nome: "Mao_direita", tipoDado: "simnao", escopo: "instancia", valor: false, grupo: "Construção", descricao: "Mão: ligado = dobradiça (ou o lado em que a folha corre) à direita. Espelha a folha, a maçaneta, o arco da planta e o giro." }, { nome: "Sinal_mao", tipoDado: "numero", escopo: "instancia", formula: "se(Mao_direita; -1; 1)", grupo: "Construção" }
],
tipos: [
{ id: "j1010", nome: "1,00 × 1,00", valores: { Largura: 1.00, Altura: 1.00 } },
{ id: "j1210", nome: "1,20 × 1,00", valores: { Largura: 1.20, Altura: 1.00 } },
{ id: "j1512", nome: "1,50 × 1,20", valores: { Largura: 1.50, Altura: 1.20 } },
{ id: "j6060", nome: "0,60 × 0,60 (banheiro)", valores: { Largura: 0.60, Altura: 0.60 } },
{ id: "j1510", nome: "1,50 × 1,00", valores: { Largura: 1.50, Altura: 1.00 } },
{ id: "j1212", nome: "1,20 × 1,20", valores: { Largura: 1.20, Altura: 1.20 } },
{ id: "j2012", nome: "2,00 × 1,20", valores: { Largura: 2.00, Altura: 1.20 } }
],
abertura: { largura: "Largura", altura: "Altura", peitoril: "Peitoril" },
solidos: [
{ id: "mi", nome: "Marco inferior", forma: "caixa", x: "0", y: "Peitoril", z: "0", dx: "Largura", dy: "Marco", dz: "0.08", material: "Material_marco" },
{ id: "ms", nome: "Marco superior", forma: "caixa", x: "0", y: "Peitoril + Altura - Marco", z: "0", dx: "Largura", dy: "Marco", dz: "0.08", material: "Material_marco" },
{ id: "me", nome: "Marco esquerdo", forma: "caixa", x: "-(Largura - Marco)/2", y: "Peitoril", z: "0", dx: "Marco", dy: "Altura", dz: "0.08", material: "Material_marco" },
{ id: "md", nome: "Marco direito", forma: "caixa", x: "(Largura - Marco)/2", y: "Peitoril", z: "0", dx: "Marco", dy: "Altura", dz: "0.08", material: "Material_marco" },
{ id: "v1", nome: "Folha 1 (vidro)", forma: "caixa", x: "-Sinal_mao*(Largura - 2*Marco)/4", y: "Peitoril + Marco", z: "Lado_folha*0.015", dx: "(Largura - 2*Marco)/2 + 0.02", dy: "Altura - 2*Marco", dz: "0.008", material: "Material_vidro" },
{ id: "v2", nome: "Folha 2 (vidro)", forma: "caixa", x: "Sinal_mao*(Largura - 2*Marco)/4", y: "Peitoril + Marco", z: "-Lado_folha*0.015", dx: "(Largura - 2*Marco)/2 + 0.02", dy: "Altura - 2*Marco", dz: "0.008", material: "Material_vidro" },
{ id: "pi", nome: "Pingadeira", forma: "caixa", x: "0", y: "Peitoril - 0.02", z: "Espessura_parede/2", dx: "Largura + 0.06", dy: "0.02", dz: "0.06", material: "Granito", visivel: "Com_pingadeira" }
],
quantitativo: { unidade: "m2", quantidade: "Largura * Altura", codigo: "", fonte: "", descricao: "Janela de correr em alumínio com vidro" }
},
{
id: "ra-pilar-ret", nome: "Pilar retangular de concreto", categoria: "pilar", hospedagem: "livre",
descricao: "Pilar de seção retangular. Quantitativo em m³ de concreto e m² de forma.",
parametros: [
{ nome: "Base", tipoDado: "comprimento", escopo: "tipo", valor: 0.20, grupo: "Dimensões", descricao: "Lado ao longo de X" },
{ nome: "Profundidade", tipoDado: "comprimento", escopo: "tipo", valor: 0.30, grupo: "Dimensões", descricao: "Lado ao longo de Z" },
{ nome: "Altura", tipoDado: "comprimento", escopo: "instancia", valor: 2.80, grupo: "Dimensões" },
{ nome: "Material", tipoDado: "material", escopo: "tipo", valor: "Concreto", grupo: "Materiais" },
{ nome: "Volume", tipoDado: "volume", escopo: "instancia", formula: "Base * Profundidade * Altura", grupo: "Quantidades" },
{ nome: "Area_forma", tipoDado: "area", escopo: "instancia", formula: "2 * (Base + Profundidade) * Altura", grupo: "Quantidades" }
],
tipos: [
{ id: "p1430", nome: "14 × 30", valores: { Base: 0.14, Profundidade: 0.30 } },
{ id: "p2020", nome: "20 × 20", valores: { Base: 0.20, Profundidade: 0.20 } },
{ id: "p2040", nome: "20 × 40", valores: { Base: 0.20, Profundidade: 0.40 } }
],
solidos: [{ id: "c", nome: "Pilar", forma: "caixa", x: "0", y: "0", z: "0", dx: "Base", dy: "Altura", dz: "Profundidade", material: "Material" }],
quantitativo: { unidade: "m3", quantidade: "Volume", codigo: "", fonte: "", descricao: "Concreto do pilar" }
},
{
id: "ra-viga-ret", nome: "Viga retangular de concreto", categoria: "viga", hospedagem: "livre",
descricao: "Viga ao longo de X a partir do ponto de inserção, com o topo na elevação dada.",
parametros: [
{ nome: "Comprimento", tipoDado: "comprimento", escopo: "instancia", valor: 3.00, grupo: "Dimensões" },
{ nome: "Base", tipoDado: "comprimento", escopo: "tipo", valor: 0.14, grupo: "Dimensões" },
{ nome: "Altura", tipoDado: "comprimento", escopo: "tipo", valor: 0.40, grupo: "Dimensões" },
{ nome: "Topo", tipoDado: "comprimento", escopo: "instancia", valor: 2.80, grupo: "Restrições", descricao: "Elevação do topo da viga a partir do piso" },
{ nome: "Material", tipoDado: "material", escopo: "tipo", valor: "Concreto", grupo: "Materiais" },
{ nome: "Volume", tipoDado: "volume", escopo: "instancia", formula: "Base * Altura * Comprimento", grupo: "Quantidades" }
],
tipos: [
{ id: "v1440", nome: "14 × 40", valores: { Base: 0.14, Altura: 0.40 } },
{ id: "v1950", nome: "19 × 50", valores: { Base: 0.19, Altura: 0.50 } }
],
solidos: [{ id: "c", nome: "Viga", forma: "caixa", x: "Comprimento/2", y: "Topo - Altura", z: "0", dx: "Comprimento", dy: "Altura", dz: "Base", material: "Material" }],
quantitativo: { unidade: "m3", quantidade: "Volume", codigo: "", fonte: "", descricao: "Concreto da viga" }
},
{
id: "ra-bancada", nome: "Bancada de cozinha com cuba", categoria: "mobiliario", hospedagem: "livre",
descricao: "Gabinete com tampo de granito e cuba opcional.",
parametros: [
{ nome: "Comprimento", tipoDado: "comprimento", escopo: "tipo", valor: 1.80, grupo: "Dimensões" },
{ nome: "Profundidade", tipoDado: "comprimento", escopo: "tipo", valor: 0.60, grupo: "Dimensões" },
{ nome: "Altura", tipoDado: "comprimento", escopo: "tipo", valor: 0.90, grupo: "Dimensões" },
{ nome: "Tampo", tipoDado: "comprimento", escopo: "tipo", valor: 0.03, grupo: "Dimensões", descricao: "Espessura do tampo" },
{ nome: "Com_cuba", tipoDado: "simnao", escopo: "instancia", valor: true, grupo: "Construção" },
{ nome: "Material_tampo", tipoDado: "material", escopo: "tipo", valor: "Granito", grupo: "Materiais" },
{ nome: "Material_gabinete", tipoDado: "material", escopo: "tipo", valor: "MDF branco", grupo: "Materiais" }
],
tipos: [
{ id: "b120", nome: "1,20 m", valores: { Comprimento: 1.20 } },
{ id: "b180", nome: "1,80 m", valores: { Comprimento: 1.80 } },
{ id: "b240", nome: "2,40 m", valores: { Comprimento: 2.40 } }
],
solidos: [
{ id: "g", nome: "Gabinete", forma: "caixa", x: "0", y: "0.10", z: "0.02", dx: "Comprimento - 0.02", dy: "Altura - Tampo - 0.10", dz: "Profundidade - 0.06", material: "Material_gabinete" },
{ id: "t", nome: "Tampo", forma: "caixa", x: "0", y: "Altura - Tampo", z: "0", dx: "Comprimento", dy: "Tampo", dz: "Profundidade", material: "Material_tampo" },
{ id: "c", nome: "Cuba", forma: "caixa", x: "Comprimento/4", y: "Altura - 0.18", z: "0.03", dx: "0.50", dy: "0.17", dz: "0.36", material: "Inox", visivel: "Com_cuba" }
],
quantitativo: { unidade: "m", quantidade: "Comprimento", codigo: "", fonte: "", descricao: "Bancada de granito com gabinete" }
},
{
id: "ra-bacia", oculta: true, substituidaPor: "hid-bacia-caixa-acoplada", nome: "Bacia sanitária com caixa acoplada", categoria: "loucas", hospedagem: "livre",
descricao: "Louça simplificada em volumes (base, assento, caixa acoplada). Encostar o fundo (Z negativo) na parede.",
parametros: [
{ nome: "Altura_assento", tipoDado: "comprimento", escopo: "tipo", valor: 0.40, grupo: "Dimensões" },
{ nome: "Largura", tipoDado: "comprimento", escopo: "tipo", valor: 0.38, grupo: "Dimensões" },
{ nome: "Comprimento", tipoDado: "comprimento", escopo: "tipo", valor: 0.65, grupo: "Dimensões" },
{ nome: "Material", tipoDado: "material", escopo: "tipo", valor: "Louça branca", grupo: "Materiais" }
],
tipos: [
{ id: "conv", nome: "Convencional", valores: {} },
{ id: "inf", nome: "Infantil", valores: { Altura_assento: 0.30, Largura: 0.32, Comprimento: 0.55 } }
],
solidos: [
{ id: "forma", nome: "Bacia com caixa acoplada", forma: "gerada", gerador: "bacia_caixa", x: "0", y: "0", z: "0", material: "Material",
p: { L: "Largura", C: "Comprimento", Hb: "Altura_assento", Ht: "Altura_assento + 0.35", Pc: "0.18", Ep: "Comprimento*0.32 + 0.09", Aa: "0.20", Al: "-0.15", aberta: "0", metais: "0" },
env: { x: "0", y: "0", z: "-(Comprimento*0.32 + 0.09) + Comprimento/2", dx: "Largura", dy: "Altura_assento + 0.36", dz: "Comprimento + 0.02" } }
],
conectores: [
{ id: "esgoto", nome: "Saída de esgoto", sistema: "esgoto", dn: 100, x: "0", y: "0", z: "0", papel: "saida", dir: { x: 0, y: -1, z: 0 }, origemPos: "catalogo", aConferir: "saída pelo piso (família sem opção de saída pela parede)" },
{ id: "af", nome: "Água fria (caixa acoplada)", sistema: "agua_fria", dn: 20, x: "-0.15", y: "0.20", z: "-Comprimento*0.32 - 0.09", papel: "entrada", dir: { x: 0, y: 0, z: -1 }, origemPos: "catalogo", aConferir: "posição típica de catálogo; ajustar na família se a louça for outra" }
],
quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: "Bacia sanitária com caixa acoplada" }
},
{
id: "ra-caixa-dagua", oculta: true, substituidaPor: "hid-caixa-dagua", nome: "Caixa d'água cilíndrica", categoria: "equipamento", hospedagem: "livre",
descricao: "Reservatório de polietileno, com tampa. A capacidade é parâmetro do tipo.",
parametros: [
{ nome: "Capacidade_L", tipoDado: "inteiro", escopo: "tipo", valor: 1000, grupo: "Dados" },
{ nome: "Diametro", tipoDado: "comprimento", escopo: "tipo", valor: 1.40, grupo: "Dimensões" },
{ nome: "Altura", tipoDado: "comprimento", escopo: "tipo", valor: 0.88, grupo: "Dimensões" },
{ nome: "Material", tipoDado: "material", escopo: "tipo", valor: "Polietileno azul", grupo: "Materiais" },
{ nome: "Peso_cheia_kg", tipoDado: "numero", escopo: "tipo", formula: "Capacidade_L * 1.0 + 30", grupo: "Dados", descricao: "Água (1 kg/L) + reservatório (aprox.)" }
],
tipos: [
{ id: "c500", nome: "500 L", valores: { Capacidade_L: 500, Diametro: 1.22, Altura: 0.58 } },
{ id: "c1000", nome: "1.000 L", valores: { Capacidade_L: 1000, Diametro: 1.40, Altura: 0.88 } },
{ id: "c2000", nome: "2.000 L", valores: { Capacidade_L: 2000, Diametro: 1.75, Altura: 1.10 } }
],
solidos: [
{ id: "co", nome: "Corpo", forma: "cilindro", eixo: "y", x: "0", y: "0", z: "0", raio: "Diametro/2", altura: "Altura", material: "Material" },
{ id: "ta", nome: "Tampa", forma: "cilindro", eixo: "y", x: "0", y: "Altura", z: "0", raio: "Diametro/2 + 0.02", altura: "0.06", material: "Material" }
],
conectores: [
{ id: "saida", nome: "Saída (consumo)", sistema: "agua_fria", dn: 25, x: "Diametro/2", y: "0.08", z: "0", porta: "distribuicao", papel: "saida", dir: { x: 1, y: 0, z: 0 }, origemPos: "catalogo", aConferir: "furo de 8 cm acima do fundo (não puxa sedimento): posição típica, conferir no modelo" },
{ id: "entrada", nome: "Entrada (alimentação)", sistema: "agua_fria", dn: 20, x: "-Diametro/2", y: "Altura - 0.10", z: "0", porta: "alimentacao", papel: "entrada", dir: { x: -1, y: 0, z: 0 }, origemPos: "catalogo", aConferir: "perto do topo, com a boia: posição típica" },
{ id: "extravasor", nome: "Extravasor (acima do nível máximo)", sistema: "agua_fria", dn: 0, x: "0", y: "Altura - 0.05", z: "Diametro/2", porta: "extravasor", papel: "saida", dir: { x: 0, y: 0, z: 1 }, origemPos: "desenho", aConferir: "5 cm abaixo da tampa, acima da alimentação; posição e DN sem cota de catálogo" },
{ id: "limpeza", nome: "Limpeza (no fundo)", sistema: "agua_fria", dn: 0, x: "0", y: "0", z: "-Diametro/2", porta: "limpeza", papel: "saida", dir: { x: 0, y: 0, z: -1 }, origemPos: "desenho", aConferir: "rente ao fundo; posição e DN sem cota de catálogo" },
{ id: "ventilacao", nome: "Ventilação (no topo, opcional)", sistema: "ventilacao", dn: 0, x: "0", y: "Altura", z: "0", porta: "ventilacao", papel: "respiro", dir: { x: 0, y: 1, z: 0 }, opcional: true, origemPos: "desenho", aConferir: "opcional: a tampa da caixa de polietileno já tem respiro" }
],
quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: "Caixa d'água de polietileno" }
},
{
id: "ra-lavatorio", oculta: true, substituidaPor: "hid-lavatorio-suspenso", nome: "Lavatório suspenso", categoria: "loucas", hospedagem: "livre", previa: "modelador",
descricao: "Lavatório de louça suspenso. O fundo (Z negativo) encosta na parede; esgoto e água fria saem da parede.",
parametros: [
{ nome: "Largura", tipoDado: "comprimento", escopo: "tipo", valor: 0.45, grupo: "Dimensões" },
{ nome: "Profundidade", tipoDado: "comprimento", escopo: "tipo", valor: 0.35, grupo: "Dimensões" },
{ nome: "Altura_borda", tipoDado: "comprimento", escopo: "instancia", valor: 0.80, grupo: "Dimensões", descricao: "Do piso até a borda da louça" },
{ nome: "Material", tipoDado: "material", escopo: "tipo", valor: "Louça branca", grupo: "Materiais" }
],
tipos: [
{ id: "l4535", nome: "45 × 35", valores: {} },
{ id: "l4030", nome: "40 × 30", valores: { Largura: 0.40, Profundidade: 0.30 } }
],
solidos: [
{ id: "forma", nome: "Lavatório suspenso", forma: "gerada", gerador: "lavatorio", x: "0", y: "0", z: "0", material: "Material",
p: { W: "Largura", P: "Profundidade", Hb: "Altura_borda", Hc: "0.16", Rc: "0.055", Aa: "0.60", Ea: "0.50", Af: "0.10", suspenso: "1", semColuna: "1", metais: "0" },
env: { x: "0", y: "Altura_borda - 0.16", z: "0", dx: "Largura", dy: "0.16", dz: "Profundidade" } }
],
conectores: [
{ id: "esgoto", nome: "Esgoto (sifão)", sistema: "esgoto", dn: 40, x: "0", y: "0.50", z: "-Profundidade/2", papel: "saida", dir: { x: 0, y: 0, z: -1 }, origemPos: "catalogo", foraDoCorpo: "o ponto é a saída do SIFÃO, abaixo da cuba (14 cm com a cuba padrão): fica fora da caixa do corpo de propósito", aConferir: "posição típica de catálogo" },
{ id: "af", nome: "Água fria", sistema: "agua_fria", dn: 20, x: "0.10", y: "0.60", z: "-Profundidade/2", papel: "entrada", dir: { x: 0, y: 0, z: -1 }, origemPos: "catalogo", aConferir: "posição típica de catálogo" }
],
quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: "Lavatório de louça suspenso" }
},
{
id: "ra-chuveiro", oculta: true, substituidaPor: "hid-chuveiro", nome: "Chuveiro", categoria: "loucas", hospedagem: "livre", previa: "modelador",
descricao: "Chuveiro de parede. O ponto de água fica na parede (Z negativo), na altura do braço.",
parametros: [
{ nome: "Altura_ponto", tipoDado: "comprimento", escopo: "instancia", valor: 2.10, grupo: "Dimensões", descricao: "Do piso até o ponto de água" },
{ nome: "Material", tipoDado: "material", escopo: "tipo", valor: "Metal", grupo: "Materiais" }
],
tipos: [{ id: "ch", nome: "Padrão", valores: {} }],
solidos: [
{ id: "forma", nome: "Braço e crivo", forma: "gerada", gerador: "chuveiro", x: "0", y: "Altura_ponto", z: "-0.30", material: "Material",
p: { L: "0.16", H: "0.12", P: "0.30", eletrico: "0", est: "1" },
env: { x: "0", y: "-0.095", z: "0.15", dx: "0.16", dy: "0.125", dz: "0.30" } }
],
conectores: [
{ id: "af", nome: "Água (chuveiro)", sistema: "agua_fria", dn: 20, x: "0", y: "Altura_ponto", z: "-0.30", papel: "entrada", dir: { x: 0, y: 0, z: -1 }, origemPos: "catalogo", aConferir: "posição típica de catálogo; só água fria (sem ponto de água quente nesta família)" }
],
quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: "Chuveiro" }
}
];
function c(n, o) {
if (!n.previa || o || n.previa === "modelador") return true;
var p = a.BimPrevia;
return !!(p && typeof p[n.previa] === "function" && p[n.previa]());
}
var d = { Especie: "Tatajuba (Bagassa guianensis)", Massa_especifica: 1000 };
var e = { Especie: "Pinus elliottii tratado em autoclave (CCA)", Massa_especifica: 600 };
function f(n, o, p, q) {
var r = { Base: o / 100, Altura: p / 100 }; Object.keys(q).forEach(function (s) { r[s] = q[s]; });
return { id: n, nome: String(o).replace(".", ",") + " × " + String(p).replace(".", ",") + " cm (" + (q === e ? "Pinus CCA" : "Tatajuba") + ")", valores: r };
}
var g = [
{ nome: "Base", tipoDado: "comprimento", escopo: "tipo", valor: 0.07, grupo: "Seção", descricao: "Largura b da seção" },
{ nome: "Altura", tipoDado: "comprimento", escopo: "tipo", valor: 0.20, grupo: "Seção", descricao: "Altura h da seção (a peça trabalha em pé)" },
{ nome: "Especie", tipoDado: "texto", escopo: "tipo", valor: d.Especie, grupo: "Material" },
{ nome: "Massa_especifica", tipoDado: "numero", escopo: "tipo", valor: 1000, grupo: "Material",
descricao: "kg/m³ — NBR 6120:2019 Tab. 1: tatajuba 10 kN/m³; Pinus como coníferas C30, 6 kN/m³ (o Pinus não é listado: maior da classe)" },
{ nome: "Material", tipoDado: "material", escopo: "tipo", valor: "Madeira", grupo: "Material" },
{ nome: "Cota_base", tipoDado: "comprimento", escopo: "instancia", valor: 0, grupo: "Restrições", descricao: "Cota da face de baixo em relação ao nível" }
];
function h(n) { return JSON.parse(JSON.stringify(g)).concat(n); }
b.push(
{
id: "ra-madeira-viga", previa: "modelador", nome: "Peça serrada horizontal (madeira)", categoria: "viga", hospedagem: "livre",
descricao: "Viga, barrote ou caibro de madeira serrada, ao longo de X a partir do ponto de inserção. Os tipos são seções reais de uma estrutura de madeira executada pela RA (Tatajuba e Pinus CCA). Peso = volume × massa específica.",
parametros: h([
{ nome: "Comprimento", tipoDado: "comprimento", escopo: "instancia", valor: 3.00, grupo: "Dimensões" },
{ nome: "Volume", tipoDado: "volume", escopo: "instancia", formula: "Base * Altura * Comprimento", grupo: "Quantidades" },
{ nome: "Peso_kg", tipoDado: "numero", escopo: "instancia", formula: "Volume * Massa_especifica", grupo: "Quantidades" }
]),
tipos: [
f("t5x10", 5, 10, e), f("t5x15", 5, 15, e),
f("t5x16", 5, 16, d), f("t5x20", 5, 20, d), f("t7x20", 7, 20, d),
f("t8x16", 8, 16, d), f("t10x12", 10, 12, d), f("t10x16", 10, 16, d),
f("t12x16", 12, 16, d), f("t12x30", 12, 30, d), f("t15x16", 15, 16, d),
f("t15x30", 15, 30, d), f("t16x16", 16, 16, d), f("t21x21", 21, 21, d),
f("t10x15", 10, 15, d), f("t10x20", 10, 20, d), f("t10x8", 10, 8, d),
f("t16x20", 16, 20, d), f("t20x16", 20, 16, d),
f("t10x15p", 10, 15, e), f("t10x5p", 10, 5, e), f("t5x9p", 5, 9, e),
f("t5x11p", 5, 11, e), f("t5x12p", 5, 12, e)
],
solidos: [{ id: "c", nome: "Peça", forma: "caixa", x: "Comprimento/2", y: "Cota_base", z: "0", dx: "Comprimento", dy: "Altura", dz: "Base", material: "Material" }],
quantitativo: { unidade: "m3", quantidade: "Volume", codigo: "", fonte: "", descricao: "Peça de madeira serrada (viga, barrote ou caibro)" }
},
{
id: "ra-madeira-pilar", previa: "modelador", nome: "Pilar de madeira serrada", categoria: "pilar", hospedagem: "livre",
descricao: "Pilar de madeira serrada, em pé a partir do ponto de inserção. Seções reais de pilares de uma estrutura de madeira executada pela RA. Peso = volume × massa específica.",
parametros: h([
{ nome: "Comprimento", tipoDado: "comprimento", escopo: "instancia", valor: 3.00, grupo: "Dimensões", descricao: "Altura do pilar" },
{ nome: "Volume", tipoDado: "volume", escopo: "instancia", formula: "Base * Altura * Comprimento", grupo: "Quantidades" },
{ nome: "Peso_kg", tipoDado: "numero", escopo: "instancia", formula: "Volume * Massa_especifica", grupo: "Quantidades" }
]),
tipos: [f("p5x5", 5, 5, e), f("p5x10", 5, 10, e), f("p5x12", 5, 12, e), f("p7x7", 7, 7, d)],
solidos: [{ id: "c", nome: "Pilar", forma: "caixa", x: "0", y: "Cota_base", z: "0", dx: "Base", dy: "Comprimento", dz: "Altura", material: "Material" }],
quantitativo: { unidade: "m3", quantidade: "Volume", codigo: "", fonte: "", descricao: "Pilar de madeira serrada" }
},
{
id: "ra-bombup230", previa: "modelador", nome: "Estação elevatória de esgoto BombUp 230", categoria: "equipamento", hospedagem: "livre",
descricao: "Águas Claras Engenharia, 2,0 HP trituradora, reservatório de 325 L. Envelope externo da fonte RA da família (bombup230.json, 06/10/2026): corpo Ø700, 980 mm de altura, entrada DN 100 a 816 mm, saída Ø50 a 715 mm e ventilação Ø50 a 826 mm do fundo. As peças internas (bomba, registro, retenção, boia) ficam no .rfa. Sem preço.",
parametros: [
{ nome: "Diametro_corpo", tipoDado: "comprimento", escopo: "tipo", valor: 0.70, grupo: "Dimensões" },
{ nome: "Altura_corpo", tipoDado: "comprimento", escopo: "tipo", valor: 0.705, grupo: "Dimensões", descricao: "Até o início do ombro" },
{ nome: "Cota_gargalo", tipoDado: "comprimento", escopo: "tipo", valor: 0.885, grupo: "Dimensões" },
{ nome: "Diametro_gargalo", tipoDado: "comprimento", escopo: "tipo", valor: 0.40, grupo: "Dimensões" },
{ nome: "Altura_total", tipoDado: "comprimento", escopo: "tipo", valor: 0.98, grupo: "Dimensões", descricao: "Com as nervuras da tampa (fabricante)" },
{ nome: "Cota_entrada", tipoDado: "comprimento", escopo: "tipo", valor: 0.816, grupo: "Conexões", descricao: "Eixo da entrada DN 100 (leitura das fotos)" },
{ nome: "Cota_saida", tipoDado: "comprimento", escopo: "tipo", valor: 0.715, grupo: "Conexões", descricao: "Eixo da saída de recalque Ø50 (leitura das fotos)" },
{ nome: "Cota_ventilacao", tipoDado: "comprimento", escopo: "tipo", valor: 0.826, grupo: "Conexões" },
{ nome: "Volume_L", tipoDado: "inteiro", escopo: "tipo", valor: 325, grupo: "Dados" },
{ nome: "Peso_vazio_kg", tipoDado: "numero", escopo: "tipo", valor: 40, grupo: "Dados" },
{ nome: "Peso_operacao_kg", tipoDado: "numero", escopo: "tipo", formula: "Peso_vazio_kg + Volume_L * 1", grupo: "Dados", descricao: "Reservatório cheio: efluente a 1,0 kg/L (estimativa da fonte)" },
{ nome: "Potencia_HP", tipoDado: "numero", escopo: "tipo", valor: 2.0, grupo: "Dados" },
{ nome: "Tensao", tipoDado: "texto", escopo: "tipo", valor: "Monofásica 220 V", grupo: "Dados" },
{ nome: "Material_corpo", tipoDado: "material", escopo: "tipo", valor: "Polietileno verde", grupo: "Materiais" },
{ nome: "Material_tampa", tipoDado: "material", escopo: "tipo", valor: "Polietileno amarelo", grupo: "Materiais" },
{ nome: "Material_tubo", tipoDado: "material", escopo: "tipo", valor: "PVC esgoto", grupo: "Materiais" },
{ nome: "Fabricante", tipoDado: "texto", escopo: "tipo", valor: "Águas Claras Engenharia", grupo: "Fonte" },
{ nome: "Fonte_cota", tipoDado: "texto", escopo: "tipo", valor: "Fonte RA da família bombup230.json (06/10/2026, pasta Padrao RA): corpo Ø700 × 980 mm, gargalo Ø400 a 885 mm, entrada DN 100 a 816, recalque Ø50 a 715, ventilação Ø50 a 826 mm do fundo; volume 325 L e 2,0 HP do fabricante. As cotas das bocas são leitura das fotos (a ficha publicada não traz desenho cotado): conferir na entrega.", grupo: "Fonte" },
{ nome: "Nivel_fonte", tipoDado: "texto", escopo: "tipo", valor: "B", grupo: "Fonte" }
],
tipos: [
{ id: "mono220", nome: "2,0 HP - Monofásica 220 V", valores: { Tensao: "Monofásica 220 V" } },
{ id: "tri220", nome: "2,0 HP - Trifásica 220 V", valores: { Tensao: "Trifásica 220 V" } },
{ id: "tri380", nome: "2,0 HP - Trifásica 380 V", valores: { Tensao: "Trifásica 380 V" } }
],
solidos: [
{ id: "corpo", nome: "Reservatório", forma: "cilindro", eixo: "y", x: "0", y: "0", z: "0", raio: "Diametro_corpo/2", altura: "Altura_corpo", material: "Material_corpo" },
{ id: "ombro", nome: "Ombro (degrau de baixo)", forma: "cilindro", eixo: "y", x: "0", y: "Altura_corpo", z: "0", raio: "Diametro_corpo*0.44", altura: "(Cota_gargalo - Altura_corpo)/2", material: "Material_corpo" },
{ id: "ombro2", nome: "Ombro (degrau de cima)", forma: "cilindro", eixo: "y", x: "0", y: "(Altura_corpo + Cota_gargalo)/2", z: "0", raio: "Diametro_corpo*0.36", altura: "(Cota_gargalo - Altura_corpo)/2", material: "Material_corpo" },
{ id: "gargalo", nome: "Gargalo", forma: "cilindro", eixo: "y", x: "0", y: "Cota_gargalo", z: "0", raio: "Diametro_gargalo/2", altura: "0.02", material: "Material_corpo" },
{ id: "tampa", nome: "Tampa", forma: "cilindro", eixo: "y", x: "0", y: "Cota_gargalo + 0.005", z: "0", raio: "Diametro_gargalo/2 + 0.005", altura: "Altura_total - Cota_gargalo - 0.005", material: "Material_tampa" },
{ id: "re", nome: "Ressalto da entrada", forma: "caixa", x: "-0.279", y: "0.64", z: "0", dx: "0.158", dy: "0.253", dz: "0.2", material: "Material_corpo" },
{ id: "rs", nome: "Ressalto da saída", forma: "caixa", x: "0.279", y: "0.64", z: "0", dx: "0.158", dy: "0.253", dz: "0.2", material: "Material_corpo" },
{ id: "rn", nome: "Ressalto lateral", forma: "caixa", x: "0", y: "0.76", z: "-0.277", dx: "0.15", dy: "0.133", dz: "0.154", material: "Material_corpo" },
{ id: "rl", nome: "Ressalto lateral (ventilação)", forma: "caixa", x: "0", y: "0.76", z: "0.277", dx: "0.15", dy: "0.133", dz: "0.154", material: "Material_corpo" },
{ id: "ent", nome: "Entrada DN 100", forma: "cilindro", eixo: "x", x: "-0.472", y: "Cota_entrada", z: "0", raio: "0.0508", altura: "0.172", material: "Material_tubo" },
{ id: "sai", nome: "Saída de recalque Ø50", forma: "cilindro", eixo: "x", x: "0.366", y: "Cota_saida", z: "0", raio: "0.036", altura: "0.029", material: "Material_tubo" },
{ id: "ven", nome: "Ventilação Ø50", forma: "cilindro", eixo: "z", x: "0", y: "Cota_ventilacao", z: "0.362", raio: "0.036", altura: "0.028", material: "Material_tubo" }
],
conectores: [
{ id: "entrada", nome: "Entrada de esgoto DN 100", sistema: "esgoto", dn: 100, x: "-0.472", y: "Cota_entrada", z: "0", papel: "entrada", dir: { x: -1, y: 0, z: 0 }, origemPos: "catalogo", aConferir: "cota da fonte RA (bombup230.json, leitura das fotos do fabricante)" },
{ id: "recalque", nome: "Recalque Ø50", sistema: "esgoto", dn: 50, x: "0.395", y: "Cota_saida", z: "0", papel: "recalque", dir: { x: 1, y: 0, z: 0 }, origemPos: "catalogo", aConferir: "cota da fonte RA (bombup230.json)" },
{ id: "ventilacao", nome: "Ventilação Ø50", sistema: "ventilacao", dn: 50, x: "0", y: "Cota_ventilacao", z: "0.39", papel: "saida", dir: { x: 0, y: 0, z: 1 }, origemPos: "catalogo", aConferir: "cota da fonte RA (bombup230.json)" }
],
quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: "Estação elevatória de esgoto BombUp 230 (Águas Claras), 2,0 HP" }
},
{
id: "ra-lavatorio-coluna", oculta: true, substituidaPor: "hid-lavatorio-coluna", previa: "modelador", nome: "Lavatório com coluna", categoria: "loucas", hospedagem: "livre",
descricao: "Louça simplificada (cuba e coluna). Medidas usuais de catálogo — conferir o modelo comprado. Encostar o fundo (Z negativo) na parede.",
parametros: [
{ nome: "Largura", tipoDado: "comprimento", escopo: "tipo", valor: 0.50, grupo: "Dimensões" },
{ nome: "Profundidade", tipoDado: "comprimento", escopo: "tipo", valor: 0.40, grupo: "Dimensões" },
{ nome: "Altura_borda", tipoDado: "comprimento", escopo: "instancia", valor: 0.80, grupo: "Dimensões", descricao: "Do piso à borda da cuba" },
{ nome: "Material", tipoDado: "material", escopo: "tipo", valor: "Louça branca", grupo: "Materiais" }
],
tipos: [
{ id: "l4535", nome: "Pequeno 45 × 35", valores: { Largura: 0.45, Profundidade: 0.35 } },
{ id: "l5040", nome: "Médio 50 × 40", valores: { Largura: 0.50, Profundidade: 0.40 } },
{ id: "l6048", nome: "Grande 60 × 48", valores: { Largura: 0.60, Profundidade: 0.48 } }
],
solidos: [
{ id: "forma", nome: "Lavatório com coluna", forma: "gerada", gerador: "lavatorio", x: "0", y: "0", z: "0", material: "Material",
p: { W: "Largura", P: "Profundidade", Hb: "Altura_borda", Hc: "0.18", Rc: "0.07", Aa: "0.58", Ea: "0.50", Af: "0.10", suspenso: "0", metais: "0" },
env: { x: "0", y: "0", z: "0", dx: "Largura", dy: "Altura_borda", dz: "Profundidade" } }
],
quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: "Lavatório de louça com coluna" }
},
{
id: "ra-tanque", oculta: true, substituidaPor: "hid-tanque-lavar", previa: "modelador", nome: "Tanque de lavar com coluna", categoria: "loucas", hospedagem: "livre",
descricao: "Tanque simplificado (cuba e coluna). Medidas usuais de catálogo — conferir o modelo comprado. Encostar o fundo (Z negativo) na parede.",
parametros: [
{ nome: "Largura", tipoDado: "comprimento", escopo: "tipo", valor: 0.60, grupo: "Dimensões" },
{ nome: "Profundidade", tipoDado: "comprimento", escopo: "tipo", valor: 0.52, grupo: "Dimensões" },
{ nome: "Altura_borda", tipoDado: "comprimento", escopo: "instancia", valor: 0.85, grupo: "Dimensões" },
{ nome: "Material", tipoDado: "material", escopo: "tipo", valor: "Louça branca", grupo: "Materiais" }
],
tipos: [{ id: "t6052", nome: "60 × 52", valores: {} }],
solidos: [
{ id: "forma", nome: "Tanque com coluna", forma: "gerada", gerador: "tanque", x: "0", y: "0", z: "0", material: "Material",
p: { W: "Largura", P: "Profundidade", H: "Altura_borda", metais: "0" },
env: { x: "0", y: "0", z: "0", dx: "Largura", dy: "Altura_borda", dz: "Profundidade" } }
],
quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: "Tanque de louça com coluna" }
},
{
id: "ra-porta-correr", previa: "modelador", nome: "Porta de correr 2 folhas", categoria: "porta", hospedagem: "parede",
descricao: "Porta de correr de duas folhas com marco. Abre o vão na parede.",
parametros: [
{ nome: "Largura", tipoDado: "comprimento", escopo: "tipo", valor: 1.60, grupo: "Dimensões", descricao: "Largura do vão" },
{ nome: "Altura", tipoDado: "comprimento", escopo: "tipo", valor: 2.10, grupo: "Dimensões" },
{ nome: "Marco", tipoDado: "comprimento", escopo: "tipo", valor: 0.05, grupo: "Dimensões" },
{ nome: "Espessura_folha", tipoDado: "comprimento", escopo: "tipo", valor: 0.035, grupo: "Dimensões" },
{ nome: "Espessura_parede", tipoDado: "comprimento", escopo: "instancia", valor: 0.15, grupo: "Hospedeiro" },
{ nome: "Material_marco", tipoDado: "material", escopo: "tipo", valor: "Alumínio", grupo: "Materiais" },
{ nome: "Material_folha", tipoDado: "material", escopo: "tipo", valor: "Vidro", grupo: "Materiais" },
{ nome: "Abre_para_fora", tipoDado: "simnao", escopo: "instancia", valor: false, grupo: "Construção", descricao: "Lado: ligado = folha/abertura para fora; desligado = para dentro" }, { nome: "Lado_folha", tipoDado: "numero", escopo: "instancia", formula: "se(Abre_para_fora; 1; -1)", grupo: "Construção" },
{ nome: "Mao_direita", tipoDado: "simnao", escopo: "instancia", valor: false, grupo: "Construção", descricao: "Mão: ligado = dobradiça (ou o lado em que a folha corre) à direita. Espelha a folha, a maçaneta, o arco da planta e o giro." }, { nome: "Sinal_mao", tipoDado: "numero", escopo: "instancia", formula: "se(Mao_direita; -1; 1)", grupo: "Construção" }
],
tipos: [
{ id: "c160", nome: "1,60 × 2,10", valores: { Largura: 1.60 } },
{ id: "c200", nome: "2,00 × 2,10", valores: { Largura: 2.00 } },
{ id: "c240", nome: "2,40 × 2,10", valores: { Largura: 2.40 } },
{ id: "c200a", nome: "2,00 × 2,40", valores: { Largura: 2.00, Altura: 2.40 } },
{ id: "c240a", nome: "2,40 × 2,70", valores: { Largura: 2.40, Altura: 2.70 } }
],
abertura: { largura: "Largura", altura: "Altura", peitoril: "0" },
solidos: [
{ id: "me", nome: "Marco esquerdo", forma: "caixa", x: "-(Largura - Marco)/2", y: "0", z: "0", dx: "Marco", dy: "Altura", dz: "Espessura_parede", material: "Material_marco" },
{ id: "md", nome: "Marco direito", forma: "caixa", x: "(Largura - Marco)/2", y: "0", z: "0", dx: "Marco", dy: "Altura", dz: "Espessura_parede", material: "Material_marco" },
{ id: "ms", nome: "Marco superior", forma: "caixa", x: "0", y: "Altura - Marco", z: "0", dx: "Largura - 2*Marco", dy: "Marco", dz: "Espessura_parede", material: "Material_marco" },
{ id: "f1", nome: "Folha 1", forma: "caixa", x: "-Sinal_mao*(Largura - 2*Marco)/4", y: "0.01", z: "Lado_folha*Espessura_folha", dx: "(Largura - 2*Marco)/2 + 0.04", dy: "Altura - Marco - 0.02", dz: "Espessura_folha", material: "Material_folha" },
{ id: "f2", nome: "Folha 2", forma: "caixa", x: "Sinal_mao*(Largura - 2*Marco)/4", y: "0.01", z: "-Lado_folha*Espessura_folha", dx: "(Largura - 2*Marco)/2 + 0.04", dy: "Altura - Marco - 0.02", dz: "Espessura_folha", material: "Material_folha" }
],
quantitativo: { unidade: "m2", quantidade: "Largura * Altura", codigo: "", fonte: "", descricao: "Porta de correr de duas folhas" }
},
{
id: "ra-porta-giro-2f", previa: "modelador", nome: "Porta de giro 2 folhas", categoria: "porta", hospedagem: "parede",
descricao: "Porta de duas folhas de giro, com batente. Abre o vão na parede.",
parametros: [
{ nome: "Largura", tipoDado: "comprimento", escopo: "tipo", valor: 1.40, grupo: "Dimensões", descricao: "Largura livre das duas folhas" },
{ nome: "Altura", tipoDado: "comprimento", escopo: "tipo", valor: 2.10, grupo: "Dimensões" },
{ nome: "Espessura_folha", tipoDado: "comprimento", escopo: "tipo", valor: 0.035, grupo: "Dimensões" },
{ nome: "Batente", tipoDado: "comprimento", escopo: "tipo", valor: 0.05, grupo: "Dimensões" },
{ nome: "Espessura_parede", tipoDado: "comprimento", escopo: "instancia", valor: 0.15, grupo: "Hospedeiro" },
{ nome: "Material_folha", tipoDado: "material", escopo: "tipo", valor: "Madeira", grupo: "Materiais" },
{ nome: "Material_batente", tipoDado: "material", escopo: "tipo", valor: "Madeira", grupo: "Materiais" }
],
tipos: [
{ id: "d120", nome: "1,20 × 2,10", valores: { Largura: 1.20 } },
{ id: "d140", nome: "1,40 × 2,10", valores: { Largura: 1.40 } },
{ id: "d160", nome: "1,60 × 2,10", valores: { Largura: 1.60 } },
{ id: "d160a", nome: "1,60 × 2,40", valores: { Largura: 1.60, Altura: 2.40 } }
],
abertura: { largura: "Largura + 2*Batente", altura: "Altura + Batente", peitoril: "0" },
solidos: [
{ id: "be", nome: "Batente esquerdo", forma: "caixa", x: "-(Largura + Batente)/2", y: "0", z: "0", dx: "Batente", dy: "Altura + Batente", dz: "Espessura_parede", material: "Material_batente" },
{ id: "bd", nome: "Batente direito", forma: "caixa", x: "(Largura + Batente)/2", y: "0", z: "0", dx: "Batente", dy: "Altura + Batente", dz: "Espessura_parede", material: "Material_batente" },
{ id: "bs", nome: "Batente superior", forma: "caixa", x: "0", y: "Altura", z: "0", dx: "Largura", dy: "Batente", dz: "Espessura_parede", material: "Material_batente" },
{ id: "fe", nome: "Folha esquerda", forma: "caixa", x: "-Largura/4", y: "0.008", z: "0", dx: "Largura/2 - 0.006", dy: "Altura - 0.012", dz: "Espessura_folha", material: "Material_folha" },
{ id: "fd", nome: "Folha direita", forma: "caixa", x: "Largura/4", y: "0.008", z: "0", dx: "Largura/2 - 0.006", dy: "Altura - 0.012", dz: "Espessura_folha", material: "Material_folha" }
],
quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: "Porta de madeira de giro, duas folhas" }
},
{
id: "ra-janela-basculante", previa: "modelador", nome: "Janela basculante", categoria: "janela", hospedagem: "parede",
descricao: "Basculante com marco e duas bandeiras de vidro (banheiro, área de serviço). Abre o vão na parede.",
parametros: [
{ nome: "Largura", tipoDado: "comprimento", escopo: "tipo", valor: 0.60, grupo: "Dimensões" },
{ nome: "Altura", tipoDado: "comprimento", escopo: "tipo", valor: 0.60, grupo: "Dimensões" },
{ nome: "Peitoril", tipoDado: "comprimento", escopo: "instancia", valor: 1.50, grupo: "Dimensões", descricao: "Altura do piso até a base do vão" },
{ nome: "Marco", tipoDado: "comprimento", escopo: "tipo", valor: 0.04, grupo: "Dimensões" },
{ nome: "Espessura_parede", tipoDado: "comprimento", escopo: "instancia", valor: 0.15, grupo: "Hospedeiro" },
{ nome: "Material_marco", tipoDado: "material", escopo: "tipo", valor: "Alumínio", grupo: "Materiais" },
{ nome: "Material_vidro", tipoDado: "material", escopo: "tipo", valor: "Vidro", grupo: "Materiais" }
],
tipos: [
{ id: "b6060", nome: "0,60 × 0,60", valores: { Largura: 0.60, Altura: 0.60 } },
{ id: "b8060", nome: "0,80 × 0,60", valores: { Largura: 0.80, Altura: 0.60 } },
{ id: "b10060", nome: "1,00 × 0,60", valores: { Largura: 1.00, Altura: 0.60 } },
{ id: "m1010", nome: "Maxim-ar 1,00 × 1,00", valores: { Largura: 1.00, Altura: 1.00, Maxim_ar: true } },
{ id: "m1210", nome: "Maxim-ar 1,20 × 1,00", valores: { Largura: 1.20, Altura: 1.00, Maxim_ar: true } },
{ id: "m1510", nome: "Maxim-ar 1,50 × 1,00", valores: { Largura: 1.50, Altura: 1.00, Maxim_ar: true } }
],
abertura: { largura: "Largura", altura: "Altura", peitoril: "Peitoril" },
solidos: [
{ id: "mi", nome: "Marco inferior", forma: "caixa", x: "0", y: "Peitoril", z: "0", dx: "Largura", dy: "Marco", dz: "0.06", material: "Material_marco" },
{ id: "ms", nome: "Marco superior", forma: "caixa", x: "0", y: "Peitoril + Altura - Marco", z: "0", dx: "Largura", dy: "Marco", dz: "0.06", material: "Material_marco" },
{ id: "me", nome: "Marco esquerdo", forma: "caixa", x: "-(Largura - Marco)/2", y: "Peitoril", z: "0", dx: "Marco", dy: "Altura", dz: "0.06", material: "Material_marco" },
{ id: "md", nome: "Marco direito", forma: "caixa", x: "(Largura - Marco)/2", y: "Peitoril", z: "0", dx: "Marco", dy: "Altura", dz: "0.06", material: "Material_marco" },
{ id: "v1", nome: "Báscula inferior", forma: "caixa", x: "0", y: "Peitoril + Marco", z: "0", dx: "Largura - 2*Marco", dy: "(Altura - 2*Marco)/2 - 0.005", dz: "0.006", material: "Material_vidro" },
{ id: "v2", nome: "Báscula superior", forma: "caixa", x: "0", y: "Peitoril + Altura/2 + 0.005", z: "0", dx: "Largura - 2*Marco", dy: "(Altura - 2*Marco)/2 - 0.005", dz: "0.006", material: "Material_vidro" }
],
quantitativo: { unidade: "m2", quantidade: "Largura * Altura", codigo: "", fonte: "", descricao: "Janela basculante em alumínio com vidro" }
}
);
function i(n, o, p, q, r, s) {
return {
id: n, previa: "modelador", nome: o, categoria: "acessorio_tubo", hospedagem: "livre", mep: { peca: p },
descricao: q + " Origem no eixo do tubo, X ao longo dele; colocado num tubo, DIVIDE o trecho. Envelope de modelagem (25 mm + 1,4 × DN: 60 mm no DN 25) — medida usual de catálogo, conferir o modelo comprado.",
parametros: [
{ nome: "DN", tipoDado: "numero", escopo: "instancia", valor: 25, grupo: "Conexões", descricao: "DN do tubo em mm (vem do tubo em que ele entra)" },
{ nome: "Comprimento", tipoDado: "comprimento", escopo: "tipo", formula: "0.025 + DN * 0.0014", grupo: "Dimensões", descricao: "Face a face (envelope)" },
{ nome: "Material", tipoDado: "material", escopo: "tipo", valor: "Metal", grupo: "Materiais" }
],
tipos: r,
solidos: [
{ id: "corpo", nome: "Corpo", forma: "cilindro", eixo: "x", x: "-Comprimento/2", y: "0", z: "0", raio: "DN/1000*0.85", altura: "Comprimento", material: "Material" }
].concat(s || []),
conectores: [
{ id: "e", nome: "Face 1 (entrada)", sistema: "agua_fria", dn: "DN", x: "-Comprimento/2", y: "0", z: "0", papel: "entrada", dir: { x: -1, y: 0, z: 0 }, bidirecional: !/retencao/.test(n), origemPos: "catalogo", aConferir: /retencao/.test(n) ? "sentido do fluxo: só passa da entrada para a saída; na de pé com crivo a entrada é a ponta do crivo" : "" },
{ id: "s", nome: "Face 2 (saída)", sistema: "agua_fria", dn: "DN", x: "Comprimento/2", y: "0", z: "0", papel: "saida", dir: { x: 1, y: 0, z: 0 }, bidirecional: !/retencao/.test(n), origemPos: "catalogo", aConferir: /retencao/.test(n) ? "sentido do fluxo: só passa da entrada para a saída" : "" }
],
quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: o }
};
}
var j = [
{ id: "castelo", nome: "Castelo", forma: "cilindro", eixo: "y", x: "0", y: "DN/1000*0.6", z: "0", raio: "DN/1000*0.4", altura: "DN/1000*1.4", material: "Material" },
{ id: "volante", nome: "Volante", forma: "cilindro", eixo: "y", x: "0", y: "DN/1000*2", z: "0", raio: "DN/1000*1.1", altura: "0.012", material: "Material" }
];
b.push(
i("ra-registro-gaveta", "Registro de gaveta", "registro_gaveta", "Registro de gaveta de latão, roscável (SINAPI: bruto ou com acabamento e canopla cromados).",
[{ id: "bruto", nome: "Bruto", valores: {} }, { id: "acabamento", nome: "Com acabamento e canopla cromados", valores: {} }], j),
i("ra-registro-esfera", "Registro de esfera", "registro_esfera", "Registro de esfera de PVC (SINAPI: soldável com volante; roscável com volante ou borboleta).",
[{ id: "soldavel", nome: "PVC soldável, com volante", valores: {} }, { id: "roscavel", nome: "PVC roscável, com volante", valores: {} }, { id: "borboleta", nome: "PVC roscável, com borboleta", valores: {} }],
[{ id: "alavanca", nome: "Volante", forma: "caixa", x: "0", y: "DN/1000*0.8", z: "0", dx: "DN/1000*2.4", dy: "0.012", dz: "DN/1000*0.5", material: "Material" }]),
i("ra-registro-pressao", "Registro de pressão", "registro_pressao", "Registro de pressão (chuveiro, ducha). SINAPI: PVC soldável ou roscável, volante simples; latão bruto ou com acabamento.",
[{ id: "soldavel", nome: "PVC soldável, volante simples", valores: {} }, { id: "roscavel", nome: "PVC roscável, volante simples", valores: {} }, { id: "bruto", nome: "Latão bruto", valores: {} }, { id: "acabamento", nome: "Latão com acabamento e canopla", valores: {} }], j),
i("ra-valvula-retencao", "Válvula de retenção", "valvula_retencao", "Válvula de retenção de bronze, roscável (SINAPI: horizontal ou vertical — sai pela direção do tubo — e de pé com crivo).",
[{ id: "bronze", nome: "Bronze (horizontal ou vertical)", valores: {} }, { id: "pe_crivo", nome: "De pé com crivo", valores: {} },
{ id: "pvc", nome: "PVC soldável (Amanco Wavin FTC000021: DN25 e DN32)", valores: { Retencao_ficha: 1 } }],
[{ id: "tampa", nome: "Tampa", forma: "cilindro", eixo: "y", x: "0", y: "DN/1000*0.6", z: "0", raio: "DN/1000*0.55", altura: "DN/1000*0.5", material: "Material" }]),
{
id: "ra-tomada", previa: "modelador", nome: "Tomada 2P+T", categoria: "dispositivo_eletrico", hospedagem: "livre", mep: { peca: "tomada" },
descricao: "Tomada de embutir 2P+T (NBR 14136) com suporte e placa 4×2. A SINAPI separa baixa (0,30 m), média (1,30 m) e alta (2,00 m): vale a mais próxima da Altura de montagem. O eletroduto chega no ponto atrás da caixa.",
parametros: [
{ nome: "Corrente_A", tipoDado: "inteiro", escopo: "tipo", valor: 10, grupo: "Elétrica", descricao: "10 ou 20 A" },
{ nome: "Modulos", tipoDado: "inteiro", escopo: "tipo", valor: 1, grupo: "Elétrica" },
{ nome: "Placa", tipoDado: "simnao", escopo: "tipo", valor: true, grupo: "Elétrica", descricao: "Incluindo suporte e placa" },
{ nome: "Altura_montagem", tipoDado: "comprimento", escopo: "instancia", valor: 0.30, grupo: "Restrições", descricao: "Do piso ao centro da caixa" },
{ nome: "Material", tipoDado: "material", escopo: "tipo", valor: "Plástico branco", grupo: "Materiais" }
],
tipos: [
{ id: "t10", nome: "2P+T 10 A, 1 módulo", valores: {} },
{ id: "t20", nome: "2P+T 20 A, 1 módulo", valores: { Corrente_A: 20 } },
{ id: "t10x2", nome: "2P+T 10 A, 2 módulos", valores: { Modulos: 2 } }
],
solidos: [{ id: "placa", nome: "Placa 4×2", forma: "caixa", x: "0", y: "Altura_montagem - 0.06", z: "0", dx: "0.075", dy: "0.12", dz: "0.01", material: "Material" }],
conectores: [{ id: "el", nome: "Eletroduto", sistema: "eletrica", dn: 25, x: "0", y: "Altura_montagem", z: "-0.03", papel: "entrada", dir: { x: 0, y: 0, z: -1 }, origemPos: "catalogo", aConferir: "eletroduto (fora do escopo hidrossanitário): o tubo chega por dentro da parede" }],
quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: "Tomada 2P+T de embutir" }
},
{
id: "ra-interruptor", previa: "modelador", nome: "Interruptor", categoria: "dispositivo_eletrico", hospedagem: "livre", mep: { peca: "interruptor" },
descricao: "Interruptor de embutir 10 A / 250 V com suporte e placa 4×2 (simples, paralelo, intermediário ou bipolar; 1 a 3 módulos). O eletroduto chega no ponto atrás da caixa.",
parametros: [
{ nome: "Tipo_interruptor", tipoDado: "texto", escopo: "tipo", valor: "simples", grupo: "Elétrica", descricao: "simples, paralelo, intermediario ou bipolar" },
{ nome: "Modulos", tipoDado: "inteiro", escopo: "tipo", valor: 1, grupo: "Elétrica" },
{ nome: "Placa", tipoDado: "simnao", escopo: "tipo", valor: true, grupo: "Elétrica", descricao: "Incluindo suporte e placa" },
{ nome: "Altura_montagem", tipoDado: "comprimento", escopo: "instancia", valor: 1.30, grupo: "Restrições", descricao: "Do piso ao centro da caixa" },
{ nome: "Material", tipoDado: "material", escopo: "tipo", valor: "Plástico branco", grupo: "Materiais" },
{ nome: "Comandos", tipoDado: "texto", escopo: "instancia", valor: "", grupo: "Elétrica", descricao: "Comando de cada módulo, na ordem dos módulos (separados por vírgula). As luminárias com o mesmo Comando acendem juntas." },
{ nome: "Esquemas", tipoDado: "texto", escopo: "instancia", valor: "", grupo: "Elétrica", descricao: "Esquema de cada módulo neste ponto: simples, paralelo (three-way) ou intermediario (four-way)." }
],
tipos: [
{ id: "s1", nome: "Simples, 1 módulo", valores: {} },
{ id: "s2", nome: "Simples, 2 módulos", valores: { Modulos: 2 } },
{ id: "s3", nome: "Simples, 3 módulos", valores: { Modulos: 3 } },
{ id: "p1", nome: "Paralelo (three-way), 1 módulo", valores: { Tipo_interruptor: "paralelo" } },
{ id: "p2", nome: "Paralelo (three-way), 2 módulos", valores: { Tipo_interruptor: "paralelo", Modulos: 2 } },
{ id: "p3", nome: "Paralelo (three-way), 3 módulos", valores: { Tipo_interruptor: "paralelo", Modulos: 3 } },
{ id: "i1", nome: "Intermediário (four-way), 1 módulo", valores: { Tipo_interruptor: "intermediario" } },
{ id: "i2", nome: "Intermediário (four-way), 2 módulos", valores: { Tipo_interruptor: "intermediario", Modulos: 2 } },
{ id: "i3", nome: "Intermediário (four-way), 3 módulos", valores: { Tipo_interruptor: "intermediario", Modulos: 3 } },
{ id: "m2", nome: "Misto, 2 módulos", valores: { Tipo_interruptor: "misto", Modulos: 2 } },
{ id: "m3", nome: "Misto, 3 módulos", valores: { Tipo_interruptor: "misto", Modulos: 3 } },
{ id: "b1", nome: "Bipolar, 1 módulo", valores: { Tipo_interruptor: "bipolar" } }
],
solidos: [{ id: "placa", nome: "Placa 4×2", forma: "caixa", x: "0", y: "Altura_montagem - 0.06", z: "0", dx: "0.075", dy: "0.12", dz: "0.01", material: "Material" }],
conectores: [{ id: "el", nome: "Eletroduto", sistema: "eletrica", dn: 25, x: "0", y: "Altura_montagem", z: "-0.03", papel: "entrada", dir: { x: 0, y: 0, z: -1 }, origemPos: "catalogo", aConferir: "eletroduto (fora do escopo hidrossanitário): o tubo chega por dentro da parede" }],
quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: "Interruptor de embutir" }
},
{
id: "ra-luminaria", previa: "modelador", nome: "Luminária de teto", categoria: "luminaria", hospedagem: "livre", mep: { peca: "luminaria" },
descricao: "Luminária de teto (plafon LED, spot PAR20 ou painel 60×60) nos tipos que a SINAPI 06/2026 orça. A Altura de montagem é a do forro ou da laje: a de embutir fica rente a ele e a de sobrepor desce a altura do corpo; o eletroduto chega por cima.",
parametros: [
{ nome: "Modelo", tipoDado: "texto", escopo: "tipo", valor: "plafon_quadrada", grupo: "Elétrica", descricao: "plafon_quadrada, plafon_circular, spot_par20 ou painel_60x60" },
{ nome: "Instalacao", tipoDado: "texto", escopo: "tipo", valor: "embutir", grupo: "Elétrica", descricao: "embutir ou sobrepor" },
{ nome: "Potencia_W", tipoDado: "texto", escopo: "tipo", valor: "18", grupo: "Elétrica", descricao: "12, 18, 24 (plafon quadrado); 12/13 (circular); - (spot e painel)" },
{ nome: "Lado", tipoDado: "comprimento", escopo: "tipo", valor: 0.22, grupo: "Dimensões" },
{ nome: "Altura_montagem", tipoDado: "comprimento", escopo: "instancia", valor: 2.60, grupo: "Restrições", descricao: "Do piso à face de baixo (forro ou laje)" },
{ nome: "Material", tipoDado: "material", escopo: "tipo", valor: "Plástico branco", grupo: "Materiais" },
{ nome: "Fluxo_lm", tipoDado: "numero", escopo: "tipo", valor: 1440, grupo: "Fotometria", descricao: "Fluxo luminoso em lúmens. Padrão RA = potência × 80 lm/W; a ficha do produto comprado manda." },
{ nome: "Temperatura_K", tipoDado: "numero", escopo: "tipo", valor: 4000, grupo: "Fotometria", descricao: "Temperatura de cor em kelvin: 2700–3000 branco quente, 4000 neutro, 5000–6500 frio. A ficha do produto manda." },
{ nome: "Tipo_luz", tipoDado: "texto", escopo: "tipo", valor: "painel", grupo: "Fotometria", descricao: "Como a luz sai, para o render: painel (pela face de baixo), spot (em facho) ou pendente (para todos os lados)." },
{ nome: "Angulo_facho", tipoDado: "angulo", escopo: "tipo", valor: 120, grupo: "Fotometria", descricao: "Abertura do facho em graus (spot PAR20 usual: 36°)." },
{ nome: "Circuito", tipoDado: "texto", escopo: "instancia", valor: "", grupo: "Elétrica", descricao: "Circuito ou comando: no render, as luminárias do mesmo circuito ligam e desligam juntas." },
{ nome: "Comando", tipoDado: "texto", escopo: "instancia", valor: "", grupo: "Elétrica", descricao: "O comando (grupo de acendimento) desta luminária: as do mesmo Comando acendem juntas no interruptor." },
{ nome: "Circuito_quadro", tipoDado: "texto", escopo: "instancia", valor: "", grupo: "Elétrica", descricao: "O circuito de proteção no quadro (C1, C2…)." }
],
tipos: [
{ id: "pq18e", nome: "Plafon quadrado LED 18 W, de embutir", valores: {} },
{ id: "pq24s", nome: "Plafon quadrado LED 24 W, de sobrepor", valores: { Instalacao: "sobrepor", Potencia_W: "24", Lado: 0.30, Fluxo_lm: 1920 } },
{ id: "pc12s", nome: "Plafon circular LED 12/13 W, de sobrepor", valores: { Modelo: "plafon_circular", Instalacao: "sobrepor", Potencia_W: "12/13", Lado: 0.17, Fluxo_lm: 960 } },
{ id: "pc12e", nome: "Plafon circular LED 12/13 W, de embutir", valores: { Modelo: "plafon_circular", Instalacao: "embutir", Potencia_W: "12/13", Lado: 0.17, Fluxo_lm: 960 } },
{ id: "spote", nome: "Spot PAR20, de embutir", valores: { Modelo: "spot_par20", Potencia_W: "-", Lado: 0.10, Fluxo_lm: 500, Temperatura_K: 3000, Tipo_luz: "spot", Angulo_facho: 36 } },
{ id: "p60e", nome: "Painel LED 60 × 60, de embutir", valores: { Modelo: "painel_60x60", Potencia_W: "-", Lado: 0.60, Fluxo_lm: 3200 } }
],
solidos: [{ id: "corpo", nome: "Corpo", forma: "caixa", x: "0", y: "Altura_montagem", z: "0", dx: "Lado", dy: "0.03", dz: "Lado", material: "Material" }],
conectores: [{ id: "el", nome: "Eletroduto", sistema: "eletrica", dn: 25, x: "0", y: "Altura_montagem + 0.03", z: "0", papel: "entrada", dir: { x: 0, y: 1, z: 0 }, origemPos: "catalogo", aConferir: "eletroduto (fora do escopo hidrossanitário): o tubo chega por cima" }],
quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: "Luminária de teto" }
},
{
id: "ra-quadro-distribuicao", previa: "modelador", nome: "Quadro de distribuição", categoria: "equipamento_eletrico", hospedagem: "livre", mep: { peca: "quadro" },
descricao: "Quadro de distribuição (QDL/QDC) nos tipos que a SINAPI 06/2026 orça: PVC de embutir sem barramento, QDL de PVC, chapa de aço com barramento trifásico. Medidas de caixa usuais de catálogo — conferir o modelo comprado. O eletroduto chega por cima.",
parametros: [
{ nome: "Material_quadro", tipoDado: "texto", escopo: "tipo", valor: "pvc", grupo: "Elétrica", descricao: "pvc (de embutir, sem barramento), pvc_qdl ou aco" },
{ nome: "Instalacao", tipoDado: "texto", escopo: "tipo", valor: "embutir", grupo: "Elétrica", descricao: "embutir, sobrepor ou qdl" },
{ nome: "Disjuntores", tipoDado: "inteiro", escopo: "tipo", valor: 6, grupo: "Elétrica" },
{ nome: "Corrente", tipoDado: "texto", escopo: "tipo", valor: "", grupo: "Elétrica", descricao: "Barramento (aço): 100A, 150A, 225A" },
{ nome: "Largura", tipoDado: "comprimento", escopo: "tipo", valor: 0.20, grupo: "Dimensões" },
{ nome: "Altura", tipoDado: "comprimento", escopo: "tipo", valor: 0.25, grupo: "Dimensões" },
{ nome: "Profundidade", tipoDado: "comprimento", escopo: "tipo", valor: 0.09, grupo: "Dimensões" },
{ nome: "Altura_montagem", tipoDado: "comprimento", escopo: "instancia", valor: 1.50, grupo: "Restrições", descricao: "Do piso ao centro do quadro" },
{ nome: "Material", tipoDado: "material", escopo: "tipo", valor: "Plástico branco", grupo: "Materiais" }
],
tipos: [
{ id: "pvc6", nome: "PVC de embutir, 6 disjuntores", valores: {} },
{ id: "qdl12", nome: "QDL de PVC, 12 disjuntores", valores: { Material_quadro: "pvc_qdl", Instalacao: "qdl", Disjuntores: 12, Largura: 0.32, Altura: 0.30 } },
{ id: "aco24e", nome: "Aço galvanizado de embutir, 24 disjuntores, 100 A", valores: { Material_quadro: "aco", Disjuntores: 24, Corrente: "100A", Largura: 0.40, Altura: 0.50, Profundidade: 0.12, Material: "Aço galvanizado" } }
],
solidos: [{ id: "caixa", nome: "Caixa", forma: "caixa", x: "0", y: "Altura_montagem - Altura/2", z: "Profundidade/2", dx: "Largura", dy: "Altura", dz: "Profundidade", material: "Material" }],
conectores: [{ id: "el", nome: "Eletroduto (entrada)", sistema: "eletrica", dn: 25, x: "0", y: "Altura_montagem + Altura/2", z: "Profundidade/2", papel: "entrada", dir: { x: 0, y: 1, z: 0 }, origemPos: "catalogo", aConferir: "eletroduto (fora do escopo hidrossanitário): o tubo chega por cima" }],
quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: "Quadro de distribuição" }
}
);
b.forEach(function (n) {
if (n.id !== "ra-valvula-retencao") return;
n.parametros.push({ nome: "Retencao_ficha", tipoDado: "inteiro", escopo: "tipo", valor: 0, grupo: "Dimensões", descricao: "1 = face a face da ficha Amanco Wavin FTC000021 (DN25 e DN32)" });
n.parametros.forEach(function (o) { if (o.nome === "Comprimento") o.formula = "se(Retencao_ficha; se(DN > 25; 0.096; 0.0865); 0.025 + DN * 0.0014)"; });
});
(function () {
b.forEach(function (n) { if (/^ra-registro-(gaveta|esfera|pressao)$/.test(n.id)) n.oculta = true; });
})();
(function () {
var n = a.FamiliasPiscina || null;
if (!n && typeof require === "function") { try { n = require("./familiaspiscina.js"); } catch (o) { n = null; } }
if (n && n.lista) n.lista().forEach(function (o) { b.push(o); });
})();
(function () {
var n = [
{ nome: "Aberto", tipoDado: "simnao", escopo: "instancia", valor: false, grupo: "Abertura", descricao: "Posição para o 3D: aberto. Não muda o quantitativo." },
{ nome: "Abertura", tipoDado: "numero", escopo: "instancia", valor: 0, grupo: "Abertura", descricao: "Fração aberta de 0 (fechado) a 1 (aberto), quando 'Aberto' está desligado" }
];
var o = function (q, r, s) { return { x: q, y: r, z: s }; };
var p = {
"ra-porta-giro": {
partes: [{ id: "folha", nome: "Folha da porta", tipo: "giro", solidos: ["fo", "ma"], eixo: o("Sinal_mao*(-Largura/2 + 0.003)", "0.008", "Lado_folha*(Espessura_parede - Espessura_folha)/2"), angulo: "90", sentido: "-Lado_folha*Sinal_mao" }]
},
"ra-porta-giro-2f": {
extra: [{ nome: "Abre_para_fora", tipoDado: "simnao", escopo: "instancia", valor: false, grupo: "Construção" }],
partes: [
{ id: "folha_e", nome: "Folha esquerda", tipo: "giro", solidos: ["fe"], eixo: o("-Largura/2 + 0.003", "0.008", "0"), angulo: "90", sentido: "se(Abre_para_fora; -1; 1)" },
{ id: "folha_d", nome: "Folha direita", tipo: "giro", solidos: ["fd"], eixo: o("Largura/2 - 0.003", "0.008", "0"), angulo: "90", sentido: "se(Abre_para_fora; 1; -1)" }
]
},
"ra-porta-correr": {
partes: [{ id: "folha1", nome: "Folha 1 (corre sobre a folha 2)", tipo: "correr", solidos: ["f1"], vetor: o("Sinal_mao", "0", "0"), curso: "(Largura - 2*Marco)/2 - 0.02" }]
},
"ra-janela-correr": {
partes: [{ id: "folha1", nome: "Folha 1 (corre sobre a folha 2)", tipo: "correr", solidos: ["v1"], vetor: o("Sinal_mao", "0", "0"), curso: "(Largura - 2*Marco)/2 - 0.02" }]
},
"ra-janela-basculante": {
extra: [{ nome: "Abre_para_fora", tipoDado: "simnao", escopo: "instancia", valor: false, grupo: "Construção", descricao: "Lado: ligado = a folha projeta para fora; desligado = para dentro" }, { nome: "Maxim_ar", tipoDado: "simnao", escopo: "tipo", valor: false, grupo: "Construção", descricao: "Ligado: maxim-ar (cada folha gira pela borda de CIMA e projeta para fora); desligado: basculante (gira pelo meio)" }],
partes: [
{ id: "folha_inf", nome: "Báscula inferior", tipo: "basculante", solidos: ["v1"], eixo: o("0", "Peitoril + Marco + se(Maxim_ar; (Altura - 2*Marco)/2 - 0.005; ((Altura - 2*Marco)/2 - 0.005)/2)", "0"), angulo: "70", sentido: "se(Abre_para_fora; 1; -1)" },
{ id: "folha_sup", nome: "Báscula superior", tipo: "basculante", solidos: ["v2"], eixo: o("0", "Peitoril + Altura/2 + 0.005 + se(Maxim_ar; (Altura - 2*Marco)/2 - 0.005; ((Altura - 2*Marco)/2 - 0.005)/2)", "0"), angulo: "70", sentido: "se(Abre_para_fora; 1; -1)" }
]
}
};
b.forEach(function (q) {
var r = p[q.id]; if (!r) return;
q.partesMoveis = JSON.parse(JSON.stringify(r.partes));
q.parametros = q.parametros.concat(JSON.parse(JSON.stringify(r.extra || [])), JSON.parse(JSON.stringify(n)));
});
})();
var k = {};
function l() {
b.forEach(function (n) {
if ((n.categoria !== "porta" && n.categoria !== "janela") || n.geometria) return;
var o = k[n.id] = k[n.id] || { solidos: [], partes: [] };
o.solidos.push(JSON.stringify(n.solidos)); if (n.partesMoveis) o.partes.push(JSON.stringify(n.partesMoveis));
});
}
l();
(function () {
function n(G) { return String(G); }
function o(G, H, I, J, K, L, M, N, O, P) { var Q = { id: G, nome: H, forma: "caixa", x: n(I), y: n(J), z: n(K), dx: n(L), dy: n(M), dz: n(N), material: O }; if (P) Q.visivel = P; return Q; }
function p(G, H, I, J, K, L, M, N, O, P) { var Q = { id: G, nome: H, forma: "cilindro", eixo: I, x: n(J), y: n(K), z: n(L), raio: n(M), altura: n(N), material: O }; if (P) Q.visivel = P; return Q; }
function q(G, H, I, J, K, L, M, N, O, P, Q) {
var R = { id: G, nome: H, forma: "revolucao", eixo: I, x: n(J), y: n(K), z: n(L), perfil: M.map(function (S) { return [n(S[0]), n(S[1])]; }), segmentos: O || 20, material: N };
if (P) R.fechar = "perfil"; if (Q) R.visivel = Q; return R;
}
function r(G, H, I, J, K, L, M, N, O, P, Q) { var R = { id: G, nome: H, forma: "extrusao", plano: I, x: n(J), y: n(K), z: n(L), altura: n(M), contorno: N.map(function (S) { return [n(S[0]), n(S[1])]; }), material: O }; if (P) R.visivel = P; if (Q) R.rot = n(Q); return R; }
function s(G, H, I, J, K, L) { var M = { nome: G, tipoDado: H, escopo: I, valor: J, grupo: K }; if (L) M.descricao = L; return M; }
function t(G, H, I, J, K) { var L = { nome: G, tipoDado: H, escopo: "tipo", formula: I, grupo: J }; if (K) L.descricao = K; return L; }
function u(G) { for (var H = 0; H < b.length; H++) if (b[H].id === G) return b[H]; return null; }
function v(G, H) { for (var I = 0; I < G.tipos.length; I++) if (G.tipos[I].id === H) return G.tipos[I]; return null; }
function w(G, H, I) { var J = v(G, H); Object.keys(I).forEach(function (K) { J.valores[K] = I[K]; }); }
var x = [
t("Placa_L", "comprimento", "se(Modulos <= 3; 0.073; 0.124)", "Dimensões", "Largura da placa: 4×2 em pé 73 mm, 4×4 124 mm"),
t("Placa_A", "comprimento", "se(Modulos <= 3; 0.115; 0.118)", "Dimensões", "Altura da placa: 4×2 em pé 115 mm, 4×4 118 mm"),
t("Caixa_L", "comprimento", "se(Modulos <= 3; 0.0508; 0.1016)", "Dimensões", "Caixa de embutir 4″×2″ (50,8 × 101,6 mm) ou 4″×4″ (101,6 × 101,6 mm)"),
t("Caixa_A", "comprimento", "0.1016", "Dimensões"),
s("Fonte_cota", "texto", "tipo", "Placa 4×2 115×73 mm (medida informada pelo Rogério em 28/10/2026 para Tramontina Liz e Pial Plus; o varejo publica 120×83: conferir na ficha do modelo comprado). Caixa 4″×2″ = 101,6×50,8 mm e 4″×4″ = 101,6×101,6 mm (nominal em polegadas). Placa 4×4 124×118 mm (Pial Plus, varejo Telhanorte 632392). Módulo e tecla 42×22×35 mm, furo e rebaixo: fichas DT-065 e DT-019 da Tramontina; suporte e perfil da placa: ficha DT-003. A profundidade do rebaixo da tomada não tem cota na ficha: proporção da foto, a conferir.", "Fonte", "De onde vem a cota deste tipo; o que é prática de modelagem está dito"),
s("Nivel_fonte", "texto", "tipo", "B", "Fonte", "A ficha lida · B varejo/medida informada · C prática de modelagem, a conferir")
];
function y(G, H, I) {
return [{ id: "ponto", nome: G ? "Interruptor com suporte, placa e caixa" : "Tomada 2P+T com suporte, placa e caixa", forma: "gerada", gerador: "ele_ponto", x: "0", y: "Altura_montagem", z: "0", material: "Material",
p: { n: "Modulos", t: n(G), furo: n(H), esq: n(I), pl: "Placa_L", pa: "Placa_A", cl: "Caixa_L", ca: "Caixa_A", prof: "0.045" },
env: { x: "0", y: "0 - Placa_A/2", z: "0.00475", dx: "Placa_L", dy: "Placa_A", dz: "0.0095" } }];
}
function z(G, H, I) {
return [s("Tensao_nominal", "texto", "tipo", "250 V~", "Propriedades físicas", "Ficha " + G + " da Tramontina"), s("Condutor_maximo", "texto", "tipo", I, "Propriedades físicas", "Seção que o borne aceita, ficha " + G), s("Grau_protecao", "texto", "tipo", "IP20", "Propriedades físicas", "Ficha " + G + ": uso abrigado, sem proteção contra água"),
s("Temperatura_trabalho", "texto", "tipo", "habitual 25 °C, máxima 35 °C", "Propriedades físicas", "Ficha " + G), s("Material_descricao", "texto", "tipo", "Termoplástico (suporte e placa)", "Propriedades físicas", "Ficha DT-003"), s("Norma", "texto", "tipo", H, "Propriedades físicas"),
s("Peso_kg", "numero", "tipo", 0, "Propriedades físicas", "0 = as fichas lidas não trazem o peso do conjunto")];
}
(function () {
var G = u("ra-tomada");
G.parametros = G.parametros.concat(x, [s("Pino_mm", "numero", "tipo", 4.0, "Elétrica", "Diâmetro do pino do plugue: 4,0 mm (10 A) ou 4,8 mm (20 A) — NBR 14136, valor a conferir no exemplar da norma")], z("DT-065", "ABNT NBR NM 60884-1 e ABNT NBR 14136", "4 mm²"));
G.tipos.push({ id: "t20x2", nome: "2P+T 20 A, 2 módulos", valores: { Corrente_A: 20, Modulos: 2 } },
{ id: "t10x3", nome: "2P+T 10 A, 3 módulos", valores: { Modulos: 3 } },
{ id: "t10x4", nome: "2P+T 10 A, 4 módulos (placa 4×4)", valores: { Modulos: 4 } },
{ id: "t20x6", nome: "2P+T 20 A, 6 módulos (placa 4×4)", valores: { Corrente_A: 20, Modulos: 6 } });
G.tipos.forEach(function (H) { H.valores.Pino_mm = (H.valores.Corrente_A === 20) ? 4.8 : 4.0; });
G.parametros.push(t("Furo_mm", "numero", "se(Pino_mm > 4.4; 5; 4.3)", "Elétrica", "Diâmetro do furo da tomada: 4,30 mm na de 10 A e 5,00 mm na de 20 A (ficha DT-065 da Tramontina)"));
G.solidos = y(0, "Furo_mm", 1);
G.descricao += " Peças: caixa de embutir 4″×2″/4″×4″, suporte, espelho, parafusos e módulo com o rebaixo hexagonal e os três furos (Ø 4,3 mm a 10 A e 5,0 mm a 20 A).";
})();
(function () {
var G = u("ra-interruptor");
G.parametros = G.parametros.concat(x, [s("Esquema", "numero", "tipo", 1, "Elétrica", "Código do esquema para o desenho da tecla: 1 simples (um traço) · 2 paralelo e 3 intermediário (dois traços) · 4 misto (o primeiro em paralelo) · 5 bipolar (I e 0)")], z("DT-019", "ABNT NBR NM 60669-1", "2,5 mm² (módulo de 10 A)"));
var H = { simples: 1, paralelo: 2, intermediario: 3, misto: 4, bipolar: 5 };
G.tipos.forEach(function (I) { I.valores.Esquema = H[I.valores.Tipo_interruptor || "simples"]; });
G.tipos.push({ id: "s4", nome: "Simples, 4 módulos (placa 4×4)", valores: { Modulos: 4, Esquema: 1 } },
{ id: "p4", nome: "Paralelo (three-way), 4 módulos (placa 4×4)", valores: { Tipo_interruptor: "paralelo", Modulos: 4, Esquema: 2 } });
G.solidos = y(1, 0, "Esquema");
G.descricao += " Peças: caixa de embutir, suporte, espelho, parafusos e a tecla de cada módulo, com o relevo do esquema (simples um traço, paralelo e intermediário dois, bipolar I e 0).";
})();
(function () {
var G = u("ra-luminaria");
G.parametros = G.parametros.concat([
s("Forma_cod", "numero", "tipo", 1, "Dimensões", "Forma: 1 quadrado/painel · 2 redondo · 3 spot PAR20"),
s("Inst_cod", "numero", "tipo", 1, "Dimensões", "Instalação: 1 embutir · 2 sobrepor"),
s("Altura_corpo", "comprimento", "tipo", 0.03, "Dimensões", "Altura do corpo: na de sobrepor desce do teto; na de embutir entra no forro. 30 mm é o envelope da família (o conector fica no topo); os tipos de catálogo trazem a altura da ficha"),
t("Larg_moldura", "comprimento", "Lado * se(Lado > 0.4; 0.08; se(Inst_cod = 1; 0.1; se(Forma_cod = 2; 0.075; 0.067)))", "Dimensões", "Largura da moldura branca: proporção medida na foto do produto Taschibra (painel grande 8 %, embutir 10 %, sobrepor 7,5 % no redondo e 6,7 % no quadrado); a ficha não publica"),
s("Nicho", "comprimento", "tipo", 0, "Dimensões", "Recorte no forro (embutir), da ficha; 0 = a ficha do tipo não traz e a peça sai com 93 % do lado"),
s("Fonte_cota", "texto", "tipo", "Medida de catálogo de uso corrente (SINAPI 06/2026 orça plafon quadrado/circular, spot PAR20 e painel 60×60); espessura de moldura e driver: prática de modelagem (C), sem ficha — conferir o modelo comprado.", "Fonte"),
s("Nivel_fonte", "texto", "tipo", "C", "Fonte")
]);
w(G, "pq24s", { Inst_cod: 2 });
w(G, "pc12s", { Forma_cod: 2, Inst_cod: 2 });
w(G, "pc12e", { Forma_cod: 2 });
w(G, "spote", { Forma_cod: 3 });
(function () {
var L = "Propriedades físicas", M = " (vazio = tipo da SINAPI, sem marca: vale a ficha do produto comprado)";
G.parametros.push(s("Material_corpo", "texto", "tipo", "", L, "Material" + M), s("Grau_protecao", "texto", "tipo", "", L, "Grau de proteção IP" + M), s("Tensao_ficha", "texto", "tipo", "", L, "Tensão de operação" + M), s("Fator_potencia", "texto", "tipo", "", L, "Fator de potência" + M),
s("Eficacia_lm_W", "texto", "tipo", "", L, "Eficiência luminosa (lm/W)" + M), s("Vida_util_h", "numero", "tipo", 0, L, "Vida útil declarada (h); 0 = sem ficha"), s("Garantia", "texto", "tipo", "", L, "Garantia do fabricante" + M),
s("Peso_kg", "numero", "tipo", 0, L, "Peso da peça (kg); 0 = a página do fabricante não traz, e a soma de peso acusa a falta"), s("Codigo_fabricante", "texto", "tipo", "", "Catálogo e preço", "Referência do fabricante (uma por temperatura de cor)"));
})();
var H = "https://www.taschibra.com.br/pt_BR/produto/teto/", I = { Material_corpo: "Alumínio", Grau_protecao: "IP20", Tensao_ficha: "100-240 V (autovolt), 50/60 Hz", Fator_potencia: "0,5", Eficacia_lm_W: "70", Vida_util_h: 20000, Garantia: "1 ano" };
G.tipos.push(
{ id: "lux18re", nome: "Plafon redondo LED 18 W, de embutir (Taschibra Lux Ø 220, nicho 205)", valores: { Modelo: "plafon_circular", Instalacao: "embutir", Potencia_W: "18", Lado: 0.22, Altura_corpo: 0.015, Fluxo_lm: 1260, Forma_cod: 2, Inst_cod: 1, Nicho: 0.205, Codigo_fabricante: "18111/18280/18112", Fonte_cota: "Taschibra painel LED 18 W Lux redondo embutir: Ø 220 mm, altura 15 mm, nicho 205 mm, 1260 lm (data/iluminacao-catalogo.json pa-tb-lux18-red-emb) " + H + "painelplafon-embutir-led/painel-led-18w-lux-redondo-embutir-3000k/18111", Nivel_fonte: "A" } },
{ id: "lux18rs", nome: "Plafon redondo LED 18 W, de sobrepor (Taschibra Lux Ø 210)", valores: { Modelo: "plafon_circular", Instalacao: "sobrepor", Potencia_W: "18", Lado: 0.21, Altura_corpo: 0.026, Fluxo_lm: 1260, Forma_cod: 2, Inst_cod: 2, Codigo_fabricante: "18129/18288/18130", Fonte_cota: "Taschibra painel LED 18 W Lux redondo sobrepor: Ø 210 mm, altura 26 mm, 1260 lm (data/iluminacao-catalogo.json pl-tb-lux18-red-sob) " + H + "painelplafon-sobrepor-led/painel-led-18w-lux-redondo-sobrepor-3000k/18129", Nivel_fonte: "A" } },
{ id: "lux18qs", nome: "Plafon quadrado LED 18 W, de sobrepor (Taschibra Lux 210)", valores: { Modelo: "plafon_quadrada", Instalacao: "sobrepor", Potencia_W: "18", Lado: 0.21, Altura_corpo: 0.025, Fluxo_lm: 1260, Forma_cod: 1, Inst_cod: 2, Codigo_fabricante: "18137/18138", Fonte_cota: "Taschibra painel LED 18 W Lux quadrado sobrepor: 210 mm, altura 25 mm, 1260 lm (data/iluminacao-catalogo.json pl-tb-lux18-qua-sob) " + H + "painelplafon-sobrepor-led/painel-led-18w-lux-quadrado-sobrepor-3000k/18137", Nivel_fonte: "A" } });
["lux18re", "lux18rs", "lux18qs"].forEach(function (L) { w(G, L, I); });
function J(L, M, N, O, P, Q) {
return { id: L, nome: M, forma: "gerada", gerador: N, x: "0", y: "Altura_montagem", z: "0", material: "Material", visivel: Q, p: O,
env: { x: "0", y: P ? "0 - Altura_corpo" : "0 - 0.0036", z: "0", dx: "Lado", dy: "Altura_corpo", dz: "Lado" } };
}
function K(L, M) { return { red: n(L), W: "Lado", H: "Altura_corpo", emb: n(M), nicho: "Nicho", b: "Larg_moldura" }; }
G.solidos = [
J("plafon_qe", "Painel quadrado de embutir", "ele_plafon", K(0, 1), false, "Forma_cod = 1 e Inst_cod = 1"),
J("plafon_qs", "Plafon quadrado de sobrepor", "ele_plafon", K(0, 0), true, "Forma_cod = 1 e Inst_cod = 2"),
J("plafon_re", "Painel redondo de embutir", "ele_plafon", K(1, 1), false, "Forma_cod = 2 e Inst_cod = 1"),
J("plafon_rs", "Plafon redondo de sobrepor", "ele_plafon", K(1, 0), true, "Forma_cod = 2 e Inst_cod = 2"),
J("spot_e", "Spot de embutir", "ele_spot", { W: "Lado", H: "Altura_corpo", red: "1", nicho: "Nicho", rec: "0" }, false, "Forma_cod = 3")
];
G.descricao += " Peças: moldura, difusor, corpo, molas e driver (embutir); corpo, friso e difusor (sobrepor); aro, articulação, refletor facetado e LED (spot).";
})();
(function () {
var G = u("ra-quadro-distribuicao");
G.parametros = G.parametros.concat([
s("Embutir_cod", "numero", "tipo", 1, "Dimensões", "1 = de embutir (aba/moldura em volta) · 0 = de sobrepor/QDL"),
s("Material_porta", "material", "tipo", "Vidro", "Materiais", "Porta transparente/fumê (linha Easy9 brasileira)"),
t("Cap_fileira", "inteiro", "piso((Largura - 0.05)/0.018)", "Elétrica", "Disjuntores DIN por fileira (módulo de 18 mm, 25 mm de cada lado para o canal)"),
s("Fonte_cota", "texto", "tipo", "Quadro PVC de embutir 6 disj. 200×250×90 mm: medida usual de catálogo (SINAPI 06/2026), conferir o modelo. Interior: trilho DIN 35 mm e disjuntor de 1 módulo (18 mm): prática de modelagem (C). Schneider Easy9 no varejo: 8 módulos 208×208×90 e 16 módulos 335×335×90 mm (Telhanorte 1456040/1456075).", "Fonte"),
s("Nivel_fonte", "texto", "tipo", "B", "Fonte")
]);
w(G, "pvc6", { Embutir_cod: 1, Fonte_cota: "Quadro de PVC de embutir, 6 disjuntores, 200 × 250 × 90 mm: medida usual de catálogo (SINAPI 06/2026 orça o QD de PVC de embutir sem barramento) — conferir o modelo comprado. Trilho DIN 35 mm e disjuntor de 1 módulo (18 mm): prática de modelagem (C).", Nivel_fonte: "B" });
w(G, "qdl12", { Embutir_cod: 0, Fonte_cota: "QDL de PVC, 12 disjuntores, 320 × 300 × 90 mm: medida usual de catálogo (SINAPI 06/2026 orça o QDL de PVC) — conferir o modelo comprado. Trilho DIN 35 mm e disjuntor de 1 módulo (18 mm): prática de modelagem (C).", Nivel_fonte: "B" });
w(G, "aco24e", { Embutir_cod: 1, Fonte_cota: "Quadro de chapa de aço galvanizado de embutir com barramento, 24 disjuntores, 100 A, 400 × 500 × 120 mm: medida usual de catálogo (SINAPI 06/2026 orça o QD de chapa de aço com barramento trifásico) — conferir o modelo comprado. Trilho DIN e disjuntor de 1 módulo (18 mm): prática de modelagem (C).", Nivel_fonte: "B" });
G.tipos.push(
{ id: "easy9-8", nome: "Schneider Easy9 de embutir, 8 módulos, porta transparente (208 × 208 × 90)", valores: { Material_quadro: "pvc", Instalacao: "embutir", Disjuntores: 8, Largura: 0.208, Altura: 0.208, Profundidade: 0.09, Embutir_cod: 1, Fonte_cota: "Schneider Easy9 de embutir, 1 fileira de 8 módulos, porta fumê: a ficha EZ9E3408 (22/12/2025) traz 210 × 208 × 96,3 mm (altura × largura × profundidade). O tipo segue com 208 × 208 × 90 mm, a medida do varejo (Telhanorte 1456040), porque a boca do eletroduto depende da altura e não pode andar em projeto salvo; a diferença é de 2 mm na altura e 6,3 mm na profundidade. Altura da porta e forma da pega: proporção da foto da ficha.", Nivel_fonte: "B" } },
{ id: "easy9-16", nome: "Schneider Easy9 de embutir, 16 módulos, porta transparente (335 × 335 × 90)", valores: { Material_quadro: "pvc", Instalacao: "embutir", Disjuntores: 16, Largura: 0.335, Altura: 0.335, Profundidade: 0.09, Embutir_cod: 1, Fonte_cota: "Schneider Easy9 de embutir, 1 fileira de 16 módulos: 335 × 335 × 90 mm (varejo Telhanorte 1456075, que mostra a porta opaca branca). A ficha do fabricante para este tamanho não foi encontrada: conferir a medida e a porta antes de comprar. A forma é a do quadro de 8 módulos da mesma linha (ficha EZ9E3408).", Nivel_fonte: "B" } });
G.parametros.push(
s("Modelo_cod", "numero", "tipo", 1, "Dimensões", "Forma do produto: 1 = PVC com porta que abre para cima · 2 = chapa de aço · 3 = porta inteira de lado a lado (Easy9)"),
s("Modulos_fileira", "inteiro", "tipo", 6, "Elétrica", "Módulos por fileira do produto"),
t("Fileiras", "inteiro", "max(1; piso((Disjuntores + Cap_fileira - 1)/Cap_fileira))", "Elétrica", "Fileiras de trilho (disjuntores ÷ módulos por fileira)"),
s("Porta_fume", "numero", "tipo", 1, "Materiais", "1 = porta transparente fumê, que deixa ver os disjuntores · 0 = porta fechada, da cor da frente"),
s("Frente_esp", "comprimento", "tipo", 0.03, "Dimensões", "Quanto a frente fica para fora da parede"),
s("Moldura", "comprimento", "tipo", 0.006, "Dimensões", "Quanto a frente passa da caixa, de cada lado, e tampa o corte da parede; 0 = de sobrepor"),
s("Sem_marca", "numero", "tipo", 1, "Dimensões", "1 = tipo da SINAPI, sem fabricante: a peça sai sem marca gravada"));
var H = "Propriedades físicas", I = " (vazio = sem ficha lida)";
G.parametros.push(s("Material_corpo", "texto", "tipo", "", H, "Material e cor do corpo" + I), s("Norma", "texto", "tipo", "", H, "Normas do produto na ficha" + I), s("Grau_protecao", "texto", "tipo", "", H, "Grau de proteção" + I),
s("Corrente_A", "numero", "tipo", 0, H, "Corrente nominal do quadro (A); 0 = sem ficha lida"), s("Tensao", "texto", "tipo", "", H, "Tensão de emprego e de isolamento" + I), s("Tensao_impulso_kV", "numero", "tipo", 0, H, "Tensão suportável de impulso Uimp (kV); 0 = sem ficha lida"),
s("Temperatura", "texto", "tipo", "", H, "Temperatura de uso" + I), s("Resistencia_calor", "texto", "tipo", "", H, "Ensaio de fio incandescente" + I), s("Classe_isolacao", "texto", "tipo", "", H, "Classe de isolação elétrica" + I), s("Entradas", "texto", "tipo", "", H, "Entradas de eletroduto" + I),
s("Garantia", "texto", "tipo", "", H, "Garantia do fabricante" + I), s("Situacao_produto", "texto", "tipo", "", H, "Se o produto ainda é vendido pelo fabricante" + I), s("Peso_kg", "numero", "tipo", 0, H, "Peso (kg); 0 = sem ficha, e a soma de peso acusa a falta"),
s("Fonte_propriedades", "texto", "tipo", "", H, "Documento de onde saíram as propriedades"), s("Codigo_fabricante", "texto", "tipo", "", "Catálogo e preço", "Referência do fabricante"));
G.parametros.forEach(function (J) {
if (J.nome === "Cap_fileira") { J.formula = "max(1; min(piso((Largura - 0.02)/0.0177); Modulos_fileira))"; J.descricao = "Disjuntores DIN por fileira: os módulos do produto, se couberem na largura (17,7 mm cada)"; }
if (J.nome === "Material_porta") J.descricao = "Material da porta no quantitativo; no desenho manda Porta_fume";
});
w(G, "pvc6", { Modelo_cod: 1, Modulos_fileira: 6 });
w(G, "qdl12", { Modelo_cod: 1, Modulos_fileira: 12, Moldura: 0 });
w(G, "aco24e", { Modelo_cod: 2, Modulos_fileira: 12, Porta_fume: 0, Frente_esp: 0, Moldura: 0.022 });
w(G, "easy9-8", { Modelo_cod: 3, Modulos_fileira: 8, Frente_esp: 0.032, Moldura: 0.007, Sem_marca: 0,
Material_corpo: "Plástico autoextinguível, branco RAL 9003", Norma: "IEC 60670-1 e IEC 60670-24", Grau_protecao: "IP40 com a porta fechada; IK06", Corrente_A: 63, Tensao: "400 V (emprego); 500 V (isolamento)", Tensao_impulso_kV: 2.5,
Temperatura: "-5 a 60 °C", Resistencia_calor: "650 °C por 30 s (IEC 60695-2-11)", Classe_isolacao: "Classe II", Entradas: "Furos pré-cortados nas quatro faces da caixa", Garantia: "18 meses", Peso_kg: 0.51, Codigo_fabricante: "EZ9E3408",
Situacao_produto: "Fora de linha desde 26/01/2022, sem substituto indicado na página do fabricante: conferir estoque antes de especificar",
Fonte_propriedades: "Ficha técnica EZ9E3408, Schneider Electric, emissão de 22/12/2025, p. 1 e 2; entradas e situação na página do produto no site do fabricante no Brasil. O peso é o da peça embalada (único que a ficha traz)" });
w(G, "easy9-16", { Modelo_cod: 3, Modulos_fileira: 16, Frente_esp: 0.032, Moldura: 0.007, Sem_marca: 0 });
G.solidos = [{ id: "caixa", nome: "Quadro com a frente, a porta e um disjuntor por posição", forma: "gerada", gerador: "ele_quadro_cheio", x: "0", y: "Altura_montagem", z: "0", material: "Material",
p: { mod: "Modelo_cod", W: "Largura", H: "Altura", D: "Profundidade", df: "Frente_esp", sob: "Moldura", t: "se(Modelo_cod = 2; 0.0012; 0.0025)", rows: "Fileiras", cap: "Cap_fileira", nd: "Disjuntores", fume: "Porta_fume", mudo: "Sem_marca" },
env: { x: "0", y: "0 - Altura/2", z: "Profundidade/2", dx: "Largura", dy: "Altura", dz: "Profundidade" } }];
G.descricao += " Peças: a caixa com os discos de eletroduto, o trilho, a frente com a janela dos disjuntores, a porta e um disjuntor de 1 módulo por posição.";
})();
var A = "Kits de porta de madeira: folha 210 × 60/70/80/90 (Dalcomad, Moldufama, Uniportas, Conejo — docs/arquitetura/esquadrias/REGRAS-PORTAS.md, nível B). Espessura da folha (35 mm), do batente (50 mm), guarnição, dobradiça e alavanca: prática de modelagem (C): a NBR 15930 não está na biblioteca. Conferir o kit comprado.";
var B = "Grade comercial de esquadria de alumínio: Sasazaki Alumifort correr 120×100, 150×100, 150×120; Atlântica Fortiline 100×100 (docs/arquitetura/esquadrias/REGRAS-JANELAS.md, nível B). Espessura de perfil (marco, folha, trilho): prática de modelagem (C), sem ficha de perfil — conferir a linha do fabricante.";
function C(G) { return [s("Fonte_cota", "texto", "tipo", G, "Fonte", "De onde vem a cota deste tipo; o que é prática de modelagem está dito"), s("Nivel_fonte", "texto", "tipo", "B", "Fonte", "A ficha lida · B varejo/kit publicado · C prática de modelagem, a conferir")]; }
function D(G, H) {
var I = [];
[["1", 1], ["2", -1]].forEach(function (J) {
var K = "(Espessura_parede/2 + Guarnicao_esp/2)*" + J[1];
I.push(o("gi_e" + J[0], "Guarnição esquerda (lado " + J[0] + ")", "-(" + G + "/2 + Guarnicao_larg/2)", 0, K, "Guarnicao_larg", H, "Guarnicao_esp", "Material_batente"));
I.push(o("gi_d" + J[0], "Guarnição direita (lado " + J[0] + ")", "(" + G + "/2 + Guarnicao_larg/2)", 0, K, "Guarnicao_larg", H, "Guarnicao_esp", "Material_batente"));
I.push(o("gi_s" + J[0], "Guarnição superior (lado " + J[0] + ")", 0, H, K, G + " + 2*Guarnicao_larg", "Guarnicao_larg", "Guarnicao_esp", "Material_batente"));
});
return I;
}
var E = [t("Guarnicao_larg", "comprimento", "Batente", "Dimensões", "Largura da guarnição (alizar) = a do batente: ela cobre o batente e NÃO passa do vão (contrato de test-bim-b6: a família cabe no vão) — prática (C)"), s("Guarnicao_esp", "comprimento", "tipo", 0.012, "Dimensões", "Espessura da guarnição: 12 mm — prática (C)")];
(function () {
var G = u("ra-porta-giro");
G.idsLegado = ["bd,be,bs,fo,ma"];
G.parametros = G.parametros.concat(E, C(A));
var H = "Lado_folha*(Espessura_parede - Espessura_folha)/2", I = "Sinal_mao*(-Largura/2 + 0.003)";
var J = [
o("be", "Batente esquerdo", "-(Largura + Batente)/2", 0, 0, "Batente", "Altura + Batente", "Espessura_parede", "Material_batente"),
o("bd", "Batente direito", "(Largura + Batente)/2", 0, 0, "Batente", "Altura + Batente", "Espessura_parede", "Material_batente"),
o("bs", "Batente superior", 0, "Altura", 0, "Largura", "Batente", "Espessura_parede", "Material_batente")
].concat(D("Largura", "Altura"));
J.push(o("fo", "Folha", 0, 0.008, H, "Largura - 0.006", "Altura - 0.012", "Espessura_folha", "Material_folha"));
[0.15, 1.00, 1.85].forEach(function (K, L) { J.push(p("dob" + L, "Dobradiça " + (L + 1), "y", I, K, H, 0.005, 0.09, "Metal cromado")); });
J.push(p("mr", "Roseta (fechadura)", "z", "Sinal_mao*(Largura/2 - 0.07)", 1.05, H + " - (Espessura_folha + 0.016)/2", 0.027, "Espessura_folha + 0.016", "Metal cromado"));
J.push(p("ma", "Maçaneta (alavanca, lado 1)", "x", "Sinal_mao*(Largura/2 - 0.07) - 0.055*(1 + Sinal_mao)", 1.05, H + " + Lado_folha*(Espessura_folha/2 + 0.016)", 0.008, 0.115, "Metal cromado"));
J.push(p("mb", "Alavanca (lado 2)", "x", "Sinal_mao*(Largura/2 - 0.07) - 0.055*(1 + Sinal_mao)", 1.05, H + " - Lado_folha*(Espessura_folha/2 + 0.016)", 0.008, 0.115, "Metal cromado"));
G.solidos = J;
G.partesMoveis[0].solidos = ["fo", "ma", "mr", "mb"];
G.descricao += " Peças: batente, guarnição dos dois lados, folha, 3 dobradiças, roseta e alavanca nas duas faces.";
})();
(function () {
var G = u("ra-porta-giro-2f");
G.idsLegado = ["bd,be,bs,fd,fe"];
G.parametros = G.parametros.concat(E, C(A));
var H = [
o("be", "Batente esquerdo", "-(Largura + Batente)/2", 0, 0, "Batente", "Altura + Batente", "Espessura_parede", "Material_batente"),
o("bd", "Batente direito", "(Largura + Batente)/2", 0, 0, "Batente", "Altura + Batente", "Espessura_parede", "Material_batente"),
o("bs", "Batente superior", 0, "Altura", 0, "Largura", "Batente", "Espessura_parede", "Material_batente")
].concat(D("Largura", "Altura"));
H.push(o("fe", "Folha esquerda", "-Largura/4", 0.008, 0, "Largura/2 - 0.006", "Altura - 0.012", "Espessura_folha", "Material_folha"));
H.push(o("fd", "Folha direita", "Largura/4", 0.008, 0, "Largura/2 - 0.006", "Altura - 0.012", "Espessura_folha", "Material_folha"));
[0.15, 1.00, 1.85].forEach(function (I, J) {
H.push(p("dobe" + J, "Dobradiça esquerda " + (J + 1), "y", "-Largura/2 + 0.003", I, 0, 0.005, 0.09, "Metal cromado"));
H.push(p("dobd" + J, "Dobradiça direita " + (J + 1), "y", "Largura/2 - 0.003", I, 0, 0.005, 0.09, "Metal cromado"));
});
H.push(p("mre", "Roseta (folha esquerda)", "z", -0.07, 1.05, "-(Espessura_folha + 0.016)/2", 0.027, "Espessura_folha + 0.016", "Metal cromado"));
H.push(p("mrd", "Roseta (folha direita)", "z", 0.07, 1.05, "-(Espessura_folha + 0.016)/2", 0.027, "Espessura_folha + 0.016", "Metal cromado"));
H.push(p("mae", "Alavanca (folha esquerda, lado 1)", "x", -0.125, 1.05, "Espessura_folha/2 + 0.016", 0.008, 0.115, "Metal cromado"));
H.push(p("mbe", "Alavanca (folha esquerda, lado 2)", "x", -0.125, 1.05, "-(Espessura_folha/2 + 0.016)", 0.008, 0.115, "Metal cromado"));
H.push(p("mad", "Alavanca (folha direita, lado 1)", "x", 0.01, 1.05, "Espessura_folha/2 + 0.016", 0.008, 0.115, "Metal cromado"));
H.push(p("mbd", "Alavanca (folha direita, lado 2)", "x", 0.01, 1.05, "-(Espessura_folha/2 + 0.016)", 0.008, 0.115, "Metal cromado"));
G.solidos = H;
G.partesMoveis[0].solidos = ["fe", "mre", "mae", "mbe"];
G.partesMoveis[1].solidos = ["fd", "mrd", "mad", "mbd"];
G.descricao += " Peças: batente, guarnição dos dois lados, duas folhas, 6 dobradiças, roseta e alavanca em cada folha.";
})();
(function () {
var G = u("ra-porta-correr");
G.idsLegado = ["f1,f2,md,me,ms"];
G.parametros = G.parametros.concat([s("Perfil_folha", "comprimento", "tipo", 0.04, "Dimensões", "Largura do perfil da folha de correr — prática (C)")], C("Porta de correr 2 folhas em alumínio e vidro: vão 1,60/2,00/2,40 × 2,10 — grade da família (dimensões de obra, sem tabela de fabricante lida). Perfil da folha (40 mm), trilho e puxador: prática de modelagem (C), sem ficha — conferir a linha do fabricante."));
G.parametros[G.parametros.length - 1].valor = "C";
var H = [
o("me", "Marco esquerdo", "-(Largura - Marco)/2", 0, 0, "Marco", "Altura", "Espessura_parede", "Material_marco"),
o("md", "Marco direito", "(Largura - Marco)/2", 0, 0, "Marco", "Altura", "Espessura_parede", "Material_marco"),
o("ms", "Marco superior", 0, "Altura - Marco", 0, "Largura - 2*Marco", "Marco", "Espessura_parede", "Material_marco"),
o("f1", "Folha 1", "-Sinal_mao*(Largura - 2*Marco)/4", 0.01, "Lado_folha*Espessura_folha", "(Largura - 2*Marco)/2 + 0.04", "Altura - Marco - 0.02", "Espessura_folha", "Material_folha"),
o("f2", "Folha 2", "Sinal_mao*(Largura - 2*Marco)/4", 0.01, "-Lado_folha*Espessura_folha", "(Largura - 2*Marco)/2 + 0.04", "Altura - Marco - 0.02", "Espessura_folha", "Material_folha")
];
[["1", "-Sinal_mao*(Largura - 2*Marco)/4", "Lado_folha*Espessura_folha"], ["2", "Sinal_mao*(Largura - 2*Marco)/4", "-Lado_folha*Espessura_folha"]].forEach(function (I) {
var J = "(Largura - 2*Marco)/2 + 0.04", K = "Altura - Marco - 0.02", L = "Espessura_folha + 0.004";
H.push(o("pe" + I[0], "Perfil da folha " + I[0] + " (montante esquerdo)", I[1] + " - (" + J + " - Perfil_folha)/2", 0.01, I[2], "Perfil_folha", K, L, "Material_marco"));
H.push(o("pd" + I[0], "Perfil da folha " + I[0] + " (montante direito)", I[1] + " + (" + J + " - Perfil_folha)/2", 0.01, I[2], "Perfil_folha", K, L, "Material_marco"));
H.push(o("pi" + I[0], "Perfil da folha " + I[0] + " (travessa inferior)", I[1], 0.01, I[2], J, "Perfil_folha", L, "Material_marco"));
H.push(o("ps" + I[0], "Perfil da folha " + I[0] + " (travessa superior)", I[1], "0.01 + " + K + " - Perfil_folha", I[2], J, "Perfil_folha", L, "Material_marco"));
H.push(o("pu" + I[0], "Concha da folha " + I[0], I[1] + " + Sinal_mao*" + (I[0] === "1" ? "1" : "-1") + "*((" + J + ")/2 - Perfil_folha - 0.03)", 1.0, I[2] + " + Lado_folha*" + (I[0] === "1" ? "1" : "-1") + "*(Espessura_folha/2 + 0.003)", 0.03, 0.12, 0.006, "Metal cromado"));
});
H.push(o("tr1", "Trilho inferior da folha 1", 0, 0, "Lado_folha*Espessura_folha", "Largura - 2*Marco", 0.012, 0.014, "Material_marco"));
H.push(o("tr2", "Trilho inferior da folha 2", 0, 0, "-Lado_folha*Espessura_folha", "Largura - 2*Marco", 0.012, 0.014, "Material_marco"));
G.solidos = H;
G.partesMoveis[0].solidos = ["f1", "pe1", "pd1", "pi1", "ps1", "pu1"];
G.descricao += " Peças: marco, duas folhas de vidro com perfil de alumínio, trilhos inferiores e puxadores.";
})();
(function () {
var G = u("ra-janela-correr");
G.idsLegado = ["md,me,mi,ms,pi,v1,v2"];
G.parametros = G.parametros.concat([s("Perfil_folha", "comprimento", "tipo", 0.03, "Dimensões", "Largura do perfil da folha de correr — prática (C)")], C(B));
var H = [
o("mi", "Marco inferior", 0, "Peitoril", 0, "Largura", "Marco", 0.08, "Material_marco"),
o("ms", "Marco superior", 0, "Peitoril + Altura - Marco", 0, "Largura", "Marco", 0.08, "Material_marco"),
o("me", "Marco esquerdo", "-(Largura - Marco)/2", "Peitoril", 0, "Marco", "Altura", 0.08, "Material_marco"),
o("md", "Marco direito", "(Largura - Marco)/2", "Peitoril", 0, "Marco", "Altura", 0.08, "Material_marco"),
o("v1", "Folha 1 (vidro)", "-Sinal_mao*(Largura - 2*Marco)/4", "Peitoril + Marco", "Lado_folha*0.015", "(Largura - 2*Marco)/2 + 0.02", "Altura - 2*Marco", 0.008, "Material_vidro"),
o("v2", "Folha 2 (vidro)", "Sinal_mao*(Largura - 2*Marco)/4", "Peitoril + Marco", "-Lado_folha*0.015", "(Largura - 2*Marco)/2 + 0.02", "Altura - 2*Marco", 0.008, "Material_vidro"),
o("pi", "Pingadeira", 0, "Peitoril - 0.02", "Espessura_parede/2", "Largura + 0.06", 0.02, 0.06, "Granito", "Com_pingadeira")
];
[["1", "-Sinal_mao*(Largura - 2*Marco)/4", "Lado_folha*0.015"], ["2", "Sinal_mao*(Largura - 2*Marco)/4", "-Lado_folha*0.015"]].forEach(function (I) {
var J = "(Largura - 2*Marco)/2 + 0.02", K = "Altura - 2*Marco";
H.push(o("fe" + I[0], "Perfil da folha " + I[0] + " (montante esquerdo)", I[1] + " - (" + J + " - Perfil_folha)/2", "Peitoril + Marco", I[2], "Perfil_folha", K, 0.02, "Material_marco"));
H.push(o("fd" + I[0], "Perfil da folha " + I[0] + " (montante direito)", I[1] + " + (" + J + " - Perfil_folha)/2", "Peitoril + Marco", I[2], "Perfil_folha", K, 0.02, "Material_marco"));
H.push(o("fi" + I[0], "Perfil da folha " + I[0] + " (travessa inferior)", I[1], "Peitoril + Marco", I[2], J, "Perfil_folha", 0.02, "Material_marco"));
H.push(o("fs" + I[0], "Perfil da folha " + I[0] + " (travessa superior)", I[1], "Peitoril + Altura - Marco - Perfil_folha", I[2], J, "Perfil_folha", 0.02, "Material_marco"));
});
H.push(o("tr1", "Trilho da folha 1", 0, "Peitoril + Marco", "Lado_folha*0.015", "Largura - 2*Marco", 0.012, 0.01, "Material_marco"));
H.push(o("tr2", "Trilho da folha 2", 0, "Peitoril + Marco", "-Lado_folha*0.015", "Largura - 2*Marco", 0.012, 0.01, "Material_marco"));
H.push(o("fc", "Fecho concha", 0, "Peitoril + Altura/2", "Lado_folha*0.027", 0.03, 0.06, 0.008, "Metal cromado"));
G.solidos = H;
G.partesMoveis[0].solidos = ["v1", "fe1", "fd1", "fi1", "fs1", "fc"];
G.descricao += " Peças: marco, duas folhas (vidro e perfil), trilhos, fecho e pingadeira.";
})();
(function () {
var G = u("ra-janela-basculante");
G.idsLegado = ["md,me,mi,ms,v1,v2"];
G.parametros = G.parametros.concat([s("Perfil_folha", "comprimento", "tipo", 0.025, "Dimensões", "Largura do perfil da báscula — prática (C)")], C("Janela basculante / maxim-ar: 0,60×0,60 a 1,00×0,60 (grade da família); maxim-ar 1,00×1,00 Esquadrivax e Atlântica (docs/arquitetura/esquadrias/REGRAS-JANELAS.md, nível B). Espessura de perfil da báscula e do batente: prática de modelagem (C), sem ficha — conferir a linha do fabricante."));
var H = [
o("mi", "Marco inferior", 0, "Peitoril", 0, "Largura", "Marco", 0.06, "Material_marco"),
o("ms", "Marco superior", 0, "Peitoril + Altura - Marco", 0, "Largura", "Marco", 0.06, "Material_marco"),
o("me", "Marco esquerdo", "-(Largura - Marco)/2", "Peitoril", 0, "Marco", "Altura", 0.06, "Material_marco"),
o("md", "Marco direito", "(Largura - Marco)/2", "Peitoril", 0, "Marco", "Altura", 0.06, "Material_marco"),
o("v1", "Báscula inferior", 0, "Peitoril + Marco", 0, "Largura - 2*Marco", "(Altura - 2*Marco)/2 - 0.005", 0.006, "Material_vidro"),
o("v2", "Báscula superior", 0, "Peitoril + Altura/2 + 0.005", 0, "Largura - 2*Marco", "(Altura - 2*Marco)/2 - 0.005", 0.006, "Material_vidro")
];
[["1", "Peitoril + Marco", "inferior"], ["2", "Peitoril + Altura/2 + 0.005", "superior"]].forEach(function (I) {
var J = "(Altura - 2*Marco)/2 - 0.005", K = "Largura - 2*Marco", L = I[1];
H.push(r("be" + I[0], "Moldura da báscula " + I[2] + " (montante esquerdo)", "frente", "-(" + K + ")/2", L, -0.01, 0.02, [[0, 0], ["Perfil_folha", 0], ["Perfil_folha", J], [0, J]], "Material_marco"));
H.push(r("bd" + I[0], "Moldura da báscula " + I[2] + " (montante direito)", "frente", "(" + K + ")/2 - Perfil_folha", L, -0.01, 0.02, [[0, 0], ["Perfil_folha", 0], ["Perfil_folha", J], [0, J]], "Material_marco"));
H.push(r("bi" + I[0], "Moldura da báscula " + I[2] + " (travessa inferior)", "frente", "-(" + K + ")/2 + Perfil_folha", L, -0.01, 0.02, [[0, 0], [K + " - 2*Perfil_folha", 0], [K + " - 2*Perfil_folha", "Perfil_folha"], [0, "Perfil_folha"]], "Material_marco"));
H.push(r("bs" + I[0], "Moldura da báscula " + I[2] + " (travessa superior)", "frente", "-(" + K + ")/2 + Perfil_folha", L + " + " + J + " - Perfil_folha", -0.01, 0.02, [[0, 0], [K + " - 2*Perfil_folha", 0], [K + " - 2*Perfil_folha", "Perfil_folha"], [0, "Perfil_folha"]], "Material_marco"));
});
H.push(o("ba", "Batente de vedação", 0, "Peitoril + Altura/2 - 0.003", 0, "Largura - 2*Marco", 0.006, 0.014, "Material_marco"));
H.push(p("fe", "Fecho (trinco)", "z", 0, "Peitoril + Altura/2 + 0.0", 0.012, 0.01, 0.014, "Metal cromado"));
G.solidos = H;
G.partesMoveis[0].solidos = ["v1", "be1", "bd1", "bi1", "bs1"];
G.partesMoveis[1].solidos = ["v2", "be2", "bd2", "bi2", "bs2"];
G.descricao += " Peças: marco, duas básculas com moldura de perfil, batente de vedação e fecho.";
})();
var F = "Pilar e viga de concreto moldado em fôrma são PRISMAS de seção retangular constante (NBR 6118): essa é a forma real do elemento, não um bloco genérico no lugar de um produto. Não há ficha de fabricante a imitar; a seção é de projeto (parâmetros Base e Altura/Profundidade) e o chanfro das arestas é opcional (Chanfro).";
(function () {
var G = u("ra-pilar-ret");
G.justificativaForma = F;
G.parametros.push(s("Chanfro", "comprimento", "tipo", 0, "Dimensões", "Chanfro a 45° nas quatro arestas verticais (0 = sem chanfro). Desconta o volume e a fôrma."),
s("Fonte_cota", "texto", "tipo", "Seção de projeto (NBR 6118:2014, 13.2.3: lado mínimo 19 cm, até 14 cm com coeficiente de majoração). Prisma por natureza: sem ficha de fabricante.", "Fonte"), s("Nivel_fonte", "texto", "tipo", "A", "Fonte"));
G.parametros.forEach(function (H) {
if (H.nome === "Volume") H.formula = "(Base * Profundidade - 2 * Chanfro^2) * Altura";
if (H.nome === "Area_forma") H.formula = "(2 * (Base + Profundidade) - 8 * Chanfro + 4 * Chanfro * raiz(2)) * Altura";
});
G.tipos.push({ id: "p2525", nome: "25 × 25", valores: { Base: 0.25, Profundidade: 0.25 } }, { id: "p3030", nome: "30 × 30", valores: { Base: 0.30, Profundidade: 0.30 } },
{ id: "p2020c", nome: "20 × 20, chanfro 2 cm", valores: { Base: 0.20, Profundidade: 0.20, Chanfro: 0.02 } });
G.solidos = [
o("c", "Pilar", 0, 0, 0, "Base", "Altura", "Profundidade", "Material", "Chanfro = 0"),
r("cc", "Pilar com chanfro", "planta", 0, 0, 0, "Altura", [["-Base/2 + Chanfro", "-Profundidade/2"], ["Base/2 - Chanfro", "-Profundidade/2"], ["Base/2", "-Profundidade/2 + Chanfro"], ["Base/2", "Profundidade/2 - Chanfro"], ["Base/2 - Chanfro", "Profundidade/2"], ["-Base/2 + Chanfro", "Profundidade/2"], ["-Base/2", "Profundidade/2 - Chanfro"], ["-Base/2", "-Profundidade/2 + Chanfro"]], "Material", "Chanfro > 0")
];
})();
(function () {
var G = u("ra-viga-ret");
G.justificativaForma = F;
G.parametros.push(s("Chanfro", "comprimento", "tipo", 0, "Dimensões", "Chanfro a 45° nas quatro arestas longitudinais (0 = sem chanfro). Desconta o volume."),
s("Fonte_cota", "texto", "tipo", "Seção de projeto (NBR 6118:2014, 13.2.2: largura mínima 12 cm). Prisma por natureza: sem ficha de fabricante.", "Fonte"), s("Nivel_fonte", "texto", "tipo", "A", "Fonte"));
G.parametros.forEach(function (I) { if (I.nome === "Volume") I.formula = "(Base * Altura - 2 * Chanfro^2) * Comprimento"; });
G.tipos.push({ id: "v1430", nome: "14 × 30", valores: { Base: 0.14, Altura: 0.30 } }, { id: "v1960", nome: "19 × 60", valores: { Base: 0.19, Altura: 0.60 } },
{ id: "v1440c", nome: "14 × 40, chanfro 2 cm", valores: { Base: 0.14, Altura: 0.40, Chanfro: 0.02 } });
var H = function (I, J, K) { return [["-(" + I + ")/2 + " + K, 0], ["(" + I + ")/2 - " + K, 0], ["(" + I + ")/2", K], ["(" + I + ")/2", J + " - " + K], ["(" + I + ")/2 - " + K, J], ["-(" + I + ")/2 + " + K, J], ["-(" + I + ")/2", J + " - " + K], ["-(" + I + ")/2", K]]; };
G.solidos = [
o("c", "Viga", "Comprimento/2", "Topo - Altura", 0, "Comprimento", "Altura", "Base", "Material", "Chanfro = 0"),
r("cc", "Viga com chanfro", "frente", 0, "Topo - Altura", 0, "Comprimento", H("Base", "Altura", "Chanfro"), "Material", "Chanfro > 0", 90)
];
})();
["ra-madeira-viga", "ra-madeira-pilar"].forEach(function (G) {
var H = u(G);
H.justificativaForma = "Peça de madeira serrada é um PRISMA de seção retangular (bitola comercial/de projeto, NBR 7190): essa é a forma real da peça; não há forma de catálogo a imitar. A seção é o tipo (Base × Altura).";
});
})();
l();
(function () {
function n(r) { for (var s = 0; s < b.length; s++) if (b[s].id === r) return b[s]; return null; }
var o = n("ra-porta-giro"), p = n("ra-porta-giro-2f"), q = "se(Abre_para_fora; 1; -1)";
o.partesMoveis[0].eixo.z = "Lado_folha*Espessura_parede/2";
p.partesMoveis.forEach(function (r) { r.eixo.z = q + "*Espessura_parede/2"; });
p.solidos.forEach(function (r) { if (/^(fe|fd|dobe\d|dobd\d|mre|mrd|mae|mbe|mad|mbd)$/.test(r.id)) r.z = q + "*(Espessura_parede - Espessura_folha)/2 + (" + r.z + ")"; });
})();
(function () {
var n = a.FamiliasEsq || null;
if (!n && typeof require === "function") { try { n = require("./familiasesq.js"); } catch (o) { n = null; } }
if (n && n.lista) n.lista(function (o) { for (var p = 0; p < b.length; p++) if (b[p].id === o) return b[p]; return null; }).forEach(function (o) { b.push(o); });
})();
var m = {
registrar: function (n) {
(n || []).forEach(function (o) {
if (!o || !o.id) return;
for (var p = 0; p < b.length; p++) if (b[p].id === o.id) { b[p] = o; return; }
b.push(o);
});
},
baseDePartes: function (n) {
if (!n || n.geometria || (n.categoria !== "porta" && n.categoria !== "janela")) return null;
var o = (n.solidos || []).map(function (v) { return String(v.id); }).sort().join(",");
for (var p = 0; p < b.length; p++) {
var q = b[p];
if (!q.partesMoveis || q.categoria !== n.categoria || q.hospedagem !== n.hospedagem) continue;
var r = (q.solidos || []).map(function (v) { return String(v.id); }).sort().join(",") === o, s = (q.idsLegado || []).indexOf(o) >= 0;
if (r || s) {
var t = JSON.parse(JSON.stringify({ partesMoveis: q.partesMoveis, parametros: q.parametros })), u = {};
(n.solidos || []).forEach(function (v) { u[String(v.id)] = 1; });
if (!r) t.partesMoveis.forEach(function (v) { v.solidos = (v.solidos || []).filter(function (w) { return u[String(w)]; }); });
return t;
}
}
return null;
},
legado: function (n) { return k[n] || null; },
lista: function (n) { return JSON.parse(JSON.stringify(b.filter(function (o) { return c(o, n); }))); },
listaMenu: function (n) { return JSON.parse(JSON.stringify(b.filter(function (o) { return c(o, n) && !o.oculta; }))); },
resumo: function (n, o) { for (var p = 0; p < b.length; p++) if (b[p].id === n && c(b[p], o)) return { nome: b[p].nome, categoria: b[p].categoria }; return null; },
obter: function (n, o) { for (var p = 0; p < b.length; p++) if (b[p].id === n && c(b[p], o)) return JSON.parse(JSON.stringify(b[p])); return null; }
};
a.FamiliasRA = m;
if (typeof module !== "undefined" && module.exports) module.exports = m;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
