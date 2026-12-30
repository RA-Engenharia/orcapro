/* =====================================================================
 * bimvisualinst.js — os MODELOS DE VISTA PRONTOS de INSTALAÇÕES (29/12/2026). Global: BimVisualInst. ES5, puro; a fiação com os geradores fica no fim (ligar).
 *
 * Rogério: "traga estilos também para projetos hidrossanitários e elétricos". A ficha mora em js/bimvisual.js como a dos outros (o campo `inst`); aqui está o que só a
 * instalação tem: a cor, a pena e o traço de cada SISTEMA de tubo, de cada tipo de ponto elétrico, e o cinza da casa por trás.
 *
 *   inst: { disc: "hidraulica" | "eletrica",
 *           pena, penaSimbolo: número da tabela de penas (js/bimmodelovista.js) da linha do tubo e do símbolo na vista,
 *           esconde: { sistema: 1 },                              o que não é desta disciplina e a vista trazia junto
 *           sis: { af, aq, es… : { cor, traco: [mm], padrao } },  por função da tabela HidCores (sem `cor` = a cor de sempre daquele sistema)
 *           ele: { luz, tom, int, qd, eletroduto, fase, neutro, terra, retorno, texto: "#cor" },
 *           arq: { parede, contorno, linha },                     a casa de fundo nas folhas geradas
 *           moldura: "#cor", conexao: "#cor" (o corpo das conexões na folha), rotulo: "#cor" (CS, RSE, CI… na vista), chamada: "#cor" (as bolinhas numeradas do detalhe) }
 *
 * ⚠ SÓ COR, PENA E TRAÇO. Nada aqui move, esconde ou calcula peça: a folha vestida tem as mesmas peças, textos e números da folha de sempre (o teste compara).
 * ⚠ Cor que é MENSAGEM fica como está: pressão que atende em verde e que não atende em vermelho, pendência em vermelho. Por isso só entra o que tem camada conhecida.
 * Teste: tools/test-bimvisualinst.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { return null; } } return null; }
  function HC() { return dep("HidCores", "./bimcoreshid.js"); }
  function obj(o) { return o && typeof o === "object" ? o : {}; }
  function hex(c) { return /^#[0-9a-f]{6}$/i.test(String(c)); }
  function seis(c) { c = String(c == null ? "" : c).toLowerCase(); return /^#[0-9a-f]{3}$/.test(c) ? "#" + c.substr(1).replace(/./g, "$&$&") : c; }
  function canais(c) { return [parseInt(c.substr(1, 2), 16), parseInt(c.substr(3, 2), 16), parseInt(c.substr(5, 2), 16)]; }
  function claridade(c) { var v = canais(c); return (v[0] * 299 + v[1] * 587 + v[2] * 114) / 1000; }
  function mistura(c, d, q) { var a = canais(c), b = canais(d); return "#" + [0, 1, 2].map(function (i) { return ("0" + Math.round(a[i] + (b[i] - a[i]) * q).toString(16)).slice(-2); }).join(""); }

  /* ------------------------------------------------------------ OS SISTEMAS DE TUBO */
  /* o sistema do motor (js/biminst.js) → a chave da ficha. Quem não está em HidCores (incêndio, frigorígeno…) entra pelo próprio nome */
  function chaveSis(sistema) { var H = HC(), s = String(sistema == null ? "" : sistema); return H && H.SISTEMA[s] ? H.SISTEMA[s] : s; }
  function regra(V, sistema) { var I = obj(V && V.inst); return obj(obj(I.sis)[chaveSis(sistema)]); }
  function esconde(V, sistema) { return !!(V && V.inst && sistema && obj(V.inst.esconde)[sistema]); }
  /* a função pela cor: a tela e a folha pintam o abastecimento de uma cor e a distribuição de outra, no mesmo sistema (js/bimcoreshid.js mapa) */
  var porCor = null;
  function chaveDaCor(c) {
    if (!porCor) { porCor = {}; var T = obj((HC() || {}).TABELA); Object.keys(T).forEach(function (k) { porCor[seis(T[k])] = k; }); porCor["#c9a400"] = "gas"; porCor["#5dade2"] = "dreno"; }   /* o gás e o dreno têm um tom próprio na vista (js/biminstnivel.js ESTILO_SIS) */
    return porCor[seis(c)] || null;
  }
  /* a cor do modelo para uma peça de tubo: primeiro a função (pela cor que ela já tem), depois o sistema */
  function corTubo(V, sistema, cor) {
    if (sistema === "eletrica") return obj(obj(V && V.inst).ele).eletroduto || cor;   /* o eletroduto lançado como tubo, no corte */
    var S = obj(obj(V && V.inst).sis), k = chaveDaCor(cor), r = (k && S[k]) || S[chaveSis(sistema)];
    return r && r.cor ? r.cor : cor;
  }
  /* o rótulo do tubo (ø40, TV-1): a letra na cor do tubo, mas nunca mais clara do que se lê no papel (a ventilação em cinza claro sumia escrita) */
  function corRotulo(V, sistema, cor) { var c = corTubo(V, sistema, cor); return c !== cor && hex(c) && claridade(c) > 96 ? mistura(c, "#000000", 0.42) : c; }

  /* ------------------------------------------------------------ OS PONTOS ELÉTRICOS */
  /* a camada da folha → o papel da peça */
  var PAPEL_CAM = { "REF-TOM": "tom", "ELE-PONTO-TOM": "tom", "REF-INT": "int", "ELE-PONTO-INT": "int", "REF-LUM": "luz", "REF-LUM2": "luz", "ELE-PONTO-LUZ": "luz", "ELE-PONTO2": "luz",
    "REF-QD": "qd", "ELE-PONTO": "qd", "ELE-QUADRO": "qd", "REF-EL-TETO": "eletroduto", "REF-EL-DIRETA": "eletroduto", "REF-EL-PISO": "eletroduto", "ELE-ELETRODUTO": "eletroduto", "ELE-ELETRODUTO-PAR": "eletroduto", "ELE-ELETRODUTO-PISO": "eletroduto",
    "REF-FIO-F": "fase", "ELE-COND-F": "fase", "REF-FIO-N": "neutro", "ELE-COND-N": "neutro", "REF-BARRA-N": "neutro", "REF-FIO-PE": "terra", "ELE-COND-T": "terra", "REF-BARRA-PE": "terra", "REF-PE": "terra", "ELE-PE": "terra", "ELE-COND-R": "retorno" };
  /* na planta "como no projeto" (js/eleprancharef.js plantaPrimitivas) a peça traz a camada larga e a cor: a cor diz o papel. ⚠ São as cores de ElePranchas.PENAS e dos condutores: o teste
     reprova se uma delas mudar lá e não aqui (a tomada sairia com a cor antiga no meio do desenho novo) */
  var PAPEL_COR = { "#1479b8": "tom", "#14903e": "int", "#7fd36b": "int", "#1d9db3": "luz", "#e0901f": "luz", "#222222": "qd", "#c62828": "fase", "#1e63c4": "neutro", "#1e5fc4": "neutro", "#1f8a3b": "terra" };
  var CONDUTOR = { fase: 1, neutro: 1, terra: 1 };
  function papelEle(camada, cor) {
    if (camada === "eletrodutos") return "eletroduto";
    var p = PAPEL_COR[seis(cor)]; if (p) return p;
    return camada === "fiacao" && seis(cor) === "#000000" ? "retorno" : null;
  }
  function corEle(V, camada, cor) {
    if (seis(cor) === "#ffffff") return cor;
    var E = obj(obj(V && V.inst).ele), p = papelEle(camada, cor); return (p && E[p]) || cor;
  }
  function penaEle(V, camada, mm) { var I = obj(V && V.inst); return camada === "eletrodutos" && I.mmEletroduto ? Math.max(mm, I.mmEletroduto) : mm; }

  /* ------------------------------------------------------------ A VISTA DO MODELO (js/bimvisual.js vestirP6 entrega as chaves "|inst:")
     chave: "OST_PipeCurves|inst:tuboC:agua_fria". `s` = o estilo de sempre; `n` = a cópia que sai */
  function vestirChave(ch, s, n, V) {
    var I = obj(V.inst), m = /\|inst:([^:|]+)(?::([^|]+))?/.exec(ch); if (!m) return n;
    var papel = m[1], sis = m[2] || null, r = regra(V, sis), tubo = /^(p\d)?(tubo|prum)/.test(papel);
    if (sis && esconde(V, sis)) { n.visivel = false; return n; }
    if (!sis) return n;   /* conexão branca, contorno e grade: preto e branco de sempre */
    n.cor = corTubo(V, sis, s.cor); if (s.corPreench && n.cor !== s.cor) n.corPreench = n.cor;
    if (tubo) { if (I.pena) { n.proj = Math.max(s.proj || 1, I.pena + (r.pena || 0)); n.corte = Math.max(s.corte || 1, I.pena + (r.pena || 0)); } if (r.padrao) n.padrao = r.padrao; }
    else if (I.penaSimbolo) { n.proj = n.corte = Math.max(s.proj || 1, I.penaSimbolo); }
    return n;
  }

  /* ------------------------------------------------------------ A FOLHA GERADA (o jogo de hidro e o de elétrica, já desenhados) */
  var ARQ = /^(HID|ELE|REF)-ARQ(-|$)/;
  /* o tubo sombreado do isométrico usa dois tons mais claros da mesma cor: eles seguem a cor nova, na mesma distância */
  function tom(base, nova, c) { var d = claridade(c) - claridade(base); return d < 6 ? nova : mistura(nova, "#ffffff", Math.min(0.62, d / 110)); }
  /* a função de uma cor de tubo, também quando ela é um dos tons claros: a camada diz o sistema e o matiz diz a função */
  function matiz(c) { var v = canais(c), mx = Math.max(v[0], v[1], v[2]), mn = Math.min(v[0], v[1], v[2]), d = mx - mn, h; if (d < 12) return -1; h = mx === v[0] ? ((v[1] - v[2]) / d) % 6 : mx === v[1] ? (v[2] - v[0]) / d + 2 : (v[0] - v[1]) / d + 4; return (h * 60 + 360) % 360; }
  var SIS_CAM = { AF: ["af", "abastecimento", "extravasor", "bombeamento", "descarga"], AQ: ["aq"], ES: ["es", "gordura"], VE: ["ve"], AP: ["ap"] };
  function chaveDaPeca(cam, c) {
    var k = chaveDaCor(c); if (k) return k;
    var m = /^HID-([A-Z]{2})\b/.exec(cam), L = m && SIS_CAM[m[1]], T = obj((HC() || {}).TABELA); if (!L) return null;
    var h = matiz(c), melhor = L[0], dist = 999; if (h < 0) return L.length === 1 ? L[0] : null;
    L.forEach(function (q) { var hq = matiz(seis(T[q])), d = Math.abs(h - hq); d = Math.min(d, 360 - d); if (d < dist) { dist = d; melhor = q; } }); return melhor;
  }
  /* o tubo com luz e sombra (corte sanitário e isométrico geral): a folha traz cada tom como uma área cheia, sem camada. Todo tom é a cor do sistema escurecida (e) e lavada de branco (b):
     c = cor*e + 255*b. Achando e e b, o mesmo sombreado sai na cor do modelo.
     ⚠ Só vale para sistema cuja cor PURA também está sombreada na folha (`luz`): o tijolo da caixa de inspeção (#a5603f) é, na conta, um tom do laranja da descarga, e ficaria cinza.
     ⚠ A ventilação (cinza) fica de fora: todo cinza da folha seria "ventilação" (louça, laje, parede). */
  function tomComLuz(luz, S, c) {
    var v = canais(c), melhor = null, dist = 9;
    luz.forEach(function (q) {
      var B = q.v, mx = Math.max(B[0], B[1], B[2]), mn = Math.min(B[0], B[1], B[2]), e = (Math.max(v[0], v[1], v[2]) - Math.min(v[0], v[1], v[2])) / (mx - mn), i = B.indexOf(mn), b = v[i] - mn * e, d;
      if (e < 0.18 || e > 1.05 || b < -4) return;
      d = Math.max(Math.abs(B[0] * e + b - v[0]), Math.abs(B[1] * e + b - v[1]), Math.abs(B[2] * e + b - v[2]));
      if (d < dist) { dist = d; melhor = { k: q.k, e: e, b: Math.max(0, b) }; }
    });
    if (!melhor || !S[melhor.k] || !S[melhor.k].cor) return c;
    var N = canais(S[melhor.k].cor); return "#" + N.map(function (x) { return ("0" + Math.max(0, Math.min(255, Math.round(x * melhor.e + melhor.b))).toString(16)).slice(-2); }).join("");
  }
  var AREA_LUZ = /fill="(#[0-9a-fA-F]{6})" fill-rule="evenodd" stroke="none"/;
  function sistemasComLuz(svg) {
    var vis = {}, r = [], re = new RegExp(AREA_LUZ.source, "g"), m, k;
    while ((m = re.exec(svg))) { k = chaveDaCor(m[1]); if (k && k !== "ve" && !vis[k] && matiz(seis(m[1])) >= 0) { vis[k] = 1; r.push({ k: k, v: canais(seis(m[1])) }); } }
    return r;
  }
  function corNaFolha(V, cam, tag, k, c, T) {
    var I = V.inst, A = obj(I.arq), S = obj(I.sis), s6 = seis(c), p, ch; if (!hex(s6)) return c;
    if (ARQ.test(cam)) {
      if (s6 === "#ffffff") return c;
      if (/PAREDE|CONTEXTO|PAR$/.test(cam)) return k === "fill" ? (claridade(s6) > 200 ? mistura(A.parede, "#ffffff", 0.45) : A.parede) || c : A.contorno || c;
      return A.linha || c;
    }
    if (I.disc === "eletrica") {
      p = PAPEL_CAM[cam]; if (!p && (cam === "REF-REDE" || cam === "ELE-SIMBOLO" || (!cam && tag === "rect")) && CONDUTOR[PAPEL_COR[s6]]) p = PAPEL_COR[s6];   /* a barra de neutro e a de terra do diagrama acompanham o condutor */
      if (!p || s6 === "#ffffff") return /-MOLDURA$/.test(cam) && I.moldura ? I.moldura : c;
      return obj(I.ele)[p] || c;
    }
    if (/^HID-[A-Z]{2}[A-Z-]*-TUBO$/.test(cam) || (!cam && tag === "rect" && k === "fill" && chaveDaCor(s6))) {   /* o tubo, e o quadradinho da legenda "cores x sistemas": os dois mudam juntos, senão a legenda mente */
      ch = chaveDaPeca(cam, s6); if (!ch || !S[ch] || !S[ch].cor) return c; return tom(seis(T[ch]), S[ch].cor, s6);
    }
    if (!cam && tag === "polygon" && k === "fill" && matiz(s6) >= 0 && (ch = chaveDaCor(s6))) return S[ch] && S[ch].cor ? S[ch].cor : c;   /* a ponta de tubo desenhada no detalhe da caixa */
    if (cam === "HID-COTA" && s6 === "#c00000" && I.chamada) return I.chamada;   /* as bolinhas numeradas do detalhe */
    if (cam === "HID-CONEXAO" && matiz(s6) >= 0 && I.conexao) return k === "fill" ? I.conexao : "#111111";
    if (cam === "HID-MOLDURA" && I.moldura) return I.moldura;
    return c;
  }
  /* veste uma folha pronta. ⚠ Troca SÓ atributos de cor e de traço das peças com camada conhecida: nenhuma peça entra, sai ou muda de lugar */
  function vestirFolha(svg, V) {
    if (!V || !V.inst) return svg;
    var T = obj((HC() || {}).TABELA), memo = {}, S = obj(V.inst.sis), luz = V.inst.disc === "hidraulica" ? sistemasComLuz(svg) : [];
    function cor(cam, tag, k, c) { var ch = cam + "|" + tag + "|" + k + "|" + c, v = memo[ch]; return v != null ? v : (memo[ch] = corNaFolha(V, cam, tag, k, c, T)); }
    return String(svg).replace(/<(line|polyline|polygon|path|rect|circle|ellipse)\b([^>]*?)(\/?)>/g, function (tudo, tag, at, fim) {
      var m = /\sdata-cam="([^"]*)"/.exec(at), cam = m ? m[1] : "", antes = at, st, k;
      if (!cam && tag === "path") return luz.length && AREA_LUZ.test(at) ? tudo.replace(AREA_LUZ, function (a, c) { var ch = "luz|" + c, v = memo[ch] || (memo[ch] = tomComLuz(luz, S, seis(c))); return a.replace(c, v); }) : tudo;
      if (!cam && tag !== "rect" && tag !== "polygon") return tudo;
      at = at.replace(/\s(fill|stroke)="(#[0-9a-fA-F]{3,6})"/g, function (_, q, c) { if (q === "stroke") st = c; return " " + q + '="' + cor(cam, tag, q, c) + '"'; });
      /* a linha de sistema com traço próprio (a água quente e a ventilação no desenho sem cor). O tubo que é só uma área cheia fica cheio: traço em contorno de área vira pontilhado sujo */
      if (cam && V.inst.disc === "hidraulica" && st && (tag === "line" || tag === "polyline") && /-TUBO$/.test(cam) && !/stroke-dasharray/.test(at)) { k = chaveDaPeca(cam, seis(st)); if (k && S[k] && S[k].traco) at += ' stroke-dasharray="' + S[k].traco.join(" ") + '"'; }
      return at === antes ? tudo : "<" + tag + at + fim + ">";
    });
  }
  function vestirResultado(r, disc) {
    var M = global.BimModeloVista, B = global.BimVisual, q = null, V;
    try { q = M && M.visualDaDisciplina ? M.visualDaDisciplina(disc) : null; } catch (e) { q = null; }
    if (!q || !B || !r || !r.folhas) return r;
    V = B.ler(q.id, "planta"); if (!V || !V.inst || V.inst.disc !== disc) return r;
    /* ⚠ uma vez por folha: o gancho pode ficar duas vezes no caminho (o da piscina entra por cima, js/hidpiscinaui.js), e vestir de novo clarearia a parede outra vez */
    r.folhas.forEach(function (f) { if (f && typeof f.svg === "string" && !f.visual) { f.svg = vestirFolha(f.svg, V); f.visual = q.id; } });
    return r;
  }
  /* A FIAÇÃO: o jogo sai do gerador e é vestido na saída. ⚠ Por fora do gerador de propósito: a folha é desenhada, medida e auditada como sempre, e só a cor muda depois. */
  function ligar() {
    var H = global.HidPranchas, E = global.ElePranchaRef;
    if (H && H.gerar && !H.gerar._visual) {
      var g0 = H.gerar, p0 = H.gerarPassos;
      H.gerar = function () { return vestirResultado(g0.apply(this, arguments), "hidraulica"); }; H.gerar._visual = true;
      if (p0) { H.gerarPassos = function () { return p0.apply(this, arguments).then(function (r) { return vestirResultado(r, "hidraulica"); }); }; Object.keys(p0).forEach(function (k) { H.gerarPassos[k] = p0[k]; }); }
    }
    if (E && E.gerar && !E.gerar._visual) { var e0 = E.gerar; E.gerar = function () { return vestirResultado(e0.apply(this, arguments), "eletrica"); }; E.gerar._visual = true; }
    return !!((H && H.gerar) || (E && E.gerar));
  }

  /* o que está errado no campo `inst` de uma ficha */
  var CAMPOS = { disc: 1, pena: 1, penaSimbolo: 1, mmEletroduto: 1, esconde: 1, sis: 1, ele: 1, arq: 1, moldura: 1, conexao: 1, rotulo: 1, chamada: 1 }, PONTOS = { luz: 1, tom: 1, int: 1, qd: 1, eletroduto: 1, fase: 1, neutro: 1, terra: 1, retorno: 1 };
  function conferir(I) {
    var er = [], T = obj((HC() || {}).TABELA); if (!I) return er;
    if (I.disc !== "hidraulica" && I.disc !== "eletrica") er.push("inst.disc: " + I.disc);
    Object.keys(I).forEach(function (k) { if (!CAMPOS[k]) er.push("campo desconhecido: inst." + k); });
    Object.keys(obj(I.sis)).forEach(function (k) { if (!T[k]) er.push("inst.sis: " + k + " não é função de tubo"); if (I.sis[k].cor && !hex(I.sis[k].cor)) er.push("inst.sis." + k + ": cor " + I.sis[k].cor); });
    Object.keys(obj(I.ele)).forEach(function (k) { if (!PONTOS[k]) er.push("inst.ele: " + k); if (!hex(I.ele[k])) er.push("inst.ele." + k + ": cor " + I.ele[k]); });
    ["parede", "contorno", "linha"].forEach(function (k) { if (!hex(obj(I.arq)[k])) er.push("inst.arq." + k + ": falta a cor da casa de fundo"); });
    return er;
  }

  var API = { corTubo: corTubo, corRotulo: corRotulo, esconde: esconde, regra: regra, chaveSis: chaveSis, corEle: corEle, penaEle: penaEle, papelEle: papelEle, vestirChave: vestirChave, vestirFolha: vestirFolha, vestirResultado: vestirResultado, ligar: ligar, conferir: conferir,
    PAPEL_COR: PAPEL_COR, PAPEL_CAM: PAPEL_CAM };
  global.BimVisualInst = API;
  /* os geradores do hidro são de outro grupo de scripts e chegam depois, quando a pessoa abre a disciplina (js/carregar.js): a cada script que termina de carregar, confere se já dá para ligar */
  if (typeof window !== "undefined") { ligar(); if (typeof document !== "undefined" && document.addEventListener) document.addEventListener("load", function (ev) { if (ev && ev.target && ev.target.tagName === "SCRIPT") ligar(); }, true); }
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
