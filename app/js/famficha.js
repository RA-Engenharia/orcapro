/* =====================================================================
 * famficha.js (FamFicha) — a FICHA de uma família da biblioteca (motor PURO, ES5). 28/12/2026.
 *
 * Foto do fabricante (a mesma regra do cartão), descrição curta em português, identificação, medidas dos parâmetros, o que falta
 * conferir e o desenho cotado (js/famdesenho.js). A janela é a MESMA do detalhamento da peça (js/hidfichapecaui.js → abrirFamilia).
 *
 *   descricao(f)              o texto da família sem recado de programador; as famílias novas têm o texto escrito aqui
 *   foto(f, tipoId)           sem tipo escolhido no cartão: a da família e, sem ela, a do 1º tipo; escolhido: só a daquele tipo
 *   montar(f, tipoId, valores, av, parametros)  → a ficha pronta para js/hidfichapeca.js → html()
 * ⚠ NADA INVENTADO: medida, norma, código e peso saem do parâmetro ou do catálogo citado; sem fonte, a linha não aparece. Preço não entra.
 * Teste: node tools/test-famficha.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function arr(a) { return Array.isArray(a) ? a : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function dep(nome, arq) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arq); } catch (e) { /* ausente */ } }
    return null;
  }
  function br(v, c) { var s = (+v).toFixed(c == null ? 1 : c); if (s.indexOf(".") >= 0) s = s.replace(/0+$/, "").replace(/\.$/, ""); return s.replace(".", ","); }

  /* o que é, onde se usa, cuidado de instalação. Do catálogo Tigre de esgoto (2016, p. 38 e 39) e do que a própria família já declara */
  var TEXTOS = {
    "hid-tg-grelha": "Grelha de piso para caixa sifonada, ralo e porta-grelha, em áreas de serviço, banheiros e terraços. Escolha o formato e o diâmetro iguais aos da peça onde ela encaixa.",
    "hid-tg-tampa-cega": "Tampa sem furos para fechar a caixa sifonada que não deve receber água pelo piso. Escolha o formato e o diâmetro iguais aos da caixa.",
    "hid-tg-porta-grelha": "Moldura que se encaixa na caixa sifonada ou no ralo e recebe a grelha. Há modelo redondo e quadrado: confira qual grelha vai nele antes de comprar.",
    "hid-tg-ralo-conico": "Ralo de piso com corpo cônico, grelha e saída DN 40 por baixo, para coletar a água do piso. Confira no projeto onde fica o fecho hídrico do ramal.",
    "hid-tg-ralo-cilindrico": "Corpo de ralo de piso com saída DN 40 por baixo, vendido sem grelha. Peça a grelha à parte e confira no projeto o fecho hídrico do ramal.",
    "hid-tg-ralo-quadrado": "Ralo de piso quadrado com saída lateral DN 40, para quando o ramal corre rente ao piso. Assente a boca no nível do piso acabado, com caimento para o ralo.",
    "hid-tg-ralo-articulado": "Ralo de piso com saída DN 40 articulada, que acompanha a direção do tubo, e cesta de limpeza. Confira no projeto o fecho hídrico do ramal.",
    "hid-tg-girafacil": "Caixa sifonada com fecho hídrico e corpo giratório, que junta os ramais do banheiro ou da área de serviço antes do esgoto. O giro facilita alinhar os tubos; não use com despejo acima de 45 °C.",
    "hid-tg-antiespuma": "Dispositivo que vai dentro da caixa sifonada para segurar a espuma que sobe pela grelha, comum em área de serviço. Confira o diâmetro da caixa antes de comprar.",
    "hid-tg-anti-infiltracao": "Anel com aba que envolve a caixa sifonada para a impermeabilização do piso chegar até ela. Cole a manta na aba antes do contrapiso, como o projeto de impermeabilização pedir.",
    "hid-tg-luva-fixadores": "Luva com quatro olhais para prender a passagem do tubo na fôrma antes de concretar a laje. O furo já fica pronto, sem quebrar a laje depois.",
    "hid-tg-prolongamento-cs": "Trecho de tubo que sobe a boca da caixa sifonada até o piso acabado. Corte na altura certa; o catálogo também aceita o próprio tubo de esgoto DN 100 ou 150.",
    "hid-tg-adaptador-linear": "Peça que liga a saída DN 40 do ralo linear à boca da caixa sifonada. Confira o diâmetro da caixa antes de comprar.",
    "ele-caixa-enterrada": "Caixa de passagem da rede elétrica no chão, com tampa no nível do piso e fundo de brita para a água escoar, de concreto, tijolo ou bloco. Os eletrodutos entram pelas paredes; a escavação e o reaterro são medidos à parte.",
    "ele-caixa-passagem-pvc": "Caixa de passagem de PVC para eletroduto enterrado, com porta-tampa e tampa reforçada no nível do piso. Cada entrada tem adaptador de borracha em degraus, que se corta na bitola do eletroduto, de 3/4\" a 4\".",
    "ele-haste-aterramento": "Haste de aço revestida de cobre cravada no solo, com o grampo que prende o cabo de aterramento. A cabeça fica dentro da caixa de inspeção; a quantidade e o espaçamento das hastes são do projeto.",
    "ele-caixa-aterramento": "Caixa redonda em volta da cabeça da haste de aterramento, com tampa no nível do piso, para medir e reapertar o grampo. O fundo é aberto e o furo do cabo é feito na obra.",
    "ra-tomada": "Tomada 2P+T de embutir, padrão NBR 14136, com suporte e placa 4×2. Escolha 10 A ou 20 A conforme o aparelho e desligue o circuito antes de instalar.",
    "ra-interruptor": "Interruptor de embutir com suporte e placa 4×2 para comandar a iluminação. Escolha o número de teclas e o tipo pelo projeto e desligue o circuito antes de instalar."
  };
  function limpar(s) {
    return txt(s).replace(/\s*\[Gerada do catálogo[^\]]*\]/g, "").replace(/\s*Origem = [^.]*(\.[0-9][^.]*)*\./g, "").replace(/\s{2,}/g, " ").trim();
  }
  function descricao(f) { if (!f) return ""; return Object.prototype.hasOwnProperty.call(TEXTOS, f.id) ? TEXTOS[f.id] : limpar(f.descricao); }

  function tipoDe(f, tipoId) {
    var t = arr(f && f.tipos).filter(function (x) { return x && txt(x.id) === txt(tipoId); })[0];
    return t || arr(f && f.tipos)[0] || null;
  }
  function foto(f, tipoId) {
    var F = dep("FamFotos", "./famfotos.js"); if (!F || !f) return null;
    if (tipoId) return F.doTipo(f, tipoDe(f, tipoId));
    return F.de(f.id) || F.doTipo(f, tipoDe(f, ""));
  }

  /* caixas e ralos Tigre: o catálogo declara norma e temperatura (p. 38). Grelhas e acessórios, não: ficam sem a linha */
  var CAIXAS_TIGRE = /^hid-tg-(ralo-|girafacil$)/;
  /* parâmetro que é do programa (preço, fonte, página, desenho) e não da peça */
  var DO_PROGRAMA = /^(Preco|Fonte|Fonte_|Nivel_fonte|Link_|Arquivo_|Edicao_|Pagina_|Origem_|A_conferir|Conferir|Cotas_|Sistemas_RA|Descricao_ficha|Codigo$|Desenho|Redonda|Modelo$|Motivo_|Peca_catalogo|Data_preco|Fabricante$|Linha$|Norma|Material|Peso_kg|Altura_montagem|Tipo_corpo|Codigo_)/;
  /* o nome do parâmetro (sem acento, com _) em português de gente */
  var NOMES = { "Corrente_A": "Corrente (A)", "Placa_L": "Placa, largura", "Placa_A": "Placa, altura", "Caixa_L": "Caixa, largura", "Caixa_A": "Caixa, altura", "Diametro_mm": "Diâmetro", "Cabo_mm2": "Cabo (mm²)",
    "Modulos": "Módulos", "Tensao_nominal": "Tensão nominal", "Condutor_maximo": "Condutor máximo", "Grau_protecao": "Grau de proteção", "Temperatura_trabalho": "Temperatura de trabalho",
    "Fecho": "Fecho hídrico", "D_saida": "Diâmetro da saída", "D_entrada": "Diâmetro da entrada", "DN_saida": "DN da saída", "DN_entrada": "DN da entrada", "DN_esgoto": "DN do esgoto", "DN_agua": "DN da água",
    "Altura_saida": "Altura da saída", "Altura_entrada": "Altura da entrada", "PG_aba": "Porta-grelha, aba", "PG_boca": "Porta-grelha, boca", "PG_altura": "Porta-grelha, altura", "PG_esp": "Porta-grelha, espessura da aba",
    "Grelha_lado": "Grelha, lado ou diâmetro", "Grelha_altura": "Grelha, altura", "Grelha_esp": "Grelha, espessura", "Tampa_esp": "Porta-tampa, altura", "Tampa_lado": "Tampa, lado", "Tampa_aba": "Porta-tampa, lado", "Eixo_bocas": "Eixo das entradas",
    "Camada_cobre": "Camada de cobre", "Vazao_L_min": "Vazão (L/min)", "Pressao_min_kPa": "Pressão mínima (kPa)", "Pressao_max_kPa": "Pressão máxima (kPa)", "Pressao_texto": "Pressão", "Prof_bolsa": "Profundidade da bolsa",
    "Material": "Material", "Material_descricao": "Composição", "Material_corpo": "Material do corpo", "Material_vedacao": "Material da vedação", "Material_nucleo": "Material do núcleo" };
  function acentos(s) {
    return txt(s).replace(/\bDiametro\b/g, "Diâmetro").replace(/\bdiametro\b/g, "diâmetro").replace(/\b([Ss])aida\b/g, "$1aída").replace(/\b([Ss])ecao\b/g, "$1eção").replace(/\b([Cc])onexao\b/g, "$1onexão").replace(/\bagua\b/g, "água").replace(/\bProf\b/g, "Profundidade").replace(/\besp\b/g, "espessura").replace(/\bSaliencia\b/g, "Saliência");
  }
  function rotulo(p) {
    var n = txt(p.nome); if (Object.prototype.hasOwnProperty.call(NOMES, n)) return NOMES[n];
    return acentos(n.replace(/_mm2$/, " (mm²)").replace(/_mm$/, "").replace(/_kg$/, " (kg)").replace(/_/g, " "));
  }
  /* recado interno que não vai para a ficha do cliente */
  function nota(s) { return txt(s).replace(/\s*\(cópia sem licença\)/gi, ""); }
  function valorDe(valores, p) { return valores && valores[p.nome] != null ? valores[p.nome] : p.valor; }
  function ehMm(p) { return p.tipoDado === "comprimento" || /_mm$/.test(p.nome); }
  function limparConferir(s) { return nota(acentos(txt(s).replace(/[A-Za-z]+_[A-Za-z_]+/g, function (n) { return NOMES[n] ? NOMES[n].toLowerCase() : n.replace(/_/g, " "); }))).replace(/\(p\.\d+\)/g, "").trim(); }

  function montar(f, tipoId, escolhido) {
    if (!f) return null;
    var t = tipoDe(f, tipoId), Fam = dep("Familia", "./familia.js"), av = null;
    try { av = Fam && t ? Fam.avaliar(f, t.id) : null; } catch (e) { av = null; }
    var val = (av && av.valores) || (t && t.valores) || {}, ps = arr(f.parametros);
    var F = dep("FamFotos", "./famfotos.js"), ft = foto(f, escolhido ? t && t.id : "");
    var ident = [], medidas = [], props = {}, ordem = [], aConferir = [];
    function id1(r, v, n) { if (v != null && txt(v).trim() !== "") ident.push(n ? [r, txt(v), n] : [r, txt(v)]); }
    var cats = (Fam && Fam.CATEGORIAS) || {};
    id1("Categoria", cats[f.categoria] || f.categoria);
    id1("Tipo", t && t.nome);
    id1("Fabricante", val.Fabricante);
    id1("Linha", val.Linha);
    id1("Código do fabricante", val.Codigo);
    if (t && /^\d{4,6}$/.test(txt(t.codigo)) && /^SINAPI/i.test(txt(t.fonte))) id1("Código SINAPI", t.codigo);
    ps.forEach(function (p) {
      if (/^Material/.test(p.nome)) { var v = valorDe(val, p); if (typeof v === "string") id1(rotulo(p), v); }
    });
    var caixas = CAIXAS_TIGRE.test(f.id);
    if (val.Norma) id1("Norma", val.Norma);
    else if (caixas) id1("Norma", "ABNT NBR 5688 (fabricação) e NBR 8160 (instalação)", "Catálogo Tigre de esgoto 2016, p. 38");
    if (caixas) id1("Temperatura máxima de trabalho", "45 °C", "Catálogo Tigre de esgoto 2016, p. 38");
    if (+val.Peso_kg > 0) { var pk = ps.filter(function (p) { return p.nome === "Peso_kg"; })[0]; id1("Peso", br(val.Peso_kg, 2) + " kg", pk && pk.formula ? "calculado" : ""); }

    ps.forEach(function (p) {
      if (!p || DO_PROGRAMA.test(p.nome) || p.escopo === "instancia" || p.grupo === "Forma 3D") return;
      var v = valorDe(val, p); if (v == null || v === "") return;
      if (ehMm(p)) { var mm = p.tipoDado === "comprimento" ? v * 1000 : +v; if (mm > 0) medidas.push([rotulo(p), br(mm) + " mm", nota(p.descricao)]); return; }
      var tx = p.tipoDado === "simnao" ? (v && v !== "nao" ? "Sim" : "Não") : typeof v === "number" ? br(v, 3) : txt(v);
      if (typeof v === "number" && v === 0) return;
      var g = p.grupo === "RA_Hidro" ? "Hidráulica" : txt(p.grupo) || "Dados"; if (!props[g]) { props[g] = []; ordem.push(g); }
      props[g].push([rotulo(p), tx, nota(p.descricao)]);
    });
    if (val.Cotas_ficha) medidas.push(["Cotas publicadas no catálogo", txt(val.Cotas_ficha), ""]);
    if (val.A_conferir && val.A_conferir !== "nao" && val.Conferir) aConferir.push(limparConferir(val.Conferir));
    if (val.Cotas_a_conferir) aConferir.push(limparConferir(val.Cotas_a_conferir));

    var D = dep("FamDesenho", "./famdesenho.js"), des = null;
    try { des = D && av ? D.svg(av, ps) : null; } catch (e2) { des = null; }
    return {
      id: f.id, titulo: f.nome, classe: "familia-biblioteca", sistema: null, figura: null,
      foto: ft ? { src: ft.foto, desenho: null, titulo: ft.produto } : null,
      origem: ft ? { texto: F.origem(ft), url: ft.url || "" } : null,
      produtoFoto: ft ? ft.produto : "",
      texto: descricao(f), ident: ident, medidas: null, coef: [], projeto: [], avisos: [],
      desenhoSvg: des ? des.svg : "", cotas: des ? des.cotas : [], cortado: !!(des && des.cortado), parametros: medidas,
      grupos: ordem.map(function (g) { return { nome: g, linhas: props[g] }; }), aConferir: aConferir, tipoId: t ? t.id : ""
    };
  }

  var API = { VERSAO: 1, TEXTOS: TEXTOS, limpar: limpar, descricao: descricao, foto: foto, montar: montar };
  global.FamFicha = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
