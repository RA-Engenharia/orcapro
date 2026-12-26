/* =====================================================================
 * hidopcoes.js — AS OPÇÕES DO TRAÇADO LADO A LADO (26/12/2026). Global: HidOpcoes. ES5, puro.
 *
 * POR QUE: o Tab trocava uma opção pela outra e a pessoa tinha de lembrar os números da anterior. Aqui cada opção é medida na mesma régua e as medidas ficam
 * uma ao lado da outra: comprimento, conexões, choques, custo do orçamento do programa e a pressão no pior ponto.
 *
 * ⚠ NADA É ESTIMADO: o custo é o do orçamento do modelo (OrcModelo.doModelo), só das peças que a opção põe. O que não tem preço na base é CONTADO e aparece
 *   ("4 itens sem preço"); nunca vira zero calado nem código inventado. Sem a base carregada não há custo, e a linha diz isso.
 * ⚠ A INDICADA é a de menos defeito, não a mais barata: primeiro o que falta corrigir, depois os choques, a pressão, e só então o custo. Quem escolhe é a pessoa.
 *
 *   medir({ plano, estado, avaliarFam, indice, custo: { base, opcoes } | null }) → a medida de uma opção
 *   comparar([medida])                                                          → { melhor: { criterio: [índices] }, indicada, motivo }
 *   mini([medida], o)                                                           → ["<svg…>"] (a mesma escala nas opções; o que muda entre elas em destaque)
 * Teste: tools/test-hid-opcoes.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { var n = Number(v); return v != null && v !== "" && isFinite(n) ? n : d; }
  function r2(v) { return Math.round(v * 100) / 100; }   // hid:ok arredondamento a centavo
  function virg(v, c) { return Number(v).toFixed(c).replace(".", ","); }
  function reais(v) { var p = virg(v, 2).split(","); return "R$ " + p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "," + p[1]; }   // hid:ok duas casas de centavo e o ponto de milhar
  function achatar(L, out) { out = out || []; arr(L).forEach(function (o) { if (!o) return; if (o.op === "lote") achatar(o.ops, out); else out.push(o); }); return out; }

  /* os ids que a opção põe (o que ela apaga não conta) */
  function idsDe(plano) { var ids = {}; achatar(plano && plano.ops).forEach(function (o) { if (o.id == null) return; if (o.op === "apagar") delete ids[String(o.id)]; else ids[String(o.id)] = 1; }); return ids; }
  function base(id) { return String(id).replace(/(#\d+|b)$/, ""); }   /* o trecho partido por um registro guarda o id do tubo */

  /* o nome da opção: a estratégia dos cômodos que têm escolha; nos que só têm uma, a opção não muda nada */
  function nomeDe(plano, indice) {
    var n = {}, ord = [];
    arr(plano && plano.ambientes).forEach(function (R) { var r = R && R.rota; if (!r || !(arr(r.nomes).length > 1)) return; if (!n[r.nome]) { n[r.nome] = 0; ord.push(r.nome); } n[r.nome]++; });
    ord.sort(function (a, b) { return n[b] - n[a]; });
    return ord[0] || "Opção " + (indice + 1);
  }

  function choques(plano, est, ids, avaliarFam) {
    var H = dep("HidConflito", "./hidconflito.js"); if (!H || !H.entreTubos) return null;
    var L = null; try { L = H.entreTubos(est, { novos: ids, avaliarFam: avaliarFam }); } catch (e) { L = null; } if (!L) return null;
    var out = L.map(function (q) { return { texto: q.a.id + " atravessa " + q.b.id, x: q.x, y: q.y, z: q.z, elementos: [q.a.id, q.b.id] }; });
    /* o tubo contra o pilar e a viga: os apontamentos que o plano já tem (a mesma régua da nota do traçado), sem auditar de novo */
    arr(plano && plano.criterios && plano.criterios.apontamentos).forEach(function (a) { if (!/^(pilar|viga)$/.test(String((H.REGRAS || {})[a.regra]))) return; var p = a.ponto || {}; out.push({ texto: a.texto, x: p.x, y: p.y, z: p.z, elementos: arr(a.ids).map(String).concat(a.obstaculo != null ? [String(a.obstaculo)] : []) }); });
    return out;
  }

  /* o motor guarda o código do aparelho; na tela vai o nome */
  var NOME_AP = { bacia_valvula: "válvula de descarga", bacia_caixa_acoplada: "bacia com caixa acoplada", lavatorio: "lavatório", pia_cozinha: "pia de cozinha", maquina_lavar_roupa: "máquina de lavar roupa", mictorio: "mictório", chuveiro_eletrico: "chuveiro elétrico" };
  function nomeAp(a) { return NOME_AP[a] || String(a || "").replace(/_/g, " "); }

  /* o pior ponto: a menor folga entre a pressão dinâmica e a mínima do aparelho */
  function pressao(m) {
    var p = null; arr(m && m.pontos).forEach(function (q) { if (q.pdin == null || q.pmin == null || !isFinite(q.pdin) || !isFinite(q.pmin)) return; var f = q.pdin - q.pmin; if (!p || f < p.folga) p = { folga: f, pdin: q.pdin, pmin: q.pmin, aparelho: nomeAp(q.aparelho), famInst: q.famInst != null ? String(q.famInst) : null }; });
    if (p) p.ok = p.folga >= -1e-6; return p;   // hid:ok tolerância de conta em ponto flutuante
  }

  function custo(est, ids, avaliarFam, c) {
    var O = dep("OrcModelo", "./orcmodelo.js"), B = dep("BimInst", "./biminst.js"); if (!c || !c.base || !O || !O.doModelo) return null;
    /* a conexão não é uma peça gravada: é de quem tem um tubo da opção nela */
    var meus = {}, Rd = null; Object.keys(ids).forEach(function (k) { meus[k] = 1; });
    try { Rd = B && B.rede ? B.rede(est, avaliarFam) : null; } catch (e) { Rd = null; }
    arr(Rd && Rd.conexoes).concat(arr(Rd && Rd.luvasQto), arr(Rd && Rd.extrasQto)).forEach(function (x) { if (arr(x.ramos).some(function (r) { var t = r && r.trecho != null ? r.trecho : r; return ids[String(t)] || ids[base(t)]; })) meus[String(x.id)] = 1; });
    var M = null; try { M = O.doModelo(est, avaliarFam, c.base, c.opcoes || {}); } catch (e2) { return null; }
    var out = { total: 0, itens: 0, semPreco: [] };
    /* a PARTE leva o id do dono antes dos dois-pontos (os 2 adaptadores do registro "rg-1:ad1", a bucha da junção "n12:bucha"): sem isso ficavam fora da conta */
    function meu(id) { id = String(id); if (meus[id] || ids[base(id)]) return true; var i = id.lastIndexOf(":"); return i > 0 && meu(id.slice(0, i)); }
    arr(M && M.elementos).forEach(function (el) {
      if (!meu(el.id)) return;
      arr(el.linhas).forEach(function (l) {
        if (l.status === "fora-escopo") return; out.itens++;
        if (l.status === "ok" && !l.semPrecoBase && l.custo) out.total += num(l.custo.total, 0); else out.semPreco.push(l.descricao || l.codigo || String(el.id));
      });
    });
    out.total = r2(out.total); return out;
  }

  function medir(e) {
    var P = e.plano, ids = idsDe(P), R = (P && P.resumo) || {}, i = num(e.indice, 0), est = e.estado;
    return { indice: i, nome: nomeDe(P, i), metros: num(R.metros, 0), conexoes: num(R.conexoes, 0), choques: choques(P, est, ids, e.avaliarFam), pressao: pressao(P && P.pressaoMedida), custo: custo(est, ids, e.avaliarFam, e.custo),
             corrigir: num(P && P.aCorrigir, 0), nota: P && P.criterios ? num(P.criterios.nota, null) : null,
             desenho: arr(est && est.instalacoes && est.instalacoes.trechos).filter(function (t) { return ids[String(t.id)] || ids[base(t.id)]; }).map(function (t) { return { sistema: t.sistema, dn: num(t.dn, 0), p1: t.p1, p2: t.p2 }; }),
             paredes: arr(est && est.caixas).filter(function (c) { return c && c.tipo === "parede"; }) };
  }

  /* ----------------------------------------------------------- COMPARAR */
  var CRIT = [
    { k: "corrigir", v: function (m) { return m.corrigir; }, txt: function (m) { return m.corrigir ? m.corrigir + " ponto(s) a corrigir no traçado" : "nada a corrigir no traçado"; } },
    { k: "choques", v: function (m) { return m.choques ? m.choques.length : null; }, txt: function (m) { return m.choques.length ? m.choques.length + " choque(s)" : "nenhum choque"; } },
    { k: "pressaoRuim", v: function (m) { return m.pressao ? (m.pressao.ok ? 0 : 1) : null; }, txt: function (m) { return m.pressao.ok ? "pressão acima da mínima em todos os pontos" : "pressão abaixo da mínima (" + (m.pressao.aparelho || "pior ponto") + ")"; } },
    /* ⚠ o custo só decide quando as opções têm o mesmo tanto de itens sem preço: a que tem mais itens fora da conta pareceria mais barata */
    { k: "custo", v: function (m) { return m.custo ? m.custo.total : null; }, txt: function (m) { return reais(m.custo.total); }, pode: function (L) { return L.every(function (m) { return m.custo && m.custo.semPreco.length === L[0].custo.semPreco.length; }); } },
    { k: "conexoes", v: function (m) { return m.conexoes; }, txt: function (m) { return m.conexoes + " conexões"; } },
    { k: "metros", v: function (m) { return m.metros; }, txt: function (m) { return virg(m.metros, 1) + " m de tubo"; } }
  ];
  function menores(L, f) { var v = L.map(f); if (v.some(function (x) { return x == null; })) return []; var mn = Math.min.apply(null, v), out = []; v.forEach(function (x, i) { if (Math.abs(x - mn) < 1e-9) out.push(i); }); return out.length === L.length ? [] : out; }   // hid:ok tolerância de conta em ponto flutuante. Todas iguais: nenhuma se destaca
  function comparar(L) {
    L = arr(L); var out = { melhor: {}, indicada: L.length ? 0 : null, motivo: "" }; if (L.length < 2) return out;   // hid:ok comparar pede duas
    out.melhor.metros = menores(L, function (m) { return m.metros; }); out.melhor.conexoes = menores(L, function (m) { return m.conexoes; }); out.melhor.corrigir = menores(L, function (m) { return m.corrigir; });
    out.melhor.choques = menores(L, function (m) { return m.choques ? m.choques.length : null; }); out.melhor.custo = menores(L, function (m) { return m.custo ? m.custo.total : null; });
    out.melhor.pressao = menores(L, function (m) { return m.pressao ? -m.pressao.folga : null; });
    var vivas = L.map(function (m, i) { return i; }), dec = null;
    CRIT.forEach(function (c) {
      if (vivas.length < 2) return; var S = vivas.map(function (i) { return L[i]; }); if (c.pode && !c.pode(S)) return;   // hid:ok sobrou uma: decidido
      var m = menores(S, c.v); if (!m.length) return; var ganha = m.map(function (j) { return vivas[j]; }), perde = vivas.filter(function (i) { return ganha.indexOf(i) < 0; }); dec = { c: c, contra: perde[0] }; vivas = ganha;
    });
    out.indicada = vivas[0];
    out.motivo = dec ? dec.c.txt(L[vivas[0]]) + " (na opção " + (L[dec.contra].indice + 1) + ", " + dec.c.txt(L[dec.contra]) + ")" : "as opções empatam em tudo o que é medido";
    /* ⚠ a indicada pode ganhar no traçado e ainda ter ponto sem pressão (as duas, em geral: a caixa está baixa). Sem isto a frase dizia "nada a corrigir" ao lado de 23 kPa em vermelho */
    var pi = L[vivas[0]].pressao; if (pi && !pi.ok && !(dec && dec.c.k === "pressaoRuim")) out.motivo += ". Mas a pressão no pior ponto" + (pi.aparelho ? " (" + pi.aparelho + ")" : "") + " fica abaixo da mínima: " + virg(pi.pdin, 1) + " de " + virg(pi.pmin, 0) + " kPa";
    return out;
  }

  /* -------------------------------------------------------- A MINIATURA
   * Vista em perspectiva isométrica das opções, na MESMA escala. O tubo que é igual em todas fica apagado; o que muda, forte: sem isso as duas figuras pareciam a mesma. */
  var C30 = Math.cos(Math.PI / 6), S30 = 0.5;   // hid:ok isométrica
  function iso(p) { return { x: (p.x - p.z) * C30, y: (p.x + p.z) * S30 - p.y }; }
  function chave(t) { function q(p) { return [p.x, p.y, p.z].map(function (v) { return Math.round(v * 100); }).join(","); } var a = q(t.p1), b = q(t.p2); return t.sistema + t.dn + (a < b ? a + "|" + b : b + "|" + a); }   // hid:ok igual a menos de 1 cm
  function mini(L, o) {
    o = o || {}; L = arr(L); var W = num(o.larg, 150), H = num(o.alt, 104), n = {}, Bx = [Infinity, Infinity, -Infinity, -Infinity], HC = dep("HidCores", "./bimcoreshid.js");   // hid:ok px da miniatura
    L.forEach(function (m) { var v = {}; m.desenho.forEach(function (t) { var k = chave(t); if (!v[k]) { v[k] = 1; n[k] = (n[k] || 0) + 1; } [t.p1, t.p2].forEach(function (p) { var q = iso(p); Bx = [Math.min(Bx[0], q.x), Math.min(Bx[1], q.y), Math.max(Bx[2], q.x), Math.max(Bx[3], q.y)]; }); }); });   // hid:ok os quatro lados da moldura
    if (!isFinite(Bx[0])) return L.map(function () { return ""; });
    var mg = 6, esc = Math.min((W - 2 * mg) / Math.max(0.5, Bx[2] - Bx[0]), (H - 2 * mg) / Math.max(0.5, Bx[3] - Bx[1])), ox = (W - (Bx[2] - Bx[0]) * esc) / 2 - Bx[0] * esc, oy = (H - (Bx[3] - Bx[1]) * esc) / 2 - Bx[1] * esc;   // hid:ok margem em px e tamanho mínimo da figura
    function pt(p) { var q = iso(p); return (q.x * esc + ox).toFixed(1) + " " + (q.y * esc + oy).toFixed(1); }
    return L.map(function (m) {
      var h = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Opção ' + (m.indice + 1) + '" preserveAspectRatio="xMidYMid meet">', pr = "";
      m.paredes.forEach(function (c) { var a = num(c.rot, num(c.rotY, 0)), l = num(c.comprimento, 0) / 2, y = num(c.cy, 0) - num(c.altura, 0) / 2, p = { x: c.cx - Math.cos(a) * l, y: y, z: c.cz + Math.sin(a) * l }, q = { x: c.cx + Math.cos(a) * l, y: y, z: c.cz - Math.sin(a) * l }; if (l > 0 && [p.x, p.z, q.x, q.z].every(isFinite)) pr += "M" + pt(p) + "L" + pt(q); });
      if (pr) h += '<path d="' + pr + '" fill="none" stroke="currentColor" stroke-opacity=".22" stroke-width="1.5"/>';
      m.desenho.slice().sort(function (a, b) { return (n[chave(a)] < L.length ? 1 : 0) - (n[chave(b)] < L.length ? 1 : 0); }).forEach(function (t) {
        var igual = L.length > 1 && n[chave(t)] === L.length; h += '<path d="M' + pt(t.p1) + "L" + pt(t.p2) + '" fill="none" stroke-linecap="round" stroke="' + ((HC && HC.doSistema && HC.doSistema(t.sistema)) || "#888") + '" stroke-width="' + (igual ? 1 : t.dn >= 75 ? 2.6 : 1.9) + '"' + (igual ? ' stroke-opacity=".32"' : "") + "/>";   // hid:ok traço da figura em px
      });
      return h + "</svg>";
    });
  }

  var HidOpcoes = { VERSAO: 1, medir: medir, comparar: comparar, mini: mini, reais: reais, _int: { idsDe: idsDe, nomeDe: nomeDe, pressao: pressao, menores: menores } };
  global.HidOpcoes = HidOpcoes;
  if (typeof module !== "undefined" && module.exports) module.exports = HidOpcoes;
})(typeof window !== "undefined" ? window : globalThis);
