/* =====================================================================
 * hidfichadesenho.js — MEDIDAS LIDAS NO DESENHO COTADO DO PRÓPRIO CÓDIGO (torneiras, misturadores e louças; 26/12/2026).
 *
 * O PROBLEMA: os desenhos de img/hid-fotos/<peça>-d.jpg são de UM código cada, mas o tipo daquele código saía "a conferir" com a
 * nota "desenho de um modelo do mesmo uso", e os das torneiras ficavam como `legado` (fora da lista): a pessoa via no seletor um
 * modelo SEM desenho e sem foto, com a forma de outro. Este arquivo:
 *   1. grava no tipo a cota do desenho dele e tira do "Conferir" só o que o desenho cota (o resto continua, com o motivo);
 *   2. torneiras e misturadores: o modelo COM desenho toma o lugar do equivalente sem desenho que estava na lista (este vira `legado`);
 *   3. louças: cota diferente da que o tipo usava entra num tipo NOVO "<id>-ficha" (o antigo vira `legado`, com os valores de sempre).
 *
 * ⚠ PROJETO SALVO: nenhum tipo é apagado nem muda de id. Nenhum conector de tipo antigo muda de lugar. Nos metais a origem é o ponto
 *   de água, então a cota nova muda só o desenho da peça (nunca tubo nem quantitativo).
 * ⚠ SÓ O CÓDIGO DO DESENHO: não estender a medida a outro código "parecido" — é como a louça errada entra no projeto.
 * ⚠ DERIVADA é a soma de duas cotas impressas; a conta fica escrita em `nota`. Nada de medir a figura com régua.
 * ES5, IIFE, sem DOM.
 * ===================================================================== */
