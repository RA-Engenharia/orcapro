/* =====================================================================
 * hidprops.js (HidProps) — as PROPRIEDADES da peça do hidrossanitário (motor PURO, ES5). 28/12/2026.
 *
 * Pedido do Rogério: a família tem de passar "todos os parâmetros de propriedade física, química, custo, peso, cor, visibilidade, comportamento
 * com luz, comportamento do material da tinta". Aqui NÃO nasce número nenhum:
 *   · material, resistência, temperatura, química, fogo, sol e tinta → js/hidpropsdados.js (cada valor com o documento e a página de onde saiu);
 *   · peso → js/hidpeso.js: o do código no catálogo do fabricante; no tubo, a massa por metro da norma ou do catálogo; peso específico do metal → js/bimpeso.js (NBR 6120);
 *   · custo → js/hidpecas.js, o mesmo do quadro de materiais e do orçamento; · cor e brilho → HidGeo.aparencia, o que o 3D mostra.
 *   · montagem e uso → js/hidmanualpecas.js e js/hidmanual.js: o MESMO texto do manual de execução e uso, com a mesma fonte.
 * ⚠ SEM FONTE = VAI PARA `faltam`, com o motivo. Nunca preencher por semelhança: valor de outra linha ou de outra marca só entra com a observação dizendo isso.
 * ⚠ SÓ CARREGA QUANDO A FICHA ABRE (grupo "hidficha" do index.html): quem não abre a ficha não paga por estes dados.
 *
 *   de({ classe, ficha, foto, obj, rede, valores, famId, tipoId }) → { grupos: [{ id, nome, itens: [{ rotulo, texto, obs, refs: [[documento, página, endereço]], tabela, cab, amostra }] }],
 *                                                                    montagem: [{ texto, refs }], uso: [{ texto, refs }], faltam: [{ rotulo, motivo }] }
 *   html(r) → o miolo da aba · Teste: node tools/test-hid-props.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arq); } catch (e) { /* ausente */ } }
    return null;
  }
  function D() { return dep("HidPropsDados", "./hidpropsdados.js"); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function num(v) { var n = Number(v); return v !== null && v !== "" && v !== undefined && isFinite(n) ? n : null; }
  /* o número como está na fonte: 0.0684 → 0,0684; 2757 → 2.757 */
  function br(v, casas) { var s = (casas == null ? txt(v) : Number(v).toFixed(casas)).split("."); s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, "."); return s.join(","); }   // hid:ok milhar do número BR
  function dinheiro(v) { return "R$ " + br(v, 2); }   // hid:ok centavos
  /* hid:fisica-inicio — troca de unidade */
  var G_KG = 1000;
  /* hid:fisica-fim */
  /* kg e kN juntos (js/hidpeso.js, peso()); a peça leve começa em gramas, que é como o catálogo escreve */
  function pesoTxt(g, W) { return (g < G_KG ? br(Math.round(g * 10) / 10) + " g = " : "") + W.peso(g / G_KG); }   // hid:ok casas decimais do texto

  /* a origem: [documento, página ou tabela, endereço]; a tela numera os documentos e lista cada um uma vez só */
  function origem(id, pag) { var f = D().fontes[id]; return f ? [f.doc, pag ? (/^Tabela/.test(txt(pag)) ? pag : "p. " + pag) : "", f.url || ""] : ["", "", ""]; }
  function casa(lista, s) { return arr(lista).some(function (r) { return new RegExp(r, "i").test(s); }); }
  function materialDoTexto(s) { var M = D().materiais, ks = Object.keys(M), i; for (i = 0; i < ks.length; i++) if (casa(M[ks[i]].casa, s)) return ks[i]; return null; }

  var BUCHA = /_bucha$/;   /* joelho, tê e luva com bucha de latão: duas matérias, e o corpo é azul (a "cor de fábrica: marrom" da linha não vale) */
  /* de que a peça é feita: [{ id do material, linha, nome }] e o que é só cor ou acabamento do modelo ("Preto", "Metal cromado") */
  function materiaisDe(q) {
    var o = q.obj || {}, L = D().linhas, out = [], cores = [], visto = {};
    if (q.classe === "tubo" || q.classe === "conexao") { var l = L[o.material]; return { lista: !l ? [] : [{ id: l.material, linha: o.material, nome: D().materiais[l.material].nome }].concat(BUCHA.test(txt(o.tipo)) ? [{ id: "latao", linha: null, nome: D().materiais.latao.nome }] : []), cores: [], semDado: l ? "" : txt(o.material) }; }
    var I = (q.ficha && q.ficha.identificacao) || {}, t = (I.materialPorTipo && q.tipoId && I.materialPorTipo[q.tipoId]) || I.material || txt((q.valores || {}).Material);
    txt(t).split(/,| e (?=[A-Z])/).forEach(function (p) {
      p = p.trim(); if (!p) return; var m = materialDoTexto(p);
      if (!m) { cores.push(p); return; }
      if (!visto[m]) { visto[m] = 1; out.push({ id: m, linha: null, nome: D().materiais[m].nome }); }
    });
    return { lista: out, cores: cores, semDado: "" };
  }

  var RESISTE = { R: "recomendado", C: "com precaução", N: "não recomendado" };
  /* uma linha da ficha a partir do dado: { v, u } | { q: tabela } | { dn: por bitola } */
  function item(k, c, q) {
    var r = { rotulo: D().campos[k][1], texto: "", obs: c.obs || "", refs: [origem(c.f, c.p)] };
    if (c.q) {
      /* a tabela de reagentes do fabricante vem em letras (R, C e N): por extenso, quem mora na casa entende. O cabeçalho ganha a coluna do produto, que a fonte não nomeia */
      r.tabela = c.q.map(function (l) { return l.map(function (x, j) { return j && RESISTE[x] || x; }); });
      r.cab = c.cab && c.cab.length < c.q[0].length ? ["Produto"].concat(c.cab) : (c.cab || null);
    }
    else if (c.dn) { var v = c.dn[txt((q.obj || {}).dn)]; if (v == null) return null; r.texto = txt(v) + " (DN " + txt(q.obj.dn) + ")"; }
    else r.texto = (typeof c.v === "number" ? br(c.v) : txt(c.v)) + (c.u ? " " + c.u : "");
    if (c.f2) r.refs.push(origem(c.f2, c.p2));
    return r;
  }

  /* ---------------------------------------------------------------- peso: a conta é do js/hidpeso.js, a mesma do peso do modelo e do quadro de cargas */
  function pesoItens(q) {
    var W = dep("HidPeso", "./hidpeso.js"), o = q.obj || {}, out = [], w; if (!W) return { motivo: "a conta de peso não carregou" };
    if (q.classe === "tubo") {
      w = W.doTubo(o, q.ficha); if (w.motivo) return { motivo: w.motivo };
      out.push({ rotulo: "Peso por metro", texto: br(w.kgm, w.kgm < 1 ? 3 : 2) + " kg/m (" + W.kNTxt(w.kgm) + "/m)", obs: w.obs, refs: w.refs });   // hid:ok casas decimais do texto
      if (num(o.comprimento) > 0) {
        out.push({ rotulo: "Peso deste trecho vazio", texto: pesoTxt(w.kgm * o.comprimento * G_KG, W), obs: "peso por metro × " + br(o.comprimento, 2) + " m" });   // hid:ok casas decimais do texto
        if (w.aguaKgm) out.push({ rotulo: "Peso deste trecho cheio de água", texto: pesoTxt((w.kgm + w.aguaKgm) * o.comprimento * G_KG, W), obs: w.di ? "tubo mais a água no diâmetro interno de " + br(w.di) + " mm" : "tubo mais a água na área interna, que sai do diâmetro externo, do peso por metro e da densidade" });
      }
      return { itens: out };
    }
    w = W.daPeca(q); if (w.motivo) return { motivo: w.motivo };
    /* o tê de redução tem mais de um código no mesmo DN: sai um peso por código */
    return { itens: w.lista.map(function (p) { return { rotulo: w.lista.length > 1 ? "Peso, código " + p.cod : "Peso", texto: pesoTxt(p.g, W), obs: w.lista.length > 1 ? "" : p.obs, refs: p.refs }; }) };
  }

  /* ---------------------------------------------------------------- custo: o do orçamento (js/hidpecas.js), nunca um preço daqui */
  function custoItens(q) {
    var P = dep("HidPecas", "./hidpecas.js"), o = q.obj || {}, p = null, comp = num(o.comprimento); if (!P) return { motivo: "a lista de materiais não carregou" };
    if (q.classe === "familia") { var l = P.listaMaterial({}, [{ famId: q.famId, tipoId: q.tipoId }])[0]; p = l && l.preco; }
    else p = P.precoPara(q.ficha, o.aplicacao, o.sistema, num(o.dn2));
    if (!p || p.pendente || typeof p.valor !== "number") return { motivo: (p && p.criterio) || "sem preço na base carregada" };
    var M = P.meta() || {}, base = p.referenciaMercado ? (p.loja || "preço de mercado") : ((M.sinapi || {}).texto || "SINAPI"), un = txt(p.unidade).toUpperCase() === "M" ? " por metro" : "";
    var out = [{ rotulo: (p.estimativa ? "Custo estimado" : "Custo de referência") + (/fornecimento e instala/i.test(txt(p.descricao)) ? ", já instalado" : ""), texto: dinheiro(p.valor) + un, obs: p.criterio || "", refs: [[base + (p.referenciaMercado && p.data ? ", " + P.dataTxt(p.data) : ""), p.codigo ? "código " + p.codigo : "", p.url || ""]] }];
    if (un && comp > 0) out.push({ rotulo: "Custo deste trecho", texto: dinheiro(p.valor * comp), obs: "custo por metro × " + br(comp, 2) + " m" });   // hid:ok casas decimais do texto
    return { itens: out };
  }

  /* ---------------------------------------------------------------- cor e brilho: o que o 3D mostra */
  /* hid:geometria-inicio — faixas de leitura do brilho (rugosidade do material do 3D, 0 a 1), não é valor de norma */
  function brilho(a) {
    if (a.met >= 0.5) return a.rug < 0.35 ? "metal polido, reflete o ambiente" : "metal acetinado, reflexo difuso";
    return a.verniz > 0.2 ? "plástico polido, reflexo marcado" : (a.rug < 0.45 ? "levemente brilhante" : (a.rug < 0.65 ? "acetinado, reflexo suave" : "fosco, quase sem reflexo"));
  }
  /* hid:geometria-fim */
  /* os papéis das partes que o 3D desenha NESTA peça (corpo, latão, volante…): a série reforçada da ficha Amanco é creme e a da Tigre é cinza, e quem sabe qual saiu é a malha */
  function papeis(q, G) {
    var o = q.obj || {}, g = null, R = q.rede, vis = {}, out = [];
    try {
      if (q.classe === "acessorio" && o.centro && o.dir) g = G.registro(o, {});
      else if (q.classe === "conexao" && R && o.x != null) {
        var por = {}; arr(R.trechos).forEach(function (t) { por[t.id] = t; });
        g = G.no(arr(R.conexoes).filter(function (c) { return c === o || (Math.abs(c.x - o.x) + Math.abs(c.y - o.y) + Math.abs(c.z - o.z)) < 1e-6; }), por, {});   // hid:ok mesmo nó: igualdade de coordenada
      }
    } catch (e) { g = null; }
    arr(g && g.partes).forEach(function (p) { var k = p.papel || "corpo"; if (!vis[k] && !/^(marca|fenda|marcador|ligacao)$/.test(k)) { vis[k] = 1; out.push(k); } });
    return out.length || q.classe === "acessorio" ? out : ["corpo"];   /* o registro de latão sem malha não pode sair com a cor do tubo */
  }
  function luzItens(q, m) {
    var G = dep("HidGeo", "./biminstgeo.js"), o = q.obj || {}, out = [];
    if (G && G.APAR && G.APAR[o.material] && /^(tubo|conexao|acessorio)$/.test(q.classe)) {
      papeis(q, G).forEach(function (k) {
        var a = G.aparencia(o.material, null, k);
        out.push({ rotulo: "Cor no modelo", texto: a.nome, amostra: a.cor, obs: brilho(a) + " (cor " + txt(a.cor).toUpperCase() + ", rugosidade " + br(a.rug) + (a.met ? ", metálico " + br(a.met) : "") + ")" });
      });
      if (out.length) out.push({ rotulo: "Visibilidade", texto: "opaca: não deixa ver a água" });
    }
    if (m.cores.length) out.push({ rotulo: "Cores e acabamentos do modelo", texto: m.cores.join(", ") });
    return out;
  }

  /* como montar e como usar: o texto e a fonte são os do manual da obra; o que o manual tem como pendente vai para a lista do que falta */
  function instrucoes(q) {
    var Q = dep("HidManualPecas", "./hidmanualpecas.js"), HM = dep("HidManual", "./hidmanual.js"), out = { montagem: [], uso: [], faltam: [] }, r;
    if (!Q || !HM) return out;
    r = Q.daPeca(q);
    [["montagem", "Montagem"], ["uso", "Uso e manutenção"]].forEach(function (k) {
      arr(r[k[0]]).forEach(function (i) {
        var d = HM.itemDados(i);
        if (d.pend) out.faltam.push({ rotulo: k[1], motivo: d.pend });
        else out[k[0]].push({ texto: d.texto, refs: d.fontes.map(function (f) { return [f.doc, txt(f.ref).replace(esc(f.doc), "").replace(/^, /, ""), f.url]; }) });
      });
    });
    if (!r.montagem.length && !r.uso.length) out.faltam.push({ rotulo: "Montagem e uso", motivo: "a folha de instalação desta peça ainda não foi lida" });
    return out;
  }

  function de(q) {
    q = q || {}; if (!D()) return null;
    var m = materiaisDe(q), grupos = [], faltam = [], Dd = D(), prod = q.classe === "acessorio" ? Dd.produtos[txt((q.obj || {}).acessorio) + "." + txt((q.obj || {}).variante)] : Dd.produtos[txt((q.valores || {}).Fabricante) + " " + txt((q.valores || {}).Codigo)] || Dd.produtos[(Dd.produtoDe || {})[txt((q.valores || {}).Fabricante) + " " + txt((q.valores || {}).Codigo)]] || null;   /* a família: o dado do código escolhido */
    function grupo(id, nome) { var g = grupos.filter(function (x) { return x.id === id; })[0]; if (!g) { g = { id: id, nome: nome, itens: [] }; grupos.push(g); } return g; }
    var pc = grupo("pc", "Peso e custo");
    [["Peso", pesoItens(q)], ["Custo", custoItens(q)]].forEach(function (x) { if (x[1].itens) pc.itens = pc.itens.concat(x[1].itens); else faltam.push({ rotulo: x[0], motivo: x[1].motivo }); });
    if (m.semDado) faltam.push({ rotulo: "Material", motivo: "sem ficha de propriedades para este material" });
    else if (!m.lista.length) faltam.push({ rotulo: "Material", motivo: "a ficha do fabricante não diz de que a peça é feita" });
    var varios = m.lista.length > 1, luz = luzItens(q, m);
    m.lista.forEach(function (x) {
      var M = Dd.materiais[x.id], campos = {}, B = dep("BimPeso", "./bimpeso.js"), g6 = M.peso6120 && B ? B.casarMaterial(M.peso6120) : null;
      /* a linha do tubo fala por cima do material; o produto (registro) fala por cima dos dois */
      [M.campos, x.linha ? Dd.linhas[x.linha].campos : null, prod && prod.material === x.id ? prod.campos : null].forEach(function (C) { Object.keys(C || {}).forEach(function (k) { campos[k] = C[k]; }); });
      if (q.classe === "conexao" && BUCHA.test(txt((q.obj || {}).tipo))) delete campos.corNome;
      if (!campos.composicao) grupo(varios ? "m-" + x.id : "mat", varios ? M.nome : "Material").itens.push({ rotulo: "Material", texto: M.nome, obs: "conforme a ficha da peça" });
      if (g6) grupo(varios ? "m-" + x.id : "fis", varios ? M.nome : "Físicas e mecânicas").itens.push({ rotulo: "Peso específico", texto: br(g6.kNm3) + " kN/m³", refs: [[txt(g6.ref).split(",")[0], txt(g6.ref).split(",").slice(1).join(",").trim(), ""]] });
      Object.keys(Dd.campos).forEach(function (k) {
        var c = campos[k]; if (!c) return;
        var rot = Dd.campos[k][1] + (varios ? " (" + M.nome + ")" : "");
        if (c.pend) { faltam.push({ rotulo: rot, motivo: c.pend }); return; }
        var it = item(k, c, q); if (!it) return;
        var gd = Dd.grupos.filter(function (z) { return z[0] === Dd.campos[k][0]; })[0];
        grupo(varios ? "m-" + x.id : gd[0], varios ? M.nome : gd[1]).itens.push(it);
      });
      if (g6 && !Object.keys(M.campos).length) faltam.push({ rotulo: "Demais propriedades" + (varios ? " (" + M.nome + ")" : ""), motivo: "a liga e a ficha do material não estão no catálogo carregado" });
    });
    if (luz.length) { var gl = grupo("luz", "Cor, luz e pintura"); gl.itens = luz.concat(gl.itens); }
    var ins = instrucoes(q);
    faltam = faltam.concat(ins.faltam);
    var ord = ["pc"].concat(Dd.grupos.map(function (z) { return z[0]; }));   /* os blocos por material ("m-…") entram depois do peso e custo */
    function pos(g) { var i = ord.indexOf(g.id); return i < 0 ? 0.5 : i; }   // hid:ok posição entre dois blocos da lista
    return { grupos: grupos.filter(function (g) { return g.itens.length; }).map(function (g, i) { return [g, i]; }).sort(function (a, b) { return pos(a[0]) - pos(b[0]) || a[1] - b[1]; }).map(function (x) { return x[0]; }), montagem: ins.montagem, uso: ins.uso, faltam: faltam };
  }

  /* ---------------------------------------------------------------- o miolo da aba */
  function celula(x) {
    if (x.tabela) return '<table class="hfp-m">' + (x.cab ? "<thead><tr>" + x.cab.map(function (c) { return "<th>" + esc(c) + "</th>"; }).join("") + "</tr></thead>" : "") + "<tbody>" + x.tabela.map(function (l) { return "<tr>" + l.map(function (c) { return "<td>" + esc(c) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>";
    return (x.amostra ? '<i class="hfp-cor" style="background:' + esc(x.amostra) + '"></i>' : "") + esc(x.texto);
  }
  /* os documentos numerados: o nome por extenso em cada linha tomava mais espaço que o valor */
  function html(r) {
    if (!r) return '<p class="hfp-aviso">As propriedades não carregaram. Confira a conexão e abra a ficha de novo.</p>';
    var docs = [];
    function n(ref) { for (var i = 0; i < docs.length; i++) if (docs[i][0] === ref[0] || (ref[2] && docs[i][1] === ref[2])) return i + 1; docs.push([ref[0], ref[2]]); return docs.length; }
    function cita(x) { return arr(x.refs).filter(function (q) { return q && q[0]; }).map(function (q) { return "[" + n(q) + "]" + (q[1] ? " " + esc(q[1]) : ""); }).join("; "); }
    function lista(nome, itens) { return arr(itens).length ? "<h4>" + nome + '</h4><ul class="hfp-lista">' + itens.map(function (x) { return "<li>" + esc(x.texto) + " <small>" + cita(x) + "</small></li>"; }).join("") + "</ul>" : ""; }
    function linha(x) {
      var f = cita(x);
      return "<tr><th>" + esc(x.rotulo) + "</th><td>" + celula(x) + (x.obs || f ? "<small>" + [esc(x.obs || ""), f].filter(Boolean).join(" · ") + "</small>" : "") + "</td></tr>";
    }
    var h = r.grupos.map(function (g) { return "<h4>" + esc(g.nome) + '</h4><table class="hfp-t">' + g.itens.map(linha).join("") + "</table>"; }).join("");
    h += lista("Montagem", r.montagem) + lista("Uso e manutenção", r.uso);
    if (arr(r.montagem).length) h += '<p class="hfp-nota">Instrução do fabricante citado. Se a peça comprada for de outra marca, vale a folha que vem com ela.</p>';
    if (r.faltam.length) h += '<h4>Ainda sem fonte</h4><table class="hfp-t hfp-falta">' + r.faltam.map(function (f) { return "<tr><th>" + esc(f.rotulo) + "</th><td>" + esc(f.motivo) + "</td></tr>"; }).join("") + "</table>";
    if (docs.length) h += "<h4>Fontes</h4><ol class=\"hfp-fontes\">" + docs.map(function (d) { return "<li>" + (d[1] ? '<a href="' + esc(d[1]) + '" target="_blank" rel="noopener">' + esc(d[0]) + "</a>" : esc(d[0])) + "</li>"; }).join("") + "</ol>";
    return '<div class="hfp-props">' + h + "</div>";
  }

  var API = { VERSAO: 1, de: de, html: html };
  global.HidProps = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
