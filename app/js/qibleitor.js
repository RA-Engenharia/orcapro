/* QibLeitor — leitor do formato de projeto do QiBuilder (AltoQi): .qibzip,
 * .QIB e .cad.  Motor puro, sem tela: recebe bytes e devolve objetos.
 *
 * POR QUE ISTO EXISTE
 * Cliente que cancela a licença do QiBuilder fica com o projeto preso num
 * formato que só o QiBuilder abre. Este leitor tira de lá pontos, caixas,
 * eletrodutos, circuitos, quadros e o carimbo da folha, para o OrçaPRO
 * continuar o projeto (memorial, quadro de cargas, pranchas).
 *
 * O FORMATO (levantado por leitura dos bytes, dez/2026 — não há documentação
 * pública). Tudo little-endian.
 *   Um arquivo é uma sequência de REGISTROS. Cada registro:
 *     CA AB CA AB | tamanho u32 | hash u32 | classe u32 | id u32 | 0 u32 | carga[tamanho]
 *   O 1º registro (classe 0) é o ESQUEMA: u32 base, depois as classes com id
 *   base+1, base+2, ... Cada classe:
 *     id u32 | nome (u32 n + n bytes) | flag u8 | i32 (-1) | nBases u32 + ids
 *     | 5 grupos de campos, cada um: contagem u32 + campos
 *        campo = i32 flag (id de classe ou 0) | i32 tipo | nome (u32 n + bytes)
 *   Os grupos são: 0 valores simples, 1 objetos embutidos (referência),
 *   2 listas de objetos próprios, 3 referências, 4 listas de referências.
 *   A carga de um objeto traz os campos de cada classe da cadeia (classe-mãe
 *   primeiro), grupo a grupo, na ordem do esquema.
 *   Tipos: -1 e -17 inteiro (4), -2 real simples (4), -3 real (8),
 *   -4 texto (u32 n + bytes cp1252), -5 bytes (u32 n + bytes), -10 lógico (1),
 *   -6 -8 -15 -18 referência (id u32), -7 -9 -16 -11 -20 -21 lista de inteiros
 *   (u32 n + n×4), -13 lista de reais (u32 n + n×8), -14 lista de textos.
 *
 * ⚠ A PROVA DE QUE A LEITURA ESTÁ CERTA é o fechamento de bytes: cada objeto
 * tem que consumir EXATAMENTE o tamanho declarado no registro. Objeto que não
 * fecha não é "quase certo": vai para `naoLidos` e não entra no resultado.
 * No projeto de referência (310.138 objetos) fecharam 310.132; os 6 que não
 * fecham são de detalhe isométrico, que a elétrica não usa.
 */
