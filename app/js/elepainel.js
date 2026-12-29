/* =====================================================================
 * elepainel.js — O PAINEL DO QUADRO (28/12/2026): a folha para deixar no quadro, as etiquetas 1:1 dos disjuntores,
 * o bloco da prancha (quadro de porta aberta + dois QR) e o endereço do QR. Motor PURO, ES5, sem DOM, Node-testável.
 *
 * ⚠ O MESMO ARQUIVO vai para a página do QR (site/painel/elepainel.js): a cópia é gerada por
 *   tools/gerar-painel-site.js e o teste reprova se ficar diferente. Por isso nada aqui depende do programa
 *   para DESENHAR: o desenho sai só dos DADOS.
 *
 * ⚠ NENHUM NÚMERO É CALCULADO AQUI. deAnalise() lê a MESMA fonte do quadro de cargas da prancha
 *   (ElePranchaRef.deAnalise → quadros[0]) e a arrumação do trilho do MESMO montador da família do modelo
 *   (EleFamilias.montarQuadro). Daqui para a frente tudo só repete o que veio.
 *
 * ⚠ O QUE VAI NO ENDEREÇO (depois do #, que o navegador não manda ao servidor): só o quadro — nome do quadro,
 *   circuitos, disjuntores, seções, fases, DR, DPS, revisão e data. NUNCA cliente, endereço, obra ou responsável.
 *   Formato v1: "1" + base32( tamanho(2) + LZSS com dicionário + CRC-32(4) ). O dicionário é PARTE DO FORMATO:
 *   mudar uma letra dele quebra os QR já impressos — formato novo = versão "2", e o leitor da "1" continua.
 *
 * NBR 5410:2004 (cópia de consulta não licenciada, versão corrigida de 2008): 6.1.5.4 (identificar o circuito de cada
 * dispositivo de proteção), 6.5.4.9 (correspondência componente × circuito, legível e indelével) e 6.5.4.10
 * (a advertência dos quadros residenciais, texto abaixo).
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function arr(a) { return Object.prototype.toString.call(a) === "[object Array]" ? a : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function num(v, d) { var k = Number(v); return v != null && v !== "" && isFinite(k) ? k : d; }
  function n2(v) { return String(Math.round(v * 1000) / 1000); }
  function br(v) { return v == null || v === "" ? "-" : String(v).replace(".", ","); }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;"); }
  /* texto de usuário: sem caractere de controle (são os separadores do formato) e sem tamanho sem fim */
  function limpo(s, max) { var t = txt(s).replace(/[\u0000-\u001f\u007f\u2028\u2029]/g, " ").replace(/\s+/g, " ").replace(/^ | $/g, ""); return t.length > (max || 80) ? t.slice(0, max || 80) : t; }

  var BASE = "https://orcaprogestao.com.br/painel/";
  var PASSO = 17.7;   /* mm por módulo DIN — a mesma medida do trilho das famílias (js/elefamiliasgeo.js P17) */
  var ADVERTENCIA = [
    "1. Quando um disjuntor ou fusível atua, desligando algum circuito ou a instalação inteira, a causa pode ser uma sobrecarga ou um curto-circuito. Desligamentos frequentes são sinal de sobrecarga. Por isso, NUNCA troque seus disjuntores ou fusíveis por outros de maior corrente (maior amperagem) simplesmente. Como regra, a troca de um disjuntor ou fusível por outro de maior corrente requer, antes, a troca dos fios e cabos elétricos, por outros de maior seção (bitola).",
    "2. Da mesma forma, NUNCA desative ou remova a chave automática de proteção contra choques elétricos (dispositivo DR), mesmo em caso de desligamentos sem causa aparente. Se os desligamentos forem frequentes e, principalmente, se as tentativas de religar a chave não tiverem êxito, isso significa, muito provavelmente, que a instalação elétrica apresenta anomalias internas, que só podem ser identificadas e corrigidas por profissionais qualificados. A DESATIVAÇÃO OU REMOÇÃO DA CHAVE SIGNIFICA A ELIMINAÇÃO DE MEDIDA PROTETORA CONTRA CHOQUES ELÉTRICOS E RISCO DE VIDA PARA OS USUÁRIOS DA INSTALAÇÃO."
  ];
  var FONTE_ADV = "NBR 5410, item 6.5.4.10";

  /* ============================================================ 1. OS DADOS DO PAINEL, a partir da análise */
  /* a capacidade e as fileiras do quadro que está no modelo (a mesma que a família desenha) */
  function capacidade(A, avaliarFam) {
    var qd = A && A.quadro, f = qd && qd.f, v = null;
    if (f && f.famId === "ele-quadro" && typeof avaliarFam === "function") { try { v = (avaliarFam(f.famId, f.tipoId, f.inst) || {}).valores || null; } catch (e) { v = null; } }
    if (v && num(v.Disjuntores, 0) > 0) return { capacidade: Math.round(num(v.Disjuntores, 0)), fileiras: Math.round(num(v.Fileiras, 0)), capFileira: Math.round(num(v.Modulos_fileira, 0)) };
    var esp = num(qd && qd.espacos, 0) || num(A && A.quadroModelo && A.quadroModelo.espacos, 0);
    return esp > 0 ? { capacidade: esp } : {};
  }
  /* ⚠ o número do circuito é o MESMO do quadro de cargas e da planta (sem o "C" interno): senão o morador procura "C3" e a prancha diz "3" */
  /* o nome sem a lista de ambientes que o programa põe depois do travessão ("Tomadas — Cozinha, Sala") e sem a nota
     interna de critério entre parênteses ("Geladeira (ponto dedicado — decisão RA)"): etiqueta e painel são do morador */
  function semAmbientes(nome, ambs) {
    var s = txt(nome).replace(/\s*\([^)]*(ponto dedicado|decisão RA)[^)]*\)/gi, ""), suf = [ambs.join(", ")].concat(ambs);
    for (var i = 0; i < suf.length; i++) { var f = " — " + suf[i]; if (suf[i] && s.length > f.length && s.slice(-f.length) === f) return s.slice(0, -f.length); }
    return s;
  }
  function deAnalise(A, opc) {
    opc = opc || {};
    var PRF = dep("ElePranchaRef", "./eleprancharef.js"), EF = dep("EleFamilias", "./elefamilias.js");
    if (!A || !A.ok || !arr(A.circuitos).length) return { ok: false, motivo: A && A.motivo ? A.motivo : "Sem circuitos: rode \"Circuitos e quadro\" antes." };
    if (!PRF || !EF || !EF.montarQuadro) return { ok: false, motivo: "Módulos da elétrica não carregados." };
    var PQ = PRF.deAnalise(A, { estado: opc.estado }), Q = PQ && PQ.quadros && PQ.quadros[0];
    if (!Q) return { ok: false, motivo: "Sem quadro na análise." };
    var mont = EF.montarQuadro(A.projeto, capacidade(A, opc.avaliarFam)), avisos = arr(mont.avisos).slice();
    var porItem = {}, geralIt = null; arr(mont.itens).forEach(function (it) { if (it.tipo === "disj") porItem[it.circuito] = it; else if (it.tipo === "geral") geralIt = it; });
    var byPt = {}; arr(A.pontos).forEach(function (p) { byPt[p.id] = p; });
    var idx = {}, circ = arr(A.circuitos).map(function (ci, i) {
      var q = Q.circuitos[i] || {}, ambs = [], it = porItem[ci.id];
      arr(ci.pontos).forEach(function (pid) { var p = byPt[pid], a = p && limpo(p.ambNome, 40); if (a && ambs.indexOf(a) < 0) ambs.push(a); });
      var nome = limpo(semAmbientes(txt(q.desc), ambs), 60);
      idx[ci.id] = i;
      var o = { id: limpo(q.id != null && q.id !== "" ? q.id : txt(ci.id).replace(/^C/, ""), 8), nome: nome, ambs: ambs, disj: q.disj != null ? q.disj : null, polos: q.polos || 1, secao: q.secao != null ? q.secao : null, fases: limpo(q.fases, 4), tensao: q.tensao != null ? q.tensao : null, curva: limpo(q.curva, 2) };
      o.mod = it ? it.modulos : o.polos; o.mm = it && it.dim && it.dim.W ? Math.round(it.dim.W * 10000) / 10 : null;
      return o;
    });
    var drs = arr(A.drs).map(function (g, j) {
      var q = Q.drs[j] || {};
      return { id: limpo(g.id, 8), In: q.In != null ? q.In : null, polos: num(g.polos, 2) >= 4 ? 4 : 2, mA: q.mA || 30, c: arr(g.circuitos).map(function (c) { return idx[c]; }).filter(function (k) { return k != null; }) };
    });
    var G = Q.geral && num(Q.geral.In, 0) > 0 ? { In: Q.geral.In, polos: Q.geral.polos || 1, mod: geralIt ? geralIt.modulos : Q.geral.polos || 1, mm: geralIt && geralIt.dim && geralIt.dim.W ? Math.round(geralIt.dim.W * 10000) / 10 : null } : null;
    var dps = Q.dps && num(Q.dps.qtd, 0) > 0 ? { n: Math.round(Q.dps.qtd), kA: Q.dps.in != null ? Q.dps.in : null, iimp: Q.dps.iimp != null ? Q.dps.iimp : null, classe: limpo(Q.dps.classe || "II", 3) } : null;
    var g0 = A.projetoGravado;
    if (g0 && assinatura(g0) !== assinatura(A.projeto)) avisos.push("O quadro do modelo está diferente do cálculo de agora: rode \"Circuitos e quadro\" para o desenho do quadro acompanhar.");
    var d = { q: limpo(Q.nome, 20) || "QD", rev: limpo(opc.rev, 8) || "R00", data: limpo(opc.data, 10) || hoje(), capFil: mont.capFileira, filas: mont.fileiras, geral: G, dps: dps, drs: drs, circ: circ };
    return { ok: true, dados: d, avisos: avisos };
  }
  function assinatura(p) { return arr(p && p.circuitos).map(function (c) { return [c.id, c.disjuntor, c.secao, c.polos, c.dr || ""].join(":"); }).join("|") + "#" + (p && p.geral ? p.geral.In : ""); }
  function hoje() { var d = new Date(), z = function (k) { return ("0" + k).slice(-2); }; return z(d.getDate()) + "/" + z(d.getMonth() + 1) + "/" + d.getFullYear(); }

  /* ============================================================ 2. A ARRUMAÇÃO NO TRILHO (a partir dos dados)
   * ⚠ Repete a colocação do EleFamilias.montarQuadro (geral → DPS → cada DR com os seus → os sem DR; quem não cabe no
   * resto da fileira desce, e o resto vira reserva). tools/test-ele-painel.js compara as duas peça a peça: mudou lá, muda aqui. */
  function layout(d) {
    var seq = [], feitos = {};
    if (d.geral) seq.push({ tipo: "geral", mod: d.geral.mod || d.geral.polos || 1, mm: d.geral.mm });
    if (d.dps) for (var q = 0; q < d.dps.n; q++) seq.push({ tipo: "dps", mod: 1 });
    function circ(i, dr) { var c = d.circ[i]; if (!c || feitos[i]) return; feitos[i] = 1; seq.push({ tipo: "disj", i: i, dr: dr, mod: c.mod || c.polos || 1, mm: c.mm }); }
    arr(d.drs).forEach(function (g, j) { seq.push({ tipo: "dr", j: j, mod: g.polos }); arr(g.c).forEach(function (i) { circ(i, j); }); });
    d.circ.forEach(function (c, i) { circ(i, null); });
    var capFil = Math.max(1, d.capFil || 12), filas = Math.max(1, d.filas || 1), capTot = capFil * filas, m = 0, itens = [], fora = 0, sobram = [];
    function res(mm) { return { tipo: "reserva", mod: 1, fileira: Math.floor(mm / capFil), coluna: mm % capFil }; }
    function poe(it) { it.fileira = Math.floor(m / capFil); it.coluna = m % capFil; itens.push(it); m += it.mod; }
    seq.forEach(function (it) {
      var col = m % capFil;
      if (col + it.mod > capFil && col > 0) { var sobra = capFil - col; for (var s = 0; s < sobra && m < capTot; s++) { itens.push(res(m)); m++; } }
      /* quem não cabe no quadro fica para depois (um menor que venha em seguida ainda entra, como no montador) */
      if (m + it.mod > capTot) sobram.push(it); else poe(it);
    });
    while (m < capTot) { itens.push(res(m)); m++; }
    /* o que passa da capacidade NÃO some da folha nem das etiquetas: vai para fileiras a mais, marcado */
    sobram.forEach(function (it) { var col = m % capFil; if (col > 0 && col + it.mod > capFil) m += capFil - col; it.fora = true; fora += it.mod; poe(it); });
    itens.forEach(function (it) { if (!it.mm) it.mm = Math.round(it.mod * PASSO * 10) / 10; });
    var nf = filas; itens.forEach(function (it) { if (it.fileira + 1 > nf) nf = it.fileira + 1; });
    return { itens: itens, capFil: capFil, filas: nf, filasQuadro: filas, fora: fora, reserva: itens.filter(function (x) { return x.tipo === "reserva"; }).length, modulos: capTot };
  }

  /* ============================================================ 3. O ENDEREÇO (formato v1) */
  /* ⚠ DICIONÁRIO DA VERSÃO 1 — NUNCA mudar: os QR impressos dependem dele letra por letra */
  var DIC = "DR1,25,2,30,;DR2,40,4,30,;DR3,63,II,20,175\u001e\u001fA\u001fB\u001fC\u001fAB\u001f2.5\u001f1.5\u001f4\u001f6\u001f10\u001f16\u001f20\u001f25\u001f32\u001f40\u001f50\u001f63\u001f127\u001f220\u001fReserva Aquecedor Bomba Portão eletrônico Interfone Cerca elétrica Hidromassagem Banheira Piscina Jardim Quintal Depósito Sótão Porão Despensa Lavabo Closet Hall Copa Gourmet Churrasqueira Lavanderia Escritório Corredor Circulação Varanda Sacada Garagem Área externa\u001dÁrea de Serviço\u001dSala de Estar\u001dSala de Jantar\u001dSala de TV\u001dDormitório 1\u001dDormitório 2\u001dQuarto 1\u001dQuarto 2\u001dSuíte\u001dBanho Banheiro Social\u001dCozinha\u001dForno elétrico\u001dCooktop\u001dMicro-ondas\u001dLava-louças\u001dMáquina de lavar\u001dSecadora\u001dTorneira elétrica\u001dAr-condicionado\u001dAr condicionado Chuveiro elétrico — Iluminação — Tomadas — ";

  function utf8(s) { var u = unescape(encodeURIComponent(s)), o = [], i; for (i = 0; i < u.length; i++) o.push(u.charCodeAt(i)); return o; }
  function deUtf8(b) { var s = "", i; for (i = 0; i < b.length; i++) s += String.fromCharCode(b[i]); return decodeURIComponent(escape(s)); }
  var CRC = null;
  function crc32(b) {
    if (!CRC) { CRC = []; for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; CRC[n] = c >>> 0; } }
    var x = 0xffffffff; for (var i = 0; i < b.length; i++) x = CRC[(x ^ b[i]) & 255] ^ (x >>> 8);
    return (x ^ 0xffffffff) >>> 0;
  }
  /* LZSS: 1 byte de bandeiras a cada 8 peças; bandeira 1 = cópia (12 bits de distância, 4 de tamanho 3..18) */
  function comprimir(dados) {
    var dic = utf8(DIC), b = dic.concat(dados), out = [], i = dic.length, fpos = -1, bit = 8, cab = {};
    function chave(p) { return b[p] * 65536 + b[p + 1] * 256 + b[p + 2]; }
    function anota(p) { if (p + 2 < b.length) { var k = chave(p); (cab[k] = cab[k] || []).push(p); } }
    for (var j = 0; j < dic.length; j++) anota(j);
    while (i < b.length) {
      if (bit === 8) { fpos = out.length; out.push(0); bit = 0; }
      var best = 0, bd = 0, L = i + 2 < b.length ? cab[chave(i)] : null;
      if (L) for (var c = L.length - 1; c >= 0 && i - L[c] <= 4095; c--) {
        var p = L[c], n = 0; while (n < 18 && i + n < b.length && b[p + n] === b[i + n]) n++;
        if (n > best) { best = n; bd = i - p; if (n === 18) break; }
      }
      if (best >= 3) { out[fpos] |= 1 << bit; out.push(bd >> 4, ((bd & 15) << 4) | (best - 3)); for (var k = 0; k < best; k++) anota(i + k); i += best; }
      else { out.push(b[i]); anota(i); i++; }
      bit++;
    }
    return out;
  }
  function descomprimir(c, tam) {
    var dic = utf8(DIC), o = dic.slice(), alvo = dic.length + tam, i = 0;
    while (o.length < alvo) {
      if (i >= c.length) return null;
      var f = c[i++];
      for (var bit = 0; bit < 8 && o.length < alvo; bit++) {
        if (f & (1 << bit)) {
          if (i + 1 >= c.length) return null;
          var d = (c[i] << 4) | (c[i + 1] >> 4), n = (c[i + 1] & 15) + 3, p = o.length - d; i += 2;
          if (d < 1 || p < 0 || o.length + n > alvo) return null;
          for (var k = 0; k < n; k++) o.push(o[p + k]);
        } else { if (i >= c.length) return null; o.push(c[i++]); }
      }
    }
    return i === c.length ? o.slice(dic.length) : null;
  }
  /* base32 (RFC 4648): só maiúscula e 2-7 — cabe no modo alfanumérico do QR (5,5 bits por letra) */
  var B32 = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
  function para32(b) { var o = "", v = 0, n = 0, i; for (i = 0; i < b.length; i++) { v = ((v << 8) | b[i]) & 0xfffff; n += 8; while (n >= 5) { o += B32.charAt((v >>> (n - 5)) & 31); n -= 5; } } if (n) o += B32.charAt((v << (5 - n)) & 31); return o; }
  function de32(s) { var o = [], v = 0, n = 0, i; for (i = 0; i < s.length; i++) { var k = B32.indexOf(s.charAt(i)); if (k < 0) return null; v = ((v << 5) | k) & 0xfffff; n += 5; if (n >= 8) { o.push((v >>> (n - 8)) & 255); n -= 8; } } return o; }

  var U = "\u001f", R = "\u001e", G3 = "\u001d";
  function v(x) { return x == null ? "" : n2(Number(x)); }
  function montarTexto(d) {
    var ambs = [], tens = {}, curv = {}, tp = "", cp = "", mt = 0, mc = 0;
    d.circ.forEach(function (c) { if (!c) return; if (c.tensao != null) tens[c.tensao] = (tens[c.tensao] || 0) + 1; if (c.curva) curv[c.curva] = (curv[c.curva] || 0) + 1; arr(c.ambs).forEach(function (a) { var t = limpo(a, 40); if (ambs.indexOf(t) < 0) ambs.push(t); }); });
    Object.keys(tens).forEach(function (k) { if (tens[k] > mt) { mt = tens[k]; tp = k; } });
    Object.keys(curv).forEach(function (k) { if (curv[k] > mc) { mc = curv[k]; cp = k; } });
    var g = d.geral, p = d.dps;
    var L = [[limpo(d.q, 20), limpo(d.rev, 8), limpo(d.data, 10), v(d.capFil), v(d.filas), tp, cp, d.parte ? d.parte.k + "/" + d.parte.n : ""].join(U),
      g ? [v(g.In), v(g.polos), g.mod && g.mod !== g.polos ? v(g.mod) : "", v(g.mm)].join(",") : "",
      p ? [v(p.n), v(p.kA), v(p.iimp), limpo(p.classe, 3).replace(/,/g, "")].join(",") : "",
      arr(d.drs).map(function (x) { return [limpo(x.id, 8).replace(/[,;]/g, ""), v(x.In), v(x.polos), v(x.mA), arr(x.c).join(".")].join(","); }).join(";"),
      ambs.join(G3)];
    d.circ.forEach(function (c, i) {
      if (!c) { L.push(""); return; }
      if (c.oculto) { L.push("-" + (c.mod || 1)); return; }   /* parte 1 de 2: o circuito da outra parte só guarda o lugar no trilho */
      var nome = limpo(c.nome, 60); if (nome === "Iluminação") nome = "\u0001"; else if (nome === "Tomadas") nome = "\u0002";
      var f = [c.id === String(i + 1) ? "" : limpo(c.id, 8), nome, arr(c.ambs).map(function (a) { return ambs.indexOf(limpo(a, 40)); }).join("."), v(c.disj), c.polos > 1 ? v(c.polos) : "", v(c.secao), limpo(c.fases, 4),
        v(c.tensao) === tp ? "" : v(c.tensao) || "-", limpo(c.curva, 2) === cp ? "" : limpo(c.curva, 2) || "-", c.mod && c.mod !== (c.polos || 1) ? v(c.mod) : "", v(c.mm)];
      while (f.length > 4 && f[f.length - 1] === "") f.pop();
      L.push(f.join(U));
    });
    return L.join(R);
  }
  function codificar(d) {
    var t = utf8(montarTexto(d)), c = crc32(t);
    return "1" + para32([t.length >> 8, t.length & 255].concat(comprimir(t), [(c >>> 24) & 255, (c >>> 16) & 255, (c >>> 8) & 255, c & 255]));
  }
  var ERR_CORTADO = "O endereço está incompleto ou foi alterado. Aponte a câmera de novo para o QR inteiro.";
  function decodificar(code) {
    var s = txt(code).replace(/\s+/g, "").toUpperCase();
    function falha(m) { return { ok: false, motivo: m }; }
    if (!s) return falha("Este endereço não traz nenhum quadro. Aponte a câmera para o QR da prancha.");
    if (s.charAt(0) !== "1") return falha(/^[2-9]/.test(s) ? "Este QR foi feito por uma versão mais nova do programa. Atualize a página e tente de novo." : ERR_CORTADO);
    var b = de32(s.slice(1)); if (!b || b.length < 8) return falha(ERR_CORTADO);
    var tam = b[0] * 256 + b[1], fim = b.length - 4, t = descomprimir(b.slice(2, fim), tam);
    if (!t) return falha(ERR_CORTADO);
    var c = crc32(t), g = ((b[fim] << 24) | (b[fim + 1] << 16) | (b[fim + 2] << 8) | b[fim + 3]) >>> 0;
    if (c !== g) return falha(ERR_CORTADO);
    try { var d = lerTexto(deUtf8(t)); return d ? { ok: true, dados: d } : falha(ERR_CORTADO); } catch (e) { return falha(ERR_CORTADO); }
  }
  function nn(s) { if (s === "" || s == null) return null; if (!/^\d{1,6}(\.\d{1,3})?$/.test(s)) throw new Error("numero"); return Number(s); }
  function lerTexto(t) {
    var L = t.split(R); if (L.length < 6) return null;
    var h = L[0].split(U); if (h.length < 8) return null;
    var capFil = nn(h[3]), filas = nn(h[4]); if (!(capFil >= 1 && capFil <= 72 && filas >= 1 && filas <= 16)) return null;
    var d = { q: h[0], rev: h[1], data: h[2], capFil: capFil, filas: filas, geral: null, dps: null, drs: [], circ: [] }, x;
    if (h[7]) { x = /^(\d{1,2})\/(\d{1,2})$/.exec(h[7]); if (!x) return null; d.parte = { k: +x[1], n: +x[2] }; }
    if (L[1]) { x = L[1].split(","); d.geral = { In: nn(x[0]), polos: Math.min(4, nn(x[1]) || 1), mod: nn(x[2]) || Math.min(4, nn(x[1]) || 1), mm: nn(x[3]) }; }
    if (L[2]) { x = L[2].split(","); d.dps = { n: Math.min(8, nn(x[0]) || 0), kA: nn(x[1]), iimp: nn(x[2]), classe: x[3] || "II" }; }
    var ambs = L[4] ? L[4].split(G3) : [];
    var rec = L.slice(5); if (rec.length > 200) return null;
    d.circ = rec.map(function (r, i) {
      if (r === "") return null;
      if (r.charAt(0) === "-" && r.indexOf(U) < 0) return { oculto: true, id: String(i + 1), mod: Math.min(12, nn(r.slice(1)) || 1), ambs: [] };
      var f = r.split(U), polos = Math.min(4, nn(f[4]) || 1);
      return { id: f[0] || String(i + 1), nome: f[1] === "\u0001" ? "Iluminação" : (f[1] === "\u0002" ? "Tomadas" : txt(f[1])),
        ambs: f[2] ? f[2].split(".").map(function (k) { return txt(ambs[nn(k)]); }) : [], disj: nn(f[3]), polos: polos, secao: nn(f[5]), fases: txt(f[6]),
        tensao: f[7] === "-" ? null : nn(f[7] || h[5]), curva: f[8] === "-" ? "" : (f[8] || h[6]), mod: Math.min(12, nn(f[9]) || polos), mm: nn(f[10]) };
    });
    if (L[3]) d.drs = L[3].split(";").map(function (s) { var y = s.split(","); return { id: y[0], In: nn(y[1]), polos: nn(y[2]) >= 4 ? 4 : 2, mA: nn(y[3]) || 30, c: y[4] ? y[4].split(".").map(function (k) { return nn(k); }) : [] }; });
    return d;
  }
  /* "#v=e&d=…" (etiquetas) ou "#d=…" (diagrama) — o que a página recebe em location.hash */
  function lerHash(hash) {
    var o = { vista: "diagrama", codigo: "" };
    txt(hash).replace(/^#/, "").split("&").forEach(function (p) { var i = p.indexOf("="), k = p.slice(0, i), val = p.slice(i + 1); if (i < 0) return; try { val = decodeURIComponent(val); } catch (e) {} if (k === "d") o.codigo = val; else if (k === "v" && val === "e") o.vista = "etiquetas"; });
    return o;
  }
  function prefixo(vista, base) { return (base || BASE) + (vista === "etiquetas" ? "#v=e&d=" : "#d="); }

  /* ============================================================ 4. O QR (só onde há a biblioteca: programa e Node) */
  function libQR(opc) { if (opc && opc.qrcode) return opc.qrcode; if (global.qrcode) return global.qrcode; if (typeof require === "function") { try { return require("./vendor/qrcode.min.js"); } catch (e) {} } return null; }
  function matriz(pre, code, nivel, opc) {
    var lib = libQR(opc); if (!lib) return null;
    try { var q = lib(0, nivel || "M"); q.addData(pre, "Byte"); q.addData(code, "Alphanumeric"); q.make(); return { n: q.getModuleCount(), escuro: function (r, c) { return q.isDark(r, c); }, url: pre + code, nivel: nivel || "M" }; } catch (e) { return null; }
  }
  /* encurta só o TEXTO (nunca número): nomes e ambientes cortados em `max` letras */
  function encurtado(d, max) {
    var o = JSON.parse(JSON.stringify(d));
    function c(s) { return s && s.length > max ? s.slice(0, max - 1).replace(/[ ,]+$/, "") + "." : s; }
    o.circ.forEach(function (x) { if (!x || x.oculto) return; x.nome = c(x.nome); x.ambs = arr(x.ambs).map(c); if (x.ambs.length > 3) x.ambs = x.ambs.slice(0, 2).concat(["+" + (x.ambs.length - 2)]); });
    return o;
  }
  function parteDe(d, k, n) {
    var o = JSON.parse(JSON.stringify(d)), tot = o.circ.length, por = Math.ceil(tot / n);
    o.circ = o.circ.map(function (c, i) { return c && (i < (k - 1) * por || i >= k * por) ? { oculto: true, id: c.id, mod: c.mod || c.polos || 1, ambs: [] } : c; });
    o.parte = { k: k, n: n };
    return o;
  }
  /* o QR que cabe: até `maxModulos` (padrão 105 = 56,5 mm com módulo de 0,5 mm e a margem de 4). Inteiro; textos menores;
     por fim em partes (cada QR é um quadro completo "parte k de n"). Diz sempre o que fez. */
  function prepararQR(d, opc) {
    opc = opc || {};
    var max = opc.maxModulos || 105, avisos = [], passos = [null, 24, 16, 11];
    function tenta(x) {
      var code = codificar(x), a = matriz(prefixo("diagrama", opc.base), code, "M", opc), b = matriz(prefixo("etiquetas", opc.base), code, "M", opc);
      return a && b && b.n <= max && a.n <= max ? { codigo: code, dados: x, diagrama: a, etiquetas: b, n: Math.max(a.n, b.n) } : null;
    }
    if (!libQR(opc)) return { ok: false, partes: [], avisos: ["O gerador de QR não carregou."] };
    for (var i = 0; i < passos.length; i++) {
      var r = tenta(passos[i] ? encurtado(d, passos[i]) : d);
      if (r) { if (passos[i]) avisos.push("QR: nomes e ambientes encurtados para " + passos[i] + " letras para o código caber."); return { ok: true, partes: [r], encurtado: passos[i] || 0, avisos: avisos }; }
    }
    for (var n = 2; n <= 6; n++) {
      var ps = [], ok = true;
      for (var k = 1; k <= n && ok; k++) { var p = tenta(parteDe(encurtado(d, 24), k, n)); if (p) ps.push(p); else ok = false; }
      if (ok) { avisos.push("QR: o quadro não cabe num código só; saiu em " + n + " partes."); if (n > 2) avisos.push("A prancha mostra só os QR das partes 1 e 2: para o quadro inteiro, imprima direto em \"Gerar documentos elétricos\"."); return { ok: true, partes: ps, encurtado: 24, avisos: avisos }; }
    }
    return { ok: false, partes: [], avisos: ["O quadro é grande demais para o QR: use a impressão direta do programa."] };
  }

  /* ============================================================ 5. DESENHO
   * ⚠ A mesma assinatura do AcoPranchas.Desenho (linha, ret, fundo, cheio, texto): o bloco da prancha desenha direto nele
   * (e sai no PDF e no DXF); a folha e as etiquetas usam este SVG próprio, que a página também usa. */
  var PENAS = { fino: [0.15, "#5b6672"], medio: [0.3, "#1b2531"], forte: [0.6, "#0f2740"], corte: [0.2, "#444", "1.4 1"], barra: [1.1, "#0f2740"], terra: [0.3, "#2e8b3e"], claro: [0.15, "#c9d1da"], dr: [0.3, "#b3261e"] };
  /* avanços da Arial (milésimos do corpo), caracteres 32–126; letra acentuada mede como a letra sem acento.
     ⚠ Aqui h é a altura da MAIÚSCULA (corpo = h / 0,72): com a estimativa por média a advertência saía da folha. */
  var ARIAL = [278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,
    667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,
    556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584];
  function emMil(s) {
    var w = 0, i, k; s = txt(s); if (s.normalize) s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    for (i = 0; i < s.length; i++) { k = s.charCodeAt(i); w += k >= 32 && k <= 126 ? ARIAL[k - 32] : (k === 8212 ? 1000 : 600); }
    return w;
  }
  function largura(s, h, negrito) { return emMil(s) / 1000 * h / 0.72 * (negrito ? 1.07 : 1); }
  function quebrar(s, h, max, negrito) {
    var out = [], at = "";
    txt(s).split(/\s+/).forEach(function (p) { if (!p) return; var t = at ? at + " " + p : p; if (at && largura(t, h, negrito) > max) { out.push(at); at = p; } else at = t; });
    if (at) out.push(at);
    return out;
  }
  /* em = true: h é o CORPO da letra (como no AcoPranchas.Desenho), para a prova do bloco sair igual à prancha */
  function Svg(w, h, em) { this.w = w; this.h = h; this.em = !!em; this.s = []; }
  Svg.prototype.pena = function (c) { var p = PENAS[c] || PENAS.medio; return ' stroke="' + p[1] + '" stroke-width="' + p[0] + '"' + (p[2] ? ' stroke-dasharray="' + p[2] + '"' : ""); };
  Svg.prototype.linha = function (x1, y1, x2, y2, c) { this.s.push('<line x1="' + n2(x1) + '" y1="' + n2(y1) + '" x2="' + n2(x2) + '" y2="' + n2(y2) + '"' + this.pena(c) + "/>"); };
  Svg.prototype.ret = function (x, y, w, h, c, extra) { this.s.push('<rect x="' + n2(x) + '" y="' + n2(y) + '" width="' + n2(w) + '" height="' + n2(h) + '" fill="none"' + this.pena(c) + (extra || "") + "/>"); };
  Svg.prototype.fundo = function (x, y, w, h, cor) { this.s.push('<rect x="' + n2(x) + '" y="' + n2(y) + '" width="' + n2(w) + '" height="' + n2(h) + '" fill="' + (cor || "#fff") + '"/>'); };
  Svg.prototype.cheio = function (l, cor) { this.s.push('<polygon points="' + l.map(function (p) { return n2(p[0]) + "," + n2(p[1]); }).join(" ") + '" fill="' + (cor || "#000") + '"/>'); };
  Svg.prototype.arco = function (x, y, w, c) { this.s.push('<path d="M' + n2(x) + " " + n2(y) + " Q" + n2(x + w / 2) + " " + n2(y - w * 0.62) + " " + n2(x + w) + " " + n2(y) + '" fill="none"' + this.pena(c) + "/>"); };
  /* o: al "E"|"C"|"D", peso (negrito), cor, rot (graus), max (mm: aperta o texto para caber, nunca passa) */
  Svg.prototype.texto = function (x, y, s, h, o) {
    o = o || {}; var t = txt(s); if (!t) return;
    var a = o.al === "C" ? "middle" : (o.al === "D" ? "end" : "start"), corpo = this.em ? h : h / 0.72, aperta = o.max && emMil(t) / 1000 * corpo * (o.peso ? 1.07 : 1) > o.max;
    this.s.push('<text x="' + n2(x) + '" y="' + n2(y) + '" font-size="' + n2(corpo) + '" text-anchor="' + a + '"' + (o.peso ? ' font-weight="700"' : "") + ' fill="' + (o.cor || "#111820") + '"' +
      (o.rot ? ' transform="rotate(' + n2(o.rot) + " " + n2(x) + " " + n2(y) + ')"' : "") + (aperta ? ' textLength="' + n2(o.max) + '" lengthAdjust="spacingAndGlyphs"' : "") + ">" + esc(t) + "</text>");
  };
  Svg.prototype.fim = function (titulo, attr) {
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + this.w + 'mm" height="' + this.h + 'mm" viewBox="0 0 ' + this.w + " " + this.h + '" font-family="Arial, Helvetica, sans-serif"' + (attr || "") + "><title>" + esc(titulo) + '</title><rect width="' + this.w + '" height="' + this.h + '" fill="#fff"/>' + this.s.join("") + "</svg>";
  };

  /* ---------------- textos de um circuito */
  function atende(c) { return c.nome || "Circuito"; }
  function onde(c) { return arr(c.ambs).join(", "); }
  function amp(x) { return x == null ? "?" : br(x) + " A"; }
  function polosTxt(p) { return p === 4 ? "tetrapolar" : (p === 3 ? "tripolar" : (p === 2 ? "bipolar" : "monopolar")); }
  function tituloParte(d) { return d.parte ? "parte " + d.parte.k + " de " + d.parte.n : ""; }
  function resumo(d, L) {
    var o = [];
    if (d.geral) o.push("Disjuntor geral " + amp(d.geral.In) + ", " + polosTxt(d.geral.polos));
    o.push(d.circ.filter(function (c) { return c; }).length + " circuitos");
    if (arr(d.drs).length) o.push("DR 30 mA: " + d.drs.length);
    if (d.dps) o.push("DPS classe " + d.dps.classe + " (" + d.dps.n + " un.)");
    o.push(L.modulos + " módulos (" + L.filasQuadro + " x " + L.capFil + "), " + L.reserva + " de reserva");
    return o;
  }

  /* ---------------- FOLHA DO PAINEL (A4 ou A5, em pé): o unifilar E a tabela na mesma linha de cada circuito */
  function svgFolha(d, opc) {
    opc = opc || {};
    var a5 = opc.formato === "A5", W = a5 ? 148 : 210, H = a5 ? 210 : 297, M = a5 ? 8 : 12, U0 = W - 2 * M;
    var cols = a5 ? [22, 9, 49, 14, 8, 13, 8, 9] : [34, 13, 65, 18, 11, 18, 11, 16];
    var nomes = ["Unifilar", "Circ.", "O que atende / ambientes", "Disjuntor", "Curva", "Seção", "Fase", "DR"];
    var f = a5 ? 2.0 : 2.5, L = layout(d);
    var linhas = L.itens.filter(function (it) { return it.tipo === "disj" && d.circ[it.i] && !d.circ[it.i].oculto; });
    var fa = a5 ? 1.9 : 2.3, adv = [];
    ADVERTENCIA.forEach(function (p) { adv.push(quebrar(p, fa, U0 - 8)); });
    var hAdv = 9 + (adv[0].length + adv[1].length) * fa * 1.5 + 4;
    var yTab0 = M + (a5 ? 30 : 38), hCab = 6, hEnt = a5 ? 10 : 12, pe = 8;
    var dispon1 = H - M - pe - hAdv - 3 - yTab0 - hCab - hEnt, yTabN = M + (a5 ? 14 : 18), disponN = H - M - pe - yTabN - hCab;
    var hMin = a5 ? 6.4 : 7.4, hMax = a5 ? 9 : 11.5, hr = Math.max(hMin, Math.min(hMax, dispon1 / Math.max(1, linhas.length)));
    var por1 = Math.max(1, Math.floor(dispon1 / hr + 1e-6)), porN = Math.max(1, Math.floor(disponN / hr + 1e-6));
    var paginas = [linhas.slice(0, por1)]; for (var i = por1; i < linhas.length; i += porN) paginas.push(linhas.slice(i, i + porN));
    return paginas.map(function (pg, ip) {
      var D = new Svg(W, H), x0 = M, y;
      D.fundo(x0, M, U0, 1.6, "#0f2740");
      D.texto(x0, M + (a5 ? 6.5 : 8), "QUADRO DE DISTRIBUIÇÃO", a5 ? 2.3 : 3, { cor: "#5b6672" });
      D.texto(x0, M + (a5 ? 13 : 17), d.q, a5 ? 5 : 7, { peso: 1, max: U0 * 0.5 });
      D.texto(x0 + U0, M + (a5 ? 6.5 : 8), "Revisão " + d.rev, a5 ? 2.6 : 3.2, { al: "D", peso: 1 });
      D.texto(x0 + U0, M + (a5 ? 11 : 13.5), "Data " + d.data, a5 ? 2.3 : 2.8, { al: "D" });
      D.texto(x0 + U0, M + (a5 ? 15 : 18.5), "folha " + (ip + 1) + " de " + paginas.length + (d.parte ? " · QR " + tituloParte(d) : ""), a5 ? 2 : 2.3, { al: "D", cor: "#5b6672" });
      if (ip === 0) {
        var rs = resumo(d, L), ry = M + (a5 ? 20 : 25);
        quebrar(rs.join("  ·  "), a5 ? 2.1 : 2.7, U0).forEach(function (s, k) { D.texto(x0, ry + k * (a5 ? 3.3 : 4.3), s, a5 ? 2.1 : 2.7); });
        y = yTab0;
      } else y = yTabN;
      /* cabeçalho */
      D.fundo(x0, y, U0, hCab, "#0f2740");
      var x = x0; nomes.forEach(function (nm, k) { D.texto(x + (k === 2 ? 1.5 : cols[k] / 2), y + 4, nm, f * 0.88, { al: k === 2 ? "E" : "C", peso: 1, cor: "#ffffff", max: cols[k] - 1 }); x += cols[k]; });
      y += hCab;
      var xb = x0 + (a5 ? 3 : 4.5), xd = x0 + cols[0] * 0.5, xs = x0 + cols[0] * 0.66, wdj = a5 ? 3.4 : 5;
      var yBus0 = y;
      if (ip === 0) {
        /* a linha de entrada: geral, DPS e a terra */
        var ym = y + hEnt * 0.62;
        D.linha(x0, ym, x0 + 2, ym, "medio"); arcoEm(D, x0 + 2, ym, wdj); D.linha(x0 + 2 + wdj, ym, x0 + 2 + wdj + 3, ym, "medio");
        D.linha(xb, ym, xb, y + hEnt, "barra");
        D.linha(x0 + 2 + wdj + 3, ym, x0 + cols[0] - 2, ym, "medio");
        D.texto(x0 + cols[0] + 1.5, ym + 0.8, "ENTRADA" + (d.geral ? "  ·  disjuntor geral " + amp(d.geral.In) + " (" + polosTxt(d.geral.polos) + ")" : "  ·  sem disjuntor geral informado"), f, { peso: 1, max: U0 - cols[0] - (d.dps ? 50 : 3) });
        if (d.dps) {
          var xp = x0 + cols[0] * 0.62;
          D.linha(xp, ym, xp, ym + 1.2, "medio"); D.ret(xp - 2.2, ym + 1.2, 4.4, hEnt * 0.28, "medio"); D.linha(xp, ym + 1.2 + hEnt * 0.28, xp, y + hEnt - 0.6, "terra"); D.linha(xp - 1.6, y + hEnt - 0.6, xp + 1.6, y + hEnt - 0.6, "terra");
          D.texto(x0 + U0 - 1.5, ym + 0.8, "DPS classe " + d.dps.classe + (d.dps.kA != null ? " " + br(d.dps.kA) + " kA" : (d.dps.iimp != null ? " Iimp " + br(d.dps.iimp) + " kA" : "")) + " (" + d.dps.n + " un.)", f * 0.9, { al: "D" });
        }
        y += hEnt; D.linha(x0, y, x0 + U0, y, "claro"); yBus0 = y;
      }
      /* as linhas dos circuitos */
      var yUlt = yBus0, grupos = {};
      pg.forEach(function (it, k) {
        var c = d.circ[it.i], yr = y + k * hr, ym = yr + hr * 0.55;
        if (k % 2) D.fundo(x0 + cols[0], yr, U0 - cols[0], hr, "#f1f4f8");
        D.linha(x0, yr + hr, x0 + U0, yr + hr, "claro");
        var xx = x0 + cols[0];
        D.texto(xx + cols[1] / 2, ym + f * 0.45, c.id, f * 1.35, { al: "C", peso: 1, max: cols[1] - 1 }); xx += cols[1];
        var o = onde(c);
        D.texto(xx + 1.5, o ? ym - f * 0.3 : ym + f * 0.45, atende(c), f * 1.08, { peso: 1, max: cols[2] - 3 });
        if (o) D.texto(xx + 1.5, ym + f * 1.15, o, f * 0.88, { cor: "#47525e", max: cols[2] - 3 });
        xx += cols[2];
        D.texto(xx + cols[3] / 2, c.tensao != null ? ym - f * 0.3 : ym + f * 0.45, amp(c.disj), f * 1.2, { al: "C", peso: 1 });
        if (c.tensao != null) D.texto(xx + cols[3] / 2, ym + f * 1.15, br(c.tensao) + " V" + (c.polos > 1 ? " · " + c.polos + "P" : ""), f * 0.85, { al: "C", cor: "#47525e", max: cols[3] - 1 });
        xx += cols[3];
        D.texto(xx + cols[4] / 2, ym + f * 0.45, c.curva || "-", f, { al: "C" }); xx += cols[4];
        D.texto(xx + cols[5] / 2, ym + f * 0.45, c.secao != null ? br(c.secao) + " mm²" : "-", f, { al: "C", max: cols[5] - 1 }); xx += cols[5];
        D.texto(xx + cols[6] / 2, ym + f * 0.45, c.fases ? c.fases.split("").join("+") : "-", f, { al: "C", max: cols[6] - 0.6 }); xx += cols[6];
        D.texto(xx + cols[7] / 2, ym + f * 0.45, it.dr != null ? d.drs[it.dr].id : "-", f * 0.95, { al: "C", cor: it.dr != null ? "#b3261e" : "#47525e", max: cols[7] - 0.6 });
        if (it.dr != null) (grupos[it.dr] = grupos[it.dr] || []).push(ym);
        var de = it.dr != null ? xd : xb;
        D.linha(de, ym, xs, ym, "medio"); arcoEm(D, xs, ym, wdj); D.linha(xs + wdj, ym, x0 + cols[0] - 1, ym, "medio");
        yUlt = it.dr != null ? Math.max(yUlt, grupos[it.dr][0]) : ym;
      });
      Object.keys(grupos).forEach(function (j) {
        var ys = grupos[j], g = d.drs[j], y1 = ys[0], wq = a5 ? 3.6 : 5;
        D.linha(xb, y1, xd, y1, "medio");
        var xq = (xb + xd) / 2 - wq / 2; D.fundo(xq, y1 - hr * 0.26, wq, hr * 0.52, "#ffffff"); D.ret(xq, y1 - hr * 0.26, wq, hr * 0.52, "dr");
        D.texto(xq + wq / 2, y1 + f * 0.33, "DR", f * 0.72, { al: "C", cor: "#b3261e", peso: 1 });
        D.texto(xq + wq / 2, y1 - hr * 0.26 - 0.5, amp(g.In), f * 0.72, { al: "C", cor: "#b3261e" });
        D.linha(xd, ys[0], xd, ys[ys.length - 1], "forte");
      });
      if (pg.length) D.linha(xb, yBus0, xb, yUlt, "barra");
      var yf = y + pg.length * hr;
      D.ret(x0, ip === 0 ? yTab0 : yTabN, U0, yf - (ip === 0 ? yTab0 : yTabN), "medio");
      if (ip === 0) {
        var ya = H - M - pe - hAdv;
        D.fundo(x0, ya, U0, hAdv, "#fff6d6"); D.ret(x0, ya, U0, hAdv, "forte"); D.fundo(x0, ya, U0, 6.4, "#f4b400");
        D.texto(x0 + U0 / 2, ya + 4.6, "ADVERTÊNCIA", a5 ? 2.8 : 3.4, { al: "C", peso: 1 });
        var yy = ya + 6.4 + fa * 1.7;
        adv.forEach(function (ls) { ls.forEach(function (s) { D.texto(x0 + 4, yy, s, fa, { max: U0 - 8 }); yy += fa * 1.5; }); yy += 1.6; });
      }
      D.texto(x0, H - M - 2, FONTE_ADV + " (advertência) e 6.1.5.4 (identificação dos circuitos). Manter esta folha no quadro.", a5 ? 1.8 : 2.1, { cor: "#5b6672", max: U0 });
      return D.fim("Diagrama do painel " + d.q + " " + d.rev, ' data-painel="folha"');
    });
  }
  function arcoEm(D, x, y, w) {
    if (D.arco) { D.arco(x, y, w, "medio"); return; }
    D.linha(x, y, x + w * 0.5, y - w * 0.34, "medio"); D.linha(x + w * 0.5, y - w * 0.34, x + w, y, "medio");
  }

  /* ---------------- ETIQUETAS 1:1 (A4 deitado) */
  var ETQ_H = 24;
  function rotuloDe(d, it) {
    if (it.tipo === "geral") return { n: "GERAL", a: "Desliga o quadro", b: "", r: d.geral ? amp(d.geral.In) : "" };
    if (it.tipo === "dps") return { n: "DPS", a: "Proteção contra surtos", b: "", r: "" };
    if (it.tipo === "dr") { var g = d.drs[it.j], ids = arr(g.c).map(function (i) { return d.circ[i] ? d.circ[i].id : ""; }); return { n: g.id, a: ids.length > 1 ? "Protege os circuitos " + ids.join(" ") : "Protege o circuito " + ids.join(""), b: "", r: amp(g.In) + " 30 mA" }; }
    if (it.tipo === "disj") { var c = d.circ[it.i]; return { n: c.id, a: atende(c), b: onde(c), ambs: arr(c.ambs), r: amp(c.disj) }; }
    return { n: "", a: "RESERVA", b: "", r: "" };
  }
  function etiqueta(D, x, y, w, h, d, it) {
    var r = rotuloDe(d, it), u = w - 1.4, cx = x + w / 2;
    D.fundo(x, y, w, h, it.tipo === "reserva" ? "#f4f4f4" : "#ffffff");
    if (it.tipo !== "reserva") D.fundo(x, y, w, 6.6, it.tipo === "dr" ? "#f6dcda" : (it.tipo === "disj" ? "#e7edf5" : "#ffe9a8"));
    if (r.n) D.texto(cx, y + 5.1, r.n, 3.9, { al: "C", peso: 1, max: u });
    var ln = quebrar(r.a, 1.9, u, true).slice(0, 3), yy = y + (r.n ? 9.6 : h / 2);
    ln.forEach(function (s) { D.texto(cx, yy, s, 1.9, { al: "C", peso: 1, max: u }); yy += 2.55; });
    if (r.b) {
      /* muitos ambientes: diz quantos ficaram de fora ("e mais 3"), em vez de cortar o texto no meio */
      var cabem = Math.max(0, Math.floor((y + h - 4.6 - yy) / 2.15) + 1), lb = quebrar(r.b, 1.6, u), na = arr(r.ambs).length;
      for (var k = na - 1; k >= 1 && lb.length > cabem; k--) lb = quebrar(r.ambs.slice(0, k).join(", ") + " e mais " + (na - k), 1.6, u);
      lb.slice(0, cabem).forEach(function (s) { D.texto(cx, yy + 0.2, s, 1.6, { al: "C", cor: "#47525e", max: u }); yy += 2.15; });
    }
    if (r.r) D.texto(cx, y + h - 1.3, r.r, 2.1, { al: "C", max: u });
  }
  function svgEtiquetas(d, opc) {
    opc = opc || {};
    var W = 297, H = 210, M = 10, U0 = W - 2 * M, L = layout(d), paginas = [], D = null, y = 0;
    function nova() {
      D = new Svg(W, H); paginas.push(D);
      D.texto(M, M + 4, "ETIQUETAS DOS DISJUNTORES - " + d.q + " - revisão " + d.rev + " - " + d.data + (d.parte ? " - " + tituloParte(d) : ""), 3.6, { peso: 1, max: U0 * 0.62 });
      D.texto(M + U0, M + 4, "IMPRIMIR EM 100 %, SEM AJUSTAR À PÁGINA", 3.4, { al: "D", peso: 1, cor: "#b3261e" });
      /* a régua de conferência: 100 mm */
      var yr = M + 12; D.linha(M, yr, M + 100, yr, "medio");
      for (var k = 0; k <= 100; k += 5) D.linha(M + k, yr, M + k, yr - (k % 10 ? 1.4 : 2.8), "medio");
      D.texto(M, yr + 3.4, "0", 2.1, { al: "C" }); D.texto(M + 50, yr + 3.4, "50", 2.1, { al: "C" }); D.texto(M + 100, yr + 3.4, "100 mm", 2.1, { al: "C" });
      D.texto(M + 112, yr, "Confira com uma régua: este traço tem de medir 100 mm. Recorte na linha tracejada.", 2.4, { max: U0 - 112 });
      y = M + 21;
    }
    function precisa(h) { if (y + h > H - M) nova(); }
    nova();
    var filas = [], i; for (i = 0; i < L.filas; i++) filas.push([]);
    L.itens.forEach(function (it) { filas[it.fileira].push(it); });
    function visivel(it) { return !(it.tipo === "disj" && d.circ[it.i] && d.circ[it.i].oculto); }
    function larg(it) { return it.tipo === "reserva" ? PASSO : it.mm; }
    precisa(6 + ETQ_H + 4); D.texto(M, y + 3, "1. Tira por fileira (mesma ordem do quadro, da esquerda para a direita)", 2.8, { peso: 1 }); y += 6;
    filas.forEach(function (fl, k) {
      if (!fl.length) return;
      /* a tira que passa da folha é dividida na divisa de uma peça */
      var pedacos = [[]], w = 0;
      fl.forEach(function (it) { if (w + larg(it) > U0 + 0.01 && pedacos[pedacos.length - 1].length) { pedacos.push([]); w = 0; } pedacos[pedacos.length - 1].push(it); w += larg(it); });
      pedacos.forEach(function (ped, j) {
        precisa(4 + ETQ_H + 4);
        var fora = k >= L.filasQuadro;
        D.texto(M, y + 2.6, "Fileira " + (k + 1) + (pedacos.length > 1 ? " (pedaço " + (j + 1) + ")" : "") + (fora ? " - NÃO CABE no quadro do modelo" : ""), 2.2, { cor: fora ? "#b3261e" : "#47525e" });
        y += 4;
        var x = M;
        ped.forEach(function (it) {
          if (visivel(it)) etiqueta(D, x, y, larg(it), ETQ_H, d, it);
          D.ret(x, y, larg(it), ETQ_H, "corte", ' data-etq="tira" data-tipo="' + it.tipo + '"' + (it.tipo === "disj" ? ' data-circ="' + esc(d.circ[it.i].id) + '"' : "") + ' data-fileira="' + (k + 1) + '"');
          x += larg(it);
        });
        y += ETQ_H + 3;
      });
    });
    var avulsas = L.itens.filter(function (it) { return it.tipo !== "reserva" && visivel(it); });
    precisa(8 + ETQ_H); y += 3; D.texto(M, y + 3, "2. Etiquetas avulsas (mesma largura de cada disjuntor)", 2.8, { peso: 1 }); y += 6;
    var x = M;
    avulsas.forEach(function (it) {
      if (x + larg(it) > M + U0 + 0.01) { x = M; y += ETQ_H + 3; }
      if (y + ETQ_H > H - M) { nova(); x = M; }
      etiqueta(D, x, y, larg(it), ETQ_H, d, it);
      D.ret(x, y, larg(it), ETQ_H, "corte", ' data-etq="avulsa" data-tipo="' + it.tipo + '"' + (it.tipo === "disj" ? ' data-circ="' + esc(d.circ[it.i].id) + '"' : ""));
      x += larg(it) + 2.5;
    });
    return paginas.map(function (p, ip) { p.texto(M + U0, H - M + 4, "folha " + (ip + 1) + " de " + paginas.length, 2, { al: "D", cor: "#5b6672" }); return p.fim("Etiquetas dos disjuntores " + d.q + " " + d.rev, ' data-painel="etiquetas"'); });
  }

  /* ---------------- o documento de impressão (programa e página): uma folha por página, no tamanho real */
  function cssImpressao(formato) {
    var s = formato === "etiquetas" ? "A4 landscape" : (formato === "A5" ? "A5 portrait" : "A4 portrait");
    return "@page{size:" + s + ";margin:0}@media print{html,body{margin:0;padding:0;background:#fff}.nao-imprime{display:none!important}.folha{margin:0!important;box-shadow:none!important;page-break-after:always;break-after:page}.folha:last-child{page-break-after:auto;break-after:auto}}";
  }
  function htmlImpressao(svgs, opc) {
    opc = opc || {};
    return "<!doctype html><html lang=\"pt-BR\"><head><meta charset=\"utf-8\"><title>" + esc(opc.titulo || "Painel do quadro") + "</title><style>" + cssImpressao(opc.formato) +
      "body{margin:0;background:#dfe4ea;font-family:Arial,sans-serif}.folha{margin:10px auto;width:max-content;background:#fff;box-shadow:0 2px 10px rgba(0,0,0,.2)}.folha svg{display:block}.barra{position:sticky;top:0;background:#0f2740;color:#fff;padding:10px 14px;display:flex;gap:12px;align-items:center}.barra button{font-size:15px;font-weight:700;padding:8px 18px;border:0;border-radius:6px;cursor:pointer}</style></head><body>" +
      "<div class=\"barra nao-imprime\"><button onclick=\"window.print()\">Imprimir</button><span>" + esc(opc.dica || "Imprima em 100 % (tamanho real), sem ajustar à página.") + "</span></div>" +
      svgs.map(function (s) { return "<div class=\"folha\">" + s + "</div>"; }).join("") + "</body></html>";
  }

  /* ============================================================ 6. O BLOCO DA PRANCHA (120 × 90 mm)
   * Quadro de porta aberta com o diagrama colado na porta e os dois QR. D = qualquer desenhista com linha, ret, fundo,
   * cheio e texto (AcoPranchas.Desenho na prancha, Svg na prova). Nenhuma letra abaixo de 2 mm. */
  var BW = 120, BH = 90;
  /* na folha da porta cabem poucas letras: o nome do programa vira o nome curto de quadro */
  function curto(c) { return atende(c).replace(/^Iluminação\b/, "Luz").replace(/^Tomadas\b/, "Tomadas").replace(/^Ar-condicionado\b/, "Ar cond.").replace(/^Máquina de lavar roupas\b/, "Lava-roupas").replace(/ elétric[oa]\b/, ""); }
  function blocoPainel(D, x, y, d, qr, opc) {
    opc = opc || {};
    var cam = opc.cam || { fino: "fino", medio: "medio", forte: "forte", texto: "medio" };
    var parte = qr && qr.partes && qr.partes[0] || null, partes = qr && qr.partes || [];
    function T(px, py, s, h, o) { o = o || {}; o.attr = ' data-cam="' + cam.texto + '"'; D.texto(px, py, s, h, o); }
    function L(a, b, c, e, k) { D.linha(a, b, c, e, cam[k || "medio"], ' data-cam="' + cam[k || "medio"] + '"'); }
    function Rt(a, b, w, h, k) { D.ret(a, b, w, h, cam[k || "medio"], ' data-cam="' + cam[k || "medio"] + '"'); }
    var larg = opc.larg || largura;
    function fit(s, h, max) { s = txt(s); if (larg(s, h) <= max) return s; while (s.length && larg(s + ".", h) > max) s = s.slice(0, -1); return s ? s.replace(/[ ,]+$/, "") + "." : ""; }
    var Ly = layout(d);
    T(x, y + 3.2, fit("PAINEL DO QUADRO " + d.q + " - PORTA ABERTA", 2.8, BW - 26), 2.8, { peso: 0.2 });
    T(x + BW, y + 3.2, d.rev + " - " + d.data, 2, { al: "D" });
    /* os QR primeiro: o tamanho deles decide a altura do desenho */
    var nq = parte ? parte.n : 0, mm = parte ? Math.max(0.5, Math.min(0.55, 54 / (nq + 8))) : 0, sq = parte ? (nq + 8) * mm : 0;
    var yQ = y + BH - sq - 4.6, hD = (parte ? yQ - y - 6.6 : BH - 7) , yD = y + 5.4;
    /* porta aberta, à esquerda: a folha do diagrama colada na face de dentro */
    var wP = 46, xp = x, hp = Math.max(18, hD);
    Rt(xp, yD, wP, hp, "forte"); D.fundo(xp + 1.4, yD + 1.4, wP - 2.8, hp - 2.8, "#ffffff"); Rt(xp + 1.4, yD + 1.4, wP - 2.8, hp - 2.8, "fino");
    var circs = Ly.itens.filter(function (it) { return it.tipo === "disj" && d.circ[it.i] && !d.circ[it.i].oculto; });
    var pl = 2.4, cabem = Math.max(1, Math.floor((hp - 6.8) / pl)), ncol = Math.max(1, Math.ceil(circs.length / cabem)), wc = (wP - 5) / ncol;
    T(xp + wP / 2, yD + 4.4, fit("DIAGRAMA " + d.q + (d.geral ? " - GERAL " + amp(d.geral.In) : ""), 2, wP - 4), 2, { al: "C", peso: 0.2 });
    if (ncol > 4) T(xp + wP / 2, yD + hp / 2 + 1, fit(circs.length + " circuitos: ver o QR", 2.2, wP - 4), 2.2, { al: "C" });
    else circs.forEach(function (it, k) {
      var c = d.circ[it.i], col = Math.floor(k / cabem), xx = xp + 2.6 + col * wc, yy = yD + 7.4 + (k % cabem) * pl, tique = ncol < 4;
      if (tique) { L(xx, yy - 2.1, xx, yy + 0.4, "forte"); L(xx, yy - 0.8, xx + 1.6, yy - 0.8, "fino"); }
      T(xx + (tique ? 2.2 : 0), yy, fit(c.id + " " + amp(c.disj).replace(" ", "") + (ncol === 1 ? " " + (larg(atende(c), 2) > wc - 14 ? curto(c) : atende(c)) + (onde(c) ? " - " + onde(c) : "") : (ncol === 2 ? " " + curto(c) : "")), 2, wc - (tique ? 2.6 : 0.4)), 2);
    });
    /* dobradiça e o quadro montado, à direita */
    L(x + wP + 0.8, yD + hp * 0.18, x + wP + 0.8, yD + hp * 0.32, "forte"); L(x + wP + 0.8, yD + hp * 0.68, x + wP + 0.8, yD + hp * 0.82, "forte");
    var xq = x + wP + 2, wq = BW - wP - 2, hq = hp, nf = Ly.filas, pm = Math.min(5.6, (wq - 4) / Ly.capFil), hf = Math.min(13, (hq - 2.4) / nf);
    Rt(xq, yD, wq, hq, "forte"); Rt(xq + 1, yD + 1, wq - 2, hq - 2, "fino");
    var x0 = xq + (wq - pm * Ly.capFil) / 2, y0 = yD + 1.2 + Math.max(0, (hq - 2.4 - hf * nf) / 2);
    Ly.itens.forEach(function (it, k) {
      /* fileira baixa (quadro grande): o rótulo vai DENTRO do disjuntor, no lugar do manípulo, em vez de invadir a fileira de baixo */
      var dentro = hf < 6.2, ax = x0 + it.coluna * pm, ay = y0 + it.fileira * hf, w = it.mod * pm, hd = dentro ? hf - 0.6 : hf - 3.4;
      if (it.tipo === "reserva") { Rt(ax + 0.15, ay + 0.3, w - 0.3, hd, "fino"); return; }
      D.fundo(ax + 0.15, ay + 0.3, w - 0.3, hd, it.tipo === "dr" ? "#f3d0d0" : "#eeeeee"); Rt(ax + 0.15, ay + 0.3, w - 0.3, hd, "medio");
      if (!dentro) D.fundo(ax + w * 0.28, ay + 0.3 + hd * 0.38, w * 0.44, hd * 0.28, "#1b2531");
      if (dentro) {
        var e2 = it.tipo === "disj" ? d.circ[it.i].id : (it.tipo === "dr" ? "DR" : (it.tipo === "geral" ? "G" : ""));
        if (e2 && hd >= 2.2 && larg(e2, 2) <= w - 0.2) T(ax + w / 2, ay + 0.3 + hd / 2 + 0.75, e2, 2, { al: "C" });
        return;
      }
      if (it.tipo === "dps") {   /* um rótulo só para os DPS vizinhos: um por módulo virava "DPSDPSDPS" */
        var ant = Ly.itens[k - 1]; if (ant && ant.tipo === "dps" && ant.fileira === it.fileira) return;
        var nq2 = 1; while (Ly.itens[k + nq2] && Ly.itens[k + nq2].tipo === "dps" && Ly.itens[k + nq2].fileira === it.fileira) nq2++;
        T(ax + nq2 * w / 2, ay + hd + 2.6, "DPS", 2, { al: "C" }); return;
      }
      var et = it.tipo === "disj" ? d.circ[it.i].id : (it.tipo === "dr" ? (larg(d.drs[it.j].id, 2) <= w - 0.1 ? d.drs[it.j].id : "DR") : "G");
      if (larg(et, 2) <= w - 0.1) T(ax + w / 2, ay + hd + 2.6, et, 2, { al: "C" });
      else T(ax + w / 2 + 0.75, ay + hd + 2.9, fit(et, 2, Math.max(3, hf - hd)), 2, { al: "C" });
    });
    if (!parte) { T(x + BW / 2, y + BH - 2, "QR não gerado: " + (qr && qr.avisos && qr.avisos[0] || ""), 2, { al: "C" }); return { w: BW, h: BH }; }
    /* os QR: parte única = diagrama à esquerda e etiquetas à direita; em partes = um por parte (a página tem as duas vistas) */
    var lista = partes.length === 1 ? [[parte.diagrama, "DIAGRAMA DO PAINEL"], [parte.etiquetas, "ETIQUETAS DOS DISJUNTORES"]] : partes.slice(0, 2).map(function (p, k) { return [p.diagrama, "PAINEL - PARTE " + (k + 1) + " DE " + partes.length]; });
    lista.forEach(function (q, k) {
      var qx = k === 0 ? x + 2 : x + BW - sq - 2;
      desenharQR(D, qx, yQ, mm, q[0]);
      T(qx + sq / 2, yQ + sq + 2.6, q[1], 2.1, { al: "C", peso: 0.2 });
    });
    var sobra = BW - 2 * sq - 8;
    if (sobra >= 16) { var yy = yQ + sq / 2 - 5; ["Aponte a", "câmera do", "celular para", "o QR e toque", "em Imprimir."].forEach(function (s, k) { T(x + BW / 2, yy + k * 3, fit(s, 2, sobra), 2, { al: "C" }); }); }
    /* sem espaço entre os dois QR a legenda de cada um já diz o que é: texto por cima do desenho, não */
    return { w: BW, h: BH, modulo: mm, qr: sq };
  }
  /* o QR em retângulos cheios (corridas por linha) no canto (x, y), já com a margem branca de 4 módulos */
  function desenharQR(D, x, y, mm, m) {
    var t = (m.n + 8) * mm; D.fundo(x, y, t, t, "#ffffff");
    for (var r = 0; r < m.n; r++) {
      var c = 0;
      while (c < m.n) {
        if (!m.escuro(r, c)) { c++; continue; }
        var c2 = c; while (c2 + 1 < m.n && m.escuro(r, c2 + 1)) c2++;
        var a = x + (4 + c) * mm, b = y + (4 + r) * mm, w = (c2 - c + 1) * mm;
        D.cheio([[a, b], [a + w, b], [a + w, b + mm], [a, b + mm]], "#000000", ' data-qr="1"');
        c = c2 + 1;
      }
    }
  }
  /* o bloco para o fluxo de tabelas da prancha (js/eleprancharef.js): null quando não há dados — a prancha segue sem ele */
  function blocoDaPrancha(PQ, opc, avisos) {
    if (!PQ || !PQ._A) return null;
    var r; try { r = deAnalise(PQ._A, { estado: PQ._estado, avaliarFam: opc && opc.avaliarFam, rev: opc && opc.revisao, data: opc && opc.data }); } catch (e) { r = { ok: false, motivo: e && e.message ? e.message : String(e) }; }
    if (!r.ok) { if (avisos) avisos.push("Painel do quadro: " + r.motivo); return null; }
    var qr = prepararQR(r.dados, {}), AP = dep("AcoPranchas", "./acopranchas.js");
    if (avisos) arr(qr.avisos).forEach(function (a) { avisos.push(a); });
    return { nome: "Painel do quadro (diagrama e etiquetas por QR)", w: BW, des: function (D, x, y) { blocoPainel(D, x, y, r.dados, qr, { larg: AP && AP.largTexto, cam: { fino: "REF-DET-F", medio: "REF-DET", forte: "REF-DET", texto: "ELE-TEXTO" } }); return BH; } };
  }

  var ElePainel = { VERSAO: 1, BASE: BASE, PASSO: PASSO, ADVERTENCIA: ADVERTENCIA, FONTE_ADVERTENCIA: FONTE_ADV, deAnalise: deAnalise, capacidade: capacidade, layout: layout,
    codificar: codificar, decodificar: decodificar, lerHash: lerHash, prefixo: prefixo, matriz: matriz, prepararQR: prepararQR, svgFolha: svgFolha, svgEtiquetas: svgEtiquetas,
    htmlImpressao: htmlImpressao, cssImpressao: cssImpressao, blocoPainel: blocoPainel, blocoDaPrancha: blocoDaPrancha, Svg: Svg, esc: esc, _montarTexto: montarTexto, _crc32: crc32, _para32: para32, _de32: de32, _comprimir: comprimir, _utf8: utf8 };
  global.ElePainel = ElePainel;
  if (typeof module !== "undefined" && module.exports) module.exports = ElePainel;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
