/* =====================================================================
 * bimbcf.js — BCF 2.1: LEVAR O APONTAMENTO DE VOLTA A QUEM PROJETA (D11)
 *
 * O QUE ESTE ARQUIVO RESOLVE
 * O modelo do cliente vem de um projetista que usa Revit, Navisworks ou
 * Solibri. Sem BCF, tudo que o coordenador acha no OrçaPRO morre aqui: vira
 * print no WhatsApp, e o projetista tem de reencontrar a peça na mão. BCF é o
 * formato que a indústria usa para esse vaivém, e o casamento dele é por
 * `IfcGuid` — o que só funciona por causa do B0.
 *
 * ─────────────────────────────────────────────────────────────────────
 * ⚠ VALIDAÇÃO DE INTEROPERABILIDADE: PENDENTE, E DECLARADA
 *
 * A especificação é explícita: "não afirmar conformidade com a 2.1 sem ter
 * aberto o arquivo gerado em outra ferramenta. Registrar como pendência de
 * validação até que isso seja feito."
 *
 * O que está provado (27/12/2026): o que sai daqui passa no esquema XSD oficial
 * da 2.1, e os arquivos de teste oficiais da buildingSMART (2.0, 2.1 e 3.0)
 * entram com tópicos, comentários, câmeras e peças certos — a leitura das três
 * versões é por nome de elemento, a gravação é sempre 2.1. O que NÃO está
 * provado é que os programas comerciais abrem o nosso. Até alguém abrir, isto
 * é experimental — e a interface tem de dizer isso.
 *
 * ─────────────────────────────────────────────────────────────────────
 * ⚠ SEM BIBLIOTECA DE ZIP, E POR QUÊ ISSO É SEGURO
 *
 * O produto não vendoriza JSZip nem pako. Escrever é o caso fácil: entradas
 * STORED (sem compressão) formam um ZIP perfeitamente válido, que qualquer
 * ferramenta abre — troca-se tamanho por não depender de nada. Ler o arquivo
 * de terceiro precisa de inflate, e por isso ele é INJETADO: o navegador
 * entrega `DecompressionStream('deflate-raw')` de graça e o gate usa o `zlib`
 * do Node. Assim o motor continua puro e testável fora do navegador.
 * ===================================================================== */
