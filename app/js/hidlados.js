/* =====================================================================
 * hidlados.js — ABRIR E FECHAR SAÍDA NA CONEXÃO (motor puro, ES5, Node-testável; 24/12/2026). Global: HidLados.
 *
 * Pedido do RT da RA (24/12/2026): "onde tiver um joelho, ter a opção de colocar um tê ou uma cruzeta: ao clicar no joelho ele mostra todos os lados
 * onde pode sair um tubo; vira tê para o lado escolhido; mais um e vira cruzeta; o contrário é um menos; e o tê com medida diferente na saída, pelas
 * referências dos catálogos".
 *
 * A conexão NÃO é um objeto gravado: a rede (js/biminst.js) deduz a peça dos tubos que chegam no nó. Por isso abrir uma saída = pôr um TUBO CURTO DE ESPERA
 * no lado escolhido (a peça + 6 cm de tubo à mostra). A peça muda sozinha em toda parte: 3D, planta, orçamento e cálculo. O tubo segue da ponta da espera
 * pelo mesmo "+" de sempre (no mesmo eixo continua sendo o mesmo tubo, sem luva).
 *
 *   lados(estado, no, o)              → { ok, no, saidas:[{ dir, P, tipo, nome, dn, dns, op }], recusas:[{ dir, P, motivo }], fechar:[{ trecho, dir, P, dn, dns, nome, op }], motivo }
 *   abrir(estado, no, i, dn)          → { ok, op, trecho, tipo, nome } | { ok:false, motivo }
 *   fechar(estado, no, trecho)        → { ok, op, nome }   (só o tubo com a outra ponta solta: ramal ligado se apaga selecionando o ramal)
 *   mudarSaida(estado, no, trecho, dn)→ { ok, op }
 *   dnsDaSaida(material, sistema, dnLinha) → os DN de saída que TÊM peça no catálogo (tê igual + tê ou junção de redução)
 * `no` = o nó da rede (BimInst.rede(...).conexoes[i]: tipo, sistema, material, dn, x, y, z, ramos).
 *
 * ⚠ NENHUM LADO É OFERECIDO SEM PEÇA: cada candidato é simulado no próprio motor da rede, e só passa o que vira tê, junção ou cruzeta sem aviso de
 * defeito. O lado que não tem peça aparece como recusa com o motivo (a cruzeta soldável, por exemplo, só existe em DN 25 e 50).
 *
 * Teste: node tools/test-hid-lados.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function BI() { return dep("BimInst", "./biminst.js"); }
  function HE() { return dep("HidEditar", "./hideditar.js"); }
  function HG() { return dep("HidGeo", "./biminstgeo.js"); }
  function HF() { return dep("HidFotos", "./hidfotos.js"); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function cp(o) { return JSON.parse(JSON.stringify(o)); }
  function r4(v) { return Math.round(v * 10000) / 10000; }   // hid:ok o biminst grava x e z com 4 casas (0,1 mm)
  function r6(v) { return Math.round(v * 1e6) / 1e6; }       // hid:ok e a cota com 6
  function rp(p) { return { x: r4(p.x), y: r6(p.y), z: r4(p.z) }; }
  function dot(a, b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
  function d3(a, b) { return Math.sqrt((a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y) + (a.z - b.z) * (a.z - b.z)); }
  function un(v) { var L = Math.sqrt(dot(v, v)) || 1; return { x: v.x / L, y: v.y / L, z: v.z / L }; }
  function neg(v) { return { x: -v.x, y: -v.y, z: -v.z }; }
  function vetorial(a, b) { return { x: a.y * b.z - a.z * b.y, y: a.z * b.x - a.x * b.z, z: a.x * b.y - a.y * b.x }; }
  function mais(a, u, s) { return { x: a.x + u.x * s, y: a.y + u.y * s, z: a.z + u.z * s }; }

  /* GEOMETRIA DE DESENHO (não é norma) */
  var TOL_NO = 0.021;        // hid:ok o raio de "mesmo nó" do motor (BimInst.TOL = 2 cm)
  var TUBO_A_MOSTRA = 0.06;  // hid:ok tubo que sobra para fora da peça na espera: 6 cm (dá para ver, selecionar e continuar)
  var MESMO_LADO = 0.9;      // hid:ok cosseno: a menos de ~25° de um tubo que já existe, o lado está ocupado
  var EM_PE = 0.95;          // hid:ok cosseno com a vertical (o mesmo do biminst)
  var EM_LINHA = 0.98;       // hid:ok dois tubos opostos (até ~11°): peça em linha
  var MEIO = Math.SQRT1_2;
  var COS25 = 0.906, COS65 = 0.423;   // hid:ok a janela da junção no motor (25° a 65°)
  var MEIO_MM = 0.5;         // hid:ok dois DN a menos de meio milímetro são o mesmo
  var TE = 3, CRUZ = 4;      // hid:ok quantos tubos chegam no nó: tê = 3, cruzeta = 4
  var RUIM = /CONTRA o fluxo|sem dois alinhados|não existe|desdobre a ligação|nenhuma conexão|não existe tê|o DN não pode reduzir|boca|bocas/;

  function escoa(s) { return /^(esgoto|pluvial)$/.test(String(s)); }
  function nomeSis(s) { var B = BI(); return (B && B.SISTEMAS[s] && B.SISTEMAS[s].nome ? B.SISTEMAS[s].nome : String(s)).toLowerCase(); }
  function recusa(m) { return { ok: false, motivo: m, saidas: [], recusas: [], fechar: [] }; }
  function serve(no) {
    if (!no) return "Clique numa conexão da rede.";
    if (/^(eletrica|ar|frigorigeno|bandeja)$/.test(no.sistema)) return "Vale para conexão hidrossanitária (esta é de " + nomeSis(no.sistema) + ").";
    var M = (BI().MATERIAIS || {})[no.material]; if (!M || M.flexivel || M.secao || M.larguras) return "Vale para tubo rígido redondo.";
    return null;
  }

  /* os tubos do nó: [{ t, k: "p1"|"p2"|null (passa), dir (saindo do nó), L, solta }] */
  function ramosDe(estado, no) {
    var ids = {}, out = [], tr = arr(((estado || {}).instalacoes || {}).trechos);
    arr(no.ramos).forEach(function (r) { ids[String(r && r.trecho != null ? r.trecho : r)] = 1; });
    tr.forEach(function (t) {
      if (!ids[String(t.id)] || t.sistema !== no.sistema) return;
      var em1 = d3(t.p1, no) <= TOL_NO, em2 = d3(t.p2, no) <= TOL_NO;
      if (em1 || em2) {
        var a = em1 ? t.p1 : t.p2, b = em1 ? t.p2 : t.p1;
        out.push({ t: t, k: em1 ? "p1" : "p2", dir: un({ x: b.x - a.x, y: b.y - a.y, z: b.z - a.z }), L: d3(a, b), solta: pontaSolta(tr, t, b, estado) });
      } else {
        var u = un({ x: t.p2.x - t.p1.x, y: t.p2.y - t.p1.y, z: t.p2.z - t.p1.z });
        out.push({ t: t, k: null, dir: u, L: d3(no, t.p2), solta: false }); out.push({ t: t, k: null, dir: neg(u), L: d3(no, t.p1), solta: false });
      }
    });
    return out;
  }
  /* a outra ponta do tubo não toca em nada: nem tubo, nem peça, nem ponto de aparelho */
  function pontaSolta(tr, t, P, estado) {
    var B = BI(), R = estado.__redeLados;
    if (!R) { try { R = B.rede(estado, estado.__avalLados); } catch (e) { R = null; } }
    if (R) return arr(R.pontasLivres).some(function (q) { return String(q.trecho) === String(t.id) && d3(q, P) <= TOL_NO; });
    return !tr.some(function (o) { return o !== t && (d3(o.p1, P) <= TOL_NO || d3(o.p2, P) <= TOL_NO); });
  }

  /* os DN de saída com peça no catálogo, do maior para o menor */
  function dnsDaSaida(material, sistema, dnLinha) {
    var B = BI(), F = HF(), out = {}, tp = escoa(sistema) || sistema === "ventilacao" ? ["juncao", "juncao_reducao"] : ["te", "te_reducao"];
    function tem(tipo, ch) {
      if (B.conexaoNoCatalogo(material, tipo, ch)) return true;
      var it = F && F.itens ? F.itens().filter(function (x) { return x.tipo === tipo && x.mat === material; })[0] : null;
      return !!(it && it.cod && it.cod[ch] != null);
    }
    var dns = arr((B.MATERIAIS[material] || {}).dns);
    dns.forEach(function (d) {
      if (d > dnLinha + MEIO_MM) return;
      if (Math.abs(d - dnLinha) < MEIO_MM) { out[d] = 1; return; }
      /* o PPR escreve o tê de redução com as três bocas (25x20x25: linha × saída × linha) */
      if (tem(tp[1], dnLinha + "x" + d) || tem(tp[1], dnLinha + "x" + d + "x" + dnLinha)) out[d] = 1;
    });
    return Object.keys(out).map(Number).sort(function (a, b) { return b - a; });
  }

  /* a peça que o motor dá com o tubo novo: só os tubos do nó, sem o resto do modelo (rápido: dezenas de lados por clique) */
  function simular(ramos, no, op) {
    var B = BI(), E = HE(), ids = {}, ts = [];
    ramos.forEach(function (r) { if (!ids[r.t.id]) { ids[r.t.id] = 1; var c = cp(r.t); if (c.pecaIni || c.pecaFim) limpaPeca(c, no); ts.push(c); } });
    var mini = E._int.estadoCom({ instalacoes: { trechos: ts, pecas: [] }, familias: [] }, op ? [op] : []);
    if (!mini) return null;
    var R = B.rede(mini), c0 = arr(R.conexoes).filter(function (c) { return c.juntaDe == null && !c.extra && d3(c, no) <= TOL_NO * 2 && /^(te|juncao|cruzeta)/.test(c.tipo); })[0];
    var av = arr(R.avisos).filter(function (a) { return d3(a, no) <= TOL_NO * 2; }).map(function (a) { return a.texto; });
    return { cx: c0 || null, avisos: av };
  }
  function limpaPeca(t, no) { if (d3(t.p1, no) <= TOL_NO) delete t.pecaIni; if (d3(t.p2, no) <= TOL_NO) delete t.pecaFim; }

  /* a face da peça ao centro (m), para a espera começar já fora dela */
  function face(material, tipo, dn, dnS) {
    var G = HG(), c = null; try { c = G && G.cotasConexao ? G.cotasConexao(material, /^juncao/.test(tipo) ? "juncao" : "te", dn, 0, dn) : null; } catch (e) { c = null; }
    var z = c ? Math.max(+c.zb || 0, +c.zr || 0, +c.zp || 0, +c.z || 0) : 0;
    return z > 0 ? z / 1000 : 1.3 * dn / 1000 + 0.01;   // hid:ok sem cota no catálogo: proporção de desenho
  }
  function opEspera(estado, no, ramos, dir, dn, tipo) {
    var B = BI(), grav = escoa(no.sistema), base = ramos[0].t, P = { x: no.x, y: no.y, z: no.z };
    /* o centro exato do nó é a ponta dos tubos que chegam nele (o do nó pode vir arredondado) */
    ramos.forEach(function (r) { if (r.k) P = r.t[r.k]; });
    var L = Math.ceil((face(no.material, tipo, no.dn, dn) + TUBO_A_MOSTRA) * 100) / 100, Q = mais(P, dir, L);   // hid:ok arredonda para o centímetro de cima
    if (grav && Math.abs(dir.y) < EM_PE) Q.y = P.y + Math.sqrt(Math.max(0, 1 - dir.y * dir.y)) * L * Math.max(Math.abs(dir.y) > 0.001 ? Math.abs(dir.y) : 0, B.inclinacaoMinima(no.sistema, dn) / 100);   // hid:ok % → m/m
    var ids = {}, k; arr(estado.instalacoes.trechos).forEach(function (t) { ids[t.id] = 1; });
    k = B.idLivre ? B.idLivre(estado, base.id, { sufixo: "-s", usados: ids }) : base.id + "-s" + (Object.keys(ids).length + 1);
    var o = { op: "trecho", id: k, sistema: no.sistema, material: no.material, dn: dn, p1: rp(grav ? Q : P), p2: rp(grav ? P : Q) };
    if (base.juntaPadrao) o.juntaPadrao = base.juntaPadrao;
    return o;
  }

  function candidatos(no, ramos) {
    var out = [], grav = escoa(no.sistema), dirs = ramos.map(function (r) { return r.dir; }), i;
    function por(d) {
      d = un(d);
      if (grav && d.y < -0.05) return;                       // hid:ok no esgoto a saída nova RECEBE (sobe ou é deitada): descer abriria uma segunda saída
      if (dirs.some(function (e) { return dot(e, d) > MESMO_LADO; })) return;
      if (out.some(function (e) { return dot(e, d) > 0.97; })) return;   // hid:ok o mesmo lado
      out.push(d);
    }
    dirs.forEach(function (d) { por(neg(d)); });
    /* JUNÇÃO SIMPLES → DUPLA: o lado que serve é o ESPELHO do ramal no tubo principal (o oposto do ramal viria de jusante, contra o fluxo) */
    if ((grav || no.sistema === "ventilacao") && dirs.length === TE) {
      var lin = null, a, b;
      for (a = 0; a < TE; a++) for (b = a + 1; b < TE; b++) if (dot(dirs[a], dirs[b]) < -EM_LINHA) lin = [a, b];
      if (lin) {
        var m = dirs[lin[0]], r = dirs[TE - lin[0] - lin[1]], c2 = 2 * dot(r, m);
        if (Math.abs(dot(r, m)) > COS65 && Math.abs(dot(r, m)) < COS25) por({ x: c2 * m.x - r.x, y: c2 * m.y - r.y, z: c2 * m.z - r.z });
      }
    }
    /* em linha (luva, redução, tê de inspeção): os lados em volta do tubo */
    if (dirs.length === 2 && dot(dirs[0], dirs[1]) < -EM_LINHA) {
      var u = dirs[0], v, w;
      if (Math.abs(u.y) > EM_PE) { v = { x: 1, y: 0, z: 0 }; w = { x: 0, y: 0, z: 1 }; } else { v = { x: 0, y: 1, z: 0 }; w = un(vetorial(u, v)); v = un(vetorial(w, u)); if (v.y < 0) v = neg(v); }
      var volta = [w, neg(w), v, neg(v)];
      if (grav || no.sistema === "ventilacao") {
        /* a favor do escoamento: a derivação chega a 45°, vinda de montante */
        var jus = null; ramos.forEach(function (r) { if (r.k === "p1") jus = r.dir; });
        if (jus) volta.forEach(function (e) { por({ x: (e.x - jus.x) * MEIO, y: (e.y - jus.y) * MEIO, z: (e.z - jus.z) * MEIO }); });
      }
      if (!grav || Math.abs(u.y) > EM_PE) volta.forEach(por);
    }
    return out;
  }
  function motivoDe(av) { var m = av.filter(function (a) { return RUIM.test(a); })[0]; return m || null; }
  function nomePeca(c) { var B = BI(), nm = c.nome || (B.NOMES_CONEXAO || {})[c.tipo] || c.tipo; return nm + " DN " + c.dn + (c.dn2 ? " × " + c.dn2 : ""); }
  function ladoTexto(d) { return d.y > EM_PE ? "para cima" : (d.y < -EM_PE ? "para baixo" : (Math.abs(d.y) > 0.3 ? (d.y > 0 ? "de lado, subindo" : "de lado, descendo") : "de lado")); }   // hid:ok texto

  function preparar(estado, no, o) {
    var m = serve(no); if (m) return { erro: m };
    var e = { instalacoes: estado.instalacoes, familias: estado.familias }; Object.keys(estado).forEach(function (k) { if (!(k in e)) e[k] = estado[k]; });
    e.__redeLados = o && o.rede; e.__avalLados = o && o.avaliar;
    var rs = ramosDe(e, no);
    if (rs.length < 2) return { erro: "Esta peça tem um tubo só: comece o tubo pelo \"+\" da ponta." };
    return { ramos: rs };
  }
  /* o nó com um aparelho (joelho com bucha de latão): a saída nova tiraria o ponto dele */
  function lados(estado, no, o) {
    var p = preparar(estado, no, o); if (p.erro) return recusa(p.erro);
    var rs = p.ramos, out = { ok: true, no: no, saidas: [], recusas: [], fechar: [], motivo: null }, dnL = Math.max.apply(null, rs.map(function (r) { return r.t.dn; }));
    var iguais = rs.every(function (r) { return Math.abs(r.t.dn - dnL) < MEIO_MM; });
    if (rs.length < CRUZ) candidatos(no, rs).forEach(function (d) {
      var cruz = rs.length === TE, dns = cruz ? [dnL] : dnsDaSaida(no.material, no.sistema, dnL), tipo = cruz ? "cruzeta" : (escoa(no.sistema) || no.sistema === "ventilacao" ? "juncao" : "te");
      var op = opEspera(estado, no, rs, d, dnL, tipo), S = simular(rs, no, op), ruim = S ? motivoDe(S.avisos) : "a peça não pôde ser conferida", P = d3(op.p1, no) > TOL_NO ? op.p1 : op.p2;
      if (S && S.cx && !ruim && S.cx.tipo === "cruzeta") {
        var tem = (BI().CRUZETA_DN || {})[no.material] || [];
        if (escoa(no.sistema) || no.sistema === "ventilacao") ruim = "No esgoto a segunda entrada é outra junção, não cruzeta: " +
          (BI().conexaoNoCatalogo(no.material, "juncao_dupla", String(dnL)) ? "para a junção dupla use o lado espelhado do ramal, ou continue o tubo e ponha a junção adiante." : "continue o tubo e ponha a junção adiante.");
        else if (!iguais || tem.indexOf(dnL) < 0) ruim = "Cruzeta de " + (BI().MATERIAIS[no.material] || {}).nome + (tem.length ? " só existe no catálogo em DN " + tem.join(" e ") + (iguais ? "" : ", com as quatro bocas iguais") : " não existe no catálogo") + ": use dois tês seguidos.";
      }
      if (!S || !S.cx || ruim) { if (cruz || (S && S.cx)) out.recusas.push({ dir: d, P: P, motivo: ruim || "Não há peça de catálogo para este lado." }); return; }
      /* só ficam os DN de saída que o motor aceita com o MESMO desenho */
      dns = dns.filter(function (dn) { if (dn === dnL) return true; var S2 = simular(rs, no, opEspera(estado, no, rs, d, dn, tipo)); return !!(S2 && S2.cx && !motivoDe(S2.avisos)); });
      out.saidas.push({ dir: d, P: P, tipo: S.cx.tipo, dn: dnL, dns: dns, op: op, nome: nomePeca(S.cx) + ", saída " + ladoTexto(d) });
    });
    if (rs.length >= TE) rs.forEach(function (r) {
      if (!r.k || !r.solta) return;
      var princ = rs.filter(function (q) { return q !== r && dot(q.dir, r.dir) < -EM_LINHA; }).length > 0 && rs.length === TE, dn2 = princ ? [r.t.dn] : dnsDaSaida(no.material, no.sistema, dnL);
      if (dn2.indexOf(r.t.dn) < 0) dn2.push(r.t.dn);
      out.fechar.push({ trecho: r.t.id, dir: r.dir, P: r.t[r.k === "p1" ? "p2" : "p1"], dn: r.t.dn, dns: dn2, comp: r4(r.L), nome: "Tirar esta saída (o tubo " + r.t.id + ", " + String(Math.round(r.L * 100)) + " cm)", op: { op: "apagar", id: r.t.id } });   // hid:ok m → cm
    });
    if (!out.saidas.length && !out.recusas.length && !out.fechar.length) out.motivo = "Nenhum lado desta peça tem saída de catálogo.";
    return out;
  }

  function lote(id, pedido, ops) { return ops.length === 1 ? ops[0] : { op: "lote", id: id, origem: "saida-conexao", pedido: pedido, ops: ops }; }
  function abrir(estado, no, i, dn, o) {
    var L = lados(estado, no, o); if (!L.ok) return L;
    var s = L.saidas[i]; if (!s) return recusa("Este lado não tem saída de catálogo.");
    dn = dn || s.dn; if (s.dns.indexOf(dn) < 0) return recusa("Não há peça de catálogo com saída DN " + dn + " na linha DN " + s.dn + " (há " + s.dns.join(", ") + ").");
    var rs = preparar(estado, no, o).ramos, op = opEspera(estado, no, rs, s.dir, dn, s.tipo), ops = [], S = simular(rs, no, op);
    /* a peça escolhida à mão para DOIS tubos (joelho, curva longa) não serve ao tê: a escolha sai, senão o nó ficaria com a peça errada e um aviso */
    rs.forEach(function (r) { var c = r.k === "p1" ? "pecaIni" : (r.k === "p2" ? "pecaFim" : null); if (c && r.t[c] && !/^(te|juncao|cruzeta)/.test(r.t[c])) { var x = { op: "instAlterar", id: r.t.id }; x[c] = ""; ops.push(x); } });
    ops.push(op);
    return { ok: true, op: lote("sd" + op.id, "Abrir saída na conexão", ops), trecho: op.id, tipo: S.cx.tipo, nome: nomePeca(S.cx), ponta: d3(op.p1, no) > TOL_NO ? op.p1 : op.p2 };
  }
  function fechar(estado, no, trecho, o) {
    var L = lados(estado, no, o); if (!L.ok) return L;
    var f = L.fechar.filter(function (x) { return String(x.trecho) === String(trecho); })[0];
    if (!f) return recusa("Esta saída tem tubo ligado na outra ponta: selecione o ramal e apague por ele.");
    return { ok: true, op: f.op, nome: f.nome };
  }
  function mudarSaida(estado, no, trecho, dn, o) {
    var L = lados(estado, no, o); if (!L.ok) return L;
    var f = L.fechar.filter(function (x) { return String(x.trecho) === String(trecho); })[0];
    if (!f) return recusa("Só a saída com a ponta solta muda de medida por aqui: no ramal ligado, troque o DN do tubo.");
    if (f.dns.indexOf(+dn) < 0) return recusa("Não há peça de catálogo com saída DN " + dn + ".");
    var t = arr(estado.instalacoes.trechos).filter(function (x) { return String(x.id) === String(trecho); })[0], B = BI(), H = t ? Math.hypot(t.p1.x - t.p2.x, t.p1.z - t.p2.z) : 0;
    /* ⚠ no esgoto o DN menor pede mais inclinação (DN 100 = 1 %, DN 50 = 2 %): a ponta solta, que é a de montante, sobe até a mínima do DN novo.
       Só trocar o DN deixava a saída DN 50 com 1 % sem aviso (revisão de 24/12/2026). */
    if (t && escoa(t.sistema) && H > TOL_NO && B.opDoTrecho) {
      var minY = r4(t.p2.y + H * B.inclinacaoMinima(t.sistema, +dn) / 100 + 0.00005), no2 = d3(t.p2, no) <= TOL_NO;   // hid:ok % → m/m; 0,05 mm: o arredondamento da cota nunca fica abaixo da mínima
      if (no2 && t.p1.y < minY) { var o2 = B.opDoTrecho(t); o2.dn = +dn; o2.p1 = { x: t.p1.x, y: minY, z: t.p1.z }; return { ok: true, op: o2 }; }
    }
    return { ok: true, op: { op: "instAlterar", id: trecho, dn: +dn } };
  }

  var HidLados = { lados: lados, abrir: abrir, fechar: fechar, mudarSaida: mudarSaida, dnsDaSaida: dnsDaSaida };
  global.HidLados = HidLados;
  if (typeof module !== "undefined" && module.exports) module.exports = HidLados;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