(function (global) {
  "use strict";

  var MARCA0 = 0xCA, MARCA1 = 0xAB;

  /* cp1252: 0x80–0x9F não são latin1. O QiBuilder grava "ç", "ã", "²", "º"
   * (todos latin1), mas "–" e aspas curvas caem nessa faixa. */
  var CP1252 = { 128: 8364, 130: 8218, 131: 402, 132: 8222, 133: 8230, 134: 8224, 135: 8225, 136: 710, 137: 8240, 138: 352, 139: 8249, 140: 338, 142: 381, 145: 8216, 146: 8217, 147: 8220, 148: 8221, 149: 8226, 150: 8211, 151: 8212, 152: 732, 153: 8482, 154: 353, 155: 8250, 156: 339, 158: 382, 159: 376 };
  function cp1252(b, ini, fim) {
    var s = "", i, c;
    for (i = ini; i < fim; i++) {
      c = b[i];
      s += String.fromCharCode(c >= 128 && c < 160 && CP1252[c] ? CP1252[c] : c);
    }
    return s;
  }
  /* Nome de arquivo dentro do zip: UTF-8 quando o bit 11 está ligado, senão
   * cp437 (o QiBuilder grava "Fiação" em cp437). */
  var CP437_ALTO = "ÇüéâäàåçêëèïîìÄÅÉæÆôöòûùÿÖÜ¢£¥₧ƒáíóúñÑªº¿⌐¬½¼¡«»░▒▓│┤╡╢╖╕╣║╗╝╜╛┐└┴┬├─┼╞╟╚╔╩╦╠═╬╧╨╤╥╙╘╒╓╫╪┘┌█▄▌▐▀αßΓπΣσµτΦΘΩδ∞φε∩≡±≥≤⌠⌡÷≈°∙·√ⁿ²■ ";
  function nomeZip(b, ini, fim, utf8) {
    var i, s = "";
    if (utf8) {
      try { return decodeURIComponent(escape(cp1252(b, ini, fim))); } catch (e) { /* cai no cp437 */ }
    }
    for (i = ini; i < fim; i++) s += b[i] < 128 ? String.fromCharCode(b[i]) : CP437_ALTO.charAt(b[i] - 128);
    return s;
  }

  function r16(b, p) { return b[p] | (b[p + 1] << 8); }
  function r32(b, p) { return (b[p] | (b[p + 1] << 8) | (b[p + 2] << 16) | (b[p + 3] << 24)) >>> 0; }
  function i32(b, p) { return b[p] | (b[p + 1] << 8) | (b[p + 2] << 16) | (b[p + 3] << 24); }

  /* ---------------- ZIP (só o índice + inflar o que for pedido) --------- */
  function zipIndice(bytes) {
    var b = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    var fim = -1, i;
    for (i = b.length - 22; i >= 0 && i > b.length - 66000; i--) {
      if (r32(b, i) === 0x06054b50) { fim = i; break; }
    }
    if (fim < 0) throw new Error("O arquivo não é um .qibzip válido (não achei o índice do ZIP). Confira se é a cópia de segurança gerada pelo QiBuilder.");
    var n = r16(b, fim + 10), p = r32(b, fim + 16), lista = [], k;
    for (k = 0; k < n; k++) {
      if (r32(b, p) !== 0x02014b50) throw new Error("Índice do ZIP corrompido na entrada " + (k + 1) + ".");
      var flags = r16(b, p + 8), metodo = r16(b, p + 10), csize = r32(b, p + 20), usize = r32(b, p + 24);
      var nl = r16(b, p + 28), el = r16(b, p + 30), cl = r16(b, p + 32), off = r32(b, p + 42);
      lista.push({ nome: nomeZip(b, p + 46, p + 46 + nl, (flags & 0x800) !== 0), metodo: metodo, csize: csize, usize: usize, off: off });
      p += 46 + nl + el + cl;
    }
    return lista;
  }
  /* inflar(Uint8Array deflate-raw) -> Uint8Array | Promise<Uint8Array>.
   * No navegador: DecompressionStream("deflate-raw"); no Node: zlib. */
  function zipExtrair(bytes, entrada, inflar) {
    var b = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    if (r32(b, entrada.off) !== 0x04034b50) return Promise.reject(new Error("Entrada corrompida no ZIP: " + entrada.nome));
    var ini = entrada.off + 30 + r16(b, entrada.off + 26) + r16(b, entrada.off + 28);
    var bruto = b.subarray(ini, ini + entrada.csize);
    if (entrada.metodo === 0) return Promise.resolve(bruto.slice(0));
    if (entrada.metodo !== 8) return Promise.reject(new Error("Compressão não suportada (" + entrada.metodo + ") em " + entrada.nome));
    if (typeof inflar !== "function") return Promise.reject(new Error("Faltou a função de descompressão."));
    return Promise.resolve(inflar(bruto.slice(0))).then(function (r) { return r instanceof Uint8Array ? r : new Uint8Array(r); });
  }
  function semAcento(s) {
    return String(s || "").normalize ? String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase() : String(s).toLowerCase();
  }
  /* Acha a entrada pelo final do caminho, sem acento e sem caixa:
   * "_DADOS_/Fiação.QIB" casa com "fiacao.qib". Ignora as cópias "-sav". */
  function zipAchar(lista, final) {
    var alvo = semAcento(final), i;
    for (i = 0; i < lista.length; i++) {
      var n = semAcento(lista[i].nome);
      if (n.slice(-alvo.length) === alvo && (n.length === alvo.length || n.charAt(n.length - alvo.length - 1) === "/")) return lista[i];
    }
    return null;
  }

  /* ---------------- ESQUEMA ---------------------------------------------- */
  function primeiraMarca(b, de) {
    var i;
    for (i = de || 0; i < b.length - 3; i++) {
      if (b[i] === MARCA0 && b[i + 1] === MARCA1 && b[i + 2] === MARCA0 && b[i + 3] === MARCA1) return i;
    }
    return -1;
  }
  function lerEsquema(b) {
    var mk = primeiraMarca(b, 0);
    if (mk < 0) throw new Error("Arquivo sem a marca de registro do QiBuilder — não é um .QIB/.cad.");
    var tam = r32(b, mk + 4), fim = mk + 24 + tam;
    var base = r32(b, mk + 24), o = mk + 28, esperado = base + 1;
    var classes = {}, porNome = {};
    while (o < fim) {
      var id = r32(b, o), nn = r32(b, o + 4);
      if (id !== esperado || nn === 0 || nn > 200) break;
      var nome = cp1252(b, o + 8, o + 8 + nn), p = o + 8 + nn;
      p += 5;
      var nb = r32(b, p), bases = [], k, g, c;
      p += 4;
      for (k = 0; k < nb; k++) { bases.push(r32(b, p)); p += 4; }
      var grupos = [];
      for (g = 0; g < 5; g++) {
        c = r32(b, p); p += 4;
        if (c > 2000) throw new Error("Esquema ilegível na classe " + nome + ".");
        var campos = [];
        for (k = 0; k < c; k++) {
          var fl = i32(b, p), tp = i32(b, p + 4), ln = r32(b, p + 8);
          campos.push({ nome: cp1252(b, p + 12, p + 12 + ln), tipo: tp, ref: fl });
          p += 12 + ln;
        }
        grupos.push(campos);
      }
      classes[id] = { id: id, nome: nome, bases: bases, grupos: grupos };
      porNome[nome] = id;
      o = p; esperado++;
    }
    if (o !== fim) throw new Error("O esquema do arquivo não fechou (" + (fim - o) + " bytes sobrando). Versão do QiBuilder não reconhecida.");
    return { classes: classes, porNome: porNome, fim: fim };
  }
  function cadeia(classes, id, memo) {
    if (memo[id]) return memo[id];
    var c = classes[id], out = [], i, g;
    if (!c) return null;
    for (i = 0; i < c.bases.length; i++) {
      var cb = cadeia(classes, c.bases[i], memo);
      if (!cb) return null;
      out = out.concat(cb);
    }
    for (g = 0; g < 5; g++) out = out.concat(c.grupos[g]);
    memo[id] = out;
    return out;
  }

  /* ---------------- OBJETOS ---------------------------------------------- */
  function lerValor(b, s, t) {
    var p = s.p, n, i, v, out;
    switch (t) {
      case -1: case -17: case -6: case -8: case -15: case -18:
        s.p += 4; return i32(b, p);
      case -2:
        s.dv.setUint32(0, r32(b, p), true); s.p += 4; return s.dv.getFloat32(0, true);
      case -3:
        s.dv.setUint32(0, r32(b, p), true); s.dv.setUint32(4, r32(b, p + 4), true); s.p += 8; return s.dv.getFloat64(0, true);
      case -4:
        n = r32(b, p); s.p += 4 + n; return cp1252(b, p + 4, p + 4 + n);
      case -5:
        n = r32(b, p); s.p += 4 + n; return b.subarray(p + 4, p + 4 + n);
      case -10:
        s.p += 1; return b[p] !== 0;
      case -7: case -9: case -16: case -11: case -20: case -21:
        n = r32(b, p); out = []; p += 4;
        for (i = 0; i < n; i++) { out.push(i32(b, p)); p += 4; }
        s.p = p; return out;
      case -13:
        n = r32(b, p); out = []; p += 4;
        for (i = 0; i < n; i++) {
          s.dv.setUint32(0, r32(b, p), true); s.dv.setUint32(4, r32(b, p + 4), true);
          out.push(s.dv.getFloat64(0, true)); p += 8;
        }
        s.p = p; return out;
      case -14:
        n = r32(b, p); out = []; p += 4;
        for (i = 0; i < n; i++) { v = r32(b, p); out.push(cp1252(b, p + 4, p + 4 + v)); p += 4 + v; }
        s.p = p; return out;
    }
    throw new Error("tipo " + t);
  }

  /* ler(bytes, opts) → { classes, objs: {id: obj}, contagem: {classe: n},
   *   naoLidos: {classe: n}, total }
   * opts.so: lista de nomes de classe a decodificar (as outras são só
   * contadas e puladas pelo tamanho). Sem opts.so decodifica tudo. */
  function ler(bytes, opts) {
    opts = opts || {};
    var b = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    var esq = lerEsquema(b), classes = esq.classes;
    var quer = null, i;
    if (opts.so) { quer = {}; for (i = 0; i < opts.so.length; i++) quer[opts.so[i]] = 1; }
    var memo = {}, objs = {}, contagem = {}, naoLidos = {}, total = 0;
    var s = { p: 0, dv: new DataView(new ArrayBuffer(8)) };
    var o = esq.fim;
    while (o + 24 <= b.length) {
      if (b[o] !== MARCA0 || b[o + 1] !== MARCA1 || b[o + 2] !== MARCA0 || b[o + 3] !== MARCA1) {
        throw new Error("Registro fora do lugar na posição " + o + " — arquivo truncado ou de versão não reconhecida.");
      }
      var tam = r32(b, o + 4), cid = r32(b, o + 12), oid = r32(b, o + 16);
      var ini = o + 24, c = classes[cid], nome = c ? c.nome : ("#" + cid);
      total++;
      contagem[nome] = (contagem[nome] || 0) + 1;
      if (!quer || quer[nome]) {
        var campos = cadeia(classes, cid, memo), obj = { _c: nome, _id: oid }, ok = !!campos;
        if (ok) {
          s.p = ini;
          try {
            for (i = 0; i < campos.length; i++) obj[campos[i].nome] = lerValor(b, s, campos[i].tipo);
            ok = s.p === ini + tam;
          } catch (e) { ok = false; }
        }
        if (ok) objs[oid] = obj;
        else naoLidos[nome] = (naoLidos[nome] || 0) + 1;
      }
      o = ini + tam;
    }
    if (o !== b.length) throw new Error("O arquivo terminou no meio de um registro (" + (b.length - o) + " bytes).");
    return { classes: classes, porNome: esq.porNome, objs: objs, contagem: contagem, naoLidos: naoLidos, total: total };
  }

  /* Pastas e arquivos do .qibzip que interessam. */
  var ARQUIVOS = {
    eletrica: "_DADOS_/Fiação.QIB",
    arquitetura: "_DADOS_/Arquitetônico.QIB",
    hidraulica: "_DADOS_/Hidráulica.QIB",
    projeto: "_DADOS_/project.ini"
  };

  var QibLeitor = {
    zipIndice: zipIndice, zipExtrair: zipExtrair, zipAchar: zipAchar,
    lerEsquema: lerEsquema, ler: ler, cp1252: cp1252, ARQUIVOS: ARQUIVOS
  };
  global.QibLeitor = QibLeitor;
  if (typeof module !== "undefined" && module.exports) module.exports = QibLeitor;
})(typeof window !== "undefined" ? window : this);