(function (global) {
  "use strict";

  var VERSAO_BCF = "2.1";

  function txt(s) { return String(s == null ? "" : s); }
  function num(x) { var n = +x; return isFinite(n) ? n : 0; }

  /* ---------------------------------------------------------------
   * bytes e texto (UTF-8), sem depender de TextEncoder
   * ------------------------------------------------------------- */
  function paraBytes(s) {
    s = txt(s);
    var out = [], i, c;
    for (i = 0; i < s.length; i++) {
      c = s.charCodeAt(i);
      if (c < 0x80) out.push(c);
      else if (c < 0x800) { out.push(0xc0 | (c >> 6), 0x80 | (c & 63)); }
      else if (c >= 0xd800 && c <= 0xdbff && i + 1 < s.length) {
        var c2 = s.charCodeAt(i + 1);
        var u = 0x10000 + ((c - 0xd800) << 10) + (c2 - 0xdc00); i++;
        out.push(0xf0 | (u >> 18), 0x80 | ((u >> 12) & 63), 0x80 | ((u >> 6) & 63), 0x80 | (u & 63));
      } else { out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63)); }
    }
    return new Uint8Array(out);
  }
  function deBytes(b) {
    var s = "", i = 0, c;
    while (i < b.length) {
      c = b[i++];
      if (c < 0x80) s += String.fromCharCode(c);
      else if (c < 0xe0) s += String.fromCharCode(((c & 31) << 6) | (b[i++] & 63));
      else if (c < 0xf0) s += String.fromCharCode(((c & 15) << 12) | ((b[i++] & 63) << 6) | (b[i++] & 63));
      else {
        var u = ((c & 7) << 18) | ((b[i++] & 63) << 12) | ((b[i++] & 63) << 6) | (b[i++] & 63);
        u -= 0x10000;
        s += String.fromCharCode(0xd800 + (u >> 10), 0xdc00 + (u & 1023));
      }
    }
    return s;
  }

  /* CRC-32 (tabela gerada uma vez) — o ZIP exige, e um CRC errado faz a
     ferramenta do outro lado recusar o arquivo inteiro sem dizer por quê */
  var _crcTab = null;
  function crcTab() {
    if (_crcTab) return _crcTab;
    _crcTab = new Uint32Array(256);
    for (var n = 0; n < 256; n++) {
      var c = n;
      for (var k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
      _crcTab[n] = c >>> 0;
    }
    return _crcTab;
  }
  function crc32(b) {
    var t = crcTab(), c = 0xffffffff;
    for (var i = 0; i < b.length; i++) c = t[(c ^ b[i]) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  }

  /* ---------------------------------------------------------------
   * ZIP — escrita (STORED) e leitura (STORED + DEFLATE injetado)
   * ------------------------------------------------------------- */
  function u16(a, p, v) { a[p] = v & 255; a[p + 1] = (v >> 8) & 255; }
  function u32(a, p, v) { a[p] = v & 255; a[p + 1] = (v >>> 8) & 255; a[p + 2] = (v >>> 16) & 255; a[p + 3] = (v >>> 24) & 255; }
  function r16(a, p) { return a[p] | (a[p + 1] << 8); }
  function r32(a, p) { return (a[p] | (a[p + 1] << 8) | (a[p + 2] << 16) | (a[p + 3] << 24)) >>> 0; }

  function zipEscrever(arquivos) {
    var itens = [], total = 0, cdTam = 0;
    Object.keys(arquivos || {}).sort().forEach(function (nome) {
      var v = arquivos[nome];
      var dados = (v instanceof Uint8Array) ? v : paraBytes(v);
      var nb = paraBytes(nome);
      itens.push({ nome: nb, dados: dados, crc: crc32(dados), off: 0 });
      total += 30 + nb.length + dados.length;
      cdTam += 46 + nb.length;
    });
    var out = new Uint8Array(total + cdTam + 22), p = 0;
    itens.forEach(function (it) {
      it.off = p;
      u32(out, p, 0x04034b50); u16(out, p + 4, 20);
      /* 0x0800: o nome vai em UTF-8. Sem isto, "Térreo.png" chega torto do
         outro lado — e nome de arquivo torto é o tipo de coisa que faz a
         ferramenta do projetista recusar o pacote. */
      u16(out, p + 6, 0x0800); u16(out, p + 8, 0);
      u16(out, p + 10, 0); u16(out, p + 12, 0);
      u32(out, p + 14, it.crc); u32(out, p + 18, it.dados.length); u32(out, p + 22, it.dados.length);
      u16(out, p + 26, it.nome.length); u16(out, p + 28, 0);
      p += 30;
      out.set(it.nome, p); p += it.nome.length;
      out.set(it.dados, p); p += it.dados.length;
    });
    var cdIni = p;
    itens.forEach(function (it) {
      u32(out, p, 0x02014b50); u16(out, p + 4, 20); u16(out, p + 6, 20);
      u16(out, p + 8, 0x0800); u16(out, p + 10, 0);
      u16(out, p + 12, 0); u16(out, p + 14, 0);
      u32(out, p + 16, it.crc); u32(out, p + 20, it.dados.length); u32(out, p + 24, it.dados.length);
      u16(out, p + 28, it.nome.length); u16(out, p + 30, 0); u16(out, p + 32, 0);
      u16(out, p + 34, 0); u16(out, p + 36, 0); u32(out, p + 38, 0);
      u32(out, p + 42, it.off);
      p += 46;
      out.set(it.nome, p); p += it.nome.length;
    });
    u32(out, p, 0x06054b50); u16(out, p + 4, 0); u16(out, p + 6, 0);
    u16(out, p + 8, itens.length); u16(out, p + 10, itens.length);
    u32(out, p + 12, p - cdIni); u32(out, p + 16, cdIni); u16(out, p + 20, 0);
    return out;
  }

  /* `inflar(bytes)` pode devolver Uint8Array ou Promise dela. Sem ele, entrada
     comprimida vira erro DECLARADO — nunca conteúdo pela metade. */
  function zipLer(bytes, opts) {
    opts = opts || {};
    var b = (bytes instanceof Uint8Array) ? bytes : new Uint8Array(bytes || []);
    var fim = -1;
    for (var i = b.length - 22; i >= 0 && i > b.length - 66000; i--) {
      if (r32(b, i) === 0x06054b50) { fim = i; break; }
    }
    if (fim < 0) return Promise.reject(new Error("não é um arquivo .bcfzip válido (falta o índice do ZIP)"));
    var n = r16(b, fim + 10), cdIni = r32(b, fim + 16);
    var entradas = [], p = cdIni;
    for (var k = 0; k < n; k++) {
      if (r32(b, p) !== 0x02014b50) return Promise.reject(new Error("índice do ZIP corrompido"));
      var metodo = r16(b, p + 10), csize = r32(b, p + 20), usize = r32(b, p + 24);
      var nlen = r16(b, p + 28), elen = r16(b, p + 30), clen = r16(b, p + 32), off = r32(b, p + 42);
      var nome = deBytes(b.subarray(p + 46, p + 46 + nlen));
      entradas.push({ nome: nome, metodo: metodo, csize: csize, usize: usize, off: off });
      p += 46 + nlen + elen + clen;
    }
    var saida = {}, seq = Promise.resolve();
    entradas.forEach(function (e) {
      seq = seq.then(function () {
        if (r32(b, e.off) !== 0x04034b50) throw new Error("entrada corrompida: " + e.nome);
        var nl = r16(b, e.off + 26), el = r16(b, e.off + 28);
        var ini = e.off + 30 + nl + el;
        var bruto = b.subarray(ini, ini + e.csize);
        if (e.metodo === 0) { saida[e.nome] = bruto.slice(0); return; }
        if (e.metodo !== 8) throw new Error("compressão não suportada no arquivo (" + e.nome + ")");
        if (typeof opts.inflar !== "function") throw new Error("o arquivo está comprimido e não recebi como descomprimir");
        return Promise.resolve(opts.inflar(bruto.slice(0))).then(function (r) {
          saida[e.nome] = (r instanceof Uint8Array) ? r : new Uint8Array(r);
        });
      });
    });
    return seq.then(function () { return saida; });
  }

  /* ---------------------------------------------------------------
   * XML mínimo — só o que o BCF usa
   *
   * ⚠ NÃO É UM PARSER DE XML DE PROPÓSITO GERAL, e é bom que não seja: um
   * parser incompleto que ACEITA tudo devolve dado errado calado. Este recusa
   * o que não entende, e o que ele entende cobre a 2.1: elemento, atributo,
   * texto, vazio, comentário, declaração e CDATA.
   * ------------------------------------------------------------- */
  function esc(s) {
    /* os controles (menos tab e quebra de linha) são proibidos no XML 1.0: um só deles invalida o arquivo */
    return txt(s).replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&apos;");
  }
  /* de uma passada só: "&amp;lt;" é o texto "&lt;", não um sinal de menor. O código pode vir em hexadecimal (&#xE7;). */
  var ENT = { lt: "<", gt: ">", quot: '"', apos: "'", amp: "&" };
  function desesc(s) {
    return txt(s).replace(/&(#x[0-9a-fA-F]+|#\d+|lt|gt|quot|apos|amp);/g, function (t, e) {
      if (ENT[e]) return ENT[e];
      var c = e.charAt(1) === "x" ? parseInt(e.slice(2), 16) : +e.slice(1);
      if (!(c > 0 && c <= 0x10FFFF)) return t;
      return c < 0x10000 ? String.fromCharCode(c) : String.fromCharCode(0xD800 + ((c - 0x10000) >> 10), 0xDC00 + ((c - 0x10000) & 1023));
    });
  }
  function tag(nome, attrs, dentro) {
    var a = "";
    Object.keys(attrs || {}).forEach(function (k) {
      if (attrs[k] == null || attrs[k] === "") return;
      a += " " + k + '="' + esc(attrs[k]) + '"';
    });
    if (dentro == null || dentro === "") return "<" + nome + a + "/>";
    return "<" + nome + a + ">" + dentro + "</" + nome + ">";
  }

  function xmlLer(s) {
    s = txt(s);
    var i = 0, raiz = null, pilha = [];
    function no(nome) { return { nome: nome, attrs: {}, filhos: [], texto: "" }; }
    while (i < s.length) {
      var lt = s.indexOf("<", i);
      if (lt < 0) break;
      if (lt > i && pilha.length) pilha[pilha.length - 1].texto += desesc(s.slice(i, lt));
      if (s.substr(lt, 4) === "<!--") { i = s.indexOf("-->", lt); if (i < 0) break; i += 3; continue; }
      if (s.substr(lt, 9) === "<![CDATA[") {
        var f = s.indexOf("]]>", lt); if (f < 0) break;
        if (pilha.length) pilha[pilha.length - 1].texto += s.slice(lt + 9, f);
        i = f + 3; continue;
      }
      if (s.charAt(lt + 1) === "?" || s.charAt(lt + 1) === "!") { i = s.indexOf(">", lt); if (i < 0) break; i++; continue; }
      /* o ">" é permitido dentro de um atributo entre aspas: parar nele cortava o elemento no meio */
      var gt = lt + 1, aspa = "";
      for (; gt < s.length; gt++) {
        var ch = s.charAt(gt);
        if (aspa) { if (ch === aspa) aspa = ""; } else if (ch === '"' || ch === "'") aspa = ch; else if (ch === ">") break;
      }
      if (gt >= s.length) break;
      var corpo = s.slice(lt + 1, gt).trim();
      if (corpo.charAt(0) === "/") {
        pilha.pop(); i = gt + 1; continue;
      }
      var vazio = corpo.charAt(corpo.length - 1) === "/";
      if (vazio) corpo = corpo.slice(0, -1).trim();
      var m = /^([\w:.\-]+)/.exec(corpo);
      if (!m) return null;                       /* não entendi: recusa */
      var el = no(m[1]);
      var re = /([\w:.\-]+)\s*=\s*"([^"]*)"|([\w:.\-]+)\s*=\s*'([^']*)'/g, ma;
      while ((ma = re.exec(corpo))) el.attrs[ma[1] || ma[3]] = desesc(ma[2] != null ? ma[2] : ma[4]);
      if (pilha.length) pilha[pilha.length - 1].filhos.push(el); else if (!raiz) raiz = el;
      if (!vazio) pilha.push(el);
      i = gt + 1;
    }
    return raiz;
  }
  /* busca em profundidade pelo nome, ignorando prefixo de namespace */
  function acha(no, nome) {
    if (!no) return null;
    for (var i = 0; i < no.filhos.length; i++) {
      var f = no.filhos[i], n = f.nome.replace(/^.*:/, "");
      if (n === nome) return f;
      var d = acha(f, nome);
      if (d) return d;
    }
    return null;
  }
  function todos(no, nome) {
    var out = [];
    (function anda(x) {
      (x.filhos || []).forEach(function (f) {
        if (f.nome.replace(/^.*:/, "") === nome) out.push(f);
        anda(f);
      });
    })(no || { filhos: [] });
    return out;
  }
  function txtDe(no, nome) { var f = acha(no, nome); return f ? txt(f.texto).trim() : ""; }
  function xyz(no) {
    if (!no) return [0, 0, 0];
    return [num(txtDe(no, "X")), num(txtDe(no, "Y")), num(txtDe(no, "Z"))];
  }

  /* ---------------------------------------------------------------
   * GUID no formato que o BCF espera para Topic/Comment/Viewpoint
   *
   * ⚠ Determinístico a partir de uma semente: exportar duas vezes o mesmo
   * tópico tem de dar o mesmo Guid, senão a ferramenta do outro lado trata a
   * segunda exportação como um problema NOVO e o projetista vê tudo duplicado.
   * ------------------------------------------------------------- */
  function guidDe(semente) {
    var s = txt(semente), h1 = 0x811c9dc5, h2 = 0x01000193, h3 = 0x9e3779b9, h4 = 0x85ebca6b;
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      h1 = ((h1 ^ c) * 16777619) >>> 0;
      h2 = ((h2 + c) * 2654435761) >>> 0;
      h3 = ((h3 ^ (c + i)) * 2246822519) >>> 0;
      h4 = ((h4 + (c * (i + 1))) * 3266489917) >>> 0;
    }
    function hx(v, n) { var t = (v >>> 0).toString(16); while (t.length < 8) t = "0" + t; return t.slice(0, n); }
    return hx(h1, 8) + "-" + hx(h2, 4) + "-4" + hx(h2, 3).slice(0, 3) + "-a" + hx(h3, 3) + "-" + hx(h3, 4) + hx(h4, 8);
  }

  /* ---------------------------------------------------------------
   * o IfcGuid dentro da chave do B0 (`modeloId::globalId`)
   * ------------------------------------------------------------- */
  function guidDaChave(chave) {
    var s = txt(chave), i = s.indexOf("::");
    return i < 0 ? s : s.slice(i + 2);
  }

  /* ---------------------------------------------------------------
   * EXPORTAR
   * ------------------------------------------------------------- */
  /* ⚠ IfcGuid tem 22 caracteres: a peça criada aqui e ainda não exportada tem só o id do programa, que vai no
     campo próprio para isso (o esquema reprova o arquivo com um IfcGuid inventado) */
  function componente(chave) {
    var g = guidDaChave(chave);
    if (/^[0-9A-Za-z_$]{22}$/.test(g)) return tag("Component", { IfcGuid: g }, null);
    return tag("Component", null, tag("OriginatingSystem", null, "OrçaPRO") + tag("AuthoringToolId", null, esc(g)));
  }
  function bcfvDe(v) {
    /* ⚠ A CÂMERA É OPCIONAL na 2.1 e o apontamento da checagem de requisitos não tem uma: sem esta guarda a
       exportação estourava e o botão não fazia nada */
    var cam = v.camera;
    var pos = cam && (global.BimVista ? global.BimVista.cenaParaIfc(cam.pos) : cam.pos);
    var dir = cam && (global.BimVista ? global.BimVista.cenaParaIfc(global.BimVista.direcaoDe(cam)) : [0, 0, -1]);
    var up = cam && (global.BimVista ? global.BimVista.cenaParaIfc(cam.up) : [0, 0, 1]);
    function pt(nome, a) { return tag(nome, null, tag("X", null, a[0]) + tag("Y", null, a[1]) + tag("Z", null, a[2])); }

    var vis = v.visibilidade || {}, iso = vis.isolados || [], oc = vis.ocultos || [];
    /* com isoladas E ocultas a tela mostra só as isoladas: é isso que sai. */
    /* ⚠ ISOLAR É "ESCONDA TODO O RESTO": na 2.1 isso é DefaultVisibility="false" com as visíveis nas exceções. Só a
       seleção (como saía antes) abria o modelo INTEIRO do outro lado. Sem câmera (apontamento de requisitos) as peças
       vão só marcadas: esconder tudo sem ponto de vista deixaria a pessoa olhando para o nada. */
    var isolar = !!(cam && iso.length);
    var sel = iso.map(function (k) { return componente(k); }).join("");
    var exc = (isolar ? iso : oc).map(function (k) { return componente(k); }).join("");
    var comps = tag("Components", null,
      (sel ? tag("Selection", null, sel) : "") +
      tag("Visibility", { DefaultVisibility: isolar ? "false" : "true" }, exc ? tag("Exceptions", null, exc) : "") +
      ((v.aparencias || []).length ? tag("Coloring", null, (v.aparencias || []).map(function (a) {
        function h(x) { var t = Math.round(Math.max(0, Math.min(1, x)) * 255).toString(16); return (t.length < 2 ? "0" + t : t).toUpperCase(); }   /* o esquema só aceita maiúsculas */
        return tag("Color", { Color: h(a.cor[0]) + h(a.cor[1]) + h(a.cor[2]) }, componente(a.chave));
      }).join("")) : ""));
    /* ⚠ A 2.1 SÓ ACEITA ABERTURA DE 45 A 60 GRAUS, e a ortogonal leva a ALTURA VISTA em metros, não um ângulo. A vista
       ortogonal deste programa é uma câmera de 1,2 grau muito longe: saía "FieldOfView 1.2", que o esquema recusa.
       A altura vista no alvo é o que se preserva: abaixo de 5 graus sai ortogonal; fora de 45–60, a câmera anda na
       mesma direção até a mesma altura caber numa abertura aceita. */
    var camXml = "";
    if (cam) {
      var fov = num(cam.fov) || 60, meio = Math.PI / 360;
      var dist = cam.alvo && global.BimVista ? global.BimVista.distanciaDe(cam) : 10;
      var altura = 2 * dist * Math.tan(fov * meio);
      if (cam.orto || fov < 5) {
        camXml = tag("OrthogonalCamera", null, pt("CameraViewPoint", pos) + pt("CameraDirection", dir) + pt("CameraUpVector", up) + tag("ViewToWorldScale", null, +altura.toPrecision(12)));
      } else {
        var f2 = Math.max(45, Math.min(60, fov)), anda = f2 === fov ? 0 : dist - altura / 2 / Math.tan(f2 * meio);
        if (anda) pos = [0, 1, 2].map(function (k) { return pos[k] + dir[k] * anda; });
        camXml = tag("PerspectiveCamera", null, pt("CameraViewPoint", pos) + pt("CameraDirection", dir) + pt("CameraUpVector", up) + tag("FieldOfView", null, f2));
      }
    }

    return '<?xml version="1.0" encoding="UTF-8"?>\n' +
      tag("VisualizationInfo", { Guid: guidDe("vp:" + v.id + ":" + v.nome) }, comps + camXml);
  }

  function markupDe(v) {
    var g = guidDe("topico:" + v.id + ":" + v.nome);
    /* ⚠ TODO TEXTO VAI ESCAPADO. `tag` recebe o miolo já em XML; o nome "Choque viga x tubo <térreo>" ou "M&E"
       saía cru e a outra ferramenta recusava o pacote inteiro (conferido no esquema oficial da 2.1).
       ⚠ E DATA VAZIA NÃO EXISTE: <Date/> reprova no esquema. */
    var criado = v.criadoEm || new Date().toISOString();
    var coms = (v.comentarios || []).map(function (c, i) {
      return tag("Comment", { Guid: guidDe("com:" + g + ":" + i) },
        tag("Date", null, esc(c.em || criado)) + tag("Author", null, esc(c.autor || v.autor)) +
        tag("Comment", null, esc(c.texto)) +
        tag("Viewpoint", { Guid: guidDe("vp:" + v.id + ":" + v.nome) }, null));
    }).join("");
    var topico = tag("Topic", { Guid: g, TopicType: "Issue", TopicStatus: (v.comentarios && v.comentarios[0] && v.comentarios[0].status === "resolvido") ? "Closed" : "Open" },
      tag("Title", null, esc(v.nome)) +
      tag("CreationDate", null, esc(criado)) +
      tag("CreationAuthor", null, esc(v.autor)));
    var vps = tag("Viewpoints", { Guid: guidDe("vp:" + v.id + ":" + v.nome) },
      tag("Viewpoint", null, "viewpoint.bcfv") + (v.miniatura ? tag("Snapshot", null, "snapshot.png") : ""));
    return '<?xml version="1.0" encoding="UTF-8"?>\n' + tag("Markup", null, topico + coms + vps);
  }

  /* `vistas` = registros do BimVista. `snapshots` = { idDaVista: Uint8Array } */
  function exportar(vistas, snapshots) {
    var arq = {};
    arq["bcf.version"] = '<?xml version="1.0" encoding="UTF-8"?>\n' +
      tag("Version", { VersionId: VERSAO_BCF }, tag("DetailedVersion", null, VERSAO_BCF));
    var n = 0;
    (vistas || []).forEach(function (v) {
      if (!v || !v.nome) return;
      var g = guidDe("topico:" + v.id + ":" + v.nome);
      arq[g + "/markup.bcf"] = markupDe(v);
      arq[g + "/viewpoint.bcfv"] = bcfvDe(v);
      var snap = snapshots && snapshots[v.id];
      if (snap) arq[g + "/snapshot.png"] = snap;
      n++;
    });
    if (!n) return { ok: false, erro: "não há ponto de vista para exportar" };
    return { ok: true, arquivos: arq, bytes: zipEscrever(arq), topicos: n };
  }

  /* ---------------------------------------------------------------
   * IMPORTAR
   *
   * ⚠ TÓPICO SEM `viewpoint.bcfv` ENTRA MESMO ASSIM. Ferramenta de terceiro
   * exporta tópico sem vista o tempo todo (um comentário solto). Descartar
   * faria o coordenador receber cinco dos oito problemas e não saber dos três.
   *
   * ⚠ E COMPONENTE CUJO GUID NÃO ESTÁ NO MODELO ABERTO ENTRA COMO "NÃO
   * LOCALIZADO", não some: pode ser o modelo errado aberto, pode ser uma peça
   * apagada — e as duas coisas o usuário precisa saber.
   * ------------------------------------------------------------- */
  var COR_MARCADA = "FF8C00";
  function importar(arquivos, opts) {
    opts = opts || {};
    var byModel = {};
    (opts.elementos || []).forEach(function (e) { if (e && e.chave) byModel[guidDaChave(e.chave)] = e.chave; });

    var nomes = Object.keys(arquivos || {});
    var temVersao = nomes.some(function (n) { return /(^|\/)bcf\.version$/i.test(n); });
    var topicos = [], erros = [];

    var porPasta = {};
    nomes.forEach(function (n) {
      var m = /^([^/]+)\/(.+)$/.exec(n);
      if (!m) return;
      (porPasta[m[1]] = porPasta[m[1]] || {})[m[2].toLowerCase()] = arquivos[n];
    });

    Object.keys(porPasta).sort().forEach(function (pasta) {
      var f = porPasta[pasta];
      var mk = f["markup.bcf"];
      if (!mk) return;                       /* pasta sem markup não é tópico */
      var raiz = xmlLer(typeof mk === "string" ? mk : deBytes(mk));
      if (!raiz) { erros.push("não consegui ler o markup do tópico " + pasta); return; }
      var t = acha(raiz, "Topic");
      var nome = txtDe(t, "Title") || pasta;
      /* ⚠ só o <Comment> de FORA (o que tem filhos): o de dentro, com o texto, tem o mesmo nome e cada
         comentário entrava DUAS vezes */
      var coms = todos(raiz, "Comment").filter(function (c) { return c.filhos.length; })
        .map(function (c) {
          /* o elemento <Comment> aparece aninhado dentro de si mesmo no BCF:
             o de fora é o registro, o de dentro é o texto */
          var interno = acha(c, "Comment"), noVp = acha(c, "Viewpoint");
          return {
            autor: txtDe(c, "Author"), em: txtDe(c, "Date"),
            texto: interno ? txt(interno.texto).trim() : "",
            status: /closed|resolv/i.test(txt(t && t.attrs && t.attrs.TopicStatus)) ? "resolvido" : "aberto",
            vista: noVp ? txt(noVp.attrs.Guid) : ""
          };
        }).filter(function (c) { return !!c.texto; });

      /* ⚠ UM TÓPICO PODE TER VÁRIOS PONTOS DE VISTA, e quem diz o nome de cada arquivo é o markup (<guid>.bcfv).
         Só o primeiro entrava, sem aviso. Cada um vira uma vista; o comentário vai com o ponto de vista dele. */
      var pontos = vistasDoMarkup(raiz, f);
      pontos.forEach(function (pv, k) {
        var r = lerVista(pv.arq, nome);
        topicos.push({
          pasta: pasta, nome: nome + (pontos.length > 1 ? " (vista " + (k + 1) + " de " + pontos.length + ")" : ""),
          autor: txtDe(t, "CreationAuthor"), criadoEm: txtDe(t, "CreationDate"),
          camera: r.camera, semVista: !pv.arq,
          isolados: r.isolados, ocultos: r.ocultos, aparencias: r.aparencias, naoLocalizados: r.naoLocalizados,
          comentarios: coms.filter(function (c) {
            var dono = 0;
            pontos.forEach(function (o, i) { if (c.vista && o.guid === c.vista) dono = i; });
            return dono === k;
          }).map(function (c) { return { autor: c.autor, em: c.em, texto: c.texto, status: c.status }; }),
          snapshot: pv.foto || null
        });
      });
    });

    function vistasDoMarkup(raiz, f) {
      var out = [];
      (function anda(x) {
        x.filhos.forEach(function (c) {
          var a = filhoTxt(c, "Viewpoint"), s2 = filhoTxt(c, "Snapshot");
          if (a || s2) out.push({ guid: txt(c.attrs.Guid), arq: f[a.toLowerCase()], foto: f[s2.toLowerCase()], ordem: filhoTxt(c, "Index") });
          else anda(c);
        });
      })(raiz);
      out = out.filter(function (x) { return x.arq || x.foto; });
      if (out.some(function (x) { return x.ordem !== ""; })) out = out.map(function (x, i) { return { x: x, o: x.ordem === "" ? 1e9 : +x.ordem, i: i }; }).sort(function (a, b) { return a.o - b.o || a.i - b.i; }).map(function (y) { return y.x; });
      return out.length ? out : [{ guid: "", arq: f["viewpoint.bcfv"], foto: f["snapshot.png"] }];
    }
    function filhoTxt(no, nome) {
      var c = no.filhos.filter(function (x) { return x.nome.replace(/^.*:/, "") === nome; })[0];
      return c ? txt(c.texto).trim() : "";
    }
    function lerVista(vp, nome) {
      var r = { camera: null, isolados: [], ocultos: [], aparencias: [], naoLocalizados: [] }, faltou = {};
      if (!vp) return r;
      var rv = xmlLer(typeof vp === "string" ? vp : deBytes(vp));
      if (!rv) { erros.push("não consegui ler o ponto de vista do tópico " + nome); return r; }
      var per = acha(rv, "PerspectiveCamera"), ort = acha(rv, "OrthogonalCamera"), c3 = per || ort, V = global.BimVista;
      if (c3 && V) {
        var c = {
          pos: V.ifcParaCena(xyz(acha(c3, "CameraViewPoint"))), dir: V.ifcParaCena(xyz(acha(c3, "CameraDirection"))),
          up: V.ifcParaCena(xyz(acha(c3, "CameraUpVector"))), fov: per ? num(txtDe(per, "FieldOfView")) : 60, orto: !per
        };
        /* ⚠ ViewToWorldScale é a ALTURA VISTA, em metros. Posta como ângulo, 12 m viravam uma luneta de 12 graus. Aqui
           ela vira a distância do alvo em que a câmera de 60 graus vê a mesma altura. */
        if (!per) c.dist = num(txtDe(ort, "ViewToWorldScale")) / 2 / Math.tan(Math.PI / 6);
        r.camera = V.camera(c);
      }
      function chaveDe(comp) {
        var g = txt(comp.attrs.IfcGuid || comp.attrs.ifcGuid) || txtDe(comp, "AuthoringToolId");
        if (!g) return "";
        if (!byModel[g] && !faltou[g]) { faltou[g] = 1; r.naoLocalizados.push(g); }
        return byModel[g] || "";
      }
      function colhe(comps) { return comps.map(chaveDe).filter(function (k, i, L) { return k && L.indexOf(k) === i; }); }
      function sim(v) { return /^(true|1)$/i.test(txt(v)); }
      function pinta(comps, cor) {
        var m = /^([0-9a-f]{2})?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(txt(cor)); if (!m) return;
        colhe(comps).forEach(function (k) {
          if (r.aparencias.some(function (a) { return a.chave === k; })) return;
          r.aparencias.push({ chave: k, cor: [parseInt(m[2], 16) / 255, parseInt(m[3], 16) / 255, parseInt(m[4], 16) / 255], alpha: m[1] ? parseInt(m[1], 16) / 255 : 1 });
        });
      }
      var grupo = acha(rv, "Components"); if (!grupo) return r;
      var selNo = acha(grupo, "Selection"), visNo = acha(grupo, "Visibility"), corNo = acha(grupo, "Coloring");
      var marcadas = selNo ? todos(selNo, "Component") : [];
      if (corNo) corNo.filhos.forEach(function (c2) { pinta(todos(c2, "Component"), c2.attrs.Color); });
      /* BCF 2.0: as peças ficam soltas em <Components>, com Visible, Selected e Color em cada uma. Tem alguma escondida →
         esconde essas e mostra o resto; não tem → mostra só as visíveis (regra escrita na 2.0). Entravam como nada. */
      var soltas = grupo.filhos.filter(function (c2) { return c2.nome.replace(/^.*:/, "") === "Component"; });
      if (soltas.length) {
        var esconde = soltas.filter(function (c2) { return c2.attrs.Visible !== undefined && !sim(c2.attrs.Visible) && !sim(c2.attrs.Selected); });
        var mostra = soltas.filter(function (c2) { return sim(c2.attrs.Visible); });
        soltas.forEach(function (c2) { if (c2.attrs.Color) pinta([c2], c2.attrs.Color); });
        marcadas = marcadas.concat(soltas.filter(function (c2) { return sim(c2.attrs.Selected); }));
        if (esconde.length) r.ocultos = colhe(esconde);
        else if (mostra.length) r.isolados = colhe(mostra.concat(marcadas));
      } else if (visNo) {
        /* ⚠ SEM O ATRIBUTO VALE false (padrão do esquema), e false pode vir como "0". Com false as exceções são o que FICA
           VISÍVEL (o isolamento); tratá-las como ocultas mostrava exatamente o contrário do que o projetista mandou */
        var exc = todos(acha(visNo, "Exceptions"), "Component");
        if (sim(visNo.attrs.DefaultVisibility)) r.ocultos = colhe(exc); else r.isolados = colhe(exc);
      }
      /* ⚠ SELECIONADA NÃO É ISOLADA: o projetista marcou a peça NO MEIO do modelo, para se ver o contexto. Ela vem pintada
         (o destaque), e o resto continua aparecendo. */
      if (!r.isolados.length) pinta(marcadas, COR_MARCADA);          /* isolada já se destaca sozinha */
      return r;
    }

    return { ok: topicos.length > 0, temVersao: temVersao, topicos: topicos, erros: erros };
  }

  var BimBcf = {
    VERSAO: VERSAO_BCF,
    /* ⚠ enquanto ninguém abrir o arquivo gerado noutra ferramenta, isto é
       experimental — e a interface tem de dizer isso ao usuário */
    VALIDADO_EM_OUTRA_FERRAMENTA: false,
    paraBytes: paraBytes, deBytes: deBytes, crc32: crc32,
    zipEscrever: zipEscrever, zipLer: zipLer,
    xmlLer: xmlLer, esc: esc, tag: tag,
    guidDe: guidDe, guidDaChave: guidDaChave,
    exportar: exportar, importar: importar
  };

  global.BimBcf = BimBcf;
  if (typeof module !== "undefined" && module.exports) module.exports = BimBcf;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
