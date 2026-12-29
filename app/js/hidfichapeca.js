/* =====================================================================
 * hidfichapeca.js (HidFichaPeca) — o DETALHAMENTO de uma peça do hidrossanitário (motor PURO, ES5). 24/12/2026.
 *
 * Pedido do RT da RA: "botão direito na conexão, no 3D e no 2D → uma aba de detalhamento com a ficha técnica, o diâmetro, a perda de carga e as
 * configurações". Tudo aqui já existia espalhado (foto em js/hidfotos.js, coeficiente em js/hidpecas.js, resultado no Dimensionar): este
 * motor junta por peça, SEM número próprio.
 *
 *   alvo(estado, R, uid)                      → { classe: "conexao"|"acessorio"|"tubo"|"peca"|"familia", id, obj } ou null
 *   montar(estado, avaliarFam, R, uid, calc, velho)  → { titulo, subtitulo, classe, sistema, foto, ident[], medidas, coef[], projeto[], avisos[], origem } ou null
 *       R = BimInst.rede(estado); calc = o resultado do HidDimensionar (ou null: sem cálculo, a ficha DIZ que não há)
 *       f.props = o que o js/hidprops.js precisa para a aba Propriedades (material, peso, custo, cor); ele só carrega quando a ficha abre
 *   html(f)                                   → o miolo da janela (js/hidfichapecaui.js põe a barra, os comandos e a janela)
 *
 * ⚠ A PERDA NO PROJETO é a da conexão DESTE nó: o js/hidaf.js soma a conexão ao trecho que SAI do nó (pDe). Procurar só pelo tipo no trecho
 *   traria a do outro canto do mesmo tubo quando os dois são joelhos.
 * ⚠ ESGOTO não tem perda localizada: escoa por gravidade em conduto livre. A ficha diz isso, em vez de deixar o campo vazio (parece defeito).
 * Teste: node tools/test-hid-ficha-peca.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arq); } catch (e) { /* ausente */ } }
    return null;
  }
  function BI() { return dep("BimInst", "./biminst.js"); }
  function HP() { return dep("HidPecas", "./hidpecas.js"); }
  function HF() { return dep("HidFotos", "./hidfotos.js"); }
  function HG() { return dep("HidGaleria", "./hidgaleria.js"); }
  function FA() { return dep("FamAutoria", "./famautoria.js"); }
  function RA() { return dep("HidGeoRealAgua", "./biminstgeoreal-agua.js"); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function num(v) { var n = Number(v); return v !== null && v !== "" && v !== undefined && isFinite(n) ? n : null; }
  function br(v, c) { v = num(v); if (v == null) return "—"; var s = v.toFixed(c == null ? 2 : c).split("."); s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, "."); return s.join(","); }   // hid:ok milhar do número BR
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function idDe(uid) { return txt(uid).replace(/^edit:/, ""); }
  function porId(l, id) { return arr(l).filter(function (x) { return x && txt(x.id) === id; })[0] || null; }
  function dist(a, b) { return a && b ? Math.sqrt((a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y) + (a.z - b.z) * (a.z - b.z)) : Infinity; }
  var NO = 0.03;   // hid:ok tolerância (m) para reconhecer o nó do cálculo no lugar da conexão do modelo
  var PASTA_FIG = "img/hid-pecas/", LADO = 256;   // hid:ok tamanho do arquivo da figura (px)

  function alvo(estado, R, uid) {
    var id = idDe(uid), ins = (estado && estado.instalacoes) || {}, o;
    if (!id) return null;
    if ((o = porId(R && R.conexoes, id))) return { classe: "conexao", id: id, obj: o };
    if ((o = porId(R && R.acessorios, id))) return { classe: "acessorio", id: id, obj: o };
    if ((o = porId(R && R.trechos, id) || porId(ins.trechos, id))) return { classe: "tubo", id: id, obj: o };
    if ((o = porId(R && R.pecas, id) || porId(ins.pecas, id))) return { classe: "peca", id: id, obj: o };
    o = porId(estado && estado.familias, id);
    return o && HP() && HP().familia(o.famId) ? { classe: "familia", id: id, obj: o } : null;
  }

  function dnTxt(dn, dn2) { return txt(dn).replace(/x/g, " × ") + (dn2 ? " × " + dn2 : ""); }
  function fotoDe(a, av) {
    var F = HF(), o = a.obj; if (!F) return null;
    if (a.classe === "conexao") return F.daPeca({ material: o.material, tipo: o.tipo, dn: o.dn, dn2: o.dn2 }) || daFam({ material: o.material, tipo: o.tipo });
    if (a.classe === "acessorio") return F.daPeca({ tipo: o.acessorio, variante: o.variante, dn: o.dn }) || daFam({ tipo: o.acessorio, variante: o.variante });
    if (a.classe === "tubo") return F.daPeca({ material: o.material, tipo: "tubo", dn: o.dn }) || daFam({ material: o.material, tipo: "tubo" });
    if (a.classe === "peca") return F.daPeca({ tipo: o.peca === "caixa_inspecao" ? "caixa_inspecao" : o.peca, dn: o.dn });
    /* família: só a foto do PRÓPRIO fabricante (a regra do js/hidgaleria.js) */
    var v = (av && av.valores) || {}, G = HG(), g = G ? G.foto({ famId: o.famId, fabricante: v.Fabricante, codigo: v.Codigo }) : null;
    if (g && !g.famFoto) return F.daPeca({ familia: o.famId, dn: v.DN, codigo: v.Codigo, fabricante: v.Fabricante });
    var FF = dep("FamFotos", "./famfotos.js");
    return comoFicha(FF ? FF.naTela(o.famId, o.tipoId) || null : null);
  }
  /* a foto das famílias (js/famfotos.js) no formato da ficha: só a imagem e a origem — sem medidas nem códigos, que a foto não traz */
  function comoFicha(r) {
    return r ? { foto: r.foto, desenho: null, titulo: r.produto, cab: [], todas: {}, codigos: {}, dados: [], codigo: null, fabricante: r.fabricante, documento: r.doc, url: r.url, pagina: r.pag } : null;
  }
  function daFam(q) { var FF = dep("FamFotos", "./famfotos.js"); return comoFicha(FF ? FF.daPeca(q) : null); }
  function fichaDe(a) {
    var P = HP(), o = a.obj; if (!P) return null;
    if (a.classe === "conexao") return P.conexao(o.tipo, o.material, o.dn);
    if (a.classe === "acessorio") return P.acessorio(o.acessorio, o.variante, o.dn);
    if (a.classe === "tubo") return P.tubo(o.material, o.dn);
    if (a.classe === "peca") return P.peca(o.peca, o.dn);
    return P.familia(o.famId);
  }

  /* o rótulo da ficha ("Leq te passagem direta") em português de gente */
  var USO = { "te passagem direta": "passagem direta", "te saida lateral": "saída lateral", "te saida bilateral": "saída bilateral" };
  var ROT = { "Di": "Diâmetro interno", "UHC": "Unidades de Hunter (UHC)", "Vazão AF": "Vazão, água fria", "Vazão AQ": "Vazão, água quente", "Peso AF": "Peso, água fria", "Peso AQ": "Peso, água quente",
              "DN mín. ramal de descarga": "Diâmetro mínimo do ramal de descarga", "DN mín. sub-ramal": "Diâmetro mínimo do sub-ramal", "Pressão máx. de serviço": "Pressão máxima de serviço", "Pressão mín.": "Pressão mínima", "Pressão estática máx.": "Pressão estática máxima" };
  function rotuloCoef(r) {
    var m = /^(Leq|K) ?(.*)$/.exec(r); if (!m) { var c = r.charAt(0).toUpperCase() + r.slice(1); return ROT[c] || c; }
    var u = USO[m[2]] || "", b = m[1] === "K" ? "Coeficiente K" : "Comprimento equivalente"; return b + (u ? ", " + u : "");
  }
  /* a fonte primária dispensa rótulo; a secundária é avisada por extenso */
  function fonteTxt(s) { return txt(s).replace(/ · primária$/, "").replace(/ · secundária$/, " (fonte secundária)").replace(/ · /g, ", "); }
  /* "750,00 kPa" → "750 kPa"; o DN não tem casa decimal nem "mm" */
  function textoCoef(c) { var t = txt(c.texto).replace(/,00(?=\s|$)/, ""); return /^DN/.test(txt(c.rotulo)) && !c.pendente ? "DN " + t.replace(/\s*mm$/, "") : t; }
  var NOME_SING = { te_passagem_direta: "passagem direta", te_saida_lateral: "saída lateral", te_saida_bilateral: "saída bilateral" };
  /* a singularidade do cálculo é a desta conexão? (o motor escreve "te_saida_lateral" para o tê, "reducao" para a bucha…) */
  function mesma(tipoConexao, tipoCalc) {
    if (tipoCalc === tipoConexao) return true;
    if (/^te/.test(tipoConexao)) return /^te_/.test(tipoCalc);
    return /^(reducao|bucha|bucha_longa|luva_reducao)$/.test(tipoConexao) && /^(reducao|bucha|bucha_longa|luva_reducao)$/.test(tipoCalc);
  }
  function kpaDe(m) { var H = dep("HidHidraulica", "./hidhidraulica.js"); return H && H.mParaKpa ? H.mParaKpa(m) : null; }
  function perdaTxt(m) { var k = kpaDe(m); return br(m, 3) + " m" + (k != null ? " (" + br(k, 2) + " kPa)" : ""); }   // hid:ok casas decimais

  function noProjeto(a, calc) {
    var out = [], o = a.obj, S = calc && calc.sistemas ? calc.sistemas : null; if (!S) return out;
    var af = (S[o.sistema] && /^agua/.test(o.sistema)) ? S[o.sistema] : null, es = o.sistema === "esgoto" || o.sistema === "ventilacao" ? S.esgoto : null;
    if (a.classe === "conexao" && af) {
      var visto = {};   /* o trecho vem em PARTES e a mesma conexão aparece em mais de uma */
      arr(af.trechos).forEach(function (t) {
        if (!t || dist(t.pDe, o) > NO) return;
        arr(t.conexoes).forEach(function (c) {
          if (!c || !mesma(o.tipo, txt(c.tipo)) || visto[t.id + "|" + c.tipo]) return;
          visto[t.id + "|" + c.tipo] = 1;
          var qual = NOME_SING[c.tipo] ? " (" + NOME_SING[c.tipo] + ")" : "";
          out.push({ rotulo: "Perda de carga aqui" + qual, texto: c.semValorTabelado ? "desprezada (sem valor tabelado)" : perdaTxt(c.perda_m), valor_m: num(c.perda_m), trecho: txt(t.id), fonte: c.leq_m != null ? "equivale a " + br(c.leq_m, 2) + " m de tubo" : (c.k != null ? "K = " + br(c.k, 2) : "") });
          out.push({ rotulo: "Vazão e velocidade" + qual, texto: br(t.vazao_ls, 2) + " L/s · " + br(t.velocidade_ms, 2) + " m/s", trecho: txt(t.id) });
          if (t.pressaoMontante_kpa != null) out.push({ rotulo: "Pressão neste ponto" + qual, texto: br(t.pressaoMontante_kpa, 1) + " kPa", trecho: txt(t.id) });
          /* o cálculo escolhe o DN: a perda é a do DN dele, e a peça desenhada pode ter outro */
          if (t.dn != null && t.dnModelo != null && t.dnModelo !== t.dn) out.push({ rotulo: "DN pelo cálculo" + qual, texto: "DN " + t.dn + " (no modelo está DN " + t.dnModelo + ")", trecho: txt(t.id), fonte: "os números acima são do DN " + t.dn });
        });
      });
      return out;
    }
    if ((a.classe === "tubo" || a.classe === "acessorio") && (af || es)) {
      var campo = af ? "vazao_ls" : "uhc", l = arr((af || es).trechos).filter(function (t) { return txt(t.id) === a.id; });
      if (!l.length) return out;
      var t = l.reduce(function (x, y) { return (num(y[campo]) || 0) > (num(x[campo]) || 0) ? y : x; });
      if (af) {
        var soma = l.reduce(function (s, x) { return s + (num(x.perda_m) || 0); }, 0);
        out.push({ rotulo: "Perda de carga" + (a.classe === "tubo" ? " no trecho" : " aqui"), texto: perdaTxt(soma), valor_m: soma });
        out.push({ rotulo: "Vazão e velocidade", texto: br(t.vazao_ls, 2) + " L/s · " + (t.velocidade_ms == null ? "—" : br(t.velocidade_ms, 2) + " m/s") });
        if (t.pressaoJusante_kpa != null) out.push({ rotulo: "Pressão na saída", texto: br(t.pressaoJusante_kpa, 1) + " kPa" });
      } else {
        out.push({ rotulo: "Unidades de Hunter", texto: t.uhc == null ? "—" : txt(t.uhc) });
        out.push({ rotulo: "Declividade", texto: t.declividade_pct == null ? "vertical" : br(t.declividade_pct, 2) + " %" + (t.declividadeMin_pct != null ? " (mínima " + br(t.declividadeMin_pct, 1) + " %)" : "") });
      }
      if (t.dn != null) out.push({ rotulo: "DN pelo cálculo", texto: "DN " + t.dn + (t.dnModelo != null && t.dnModelo !== t.dn ? " (no modelo está DN " + t.dnModelo + ")" : "") });
    }
    return out;
  }

  /* ⚠ `velho` = o modelo mudou depois do cálculo (HidCalcUI.modeloMudou): os números do nó são de OUTRO desenho. Trocado o DN 50 por DN 20, a ficha seguia com 0,138 m
     de perda e 39,7 kPa quando o recálculo dava 7,139 m e pressão negativa (revisão de 24/12/2026). Número velho não aparece; sai o pedido de dimensionar. */
  function montar(estado, avaliarFam, R, uid, calc, velho) {
    var a = alvo(estado, R, uid), I = BI(); if (!a) return null;
    var o = a.obj, av = null;
    if (a.classe === "familia" && typeof avaliarFam === "function") { try { av = avaliarFam(o.famId, o.tipoId, o.inst || {}); } catch (e) { av = null; } }
    var fc = fichaDe(a), ft = fotoDe(a, av), P = HP(), S = I && I.SISTEMAS ? I.SISTEMAS[o.sistema] : null, M = I && I.MATERIAIS ? I.MATERIAIS[o.material] : null;
    var nome = a.classe === "tubo" ? "Tubo" : (a.classe === "peca" ? ((I && I.PECAS && I.PECAS[o.peca]) || {}).nome || o.peca : (a.classe === "familia" ? (fc ? fc.identificacao.descricao : o.famId) : o.nome || o.tipo));
    var f = { uid: "edit:" + a.id, id: a.id, classe: a.classe, titulo: nome + (o.dn && a.classe !== "familia" ? " " + (a.classe === "peca" ? "" : "DN ") + dnTxt(o.dn, o.dn2) : ""), subtitulo: fc ? fc.identificacao.descricao : "",
              sistema: S ? { id: o.sistema, nome: S.nome, cor: S.cor } : null, foto: null, figura: null, ident: [], medidas: null, coef: [], projeto: [], avisos: [], origem: null,
              props: { classe: a.classe, ficha: fc, foto: ft && ft.codigo ? { fabricante: ft.fabricante, codigo: ft.codigo } : null, obj: o, rede: R, valores: (av && av.valores) || {}, famId: o.famId || "", tipoId: o.tipoId || "" } };
    if (ft) {
      f.foto = { src: ft.foto, desenho: ft.desenho, titulo: ft.titulo };
      f.origem = { texto: HF().origem(ft), url: ft.url || "" };
      if (arr(ft.cab).length && Object.keys(ft.todas).length) f.medidas = { cab: ft.cab.map(function (c) { return txt(c).replace(/\*+$/, ""); }), linhas: Object.keys(ft.todas).map(function (k) { return { dn: k, atual: k === ft.chave, valores: ft.todas[k], codigo: ft.codigos[k] || "" }; }) };
      f.dados = arr(ft.dados);
    } else if (fc && fc.icone) f.figura = PASTA_FIG + fc.icone + "-" + LADO + ".webp";
    function id1(r, v) { if (v != null && v !== "") f.ident.push([r, txt(v)]); }
    if (S) id1("Sistema", S.nome);
    if (M && a.classe !== "peca") id1(a.classe === "acessorio" ? "Tubo ligado" : "Material", M.nome);
    if (a.classe !== "familia") id1(a.classe === "peca" ? "Tamanho" : "Diâmetro", (a.classe === "peca" ? "" : "DN ") + dnTxt(o.dn, o.dn2) + (a.classe === "peca" ? " mm" : ""));
    if (a.classe === "tubo") { id1("Comprimento", br(o.comprimento, 2) + " m"); id1("Inclinação", o.inclinacao == null ? "vertical" : br(o.inclinacao, 2) + " %"); }
    var y = o.y != null ? o.y : (o.centro ? o.centro.y : null); if (y != null) id1("Altura no modelo", br(y, 2) + " m");
    if (ft && ft.codigo) id1("Código " + ft.fabricante, ft.codigo);
    /* adaptador curto: a família Tigre só tem o DN 32 de verdade; nos outros o 3D é desenhado pela ficha da Amanco, e a ficha diz */
    if (a.classe === "conexao" && o.tipo === "adaptador" && o.material === "pvc_soldavel" && RA() && !RA().medidaTigre("adaptador", o.dn)) id1("Medidas do 3D", "ficha Amanco Wavin; a da Tigre está pendente");
    if (fc) {
      var cods = {}, ordC = [];   /* o mesmo fabricante tem mais de um código (barra de 3 e de 6 m): uma linha só */
      arr(fc.comercial && fc.comercial.fabricante).forEach(function (c) { if (!c.codigo || (ft && ft.codigo && txt(c.fabricante) === txt(ft.fabricante))) return; if (!cods[c.fabricante]) { cods[c.fabricante] = []; ordC.push(c.fabricante); } if (cods[c.fabricante].indexOf(txt(c.codigo)) < 0) cods[c.fabricante].push(txt(c.codigo)); });
      ordC.forEach(function (k) { id1("Código " + k, cods[k].join(", ")); });
      var N = fc.identificacao.norma; if (N && N.texto) id1("Norma do produto", N.texto);
      var esgoto = /^(esgoto|ventilacao|pluvial)$/.test(txt(o.sistema));
      P.coeficientes(fc).forEach(function (c) { if (esgoto && /^(Leq|K |perda|premissa)/.test(c.rotulo)) return; f.coef.push({ rotulo: rotuloCoef(c.rotulo), texto: textoCoef(c), fonte: fonteTxt(c.fonte), pendente: !!c.pendente }); });
    }
    /* quem fez o MODELO (não é o fabricante do produto): conexão, registro e peça da rede são sempre de fábrica; a família colocada diz pela origem dela */
    if (FA() && a.classe !== "tubo") id1("Família", FA().texto(a.classe === "familia" ? FA().de({ id: o.famId }) : FA().FABRICA));
    if (/^(esgoto|ventilacao|pluvial)$/.test(txt(o.sistema)) && a.classe === "conexao") f.avisos.push("Esgoto, ventilação e pluvial escoam por gravidade: a conexão não entra com perda de carga. O que manda é a declividade e o diâmetro.");
    f.projeto = noProjeto(a, calc);
    if (velho && f.projeto.length) { f.projeto = []; f.avisos.push("O modelo mudou depois do cálculo: dimensione de novo para ver a perda, a vazão e a pressão desta peça."); }
    else
    if (!f.projeto.length && a.classe !== "familia" && a.classe !== "peca" && /^agua/.test(txt(o.sistema))) f.avisos.push(calc && calc.sistemas ? "Este ponto não entrou no último dimensionamento." : "A perda de carga neste ponto aparece depois de dimensionar a rede.");
    return f;
  }

  /* ------------------------------------------------------------- o miolo da janela */
  function linhas(l) { return l.map(function (x) { return "<tr><th>" + esc(x[0]) + "</th><td>" + esc(x[1]) + (x[2] ? "<small>" + esc(x[2]) + "</small>" : "") + "</td></tr>"; }).join(""); }
  /* AS ABAS (Ficha, Propriedades, Medidas, Configurações): tudo numa coluna só passava de duas telas de rolagem e as configurações ficavam no fim, onde ninguém ia */
  function html(f, op) {
    op = op || {};
    var fig = "", ficha = "", med = "", abas = [["ficha", "Ficha técnica"]];
    if (f.foto) {
      fig += '<div class="hfp-foto"><img src="' + esc(f.foto.src) + '" alt="' + esc(f.titulo) + '"></div>';
      if (f.foto.desenho && !f.medidas) fig += '<div class="hfp-foto"><img src="' + esc(f.foto.desenho) + '" alt="Desenho com as medidas"></div>';
    } else if (f.figura) fig += '<div class="hfp-foto"><img src="' + esc(f.figura) + '" alt="' + esc(f.titulo) + '"></div>';
    var origem = f.origem ? (f.produtoFoto ? '<p class="hfp-origem">Produto da foto: ' + esc(f.produtoFoto) + "</p>" : "") + '<p class="hfp-origem">' + (f.origem.url ? '<a href="' + esc(f.origem.url) + '" target="_blank" rel="noopener">' + esc(f.origem.texto) + "</a>" : esc(f.origem.texto)) + "</p>"
      : '<p class="hfp-origem' + (f.figura ? "" : " so") + '">' + (f.figura ? "Figura do modelo: não" : "Não") + " há foto deste produto nos catálogos carregados.</p>";
    if (f.texto) ficha += '<p class="hfp-desc">' + esc(f.texto) + "</p>";   /* família da biblioteca (js/famficha.js): o que é, onde vai, cuidado */
    if (f.sistema) ficha += '<p class="hfp-sis"><i style="background:' + esc(f.sistema.cor) + '"></i>' + esc(f.sistema.nome) + "</p>";
    ficha += '<table class="hfp-t">' + linhas(f.ident.filter(function (x) { return x[0] !== "Sistema"; })) + "</table>";
    if (f.projeto.length) ficha += '<h4>No projeto</h4><table class="hfp-t">' + linhas(f.projeto.map(function (x) { return [x.rotulo, x.texto, x.fonte]; })) + "</table>";
    if (f.coef.length) ficha += '<h4>Hidráulica da peça</h4><table class="hfp-t">' + linhas(f.coef.map(function (x) { return [x.rotulo, x.texto, x.fonte]; })) + "</table>";
    f.avisos.forEach(function (a) { ficha += '<p class="hfp-aviso">' + esc(a) + "</p>"; });
    if (f.medidas) {
      abas.push(["medidas", "Medidas"]);
      med = (f.foto && f.foto.desenho ? '<div class="hfp-foto hfp-des"><img src="' + esc(f.foto.desenho) + '" alt="Desenho com as medidas"></div>' : "") +
        '<div class="hfp-rol"><table class="hfp-m"><caption>Medidas em milímetros; em destaque, a peça do projeto</caption><thead><tr><th>DN</th>' + f.medidas.cab.map(function (c) { return "<th>" + esc(c) + "</th>"; }).join("") + "<th>Código</th></tr></thead><tbody>" +
        f.medidas.linhas.map(function (l) { return "<tr" + (l.atual ? ' class="atual" aria-current="true"' : "") + "><td>" + esc(dnTxt(l.dn)) + "</td>" + arr(l.valores).map(function (v) { return "<td>" + esc(v) + "</td>"; }).join("") + "<td>" + esc(l.codigo) + "</td></tr>"; }).join("") + "</tbody></table></div>" + origem;
    }
    if (arr(f.dados).length) ficha += "<h4>Dados do fabricante</h4><ul>" + f.dados.map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("") + "</ul>";
    /* FAMÍLIA DA BIBLIOTECA (28/12/2026): desenho cotado em aba própria, com as medidas dos parâmetros e o que falta conferir */
    var des = "";
    if (f.desenhoSvg || arr(f.parametros).length) {
      abas.push(["desenho", "Desenho cotado"]);
      var fora = arr(f.cotas).filter(function (c) { return !c.doCatalogo; }).length;
      des = (f.desenhoSvg ? '<div class="hfp-svg">' + f.desenhoSvg + "</div>" : "") +
        (fora ? '<p class="hfp-nota">"≈" é a medida tirada do nosso desenho 3D, sem cota no catálogo lido: confira na ficha do fabricante.</p>' : "") +
        (f.cortado ? '<p class="hfp-nota">Peça comprida: o desenho está interrompido no meio.</p>' : "") +
        (arr(f.parametros).length ? '<h4>Medidas</h4><table class="hfp-t">' + linhas(f.parametros) + "</table>" : "") +
        (arr(f.aConferir).length ? '<h4>A conferir</h4><ul class="hfp-lista">' + f.aConferir.map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("") + "</ul>" : "");
    }
    if (op.props) abas.splice(1, 0, ["props", "Propriedades"]);
    if (op.config) abas.push(["config", "Configurações"]);
    var at = abas.some(function (a) { return a[0] === op.aba; }) ? op.aba : "ficha";
    function painel(id, miolo) { return '<div class="hfp-painel" role="tabpanel" data-hfp-painel="' + id + '"' + (id === at ? "" : " hidden") + ">" + miolo + "</div>"; }
    return '<div class="hfp' + (f.classe === "familia-biblioteca" ? " hfp-bib" : "") + '" data-hfp="' + esc(f.id) + '"><div class="hfp-abas" role="tablist">' + abas.map(function (a) { return '<button type="button" role="tab" data-hfp-aba="' + a[0] + '" aria-selected="' + (a[0] === at) + '">' + a[1] + "</button>"; }).join("") + "</div>" +
      painel("ficha", '<div class="hfp-2"><div class="hfp-fig">' + fig + origem + '</div><div class="hfp-dados">' + ficha + "</div></div>") + (op.props ? painel("props", op.props) : "") + (des ? painel("desenho", des) : "") + (med ? painel("medidas", med) : "") + (op.config ? painel("config", '<div class="hfp-cfg">' + op.config + "</div>") : "") + "</div>";
  }

  var API = { VERSAO: 1, alvo: alvo, montar: montar, html: html };
  global.HidFichaPeca = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
