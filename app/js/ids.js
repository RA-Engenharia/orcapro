/* =====================================================================
 * ids.js — CHECAGEM DE REQUISITOS DE INFORMAÇÃO (IDS 1.0 da buildingSMART)
 *
 * O QUE RESOLVE
 * A empresa contratante diz o que cada peça tem de informar (um arquivo .ids)
 * e quer saber o que falta, peça por peça. Aqui: lê o .ids, lê o IFC e
 * responde. Também traz os requisitos de modelo do Anexo Nacional BIM
 * (consulta pública, novembro/2026, SEM valor normativo).
 *
 * MOTOR PURO: recebe texto e bytes, devolve dados. Não depende do web-ifc —
 * lê o próprio texto STEP (índice do js/ifclinear.js), porque o leitor do
 * visualizador desloca atributos no IFC 4.3 (ver IfcSaida.unidadeSI).
 *
 * ⚠ O QUE NÃO SABE CONFERIR NUNCA PASSA CALADO. Faceta ou restrição
 * desconhecida deixa a especificação como "não conferida", com o motivo.
 * Um "tudo certo" que na verdade não olhou é pior que não ter checagem.
 *
 * Conferido contra os casos de teste OFICIAIS da buildingSMART (repositório
 * buildingSMART/IDS, pasta Tests) — ver tools/test-ids.js. Onde o ifctester
 * discorda deles, valem os oficiais.
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arq); } catch (e) {} }
    return null;
  }
  function txt(v) { return v == null ? "" : String(v); }

  /* ---------------------------------------------------------------
   * XML (o suficiente para IDS; ignora o prefixo de namespace)
   * ------------------------------------------------------------- */
  function desescapar(s) {
    return s.replace(/&#x([0-9a-fA-F]+);/g, function (_, h) { return String.fromCodePoint(parseInt(h, 16)); })
      .replace(/&#(\d+);/g, function (_, d) { return String.fromCodePoint(+d); })
      .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&");
  }
  function lerXml(s) {
    var raiz = null, pilha = [], i = 0, m;
    var re = /<!--[\s\S]*?-->|<!\[CDATA\[([\s\S]*?)\]\]>|<\?[\s\S]*?\?>|<!DOCTYPE[^>]*>|<\/\s*([\w:.\-]+)\s*>|<([\w:.\-]+)((?:\s+[\w:.\-]+\s*=\s*(?:"[^"]*"|'[^']*'))*)\s*(\/?)>|([^<]+)|(<)/g;
    while ((m = re.exec(s))) {
      var topo = pilha[pilha.length - 1];
      if (m[1] !== undefined) { if (topo) topo.texto += m[1]; }
      else if (m[2]) { if (!topo || topo.completo !== m[2]) return null; pilha.pop(); }
      else if (m[3]) {
        var no = { nome: m[3].replace(/^.*:/, ""), completo: m[3], attrs: {}, filhos: [], texto: "" }, ra = /([\w:.\-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g, a;
        while ((a = ra.exec(m[4]))) no.attrs[a[1].replace(/^.*:/, "")] = desescapar(a[2] !== undefined ? a[2] : a[3]);
        if (topo) topo.filhos.push(no); else if (raiz) return null; else raiz = no;
        if (!m[5]) pilha.push(no);
      }
      else if (m[6] !== undefined) { if (topo) topo.texto += desescapar(m[6]); }
      else if (m[7]) return null;            /* '<' solto: arquivo quebrado */
    }
    return pilha.length ? null : raiz;
  }
  function filho(no, nome) { if (!no) return null; for (var i = 0; i < no.filhos.length; i++) if (no.filhos[i].nome === nome) return no.filhos[i]; return null; }
  function filhos(no, nome) { return no ? no.filhos.filter(function (f) { return f.nome === nome; }) : []; }

  /* ---------------------------------------------------------------
   * valores do IDS: simpleValue ou xs:restriction
   * ------------------------------------------------------------- */
  var REAL = /^[-+]?(\d+\.?\d*|\.\d+)([eE][-+]?\d+)?$/;
  function lerValor(no) {
    if (!no) return null;
    var s = filho(no, "simpleValue");
    if (s) return { simples: s.texto.trim() };
    var r = filho(no, "restriction");
    if (!r) return { erro: "valor sem simpleValue nem restriction" };
    var v = { enumeracao: [], padroes: [], limites: {}, base: txt(r.attrs.base).replace(/^.*:/, "") };
    r.filhos.forEach(function (f) {
      var x = f.attrs.value;
      if (f.nome === "enumeration") v.enumeracao.push(txt(x));
      else if (f.nome === "pattern") v.padroes.push(txt(x));
      else if (/^(minInclusive|maxInclusive|minExclusive|maxExclusive|length|minLength|maxLength)$/.test(f.nome)) {
        /* data e hora se comparam como texto (ISO 8601); número que não é número virava NaN, e com NaN toda comparação "passa" */
        v.limites[f.nome] = /^(date|dateTime|time)$/.test(v.base) ? txt(x) : (REAL.test(txt(x)) ? Number(x) : NaN);
        if (v.limites[f.nome] !== v.limites[f.nome]) v.erro = "limite não numérico: " + txt(x);
      }
      else if (f.nome !== "annotation") v.erro = "restrição não suportada: " + f.nome;
    });
    if (!v.enumeracao.length) delete v.enumeracao;
    if (!v.padroes.length) delete v.padroes;
    v.padroes && v.padroes.forEach(function (p) {
      try { new RegExp("^(?:" + regexXsd(p) + ")$", "u"); } catch (e) { v.erro = "padrão não suportado: " + p; }
    });
    return v;
  }
  function regexXsd(p) { return p.replace(/\\i/g, "[A-Za-z_:]").replace(/\\c/g, "[-.0-9A-Za-z_:]").replace(/(^|[^\\[])\^/g, "$1\\^").replace(/\$/g, "\\$"); }

  function descreverValor(v) {
    if (!v) return "";
    if (v.simples !== undefined) return '"' + v.simples + '"';
    var p = [];
    if (v.enumeracao) p.push("um de: " + v.enumeracao.join(", "));
    if (v.padroes) p.push("no padrão " + v.padroes.join(" ou "));
    var N = { minInclusive: "no mínimo ", maxInclusive: "no máximo ", minExclusive: "maior que ", maxExclusive: "menor que ", length: "com o tamanho ", minLength: "com pelo menos ", maxLength: "com no máximo " };
    Object.keys(v.limites || {}).forEach(function (k) { p.push(N[k] + v.limites[k] + (/Length$/.test(k) ? " caracteres" : "")); });
    return p.join(" e ");
  }

  /* ⚠ A TOLERÂNCIA É A DA NORMA (Documentation/…/tolerance.md): relativa MAIS fixa, de 1e-6 cada, só na igualdade.
     Limite de faixa (mínimo, máximo) é comparado sem tolerância nenhuma: 10,0 reprova em "menor que 10". */
  function iguais(real, esperado) { return Math.abs(real - esperado) <= (Math.abs(esperado) * 1e-6 + 1e-6) * (1 + 1e-9); }

  /* real: número, texto ou booleano vindo do IFC */
  function bate(v, real) {
    if (!v) return true;
    if (real === null || real === undefined) return false;
    function simples(esperado) {
      if (typeof real === "boolean") return esperado === String(real) || esperado === (real ? "1" : "0");
      if (typeof real === "number") return REAL.test(esperado) && iguais(real, Number(esperado));
      return real === esperado;
    }
    if (v.simples !== undefined) return simples(v.simples);
    if (v.enumeracao && !v.enumeracao.some(simples)) return false;
    if (v.padroes) {
      if (typeof real !== "string") return false;                       /* padrão só vale para texto */
      if (!v.padroes.some(function (p) { return new RegExp("^(?:" + regexXsd(p) + ")$", "u").test(real); })) return false;
    }
    var L = v.limites || {}, k = Object.keys(L);
    for (var i = 0; i < k.length; i++) {
      var x = L[k[i]], tam = String(real).length, r = real;
      if (k[i] === "length") { if (tam !== x) return false; continue; }
      if (k[i] === "minLength") { if (tam < x) return false; continue; }
      if (k[i] === "maxLength") { if (tam > x) return false; continue; }
      if (typeof r !== typeof x) return false;                          /* faixa numérica num texto, ou o contrário */
      if (k[i] === "minInclusive" && !(r >= x)) return false;
      if (k[i] === "maxInclusive" && !(r <= x)) return false;
      if (k[i] === "minExclusive" && !(r > x)) return false;
      if (k[i] === "maxExclusive" && !(r < x)) return false;
    }
    return true;
  }
  function temFaixa(v) { return !!v && /(min|max)(Inclusive|Exclusive)/.test(Object.keys(v.limites || {}).join()); }

  /* ---------------------------------------------------------------
   * LER O .ids
   * ------------------------------------------------------------- */
  var FACETAS = { entity: 1, partOf: 1, classification: 1, attribute: 1, property: 1, material: 1 };
  function lerFaceta(no) {
    /* antes da 1.0 a cardinalidade do requisito vinha em minOccurs/maxOccurs: ignorar trocava "opcional" por "obrigatório" */
    var antiga = no.attrs.maxOccurs === "0" ? "prohibited" : (no.attrs.minOccurs === "0" ? "optional" : "required");
    var f = { tipo: no.nome, cardinalidade: no.attrs.cardinality || antiga, instrucoes: no.attrs.instructions || "" }, erros = [];
    function v(nome) { var x = lerValor(filho(no, nome)); if (x && x.erro) erros.push(x.erro); return x; }
    if (!FACETAS[no.nome]) erros.push("faceta desconhecida: " + no.nome);
    else if (no.nome === "entity") { f.nome = v("name"); f.predefinido = v("predefinedType"); }
    else if (no.nome === "attribute") { f.nome = v("name"); f.valor = v("value"); }
    else if (no.nome === "property") { f.conjunto = v("propertySet"); f.nome = v("baseName"); f.valor = v("value"); f.dado = txt(no.attrs.dataType).toUpperCase(); }
    else if (no.nome === "classification") { f.sistema = v("system"); f.valor = v("value"); }
    else if (no.nome === "material") { f.valor = v("value"); }
    else if (no.nome === "partOf") { f.relacao = txt(no.attrs.relation).toUpperCase(); var e = filho(no, "entity"); f.entidade = e ? lerFaceta(e) : null; if (f.entidade && f.entidade.erro) erros.push(f.entidade.erro); }
    /* ⚠ sem o nome obrigatório a faceta "batia" com qualquer coisa */
    if (/^(entity|attribute|property)$/.test(no.nome) && !f.nome) erros.push("faceta " + no.nome + " sem o nome");
    if (no.nome === "property" && !f.conjunto) erros.push("propriedade sem o conjunto (propertySet)");
    if (erros.length) f.erro = erros.join("; ");
    return f;
  }

  function lerIds(xml) {
    var raiz = lerXml(txt(xml).replace(/^\uFEFF/, ""));
    if (!raiz || raiz.nome !== "ids") return { ok: false, erro: "o arquivo não é um IDS (XML com a raiz <ids>)" };
    var specs = filhos(filho(raiz, "specifications"), "specification");
    if (!specs.length) return { ok: false, erro: "o IDS não tem nenhuma especificação" };
    var info = filho(raiz, "info");
    return {
      ok: true,
      titulo: info && filho(info, "title") ? filho(info, "title").texto.trim() : "",
      specs: specs.map(function (s) {
        return revisar(lerSpec(s));
      })
    };
  }
  function lerSpec(s) {
        var ap = filho(s, "applicability"), rq = filho(s, "requirements");
        /* ⚠ SEM minOccurs VALE 1 (padrão do XML Schema): a especificação é OBRIGATÓRIA. Lida como opcional, "o modelo não
           tem nenhuma" virava "atendida". Antes da 1.0 os dois vinham na própria especificação. */
        var oc = ap && (ap.attrs.minOccurs !== undefined || ap.attrs.maxOccurs !== undefined) ? ap.attrs : s.attrs;
        var min = oc.minOccurs !== undefined ? +oc.minOccurs : 1;
        var max = oc.maxOccurs !== undefined ? oc.maxOccurs : "unbounded";
        return {
          nome: s.attrs.name || "(sem nome)", descricao: s.attrs.description || "", instrucoes: s.attrs.instructions || "",
          versoes: txt(s.attrs.ifcVersion).split(/\s+/).filter(Boolean),
          uso: String(max) === "0" ? "proibida" : (min > 0 ? "obrigatoria" : "opcional"),
          aplicabilidade: ap ? ap.filhos.map(lerFaceta) : [],
          requisitos: rq ? rq.filhos.map(lerFaceta) : []
        };
  }

  /* ---------------------------------------------------------------
   * O PRÓPRIO IDS PODE ESTAR ERRADO
   * "IfcWall" em minúsculas, atributo que a classe não tem, "42,3" ou "FALSE" num campo numérico ou booleano: nada
   * disso casa com o modelo, e a pessoa leria "falta em 300 peças" (ou "atendida") quando o errado é o pedido. A
   * especificação sai como NÃO CONFERIDA, com o motivo, para ser corrigida por quem a escreveu.
   * ------------------------------------------------------------- */
  function chaveEsquema(v) { v = txt(v).toUpperCase(); return /^IFC4X3/.test(v) ? "IFC4X3" : v; }
  function listaFixa(v) { return !v ? [] : (v.simples !== undefined ? [v.simples] : (v.enumeracao || [])); }
  function lexico(letra, v) {
    if (!v || !letra) return "";
    var re = letra === "b" ? /^(true|false|0|1)$/ : (letra === "i" ? /^[-+]?\d+$/ : (letra === "d" ? REAL : null));
    var nome = { b: "verdadeiro ou falso (true/false)", i: "número inteiro", d: "número, com ponto decimal" }[letra];
    if (re) {
      var mal = listaFixa(v).filter(function (x) { return !re.test(x); })[0];
      if (mal !== undefined) return "o valor \"" + mal + "\" não é " + nome;
      if (v.padroes) return "padrão de texto num campo que é " + nome;
    } else if ((letra === "s" || letra === "e") && temFaixa(v) && !/^(date|dateTime|time)$/.test(v.base)) return "faixa numérica num campo de texto";
    return "";
  }
  function revisar(s) {
    var ESQ = dep("IdsEsquema", "./idsesquema.js"); if (!ESQ) return s;
    var esq = s.versoes.map(chaveEsquema).filter(function (k) { return ESQ[k]; });
    if (!esq.length) esq = ["IFC2X3", "IFC4", "IFC4X3"];
    function erro(f, m) { f.erro = f.erro ? f.erro + "; " + m : m; }
    function existe(c) { return esq.some(function (k) { return ESQ[k][c] || (k === "IFC2X3" && ocorrencias2x3(ESQ)[c]); }); }
    function classe(f) {
      listaFixa(f.nome).forEach(function (c) {
        if (!existe(c)) erro(f, "a classe \"" + c + "\" não existe no " + (s.versoes.join(", ") || "IFC") + (c !== c.toUpperCase() ? " (o nome vai em maiúsculas)" : ""));
      });
    }
    var alvo = s.aplicabilidade.filter(function (f) { return f.tipo === "entity"; }).map(function (f) { return listaFixa(f.nome); })[0] || [];
    s.aplicabilidade.concat(s.requisitos).forEach(function (f) {
      if (f.erro) return;
      if (f.tipo === "entity") classe(f);
      else if (f.tipo === "partOf") { if (f.entidade) { classe(f.entidade); if (f.entidade.erro) erro(f, f.entidade.erro); } }
      else if (f.tipo === "property" && f.dado) {
        var letra = ESQ.DADOS[f.dado] || (ESQ.TEXTOS && (" " + ESQ.TEXTOS + " ").indexOf(" " + f.dado.replace(/^IFC/, "") + " ") >= 0 ? "s" : "");
        if (!letra) return erro(f, "o tipo de dado \"" + f.dado + "\" não existe");
        if (f.dado === "IFCCOUNTMEASURE") letra = "d";                  /* real no IFC4, inteiro no 4.3 */
        var m = lexico(letra, f.valor); if (m) erro(f, "propriedade " + descreverValor(f.nome) + ": " + m);
      }
      else if (f.tipo === "attribute") {
        listaFixa(f.nome).forEach(function (n) {
          var letras = {}, achou = false;
          esq.forEach(function (k) {
            (alvo.length ? alvo.map(function (c) { return ESQ[k][c] ? c : ocorrencias2x3(ESQ)[c]; }) : Object.keys(ESQ[k])).forEach(function (c) {
              if (c) atributosDe(ESQ[k], c).forEach(function (a) { if (a.n === n) { achou = true; letras[a.l] = 1; } });
            });
          });
          if (!achou) return erro(f, "o atributo \"" + n + "\" não existe " + (alvo.length ? "em " + alvo.slice(0, 3).join(", ") : "no IFC") + " (atributo derivado ou inverso não se confere)");
          var L = Object.keys(letras);
          if (f.valor && L.length === 1) {
            var m = L[0] === "x" ? "é lista ou objeto e não aceita valor" : lexico(L[0], f.valor);
            if (m) erro(f, "atributo " + n + ": " + m);
          }
        });
      }
    });
    return s;
  }

  /* atributos de uma classe com os herdados: {n nome, l letra do tipo, u unidade, t tipo de dado} */
  function atributosDe(classes, T) {
    var c = classes[T]; if (!c) return [];
    if (c.lidos) return c.lidos;
    var meus = (c[1] ? c[1].split(" ") : []).map(function (x) {
      var i = x.indexOf(":"); if (i < 0) return { n: x, l: "s" };
      var k = x.slice(i + 1), n = x.slice(0, i);
      if (k.charAt(0) === "=") return { n: n, l: "?", t: k.slice(1) };
      return k.length === 1 ? { n: n, l: k } : { n: n, l: "d", u: k + "UNIT" };
    });
    c.lidos = c[0] ? atributosDe(classes, c[0]).concat(meus) : meus;
    return c.lidos;
  }

  /* ⚠ NO IFC2X3 NÃO EXISTE IfcAirTerminal, só o TIPO: a peça é um IfcFlowTerminal com IfcAirTerminalType. O IDS pede
     "IFCAIRTERMINAL" e a norma traz a tabela de equivalência, que é a hierarquia dos tipos (mais a exceção do coxim). */
  function ocorrencias2x3(ESQ) {
    var C = ESQ.IFC2X3; if (ESQ.mapa2x3) return ESQ.mapa2x3;
    var m = ESQ.mapa2x3 = {};
    Object.keys(C).forEach(function (T) {
      if (!/TYPE$/.test(T) || C[T][2]) return;
      var nome = T.replace(/TYPE$/, ""), mae = txt(C[T][0]).replace(/TYPE$/, "");
      if (!C[nome] && C[mae] && mae !== "IFCELEMENT") m[nome] = mae;
    });
    m.IFCVIBRATIONISOLATOR = "IFCEQUIPMENTELEMENT";
    return m;
  }

  /* ---------------------------------------------------------------
   * O MODELO: o que o IDS precisa saber de cada objeto do IFC
   * ------------------------------------------------------------- */
  function decodificar(s) {
    if (s.indexOf("\\") < 0) { if (/[\x80-\xff]/.test(s)) { try { return decodeURIComponent(escape(s)); } catch (e) {} } return s; }
    return s.replace(/\\X2\\((?:[0-9A-F]{4})*)\\X0\\/g, function (_, h) { return h.replace(/.{4}/g, function (c) { return String.fromCharCode(parseInt(c, 16)); }); })
      .replace(/\\X4\\((?:[0-9A-F]{8})*)\\X0\\/g, function (_, h) { return h.replace(/.{8}/g, function (c) { return String.fromCodePoint(parseInt(c, 16)); }); })
      .replace(/\\X\\([0-9A-F]{2})/g, function (_, h) { return String.fromCharCode(parseInt(h, 16)); })
      .replace(/\\S\\(.)/g, function (_, c) { return String.fromCharCode(c.charCodeAt(0) + 128); })
      .replace(/\\\\/g, "\\");
  }

  var PREFIXOS = { EXA: 1e18, PETA: 1e15, TERA: 1e12, GIGA: 1e9, MEGA: 1e6, KILO: 1e3, HECTO: 1e2, DECA: 10, DECI: 0.1, CENTI: 0.01, MILLI: 0.001, MICRO: 1e-6, NANO: 1e-9, PICO: 1e-12 };
  /* IFCPOSITIVELENGTHMEASURE → LENGTHUNIT, IFCPRESSUREMEASURE → PRESSUREUNIT… O IDS escreve TODA medida no SI, então toda
     medida com unidade no projeto precisa virar SI: com sete tipos numa tabela, 5 kPa eram lidos como 5 Pa. */
  function unidadeDoTipo(t) {
    var m = /^IFC(?:POSITIVE|NONNEGATIVE)?(\w+)MEASURE$/.exec(t || "");
    return !m ? "" : (m[1] === "THERMALCONDUCTIVITY" ? "THERMALCONDUCTANCEUNIT" : m[1] + "UNIT");
  }
  var QUANTIDADES = { IFCQUANTITYLENGTH: "IFCLENGTHMEASURE", IFCQUANTITYAREA: "IFCAREAMEASURE", IFCQUANTITYVOLUME: "IFCVOLUMEMEASURE", IFCQUANTITYCOUNT: "IFCCOUNTMEASURE", IFCQUANTITYWEIGHT: "IFCMASSMEASURE", IFCQUANTITYTIME: "IFCTIMEMEASURE" };

  function modelo(bytes) {
    var L = dep("IfcLinear", "./ifclinear.js"), ESQ = dep("IdsEsquema", "./idsesquema.js");
    if (!L || !ESQ) return { ok: false, erro: "falta js/ifclinear.js ou js/idsesquema.js" };
    var b = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    var idx = L.indexar(b), ent = L.leitor(b, idx);
    var cab = "", i; for (i = 0; i < Math.min(b.length, 4000); i++) cab += String.fromCharCode(b[i]);
    var me = /FILE_SCHEMA\s*\(\s*\(\s*'([^']+)'/.exec(cab), esquemaArq = me ? me[1].toUpperCase() : "";
    var esquema = /^IFC4X3/.test(esquemaArq) ? "IFC4X3" : (/^IFC4/.test(esquemaArq) ? "IFC4" : (/^IFC2X3/.test(esquemaArq) ? "IFC2X3" : ""));
    if (!esquema) return { ok: false, erro: "esquema IFC não reconhecido (" + (esquemaArq || "sem FILE_SCHEMA") + ")" };
    var classes = ESQ[esquema];

    var porTipo = {};
    idx.mapa.forEach(function (l, id) {
      var s = "", k, z = Math.min(l.z, l.a + 90);
      for (k = l.a; k < z; k++) s += String.fromCharCode(b[k]);
      var t = /=\s*([A-Za-z0-9_]+)\s*\(/.exec(s);
      if (t) { var T = t[1].toUpperCase(); (porTipo[T] || (porTipo[T] = [])).push(id); }
    });
    function todos(T) { return (porTipo[T] || []).map(function (id) { return ent(id); }).filter(Boolean); }

    function atributos(T) { return atributosDe(classes, T); }
    function ehUm(T, mae) { while (T) { if (T === mae) return true; T = classes[T] && classes[T][0]; } return false; }
    function ref(v) { return v && typeof v === "object" && v.r ? v.r : 0; }
    function refs(v) {
      if (v && typeof v === "object" && v.t) v = v.v;                 /* IfcPropertySetDefinitionSet((#1,#2)) */
      return (Array.isArray(v) ? v : [v]).map(ref).filter(Boolean);
    }
    function str(v) { if (v && typeof v === "object" && v.t) v = v.v; return typeof v === "string" ? decodificar(v) : ""; }

    var objetos = [], porId = {};
    Object.keys(porTipo).forEach(function (T) {
      if (!classes[T] || !ehUm(T, "IFCOBJECTDEFINITION")) return;
      todos(T).forEach(function (e) {
        var o = { id: e.id, classe: T, a: e.a, guid: str(e.a[0]), nome: str(e.a[2]) };
        objetos.push(o); porId[e.id] = o;
      });
    });
    /* qualquer outra entidade (material, pessoa, estilo…): só existe se algum IDS perguntar por ela */
    var outros = {};
    function objeto(T, e) {
      if (porId[e.id]) return porId[e.id];
      if (outros[e.id]) return outros[e.id];
      var o = { id: e.id, classe: T, a: e.a, guid: "", nome: "" };
      if (ehUm(T, "IFCROOT")) o.guid = str(e.a[0]);
      o.nome = str(atributo(o, "Name"));
      return (outros[e.id] = o);
    }
    var mapa2x3 = esquema === "IFC2X3" ? ocorrencias2x3(ESQ) : {};
    /* os nomes pelos quais o IDS pode chamar a peça */
    function nomesClasse(o) {
      var t = esquema === "IFC2X3" && tipoObjeto(o), n = t && t.classe.replace(/TYPE$/, "");
      return n && mapa2x3[n] === o.classe ? [o.classe, n] : [o.classe];
    }
    /* quem pode entrar na especificação: pela classe pedida; sem classe, os objetos do modelo (e, se a pergunta é por
       atributo, tudo que tem esse atributo) */
    function candidatos(facetas) {
      var fe = facetas.filter(function (f) { return f.tipo === "entity"; })[0], fa = facetas.filter(function (f) { return f.tipo === "attribute"; })[0];
      if (!fe && !fa) return objetos;
      var out = [];
      Object.keys(porTipo).forEach(function (T) {
        if (!classes[T]) return;
        var serve = fe ? (bate(fe.nome, T) || Object.keys(mapa2x3).some(function (n) { return mapa2x3[n] === T && bate(fe.nome, n); }))
                       : atributos(T).some(function (a) { return bate(fa.nome, a.n); });
        if (serve) todos(T).forEach(function (e) { out.push(objeto(T, e)); });
      });
      return out.sort(function (x, y) { return x.id - y.id; });
    }
    objetos.sort(function (x, y) { return x.id - y.id; });

    function atributo(o, nome) {
      var lista = atributos(o.classe);
      for (var k = 0; k < lista.length; k++) if (lista[k].n === nome) return o.a[k];
      return undefined;
    }

    /* ---- relações ---- */
    var psetsDe = {}, tipoDe = {}, classifDe = {}, matDe = {}, pais = {};
    function push(m, k, v) { (m[k] || (m[k] = [])).push(v); }
    todos("IFCRELDEFINESBYPROPERTIES").forEach(function (r) { var ps = refs(r.a[5]); refs(r.a[4]).forEach(function (o) { ps.forEach(function (p) { push(psetsDe, o, p); }); }); });
    todos("IFCRELDEFINESBYTYPE").forEach(function (r) { var t = ref(r.a[5]); refs(r.a[4]).forEach(function (o) { tipoDe[o] = t; }); });
    todos("IFCRELASSOCIATESCLASSIFICATION").forEach(function (r) { var c = ref(r.a[5]); refs(r.a[4]).forEach(function (o) { push(classifDe, o, c); }); });
    /* material, perfil e o que mais não tem GlobalId se classificam por outra relação */
    todos("IFCEXTERNALREFERENCERELATIONSHIP").forEach(function (r) { var c = ref(r.a[2]); refs(r.a[3]).forEach(function (o) { push(classifDe, o, c); }); });
    todos("IFCMATERIALCLASSIFICATIONRELATIONSHIP").forEach(function (r) { refs(r.a[0]).forEach(function (c) { push(classifDe, ref(r.a[1]), c); }); });
    todos("IFCRELASSOCIATESMATERIAL").forEach(function (r) { var m = ref(r.a[5]); refs(r.a[4]).forEach(function (o) { push(matDe, o, m); }); });
    /* propriedades de material (e de perfil) não passam por IfcRelDefinesByProperties: apontam direto para ele */
    todos("IFCMATERIALPROPERTIES").concat(todos("IFCPROFILEPROPERTIES")).forEach(function (r) { if (esquema !== "IFC2X3") push(psetsDe, ref(r.a[3]), r.id); });
    todos("IFCEXTENDEDMATERIALPROPERTIES").forEach(function (r) { push(psetsDe, ref(r.a[0]), r.id); });
    function pai(filhoId, paiId, relacao) { if (filhoId && paiId) push(pais, filhoId, { id: paiId, rel: relacao }); }
    ["IFCRELAGGREGATES", "IFCRELNESTS"].forEach(function (R) { todos(R).forEach(function (r) { var p = ref(r.a[4]); refs(r.a[5]).forEach(function (c) { pai(c, p, R); }); }); });
    todos("IFCRELCONTAINEDINSPATIALSTRUCTURE").forEach(function (r) { var p = ref(r.a[5]); refs(r.a[4]).forEach(function (c) { pai(c, p, "IFCRELCONTAINEDINSPATIALSTRUCTURE"); }); });
    ["IFCRELASSIGNSTOGROUP", "IFCRELASSIGNSTOGROUPBYFACTOR"].forEach(function (R) { todos(R).forEach(function (r) { var g = ref(r.a[6]); refs(r.a[4]).forEach(function (c) { pai(c, g, "IFCRELASSIGNSTOGROUP"); }); }); });
    todos("IFCRELVOIDSELEMENT").forEach(function (r) { pai(ref(r.a[5]), ref(r.a[4]), "IFCRELVOIDSELEMENT"); });
    todos("IFCRELFILLSELEMENT").forEach(function (r) { pai(ref(r.a[5]), ref(r.a[4]), "IFCRELFILLSELEMENT"); });

    /* ---- unidades do projeto: fator para o SI ---- */
    function fatorDe(id) {
      var u = ent(id); if (!u) return null;
      if (u.tipo === "IFCSIUNIT") {
        var tipo = txt(u.a[1]).replace(/\./g, ""), pre = u.a[2] ? txt(u.a[2]).replace(/\./g, "") : "", f = pre ? PREFIXOS[pre] : 1;
        if (tipo === "AREAUNIT") f = f * f; else if (tipo === "VOLUMEUNIT") f = f * f * f; else if (tipo === "MASSUNIT") f = f / 1000;   /* o SI da massa é o quilo */
        return { tipo: tipo, fator: f, soma: /DEGREE_CELSIUS/.test(txt(u.a[3])) ? 273.15 : 0, prefixo: pre, nome: txt(u.a[3]).replace(/\./g, ""), si: true };
      }
      if (u.tipo === "IFCCONVERSIONBASEDUNIT" || u.tipo === "IFCCONVERSIONBASEDUNITWITHOFFSET") {
        var m = ent(u.a[3]), base = m && fatorDe(ref(m.a[1])), val = m && m.a[0];
        if (val && typeof val === "object") val = val.v;
        return base ? { tipo: txt(u.a[1]).replace(/\./g, ""), fator: val * base.fator, nome: str(u.a[2]), si: false } : null;
      }
      if (u.tipo === "IFCDERIVEDUNIT") {                 /* kN/m², l/s, W/(m²·K): produto das partes, cada uma no seu expoente */
        var pr = 1, tudo = refs(u.a[0]).every(function (id2) {
          var e = ent(id2), f2 = e && fatorDe(ref(e.a[0]));
          if (f2) pr *= Math.pow(f2.fator, e.a[1]);
          return !!f2;
        });
        return tudo ? { tipo: txt(u.a[1]).replace(/\./g, ""), fator: pr, soma: 0, nome: "", si: false } : null;
      }
      return null;
    }
    var unidades = {};
    todos("IFCPROJECT").forEach(function (p) {
      var ua = ent(p.a[8]);
      if (ua) refs(ua.a[0]).forEach(function (id) { var f = fatorDe(id); if (f && f.tipo) unidades[f.tipo] = f; });
    });
    function paraSI(valor, tipoDado, unidadePropria) {
      if (typeof valor !== "number") return valor;
      return noSI(valor, unidadeDoTipo(tipoDado), unidadePropria);
    }
    function noSI(valor, t, unidadePropria) {
      if (!t || typeof valor !== "number") return valor;
      var u = unidadePropria ? fatorDe(unidadePropria) : unidades[t];
      if (!u || (u.fator === 1 && !u.soma)) return valor;
      /* 4100 mm × 0,001 dá 4,1000000000000005, que reprovaria em "no máximo 4,1" */
      return +(valor * u.fator + (u.soma || 0)).toPrecision(12);
    }

    /* ---- valores e propriedades ---- */
    function valorIfc(v, unidade) {
      var tipo = "";
      if (v && typeof v === "object" && v.t) { tipo = v.t; v = v.v; }
      /* o texto '.T.' de um rótulo não é verdadeiro */
      if (/BOOLEAN|LOGICAL|^$/.test(tipo) && /^\.[TFU]\.$/.test(v)) return { v: v === ".U." ? null : v === ".T.", tipo: tipo };
      if (typeof v === "string") v = decodificar(v);
      return { v: paraSI(v, tipo, unidade), tipo: tipo };
    }
    function propriedade(id) {
      var p = ent(id); if (!p) return null;
      var nome = str(p.a[0]), valores = [], lista = null, faixa = null;
      if (p.tipo === "IFCPROPERTYSINGLEVALUE") lista = [[p.a[2], ref(p.a[3])]];
      else if (p.tipo === "IFCPROPERTYENUMERATEDVALUE") lista = (p.a[2] || []).map(function (v) { return [v, 0]; });
      else if (p.tipo === "IFCPROPERTYLISTVALUE") lista = (p.a[2] || []).map(function (v) { return [v, ref(p.a[3])]; });
      else if (p.tipo === "IFCPROPERTYBOUNDEDVALUE") {
        lista = [p.a[2], p.a[3], p.a[5]].map(function (v) { return [v, ref(p.a[4])]; });
        faixa = lista.map(function (x) { return x[0] === null || x[0] === undefined ? null : valorIfc(x[0], x[1]).v; });        /* [superior, inferior, ajuste] */
      }
      else if (p.tipo === "IFCPROPERTYTABLEVALUE") lista = (p.a[2] || []).map(function (v) { return [v, ref(p.a[5])]; }).concat((p.a[3] || []).map(function (v) { return [v, ref(p.a[6])]; }));
      else if (QUANTIDADES[p.tipo]) lista = [[{ t: QUANTIDADES[p.tipo], v: p.a[3] }, ref(p.a[2])]];
      else return null;
      lista.forEach(function (x) { if (x[0] === null || x[0] === undefined) return; var r = valorIfc(x[0], x[1]); if (r.v !== null && r.v !== "") valores.push(r); });
      return { nome: nome, valores: valores, faixa: faixa, quantidade: !!QUANTIDADES[p.tipo] };
    }
    function conjunto(id) {
      var s = ent(id); if (!s) return null;
      var props = {}, T = s.tipo, itens;
      if (T === "IFCPROPERTYSET") itens = s.a[4];
      else if (T === "IFCELEMENTQUANTITY") itens = s.a[5];
      else if (T === "IFCMATERIALPROPERTIES" || T === "IFCPROFILEPROPERTIES") itens = s.a[2];
      else if (T === "IFCEXTENDEDMATERIALPROPERTIES") itens = s.a[1];
      else if (ehUm(T, "IFCPROPERTYSETDEFINITION")) {
        /* conjunto predefinido (IfcDoorPanelProperties…): os atributos depois dos quatro da raiz são as propriedades */
        atributos(T).forEach(function (a, k) {
          var v = s.a[k]; if (k < 4 || v === null || v === undefined || typeof v === "object" && !v.t) return;
          var r = a.l === "?" && !/BOOLEAN|LOGICAL/.test(a.t) && /^\..+\.$/.test(v) ? { v: v.slice(1, -1), tipo: a.t } : valorIfc({ t: a.t || "", v: v });
          if (r.v !== null && r.v !== "") props[a.n] = { nome: a.n, valores: [r], faixa: null, quantidade: false };
        });
      } else return null;
      refs(itens).forEach(function (i) { var p = propriedade(i); if (p) props[p.nome] = p; });
      return { nome: str(T === "IFCMATERIALPROPERTIES" || T === "IFCPROFILEPROPERTIES" ? s.a[0] : (T === "IFCEXTENDEDMATERIALPROPERTIES" ? s.a[3] : s.a[2])), props: props };
    }
    function tipoObjeto(o) { return tipoDe[o.id] ? porId[tipoDe[o.id]] : null; }
    function propriedades(o) {
      if (o.psets) return o.psets;
      var out = {};
      function junta(id) {
        var c = conjunto(id); if (!c) return;
        var d = out[c.nome] || (out[c.nome] = {});
        Object.keys(c.props).forEach(function (k) { d[k] = c.props[k]; });
      }
      var t = tipoObjeto(o);
      if (t) refs(atributo(t, "HasPropertySets")).forEach(junta);       /* o do tipo primeiro: o da peça sobrescreve */
      if (ehUm(o.classe, "IFCTYPEOBJECT")) refs(atributo(o, "HasPropertySets")).forEach(junta);
      (psetsDe[o.id] || []).forEach(junta);
      o.psets = out;
      return out;
    }

    /* Os valores pelos quais o tipo predefinido da peça atende. ⚠ O DO TIPO VEM PRIMEIRO (regra do IDS); só quando ele não
       diz nada vale o da peça. USERDEFINED atende como "USERDEFINED" e como o nome escrito por quem modelou. */
    function predefinido(o) {
      function ler(x) {
        if (!x) return [];
        var p = atributo(x, "PredefinedType"), s = p ? txt(p).replace(/^\.|\.$/g, "") : "";
        if (s !== "USERDEFINED") return s ? [s] : [];
        var nome = ["ElementType", "ProcessType", "ResourceType", "ObjectType"].map(function (n) { return str(atributo(x, n)); }).filter(Boolean)[0];
        return nome ? [nome, s] : [s];
      }
      var doTipo = ler(tipoObjeto(o));
      if (doTipo.length && doTipo[0] !== "NOTDEFINED") return doTipo;
      var meu = ler(o);
      return meu.length ? meu : doTipo;
    }

    function classificacoes(o) {
      var t = tipoObjeto(o), minhas = (classifDe[o.id] || []).map(ler);
      if (!t) return minhas;
      /* a do TIPO vale, menos nos sistemas em que a própria peça já tem a dela */
      return minhas.concat((classifDe[t.id] || []).map(ler).filter(function (x) { return !minhas.some(function (y) { return y.sistema === x.sistema; }); }));
      function ler(id) {
        var c = ent(id), codigos = [], sistema = "", voltas = 0;
        while (c && c.tipo === "IFCCLASSIFICATIONREFERENCE" && voltas++ < 20) {
          var cod = str(c.a[1]); if (cod) codigos.push(cod);
          c = ent(c.a[3]);
        }
        if (c && c.tipo === "IFCCLASSIFICATION") sistema = str(c.a[3]);
        return { sistema: sistema, codigos: codigos };
      }
    }

    function materiais(o) {
      var t = tipoObjeto(o), ids = matDe[o.id] || (t && matDe[t.id]);
      if (!ids) return null;
      var nomes = [], visto = {};
      function add(v) { var s = str(v); if (s) nomes.push(s); }
      ids.forEach(function anda(i) {
        var m = ent(i); if (!m || visto[i]) return; visto[i] = true;
        if (m.tipo === "IFCMATERIAL") { add(m.a[0]); add(m.a[2]); }
        else if (m.tipo === "IFCMATERIALLIST") refs(m.a[0]).forEach(anda);
        else if (m.tipo === "IFCMATERIALLAYERSETUSAGE" || m.tipo === "IFCMATERIALPROFILESETUSAGE" || m.tipo === "IFCMATERIALPROFILESETUSAGETAPERING") anda(ref(m.a[0]));
        else if (m.tipo === "IFCMATERIALLAYERSET") { add(m.a[1]); refs(m.a[0]).forEach(anda); }
        else if (m.tipo === "IFCMATERIALPROFILESET") { add(m.a[0]); refs(m.a[2]).forEach(anda); }
        else if (m.tipo === "IFCMATERIALCONSTITUENTSET") { add(m.a[0]); refs(m.a[2]).forEach(anda); }
        else if (m.tipo === "IFCMATERIALLAYER") { add(m.a[3]); add(m.a[5]); anda(ref(m.a[0])); }
        else if (m.tipo === "IFCMATERIALPROFILE") { add(m.a[0]); add(m.a[5]); anda(ref(m.a[2])); }
        else if (m.tipo === "IFCMATERIALCONSTITUENT") { add(m.a[0]); add(m.a[4]); anda(ref(m.a[2])); }
      });
      return nomes;
    }

    return {
      ok: true, esquema: esquema, esquemaArquivo: esquemaArq, objetos: objetos, porId: porId, ent: ent, todos: todos, porTipo: porTipo,
      atributo: atributo, atributos: atributos, ehUm: ehUm, str: str, ref: ref, refs: refs, valorIfc: valorIfc, noSI: noSI, unidades: unidades, nomesClasse: nomesClasse, candidatos: candidatos,
      propriedades: propriedades, predefinido: predefinido, classificacoes: classificacoes, materiais: materiais, pais: pais, tipoObjeto: tipoObjeto
    };
  }

  /* ---------------------------------------------------------------
   * FACETAS: cada uma responde "vale para este objeto?" e, se não, por quê
   * ------------------------------------------------------------- */
  function nomesDe(v, chaves) { return chaves.filter(function (k) { return bate(v, k); }); }

  /* lista, tabela, enumeração e faixa (tabela da norma, property-facet.md): valor fixo = basta um dos escritos; intervalo = TODOS têm de
     caber, e a faixa aberta de um lado (só o mínimo, por exemplo) não garante o lado que falta */
  function atendeValor(v, vs, faixa) {
    if (temFaixa(v)) {
      if (faixa && ((/max/.test(Object.keys(v.limites).join()) && faixa[0] === null) || (/min/.test(Object.keys(v.limites).join()) && faixa[1] === null))) return false;
      return vs.every(function (x) { return bate(v, x.v); });
    }
    return vs.some(function (x) { return bate(v, x.v); });
  }

  function avaliar(M, o, f) {
    var opcional = f.cardinalidade === "optional";
    if (f.tipo === "entity") {
      if (!M.nomesClasse(o).some(function (n) { return bate(f.nome, n); })) return { ok: false, motivo: "a classe é " + o.classe + ", não " + descreverValor(f.nome) };
      if (f.predefinido && !M.predefinido(o).some(function (p) { return bate(f.predefinido, p); })) return { ok: false, motivo: "o PredefinedType é \"" + (M.predefinido(o)[0] || "vazio") + "\", pede-se " + descreverValor(f.predefinido) };
      return { ok: true };
    }
    if (f.tipo === "attribute") {
      var valores = [], vazios = 0;
      M.atributos(o.classe).forEach(function (a, k) {
        if (!bate(f.nome, a.n)) return;
        var v = o.a[k];
        if (v === null || v === undefined) return;
        if (v === "" || (Array.isArray(v) && !v.length) || (a.l === "l" && v === ".U.")) { vazios++; return; }
        if (typeof v === "object" && !v.t) { valores.push({ nome: a.n, v: null, ref: true }); return; }
        if (a.l === "e") v = txt(v).replace(/^\.|\.$/g, "");
        else if (a.l === "s") v = M.str(v);
        else { v = M.valorIfc(v).v; if (a.u) v = M.noSI(v, a.u); }
        if (v === null || v === "") { vazios++; return; }
        valores.push({ nome: a.n, v: v });
      });
      var oque = "o atributo " + (f.nome && f.nome.simples !== undefined ? f.nome.simples : descreverValor(f.nome));
      /* opcional é "pode não ter": o atributo VAZIO ('') existe e não traz o valor pedido, então reprova (caso oficial) */
      if (!valores.length) return { ok: opcional && !vazios, ausente: true, existe: vazios > 0, motivo: oque + (vazios ? " está vazio" : " não está preenchido") };
      if (f.valor) {
        var mal = valores.filter(function (x) { return x.ref || !bate(f.valor, x.v); });
        if (mal.length) return { ok: false, motivo: oque + " é \"" + txt(mal[0].v) + "\", pede-se " + descreverValor(f.valor) };
      }
      return { ok: true, valor: txt(valores[0].v) };
    }
    if (f.tipo === "property") {
      var ps = M.propriedades(o), conj = nomesDe(f.conjunto, Object.keys(ps)), existe = false;
      var rotulo = "a propriedade " + (f.nome && f.nome.simples !== undefined ? f.nome.simples : descreverValor(f.nome)) + " do conjunto " + (f.conjunto && f.conjunto.simples !== undefined ? f.conjunto.simples : descreverValor(f.conjunto));
      if (!conj.length) return { ok: opcional, ausente: true, motivo: "falta o conjunto " + (f.conjunto && f.conjunto.simples !== undefined ? f.conjunto.simples : descreverValor(f.conjunto)) };
      conj.forEach(function (c) { if (nomesDe(f.nome, Object.keys(ps[c])).length) existe = true; });
      for (var c = 0; c < conj.length; c++) {
        var props = ps[conj[c]], achadas = nomesDe(f.nome, Object.keys(props)).map(function (k) { return props[k]; }).filter(function (p) { return p.valores.length; });
        if (!achadas.length) { if (opcional) continue; return { ok: false, ausente: true, existe: existe, motivo: "falta " + rotulo }; }
        for (var i = 0; i < achadas.length; i++) {
          /* a propriedade em tabela mistura tipos (rótulo → comprimento): valem os valores do tipo pedido */
          var p = achadas[i], vs = f.dado ? p.valores.filter(function (x) { return !x.tipo || x.tipo === f.dado; }) : p.valores;
          if (!vs.length) return { ok: false, existe: existe, motivo: rotulo + " está como " + p.valores[0].tipo + ", pede-se " + f.dado };
          if (f.valor && !atendeValor(f.valor, vs, p.faixa)) return { ok: false, existe: existe, motivo: rotulo + " vale \"" + vs.map(function (x) { return x.v; }).join(", ") + "\", pede-se " + descreverValor(f.valor) };
        }
      }
      return { ok: true, valor: "" };
    }
    if (f.tipo === "classification") {
      var cl = M.classificacoes(o);
      if (!cl.length) return { ok: opcional, ausente: true, motivo: "sem classificação" + (f.sistema ? " do sistema " + descreverValor(f.sistema) : "") };
      var doSistema = f.sistema ? cl.filter(function (x) { return bate(f.sistema, x.sistema); }) : cl;
      /* opcional e classificado só em OUTRO sistema: nada a conferir. Sistema sem nome não prova que é outro: reprova. */
      if (!doSistema.length) return { ok: opcional && cl.every(function (x) { return x.sistema; }), motivo: "classificado em \"" + cl.map(function (x) { return x.sistema; }).join(", ") + "\", pede-se o sistema " + descreverValor(f.sistema) };
      if (f.valor && !doSistema.some(function (x) { return x.codigos.some(function (k) { return bate(f.valor, k); }); })) return { ok: false, motivo: "o código de classificação não é " + descreverValor(f.valor) };
      return { ok: true };
    }
    if (f.tipo === "material") {
      var ms = M.materiais(o);
      if (ms === null) return { ok: opcional, ausente: true, motivo: "sem material" };
      if (f.valor && !ms.some(function (n) { return bate(f.valor, n); })) return { ok: false, motivo: "o material é \"" + (ms.join(", ") || "sem nome") + "\", pede-se " + descreverValor(f.valor) };
      return { ok: true };
    }
    if (f.tipo === "partOf") {
      var rels = f.relacao ? f.relacao.split(/\s+/) : null;
      function ancestrais(id, visto, saida) {
        (M.pais[id] || []).forEach(function (p) {
          if (rels && rels.indexOf(p.rel) < 0) {
            /* a peça dentro de um conjunto montado também está no pavimento do conjunto */
            if (!(rels.indexOf("IFCRELCONTAINEDINSPATIALSTRUCTURE") >= 0 && p.rel === "IFCRELAGGREGATES")) return;
            (M.pais[p.id] || []).forEach(function (q) { if (q.rel === "IFCRELCONTAINEDINSPATIALSTRUCTURE" && M.porId[q.id]) saida.push(M.porId[q.id]); });
            return;
          }
          if (visto[p.id]) return; visto[p.id] = true;
          if (M.porId[p.id]) saida.push(M.porId[p.id]);
          if (!rels || /AGGREGATES|NESTS|GROUP|VOIDS|FILLS/.test(p.rel)) ancestrais(p.id, visto, saida);
        });
        return saida;
      }
      var anc = ancestrais(o.id, {}, []);
      var quero = f.entidade ? "um " + descreverValor(f.entidade.nome) : "um conjunto";
      if (!anc.length) return { ok: opcional, ausente: true, motivo: "não faz parte de " + quero };
      if (f.entidade && !anc.some(function (a) { return avaliar(M, a, f.entidade).ok; })) return { ok: false, motivo: "não faz parte de " + quero };
      return { ok: true };
    }
    return { ok: false, motivo: "faceta não suportada: " + f.tipo };
  }

  /* requisito com cardinalidade: proibido = não pode bater */
  function requisito(M, o, f) {
    if (f.cardinalidade === "prohibited") {
      var r = avaliar(M, o, { tipo: f.tipo, nome: f.nome, valor: f.valor, conjunto: f.conjunto, dado: f.dado, sistema: f.sistema, relacao: f.relacao, entidade: f.entidade, predefinido: f.predefinido, cardinalidade: "required" });
      /* proibido sem valor = não pode existir, "nem vazio" */
      return r.ok || (!f.valor && r.existe) ? { ok: false, motivo: "tem " + descreverFaceta(f) + ", que é proibido" } : { ok: true };
    }
    return avaliar(M, o, f);
  }
  function descreverFaceta(f) {
    var d = function (v) { return v ? (v.simples !== undefined ? v.simples : descreverValor(v)) : ""; };
    if (f.tipo === "entity") return "classe " + d(f.nome) + (f.predefinido ? " (" + d(f.predefinido) + ")" : "");
    if (f.tipo === "attribute") return "atributo " + d(f.nome) + (f.valor ? " = " + d(f.valor) : "");
    if (f.tipo === "property") return "propriedade " + d(f.conjunto) + "." + d(f.nome) + (f.valor ? " = " + d(f.valor) : "");
    if (f.tipo === "classification") return "classificação" + (f.sistema ? " " + d(f.sistema) : "") + (f.valor ? " = " + d(f.valor) : "");
    if (f.tipo === "material") return "material" + (f.valor ? " " + d(f.valor) : "");
    if (f.tipo === "partOf") return "parte de " + (f.entidade ? d(f.entidade.nome) : "um conjunto");
    return f.tipo;
  }

  function falha(o, motivos) { return { id: o.id, guid: o.guid, classe: o.classe, nome: o.nome, motivos: motivos }; }

  /* M = modelo(bytes); I = lerIds(xml) */
  function conferir(M, I) {
    var specs = I.specs.map(function (s) {
      var r = { nome: s.nome, descricao: s.descricao, instrucoes: s.instrucoes, aplicaveis: 0, falhas: [], status: "ok", motivo: "" };
      /* ⚠ A VERSÃO DO IFC NO IDS É INFORMAÇÃO, NÃO FILTRO (caso oficial): pular a especificação deixava requisito sem conferir */
      var nota = s.versoes.length && s.versoes.map(chaveEsquema).indexOf(M.esquema) < 0 ? "escrita para " + s.versoes.join(", ") + ", conferida neste arquivo " + M.esquemaArquivo : "";
      var erros = s.aplicabilidade.concat(s.requisitos).map(function (f) { return f.erro; }).filter(Boolean);
      if (!s.aplicabilidade.length) erros.push("sem aplicabilidade");
      if (erros.length) { r.status = "nao-conferida"; r.motivo = erros.join("; "); return r; }
      var alvos = M.candidatos(s.aplicabilidade).filter(function (o) { return s.aplicabilidade.every(function (f) { return avaliar(M, o, f).ok; }); });
      r.aplicaveis = alvos.length;
      alvos.forEach(function (o) {
        /* proibida: a existência da peça já é a falta, e os requisitos não contam */
        var motivos = s.uso === "proibida" ? ["esta peça não pode existir no modelo"] : s.requisitos.map(function (f) { return requisito(M, o, f); }).filter(function (x) { return !x.ok; }).map(function (x) { return x.motivo; });
        if (motivos.length) r.falhas.push(falha(o, motivos));
      });
      if (s.uso === "obrigatoria" && !alvos.length) { r.status = "falhou"; r.motivo = "o modelo não tem nenhuma peça desta especificação, e ela é obrigatória"; }
      else if (!alvos.length && s.uso !== "proibida") { r.vazia = true; r.motivo = "nenhuma peça deste modelo entra nesta especificação"; }   /* pela norma está atendida, mas a tela não conta como conferida */
      if (r.falhas.length) r.status = "falhou";
      if (nota) r.motivo = r.motivo ? nota + "; " + r.motivo : nota;
      return r;
    });
    return { titulo: I.titulo, specs: specs, resumo: resumir(specs) };
  }

  function resumir(specs) {
    var r = { total: specs.length, ok: 0, vazias: 0, falhou: 0, naoConferida: 0, atencao: 0, pecas: 0 }, guids = {};
    specs.forEach(function (s) {
      if (s.vazia) r.vazias++; else if (s.status === "ok") r.ok++; else if (s.status === "falhou") r.falhou++; else if (s.status === "atencao") r.atencao++; else r.naoConferida++;
      s.falhas.forEach(function (f) { guids[f.guid || f.id] = true; });
    });
    r.pecas = Object.keys(guids).length;
    return r;
  }

  /* ---------------------------------------------------------------
   * ANEXO NACIONAL BIM — requisitos de modelo que um programa consegue ver
   * ⚠ CONSULTA PÚBLICA (versão 1, novembro/2026), SEM VALOR NORMATIVO. A tela
   * repete isto. O que depende do Termo de Referência, da ficha de aplicabilidade
   * ou de julgamento de pessoa fica de fora e é listado em NAO_CONFERIDOS.
   * ------------------------------------------------------------- */
  var ANEXO_TITULO = "Anexo Nacional BIM — requisitos de modelo (consulta pública, nov/2026, sem valor normativo)";
  var NAO_CONFERIDOS = ["RQ-6.02 (validade contra o esquema: use o validador da buildingSMART)", "RQ-6.03 (um arquivo por disciplina)",
    "RQ-6.05, 6.07, 6.08 (entrega, identificação igual entre arquivos, nome do arquivo)", "RQ-6.10 e 6.11 na parte de nomes e do catálogo do programa",
    "RQ-6.13, 6.14, 6.16 (tabela de classificação, GlobalId entre revisões, matriz de propriedades)", "RQ-6.18 e 6.20 (origem comum e conteúdo duplicado: coordenação geométrica)"];

  function anexo(M, opts) {
    opts = opts || {};
    var specs = [];
    function spec(rq, nome) { var s = { nome: rq + " · " + nome, descricao: "", instrucoes: "", aplicaveis: 0, falhas: [], status: "ok", motivo: "" }; specs.push(s); return s; }
    function cada(s, lista, fn) {
      s.aplicaveis += lista.length;
      lista.forEach(function (o) { var m = fn(o).filter(Boolean); if (m.length) s.falhas.push(falha(o, m)); });
      if (s.falhas.length) s.status = "falhou";
    }
    function reprova(s, motivo) { s.status = "falhou"; s.motivo = s.motivo ? s.motivo + "; " + motivo : motivo; }
    function de(mae) { return M.objetos.filter(function (o) { return M.ehUm(o.classe, mae); }); }
    function cheio(o, a) { var v = M.atributo(o, a); return !(v === null || v === undefined || v === ""); }
    /* elemento FÍSICO: vão, furo e elemento virtual não são peça de obra */
    var fisicos = de("IFCELEMENT").filter(function (o) { return !M.ehUm(o.classe, "IFCFEATUREELEMENT") && o.classe !== "IFCVIRTUALELEMENT"; });
    var projetos = de("IFCPROJECT"), terrenos = de("IFCSITE"), edificios = de("IFCBUILDING"), pavimentos = de("IFCBUILDINGSTOREY"), ambientes = de("IFCSPACE");
    var infra = !edificios.length && M.objetos.some(function (o) { return M.ehUm(o.classe, "IFCFACILITY"); });
    var s;

    s = spec("RQ-6.01", "IFC no esquema IFC4 ou IFC4X3_ADD2");
    s.aplicaveis = 1;
    if (!/^(IFC4|IFC4X3|IFC4X3_ADD2)$/.test(M.esquemaArquivo)) reprova(s, "o arquivo é " + M.esquemaArquivo);

    s = spec("RQ-6.06", "Identificação no projeto, no terreno e na edificação");
    cada(s, projetos, function (o) { return [!cheio(o, "Name") && "IfcProject sem nome", !cheio(o, "LongName") && "IfcProject sem nome longo (LongName)", !cheio(o, "Phase") && "IfcProject sem fase (Phase)"]; });
    cada(s, terrenos, function (o) { return [!M.ref(M.atributo(o, "SiteAddress")) && "IfcSite sem endereço (SiteAddress)"]; });
    cada(s, edificios, function (o) { return [!cheio(o, "Name") && "IfcBuilding sem nome"]; });
    if (!terrenos.length) reprova(s, "o modelo não tem IfcSite");
    s.descricao = "O uso da edificação, os atores e os documentos contratuais não são conferidos.";

    s = spec("RQ-6.09", "Estrutura espacial e peça contida em um pavimento");
    if (infra) { s.status = "nao-conferida"; s.motivo = "o requisito descreve edificação (Project, Site, Building, Storey); este modelo é de infraestrutura"; }
    else {
      s.aplicaveis = 0;
      if (!terrenos.length) reprova(s, "falta IfcSite");
      if (!edificios.length) reprova(s, "falta IfcBuilding");
      if (!pavimentos.length) reprova(s, "falta IfcBuildingStorey");
      var noPavimento = function (id, visto) {
        if (visto[id]) return false; visto[id] = true;
        return (M.pais[id] || []).some(function (p) {
          var x = M.porId[p.id];
          if (x && x.classe === "IFCBUILDINGSTOREY" && p.rel !== "IFCRELASSIGNSTOGROUP") return true;
          return p.rel !== "IFCRELASSIGNSTOGROUP" && noPavimento(p.id, visto);
        });
      };
      cada(s, fisicos, function (o) { return [!noPavimento(o.id, {}) && "não está contida em um pavimento"]; });
    }

    s = spec("RQ-6.10", "Pavimentos com nome e cota (Elevation)");
    if (infra) { s.status = "nao-conferida"; s.motivo = "modelo de infraestrutura"; }
    else cada(s, pavimentos, function (o) { return [!cheio(o, "Name") && "pavimento sem nome", !cheio(o, "Elevation") && "pavimento sem cota (Elevation)"]; });

    s = spec("RQ-6.11", "Ambientes (IfcSpace) com identificador e denominação");
    cada(s, ambientes, function (o) { return [!cheio(o, "Name") && "ambiente sem identificador (Name)", !cheio(o, "LongName") && "ambiente sem denominação (LongName)"]; });
    if (!ambientes.length) { s.status = "atencao"; s.motivo = "o modelo não tem ambientes (IfcSpace)"; }

    s = spec("RQ-6.12", "Classificação em elementos, ambientes e edificações");
    cada(s, fisicos.concat(ambientes, edificios), function (o) { return [!M.classificacoes(o).length && "sem classificação"]; });

    if (opts.eap) {
      s = spec("RQ-6.15", "Propriedade CodigoEAP em cada elemento físico");
      cada(s, fisicos, function (o) {
        var ps = M.propriedades(o);
        return [!Object.keys(ps).some(function (k) { return ps[k].CodigoEAP && ps[k].CodigoEAP.valores.length; }) && "sem a propriedade CodigoEAP"];
      });
    }

    s = spec("RQ-6.17", "Unidades do SI declaradas (metro ou milímetro, m², m³)");
    s.aplicaveis = 1;
    var u = M.unidades, L = u.LENGTHUNIT, A = u.AREAUNIT, V = u.VOLUMEUNIT;
    if (!L || !L.si || (L.prefixo && L.prefixo !== "MILLI")) reprova(s, "comprimento deve ser metro ou milímetro");
    if (!A || !A.si || A.prefixo) reprova(s, "área deve ser declarada em m²");
    if (!V || !V.si || V.prefixo) reprova(s, "volume deve ser declarado em m³");

    s = spec("RQ-6.19", "Coordenadas: latitude, longitude, cota e projeção em SIRGAS 2000");
    cada(s, terrenos, function (o) { return [!cheio(o, "RefLatitude") && "IfcSite sem latitude", !cheio(o, "RefLongitude") && "IfcSite sem longitude", !cheio(o, "RefElevation") && "IfcSite sem cota de referência"]; });
    if (!terrenos.length) reprova(s, "o modelo não tem IfcSite");
    if (M.esquema !== "IFC2X3") {
      var crs = M.todos("IFCPROJECTEDCRS")[0], conv = M.todos("IFCMAPCONVERSION")[0];
      if (!crs || !conv) reprova(s, "falta IfcMapConversion com IfcProjectedCRS");
      else {
        var cod = +((/(\d{4,5})\s*$/.exec(M.str(crs.a[0])) || [])[1] || 0);
        /* EPSG das zonas UTM do SIRGAS 2000 */
        if (!(cod >= 31965 && cod <= 31985) && cod !== 6210 && cod !== 6211) reprova(s, "a projeção \"" + M.str(crs.a[0]) + "\" não é uma zona UTM do SIRGAS 2000");
      }
    }

    s = spec("RQ-6.21", "Elemento genérico só quando justificado");
    var genericos = M.objetos.filter(function (o) { return o.classe === "IFCBUILDINGELEMENTPROXY" || o.classe === "IFCBUILTELEMENT"; });
    cada(s, genericos, function () { return ["elemento genérico: justificar e listar no Plano de Execução BIM"]; });
    if (s.falhas.length) s.status = "atencao";

    return { titulo: ANEXO_TITULO, specs: specs, resumo: resumir(specs), naoConferidos: NAO_CONFERIDOS };
  }

  /* relatório em planilha (CSV com ';', que o Excel em português abre direto) */
  function csv(res) {
    function c(v) { v = txt(v); if (/^[=+\-@\t]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; }
    var L = [["Especificação", "Situação", "Classe", "Peça", "GlobalId", "O que falta"].map(c).join(";")];
    var SIT = { ok: "atendida", falhou: "não atendida", atencao: "atenção", "nao-conferida": "não conferida" };
    res.specs.forEach(function (s) {
      if (!s.falhas.length) { L.push([s.nome, s.vazia ? "nada a conferir" : SIT[s.status], "", "", "", s.motivo].map(c).join(";")); return; }
      s.falhas.forEach(function (f) { L.push([s.nome, SIT[s.status], f.classe, f.nome, f.guid, f.motivos.join(" | ")].map(c).join(";")); });
    });
    return "\uFEFF" + L.join("\r\n") + "\r\n";
  }

  var Ids = { lerIds: lerIds, lerXml: lerXml, modelo: modelo, conferir: conferir, anexo: anexo, csv: csv, bate: bate, lerValor: lerValor, ANEXO_TITULO: ANEXO_TITULO };
  global.Ids = Ids;
  if (typeof module !== "undefined" && module.exports) module.exports = Ids;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