(function (global) {
  "use strict";
  /* hid:fisica-inicio — medidas (m) dos desenhos cotados; a página é a do catálogo do fabricante */
  var SEM_LARGURA = "o desenho não cota a largura total";
  var METAIS = {
    "00500906": { pag: 44, forma: { Desenho_metal: 205 }, cotas: "alto 83, total 154, largura 57 (mm)", v: { Largura: 0.057, Altura: 0.083, Profundidade: 0.154 }, falta: { Largura: "o desenho não cota a largura; vale a cruzeta Ø 57 do registro da linha" } },
    "00503206": { pag: 44, forma: { Desenho_metal: 206 }, cotas: "largura 102,7, alto 209,7, total 178,9 (mm)", v: { Largura: 0.1027, Altura: 0.2097, Profundidade: 0.1789 } },
    "00534406": { pag: 45, forma: { Desenho_metal: 211 }, cotas: "alto 117,8, total com a rosca 108,5, largura 57 (mm)", v: { Largura: 0.057, Altura: 0.1178, Profundidade: 0.1085 }, falta: { Largura: "o desenho não cota a largura; vale a cruzeta Ø 57 do registro da linha", Profundidade: "o desenho cota 108,5 mm com a rosca; a saliência da parede não está legível" } },
    "00534606": { pag: 45, forma: { Desenho_metal: 212 }, cotas: "alto 93,8, da parede à saída 150,5, largura 57 (mm)", v: { Largura: 0.057, Altura: 0.0938, Profundidade: 0.1505 }, falta: { Largura: "o desenho não cota a largura; vale a cruzeta Ø 57 do registro da linha" } },
    "00406806": { pag: 91, forma: { Desenho_metal: 202 }, cotas: "largura 99, alto 347, alcance 207, base Ø 55, profundidade 234,5 (207 + 55 / 2) (mm)", v: { Largura: 0.099, Altura: 0.347, Profundidade: 0.2345 }, falta: { Profundidade: "o desenho cota o alcance de 207 mm até a saída, não o total; soma metade da base de 55" } },
    "00406706": { pag: 91, forma: { Desenho_metal: 204 }, cotas: "largura 99, alto 324 (294 + 60 / 2), profundidade 257 (mm)", v: { Largura: 0.099, Altura: 0.324, Profundidade: 0.257 }, nota: "altura = 294 (eixo da água ao topo) + metade da canopla Ø 60" },
    "00108316": { pag: 135, cotas: "largura 46, alto 118, profundidade 163,5 (135 do eixo de fixação à ponta + 57 / 2), do eixo à saída 116, saída a 47 (mm)", v: { Largura: 0.046, Altura: 0.118, Profundidade: 0.1635 }, uso: 7, nota: "profundidade = 135 (eixo de fixação à ponta) + metade da base de 57" },
    /* o polido é o MESMO modelo na mesma página, mas o desenho impresso é o do escovado: leva a forma e as cotas, sem virar "conferido" */
    "00108304": { pag: 135, v: { Largura: 0.046, Altura: 0.118, Profundidade: 0.1635 }, uso: 7, falta: { Largura: "cota do desenho do 00108316, mesmo modelo em outro acabamento", Altura: "cota do desenho do 00108316", Profundidade: "cota do desenho do 00108316" } },
    "00501806": { pag: 44, forma: { Desenho_metal: 207 }, cotas: "largura 260, alto 210,1, total 175,4 (mm)", v: { Largura: 0.26, Altura: 0.2101, Profundidade: 0.1754 } },
    "00502406": { pag: 44, forma: { Desenho_metal: 208 }, cotas: "largura 229,5, alto 53,7, profundidade 57 (mm)", v: { Largura: 0.2295, Altura: 0.0537, Profundidade: 0.057 }, falta: { Profundidade: "o desenho não cota a profundidade; vale a cruzeta Ø 57" } },
    "00406606": { pag: 91, forma: { Desenho_metal: 201 }, cotas: "largura 322, alto 347, alcance 207, base Ø 52, profundidade 233 (207 + 52 / 2) (mm)", v: { Largura: 0.322, Altura: 0.347, Profundidade: 0.233 }, nota: "profundidade = 207 (alcance) + metade da base Ø 52" },
    "00406406": { pag: 91, forma: { Desenho_metal: 203 }, cotas: "largura 321, alto 320 (294 + 52 / 2), profundidade 257 (mm)", v: { Largura: 0.321, Altura: 0.32, Profundidade: 0.257 }, falta: { Profundidade: "o desenho não cota o total; vale o 257 da torneira de parede da linha" }, nota: "altura = 294 (eixo da água ao topo) + metade da canopla Ø 52" },
    /* lote 13 (26/12/2026): catálogo geral Docol; `forma` = o desenho 3D próprio da linha (Desenho_metal) */
    "00428606": { pag: 19, forma: { Desenho_metal: 1 }, cotas: "largura 91 (55 do eixo à alavanca + 72 / 2), alto 101 (76 do eixo à saída + 50 / 2), da parede à ponta 243, canopla 72 x 50 (mm)", v: { Largura: 0.091, Altura: 0.101, Profundidade: 0.243 }, nota: "largura = 55 (eixo à alavanca) + metade da canopla de 72; altura = 76 (eixo à saída) + metade da canopla de 50" },
    "00436406": { pag: 19, forma: { Desenho_metal: 2 }, cotas: "largura 332, alto 108,5 (79 do eixo à saída + 59 / 2), da parede à ponta 249, entre centros 200, canopla quadrada 59 (mm)", v: { Largura: 0.332, Altura: 0.1085, Profundidade: 0.249 }, nota: "altura = 79 (eixo à saída) + metade da canopla quadrada de 59" },
    "00611706": { pag: 22, forma: { Desenho_metal: 3 }, cotas: "largura 329,5, profundidade 168,9 (141,4 do eixo à ponta + 55 / 2), saída a 185, entre centros 200, base 51 x 55 (mm)", v: { Largura: 0.3295, Profundidade: 0.1689 }, falta: { Altura: "o desenho cota a saída a 185 mm do tampo, não o alto da bica" }, nota: "profundidade = 141,4 (eixo à ponta) + metade da base de 55" },
    "00634306": { pag: 71, forma: { Desenho_metal: 4 }, cotas: "largura 51, alto 220, total 168, do eixo à saída 120, base 51 x 55 (mm)", v: { Largura: 0.051, Altura: 0.22, Profundidade: 0.168 } },
    "00506306": { pag: 86, forma: { Desenho_metal: 5 }, cotas: "largura 109, alto 462, profundidade 260, do eixo à saída 217, saída a 232 (mm)", v: { Largura: 0.109, Altura: 0.462, Profundidade: 0.26 } },
    "00567006": { pag: 94, forma: { Desenho_metal: 6 }, cotas: "largura 252 (200 entre centros + canopla Ø 52), alto 271 (245 do eixo da água ao topo + 52 / 2), da parede ao eixo da saída 241, saída a 127 (mm)", v: { Largura: 0.252, Altura: 0.271, Profundidade: 0.241 }, nota: "largura = 200 (entre entradas) + canopla Ø 52; altura = 245 + metade da canopla; profundidade = da parede ao eixo da saída" },
    "00548806": { pag: 263, forma: { Desenho_metal: 7 }, cotas: "canopla Ø 52,5, alto 93,7, da parede à ponta 158, até a saída 150, saída 22,4 abaixo do eixo (mm)", v: { Largura: 0.0525, Altura: 0.0937, Profundidade: 0.158 } },
    /* lote 18 (26/12/2026): as demais DocolBrilho da mesma página. Continuam fora da lista curta (um modelo por uso); a busca acha */
    "00542606": { pag: 263, forma: { Desenho_metal: 8 }, cotas: "base Ø 45, alto 90 acima do tampo, do fundo da base à ponta da bica 134, saída a 35 (mm)", v: { Largura: 0.045, Altura: 0.09, Profundidade: 0.134 }, nota: "altura acima do tampo; profundidade = do fundo da base à ponta da bica" },
    "00549106": { pag: 263, forma: { Desenho_metal: 9 }, cotas: "largura 93, alto 218, alcance total 170, saída a 145 (mm)", v: { Largura: 0.093, Altura: 0.218, Profundidade: 0.17 }, nota: "altura acima do tampo" },
    "00548106": { pag: 263, forma: { Desenho_metal: 10 }, cotas: "largura 259,9, alto 64, do fundo da canopla à ponta da bica 136,6 (mm)", v: { Largura: 0.2599, Altura: 0.064, Profundidade: 0.1366 }, nota: "altura acima do tampo" },
    "00548706": { pag: 263, forma: { Desenho_metal: 11 }, cotas: "largura 94,3 (68 do volante do lado + 52,6 / 2), alto 122, profundidade 140 (mm)", v: { Largura: 0.0943, Altura: 0.122, Profundidade: 0.14 }, nota: "largura = 68 (eixo ao volante do lado) + metade da canopla Ø 52,6" },
    "00548606": { pag: 263, forma: { Desenho_metal: 12 }, cotas: "canopla Ø 52, alto 128,1, da parede à ponta 86,9 (mm)", v: { Largura: 0.052, Altura: 0.1281, Profundidade: 0.0869 }, nota: "profundidade = da parede à ponta do bico de mangueira" },
    /* lote 19: Docol Pertutti, pág. 264 */
    "00224706": { pag: 264, forma: { Desenho_metal: 13 }, cotas: "volante Ø 58,7, alto 80,3, da parede à ponta 158,1 (175,6 - 17,5 da rosca) (mm)", v: { Largura: 0.0587, Altura: 0.0803, Profundidade: 0.1581 }, nota: "profundidade = 175,6 menos a rosca de 17,5" },
    "00510706": { pag: 264, forma: { Desenho_metal: 14 }, cotas: "largura 268,8, alto 210,1, alcance 179, saída a 131,7 (mm)", v: { Largura: 0.2688, Altura: 0.2101, Profundidade: 0.179 } },
    "00455606": { pag: 264, forma: { Desenho_metal: 15 }, cotas: "largura 88,1 (65,8 do volante + 44,6 / 2), alto 218,6, do eixo à saída 139,2 (mm)", v: { Largura: 0.0881, Altura: 0.2186 }, falta: { Profundidade: "o desenho cota 139,2 mm do eixo à saída, não o total" }, nota: "largura = 65,8 (eixo ao volante) + metade da base Ø 44,6" },
    "00251706": { pag: 264, forma: { Desenho_metal: 16 }, cotas: "largura 85,7 (56,2 do volante do lado + 59 / 2), alto 109,4, da parede à ponta 138,4 (mm)", v: { Largura: 0.0857, Altura: 0.1094, Profundidade: 0.1384 }, nota: "largura = 56,2 (eixo ao volante do lado) + metade da cruzeta de 59" },
    "00222806": { pag: 264, forma: { Desenho_metal: 17 }, cotas: "cruzeta 59, alto 104,2, da parede à ponta 91 (mm)", v: { Largura: 0.059, Altura: 0.1042, Profundidade: 0.091 } },
    "00224806": { pag: 264, forma: { Desenho_metal: 18 }, cotas: "cruzeta 59, alto 76,8 acima do tampo, profundidade 125,5 (96 + 59 / 2), saída a 37,3 (mm)", v: { Largura: 0.059, Altura: 0.0768, Profundidade: 0.1255 }, nota: "profundidade = 96 (eixo à ponta) + metade da cruzeta de 59" },
    /* lote 20: cozinha DocolBrilho (pág. 269) e Pertutti (pág. 270) */
    "00549206": { pag: 269, forma: { Desenho_metal: 19 }, cotas: "largura 93,3 (71 do volante + 44,6 / 2), alto 244, alcance total 199, saída a 189 (mm)", v: { Largura: 0.0933, Altura: 0.244, Profundidade: 0.199 }, nota: "largura = 71 (eixo ao volante) + metade da base Ø 44,6" },
    "00549306": { pag: 269, forma: { Desenho_metal: 20 }, cotas: "largura 85, alto 235,1, da parede à ponta 215,9, saída a 153,8 (mm)", v: { Largura: 0.085, Altura: 0.2351, Profundidade: 0.2159 } },
    "00549406": { pag: 269, forma: { Desenho_metal: 21 }, cotas: "largura 244, alto 239,7, do eixo à saída 166 (mm)", v: { Largura: 0.244, Altura: 0.2397 }, falta: { Profundidade: "o desenho cota o alcance até a saída, não o total" } },
    "00549506": { pag: 269, forma: { Desenho_metal: 22 }, cotas: "largura 252, alto 232 (206 + 52 / 2), da parede à ponta 246 (mm)", v: { Largura: 0.252, Altura: 0.232, Profundidade: 0.246 }, nota: "altura = 206 (eixo da água ao topo) + metade da canopla Ø 52" },
    "00266306": { pag: 270, forma: { Desenho_metal: 23 }, cotas: "largura 88,6 (66,3 do volante + 44,6 / 2), alto 244,2, do eixo à saída 167,3 (mm)", v: { Largura: 0.0886, Altura: 0.2442 }, falta: { Profundidade: "o desenho cota o alcance até a saída, não o total" }, nota: "largura = 66,3 (eixo ao volante) + metade da base Ø 44,6" },
    "00266606": { pag: 270, forma: { Desenho_metal: 24 }, cotas: "largura 77,9 (51,6 do volante + 52,6 / 2), alto 233,1 (206,8 + 52,6 / 2), da parede à ponta 215,9 (mm)", v: { Largura: 0.0779, Altura: 0.2331, Profundidade: 0.2159 }, nota: "somas do eixo da água com metade da canopla Ø 52,6" },
    "00395706": { pag: 270, forma: { Desenho_metal: 25 }, cotas: "largura 259, alto 239,7, do eixo à saída 166 (mm)", v: { Largura: 0.259, Altura: 0.2397 }, falta: { Profundidade: "o desenho cota o alcance até a saída, não o total" } },
    "00455306": { pag: 270, forma: { Desenho_metal: 26 }, cotas: "largura 259, alto 232,5 (206,2 + 52,6 / 2), da parede à ponta 245,1 (mm)", v: { Largura: 0.259, Altura: 0.2325, Profundidade: 0.2451 }, nota: "altura = 206,2 (eixo da água ao topo) + metade da canopla" },
    /* lote 22: Itapema Bella (pág. 40), Delicatta (41), Riva (42) e Docolinova (43) */
    "00162060": { pag: 40, forma: { Desenho_metal: 27 }, cotas: "total 141,6, alto 71,3, base Ø 47, do eixo à saída 108,5 (mm)", v: { Largura: 0.047, Altura: 0.0713, Profundidade: 0.1416 } },
    "00201160": { pag: 40, forma: { Desenho_metal: 28 }, cotas: "largura 72, alto 206, total 163, do eixo à saída 128 (mm)", v: { Largura: 0.072, Altura: 0.206, Profundidade: 0.163 } },
    "00162160": { pag: 40, forma: { Desenho_metal: 29 }, cotas: "largura 260, alto 53,2, total 142,9, do eixo à saída 108,3 (mm)", v: { Largura: 0.26, Altura: 0.0532, Profundidade: 0.1429 } },
    "00201360": { pag: 40, forma: { Desenho_metal: 30 }, cotas: "largura 260, alto 180, total 163, do eixo à saída 128 (mm)", v: { Largura: 0.26, Altura: 0.18, Profundidade: 0.163 } },
    "00162260": { pag: 40, forma: { Desenho_metal: 31 }, cotas: "largura 235 (185 entre eixos + 50), alto 54, recuo do meio 28, base Ø 50; profundidade 78 (mm)", v: { Largura: 0.235, Altura: 0.054, Profundidade: 0.078 }, nota: "profundidade = base Ø 50 + 28 de recuo do comando do meio" },
    "00109206": { pag: 41, forma: { Desenho_metal: 32 }, cotas: "largura 108,3, alto 200,1, total 179,5, do eixo à saída 140,4 (mm)", v: { Largura: 0.1083, Altura: 0.2001, Profundidade: 0.1795 } },
    "00108706": { pag: 41, forma: { Desenho_metal: 33 }, cotas: "largura 268, alto 175,9, total 179,7, do eixo à saída 140 (mm)", v: { Largura: 0.268, Altura: 0.1759, Profundidade: 0.1797 } },
    "00108806": { pag: 41, forma: { Desenho_metal: 34 }, cotas: "largura 243, alto 69,2, recuo do meio 28, base Ø 58; profundidade 86 (mm)", v: { Largura: 0.243, Altura: 0.0692, Profundidade: 0.086 }, nota: "profundidade = base Ø 58 + 28 de recuo do comando do meio" },
    "00447606": { pag: 42, forma: { Desenho_metal: 35 }, cotas: "alto 148,2, base Ø 50, do eixo à ponta 123,7 (mm)", v: { Largura: 0.05, Altura: 0.1482, Profundidade: 0.1487 }, nota: "profundidade = 123,7 (eixo à ponta) + metade da base Ø 50" },
    "00543106": { pag: 42, forma: { Desenho_metal: 36 }, cotas: "largura 96,6, alto 204,5, total 163,3, do eixo à saída 128,4 (mm)", v: { Largura: 0.0966, Altura: 0.2045, Profundidade: 0.1633 } },
    "00447306": { pag: 42, forma: { Desenho_metal: 37 }, cotas: "210 entre eixos, base Ø 52, bica 106 + 10 de alto, do eixo à ponta 123,7; largura 262, alto 116, profundidade 149,7 (mm)", v: { Largura: 0.262, Altura: 0.116, Profundidade: 0.1497 }, nota: "alto = 106 da bica + 10 da base; profundidade = 123,7 + metade da base Ø 52" },
    "00447706": { pag: 42, forma: { Desenho_metal: 38 }, cotas: "210 entre eixos, base Ø 52, do eixo à ponta 138,3, saída a 107,4; largura 262, profundidade 164,3 (mm)", v: { Largura: 0.262, Profundidade: 0.1643 }, falta: { Altura: "o desenho cota a saída a 107,4 mm, não o alto da bica" }, nota: "profundidade = 138,3 (eixo à ponta) + metade da base Ø 52" },
    "00470106": { pag: 42, forma: { Desenho_metal: 39 }, cotas: "185 entre eixos, alto 57,9, recuo do meio 28, base Ø 52; largura 237, profundidade 80 (mm)", v: { Largura: 0.237, Altura: 0.0579, Profundidade: 0.08 }, nota: "largura = 185 + base Ø 52; profundidade = base + 28 de recuo" },
    "00615906": { pag: 43, forma: { Desenho_metal: 40 }, cotas: "alto 83,7, base Ø 47,3, do eixo à saída 115 (mm)", v: { Largura: 0.0473, Altura: 0.0837 }, falta: { Profundidade: "o desenho cota 115 mm do eixo à saída, não o total" } },
    "00615806": { pag: 43, forma: { Desenho_metal: 41 }, cotas: "largura 98 (73 do eixo ao volante + 50 / 2), alto 204,5, total 163, do eixo à saída 128 (mm)", v: { Largura: 0.098, Altura: 0.2045, Profundidade: 0.163 } },
    "00614306": { pag: 43, forma: { Desenho_metal: 42 }, cotas: "largura 261, alto 181, total 164, do eixo à saída 128 (mm)", v: { Largura: 0.261, Altura: 0.181, Profundidade: 0.164 } },
    "00613806": { pag: 43, forma: { Desenho_metal: 43 }, cotas: "largura 224, alto 54,3, recuo do meio 28, base Ø 52; profundidade 80 (mm)", v: { Largura: 0.224, Altura: 0.0543, Profundidade: 0.08 }, nota: "profundidade = base Ø 52 + 28 de recuo do comando do meio" },
    /* lote 24: Next (pág. 32), City (33) e City Colors (34). Na parede a largura é meia canopla mais o comando, e a altura é a da vista de frente */
    "00644006": { pag: 32, forma: { Desenho_metal: 58 }, cotas: "largura 87, alto 241, alcance 149, da base ao bico 120, comando a 62 do centro e a 64 de altura, base 50 (mm)", v: { Largura: 0.087, Altura: 0.241, Profundidade: 0.149 } },
    "00626906": { pag: 32, forma: { Desenho_metal: 59 }, cotas: "largura 251, alto 224, alcance 149,2, saída a 182,5, do centro ao bico 120, entre centros 200, comando 57,5 (mm)", v: { Largura: 0.251, Altura: 0.224, Profundidade: 0.1492 } },
    "00644606": { pag: 32, forma: { Desenho_metal: 60 }, cotas: "largura 91,5, alto 76, da parede à ponta 216, até a saída 212, canopla 59, comando a 62 do centro (mm)", v: { Largura: 0.0915, Altura: 0.076, Profundidade: 0.216 } },
    "00647006": { pag: 32, forma: { Desenho_metal: 61 }, cotas: "largura 229,1, alto 57,5, fundo 79,3, comando quadrado 51,3, o do meio recuado 28, entre centros 185 (mm)", v: { Largura: 0.2291, Altura: 0.0575, Profundidade: 0.0793 } },
    "00487406": { pag: 33, forma: { Desenho_metal: 62 }, cotas: "largura 92,7, alto 227,3, alcance 176, da base ao bico 140,5, base 50, comando a 67,7 do centro e a 60,5 de altura (mm)", v: { Largura: 0.0927, Altura: 0.2273, Profundidade: 0.176 } },
    "00484806": { pag: 33, forma: { Desenho_metal: 63 }, cotas: "largura 260, alto 197, alcance 176, saída a 117, do centro ao bico 140,5, entre centros 210, comando 73,2 (mm)", v: { Largura: 0.26, Altura: 0.197, Profundidade: 0.176 } },
    "00504106": { pag: 33, forma: { Desenho_metal: 64 }, cotas: "largura 97,3, alto 83,8, da parede à ponta 212, até a saída 201,1, canopla 59,2, comando a 67,7 do centro (mm)", v: { Largura: 0.0973, Altura: 0.0838, Profundidade: 0.212 } },
    "00499206": { pag: 33, forma: { Desenho_metal: 65 }, cotas: "largura 260, entre centros 200, comando 60, da parede à ponta 230,7, bico desce 52 (mm)", v: { Largura: 0.26, Profundidade: 0.2307 }, falta: { Altura: "o desenho não cota a altura total" } },
    "00498606": { pag: 33, forma: { Desenho_metal: 66 }, cotas: "largura 234,5, alto 72,7, fundo 78, base quadrada 50, o do meio recuado 28, entre centros 185 (mm)", v: { Largura: 0.2345, Altura: 0.0727, Profundidade: 0.078 } },
    "00487409": { pag: 34, forma: { Desenho_metal: 67 }, cotas: "largura 92,7, alto 227,3, alcance 176, base 50, comando a 67,7 do centro (mm)", v: { Largura: 0.0927, Altura: 0.2273, Profundidade: 0.176 } },
    "00487426": { pag: 34, forma: { Desenho_metal: 68 }, cotas: "largura 92,7, alto 227,3, alcance 176, base 50, comando a 67,7 do centro (mm)", v: { Largura: 0.0927, Altura: 0.2273, Profundidade: 0.176 } },
    "00504109": { pag: 34, forma: { Desenho_metal: 69 }, cotas: "largura 97,3, alto 83,8, da parede à ponta 212, até a saída 201,1, canopla 59,2, comando a 67,7 do centro (mm)", v: { Largura: 0.0973, Altura: 0.0838, Profundidade: 0.212 } },
    "00504126": { pag: 34, forma: { Desenho_metal: 70 }, cotas: "largura 97,3, alto 83,8, da parede à ponta 212, até a saída 201,1, canopla 59,2, comando a 67,7 do centro (mm)", v: { Largura: 0.0973, Altura: 0.0838, Profundidade: 0.212 } },
    /* lote 25: Square (pág. 19), Square Edge (20) e Square Cross (21). Onde a falta vem com valor em v, o valor é o cotado mais próximo e segue a conferir */
    "00428506": { pag: 19, forma: { Desenho_metal: 71 }, cotas: "alto 283, saída a 213, do centro ao bico 153, alavanca até 112, base 63 x 41 (mm)", v: { Altura: 0.283 }, falta: { Largura: "o desenho não cota até a ponta da alavanca", Profundidade: "o desenho cota só do centro ao bico" } },
    "00348406": { pag: 19, forma: { Desenho_metal: 72 }, cotas: "largura 346,3, alto 263, alcance 173,4, saída a 170, do centro ao bico 143, entre centros 210, comando 69,7 (mm)", v: { Largura: 0.3463, Altura: 0.263, Profundidade: 0.1734 } },
    "00471706": { pag: 19, forma: { Desenho_metal: 73 }, cotas: "largura 323, alto 68, fundo 78, base quadrada 50, o do meio recuado 28, entre centros 185 (mm)", v: { Largura: 0.323, Altura: 0.068, Profundidade: 0.078 } },
    "00578606": { pag: 20, forma: { Desenho_metal: 74 }, cotas: "saída a 178, do centro ao bico 143, base 51,7, bica do misturador da linha 263 (mm)", v: { Altura: 0.263 }, falta: { Altura: "o desenho da torneira não cota o total; vale o da bica do misturador da linha", Largura: "o desenho não cota até a ponta da alavanca", Profundidade: "o desenho cota só do centro ao bico" } },
    "00578706": { pag: 20, forma: { Desenho_metal: 75 }, cotas: "largura 334, alto 105,4, da parede à ponta 250,5, até a saída 245,2, canopla 58,4, bico desce 76,2 (mm)", v: { Largura: 0.334, Altura: 0.1054, Profundidade: 0.2505 } },
    "00578206": { pag: 20, forma: { Desenho_metal: 76 }, cotas: "largura 349,8, alto 263, alcance 173,4, saída a 170, do centro ao bico 143, entre centros 208,5, comando 83,4 (mm)", v: { Largura: 0.3498, Altura: 0.263, Profundidade: 0.1734 } },
    "00581006": { pag: 20, forma: { Desenho_metal: 77 }, cotas: "largura 324,2, alto 95,1, fundo 78, base 50, o do meio recuado 28, entre centros 185 (mm)", v: { Largura: 0.3242, Altura: 0.0951, Profundidade: 0.078 } },
    "00578306": { pag: 20, forma: { Desenho_metal: 78 }, cotas: "alto 101,2, da parede à ponta 243, até a saída 237,8, canopla 72 x 50, bico desce 76,2 (mm)", v: { Altura: 0.1012, Profundidade: 0.243 }, falta: { Largura: "o desenho não cota até a ponta da alavanca" } },
    "00456706": { pag: 21, forma: { Desenho_metal: 79 }, cotas: "largura 98,5, alto 282, saída a 211, do centro ao bico 153, base 63 x 41, cruzeta a 67 do centro (mm)", v: { Largura: 0.0985, Altura: 0.282 }, falta: { Profundidade: "o desenho cota só do centro ao bico" } },
    "00456906": { pag: 21, forma: { Desenho_metal: 80 }, cotas: "largura 268, alto 105, da parede à ponta 247, até a saída 242, canopla 58, bico desce 76, entre centros 200 (mm)", v: { Largura: 0.268, Altura: 0.105, Profundidade: 0.247 } },
    "00456606": { pag: 21, forma: { Desenho_metal: 81 }, cotas: "largura 278, alto 263, saída a 192, do centro ao bico 153,2, entre centros 210, comando 88, cruzeta 68 (mm)", v: { Largura: 0.278, Altura: 0.263 }, falta: { Profundidade: "o desenho cota só do centro ao bico" } },
    "00476506": { pag: 21, forma: { Desenho_metal: 82 }, cotas: "largura 253, alto 87,2, fundo 96, cruzeta 68, base quadrada 50, o do meio recuado 28, entre centros 185 (mm)", v: { Largura: 0.253, Altura: 0.0872, Profundidade: 0.096 } },
    "00456806": { pag: 21, forma: { Desenho_metal: 83 }, cotas: "alto 101, até a saída 238, canopla 72 x 50, bico desce 76 (mm)", v: { Altura: 0.101, Profundidade: 0.238 }, falta: { Profundidade: "o desenho cota até a saída (238), não até a ponta", Largura: "o desenho não cota até a ponta da cruzeta" } },
    /* lote 26: Epic (pág. 22), Kira (23) e Priori (24) */
    "00614106": { pag: 22, forma: { Desenho_metal: 84 }, cotas: "largura 51, alto 219, alcance 170,2, saída a 163,5, da base ao bico 124,7 (mm)", v: { Largura: 0.051, Altura: 0.219, Profundidade: 0.1702 } },
    "00614006": { pag: 22, forma: { Desenho_metal: 85 }, cotas: "largura 94,2, alto 60,5, da parede à ponta 237,1, até a saída 222,7, canopla 60,5, alavanca a 63,9 do centro (mm)", v: { Largura: 0.0942, Altura: 0.0605, Profundidade: 0.2371 } },
    "00614206": { pag: 22, forma: { Desenho_metal: 86 }, cotas: "largura 314,5, alto 79, fundo 83, base 55, o do meio recuado 28, entre centros 185 (mm)", v: { Largura: 0.3145, Altura: 0.079, Profundidade: 0.083 } },
    "00575606": { pag: 23, forma: { Desenho_metal: 87 }, cotas: "largura 50,3, alto 279,3, alcance 168,4, saída a 229,4, do centro ao bico 134,2 (mm)", v: { Largura: 0.0503, Altura: 0.2793, Profundidade: 0.1684 } },
    "00575306": { pag: 23, forma: { Desenho_metal: 88 }, cotas: "largura 50,3, alto 147,3, alcance 168,4, saída a 97,3, do centro ao bico 134,2 (mm)", v: { Largura: 0.0503, Altura: 0.1473, Profundidade: 0.1684 } },
    "00575806": { pag: 23, forma: { Desenho_metal: 89 }, cotas: "largura 334, comando 63,6, entre centros 200, base 50,5, bica da torneira de mesa da linha: alto 119,5, alcance 168,4 (mm)", v: { Largura: 0.334, Altura: 0.1195, Profundidade: 0.1684 }, falta: { Altura: "o desenho do misturador não cota a bica; vale a da torneira de mesa da linha", Profundidade: "o desenho do misturador não cota a bica; vale o alcance da torneira de mesa da linha" } },
    "00576006": { pag: 23, forma: { Desenho_metal: 90 }, cotas: "largura 319, alto 63,2, fundo 78,5, base quadrada 50,5, o do meio recuado 28, entre centros 185 (mm)", v: { Largura: 0.319, Altura: 0.0632, Profundidade: 0.0785 } },
    "00575906": { pag: 23, forma: { Desenho_metal: 91 }, cotas: "largura 359,9, da parede à ponta 239,3, entre centros 194, canopla 60,5 (mm)", v: { Largura: 0.3599, Altura: 0.0605, Profundidade: 0.2393 }, falta: { Altura: "o desenho não cota; vale a canopla da torneira de parede da linha" } },
    "00575706": { pag: 23, forma: { Desenho_metal: 92 }, cotas: "largura 83,3, alto 60,5, da parede à ponta 238,7, até a saída 223,2, alavanca de 100 a 53 do centro (mm)", v: { Largura: 0.0833, Altura: 0.0605, Profundidade: 0.2387 } },
    "00551906": { pag: 24, forma: { Desenho_metal: 93 }, cotas: "largura 64, alto 172, fundo 176, da base ao bico 114, saída a 103 (mm)", v: { Largura: 0.064, Altura: 0.172, Profundidade: 0.176 } },
    "00551806": { pag: 24, forma: { Desenho_metal: 94 }, cotas: "largura 262, alto 154, alcance 142, saída a 104, do centro ao bico 114, entre centros 210, comando 95 (mm)", v: { Largura: 0.262, Altura: 0.154, Profundidade: 0.142 } },
    "00552106": { pag: 24, forma: { Desenho_metal: 95 }, cotas: "largura 60, alto 87, da parede à ponta 234, até a saída 205, canopla 60 (mm)", v: { Largura: 0.06, Altura: 0.087, Profundidade: 0.234 } },
    "00552206": { pag: 24, forma: { Desenho_metal: 96 }, cotas: "largura 253, alto 100, da parede à ponta 213, até a saída 205, canopla 60, comando desce 70, entre centros 194 (mm)", v: { Largura: 0.253, Altura: 0.1, Profundidade: 0.213 } },
    "00552406": { pag: 24, forma: { Desenho_metal: 97 }, cotas: "largura 237, alto 94, fundo 127, base 52, o do meio recuado 29, alavanca 72, entre centros 185 (mm)", v: { Largura: 0.237, Altura: 0.094, Profundidade: 0.127 }, falta: { Profundidade: "soma da alavanca, do recuo e de meia base; a base do meio não está cotada" } },
    /* lote 27: Provence (pág. 25), Astor (26) e Match (27) */
    "00535106": { pag: 25, forma: { Desenho_metal: 98 }, cotas: "largura 53, alto 199, alcance 168, da base ao bico 128, saída a 83, alavanca 90 (mm)", v: { Largura: 0.053, Altura: 0.199, Profundidade: 0.168 } },
    "00534806": { pag: 25, forma: { Desenho_metal: 99 }, cotas: "largura 352, alto 288, alcance 189, saída a 182, do centro ao bico 148, entre centros 210, comando 123 (mm)", v: { Largura: 0.352, Altura: 0.288, Profundidade: 0.189 } },
    "00534906": { pag: 25, forma: { Desenho_metal: 100 }, cotas: "largura 336, da parede à ponta 253, até a saída 238, entre centros 194, comando até 137 (mm)", v: { Largura: 0.336, Profundidade: 0.253 }, falta: { Altura: "o desenho não cota a altura total" } },
    "00535206": { pag: 25, forma: { Desenho_metal: 101 }, cotas: "largura 52, alto 109, da parede à ponta 251, até a saída 236, bico desce 76 (mm)", v: { Largura: 0.052, Altura: 0.109, Profundidade: 0.251 } },
    "00538506": { pag: 25, forma: { Desenho_metal: 102 }, cotas: "largura 327, alto 122,9, fundo 81, base 53, o do meio recuado 28, entre centros 185 (mm)", v: { Largura: 0.327, Altura: 0.1229, Profundidade: 0.081 } },
    "00655306": { pag: 26, forma: { Desenho_metal: 103 }, cotas: "largura 92, alto 60, da parede à ponta 240, até a saída 220, canopla 60, comando a 84 da parede (mm)", v: { Largura: 0.092, Altura: 0.06, Profundidade: 0.24 } },
    "00657906": { pag: 26, forma: { Desenho_metal: 104 }, cotas: "largura 60, alto 267, saída a 232, do centro ao bico 129, base 60, alcance da torneira de mesa da linha 178 (mm)", v: { Largura: 0.06, Altura: 0.267, Profundidade: 0.178 }, falta: { Profundidade: "o desenho da bica alta não cota o total; vale o da torneira de mesa da linha" } },
    "00655906": { pag: 26, forma: { Desenho_metal: 105 }, cotas: "largura 60, alto 117, alcance 178, saída a 81, base 60 (mm)", v: { Largura: 0.06, Altura: 0.117, Profundidade: 0.178 } },
    "00655206": { pag: 26, forma: { Desenho_metal: 106 }, cotas: "largura 258, alto 69, alcance 168, do centro ao bico 135, entre centros 200, comando 58 (mm)", v: { Largura: 0.258, Altura: 0.069, Profundidade: 0.168 } },
    "00646706": { pag: 26, forma: { Desenho_metal: 107 }, cotas: "largura 244, alto 35, fundo 83, comando 55, o do meio recuado 28, entre centros 185 (mm)", v: { Largura: 0.244, Altura: 0.035, Profundidade: 0.083 } },
    "00641906": { pag: 27, forma: { Desenho_metal: 108 }, cotas: "largura 99, alto 252, alcance 175, do centro ao bico 141, comando a 74 do centro, base 50 (mm)", v: { Largura: 0.099, Altura: 0.252, Profundidade: 0.175 } },
    "00638206": { pag: 27, forma: { Desenho_metal: 109 }, cotas: "largura 251,3, alto 251,9, saída a 172,3, do centro ao bico 140,5, entre centros 200, comando 47,8, alcance da torneira da linha 175 (mm)", v: { Largura: 0.2513, Altura: 0.2519, Profundidade: 0.175 }, falta: { Profundidade: "o desenho do misturador não cota o total; vale o da torneira da linha" } },
    "00642006": { pag: 27, forma: { Desenho_metal: 110 }, cotas: "largura 103,5, alto 84, da parede à ponta 238, até a saída 226, canopla 59, comando a 74 do centro (mm)", v: { Largura: 0.1035, Altura: 0.084, Profundidade: 0.238 } },
    "00643006": { pag: 27, forma: { Desenho_metal: 111 }, cotas: "largura 235,1, alto 47,8, fundo 79,3, base quadrada 51,3, o do meio recuado 28, entre centros 185 (mm)", v: { Largura: 0.2351, Altura: 0.0478, Profundidade: 0.0793 } },
    /* lote 28: Adhara (pág. 28), Stillo (29) e Stillo Colors (30) */
    "00459606": { pag: 28, forma: { Desenho_metal: 112 }, cotas: "largura 164, alto 271, saída a 180, do centro ao bico 145, comando a 105 do centro, cruzeta 66, total do misturador da linha 185 (mm)", v: { Largura: 0.164, Altura: 0.271, Profundidade: 0.185 }, falta: { Profundidade: "o desenho da torneira não cota o total; vale o do misturador da linha" } },
    "00458606": { pag: 28, forma: { Desenho_metal: 113 }, cotas: "largura 276, alto 279, alcance 185, saída a 188, do centro ao bico 145, entre centros 210, comando 90 (mm)", v: { Largura: 0.276, Altura: 0.279, Profundidade: 0.185 } },
    "00459706": { pag: 28, forma: { Desenho_metal: 114 }, cotas: "largura 164, alto 109, da parede à ponta 258, comando a 105 do centro e a 105 da parede, cruzeta 66, bico desce 76 (mm)", v: { Largura: 0.164, Altura: 0.109, Profundidade: 0.258 } },
    "00458506": { pag: 28, forma: { Desenho_metal: 115 }, cotas: "largura 256, alto 112, da parede à ponta 245, até a saída 233, entre centros 190, cruzeta 66 (mm)", v: { Largura: 0.256, Altura: 0.112, Profundidade: 0.245 } },
    "00476706": { pag: 28, forma: { Desenho_metal: 116 }, cotas: "largura 251, alto 89,5, fundo 94, cruzeta 66, o do meio recuado 28, entre centros 185 (mm)", v: { Largura: 0.251, Altura: 0.0895, Profundidade: 0.094 } },
    "00510906": { pag: 29, forma: { Desenho_metal: 117 }, cotas: "largura 80, alto 323, alcance 177, saída a 302, do centro ao bico 141, base 50 (mm)", v: { Largura: 0.08, Altura: 0.323, Profundidade: 0.177 } },
    "00483606": { pag: 29, forma: { Desenho_metal: 118 }, cotas: "largura 80, alto 199, alcance 177, saída a 177, do centro ao bico 141, base 50 (mm)", v: { Largura: 0.08, Altura: 0.199, Profundidade: 0.177 } },
    "00511106": { pag: 29, forma: { Desenho_metal: 119 }, cotas: "largura 97, alto 85, da parede à ponta 216, até a saída 195, canopla 59 (mm)", v: { Largura: 0.097, Altura: 0.085, Profundidade: 0.216 } },
    "00539606": { pag: 29, forma: { Desenho_metal: 120 }, cotas: "largura 310, alto 81, da parede à ponta 242, até a saída 233, entre centros 194, canopla 60, bico desce 51 (mm)", v: { Largura: 0.31, Altura: 0.081, Profundidade: 0.242 } },
    "00538406": { pag: 29, forma: { Desenho_metal: 121 }, cotas: "largura 326, alto 197, alcance 176, saída a 117, do centro ao bico 141, base 50, comando 67 (mm)", v: { Largura: 0.326, Altura: 0.197, Profundidade: 0.176 } },
    "00539706": { pag: 29, forma: { Desenho_metal: 122 }, cotas: "largura 300,2, alto 71,7, fundo 78, base 50, o do meio recuado 28, entre centros 185 (mm)", v: { Largura: 0.3002, Altura: 0.0717, Profundidade: 0.078 } },
    "00510926": { pag: 30, forma: { Desenho_metal: 123 }, cotas: "largura 80, alto 323, alcance 177, saída a 302, base 50 (mm)", v: { Largura: 0.08, Altura: 0.323, Profundidade: 0.177 } },
    "00510909": { pag: 30, forma: { Desenho_metal: 124 }, cotas: "largura 80, alto 323, alcance 177, saída a 302, base 50 (mm)", v: { Largura: 0.08, Altura: 0.323, Profundidade: 0.177 } },
    "00483626": { pag: 30, forma: { Desenho_metal: 125 }, cotas: "largura 80, alto 199, alcance 177, saída a 177, base 50 (mm)", v: { Largura: 0.08, Altura: 0.199, Profundidade: 0.177 } },
    "00483609": { pag: 30, forma: { Desenho_metal: 126 }, cotas: "largura 80, alto 199, alcance 177, saída a 177, base 50 (mm)", v: { Largura: 0.08, Altura: 0.199, Profundidade: 0.177 } },
    "00511126": { pag: 30, forma: { Desenho_metal: 127 }, cotas: "largura 97, alto 85, da parede à ponta 216, até a saída 195, canopla 59 (mm)", v: { Largura: 0.097, Altura: 0.085, Profundidade: 0.216 } },
    "00511109": { pag: 30, forma: { Desenho_metal: 128 }, cotas: "largura 97, alto 85, da parede à ponta 216, até a saída 195, canopla 59 (mm)", v: { Largura: 0.097, Altura: 0.085, Profundidade: 0.216 } },
    /* lote 29: Uno monobloco (pág. 38) e Triplus 5 L/min (pág. 47, o mesmo desenho do Triplus da pág. 37) */
    "00416506": { pag: 38, forma: { Desenho_metal: 129 }, cotas: "largura 137, alto 283, alcance 184, saída a 206, do centro ao bico 147, base 55, alavanca até 109 (mm)", v: { Largura: 0.137, Altura: 0.283, Profundidade: 0.184 } },
    "00605306": { pag: 47, forma: { Desenho_metal: 49 }, cotas: "largura 99 (74 do eixo ao volante + 50 / 2), alto 200,3, do eixo à saída 128 (mm)", v: { Largura: 0.099, Altura: 0.2003 }, falta: { Profundidade: "o desenho cota 128 mm do eixo à saída, não o total" } },
    "00605406": { pag: 47, forma: { Desenho_metal: 50 }, cotas: "largura 271, alto 182,8, do eixo à saída 128 (mm)", v: { Largura: 0.271, Altura: 0.1828 }, falta: { Profundidade: "o desenho cota 128 mm do eixo à saída, não o total" } },
    "00605606": { pag: 47, forma: { Desenho_metal: 51 }, cotas: "largura 260 (entre centros 200 + volante 60), da parede à saída 242 (mm)", v: { Largura: 0.26, Profundidade: 0.242 }, falta: { Altura: "o desenho cota a queda da saída (52 mm), não o alto total" } },
    /* lote 30: cozinha Itapema Bella, Delicatta e Riva (págs. 100 a 102) */
    "00164060": { pag: 100, forma: { Desenho_metal: 130 }, cotas: "largura 94 (72 do eixo ao volante + 44 / 2), alto 284, saída a 207, do eixo à saída 147, profundidade 178 (mm)", v: { Largura: 0.094, Altura: 0.284, Profundidade: 0.178 } },
    "00163960": { pag: 100, forma: { Desenho_metal: 131 }, cotas: "largura 89 (62,5 do eixo ao volante + 53 / 2), alto 255, saída a 152, da parede à ponta 194,5 (mm)", v: { Largura: 0.089, Altura: 0.255, Profundidade: 0.1945 } },
    "00164360": { pag: 100, forma: { Desenho_metal: 132 }, cotas: "largura 258, alto 268, saída a 191,2, do eixo à saída 147, profundidade 185 (mm)", v: { Largura: 0.258, Altura: 0.268, Profundidade: 0.185 } },
    "00164160": { pag: 100, forma: { Desenho_metal: 133 }, cotas: "largura 252, alto 255 (229 + 52 / 2), da parede à ponta 248 (mm)", v: { Largura: 0.252, Altura: 0.255, Profundidade: 0.248 }, nota: "altura = 229 (eixo da água ao topo) + metade da canopla Ø 52" },
    "00207860": { pag: 100, forma: { Desenho_metal: 134 }, cotas: "largura 247, alto 128, do eixo do cano à saída 205, da parede à ponta 308 (mm)", v: { Largura: 0.247, Altura: 0.128, Profundidade: 0.308 } },
    "00199260": { pag: 100, forma: { Desenho_metal: 135 }, cotas: "largura 90 (64 do eixo ao volante + 52 / 2), alto 130 (104 + 52 / 2), da parede à ponta 267 (mm)", v: { Largura: 0.09, Altura: 0.13, Profundidade: 0.267 }, nota: "somas do eixo da água com metade da canopla Ø 52" },
    "00111506": { pag: 101, forma: { Desenho_metal: 136 }, cotas: "largura 110, alto 283,8, saída a 206,9, do eixo à saída 147, profundidade 184,1 (mm)", v: { Largura: 0.11, Altura: 0.2838, Profundidade: 0.1841 } },
    "00111406": { pag: 101, forma: { Desenho_metal: 137 }, cotas: "largura 101, alto 255,3 (229 + 52,6 / 2), saída a 152, da parede à ponta 195 (mm)", v: { Largura: 0.101, Altura: 0.2553, Profundidade: 0.195 }, nota: "altura = 229 (eixo da água ao topo) + metade da canopla Ø 52,6" },
    "00232506": { pag: 101, forma: { Desenho_metal: 138 }, cotas: "largura 258, alto 268, saída a 191, do eixo à saída 146,8, profundidade 185,2 (mm)", v: { Largura: 0.258, Altura: 0.268, Profundidade: 0.1852 } },
    "00217406": { pag: 101, forma: { Desenho_metal: 139 }, cotas: "largura 256, alto 257,2 (229 + 56,3 / 2), da parede à ponta 227,6 (mm)", v: { Largura: 0.256, Altura: 0.2572, Profundidade: 0.2276 }, nota: "altura = 229 (eixo da água ao topo) + metade da cruzeta Ø 56,3" },
    "00489606": { pag: 102, forma: { Desenho_metal: 140 }, cotas: "largura 94 (72 do eixo ao volante + 44 / 2), alto 284, saída a 207, profundidade 178 (156 + 44 / 2) (mm)", v: { Largura: 0.094, Altura: 0.284, Profundidade: 0.178 }, nota: "profundidade = 156 (eixo à ponta) + metade da base Ø 44" },
    "00489706": { pag: 102, forma: { Desenho_metal: 141 }, cotas: "alto 255,5 (229 + 53 / 2), saída a 152, da parede à ponta 206 (50 + 156) (mm)", v: { Altura: 0.2555, Profundidade: 0.206 }, falta: { Largura: "o desenho cota o volante Ø 38, não a largura total" } },
    "00489806": { pag: 102, forma: { Desenho_metal: 142 }, cotas: "largura 258, alto 268, saída a 191, do eixo à saída 147, profundidade 185 (mm)", v: { Largura: 0.258, Altura: 0.268, Profundidade: 0.185 } },
    "00490106": { pag: 102, forma: { Desenho_metal: 143 }, cotas: "largura 252 (entre centros 200 + canopla 52), alto 255 (229 + 52 / 2), da parede à ponta 238 (82 + 156) (mm)", v: { Largura: 0.252, Altura: 0.255, Profundidade: 0.238 } },
    /* lote 31: cozinha DocolVitta (pág. 99), DocolInova (103) e Trio (104) */
    "00539306": { pag: 99, forma: { Desenho_metal: 144 }, cotas: "largura 121, alto 282, saída a 189, do eixo à saída 153, volante até 150, profundidade 179 (153 + 52 / 2) (mm)", v: { Largura: 0.121, Altura: 0.282, Profundidade: 0.179 }, falta: { Profundidade: "o desenho cota o alcance até a saída, não o total" } },
    "00539206": { pag: 99, forma: { Desenho_metal: 145 }, cotas: "da parede à ponta 201, saída a 136, do eixo à saída 153, alavanca até 98, alto 255 (229 + 52 / 2) (mm)", v: { Altura: 0.255, Profundidade: 0.201 }, falta: { Largura: "o desenho não cota a largura", Altura: "o desenho da torneira não cota o topo da bica; vale o do misturador de parede da linha" } },
    "00539506": { pag: 99, forma: { Desenho_metal: 146 }, cotas: "largura 298, alto 261, saída a 169, do eixo à saída 153, profundidade 189 (163 + 52 / 2) (mm)", v: { Largura: 0.298, Altura: 0.261, Profundidade: 0.189 }, nota: "profundidade = 163 (eixo à ponta) + metade da base Ø 52" },
    "00539406": { pag: 99, forma: { Desenho_metal: 147 }, cotas: "largura 298, alto 255 (229 + 52 / 2), da parede à ponta 245 (82 + 163) (mm)", v: { Largura: 0.298, Altura: 0.255, Profundidade: 0.245 }, nota: "altura = 229 (eixo da água ao topo) + metade da canopla Ø 52" },
    "00619706": { pag: 103, forma: { Desenho_metal: 148 }, cotas: "largura 98 (73 do eixo ao volante + 50 / 2), alto 282, saída a 205, do eixo à saída 147, profundidade 181 (mm)", v: { Largura: 0.098, Altura: 0.282, Profundidade: 0.181 } },
    "00619806": { pag: 103, forma: { Desenho_metal: 149 }, cotas: "largura 86 (61 do eixo ao volante + 50 / 2), alto 254 (229 + 50 / 2), da parede à ponta 192 (mm)", v: { Largura: 0.086, Altura: 0.254, Profundidade: 0.192 }, nota: "somas do eixo da água com metade da canopla Ø 50" },
    "00619306": { pag: 103, forma: { Desenho_metal: 150 }, cotas: "largura 250 (entre centros 200 + base 50), alto 263, saída a 186, profundidade 181 (mm)", v: { Largura: 0.25, Altura: 0.263, Profundidade: 0.181 } },
    "00619606": { pag: 103, forma: { Desenho_metal: 151 }, cotas: "largura 252, alto 255 (229 + 52 / 2), da parede à ponta 228 (72 + 156) (mm)", v: { Largura: 0.252, Altura: 0.255, Profundidade: 0.228 }, nota: "altura = 229 (eixo da água ao topo) + metade da canopla Ø 52" },
    "00512206": { pag: 104, forma: { Desenho_metal: 152 }, cotas: "largura 98 (73 do eixo ao volante + 50 / 2), alto 282, saída a 205, profundidade 181 (156 + 50 / 2) (mm)", v: { Largura: 0.098, Altura: 0.282, Profundidade: 0.181 }, nota: "profundidade = 156 (eixo à ponta) + metade da base Ø 50" },
    "00512306": { pag: 104, forma: { Desenho_metal: 153 }, cotas: "largura 94 (68 do eixo ao volante + 52 / 2), alto 255 (229 + 52 / 2), da parede à ponta 207 (mm)", v: { Largura: 0.094, Altura: 0.255, Profundidade: 0.207 }, nota: "somas do eixo da água com metade da canopla Ø 52" },
    "00512406": { pag: 104, forma: { Desenho_metal: 154 }, cotas: "largura 248, alto 263, saída a 186, profundidade 181 (mm)", v: { Largura: 0.248, Altura: 0.263, Profundidade: 0.181 } },
    "00512506": { pag: 104, forma: { Desenho_metal: 155 }, cotas: "largura 252 (entre centros 200 + canopla 52), alto 255 (229 + 52 / 2), da parede à ponta 239 (mm)", v: { Largura: 0.252, Altura: 0.255, Profundidade: 0.239 } },
    /* lote 32: cozinha Street (pág. 97), Triplus (98 e 107, mesmo desenho) e Uno (95) */
    "00590306": { pag: 97, forma: { Desenho_metal: 156 }, cotas: "largura 95 (73 do eixo ao volante + 44 / 2), alto 283,7, saída a 192, profundidade 182 (mm)", v: { Largura: 0.095, Altura: 0.2837, Profundidade: 0.182 } },
    "00590706": { pag: 97, forma: { Desenho_metal: 157 }, cotas: "largura 89,3 (63 do eixo ao volante + 52,6 / 2), alto 255, saída a 137, da parede à ponta 201 (mm)", v: { Largura: 0.0893, Altura: 0.255, Profundidade: 0.201 }, nota: "largura = 63 (eixo da água ao volante) + metade da canopla Ø 52,6" },
    "00589806": { pag: 97, forma: { Desenho_metal: 158 }, cotas: "largura 258, alto 268, do eixo à saída 153, profundidade 191 (mm)", v: { Largura: 0.258, Altura: 0.268, Profundidade: 0.191 } },
    "00590606": { pag: 97, forma: { Desenho_metal: 159 }, cotas: "largura 252, alto 255, saída a 137, da parede à ponta 234 (mm)", v: { Largura: 0.252, Altura: 0.255, Profundidade: 0.234 } },
    "00489506": { pag: 98, forma: { Desenho_metal: 160 }, cotas: "largura 99 (74 do eixo ao volante + 50 / 2), alto 282, saída a 190, profundidade 178 (153 + 50 / 2) (mm)", v: { Largura: 0.099, Altura: 0.282, Profundidade: 0.178 }, falta: { Profundidade: "o desenho cota o alcance até a saída; vale a soma sem a ponta do arejador" } },
    "00489906": { pag: 98, forma: { Desenho_metal: 161 }, cotas: "largura 95 (69 do eixo ao volante + 52 / 2), alto 255 (229 + 52 / 2), saída a 137, da parede à ponta 198 (mm)", v: { Largura: 0.095, Altura: 0.255, Profundidade: 0.198 }, nota: "somas do eixo da água com metade da canopla Ø 52" },
    "00490206": { pag: 98, forma: { Desenho_metal: 162 }, cotas: "largura 250 (entre centros 200 + base 50), alto 263, saída a 171, profundidade 178 (153 + 50 / 2) (mm)", v: { Largura: 0.25, Altura: 0.263, Profundidade: 0.178 }, falta: { Profundidade: "o desenho cota o alcance até a saída; vale a soma sem a ponta do arejador" } },
    "00490406": { pag: 98, forma: { Desenho_metal: 163 }, cotas: "largura 252 (entre centros 200 + canopla 52), alto 255 (229 + 52 / 2), saída a 137, da parede à saída 235 (82 + 153) (mm)", v: { Largura: 0.252, Altura: 0.255, Profundidade: 0.235 }, falta: { Profundidade: "o desenho cota o alcance até a saída; vale a soma sem a ponta do arejador" } },
    "00605806": { pag: 107, forma: { Desenho_metal: 160 }, cotas: "largura 99 (74 do eixo ao volante + 50 / 2), alto 282, saída a 190, profundidade 178 (153 + 50 / 2) (mm)", v: { Largura: 0.099, Altura: 0.282, Profundidade: 0.178 }, falta: { Profundidade: "o desenho cota o alcance até a saída; vale a soma sem a ponta do arejador" } },
    "00606106": { pag: 107, forma: { Desenho_metal: 161 }, cotas: "largura 95 (69 do eixo ao volante + 52 / 2), alto 255 (229 + 52 / 2), saída a 137, da parede à ponta 198 (mm)", v: { Largura: 0.095, Altura: 0.255, Profundidade: 0.198 }, nota: "somas do eixo da água com metade da canopla Ø 52" },
    "00605906": { pag: 107, forma: { Desenho_metal: 162 }, cotas: "largura 250 (entre centros 200 + base 50), alto 263, saída a 171, profundidade 178 (153 + 50 / 2) (mm)", v: { Largura: 0.25, Altura: 0.263, Profundidade: 0.178 }, falta: { Profundidade: "o desenho cota o alcance até a saída; vale a soma sem a ponta do arejador" } },
    "00606306": { pag: 107, forma: { Desenho_metal: 163 }, cotas: "largura 252 (entre centros 200 + canopla 52), alto 255 (229 + 52 / 2), saída a 137, da parede à saída 235 (82 + 153) (mm)", v: { Largura: 0.252, Altura: 0.255, Profundidade: 0.235 }, falta: { Profundidade: "o desenho cota o alcance até a saída; vale a soma sem a ponta do arejador" } },
    "00524906": { pag: 95, forma: { Desenho_metal: 164 }, cotas: "largura 92 (66 do eixo ao volante + 52 / 2), alto 282, saída a 190, alavanca até 111, profundidade 179 (153 + 52 / 2) (mm)", v: { Largura: 0.092, Altura: 0.282, Profundidade: 0.179 }, falta: { Profundidade: "o desenho cota o alcance até a saída; vale a soma sem a ponta do arejador" } },
    "00524806": { pag: 95, forma: { Desenho_metal: 165 }, cotas: "largura 82 (56 do eixo ao volante + 52 / 2), alto 255 (229 + 52 / 2), saída a 137, da parede à ponta 199 (mm)", v: { Largura: 0.082, Altura: 0.255, Profundidade: 0.199 }, nota: "somas do eixo da água com metade da canopla Ø 52" },
    "00525206": { pag: 95, forma: { Desenho_metal: 166 }, cotas: "largura 252 (entre centros 200 + base 52), alto 263, saída a 171, profundidade 188 (162 + 52 / 2) (mm)", v: { Largura: 0.252, Altura: 0.263, Profundidade: 0.188 } },
    "00525106": { pag: 95, forma: { Desenho_metal: 167 }, cotas: "largura 252, alto 254,5 (228,5 + 52 / 2), saída a 137, da parede à ponta 244,5 (82,5 + 162) (mm)", v: { Largura: 0.252, Altura: 0.2545, Profundidade: 0.2445 }, nota: "altura = 228,5 (eixo da água ao topo) + metade da canopla Ø 52" },
    /* lote 33: cozinha DocolCity (pág. 94), Degusto (92), Áttica (93), Lóggica (96) e Monet (106) */
    "00567306": { pag: 94, forma: { Desenho_metal: 168 }, cotas: "alto 289, saída a 171, profundidade 191 (166 + 50 / 2) (mm)", v: { Altura: 0.289, Profundidade: 0.191 }, falta: { Largura: "o desenho não cota a largura total", Profundidade: "o desenho cota o alcance até a saída; vale a soma sem a ponta do arejador" } },
    "00567406": { pag: 94, forma: { Desenho_metal: 169 }, cotas: "alto 276 (246 + 60 / 2), saída a 127, da parede à saída 221 (mm)", v: { Altura: 0.276, Profundidade: 0.221 }, falta: { Largura: "o desenho não cota a largura total", Profundidade: "o desenho cota da parede até a saída; falta a ponta do arejador" } },
    "00566906": { pag: 94, forma: { Desenho_metal: 170 }, cotas: "largura 252 (entre centros 202 + base 50), alto 289, saída a 170, profundidade 191 (166 + 50 / 2) (mm)", v: { Largura: 0.252, Altura: 0.289, Profundidade: 0.191 }, falta: { Profundidade: "o desenho cota o alcance até a saída; vale a soma sem a ponta do arejador" } },
    "00390406": { pag: 92, forma: { Desenho_metal: 171 }, cotas: "largura 100, alto 343, saída a 213, profundidade 250,5 (223 + 55 / 2) (mm)", v: { Largura: 0.1, Altura: 0.343, Profundidade: 0.2505 }, nota: "profundidade = 223 (eixo à ponta) + metade da base 55" },
    "00390306": { pag: 92, forma: { Desenho_metal: 172 }, cotas: "alto 309, saída a 165, do eixo ao topo 294, da parede à ponta 262 (mm)", v: { Altura: 0.309, Profundidade: 0.262 }, falta: { Largura: "o desenho não cota a largura total" } },
    "00382706": { pag: 92, forma: { Desenho_metal: 173 }, cotas: "largura 261, alto 346, saída a 216, profundidade 240,5 (213 + 55 / 2) (mm)", v: { Largura: 0.261, Altura: 0.346, Profundidade: 0.2405 }, falta: { Profundidade: "o desenho cota o alcance até a saída; vale a soma sem a ponta do arejador" } },
    "00390206": { pag: 92, forma: { Desenho_metal: 174 }, cotas: "largura 261, alto 320 (294 + 52 / 2), saída a 165, da parede à ponta 301 (mm)", v: { Largura: 0.261, Altura: 0.32, Profundidade: 0.301 }, falta: { Altura: "o desenho do misturador não cota o topo; vale o da torneira de parede da linha" } },
    "00400806": { pag: 92, forma: { Desenho_metal: 174 }, cotas: "largura 261, alto 320 (294 + 52 / 2), saída a 165, da parede à ponta 301 (mm)", v: { Largura: 0.261, Altura: 0.32, Profundidade: 0.301 }, falta: { Altura: "o desenho do misturador não cota o topo; vale o da torneira de parede da linha" } },
    "00009606": { pag: 93, forma: { Desenho_metal: 175 }, cotas: "largura 94, alto 266, saída a 178, profundidade 191 (mm)", v: { Largura: 0.094, Altura: 0.266, Profundidade: 0.191 } },
    "00009406": { pag: 93, forma: { Desenho_metal: 176 }, cotas: "largura 121, alto 268 (239 + 58 / 2), saída a 147, da parede à ponta 199 (162 + 37) (mm)", v: { Largura: 0.121, Altura: 0.268, Profundidade: 0.199 }, nota: "somas do eixo da água com metade da canopla Ø 58" },
    "00009706": { pag: 93, forma: { Desenho_metal: 177 }, cotas: "largura 258, alto 272, saída a 180, profundidade 191 (162 + 58 / 2) (mm)", v: { Largura: 0.258, Altura: 0.272, Profundidade: 0.191 }, falta: { Profundidade: "o desenho cota o alcance até a saída; vale a soma sem a ponta do arejador" } },
    "00009806": { pag: 93, forma: { Desenho_metal: 178 }, cotas: "largura 312,8, alto 264,1 (235,1 + 58 / 2), saída a 143,3, da parede à ponta 227,2 (65 + 162,2) (mm)", v: { Largura: 0.3128, Altura: 0.2641, Profundidade: 0.2272 }, nota: "altura = 235,1 (eixo da água ao topo) + metade da canopla Ø 58" },
    "00009906": { pag: 93, forma: { Desenho_metal: 178 }, cotas: "largura 312,8, alto 264,1 (235,1 + 58 / 2), saída a 143,3, da parede à ponta 227,2 (65 + 162,2) (mm)", v: { Largura: 0.3128, Altura: 0.2641, Profundidade: 0.2272 }, nota: "altura = 235,1 (eixo da água ao topo) + metade da canopla Ø 58" },
    "00610306": { pag: 96, forma: { Desenho_metal: 179 }, cotas: "largura 50, alto 338,1, saída a 222, profundidade 249,6 (mm)", v: { Largura: 0.05, Altura: 0.3381, Profundidade: 0.2496 } },
    "00609306": { pag: 96, forma: { Desenho_metal: 180 }, cotas: "largura 59,5, alto 319,4, saída a 203,3, da parede à alavanca 295,6 (mm)", v: { Largura: 0.0595, Altura: 0.3194, Profundidade: 0.2956 } },
    "00606606": { pag: 106, forma: { Desenho_metal: 181 }, cotas: "largura 105 (75 do eixo à alavanca + 60 / 2), alto 373, saída a 243, profundidade 237 (207 + 60 / 2) (mm)", v: { Largura: 0.105, Altura: 0.373, Profundidade: 0.237 }, nota: "somas do eixo do cano com metade da base Ø 60" },
    /* lote 34: monocomandos de lavatório e bidê (págs. 71 a 79) */
    "00634606": { pag: 71, forma: { Desenho_metal: 182 }, cotas: "largura 51, alto 288, saída a 259, do eixo à saída 120, profundidade 168 (mm)", v: { Largura: 0.051, Altura: 0.288, Profundidade: 0.168 } },
    "00532906": { pag: 72, forma: { Desenho_metal: 183 }, cotas: "largura 64, alto 311, saída a 234, do eixo à saída 113, profundidade 180 (mm)", v: { Largura: 0.064, Altura: 0.311, Profundidade: 0.18 } },
    "00530106": { pag: 72, forma: { Desenho_metal: 184 }, cotas: "largura 55,7, alto 113,7, profundidade 113,8 (mm)", v: { Largura: 0.0557, Altura: 0.1137, Profundidade: 0.1138 } },
    "00598306": { pag: 73, forma: { Desenho_metal: 185 }, cotas: "largura 50,3, alto 154,3, saída a 95,8, do eixo à saída 134,1, profundidade 175,8 (mm)", v: { Largura: 0.0503, Altura: 0.1543, Profundidade: 0.1758 } },
    "00599606": { pag: 73, forma: { Desenho_metal: 186 }, cotas: "largura 50,3, alto 287,2, saída a 228,7, do eixo à saída 134,1, profundidade 176,3 (mm)", v: { Largura: 0.0503, Altura: 0.2872, Profundidade: 0.1763 } },
    "00418606": { pag: 74, forma: { Desenho_metal: 187 }, cotas: "largura 60, alto 148,5, saída a 65, do eixo à saída 120, profundidade 161 (mm)", v: { Largura: 0.06, Altura: 0.1485, Profundidade: 0.161 } },
    "00417406": { pag: 74, forma: { Desenho_metal: 188 }, cotas: "largura 105, alto 268,6, saída a 191, do eixo à saída 128, profundidade 168 (mm)", v: { Largura: 0.105, Altura: 0.2686, Profundidade: 0.168 } },
    "00605106": { pag: 79, forma: { Desenho_metal: 188 }, cotas: "largura 105, alto 269, saída a 191, do eixo à saída 128, profundidade 168 (mm)", v: { Largura: 0.105, Altura: 0.269, Profundidade: 0.168 } },
    "00574006": { pag: 75, forma: { Desenho_metal: 189 }, cotas: "largura 60, alto 315, saída a 185, do eixo à saída 121, profundidade 171 (mm)", v: { Largura: 0.06, Altura: 0.315, Profundidade: 0.171 } },
    "00574606": { pag: 75, forma: { Desenho_metal: 190 }, cotas: "largura 60, alto 433, saída a 303, do eixo à saída 169, profundidade 219 (mm)", v: { Largura: 0.06, Altura: 0.433, Profundidade: 0.219 } },
    "00574706": { pag: 75, forma: { Desenho_metal: 191 }, cotas: "largura 60, alto 426,1, saída a 297,6, do eixo à saída 187,6, profundidade 287,2 (mm)", v: { Largura: 0.06, Altura: 0.4261, Profundidade: 0.2872 } },
    "00494506": { pag: 76, forma: { Desenho_metal: 192 }, cotas: "largura 49, alto 132,6, saída a 62, do eixo à saída 110,5, profundidade 148 (mm)", v: { Largura: 0.049, Altura: 0.1326, Profundidade: 0.148 } },
    "00604906": { pag: 79, forma: { Desenho_metal: 192 }, cotas: "largura 49, alto 132,6, saída a 62, do eixo à saída 110,5, profundidade 148 (mm)", v: { Largura: 0.049, Altura: 0.1326, Profundidade: 0.148 } },
    "00510606": { pag: 76, forma: { Desenho_metal: 193 }, cotas: "largura 55,4, alto 135,3, profundidade 97,9 (mm)", v: { Largura: 0.0554, Altura: 0.1353, Profundidade: 0.0979 } },
    "00616906": { pag: 77, forma: { Desenho_metal: 194 }, cotas: "largura 60, alto 117, saída a 48, do eixo à saída 106, profundidade 136 (mm)", v: { Largura: 0.06, Altura: 0.117, Profundidade: 0.136 }, falta: { Largura: "o desenho não cota a largura; vale a canopla Ø 60 do acabamento da linha, para o desenho não esticar" } },
    "00617006": { pag: 77, forma: { Desenho_metal: 195 }, cotas: "largura 60, alto 137, profundidade 101 (71 + 60 / 2) (mm)", v: { Largura: 0.06, Altura: 0.137, Profundidade: 0.101 }, falta: { Largura: "o desenho não cota a largura; vale a canopla Ø 60 do acabamento da linha, para o desenho não esticar", Profundidade: "o desenho cota do eixo à ponta da alavanca; vale a soma com metade da canopla Ø 60" } },
    /* lote 35 (26/12/2026): últimos monocomandos de cozinha da Docol e a linha Novità */
    "00506344": { pag: 86, forma: { Desenho_metal: 5 }, cotas: "largura 109, alto 462, profundidade 260 (mm)", v: { Largura: 0.109, Altura: 0.462, Profundidade: 0.26 } },
    "00611906": { pag: 87, forma: { Desenho_metal: 196 }, cotas: "largura 147, alto 326, do fundo à ponta 287, do eixo à saída 231 (mm)", v: { Largura: 0.147, Altura: 0.326, Profundidade: 0.287 } },
    "00655106": { pag: 88, forma: { Desenho_metal: 197 }, cotas: "largura 160 (110 + 50 / 2 + 50 / 2), alto 282,3, total 280 (mm)", v: { Largura: 0.16, Altura: 0.2823, Profundidade: 0.28 }, falta: { Largura: "o desenho deste código não cota a distância entre a bica e o comando; vale os 110 da versão com ducha" } },
    "00647306": { pag: 88, forma: { Desenho_metal: 198 }, cotas: "largura 270 (110 + 110 + 50), alto 282, total 280 (mm)", v: { Largura: 0.27, Altura: 0.282, Profundidade: 0.28 }, falta: { Profundidade: "o desenho desta versão não cota o total; vale o 280 da versão sem ducha" } },
    "00578106": { pag: 89, forma: { Desenho_metal: 199 }, cotas: "base Ø 66, alto 420, total 291,5 (mm)", v: { Largura: 0.066, Altura: 0.42, Profundidade: 0.2915 } },
    "00617106": { pag: 90, forma: { Desenho_metal: 200 }, cotas: "alto 184, do eixo à saída 184, canopla Ø 60, profundidade 214 (184 + 60 / 2), largura 60 (mm)", v: { Largura: 0.06, Altura: 0.184, Profundidade: 0.214 }, falta: { Largura: "o desenho não cota a largura; vale a canopla Ø 60 do acabamento da linha", Profundidade: "o desenho cota 184 do eixo à saída, não o total" } },
    "00406506": { pag: 91, forma: { Desenho_metal: 203 }, cotas: "largura 321, alto 320 (294 + 52 / 2), profundidade 257 (mm)", v: { Largura: 0.321, Altura: 0.32, Profundidade: 0.257 }, falta: { Profundidade: "o desenho não cota o total; vale o 257 da torneira de parede da linha" } },
    /* lote 36 (26/12/2026): Docol ResidencialFlex (Genius, Oásis e Comfort) */
    "00534706": { pag: 45, forma: { Desenho_metal: 209 }, cotas: "alto 87,7, total 117,9, largura 57 (mm)", v: { Largura: 0.057, Altura: 0.0877, Profundidade: 0.1179 }, falta: { Largura: "o desenho não cota a largura; vale a cruzeta Ø 57 do registro da linha" } },
    "00534506": { pag: 45, forma: { Desenho_metal: 210 }, cotas: "largura 95,3, alto 129,3, da cruzeta à parede 138,4 (mm)", v: { Largura: 0.0953, Altura: 0.1293, Profundidade: 0.1384 }, falta: { Profundidade: "vale a cota da cruzeta à parede (138,4); o bico de mangueira passa um pouco dela" } },
    "00622006": { pag: 53, forma: { Desenho_metal: 213 }, cotas: "base Ø 50, alto 142, profundidade 141 (116 + 50 / 2) (mm)", v: { Largura: 0.05, Altura: 0.142, Profundidade: 0.141 } },
    "00625906": { pag: 53, forma: { Desenho_metal: 214 }, cotas: "base Ø 64, alto 157, profundidade 144,5 (117 + 55 / 2) (mm)", v: { Largura: 0.064, Altura: 0.157, Profundidade: 0.1445 }, falta: { Largura: "o desenho cota as bases Ø 55 e Ø 64, não a largura com a alavanca; vale a base de 64" } },
    "00624106": { pag: 53, forma: { Desenho_metal: 215 }, cotas: "base Ø 50, alto 296, profundidade 142 (117 + 50 / 2) (mm)", v: { Largura: 0.05, Altura: 0.296, Profundidade: 0.142 } },
    "00527106": { pag: 54, forma: { Desenho_metal: 216 }, cotas: "base Ø 55, alto 165, total 136 (mm)", v: { Largura: 0.055, Altura: 0.165, Profundidade: 0.136 } },
    "00536206": { pag: 54, forma: { Desenho_metal: 217 }, cotas: "largura 60,5, alto 165, profundidade 133,5 (106 + 55 / 2) (mm)", v: { Largura: 0.0605, Altura: 0.165, Profundidade: 0.1335 } },
    "00555006": { pag: 54, forma: { Desenho_metal: 218 }, cotas: "base Ø 55, alto 323,3, profundidade 133,5 (106 + 55 / 2) (mm)", v: { Largura: 0.055, Altura: 0.3233, Profundidade: 0.1335 } },
    "00555106": { pag: 54, forma: { Desenho_metal: 219 }, cotas: "largura 60,5, alto 323,3, profundidade 133,5 (106 + 55 / 2) (mm)", v: { Largura: 0.0605, Altura: 0.3233, Profundidade: 0.1335 }, falta: { Largura: "o desenho deste código cota só a base Ø 55; vale o 60,5 do misturador da linha" } },
    "00622106": { pag: 55, forma: { Desenho_metal: 220 }, cotas: "base Ø 53, alto 112, total 159 (mm)", v: { Largura: 0.053, Altura: 0.112, Profundidade: 0.159 } },
    "00626006": { pag: 55, forma: { Desenho_metal: 221 }, cotas: "base Ø 53, alto 142, total 159 (mm)", v: { Largura: 0.053, Altura: 0.142, Profundidade: 0.159 }, falta: { Largura: "o desenho cota a base Ø 53, não a largura com a alavanca", Profundidade: "vale o total 159 cotado na torneira da linha" } },
    /* lote 37 (26/12/2026): torneiras de sensor e PressMatic da Docol */
    "00621306": { pag: 122, forma: { Desenho_metal: 222 }, cotas: "base Ø 50, alto 153, profundidade 159,5 (152 + 50 / 2 - 35 / 2) (mm)", v: { Largura: 0.05, Altura: 0.153, Profundidade: 0.1595 } },
    "00645106": { pag: 123, forma: { Desenho_metal: 223 }, cotas: "base Ø 50, alto 218, profundidade 167 (142 + 50 / 2) (mm)", v: { Largura: 0.05, Altura: 0.218, Profundidade: 0.167 } },
    "00474206": { pag: 125, forma: { Desenho_metal: 224 }, cotas: "largura 59, alto 161, total 158 (mm)", v: { Largura: 0.059, Altura: 0.161, Profundidade: 0.158 } },
    "00474106": { pag: 125, forma: { Desenho_metal: 224 }, cotas: "largura 59, alto 161, total 158 (mm)", v: { Largura: 0.059, Altura: 0.161, Profundidade: 0.158 } },
    "00464806": { pag: 126, forma: { Desenho_metal: 225 }, cotas: "largura 56, alto 135, total 157 (mm)", v: { Largura: 0.056, Altura: 0.135, Profundidade: 0.157 } },
    "00045706": { pag: 126, forma: { Desenho_metal: 225 }, cotas: "largura 56, alto 135, total 157 (mm)", v: { Largura: 0.056, Altura: 0.135, Profundidade: 0.157 } },
    "00595906": { pag: 148, forma: { Desenho_metal: 225 }, cotas: "largura 56, alto 135, total 157 (mm)", v: { Largura: 0.056, Altura: 0.135, Profundidade: 0.157 } },
    "00592906": { pag: 148, forma: { Desenho_metal: 225 }, cotas: "largura 56, alto 135, total 157 (mm)", v: { Largura: 0.056, Altura: 0.135, Profundidade: 0.157 }, falta: { Profundidade: "o desenho deste código cota 139; vale o 157 das versões irmãs" } },
    "00218106": { pag: 126, forma: { Desenho_metal: 226 }, cotas: "base Ø 65, alto 220, profundidade 174,4 (141,9 + 65 / 2) (mm)", v: { Largura: 0.065, Altura: 0.22, Profundidade: 0.1744 } },
    "00603906": { pag: 148, forma: { Desenho_metal: 226 }, cotas: "base Ø 65, alto 220, profundidade 174,4 (141,9 + 65 / 2) (mm)", v: { Largura: 0.065, Altura: 0.22, Profundidade: 0.1744 } },
    "00396706": { pag: 130, forma: { Desenho_metal: 227 }, cotas: "base Ø 65, alto 360, profundidade 233,5 (201 + 65 / 2) (mm)", v: { Largura: 0.065, Altura: 0.36, Profundidade: 0.2335 } },
    "00478206": { pag: 130, forma: { Desenho_metal: 227 }, cotas: "base Ø 65, alto 360, profundidade 233,5 (201 + 65 / 2) (mm)", v: { Largura: 0.065, Altura: 0.36, Profundidade: 0.2335 } },
    "00438106": { pag: 130, forma: { Desenho_metal: 228 }, cotas: "caixa 92 x 152, do eixo do giro à saída 220 (mm)", v: { Largura: 0.092, Altura: 0.152, Profundidade: 0.22 }, falta: { Profundidade: "o desenho cota 220 do eixo do giro à saída, não o total" } },
    "00441906": { pag: 130, forma: { Desenho_metal: 228 }, cotas: "caixa 92 x 152, do eixo do giro à saída 220 (mm)", v: { Largura: 0.092, Altura: 0.152, Profundidade: 0.22 }, falta: { Profundidade: "o desenho cota 220 do eixo do giro à saída, não o total" } },
    "00438126": { pag: 130, forma: { Desenho_metal: 229 }, cotas: "caixa 92 x 152, do eixo do giro à saída 220 (mm)", v: { Largura: 0.092, Altura: 0.152, Profundidade: 0.22 }, falta: { Profundidade: "o desenho cota 220 do eixo do giro à saída, não o total" } },
    "00441926": { pag: 130, forma: { Desenho_metal: 229 }, cotas: "caixa 92 x 152, do eixo do giro à saída 220 (mm)", v: { Largura: 0.092, Altura: 0.152, Profundidade: 0.22 }, falta: { Profundidade: "o desenho cota 220 do eixo do giro à saída, não o total" } },
    "00471116": { pag: 131, forma: { Desenho_metal: 230 }, cotas: "placa 147, alto 255 (164 + 91), da parede à saída 228,2 (mm)", v: { Largura: 0.147, Altura: 0.255, Profundidade: 0.2282 }, falta: { Altura: "o desenho não cota o total; soma a placa (164) e a queda da bica (91)" } },
    "00447116": { pag: 131, forma: { Desenho_metal: 230 }, cotas: "placa 147, alto 255 (164 + 91), da parede à saída 228,2 (mm)", v: { Largura: 0.147, Altura: 0.255, Profundidade: 0.2282 }, falta: { Altura: "o desenho não cota o total; soma a placa (164) e a queda da bica (91)" } },
    "00446916": { pag: 132, forma: { Desenho_metal: 230 }, cotas: "placa 147, alto 255 (164 + 91), da parede à saída 228,2 (mm)", v: { Largura: 0.147, Altura: 0.255, Profundidade: 0.2282 }, falta: { Altura: "o desenho não cota o total; soma a placa (164) e a queda da bica (91)" } },
    "00471216": { pag: 132, forma: { Desenho_metal: 230 }, cotas: "placa 147, alto 255 (164 + 91), da parede à saída 228,2 (mm)", v: { Largura: 0.147, Altura: 0.255, Profundidade: 0.2282 }, falta: { Altura: "o desenho não cota o total; soma a placa (164) e a queda da bica (91)" } },
    "00425806": { pag: 134, forma: { Desenho_metal: 231 }, cotas: "largura 69, alto 107, profundidade 153 (123 + 60 / 2) (mm)", v: { Largura: 0.069, Altura: 0.107, Profundidade: 0.153 } },
    "00599306": { pag: 147, forma: { Desenho_metal: 231 }, cotas: "largura 69, alto 107, profundidade 153 (123 + 60 / 2) (mm)", v: { Largura: 0.069, Altura: 0.107, Profundidade: 0.153 } },
    "00000906": { pag: 135, forma: { Desenho_metal: 232 }, cotas: "canopla Ø 70, do eixo ao volante 99 (mm)", v: { Largura: 0.07, Altura: 0.07, Profundidade: 0.099 }, falta: { Profundidade: "os 99 incluem o corpo embutido na parede" } },
    "00444506": { pag: 137, forma: { Desenho_metal: 233 }, cotas: "largura 97 (52 + 45), alto 261, profundidade 169,5 (147 + 45 / 2) (mm)", v: { Largura: 0.097, Altura: 0.261, Profundidade: 0.1695 }, falta: { Largura: "o desenho não cota a largura total; soma os 52 entre a bica e o botão e a base Ø 45" } },
    "00446106": { pag: 138, forma: { Desenho_metal: 234 }, cotas: "base Ø 44, alto 93, total 129 (mm)", v: { Largura: 0.044, Altura: 0.093, Profundidade: 0.129 } },
    "00632606": { pag: 142, forma: { Desenho_metal: 234 }, cotas: "base Ø 44, alto 93, total 129 (mm)", v: { Largura: 0.044, Altura: 0.093, Profundidade: 0.129 } },
    "00592606": { pag: 146, forma: { Desenho_metal: 234 }, cotas: "base Ø 44, alto 93, total 129 (mm)", v: { Largura: 0.044, Altura: 0.093, Profundidade: 0.129 } },
    "00632906": { pag: 143, forma: { Desenho_metal: 235 }, cotas: "base Ø 44, alto 75, total 114,3 (mm)", v: { Largura: 0.044, Altura: 0.075, Profundidade: 0.1143 } },
    "00632706": { pag: 142, forma: { Desenho_metal: 236 }, cotas: "base Ø 44, alto 110, profundidade 147 (125 + 44 / 2) (mm)", v: { Largura: 0.044, Altura: 0.11, Profundidade: 0.147 } },
    "00592806": { pag: 146, forma: { Desenho_metal: 236 }, cotas: "base Ø 44, alto 110, profundidade 147 (125 + 44 / 2) (mm)", v: { Largura: 0.044, Altura: 0.11, Profundidade: 0.147 } },
    "00491106": { pag: 139, forma: { Desenho_metal: 237 }, cotas: "canopla Ø 50, alto 61 (50 / 2 + 36), total 148 (mm)", v: { Largura: 0.05, Altura: 0.061, Profundidade: 0.148 } },
    "00632806": { pag: 143, forma: { Desenho_metal: 237 }, cotas: "canopla Ø 50, alto 65 (50 / 2 + 40), total 148 (mm)", v: { Largura: 0.05, Altura: 0.065, Profundidade: 0.148 } },
    "00595806": { pag: 147, forma: { Desenho_metal: 237 }, cotas: "canopla Ø 50, alto 65 (50 / 2 + 40), total 148 (mm)", v: { Largura: 0.05, Altura: 0.065, Profundidade: 0.148 } },
    "00652806": { pag: 140, forma: { Desenho_metal: 238 }, cotas: "base Ø 60, alto 226,5, profundidade 149,4 (119,4 + 60 / 2) (mm)", v: { Largura: 0.06, Altura: 0.2265, Profundidade: 0.1494 } },
    "00633106": { pag: 144, forma: { Desenho_metal: 239 }, cotas: "canopla Ø 70, alto 122,2 (70 / 2 + 75,5 + 23,4 / 2), da parede à saída 85 (mm)", v: { Largura: 0.07, Altura: 0.1222, Profundidade: 0.085 } },
    "00656806": { pag: 161, forma: { Desenho_metal: 239 }, cotas: "canopla Ø 70, alto 122,2 (70 / 2 + 75,5 + 23,4 / 2), da parede à saída 85 (mm)", v: { Largura: 0.07, Altura: 0.1222, Profundidade: 0.085 } },
    "00633206": { pag: 144, forma: { Desenho_metal: 240 }, cotas: "canopla Ø 70, alto 122,2 (70 / 2 + 75,5 + 23,4 / 2), da parede à saída 135 (mm)", v: { Largura: 0.07, Altura: 0.1222, Profundidade: 0.135 } },
    "00656906": { pag: 161, forma: { Desenho_metal: 240 }, cotas: "canopla Ø 70, alto 122,2 (70 / 2 + 75,5 + 23,4 / 2), da parede à saída 135 (mm)", v: { Largura: 0.07, Altura: 0.1222, Profundidade: 0.135 } },
    "00592706": { pag: 149, forma: { Desenho_metal: 241 }, cotas: "base Ø 45, alto 150, profundidade 134,5 (112 + 45 / 2) (mm)", v: { Largura: 0.045, Altura: 0.15, Profundidade: 0.1345 }, falta: { Largura: "o desenho não cota a largura da alavanca; vale a base Ø 45" } },
    "00490706": { pag: 171, forma: { Desenho_metal: 241 }, cotas: "base Ø 45, alto 150, profundidade 134,5 (112 + 45 / 2) (mm)", v: { Largura: 0.045, Altura: 0.15, Profundidade: 0.1345 }, falta: { Largura: "o desenho não cota a largura da alavanca; vale a base Ø 45" } },
    /* lote 38: Fiesta (págs. 265 e 271), saídas para filtro (269 e 270), Way (267 e 268), boia (253), termostáticos (198 e 199), bases DBC (202) e baseTec PPR (234) */
    "00571306": { pag: 265, forma: { Desenho_metal: 242 }, cotas: "volante Ø 42, total 134, do eixo à saída 102, saída a 35 (mm)", v: { Largura: 0.042, Profundidade: 0.134 }, falta: { Altura: "o desenho cota 141 com a haste e a porca de baixo; acima da bancada não há cota, fica a medida antiga do app" } },
    "00570706": { pag: 265, forma: { Desenho_metal: 243 }, cotas: "largura 95, alto 218, total 170, saída a 139,1 do eixo e 146 da bancada (mm)", v: { Largura: 0.095, Altura: 0.218, Profundidade: 0.17 } },
    "00569706": { pag: 265, forma: { Desenho_metal: 244 }, cotas: "largura 259,9, alto 64, alcance 136,6, entre volantes 210 (mm)", v: { Largura: 0.2599, Altura: 0.064, Profundidade: 0.1366 } },
    "00570406": { pag: 265, forma: { Desenho_metal: 245 }, cotas: "largura 89,7 (68 + 43,4 / 2), alto 121, da parede à ponta 140 (mm)", v: { Largura: 0.0897, Altura: 0.121, Profundidade: 0.14 } },
    "00570306": { pag: 265, forma: { Desenho_metal: 246 }, cotas: "canopla Ø 52, alto 120, da parede à ponta 111 (mm)", v: { Largura: 0.052, Altura: 0.12, Profundidade: 0.111 } },
    "00570506": { pag: 265, forma: { Desenho_metal: 247 }, cotas: "canopla Ø 52,6, alto 93,5, total 174,6, volante a 121,6 (mm)", v: { Largura: 0.0526, Altura: 0.0935, Profundidade: 0.1746 } },
    "00570806": { pag: 271, forma: { Desenho_metal: 248 }, cotas: "largura 93,3 (71 + 44,6 / 2), alto 244, total 199, saída a 189 (mm)", v: { Largura: 0.0933, Altura: 0.244, Profundidade: 0.199 } },
    "00570906": { pag: 271, forma: { Desenho_metal: 249 }, cotas: "largura 86, alto 240, total 208, saída a 149 (mm)", v: { Largura: 0.086, Altura: 0.24, Profundidade: 0.208 } },
    "00571106": { pag: 271, forma: { Desenho_metal: 250 }, cotas: "largura 244, alto 240, profundidade 189 (167 + 44 / 2), saída a 185, entre volantes 200 (mm)", v: { Largura: 0.244, Altura: 0.24, Profundidade: 0.189 } },
    "00571206": { pag: 271, forma: { Desenho_metal: 251 }, cotas: "largura 252, alto 232,2 (206,2 + 52 / 2), total 235,7, saída a 151,3 (mm)", v: { Largura: 0.252, Altura: 0.2322, Profundidade: 0.2357 } },
    "00571806": { pag: 271, forma: { Desenho_metal: 252 }, cotas: "largura 90,1 (68,1 + 44 / 2), alto 282, total 235, saída a 228 (mm)", v: { Largura: 0.0901, Altura: 0.282, Profundidade: 0.235 } },
    "00571706": { pag: 271, forma: { Desenho_metal: 253 }, cotas: "largura 94,3 (68 + 52,6 / 2), alto 235,3 (209 + 52,6 / 2), profundidade 285 (167 + 118) (mm)", v: { Largura: 0.0943, Altura: 0.2353, Profundidade: 0.285 } },
    "00553206": { pag: 269, forma: { Desenho_metal: 254 }, cotas: "largura 90,8 (68,8 + 44 / 2), alto 282, total 234,6, saída a 227,5 (mm)", v: { Largura: 0.0908, Altura: 0.282, Profundidade: 0.2346 } },
    "00553106": { pag: 269, forma: { Desenho_metal: 255 }, cotas: "largura 96,5 (70 + 53 / 2), alto 235,5 (209 + 53 / 2), profundidade 285 (167 + 118) (mm)", v: { Largura: 0.0965, Altura: 0.2355, Profundidade: 0.285 } },
    "00527906": { pag: 270, forma: { Desenho_metal: 256 }, cotas: "largura 77,2 (55,2 + 44 / 2), alto 282, total 233,3, saída a 227 (mm)", v: { Largura: 0.0772, Altura: 0.282, Profundidade: 0.2333 } },
    "00527806": { pag: 270, forma: { Desenho_metal: 257 }, cotas: "largura 80,6 (54,6 + 52 / 2), alto 235 (209 + 52 / 2), profundidade 284,9 (167,3 + 117,6) (mm)", v: { Largura: 0.0806, Altura: 0.235, Profundidade: 0.2849 } },
    "00618106": { pag: 267, forma: { Desenho_metal: 258 }, cotas: "largura 39,5, alto 102, profundidade 117,8 (98 + 39,5 / 2), saída a 45 (mm)", v: { Largura: 0.0395, Altura: 0.102, Profundidade: 0.1178 }, falta: { Largura: "o desenho não cota a largura; vale o Ø 39,5 do corpo cotado no acabamento de registro da mesma linha", Profundidade: "o desenho cota 98 do eixo à saída; a parte de trás do corpo não é cotada, somado meio corpo de 39,5" } },
    "00618206": { pag: 267, forma: { Desenho_metal: 259 }, cotas: "largura 39,5, alto 135, profundidade 91,8 (72 + 39,5 / 2) (mm)", v: { Largura: 0.0395, Altura: 0.135, Profundidade: 0.0918 }, falta: { Largura: "o desenho não cota a largura; vale o Ø 39,5 do corpo cotado no acabamento de registro da mesma linha", Profundidade: "o desenho cota 72 da alavanca ao eixo; somado meio corpo de 39,5" } },
    "00618306": { pag: 268, forma: { Desenho_metal: 260 }, cotas: "largura 39,5, alto 136, profundidade 245,8 (226 + 39,5 / 2), alavanca a 125, saída a 92,5 (mm)", v: { Largura: 0.0395, Altura: 0.136, Profundidade: 0.2458 }, falta: { Largura: "o desenho não cota a largura; vale o Ø 39,5 do corpo cotado no acabamento de registro da mesma linha", Profundidade: "o desenho cota 226 do eixo à saída; somado meio corpo de 39,5" } },
    "00032100": { pag: 253, forma: { Desenho_metal: 261 }, cotas: "largura 72 (33 + 39), alto 283 (33 + 250), comprimento 166,5, corpo a 106 da entrada (mm)", v: { Largura: 0.072, Altura: 0.283, Profundidade: 0.1665 } },
    "00505906": { pag: 198, forma: { Desenho_metal: 262 }, cotas: "canopla Ø 160, do eixo do cano à ponta do volante 134, corpo de 80 de altura (mm)", v: { Largura: 0.16, Altura: 0.16, Profundidade: 0.134 }, falta: { Profundidade: "o total cotado vai do eixo do cano à ponta do volante (o fundo do corpo não é cotado)" } },
    "00542506": { pag: 199, forma: { Desenho_metal: 263 }, cotas: "canopla Ø 160, alto 286 (246 - 80 / 2 + 160 / 2), do eixo do cano à ponta do volante 134 (mm)", v: { Largura: 0.16, Altura: 0.286, Profundidade: 0.134 }, falta: { Profundidade: "o total cotado vai do eixo do cano à ponta do volante (o fundo do corpo não é cotado)" } },
    "00416700": { pag: 202, forma: { Desenho_metal: 264 }, cotas: "3/4: B 252, alto 39 (2 x (55,5 - 36)), C 105,8, entre registros 194 (mm)", v: { Largura: 0.252, Altura: 0.039, Profundidade: 0.1058 }, falta: { Altura: "o desenho não cota a altura; vale o diâmetro das pontas, 2 x (I - E)" } },
    "00416800": { pag: 202, forma: { Desenho_metal: 265 }, cotas: "1/2: B 248, alto 25 (2 x (49,5 - 37)), C 103,6, entre registros 190 (mm)", v: { Largura: 0.248, Altura: 0.025, Profundidade: 0.1036 }, falta: { Altura: "o desenho não cota a altura; vale o diâmetro das pontas, 2 x (I - E)" } },
    "00557500": { pag: 234, forma: { Desenho_metal: 266 }, cotas: "largura 266, alto 142,4, profundidade 113,5, entre registros 190 (mm)", v: { Largura: 0.266, Altura: 0.1424, Profundidade: 0.1135 } },
    "00557600": { pag: 234, forma: { Desenho_metal: 267 }, cotas: "largura 266, alto 145,6, profundidade 116,5, entre registros 190 (mm)", v: { Largura: 0.266, Altura: 0.1456, Profundidade: 0.1165 } },
    "00545500": { pag: 234, forma: { Desenho_metal: 268 }, cotas: "largura 266, alto 1041,4, profundidade 113,5, entre registros 190 (mm)", v: { Largura: 0.266, Altura: 1.0414, Profundidade: 0.1135 } },
    "00545700": { pag: 234, forma: { Desenho_metal: 268 }, cotas: "largura 266, alto 1041,4, profundidade 113,5, entre registros 190 (mm)", v: { Largura: 0.266, Altura: 1.0414, Profundidade: 0.1135 }, falta: { Altura: "o desenho é o da peça de 20 mm; o de 25 mm não foi desenhado", Profundidade: "o desenho é o da peça de 20 mm; o de 25 mm não foi desenhado" } },
    /* lote 23: Lóggica (pág. 35), Street (36) e Triplus (37) */
    "00274006": { pag: 35, forma: { Desenho_metal: 53 }, cotas: "alto 234, total 146, base 50, do eixo à saída 107 (mm)", v: { Largura: 0.05, Altura: 0.234, Profundidade: 0.146 } },
    "00386306": { pag: 35, forma: { Desenho_metal: 54 }, cotas: "alto 405, total 204, base Ø 50, do eixo à saída 165,6 (mm)", v: { Largura: 0.05, Altura: 0.405, Profundidade: 0.204 } },
    "00493306": { pag: 35, forma: { Desenho_metal: 55 }, cotas: "alto 384,3, total 260, base Ø 50, do eixo à saída 188,5 (mm)", v: { Largura: 0.05, Altura: 0.3843, Profundidade: 0.26 } },
    "00348506": { pag: 35, forma: { Desenho_metal: 56 }, cotas: "alto 147, total 234, canopla Ø 50, da parede à saída 201 (mm)", v: { Largura: 0.05, Altura: 0.147, Profundidade: 0.234 } },
    "00610706": { pag: 35, forma: { Desenho_metal: 57 }, cotas: "alto 136, total 158, canopla Ø 50, da parede ao bico 112 (mm)", v: { Largura: 0.05, Altura: 0.136, Profundidade: 0.158 } },
    "00591906": { pag: 36, forma: { Desenho_metal: 44 }, cotas: "largura 51,4, alto 112,8, total 155,5, do eixo à saída 109 (mm)", v: { Largura: 0.0514, Altura: 0.1128, Profundidade: 0.1555 } },
    "00589306": { pag: 36, forma: { Desenho_metal: 45 }, cotas: "largura 97,8 (72,7 do eixo ao volante + 50,2 / 2), alto 207,7, total 163,4 (mm)", v: { Largura: 0.0978, Altura: 0.2077, Profundidade: 0.1634 } },
    "00590106": { pag: 36, forma: { Desenho_metal: 46 }, cotas: "largura 260, alto 80,5, total 155,5 (mm)", v: { Largura: 0.26, Altura: 0.0805, Profundidade: 0.1555 } },
    "00589606": { pag: 36, forma: { Desenho_metal: 47 }, cotas: "largura 257,4, alto 173,3, total 164,3 (mm)", v: { Largura: 0.2574, Altura: 0.1733, Profundidade: 0.1643 } },
    "00590806": { pag: 36, forma: { Desenho_metal: 48 }, cotas: "largura 234,9, alto 53,5, recuo do meio 28, base Ø 50; profundidade 78 (mm)", v: { Largura: 0.2349, Altura: 0.0535, Profundidade: 0.078 }, nota: "profundidade = base Ø 50 + 28 de recuo do comando do meio" },
    "00372306": { pag: 37, forma: { Desenho_metal: 49 }, cotas: "largura 99 (74 do eixo ao volante + 50 / 2), alto 200,3, do eixo à saída 128 (mm)", v: { Largura: 0.099, Altura: 0.2003 }, falta: { Profundidade: "o desenho cota 128 mm do eixo à saída, não o total" } },
    "00364806": { pag: 37, forma: { Desenho_metal: 50 }, cotas: "largura 271, alto 182,8, do eixo à saída 128 (mm)", v: { Largura: 0.271, Altura: 0.1828 }, falta: { Profundidade: "o desenho cota 128 mm do eixo à saída, não o total" } },
    "00402806": { pag: 37, forma: { Desenho_metal: 51 }, cotas: "largura 260 (entre centros 200 + volante 60), da parede à saída 242 (mm)", v: { Largura: 0.26, Profundidade: 0.242 }, falta: { Altura: "o desenho cota a queda da saída (52 mm), não o alto total" } },
    "00373406": { pag: 37, forma: { Desenho_metal: 52 }, cotas: "largura 246, alto 70, recuo do meio 28, base Ø 52; profundidade 80 (mm)", v: { Largura: 0.246, Altura: 0.07, Profundidade: 0.08 }, nota: "profundidade = base Ø 52 + 28 de recuo do comando do meio" }
  };
  /* torneira/misturador oferecido por uso: [o que saía na lista, o que tem desenho e passa a sair] */
  var TROCA = {
    "hid-torneira": [["00614106", "00500906"], ["00428506", "00503206"], ["00610706", "00534406"]],
    "hid-misturador": [["00471706", "00502406"], ["00348406", "00501806"]]
  };
  /* LOUÇAS CELITE (catálogo geral, tabela em mm do desenho de cada código; lidas em 26/12/2026). `v` = o que o desenho cota. Se o tipo já usa
     esses valores, só sai do "Conferir"; se algum difere, a cota vai para um tipo NOVO "<id>-ficha" e o antigo fica igual (projeto salvo).
     ⚠ Letra muda de desenho para desenho: cada linha foi lida no desenho da página `pag`, não copiada da linha de cima.
     Bacia: Agua_lateral negativo = ponto à esquerda de quem olha. Cuba: Agua/Esgoto "abaixo do tampo". */
  function lav(pag, W, P, Hb, Hc, extra) { return { pag: pag, v: junta({ Largura: W, Profundidade: P, Altura_borda: Hb, Altura_cuba: Hc }, extra) }; }
  function parede(afast) { return { Agua_altura: 0.6, Esgoto_altura: 0.5, Agua_afastamento: afast }; }
  function bacia(pag, C, L, Hb, Ht, Pc, Ep, Ha, Al) {
    var v = { Comprimento: C, Largura: L, Altura_borda: Hb };
    if (Ht != null) v.Altura_total = Ht;
    if (Pc != null) v.Prof_caixa = Pc;
    if (Ep != null) v.Esgoto_parede = Ep;
    if (Ha != null) { v.Agua_altura = Ha; v.Agua_lateral = Al; }
    var r = { pag: pag, v: v };
    /* ⚠ saída a 305 mm: o traçado automático fecha em 300 e, com 5 mm a mais, fica sem caminho (test-hid-traco-projeto). Fica o
       ponto de 300 e a cota do fabricante escrita no "Conferir" — voltar a 305 só depois de o traçado aceitar. */
    if (Ep === 0.305) {   /* hid:ok cota lida do desenho Celite */
      delete v.Esgoto_parede; r.falta = { Esgoto_parede: "o desenho cota 305 mm; o app usa 300 para o traçado fechar" };
    }
    return r;
  }
  function cuba(pag, W, P, Hc, extra) { return { pag: pag, v: junta({ Largura: W, Profundidade: P, Altura_cuba: Hc }, extra) }; }
  /* cuba de embutir/sobrepor com as cotas de parede: esgoto e água medidos a partir do tampo */
  function liga(esg, ag) { return { Esgoto_abaixo_tampo: esg, Agua_abaixo_tampo: ag, Agua_afastamento: 0.2 }; }
  /* linha Essencial (pág. 41): ponto de mesa 70 mm abaixo do tampo, de parede 350 mm acima, sifão 120 mm abaixo */
  /* ⚠ o desenho cota a saída a 120 mm do tampo, onde o sifão de copo não cabe (a regra do app é 350 mm, Deca p.115): o esgoto não muda */
  var SAIDA_120 = "o desenho cota 120 mm abaixo do tampo; o app mantém o ponto do sifão de copo";
  function sai120(e) { e.falta = { Esgoto_abaixo_tampo: SAIDA_120 }; return e; }
  function essencial(W, P) { return sai120(cuba(41, W, P, 0.15, { Agua_abaixo_tampo: 0.07, Agua_acima_tampo: 0.35, Agua_afastamento: 0.2 })); }
  function junta(a, b) { Object.keys(b || {}).forEach(function (k) { a[k] = b[k]; }); return a; }

  /* chuveiros (lote 39): as cotas do desenho; antes nenhum tinha medida do fabricante e todos desenhavam o Clássico */
  var CHUVEIROS = {
    "00488506": { pag: 181, forma: { Desenho_chuveiro: 1 }, cotas: "crivo 210, do eixo à face 62,9 (116,4 - 107 / 2), total 510 (mm)", v: { Cl_diametro: 0.21, Cl_queda: 0.0629, Cl_alcance: 0.51, Largura: 0.21, Altura: 0.0629, Profundidade: 0.51 } },
    "00528506": { pag: 181, forma: { Desenho_chuveiro: 2, No_teto: true }, cotas: "crivo 210, do forro à face 75,9 (16 + 59,9), lado 210 (mm)", v: { Cl_diametro: 0.21, Cl_queda: 0.0759, Cl_alcance: 0.21, Largura: 0.21, Altura: 0.0759, Profundidade: 0.21 } },
    "00185206": { pag: 183, forma: { Desenho_chuveiro: 3 }, cotas: "crivo Ø 220, do eixo à face 136, da parede à borda 495 (385 + 220 / 2) (mm)", v: { Cl_diametro: 0.22, Cl_queda: 0.136, Cl_alcance: 0.495, Largura: 0.22, Altura: 0.136, Profundidade: 0.495 } },
    "00402706": { pag: 183, forma: { Desenho_chuveiro: 4, No_teto: true }, cotas: "crivo Ø 220, do forro à face 106, lado 220 (mm)", v: { Cl_diametro: 0.22, Cl_queda: 0.106, Cl_alcance: 0.22, Largura: 0.22, Altura: 0.106, Profundidade: 0.22 } },
    "00614906": { pag: 184, forma: { Desenho_chuveiro: 5 }, cotas: "crivo 220, do eixo à face 118, da parede à borda 490 (380 + 220 / 2) (mm)", v: { Cl_diametro: 0.22, Cl_queda: 0.118, Cl_alcance: 0.49, Largura: 0.22, Altura: 0.118, Profundidade: 0.49 } },
    "00616106": { pag: 184, forma: { Desenho_chuveiro: 6, No_teto: true }, cotas: "crivo 220, do forro à face 65 (50 + 15), lado 220 (mm)", v: { Cl_diametro: 0.22, Cl_queda: 0.065, Cl_alcance: 0.22, Largura: 0.22, Altura: 0.065, Profundidade: 0.22 } },
    "00306606": { pag: 185, forma: { Desenho_chuveiro: 7 }, cotas: "cabeça Ø 122,8, altura 49,1, da parede à borda 332,9 (271,5 + 122,8 / 2) (mm)", v: { Cl_diametro: 0.1228, Cl_queda: 0.0491, Cl_alcance: 0.3329, Largura: 0.1228, Altura: 0.0491, Profundidade: 0.3329 }, falta: { Cl_queda: "o desenho cota a altura da cabeça, não o quanto ela desce do eixo", Altura: "o desenho cota a altura da cabeça, não o quanto ela desce do eixo" } },
    "00222706": { pag: 186, forma: { Desenho_chuveiro: 8 }, cotas: "crivo Ø 94,5, do eixo à face 112,5, total 249 (mm)", v: { Cl_diametro: 0.0945, Cl_queda: 0.1125, Cl_alcance: 0.249, Largura: 0.0945, Altura: 0.1125, Profundidade: 0.249 } },
    "00356906": { pag: 186, forma: { Desenho_chuveiro: 9, No_teto: true }, cotas: "crivo Ø 95,4, do forro à face 87,5 (101,5 - 14), lado 95,4 (mm)", v: { Cl_diametro: 0.0954, Cl_queda: 0.0875, Cl_alcance: 0.0954, Largura: 0.0954, Altura: 0.0875, Profundidade: 0.0954 } },
    "00356706": { pag: 186, forma: { Desenho_chuveiro: 10, No_teto: true }, cotas: "crivo Ø 95,8, do forro à face 92,5 (106,5 - 14), lado 95,8 (mm)", v: { Cl_diametro: 0.0958, Cl_queda: 0.0925, Cl_alcance: 0.0958, Largura: 0.0958, Altura: 0.0925, Profundidade: 0.0958 } },
    "00544106": { pag: 187, forma: { Desenho_chuveiro: 11 }, cotas: "largura 126, altura 73, total 338 (mm)", v: { Cl_diametro: 0.126, Cl_queda: 0.073, Cl_alcance: 0.338, Largura: 0.126, Altura: 0.073, Profundidade: 0.338 } },
    "00544127": { pag: 187, forma: { Desenho_chuveiro: 12 }, cotas: "largura 126, altura 73, total 338 (mm)", v: { Cl_diametro: 0.126, Cl_queda: 0.073, Cl_alcance: 0.338, Largura: 0.126, Altura: 0.073, Profundidade: 0.338 } },
    "00544128": { pag: 187, forma: { Desenho_chuveiro: 13 }, cotas: "largura 126, altura 73, total 338 (mm)", v: { Cl_diametro: 0.126, Cl_queda: 0.073, Cl_alcance: 0.338, Largura: 0.126, Altura: 0.073, Profundidade: 0.338 } },
    "00544109": { pag: 187, forma: { Desenho_chuveiro: 14 }, cotas: "largura 126, altura 73, total 338 (mm)", v: { Cl_diametro: 0.126, Cl_queda: 0.073, Cl_alcance: 0.338, Largura: 0.126, Altura: 0.073, Profundidade: 0.338 } },
    "00544142": { pag: 187, forma: { Desenho_chuveiro: 15 }, cotas: "largura 126, altura 73, total 338 (mm)", v: { Cl_diametro: 0.126, Cl_queda: 0.073, Cl_alcance: 0.338, Largura: 0.126, Altura: 0.073, Profundidade: 0.338 } },
    "00401306": { pag: 189, forma: { Desenho_chuveiro: 16, No_teto: true }, cotas: "crivo Ø 54, do forro à face 103, lado 54 (mm)", v: { Cl_diametro: 0.054, Cl_queda: 0.103, Cl_alcance: 0.054, Largura: 0.054, Altura: 0.103, Profundidade: 0.054 } },
    "00356506": { pag: 191, forma: { Desenho_chuveiro: 17, No_teto: true }, cotas: "crivo Ø 65, do forro à face 90,6 (104,6 - 14), lado 65 (mm)", v: { Cl_diametro: 0.065, Cl_queda: 0.0906, Cl_alcance: 0.065, Largura: 0.065, Altura: 0.0906, Profundidade: 0.065 } },
    "00573906": { pag: 190, forma: { Desenho_chuveiro: 18 }, cotas: "crivo Ø 100, do eixo à face 101, total 241,8 (mm)", v: { Cl_diametro: 0.1, Cl_queda: 0.101, Cl_alcance: 0.2418, Largura: 0.1, Altura: 0.101, Profundidade: 0.2418 } },
    "00232606": { pag: 191, forma: { Desenho_chuveiro: 19 }, cotas: "crivo Ø 65, total 200; queda 90,6 (104,6 - 14, do modelo de teto) (mm)", v: { Cl_diametro: 0.065, Cl_queda: 0.0906, Cl_alcance: 0.2, Largura: 0.065, Altura: 0.0906, Profundidade: 0.2 }, falta: { Cl_queda: "o desenho de parede não cota a queda; vale a altura do BonnaDucha de teto", Altura: "o desenho de parede não cota a queda; vale a altura do BonnaDucha de teto" } },
    "00604706": { pag: 194, forma: { Desenho_chuveiro: 19 }, cotas: "crivo Ø 65, total 200; queda 90,6 (104,6 - 14, do modelo de teto, pág. 191) (mm)", v: { Cl_diametro: 0.065, Cl_queda: 0.0906, Cl_alcance: 0.2, Largura: 0.065, Altura: 0.0906, Profundidade: 0.2 }, falta: { Cl_queda: "o desenho de parede não cota a queda; vale a altura do BonnaDucha de teto", Altura: "o desenho de parede não cota a queda; vale a altura do BonnaDucha de teto" } },
  };
  /* lote 40: duchas higiênicas pelo desenho do próprio código. A profundidade é a projeção do registro; largura e altura do conjunto
     dependem de onde o suporte é fixado e o catálogo não cota. */
  /* ⚠ 27/12/2026: a 00440206 (o PADRÃO, o que entra na casa) fica SEM o desenho de propósito. A profundidade do desenho (107,5 mm) faz o traçado
     desenhar um esgoto em DN 40 onde o cálculo pede DN 50 (CASA-COMPLETA), e a trava dos documentos fecha. O defeito é do traçado (acontece igual
     na versão anterior com essa profundidade); quando ele for consertado, o desenho volta: pág. 19, projeção 107,5, canopla 59,4, alavanca 68,9 */
  var DUCHAS = {
    "00580706": { pag: 20, forma: { Desenho_ducha: 2 }, cotas: "canopla 59 x 59,2, alavanca 69,9, gatilho 140,3, projeção usada 107,5 (da linha Square) (mm)", v: { Profundidade: 0.1075 }, falta: { Largura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)", Altura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)", Profundidade: "projeção não cotada no desenho desta linha: usada a de 107,5 mm da linha Square" } },
    "00457306": { pag: 21, forma: { Desenho_ducha: 3 }, cotas: "projeção do registro 118,7, canopla quadrada 59,2, cruzeta 68, gatilho 140,3 (mm)", v: { Profundidade: 0.1187 }, falta: { Largura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)", Altura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)" } },
    "00613906": { pag: 22, forma: { Desenho_ducha: 4 }, cotas: "projeção do registro 104,1, canopla 46,7 x 59,2, gatilho 138,3 (mm)", v: { Profundidade: 0.1041 }, falta: { Largura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)", Altura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)" } },
    "00576106": { pag: 23, forma: { Desenho_ducha: 5 }, cotas: "projeção do registro 104,1, canopla 46,6 x 59,2, gatilho 138,3 (mm)", v: { Profundidade: 0.1041 }, falta: { Largura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)", Altura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)" } },
    "00552306": { pag: 24, forma: { Desenho_ducha: 6 }, cotas: "projeção do registro 112, canopla 60, alavanca 83, gatilho 140 (mm)", v: { Profundidade: 0.112 }, falta: { Largura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)", Altura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)" } },
    "00536406": { pag: 25, forma: { Desenho_ducha: 7 }, cotas: "projeção do registro 123, canopla Ø 52, alavanca 97, gatilho 167 (mm)", v: { Profundidade: 0.123 }, falta: { Largura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)", Altura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)" } },
    "00645306": { pag: 26, forma: { Desenho_ducha: 8 }, cotas: "canopla Ø 60, gatilho 154, projeção usada 104 (da linha Triplus) (mm)", v: { Profundidade: 0.104 }, falta: { Largura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)", Altura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)", Profundidade: "projeção não cotada no desenho desta linha: usada a de 104 mm da linha Triplus" } },
    "00643206": { pag: 27, forma: { Desenho_ducha: 9 }, cotas: "canopla quadrada 59,2, gatilho 166,9, projeção usada 104,6 (da linha City) (mm)", v: { Profundidade: 0.1046 }, falta: { Largura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)", Altura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)", Profundidade: "projeção não cotada no desenho desta linha: usada a de 104,6 mm da linha City" } },
    "00460306": { pag: 28, forma: { Desenho_ducha: 10 }, cotas: "projeção do registro 115, volante 66, gatilho 140,3 (mm)", v: { Profundidade: 0.115 }, falta: { Largura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)", Altura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)" } },
    "00511606": { pag: 29, forma: { Desenho_ducha: 11 }, cotas: "projeção do registro 105, canopla quadrada 59,2, alavanca 58, gatilho 140 (mm)", v: { Profundidade: 0.105 }, falta: { Largura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)", Altura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)" } },
    "00647106": { pag: 32, forma: { Desenho_ducha: 12 }, cotas: "canopla quadrada 59,2, gatilho 166,9, projeção usada 104,6 (da linha City) (mm)", v: { Profundidade: 0.1046 }, falta: { Largura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)", Altura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)", Profundidade: "projeção não cotada no desenho desta linha: usada a de 104,6 mm da linha City" } },
    "00499306": { pag: 33, forma: { Desenho_ducha: 13 }, cotas: "projeção do registro 104,6, canopla quadrada 59,2, cruzeta 55,2, gatilho 140,3 (mm)", v: { Profundidade: 0.1046 }, falta: { Largura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)", Altura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)" } },
    "00525306": { pag: 35, forma: { Desenho_ducha: 14 }, cotas: "projeção do registro 110, canopla Ø 60, gatilho 138 (a projeção vai até a ponta da alavanca) (mm)", v: { Profundidade: 0.11 }, falta: { Largura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)", Altura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)" } },
    "00589706": { pag: 36, forma: { Desenho_ducha: 15 }, cotas: "projeção do registro 104,3, canopla Ø 59,5, volante Ø 30,7 (mm)", v: { Profundidade: 0.1043 }, falta: { Largura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)", Altura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)" } },
    "00372706": { pag: 37, forma: { Desenho_ducha: 16 }, cotas: "projeção do registro 104, canopla Ø 60, gatilho 138 (mm)", v: { Profundidade: 0.104 }, falta: { Largura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)", Altura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)" } },
    "00442760": { pag: 40, forma: { Desenho_ducha: 17 }, cotas: "projeção do registro 110,1, canopla Ø 59,5, volante Ø 41,5, gatilho 119,3 (mm)", v: { Profundidade: 0.1101 }, falta: { Largura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)", Altura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)" } },
    "00162360": { pag: 40, forma: { Desenho_ducha: 18 }, cotas: "projeção do registro 96,2, canopla Ø 52,6, volante 39, gatilho 104,3 (mm)", v: { Profundidade: 0.0962 }, falta: { Largura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)", Altura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)" } },
    "00457806": { pag: 41, forma: { Desenho_ducha: 19 }, cotas: "projeção do registro 118,4, canopla Ø 59,5, cruzeta 56,3, gatilho 119,3 (mm)", v: { Profundidade: 0.1184 }, falta: { Largura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)", Altura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)" } },
    "00109106": { pag: 41, forma: { Desenho_ducha: 20 }, cotas: "projeção do registro 100,7, cruzeta 56,3, gatilho 119,3 (mm)", v: { Profundidade: 0.1007 }, falta: { Largura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)", Altura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)" } },
    "00454606": { pag: 42, forma: { Desenho_ducha: 21 }, cotas: "projeção do registro 102,5, canopla Ø 59,5, volante Ø 38,1, gatilho 158,6 (mm)", v: { Profundidade: 0.1025 }, falta: { Largura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)", Altura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)" } },
    "00450206": { pag: 42, forma: { Desenho_ducha: 22 }, cotas: "projeção do registro 84,4, canopla Ø 52, volante Ø 38,1, gatilho 158,6 (mm)", v: { Profundidade: 0.0844 }, falta: { Largura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)", Altura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)" } },
    "00616006": { pag: 43, forma: { Desenho_ducha: 23 }, cotas: "canopla Ø 59,5, gatilho 106,5, projeção usada 102,5 (da linha Riva) (mm)", v: { Profundidade: 0.1025 }, falta: { Largura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)", Altura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)", Profundidade: "projeção não cotada no desenho desta linha: usada a de 102,5 mm da linha Riva" } },
    "00615706": { pag: 43, forma: { Desenho_ducha: 24 }, cotas: "canopla Ø 52,6, gatilho 106,5, projeção usada 84,4 (da linha Riva) (mm)", v: { Profundidade: 0.0844 }, falta: { Largura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)", Altura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)", Profundidade: "projeção não cotada no desenho desta linha: usada a de 84,4 mm da linha Riva" } },
    "00502606": { pag: 44, forma: { Desenho_ducha: 25 }, cotas: "projeção do registro 85,7, canopla Ø 52, gatilho 151,3 (mm)", v: { Profundidade: 0.0857 }, falta: { Largura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)", Altura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)" } },
    "00502506": { pag: 44, forma: { Desenho_ducha: 26 }, cotas: "projeção do registro 106,5, canopla Ø 59,5, gatilho 134,8 (mm)", v: { Profundidade: 0.1065 }, falta: { Largura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)", Altura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)" } },
    "00057906": { pag: 197, forma: { Desenho_ducha: 27 }, cotas: "saída de parede com avanço 42,3 e canopla Ø 52, gatilho 138,3 (mm)", v: {}, falta: { Largura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)", Altura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)", Profundidade: "a profundidade do conjunto (saída e gatilho no suporte) não é cotada" } },
    "00057925": { pag: 197, forma: { Desenho_ducha: 28 }, cotas: "saída de parede com avanço 42,3 e canopla Ø 52, gatilho 138,3 (mm)", v: {}, falta: { Largura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)", Altura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)", Profundidade: "a profundidade do conjunto (saída e gatilho no suporte) não é cotada" } },
    "00548906": { pag: 263, forma: { Desenho_ducha: 29 }, cotas: "projeção do registro 104, canopla Ø 52, volante Ø 32,5 (mm)", v: { Profundidade: 0.104 }, falta: { Largura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)", Altura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)" } },
    "00455706": { pag: 264, forma: { Desenho_ducha: 30 }, cotas: "projeção do registro 95,1, canopla Ø 58,7, gatilho 158,6 (mm)", v: { Profundidade: 0.0951 }, falta: { Largura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)", Altura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)" } },
    "00570606": { pag: 265, forma: { Desenho_ducha: 31 }, cotas: "projeção do registro 103,3, canopla Ø 52,6, volante Ø 33,4 (mm)", v: { Profundidade: 0.1033 }, falta: { Largura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)", Altura: "o catálogo não cota a distância entre o registro e o suporte (é de instalação)" } }
  };
  var LOUCAS = {
    /* bacias com caixa acoplada */
    "54361/54510": junta(bacia(19, 0.665, 0.35, 0.41, 0.81, 0.175, 0.305, 0.2, -0.15), { forma: { Formato_reto: true, Alavanca_lateral: true } }),
    "54359/54510": junta(bacia(21, 0.665, 0.35, 0.45, 0.86, 0.175, 0.305, 0.2, -0.15), { forma: { Formato_reto: true, Alavanca_lateral: true } }),
    "56355/56570": bacia(23, 0.65, 0.37, 0.405, 0.795, 0.18, 0.305, 0.2, -0.15),
    "98351/98570": bacia(25, 0.6, 0.35, 0.4, 0.78, null, 0.3),
    "12353/12570/12570": bacia(27, 0.64, 0.365, 0.39, 0.76, 0.147, 0.305, 0.2, -0.15),
    "66353/66570": junta(bacia(29, 0.65, 0.395, 0.395, 0.79, 0.185, 0.305, 0.2, -0.15), { forma: { Formato_reto: true } }),
    "91353/13570/91570": bacia(32, 0.625, 0.385, 0.39, 0.76, 0.145, 0.305, 0.2, -0.15),
    "91357": junta(bacia(33, 0.7, 0.37, 0.385, 0.78, 0.18, null, 0.2, -0.15), { falta: { Esgoto_parede: "saída horizontal pela parede, a 190 mm do piso: o app liga o esgoto no piso" } }),
    "91351/91570": bacia(33, 0.635, 0.375, 0.395, 0.76, null, 0.305),
    "02355/13570": bacia(34, 0.635, 0.385, 0.397, 0.77, 0.147, 0.305, 0.2, -0.15),
    "71355/71570/71570": bacia(35, 0.62, 0.37, 0.37, 0.75, null, 0.305),
    "08255/08570/08570": bacia(51, 0.585, 0.31, 0.305, 0.635, 0.19, 0.305, 0.2, -0.15),
    /* bacias convencionais: as dez de baixo já tinham as cotas do catálogo; conferidas no desenho de cada código em 28/12/2026 (nenhum valor mudou) */
    "02303": bacia(34, 0.495, 0.385, 0.395, null, null, 0.26, 0.33, 0),
    "58303": bacia(17, 0.505, 0.385, 0.38, null, null, 0.26, 0.33, 0),
    "54321": bacia(19, 0.55, 0.35, 0.41, null, null, 0.26, 0.33, 0),
    "54309": bacia(20, 0.56, 0.35, 0.43, null, null, 0.26, 0.33, 0),
    "56305": bacia(23, 0.525, 0.37, 0.405, null, null, 0.26, 0.33, 0),
    "98301": bacia(24, 0.515, 0.35, 0.4, null, null, 0.26, 0.33, 0),
    "12303": bacia(26, 0.5, 0.365, 0.39, null, null, 0.26, 0.33, 0),
    "66303": bacia(28, 0.545, 0.39, 0.385, null, null, 0.26, 0.33, 0),
    "20303": bacia(31, 0.5, 0.37, 0.38, null, null, 0.26, 0.33, 0),
    "91303": bacia(32, 0.485, 0.385, 0.39, null, null, 0.26, 0.33, 0),
    "71305": bacia(35, 0.48, 0.35, 0.345, null, null, 0.26, 0.33, 0),
    /* lavatórios com coluna e suspensos */
    "58004/58201/58201/58201": lav(16, 0.61, 0.455, 0.815, 0.21, parede(0.2)),
    "54005/54201": lav(18, 0.6, 0.45, 0.83, 0.2, parede(0.2)),
    "56005/12201": junta(lav(22, 0.57, 0.44, 0.81, 0.18, parede(0.2)), { forma: { Coluna_reta: true } }),
    "98001/66201": junta(lav(24, null, 0.395, 0.81, 0.16), { falta: { Largura: "o desenho não cota a largura: a letra B = 206 mm é a distância entre os furos; na escala das outras cotas ele mede 480 mm, e a peça segue com 550 até o fabricante confirmar" } }),
    "12006/12201": lav(26, 0.55, 0.445, 0.815, 0.2, parede(0.2)),
    "66006/66201": lav(28, 0.52, 0.43, 0.82, 0.2, parede(0.2)),
    "91006/91201": lav(32, 0.53, 0.43, 0.82, 0.21, parede(0.2)),
    "91038": junta(lav(32, 0.41, 0.295, 0.82, 0.165, parede(0.2)), { forma: { Sem_coluna: true } }),
    "02007/02201": lav(34, 0.47, 0.385, 0.81, 0.195, parede(0.2)),
    "71001/71201": lav(35, 0.42, 0.36, 0.8, 0.14),
    "32036": junta(lav(42, 0.525, 0.355, 0.92, 0.21, { Agua_altura: 1.1 }), { forma: { Sem_coluna: true } }),
    "04038": junta(lav(47, 0.43, 0.29, 0.8, 0.16, { Agua_altura: 1.075, Esgoto_altura: 0.62 }), { forma: { Sem_coluna: true, Costas_altura: 0.665 } }),
    "10165": junta(lav(47, 0.56, 0.45, 0.82, 0.17, parede(0.2)), { forma: { Sem_coluna: true } }),
    "04013": junta(lav(47, 0.29, 0.395, 0.8, 0.125, { Agua_altura: 0.6, Esgoto_altura: 0.5 }), { forma: { Sem_coluna: true } }),
    "54005/56202": lav(18, 0.6, 0.45, 0.83, 0.2, parede(0.08)),
    "54055/56202": lav(20, 0.6, 0.45, 0.83, 0.2, parede(0.08)),
    "56005/56202": lav(22, 0.57, 0.44, 0.82, 0.18, parede(0.08)),
    "12006/56202": lav(26, 0.55, 0.445, 0.815, 0.2, parede(0.08)),
    "66006/66202": lav(28, 0.52, 0.43, 0.82, 0.2, parede(0.08)),
    "20001/20202": lav(30, 0.495, 0.41, 0.81, 0.16),
    /* cubas */
    "56086": cuba(22, 0.51, 0.39, 0.125),
    "98085": cuba(25, 0.495, 0.395, 0.13, { Agua_afastamento: 0.2 }),
    "73067": cuba(38, 0.41, 0.41, 0.155, { Agua_afastamento: 0.2 }),
    "73025": cuba(38, 0.41, 0.41, 0.155),
    "73050": cuba(38, 0.41, 0.41, 0.155),
    "73074": cuba(38, 0.44, 0.25, 0.125),
    "73068": cuba(39, 0.35, 0.35, 0.135, { Agua_afastamento: 0.2 }),
    "73097": cuba(39, 0.35, 0.35, 0.135),
    "73070": cuba(39, 0.35, 0.35, 0.135),
    "73073": junta(cuba(40, 0.41, 0.44, 0.14), { forma: { Retangular: true } }),
    "73027": junta(cuba(40, 0.41, 0.44, 0.14), { forma: { Retangular: true } }),
    "73076": junta(cuba(40, 0.41, 0.44, 0.14), { forma: { Retangular: true } }),
    "73028": junta(cuba(40, 0.41, 0.44, 0.14), { forma: { Retangular: true }, cotas: "A=440; B=410; C=140" }),   /* a extração do catálogo deu a este código a tabela da cuba redonda 73098 (370, 150, 800), logo abaixo na pág. 40 */
    "61099": essencial(0.39, 0.39),
    "61068": junta(essencial(0.4, 0.4), { forma: { Retangular: true } }),
    "61077": junta(essencial(0.5, 0.38), { forma: { Retangular: true } }),
    "61087": essencial(0.49, 0.39),
    "32016": cuba(42, 0.525, 0.435, 0.215, liga(0.32, 0.22)),
    "32048": sai120(cuba(42, 0.43, 0.43, 0.175, { Agua_acima_tampo: 0.245, Torneira_de_parede: 1 })),   /* água só na parede, a 1,10 m do piso (C − B = tampo a 855) */
    "10136": cuba(43, 0.52, 0.46, 0.185, liga(0.32, 0.22)),
    "10159": cuba(43, 0.36, 0.36, 0.15, liga(0.32, 0.22)),
    "10229": cuba(43, 0.31, 0.31, 0.13, liga(0.27, 0.17)),
    "10148": cuba(44, 0.435, 0.31, 0.135, liga(0.27, 0.17)),
    "76146": cuba(44, 0.52, 0.445, 0.2, liga(0.32, 0.22)),
    "10129": cuba(45, 0.365, 0.365, 0.14, liga(0.32, 0.22)),
    "76107": cuba(45, 0.505, 0.37, 0.16, liga(0.32, 0.22)),
    "76117": cuba(46, 0.49, 0.325, 0.165, liga(0.32, 0.22)),
    "10119": cuba(46, 0.39, 0.3, 0.13, liga(0.27, 0.17)),
    /* tanques e mictório */
    "51263": { pag: 50, v: { Largura: 0.5, Profundidade: 0.38 }, falta: { Altura: "tanque suspenso: o desenho não cota a altura sobre o piso (C = 280 mm é a altura da louça)" } },
    "51260/51203": { pag: 50, v: { Largura: 0.535, Profundidade: 0.485, Altura: 0.825 } },
    "51261/51203": { pag: 50, v: { Largura: 0.59, Profundidade: 0.52, Altura: 0.845 } },
    "51262/51203": { pag: 50, v: { Largura: 0.655, Profundidade: 0.565, Altura: 0.84 } },
    "51264": { pag: 50, v: { Largura: 0.59, Profundidade: 0.52, Altura: 0.845 } },
    "08280": { pag: 52, v: { Largura: 0.345, Profundidade: 0.315, Altura: 0.565, Agua_altura: 0.675, Esgoto_altura: 0.115 } }
  };
  /* Linhas que a leitura do catálogo montou errado (medida da peça vizinha) e que repetem um código já oferecido: saem da lista, o id fica. */
  var REPETIDOS = {
    "t-celite-73050-830": "traz 420 × 420 × 160 mm, que são do 73061",
    "t-celite-73097-833": "repete o 73097 sem profundidade nem altura",
    "t-celite-54005-56202-783": "traz as cotas do bidê 54401"
  };
  /* hid:fisica-fim */

  function copia(o) { return JSON.parse(JSON.stringify(o)); }
  function fonte(fab, pag) { return fab + ", catálogo geral, pág. " + pag + " (desenho cotado deste código)"; }

  /* tira do "Conferir" os parâmetros conferidos; o que o desenho não cota continua, com o motivo escrito */
  function conferir(t, ok, falta, aviso) {
    var fora = {}, resta;
    ok.forEach(function (n) { fora[n] = 1; });
    Object.keys(falta || {}).forEach(function (n) { fora[n] = 1; });
    resta = (t.conferir || []).filter(function (c) { return !fora[String(c).split(" (")[0]]; });
    Object.keys(falta || {}).forEach(function (n) { resta.push(n + " (" + falta[n] + ")"); });
    t.conferir = resta;
    t.valores.Conferir = resta.join("; ");
    t.valores.A_conferir = resta.length > 0;
    t.avisos = (t.avisos || []).filter(function (a) { return !/^Volume envolvente esquemático/.test(a); });
    t.avisos.unshift(aviso);
  }

  function metais(fam, tabela) {
    var novos = [], feito = {}, padrao = padroes(fam);
    fam.tipos.forEach(function (t) { feito[t.id] = 1; });
    fam.tipos.forEach(function (t) {
      var d = (tabela || METAIS)[t.valores.Codigo], ok, n, muda;
      if (!d || t.valores.Fabricante !== "Docol") return;
      /* idempotente: o "-ficha" não gera outro, e o antigo (já legado) não é refeito */
      if (/-ficha$/.test(t.id) || feito[t.id + "-ficha"]) return;
      muda = Object.keys(d.v).some(function (n) { var a = t.valores[n] != null ? t.valores[n] : padrao[n]; return Math.abs(Number(a) - d.v[n]) > 1e-9; }) || (d.uso != null && t.valores.Uso_metal !== d.uso) || !!d.forma;   /* hid:ok tolerância de comparação */
      /* ⚠ PROJETO SALVO: a peça colocada guarda só o id do tipo. Medida ou forma diferente vai para "<id>-ficha"; o id de antes fica igual */
      if (muda) {
        n = copia(t); n.id = t.id + "-ficha"; n.nome = (d.nome ? "Docol " + t.valores.Codigo + " — " + d.nome : t.nome) + " — medidas da ficha";
        if (d.nome) n.valores.Descricao_ficha = d.nome;
        Object.keys(d.v).forEach(function (p) { n.valores[p] = d.v[p]; });
        Object.keys(d.forma || {}).forEach(function (p) { n.valores[p] = d.forma[p]; });
        if (d.uso != null) n.valores.Uso_metal = d.uso;
        t.legado = true; novos.push([t, n]);
      } else n = t;
      n.valores.Pagina_cotas = d.pag;
      if (d.cotas) n.valores.Cotas_ficha = d.cotas;   /* a medida do tipo tem de aparecer no texto lido do desenho */
      ok = Object.keys(d.v).filter(function (p) { return !(d.falta || {})[p]; });
      conferir(n, ok, d.falta, (ok.length ? "Conferido em " + fonte("Docol", d.pag) + ": " + ok.join(", ").toLowerCase() : "Forma pelo desenho cotado (" + d.pag + ")") + (d.nota ? "; " + d.nota : "") + ".");
    });
    novos.forEach(function (x) { fam.tipos.splice(fam.tipos.indexOf(x[0]), 0, x[1]); });
    /* o modelo com desenho toma o LUGAR (posição e lista) do que era oferecido no mesmo uso: o 1º da lista continua sendo do mesmo uso */
    (TROCA[fam.id] || []).forEach(function (par) {
      var i = indice(fam.tipos, par[0]), j = indice(fam.tipos, par[1]), sai, entra;
      if (i < 0 || j < 0) return;
      sai = fam.tipos[i]; entra = fam.tipos[j];
      if (sai.legado || !entra.legado || entra.oculta) return;
      sai.legado = true; delete entra.legado;
      fam.tipos[i] = entra; fam.tipos[j] = sai;
    });
  }
  function indice(tipos, codigo) { var i; for (i = 0; i < tipos.length; i++) if (tipos[i].valores.Codigo === codigo) return i; return -1; }

  function padroes(fam) {
    var o = {};
    (fam.parametros || []).forEach(function (p) { o[p.nome] = p.padrao !== undefined ? p.padrao : p.valor; });
    return o;
  }

  function loucas(fam) {
    var novos = [], padrao = padroes(fam);
    fam.tipos.forEach(function (t) {
      var d = LOUCAS[t.valores.Codigo], v = {}, muda, n;
      /* idempotente: o "-ficha" não gera outro */
      if (t.valores.Fabricante !== "Celite" || t.legado || /-ficha$/.test(t.id)) return;
      if (REPETIDOS[t.id]) { t.legado = true; return; }
      if (!d) return;
      Object.keys(d.v).forEach(function (p) { if (d.v[p] != null) v[p] = d.v[p]; });
      muda = Object.keys(v).some(function (p) { var a = t.valores[p] != null ? t.valores[p] : padrao[p]; return Math.abs(Number(a) - v[p]) > 1e-9; }) || !!d.forma;   /* hid:ok tolerância de comparação */
      if (muda) {
        n = copia(t); n.id = t.id + "-ficha"; n.nome = t.nome + " — medidas da ficha";
        Object.keys(v).forEach(function (p) { n.valores[p] = v[p]; });
        Object.keys(d.forma || {}).forEach(function (p) { n.valores[p] = d.forma[p]; });   /* desenho da peça, não cota */
        t.legado = true; novos.push([t, n]);
      } else {
        n = t;
        /* cota do desenho igual ao padrão da família: fica escrita no tipo (a medida é a mesma). Sem isto o tipo dizia "conferido" sem dizer quanto,
           e mudar o padrão da família mudaria a peça sem aviso */
        Object.keys(v).forEach(function (p) { if (n.valores[p] == null) n.valores[p] = v[p]; });
      }
      n.valores.Pagina_cotas = d.pag;
      if (d.cotas) n.valores.Cotas_ficha = d.cotas;
      conferir(n, Object.keys(v), d.falta, "Conferido em " + fonte("Celite", d.pag) + ": " + Object.keys(v).join(", ").toLowerCase().replace(/_/g, " ") + ".");
      formaPropria(n);
    });
    novos.forEach(function (x) { fam.tipos.splice(fam.tipos.indexOf(x[0]), 0, x[1]); });
    miniatura(fam);
  }
  /* A miniatura do cartão sai do 2º tipo da família quando ninguém diz outro (tools/hid-icones.html), e o 2º virou o "legado", de forma genérica: a pessoa via no cartão uma
     peça e colocava outra. No lavatório com coluna é o 54005/54201, porque o primeiro da lista (58004) tem pernas de metal no lugar da coluna */
  var MINIATURA = { "hid-lavatorio-coluna": /^54005\/54201/ };   // hid:ok códigos do catálogo Celite
  function miniatura(fam) {
    var t = fam.tipos.filter(function (x) { return !x.legado && x.valores.Desenho_louca && (!MINIATURA[fam.id] || MINIATURA[fam.id].test(x.valores.Codigo)); })[0];
    if (t && !fam.tipoIcone) fam.tipoIcone = t.id;
  }
  /* a forma do próprio código (js/hidloucaforma.js). ⚠ Só entra no tipo que já está nas cotas da ficha: o tipo "legado" (projeto antigo) continua com a forma e
     as medidas de sempre. Não muda cota nem boca — só diz de qual desenho sai a malha */
  function formaPropria(t) {
    var F = global.HidLoucaForma, c, l, k;
    if (!F && typeof require === "function") { try { F = require("./hidloucaforma.js"); } catch (e) {} }
    if (!F) return;
    c = String(t.valores.Codigo || "").split("/"); l = Number(c[0]); k = Number(c[1]);
    if (F.bacia(l) || F.lav(l) || F.cuba(l)) t.valores.Desenho_louca = l;
    /* mictório 08280 (pág. 52): a mesma regra do tanque, só com a largura e a profundidade da ficha */
    if (l === 8280 && Math.abs(t.valores.Largura * 1000 - 345) < 1 && Math.abs(t.valores.Profundidade * 1000 - 315) < 1) t.valores.Desenho_louca = l;   // hid:ok cotas B e A da ficha
    /* tanque: o desenho só vale com a largura e a profundidade dele (o 51263 antigo, com as medidas de outro, fica na forma geral) */
    var T = F.tanque && F.tanque(l);
    if (T && Math.abs(t.valores.Largura * 1000 - T.B) < 1 && Math.abs(t.valores.Profundidade * 1000 - T.A) < 1) t.valores.Desenho_louca = l;
    if (F.cuba(l)) {
      /* onde a torneira sai, para os engates chegarem nela: o furo do desenho ou, sem furo na louça, 5 cm atrás dela */
      var D = F.cuba(l), fr = 0, v = t.valores; D.r.forEach(function (p) { if (p[0] > fr) fr = p[0]; });
      v.Torneira_recuo = D.tn ? Math.round(D.tn[0] / fr * v.Profundidade * 1e4) / 1e4 : -0.05;   // hid:ok arredonda a décimo de milímetro; 5 cm = o recuo que js/hidlouca.js já usa
      v.Borda_tampo = Math.round((D.tp - (D.dp || 0)) / D.C * v.Altura_cuba * 1e4) / 1e4;   // hid:ok arredonda a décimo de milímetro
    }
    /* a página 16 cota o 58004 com o toalheiro e as pernas de METAL (58903); a coluna de louça 58201 é a opção de venda, e o desenho dela está no 58002 */
    if (l === 58004) k = 58903;   // hid:ok códigos do catálogo Celite, pág. 16
    if (F.lav(l) && F.coluna(k)) t.valores.Desenho_coluna = k;
  }

  /* ORÇAMENTO DAS LOUÇAS CELITE (28/12/2026). Antes nenhum tipo tinha código: a bacia e o lavatório colocados à mão ou pelo Traçar saíam do Orçamento do
     modelo como "sem código". Base SINAPI MG 06/2026 (data/sinapi-MG-analitico.json); a descrição e os insumos de cada composição foram lidos um a um:
       86888  bacia com caixa acoplada — o insumo dela é a louça de sifão APARENTE, sem assento        100878  a mesma, de sifão OCULTO/carenado, sem assento
       95469  bacia convencional de sifão aparente, com o tubo de ligação, sem assento                86903/86902  lavatório com coluna 54 x 44 / 44 x 35 cm
       86904  lavatório suspenso sem coluna 40 x 30 cm                                                 86887 engate de inox · 100849 e 100851 assento comum e infantil
       86905 misturador de mesa · 86881 sifão garrafa cromado · 86877 válvula cromada: os metais que a peça DESENHA (parâmetro Com_metais). É a mesma soma da
       86940, "lavatório com coluna, com misturador, sifão, válvula e engates".
       86901 cuba de embutir oval 35 x 50 cm · 86915 torneira de mesa de lavatório, padrão médio: a base só tem ESSA cuba de louça com preço (a redonda, 106773, sai
       sem ele; a de sobrepor oval e a retangular existem só como insumo, sem a instalação: 11696 e 10427). As demais cubas ficam sem código.
     ⚠ SÓ A COMPOSIÇÃO QUE DESCREVE A PEÇA. O tipo de sifão sai da foto do catálogo; a medida do lavatório aceita 12 % de diferença para a da composição
       ("ou equivalente"). O que não tem fica SEM código, com o motivo em `semPreco`. Ficam de fora de propósito as que a base publica sem o preço da louça
       (106771, 106775 e o assento 100850): elas somariam quase nada e a peça pareceria orçada.
     ⚠ `equivale` = as composições que são a MESMA peça. O "Equipar ambiente" e a pessoa já davam o código pela instância (100878, 86932, 86940...); sem esta
       lista, o projeto salvo passaria a pagar a mesma louça duas vezes (js/orcmodelo.js daFamilia). */
  var EQ = { bacia: ["86888", "86931", "86932", "100878", "106771", "95469", "95471", "100848"],
    lavatorio: ["86902", "86903", "86904", "86939", "86940", "86941", "86942", "86943", "106775"],
    assento: ["100849", "100850", "100851"], engate: ["86884", "86885", "86886", "86887"], sifao: ["86881", "86882", "86883"], valvula: ["86877", "86879"],
    misturador: ["86905", "86906", "86915", "100853", "100854", "106778", "106779"],
    cuba: ["86901", "86937", "86938", "106773", "93396", "86947"],
    /* o tanque só e os conjuntos com sifão, válvula e torneira: quem já pôs um deles na instância não paga a peça duas vezes */
    tanque: ["86872", "86874", "86875", "86876", "86919", "86920", "86921", "86922", "86923", "86924", "86925", "86926", "86927", "86928", "86929", "86930"] };   /* as duas últimas são a bancada de lavatório pronta, com a cuba e os metais */
  var SEM_COLUNA_SUSPENSA = "a SINAPI não tem o lavatório com coluna suspensa com o preço da louça (a 106775 é a de PCD e sai sem ele): cotar com o fornecedor";
  var SEM_PCD = "bacia de altura para pessoa com deficiência sem composição que a descreva com o preço da louça: cotar com o fornecedor";
  var SEM_CUBA = "a SINAPI só tem com preço a cuba de embutir oval de 35 x 50 cm (86901): cotar com o fornecedor", SO_INSUMO = "a SINAPI tem só a louça, sem a instalação (insumo ";
  /* TANQUE (30/12/2026): a capacidade é a da pág. 50 do catálogo Celite; a base só tem o de louça com coluna de 30 L (86872) e o suspenso de 20 L (86874) */
  function semTanque(litros) { return "tanque com coluna de " + litros + " L: a SINAPI tem o de louça com coluna de 30 L (86872): cotar com o fornecedor"; }
  var ORC_LOUCAS = {
    "hid-cuba-apoio": { equivale: EQ.cuba, servicos: ["torneiraCuba", "misturadorCuba", "engateCuba", "sifao", "valvula", "bancada"], todos: { torneira: "86915", misturador: "86905", engate: "86887", sifao: "86881", valvula: "86877" }, tipos: {
      "76117": { c: "86901" }, "10129": { falta: "a composição da cuba redonda (106773) é publicada sem o preço da louça: cotar com o fornecedor" },
      "10148": { falta: SO_INSUMO + "11696): cotar com o fornecedor" }, "10136": { falta: SO_INSUMO + "10427): cotar com o fornecedor" },
      "10119": { falta: "cuba oval de 39 x 30 cm: " + SEM_CUBA }, "32048": { falta: SEM_CUBA + "; a torneira de parede também" } },
      demais: { falta: SEM_CUBA } },
    "hid-bacia-caixa-acoplada": { equivale: EQ.bacia, servicos: ["engate1", "assento"], todos: { engate: "86887" }, tipos: {
      "54361": { c: "100878", s: { assento: "100849" } }, "54359": { falta: SEM_PCD },
      "91357": { falta: "saída de esgoto pela parede: a composição da bacia é a de saída no piso, cotar com o fornecedor", s: { assento: "100849" } },
      "08255": { falta: "bacia infantil com caixa acoplada sem composição (a 100848 é a convencional): cotar com o fornecedor", s: { assento: "100851" } } },
      demais: { c: "86888", s: { assento: "100849" } } },
    "hid-bacia-convencional": { equivale: EQ.bacia, servicos: ["assento"], tipos: {
      "54321": { falta: "bacia convencional de sifão oculto sem composição (a 95469 é a de sifão aparente): cotar com o fornecedor", s: { assento: "100849" } },
      "54309": { falta: SEM_PCD } },
      demais: { c: "95469", s: { assento: "100849" } } },
    "hid-lavatorio-coluna": { equivale: EQ.lavatorio, servicos: ["misturador", "engate2", "sifao", "valvula"], todos: { misturador: "86905", engate: "86887", sifao: "86881", valvula: "86877" }, tipos: {
      "02007": { c: "86902" }, "71001": { c: "86902" }, "91038": { c: "86904" },
      "58004": { falta: "lavatório com toalheiro e pernas de metal sem composição: cotar com o fornecedor" },
      "10165": { falta: "lavatório de semiencaixe sem composição: cotar com o fornecedor" }, "04013": { falta: "lavatório de canto sem composição: cotar com o fornecedor" },
      "32036": { falta: "lavatório suspenso de 52,5 x 35,5 cm sem composição (a 86904 é a de 40 x 30): cotar com o fornecedor", parede: true },
      "04038": { falta: "lavatório oratório sem composição: cotar com o fornecedor", parede: true } },
      demais: { c: "86903" } },
    "hid-tanque-lavar": { equivale: EQ.tanque, servicos: ["sifaoTanque", "valvulaTanque"], todos: { sifao: "86883", valvula: "86877" }, tipos: {
      "51262": { c: "86872" }, "51260": { falta: semTanque(18) }, "51261": { falta: semTanque(22) }, "51264": { falta: semTanque(22) },   // hid:ok capacidades da pág. 50 do catálogo Celite
      "51263": { falta: "tanque suspenso sem a capacidade impressa no catálogo (a 86874 é a de 20 L): cotar com o fornecedor" } },
      demais: { falta: "tanque sem composição que descreva a peça: cotar com o fornecedor" } },
    "hid-mictorio": { equivale: ["100858", "100859"], servicos: [], tipos: { "08280": { c: "100858" } },   /* sifonado, com a válvula de descarga: o que a peça desenha */
      demais: { falta: "mictório sem composição que descreva a peça: cotar com o fornecedor" } },
    "hid-lavatorio-suspenso": { equivale: EQ.lavatorio, servicos: ["misturador", "engate2", "sifao", "valvula"], todos: { misturador: "86905", engate: "86887", sifao: "86881", valvula: "86877" }, tipos: {}, demais: { falta: SEM_COLUNA_SUSPENSA } } };
  var SERV_LOUCAS = {
    engate1: { id: "engate", descricao: "Engate flexível da caixa acoplada", unidade: "un", quantidade: "1", equivale: EQ.engate },
    assento: { id: "assento", descricao: "Assento sanitário", unidade: "un", quantidade: "1", equivale: EQ.assento },
    misturador: { id: "misturador", descricao: "Misturador ou torneira do lavatório (desligue \"Com metais\" quando for outra família)", unidade: "un", quantidade: "se(Com_metais; 1; 0)", alternativa: true, equivale: EQ.misturador },
    torneiraCuba: { id: "torneira", descricao: "Torneira de mesa da cuba, só água fria (desligue \"Com metais\" quando for outra família)", unidade: "un", quantidade: "se(Com_metais; se(Torneira_de_parede; 0; se(Agua_quente; 0; 1)); 0)", alternativa: true, equivale: EQ.misturador },
    misturadorCuba: { id: "misturador", descricao: "Misturador de mesa da cuba (com água quente)", unidade: "un", quantidade: "se(Com_metais; se(Torneira_de_parede; 0; se(Agua_quente; 1; 0)); 0)", alternativa: true, equivale: EQ.misturador },
    engateCuba: { id: "engate", descricao: "Engate flexível da torneira da cuba (dois com misturador)", unidade: "un", quantidade: "se(Com_metais; se(Torneira_de_parede; 0; se(Agua_quente; 2; 1)); 0)", alternativa: true, equivale: EQ.engate },
    /* pedido 247: a pedra ligada ("Com_pedra") vira linha PENDENTE com o motivo — as composições de bancada da SINAPI (86889, 86895, 106780) são só o tampo de granito cinza de 60 cm, sem saia */
    bancada: { id: "bancada", descricao: "Bancada de pedra sob a cuba (tampo, saia e frontão)", unidade: "un", quantidade: "se(Com_pedra; 1; 0)",
      falta: "a SINAPI não tem composição de bancada com saia e frontão: cotar com a marmoraria (ou montar em Arquitetura › Marmoraria)" },
    engate2: { id: "engate", descricao: "Engates flexíveis do lavatório (água fria e quente)", unidade: "un", quantidade: "se(Com_metais; 2; 0)", alternativa: true, equivale: EQ.engate },
    sifao: { id: "sifao", descricao: "Sifão do lavatório", unidade: "un", quantidade: "se(Com_metais; 1; 0)", alternativa: true, equivale: EQ.sifao },
    valvula: { id: "valvula", descricao: "Válvula de escoamento do lavatório", unidade: "un", quantidade: "se(Com_metais; 1; 0)", alternativa: true, equivale: EQ.valvula },
    sifaoTanque: { id: "sifao", descricao: "Sifão do tanque", unidade: "un", quantidade: "se(Com_metais; 1; 0)", alternativa: true, equivale: EQ.sifao },
    valvulaTanque: { id: "valvula", descricao: "Válvula de escoamento do tanque", unidade: "un", quantidade: "se(Com_metais; 1; 0)", alternativa: true, equivale: EQ.valvula } };
  function orcamentoLoucas(fam) {
    var O = ORC_LOUCAS[fam.id]; if (!O || fam.servicos) return;
    fam.quantitativo.equivale = O.equivale.slice();
    fam.servicos = O.servicos.map(function (k) { return copia(SERV_LOUCAS[k]); });
    fam.tipos.forEach(function (t) {
      var d, cs = {}, rot;
      if (t.valores.Fabricante !== "Celite") return;
      d = O.tipos[String(t.valores.Codigo).split("/")[0]] || O.demais;
      Object.keys(O.todos || {}).forEach(function (k) { cs[k] = O.todos[k]; });
      Object.keys(d.s || {}).forEach(function (k) { cs[k] = d.s[k]; });
      /* torneira na parede (água acima da borda): não há engate, e a SINAPI só tem torneira e misturador de MESA para lavatório */
      if (d.parede) { cs.misturador = ""; cs.engate = ""; }
      if (d.c) t.codigo = d.c; else t.semPreco = d.falta;
      t.codigos = cs;
      rot = Object.keys(cs).filter(function (k) { return cs[k]; }).map(function (k) { return k + " " + cs[k]; }).join(", ");
      (t.avisos || (t.avisos = [])).push("Orçamento (SINAPI 06/2026): " + (d.c ? "louça " + d.c : "louça SEM código — " + d.falta) + (rot ? "; " + rot : "") + (d.parede ? "; torneira de parede a cotar" : "") + ".");
    });
  }

  /* VÁLVULAS DE DESCARGA DECA: largura × altura da placa de cada acabamento, lidas no desenho cotado do Catálogo Hydra (págs. impressas
     437 a 448; conferidas de novo em 26/12/2026). Na Conforto a altura do tipo vai até o fim da alavanca (173). A profundidade continua em
     "Conferir": é o corpo embutido mais a placa, soma que depende de quanto o corpo fica dentro da parede. */
  /* hid:fisica-inicio — cotas do fabricante, fonte no comentário acima */
  var VALVULAS = { "2553": [0.130, 0.130, 437], "2545": [0.110, 0.090, 438], "2545PRO": [0.112, 0.091, 439], "2545KD": [0.110, 0.090, 440],
    "2565": [0.110, 0.090, 441], "2565PRO": [0.112, 0.090, 442], "2565CONF": [0.112, 0.173, 443], "2525": [0.100, 0.100, 444],
    "2555": [0.111, 0.111, 445], "2550": [0.107, 0.096, 446], "2590": [0.110, 0.112, 447], "2551": [0.111, 0.113, 448] };
  /* hid:fisica-fim */
  function valvulas(fam) {
    fam.tipos.forEach(function (t) {
      var c = String(t.valores.Codigo || ""), m = /^(\d{4})\./.exec(c), d;   /* hid:ok os quatro dígitos são o formato do código */
      if (!m || t.valores.Fabricante !== "Deca" || t.valores.Pagina_cotas) return;
      d = VALVULAS[m[1] + (/\.PRO$/.test(c) ? "PRO" : (/\.CONF$/.test(c) ? "CONF" : (/\.KD$/.test(c) ? "KD" : "")))] || VALVULAS[m[1]];
      /* ⚠ só sai do "Conferir" o que o tipo já tem igual ao desenho: valor diferente continua acusado */
      if (!d || Math.abs(t.valores.Largura - d[0]) > 0.0005 || Math.abs(t.valores.Altura - d[1]) > 0.0005) return;   /* hid:ok meio milímetro: tolerância de comparação */
      t.valores.Pagina_cotas = d[2];
      t.valores.Cotas_ficha = (t.valores.Cotas_ficha ? t.valores.Cotas_ficha + "; " : "") + "placa " + Math.round(d[0] * 1000) + " x " + Math.round(d[1] * 1000) + " mm (Catálogo Hydra, pág. " + d[2] + ")";   /* hid:ok metro para milímetro, só no texto */
      conferir(t, ["Largura", "Altura"], null, "Largura e altura conferidas no desenho cotado do Catálogo Válvulas Hydra, pág. " + d[2] + ".");
    });
  }

  /* ⚠ 00333400 é a VÁLVULA do Chuveiro Alta Segurança (catálogo, pág. 166, linha E), não um chuveiro: sai da lista, e o projeto que já a
     usa continua abrindo com o mesmo id */
  function chuveiros(fam) {
    metais(fam, CHUVEIROS);
    /* ⚠ o 00332906 (Alta Segurança) é o PRIMEIRO tipo da família: é o que entra quando a pessoa coloca "Chuveiro" e o que o traçado usa.
       Não recebe o desenho cotado dele de propósito: a ficha pede outra profundidade e não pede pressão, e trocar o padrão muda o ralo do box
       e a altura da caixa-d'água em projeto novo. Aqui só o NOME é corrigido: o catálogo (pág. 166) diz 200 a 300 mm de parede, não 100 a 200 */
    fam.tipos.forEach(function (t) {
      if (t.valores.Codigo !== "00332906" || t.valores.Fabricante !== "Docol") return;
      t.valores.Descricao_ficha = "Chuveiro Alta Segurança 200 - 300 mm";
      t.nome = "Docol 00332906 — " + t.valores.Descricao_ficha;
    });
    fam.tipos.forEach(function (t) {
      if (t.valores.Codigo !== "00333400" || t.valores.Fabricante !== "Docol" || t.legado) return;
      t.legado = true;
      (t.avisos || (t.avisos = [])).unshift("Este código é a válvula do Chuveiro Alta Segurança (catálogo geral Docol, pág. 166), não um chuveiro. Troque pelo 00332906 e peça a válvula à parte.");
    });
  }
  /* REGISTROS (27/12/2026). Tigre: Ficha Técnica "Registros de Esfera", fev/2026, págs. 6 e 7 (a tabela de cotas é a mesma da página do produto em
     tigre.com.br, consultada em 27/12/2026). Docol: catálogo geral, pág. 164. Substitui a caixa antiga (RFA/reserva) num tipo "-ficha": o
     comprimento entre as pontas é outro (VS 20 mm: 74, era 87,4). Borboleta: a página do produto lista 27950175/27950183 para o mesmo desenho;
     o catálogo predial vende o mesmo produto como 100002625/100002626. */
  var TG_FT_REGISTROS = "https://tigresite.s3.amazonaws.com/2026/02/FT_Registros-de-Esfera-2026.pdf";
  /* hid:fisica-inicio — cotas do fabricante, fonte no comentário acima */
  var REGISTROS = {
    "27958001": { pag: 6, forma: { Desenho_registro: 1, Alavanca_largura: 0.076 }, cotas: "A 74 (entre as pontas), B 56 (do eixo ao topo da borboleta), C 76 (borboleta), E1 50 (corpo), L 16 (bolsa); altura total 81 = B + E1 / 2 (mm)", v: { Comprimento: 0.074, Altura: 0.081, Profundidade: 0.05 } },
    "27958028": { pag: 6, forma: { Desenho_registro: 1, Alavanca_largura: 0.08 }, cotas: "A 87,9 (entre as pontas), B 64 (do eixo ao topo da borboleta), C 80 (borboleta), E1 61 (corpo), L 18,5 (bolsa); altura total 94,5 = B + E1 / 2 (mm)", v: { Comprimento: 0.0879, Altura: 0.0945, Profundidade: 0.061 } },
    "27958044": { pag: 6, forma: { Desenho_registro: 1, Alavanca_largura: 0.09 }, cotas: "A 99,5 (entre as pontas), B 70 (do eixo ao topo da borboleta), C 90 (borboleta), E1 68 (corpo), L 22 (bolsa); altura total 104 = B + E1 / 2 (mm)", v: { Comprimento: 0.0995, Altura: 0.104, Profundidade: 0.068 } },
    "27958060": { pag: 6, forma: { Desenho_registro: 1, Alavanca_largura: 0.11 }, cotas: "A 118,6 (entre as pontas), B 74 (do eixo ao topo da borboleta), C 110 (borboleta), E1 83 (corpo), L 26 (bolsa); altura total 115,5 = B + E1 / 2 (mm)", v: { Comprimento: 0.1186, Altura: 0.1155, Profundidade: 0.083 } },
    "27958087": { pag: 6, forma: { Desenho_registro: 1, Alavanca_largura: 0.14 }, cotas: "A 138,2 (entre as pontas), B 96,5 (do eixo ao topo da borboleta), C 140 (borboleta), E1 96 (corpo), L 31 (bolsa); altura total 144,5 = B + E1 / 2 (mm)", v: { Comprimento: 0.1382, Altura: 0.1445, Profundidade: 0.096 } },
    "27958109": { pag: 6, forma: { Desenho_registro: 1, Alavanca_largura: 0.17 }, cotas: "A 165,1 (entre as pontas), B 107 (do eixo ao topo da borboleta), C 170 (borboleta), E1 115 (corpo), L 36 (bolsa); altura total 164,5 = B + E1 / 2 (mm)", v: { Comprimento: 0.1651, Altura: 0.1645, Profundidade: 0.115 } },
    "27958281": { pag: 6, forma: { Desenho_registro: 1, Alavanca_largura: 0.076 }, cotas: "A 78 (entre as pontas), B 56 (do eixo ao topo da borboleta), C 76 (borboleta), E1 50 (corpo), L 17 (bolsa); altura total 81 = B + E1 / 2 (mm)", v: { Comprimento: 0.078, Altura: 0.081, Profundidade: 0.05 } },
    "27958303": { pag: 6, forma: { Desenho_registro: 1, Alavanca_largura: 0.08 }, cotas: "A 87,9 (entre as pontas), B 64 (do eixo ao topo da borboleta), C 80 (borboleta), E1 61 (corpo), L 18,5 (bolsa); altura total 94,5 = B + E1 / 2 (mm)", v: { Comprimento: 0.0879, Altura: 0.0945, Profundidade: 0.061 } },
    "27958320": { pag: 6, forma: { Desenho_registro: 1, Alavanca_largura: 0.09 }, cotas: "A 99,5 (entre as pontas), B 70 (do eixo ao topo da borboleta), C 90 (borboleta), E1 68 (corpo), L 22 (bolsa); altura total 104 = B + E1 / 2 (mm)", v: { Comprimento: 0.0995, Altura: 0.104, Profundidade: 0.068 } },
    "27958346": { pag: 6, forma: { Desenho_registro: 1, Alavanca_largura: 0.11 }, cotas: "A 113,6 (entre as pontas), B 74 (do eixo ao topo da borboleta), C 110 (borboleta), E1 83 (corpo), L 24,5 (bolsa); altura total 115,5 = B + E1 / 2 (mm)", v: { Comprimento: 0.1136, Altura: 0.1155, Profundidade: 0.083 } },
    "27958362": { pag: 6, forma: { Desenho_registro: 1, Alavanca_largura: 0.14 }, cotas: "A 127,2 (entre as pontas), B 96 (do eixo ao topo da borboleta), C 140 (borboleta), E1 96 (corpo), L 24,5 (bolsa); altura total 144 = B + E1 / 2 (mm)", v: { Comprimento: 0.1272, Altura: 0.144, Profundidade: 0.096 } },
    "27958389": { pag: 6, forma: { Desenho_registro: 1, Alavanca_largura: 0.17 }, cotas: "A 152 (entre as pontas), B 107 (do eixo ao topo da borboleta), C 170 (borboleta), E1 115 (corpo), L 28,5 (bolsa); altura total 164,5 = B + E1 / 2 (mm)", v: { Comprimento: 0.152, Altura: 0.1645, Profundidade: 0.115 } },
    "300000788": { pag: 6, forma: { Desenho_registro: 2, Alavanca_largura: 0.161 }, cotas: "A 228 (entre as pontas), B 112,5 (do eixo ao topo da alavanca), C 161 (alavanca), L 40 (bolsa); porca 140 e altura total 182,5 pela proporção do desenho (mm)", v: { Comprimento: 0.228, Altura: 0.1825, Profundidade: 0.14 }, falta: { Altura: "B é cotado; o total soma metade da porca, que a ficha não cota", Profundidade: "a ficha não cota o diâmetro da porca; vale a proporção do desenho" } },
    "300000789": { pag: 6, forma: { Desenho_registro: 2, Alavanca_largura: 0.2 }, cotas: "A 269 (entre as pontas), B 160,5 (do eixo ao topo da alavanca), C 200 (alavanca), L 48 (bolsa); porca 164 e altura total 242,5 pela proporção do desenho (mm)", v: { Comprimento: 0.269, Altura: 0.2425, Profundidade: 0.164 }, falta: { Altura: "B é cotado; o total soma metade da porca, que a ficha não cota", Profundidade: "a ficha não cota o diâmetro da porca; vale a proporção do desenho" } },
    "300000792": { pag: 6, forma: { Desenho_registro: 2, Alavanca_largura: 0.24 }, cotas: "A 309 (entre as pontas), B 173,5 (do eixo ao topo da alavanca), C 240 (alavanca), L 56 (bolsa); porca 189 e altura total 268 pela proporção do desenho (mm)", v: { Comprimento: 0.309, Altura: 0.268, Profundidade: 0.189 }, falta: { Altura: "B é cotado; o total soma metade da porca, que a ficha não cota", Profundidade: "a ficha não cota o diâmetro da porca; vale a proporção do desenho" } },
    "27950302": { pag: 6, forma: { Desenho_registro: 3, Alavanca_largura: 0.063 }, cotas: "C 63 (entre as pontas e largura da borboleta), h 57 (altura total); largura 32,7 da caixa do fabricante (mm)", v: { Comprimento: 0.063, Altura: 0.057, Profundidade: 0.0327 } },
    "27950310": { pag: 6, forma: { Desenho_registro: 3, Alavanca_largura: 0.07 }, cotas: "C 70 (entre as pontas e largura da borboleta), h 65,7 (altura total); largura 40,6 da caixa do fabricante (mm)", v: { Comprimento: 0.07, Altura: 0.0657, Profundidade: 0.0406 } },
    "27950329": { pag: 6, forma: { Desenho_registro: 3, Alavanca_largura: 0.09 }, cotas: "C 90 (entre as pontas e largura da borboleta), h 78,6 (altura total); largura 52,4 da caixa do fabricante (mm)", v: { Comprimento: 0.09, Altura: 0.0786, Profundidade: 0.0524 } },
    "27950337": { pag: 6, forma: { Desenho_registro: 3, Alavanca_largura: 0.104 }, cotas: "C 104 (entre as pontas e largura da borboleta), h 89,5 (altura total); largura 56,5 da caixa do fabricante (mm)", v: { Comprimento: 0.104, Altura: 0.0895, Profundidade: 0.0565 } },
    "27950345": { pag: 6, forma: { Desenho_registro: 3, Alavanca_largura: 0.12 }, cotas: "C 120 (entre as pontas e largura da borboleta), h 107,7 (altura total); largura 75,3 da caixa do fabricante (mm)", v: { Comprimento: 0.12, Altura: 0.1077, Profundidade: 0.0753 } },
    "27950353": { pag: 6, forma: { Desenho_registro: 3, Alavanca_largura: 0.142 }, cotas: "C 142 (entre as pontas e largura da borboleta), h 121 (altura total); largura 86 da caixa do fabricante (mm)", v: { Comprimento: 0.142, Altura: 0.121, Profundidade: 0.086 } },
    "100002625": { pag: 7, forma: { Desenho_registro: 4 }, cotas: "A 65 (entre as pontas), B 45 (do eixo ao topo da borboleta); corpo 36 e altura total 63 pela proporção do desenho (mm)", v: { Comprimento: 0.065, Altura: 0.063, Profundidade: 0.036 }, falta: { Altura: "B é cotado; o total soma metade do corpo, que a ficha não cota", Profundidade: "a ficha não cota o diâmetro do corpo; vale a proporção do desenho" } },
    "100002626": { pag: 7, forma: { Desenho_registro: 4 }, cotas: "A 75 (entre as pontas), B 47,5 (do eixo ao topo da borboleta); corpo 40 e altura total 67,5 pela proporção do desenho (mm)", v: { Comprimento: 0.075, Altura: 0.0675, Profundidade: 0.04 }, falta: { Altura: "B é cotado; o total soma metade do corpo, que a ficha não cota", Profundidade: "a ficha não cota o diâmetro do corpo; vale a proporção do desenho" } },
    "27940510": { pag: 21, fonte: "Tigre, Catálogo Predial", forma: { Desenho_registro: 6 }, cotas: "comprimento 67,6, canopla Ø 65,7, altura total 129,7 da caixa do fabricante; do eixo ao topo 113,7 = total − meia bolsa de 32 (mm)", v: { Comprimento: 0.0676, Altura: 0.1137, Profundidade: 0.0657 }, falta: { Altura: "a caixa cota o total; a meia bolsa (16 mm) é o tubo de 25 com 3,5 mm de parede" } },
    "27940102": { pag: 21, fonte: "Tigre, Catálogo Predial", forma: { Desenho_registro: 6 }, cotas: "comprimento 66, canopla Ø 65,7, altura total 136,9 da caixa do fabricante; do eixo ao topo 123,4 = total − meia bolsa de 27 (mm)", v: { Comprimento: 0.066, Altura: 0.1234, Profundidade: 0.0657 }, falta: { Altura: "a caixa cota o total; a meia bolsa (13,5 mm) é o tubo de 20 com 3,5 mm de parede" } },
    "00080900": { pag: 164, forma: { Desenho_registro: 5 }, cotas: "comprimento 40, do eixo ao topo da haste 64; sextavado 36 pela proporção do desenho (mm)", v: { Comprimento: 0.04, Altura: 0.064, Profundidade: 0.036 }, falta: { Profundidade: "o desenho não cota o sextavado; vale a proporção" } },
    "00080800": { pag: 164, forma: { Desenho_registro: 5 }, cotas: "comprimento 40, do eixo ao topo da haste 64; sextavado 36 pela proporção do desenho (mm)", v: { Comprimento: 0.04, Altura: 0.064, Profundidade: 0.036 }, falta: { Profundidade: "o desenho não cota o sextavado; vale a proporção" } }
  };
  /* hid:fisica-fim */
  function registros(fam) {
    var novos = [], feito = {};
    fam.tipos.forEach(function (t) { feito[t.id] = 1; });
    fam.tipos.forEach(function (t) {
      var d = REGISTROS[t.valores.Codigo], fab = t.valores.Fabricante, n, ok, tg = fab === "Tigre";
      if (!d || (!tg && fab !== "Docol") || t.legado || /-ficha$/.test(t.id) || feito[t.id + "-ficha"]) return;
      n = copia(t); n.id = t.id + "-ficha"; n.nome = t.nome + " — medidas da ficha";
      Object.keys(d.v).forEach(function (p) { n.valores[p] = d.v[p]; });
      Object.keys(d.forma).forEach(function (p) { n.valores[p] = d.forma[p]; });
      n.valores.Pagina_cotas = d.pag; n.valores.Cotas_ficha = d.cotas;
      if (tg && !d.fonte) {   /* o cromado está no Catálogo Predial, que o tipo já cita */
        n.valores.Link_ficha = TG_FT_REGISTROS; n.valores.Arquivo_ficha = "Tigre - Ficha Tecnica Registros de Esfera 2026.pdf";
        n.valores.Edicao_ficha = "Ficha Técnica Registros de Esfera, fevereiro/2026 (consultada em 27/12/2026)";
      }
      /* o aviso da caixa antiga não vale para este tipo */
      n.avisos = (n.avisos || []).filter(function (a) { return !/^Comprimento, largura e altura: a caixa do registro/.test(a); });
      ok = Object.keys(d.v).filter(function (p) { return !(d.falta || {})[p]; });
      conferir(n, ok, d.falta, "Conferido em " + (d.fonte ? d.fonte + ", pág. " : tg ? "Tigre, Ficha Técnica Registros de Esfera (fev/2026), pág. " : "Docol, catálogo geral, pág. ") + d.pag + (d.fonte ? " (foto) e caixa do fabricante deste código: " : " (desenho cotado deste código): ") + ok.join(", ").toLowerCase() + ".");
      t.legado = true; novos.push([t, n]);
    });
    novos.forEach(function (x) { fam.tipos.splice(fam.tipos.indexOf(x[0]), 0, x[1]); });
  }
  /* RALOS LINEARES TIGRE (27/12/2026): Ficha Técnica "Ralo Linear e Ralo Invisível" (dez/2018), pág. 4, tabela de dimensões. A página do produto
     (tigre.com.br) lista L 542/742/942 por código, que é o comprimento com o engate de emenda; a ficha desenha o canal (508,8/708,8/908,8).
     A ficha cota o total C; a divisão entre canal e bocal é proporção do desenho e continua a conferir. */
  var TG_FT_RALO = "https://tigresite.s3.amazonaws.com/fichastecnica/default/files/produtos/ficha-tecnica/FT_Ralo%20Linear%20e%20Ralo%20Invisi%CC%81vel_Final_4.pdf";
  /* hid:fisica-inicio — cotas do fabricante, fonte no comentário acima */
  var RALOS = {
    "100018902": { des: 1, v: { Comprimento: 0.5088, Largura: 0.072, Altura: 0.0375, Altura_saida: 0.0125 }, cotas: "L 508,8, A 72 (com a aba), B 41 (canal), total C 50, saída D 40; canal 37,5 e saída 12,5 pela proporção do desenho (mm)" },
    "100018903": { des: 1, v: { Comprimento: 0.7088, Largura: 0.072, Altura: 0.0375, Altura_saida: 0.0125 }, cotas: "L 708,8, A 72 (com a aba), B 41 (canal), total C 50, saída D 40; canal 37,5 e saída 12,5 pela proporção do desenho (mm)" },
    "100018904": { des: 1, v: { Comprimento: 0.9088, Largura: 0.072, Altura: 0.0375, Altura_saida: 0.0125 }, cotas: "L 908,8, A 72 (com a aba), B 41 (canal), total C 50, saída D 40; canal 37,5 e saída 12,5 pela proporção do desenho (mm)" },
    "100018905": { des: 2, v: { Comprimento: 0.5088, Largura: 0.072, Altura: 0.0375, Altura_saida: 0.0125 }, cotas: "L 508,8, A 72 (com a aba), B 41 (canal), total C 50, saída D 40; canal 37,5 e saída 12,5 pela proporção do desenho (mm)" },
    "100018906": { des: 2, v: { Comprimento: 0.7088, Largura: 0.072, Altura: 0.0375, Altura_saida: 0.0125 }, cotas: "L 708,8, A 72 (com a aba), B 41 (canal), total C 50, saída D 40; canal 37,5 e saída 12,5 pela proporção do desenho (mm)" },
    "100018907": { des: 2, v: { Comprimento: 0.9088, Largura: 0.072, Altura: 0.0375, Altura_saida: 0.0125 }, cotas: "L 908,8, A 72 (com a aba), B 41 (canal), total C 50, saída D 40; canal 37,5 e saída 12,5 pela proporção do desenho (mm)" },
    "100018911": { des: 3, v: { Comprimento: 0.5088, Largura: 0.072, Altura: 0.0375, Altura_saida: 0.0125 }, cotas: "L 508,8, A 72 (com a aba), B 41 (canal), total C 50, saída D 40; canal 37,5 e saída 12,5 pela proporção do desenho (mm)", nota: "Este código consta como descontinuado no site." },
    "100018912": { des: 3, v: { Comprimento: 0.7088, Largura: 0.072, Altura: 0.0375, Altura_saida: 0.0125 }, cotas: "L 708,8, A 72 (com a aba), B 41 (canal), total C 50, saída D 40; canal 37,5 e saída 12,5 pela proporção do desenho (mm)" },
    "100018913": { des: 3, v: { Comprimento: 0.9088, Largura: 0.072, Altura: 0.0375, Altura_saida: 0.0125 }, cotas: "L 908,8, A 72 (com a aba), B 41 (canal), total C 50, saída D 40; canal 37,5 e saída 12,5 pela proporção do desenho (mm)" },
    "100018899": { des: 4, v: { Comprimento: 0.5088, Largura: 0.072, Altura: 0.0375, Altura_saida: 0.0125 }, cotas: "L 508,8, A 72 (com a aba), B 41 (canal), total C 50, saída D 40; canal 37,5 e saída 12,5 pela proporção do desenho (mm)" },
    "100018900": { des: 4, v: { Comprimento: 0.7088, Largura: 0.072, Altura: 0.0375, Altura_saida: 0.0125 }, cotas: "L 708,8, A 72 (com a aba), B 41 (canal), total C 50, saída D 40; canal 37,5 e saída 12,5 pela proporção do desenho (mm)" },
    "100018901": { des: 4, v: { Comprimento: 0.9088, Largura: 0.072, Altura: 0.0375, Altura_saida: 0.0125 }, cotas: "L 908,8, A 72 (com a aba), B 41 (canal), total C 50, saída D 40; canal 37,5 e saída 12,5 pela proporção do desenho (mm)" },
    "100018896": { des: 5, v: { Comprimento: 0.5088, Largura: 0.072, Altura: 0.039, Altura_saida: 0.013 }, cotas: "L 508,8, A 72 (com a aba), B 50,5 (canal), total C 52, saída D 40; canal 39 e saída 13 pela proporção do desenho (mm)" },
    "100018897": { des: 5, v: { Comprimento: 0.7088, Largura: 0.072, Altura: 0.039, Altura_saida: 0.013 }, cotas: "L 708,8, A 72 (com a aba), B 50,5 (canal), total C 52, saída D 40; canal 39 e saída 13 pela proporção do desenho (mm)" },
    "100018898": { des: 5, v: { Comprimento: 0.9088, Largura: 0.072, Altura: 0.039, Altura_saida: 0.013 }, cotas: "L 908,8, A 72 (com a aba), B 50,5 (canal), total C 52, saída D 40; canal 39 e saída 13 pela proporção do desenho (mm)" }
  };
  /* hid:fisica-fim */
  function ralos(fam) {
    var novos = [], feito = {}, FALTA = { Altura: "a ficha cota o total C; a divisão segue o desenho", Altura_saida: "a ficha cota o total C; a divisão segue o desenho" };
    fam.tipos.forEach(function (t) { feito[t.id] = 1; });
    fam.tipos.forEach(function (t) {
      var d = RALOS[t.valores.Codigo], n;
      if (!d || t.valores.Fabricante !== "Tigre" || t.legado || /-ficha$/.test(t.id) || feito[t.id + "-ficha"]) return;
      n = copia(t); n.id = t.id + "-ficha"; n.nome = t.nome + " — medidas da ficha";
      Object.keys(d.v).forEach(function (p) { n.valores[p] = d.v[p]; });
      n.valores.Desenho_ralo = d.des; n.valores.DN_saida = 40; n.valores.Pagina_cotas = 4; n.valores.Cotas_ficha = d.cotas;   /* hid:ok saída DN 40 e pág. 4 da ficha citada acima */
      n.valores.Link_ficha = TG_FT_RALO; n.valores.Arquivo_ficha = "Tigre - Ficha Tecnica Ralo Linear e Invisivel.pdf";
      n.valores.Edicao_ficha = "Ficha Técnica Ralo Linear e Ralo Invisível, dezembro/2018 (consultada em 27/12/2026)";
      n.avisos = (n.avisos || []).filter(function (a) { return !/^Medidas de reserva/.test(a); });
      conferir(n, ["Comprimento", "Largura", "DN_saida"], FALTA, "Conferido em Tigre, Ficha Técnica Ralo Linear e Ralo Invisível, pág. 4: comprimento, largura e saída DN 40; o total da altura também (" + (d.des === 5 ? "52" : "50") + " mm)." + (d.nota ? " " + d.nota : ""));   /* hid:ok 5 é o número do modelo no desenho da ficha */
      t.legado = true; novos.push([t, n]);
    });
    novos.forEach(function (x) { fam.tipos.splice(fam.tipos.indexOf(x[0]), 0, x[1]); });
  }
  /* TORNEIRAS (30/12/2026): valor só quando o NOME do catálogo diz o que a composição descreve (uso e montagem). Cozinha de mesa e de parede: a SINAPI pede "tubo móvel"
     (86909/86910) e o catálogo não diz que a bica é móvel; inox escovado não é a cromada da 106779; parede de lavatório e jardim não têm composição */
  var ORC_TORNEIRA = {
    "00500906": { c: "86915" }, "00503206": { c: "86915" }, "00548806": { c: "86911" },
    "00406806": { falta: "a SINAPI só tem torneira de cozinha de mesa de tubo móvel (86909) e o catálogo não diz que a bica é móvel: confirmar o modelo ou cotar" },
    "00406706": { falta: "a SINAPI só tem torneira de cozinha de parede de tubo móvel (86910) ou a longa popular (86911), e o catálogo não diz qual é: confirmar o modelo ou cotar" },
    "00428606": { falta: "a SINAPI não tem torneira de parede para lavatório: cotar com o fornecedor" },
    "00534406": { falta: "a SINAPI não tem torneira de jardim (86913/86914 são a de tanque): cotar com o fornecedor" },
    "00108316": { falta: "a 106779 é a torneira de fechamento automático CROMADA; esta é inox escovado: cotar com o fornecedor" }
  };
  function orcamentoTorneiras(fam) {
    fam.tipos.forEach(function (t) {
      var d = !t.legado && t.valores.Fabricante === "Docol" ? ORC_TORNEIRA[String(t.valores.Codigo)] : null; if (!d) return;
      if (d.c) t.codigo = d.c; else t.semPreco = d.falta;
      (t.avisos || (t.avisos = [])).push("Orçamento (SINAPI 06/2026): " + (d.c ? "torneira " + d.c : "SEM código — " + d.falta));
    });
  }

  function aplicar(fam) {
    if (!fam || !fam.tipos) return fam;
    if (/^hid-registro-(esfera|gaveta|pressao)$/.test(fam.id)) registros(fam);
    if (fam.id === "hid-valvula-descarga") valvulas(fam);
    if (fam.id === "hid-ralo-linear") ralos(fam);
    if (fam.id === "hid-chuveiro") chuveiros(fam);
    if (fam.id === "hid-ducha-higienica") metais(fam, DUCHAS);
    if (fam.id === "hid-torneira" || fam.id === "hid-misturador") metais(fam);
    if (fam.id === "hid-torneira") orcamentoTorneiras(fam);
    else if (/^hid-(bacia-caixa-acoplada|bacia-convencional|lavatorio-coluna|lavatorio-suspenso|cuba-apoio|tanque-lavar|mictorio)$/.test(fam.id)) { loucas(fam); orcamentoLoucas(fam); }
    return fam;
  }

  var API = { aplicar: aplicar, ORC_TORNEIRA: ORC_TORNEIRA, VALVULAS: VALVULAS, METAIS: METAIS, CHUVEIROS: CHUVEIROS, DUCHAS: DUCHAS, REGISTROS: REGISTROS, RALOS: RALOS, LOUCAS: LOUCAS, REPETIDOS: REPETIDOS, TROCA: TROCA, ORC_LOUCAS: ORC_LOUCAS };
  global.HidFichaDesenho = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
