/* =====================================================================
 * eletracado.js — A REDE DE ELETRODUTOS (frente E2, 21/10/2026): o grafo, as rotas do quadro a cada ponto e o TRAÇADO
 * automático (quadro → laje/forro → descida na parede até a caixa). Motor PURO, ES5, Node-testável.
 *
 *   EleTracado.grafo(estado, quadro, pontos) → { nos, adj, trechos, pedacos, noQD, noDe(pontoId) }
 *       lê TODOS os eletrodutos do modelo (os do lançador e os feitos à mão): pontas a ≤ 3 cm viram o mesmo nó; ponta que cai no
 *       meio de outro eletroduto (tê) parte aquele eletroduto; a caixa (peça caixa_*) e o ponto ligam as pontas a ≤ 12 cm;
 *       a emenda no meio de um eletroduto do lançador (tubo contínuo, sem caixa) NÃO liga no que só cruza ali (28/12/2026);
 *       o quadro liga as pontas a ≤ (meia diagonal + 15 cm) do centro.
 *   EleTracado.caminhos({ estado, avaliarFam, analise, criterios }) → { ok, motivo, caminhos: [C], soltos: [ids] }     (29/12/2026: a FONTE ÚNICA de quem desenha ou mede)
 *       C = { id, de, para, trechos: [ids], circuitos: [ids], dn, onde: "teto"|"piso"|"parede", pontos: [{ x, y, z, onde, raio, caixa }], passagem: [{ id, x, y, z }], comprimento }
 *       de/para = { id (caixa ou quadro), ponto (família que ela serve | null), tipo: "quadro"|"luz"|"interruptor"|"tug"|"tue"|"passagem"|"caixa"|"derivacao"|"solta", x, y, z };
 *       de = o lado do quadro; a caixa de passagem com dois eletrodutos é atravessada. Cada campo está explicado junto da função, no fim do arquivo, e no padrão (3.2).
 *   EleTracado.rotas(G, { pontos, permitido(trecho) }) → { [pontoId]: { comprimento, trechos: [ids], pedacos: [{trecho, L}] } }
 *       (Dijkstra a partir do quadro; o circuito só anda pelos eletrodutos que o projeto atribuiu a ele, ou pelos sem atribuição)
 *   EleTracado.tracar({ L, quadro, pontos, pesos, K, estado, grafoExistente }) → { ops, trechos[], caixas[], atribuicao, avisos, pendencias }
 *       liga SÓ o que ainda não chega ao quadro (o que o modelo já tem — à mão ou de uma rodada anterior — não é tocado):
 *         · HUB de cada ambiente = a caixa octogonal da luminária (sem luminária: uma caixa de passagem no teto);
 *         · os hubs se ligam ao quadro em árvore (Prim, distância reta pelo teto) COM CAPACIDADE: cada eletroduto leva no máximo
 *           K "pesos" de circuito (critério RA; o aparelho pesado ocupa o eletroduto sozinho); do quadro sai uma SUBIDA por ramal;
 *         · cada ponto de parede desce do hub do ambiente: um trecho no teto até em cima da caixa e a descida na parede;
 *         · no teto o eletroduto vai DIRETO de caixa a caixa (28/12/2026): o corrugado não faz canto de 90° no meio do cômodo. A L nos
 *           eixos é a reserva, para quando o direto corre por cima de outro eletroduto ou sai do teto (planta em L ou em U);
 *         · trecho sem caixa maior que 15 m menos 3 m por curva, ou com mais de 3 curvas, ganha CAIXA DE PASSAGEM
 *           (NBR 5410:2004 6.2.11.1.6 b e 6.2.11.1.7 — versão corrigida de 2008).
 *         · COMO SE EXECUTA (29/12/2026, #244): cada trecho do lançador leva `curvaDN` (raio mínimo do arco em múltiplos do DN — a conta do arco é uma só, js/biminst.js curvasDe);
 *           mudança de altura do teto em rampa, e a sanca por cima da faixa (tetos/drapear); pilar, viga e abertura da laje contornados e tubo do hidro vencido por uma
 *           lombada ("O QUE ESTÁ NO CAMINHO"); a tomada no prumo do interruptor sai da caixa dele; a posta à mão sem caixa ganha a 4×2.
 *           Raio, rampa e folgas: critérios RA em js/eleregras.js TRAJETO.
 *   EleTracado.sobras(estado, quadro, pontos, semFio) → { trechos, caixas }: o que uma rodada anterior deixou sem uso ou com a ponta no ar (quem retira é o js/elecircuitos.js, com aviso)
 *       Aplicação: no teto "laje" (corrugado REFORÇADO — a SINAPI 06/2026 só tem esse em laje) ou "forro" (ambiente com forro);
 *       na parede "parede" (corrugado). DN pelo número de condutores (fabricante — js/eletabelas.js OCUPACAO), decidido no
 *       js/elecircuitos.js depois do dimensionamento.
 * IDs: elec-<de>-<para>-<n> (eletroduto; -p2 = o paralelo dele; …-r2-<n> = o 2º ramal entre as mesmas caixas, que até 29/12/2026 nascia …-<n>-2: ramalDe lê os dois),
 *   elec-<tomada>-<tomada>-<n> (pela parede, de tomada a tomada: criterio "tracado", js/eleparede.js), elecp-… (caixa de passagem), <tomada>-cx (a 4×2 da tomada posta à mão). Rodar de novo com tudo ligado = nenhuma op (idempotente).
 * ⚠ Números daqui são GEOMETRIA do traçado (tolerâncias de encontro, afastamento de eletrodutos paralelos), não norma.
 * Teste: node tools/test-ele-circuitos.js, node tools/test-ele-tracado-opcoes.js e node tools/test-ele-trajeto.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function TB() { return dep("EleTabelas", "./eletabelas.js"); }
  /* os números do trajeto (raio da curva, rampa, folgas): critérios RA declarados em js/eleregras.js TRAJETO */
  function traj(k) { return dep("EleRegras", "./eleregras.js").TRAJETO[k].valor; }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { var n = Number(v); return v != null && v !== "" && isFinite(n) ? n : d; }
  function r4(v) { return Math.round(v * 10000) / 10000; }
  function d3(a, b) { var x = a[0] - b[0], y = a[1] - b[1], z = a[2] - b[2]; return Math.sqrt(x * x + y * y + z * z); }
  /* distância do ponto p ao segmento s = [a, b] (3D) */
  function dSeg3(p, s) { var a = s[0], w = [s[1][0] - a[0], s[1][1] - a[1], s[1][2] - a[2]], l2 = w[0] * w[0] + w[1] * w[1] + w[2] * w[2], k = l2 > 1e-12 ? ((p[0] - a[0]) * w[0] + (p[1] - a[1]) * w[1] + (p[2] - a[2]) * w[2]) / l2 : 0; k = Math.max(0, Math.min(1, k)); return d3(p, [a[0] + w[0] * k, a[1] + w[1] * k, a[2] + w[2] * k]); }
  function pt(p) { return p ? [num(p.x, 0), num(p.y, 0), num(p.z, 0)] : null; }
  function obj(p) { return { x: r4(p[0]), y: r4(p[1]), z: r4(p[2]) }; }
  var TOL = 0.03, CAPT = 0.12, PAR = 0.04;   /* geometria: encontro de pontas, captura da caixa/ponto, afastamento de eletrodutos lado a lado */

  /* ---------------------------------------------------------------- O TETO REAL (18/12/2026)
     ⚠ Roteiro do defeito (prints de um projeto de cliente): o eletroduto de teto corria numa altura FIXA — a do pé-direito do ambiente
     (a.pe, 2,60 m sem forro do mesmo ambiente) ou a da luminária do destino — e atravessava a casa nessa altura: 2,53 m pela
     cozinha (forro a 2,55), 2,80 m na área gourmet sob um telhado de 3,20 a 3,49 m, 4,46 m e 7,20 m por cima do jantar. Na tela,
     tubo boiando abaixo do teto, descida no ar no meio do estar e "U" junto das caixas. O teto de verdade em cada ponto é a
     superfície MAIS BAIXA acima do piso: o forro (pelo contorno dele, não só pelo ambienteId), o fundo da laje ou a face de baixo
     do telhado (o plano de cada água — inclinado). O eletroduto corre: sobre o forro (face de cima + 2 cm), dentro da laje (fundo
     + 1,5 cm, como a ligação da iluminação) ou junto da face de baixo do telhado (− 2 cm); onde o teto muda, degrau vertical.
     tetos(estado) → { em(x, z, piso) → { y, tipo: "forro"|"laje"|"telhado", id, esp } | null, corre(x, z, piso) → y do eixo | null,
                       drapear([[x, z]…], piso, yFalta) → { P: [[x, y, z]…], sup: [superfície de cada segmento | null] } }
     (em aceita um 4º argumento, filtro(S) → bool: o js/eletilum.js pede o teto ESTRUTURAL — laje ou telhado — sem o forro)
     (o tipo "ambiente" é o TETO ASSUMIDO do cômodo fechado que só tem telhado por cima: ver logo abaixo; emReal ignora o assumido) */
  var TUBO = { forro: 0.02, laje: 0.015, telhado: -0.02 };   /* eixo do eletroduto em relação à face (geometria, não norma) */
  function xzDe(q) { return Array.isArray(q) ? [num(q[0], 0), num(q[1], 0)] : [num(q && q.x, 0), num(q && q.z, 0)]; }
  function dentroP(p, P) { var c = false; for (var i = 0, j = P.length - 1; i < P.length; j = i++) { var a = P[i], b = P[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1] + 1e-15) + a[0]) c = !c; } return c; }
  function demolidoT(o) { return !!(o && o.faseDemolida && o.faseDemolida !== "Nenhum"); }
  /* ---------------------------------------------------------------- O TETO ASSUMIDO (29/12/2026, critério RA)
     ⚠ Roteiro do defeito (projeto de casa sem laje nem forro no modelo, pedido #244): só existe o telhado por cima, e ele era o "teto" de todo
     cômodo — a luminária da sala saía a 3,10 m, a caixa a 3,52 e a 4,00 m e o eletroduto subia e descia com a água do telhado, com as paredes a
     2,80 m. Cômodo FECHADO por paredes recebe laje ou forro na obra: o teto dele é o pé-direito (o topo da parede), e o auditor avisa que a
     altura foi assumida (ELE_TETO_ASSUMIDO). O cômodo ABERTO (varanda, área gourmet) continua com o telhado aparente.
       fechado  = nenhum lado de 0,60 m ou mais sem parede e dando para fora de todo ambiente (mureta e guarda-corpo, abaixo de 2,10 m, não
                  fecham; a divisa com outro ambiente, na sala integrada, não abre)
       cota     = o limite dado à mão no ambiente (Propriedades) ou, sem ele, o topo das paredes em volta: o mais baixo que tenha pelo menos
                  15 % do comprimento delas (a parede de fora que sobe até a platibanda não é o pé-direito)
     Fica de fora: o cômodo com forro no modelo, e o que diz "aparente" ou "sem forro" no Acabamento do forro (telhado aparente de propósito). */
  var FECHA = { ladoAberto: 0.60, alturaMin: 2.10, parteMin: 0.15, naParede: 0.25 };
  function comodosFechados(estado) {
    var W = {}, out = [], AM = arr(estado && estado.ambientes).filter(function (a) { return a && a.calc && a.calc.estado === "delimitado" && arr(a.calc.contorno).length >= 3 && !demolidoT(a); });
    arr(estado && estado.caixas).forEach(function (c) { if (c && c.tipo === "parede" && !demolidoT(c)) W[String(c.id)] = num(c.cy, 0) + num(c.altura, 0) / 2; });
    function noutro(p, a) { return AM.some(function (b) { return b !== a && Math.abs(num(b.calc.base, 0) - num(a.calc.base, 0)) < 1.0 && dentroP(p, b.calc.contorno.map(xzDe)); }); }
    AM.forEach(function (a) {
      var base = num(a.calc.base, 0), P = a.calc.contorno.map(xzDe), porTopo = {}, tot = 0, aberto = false;
      if (/aparente|sem forro/i.test(String(a.acabForro || ""))) return;
      arr(a.calc.lados).forEach(function (l) {
        var f = l && l.fonte, tp = f && f.tipo, c = num(l && l.comprimento, 0), topo = tp === "parede" ? W[String(f.id)] : null;
        if (tp === "pilar") return;
        if (topo != null && topo >= base + FECHA.alturaMin) { var k = Math.round(topo * 100); porTopo[k] = (porTopo[k] || 0) + c; tot += c; return; }
        if (c < FECHA.ladoAberto) return;
        /* 15 cm para fora do lado (a mureta tem a espessura dela): dá para outro ambiente? */
        var ux = (num(l.x1, 0) - num(l.x0, 0)) / c, uz = (num(l.z1, 0) - num(l.z0, 0)) / c, m = [(num(l.x0, 0) + num(l.x1, 0)) / 2, (num(l.z0, 0) + num(l.z1, 0)) / 2], fora = tp === "parede" ? 0.30 : 0.15;
        var q = [m[0] - uz * fora, m[1] + ux * fora]; if (dentroP(q, P)) q = [m[0] + uz * fora, m[1] - ux * fora];
        if (!noutro(q, a)) aberto = true;
      });
      if (aberto || !(tot > 0)) return;
      var ks = Object.keys(porTopo).map(Number).sort(function (x, y) { return x - y; }), y = ks.filter(function (k) { return porTopo[k] >= FECHA.parteMin * tot; })[0] / 100;
      if ((typeof a.deslocLimite === "number" && isFinite(a.deslocLimite)) || (a.limiteSuperior != null && a.limiteSuperior !== "" && String(a.limiteSuperior) !== String(a.nivelId == null ? "" : a.nivelId))) y = num(a.calc.topo, y);
      if (y > base + 1.5) out.push({ id: String(a.id), nome: String(a.nome || a.id), base: base, P: P, y: y });
    });
    return out;
  }
  function tetos(estado) {
    var sup = [];
    function furosDe(F) { return arr(F).map(function (q) { return arr(q && q.contorno ? q.contorno : (q && q.pts ? q.pts : q)).map(xzDe); }).filter(function (q) { return q.length >= 3; }); }
    /* ⚠ A FAIXA DA SANCA É OUTRO TETO, MAIS ALTO (29/12/2026, pedido #244). Roteiro do defeito: o forro era lido inteiro na cota de baixo; o eletroduto que ia do
       meio do cômodo ao driver ou à parede passava a 2,63 m por DENTRO do vão iluminado (a faixa está a 2,72), à vista. O forro com sanca são duas superfícies: a
       chapa central, na cota dele, e a faixa em volta, na dela. Quem corre no teto sobe por cima da chapa central antes de chegar à testeira (a rampa do drapear). */
    var sancaDe = {}; arr(estado && estado.sancas).forEach(function (s) { if (s && s.ok && arr(s.interno).length >= 3 && num(s.profundidadeEf, 0) > 0.001) sancaDe[String(s.forro)] = s; });
    arr(estado && estado.forros).forEach(function (f) {
      if (!f || f.ok === false || demolidoT(f) || arr(f.contorno).length < 3 || !isFinite(Number(f.cota))) return;
      var th = num(f.inclinacao, 0) * Math.PI / 180, dr = num(f.dirInclinacao, 0) * Math.PI / 180, ux = Math.cos(dr), uz = Math.sin(dr), tg = Math.tan(th), c0 = num(f.cota, 0), pm = num(f.projMin, 0);
      /* (a mesma conta do js/bimforro.js cotaEm: a face de baixo sobe na direção dirInclinacao) */
      function face(x, z) { return th > 0 ? c0 + (x * ux + z * uz - pm) * tg : c0; }
      var sa = sancaDe[String(f.id)], Pi = sa ? sa.interno.map(xzDe) : null, prof = sa ? num(sa.profundidadeEf, 0) : 0;
      sup.push({ tipo: "forro", id: String(f.id), P: Pi || f.contorno.map(xzDe), F: furosDe(f.furos), esp: num(f.espessura, 0.0125), y: face });
      if (sa) sup.push({ tipo: "forro", faixa: true, forro: String(f.id), id: String(f.id) + "#faixa", P: f.contorno.map(xzDe), F: furosDe(f.furos).concat([Pi]), esp: num(f.espessura, 0.0125), y: function (x, z) { return face(x, z) + prof; } });
    });
    arr(estado && estado.caixas).forEach(function (c) {
      if (!c || c.tipo !== "laje" || demolidoT(c)) return;
      var fundo = num(c.cy, 0) - num(c.altura, 0) / 2, pts = arr(c.contorno).map(xzDe);
      if (pts.length < 3) {   /* a laje-caixa sem contorno: o retângulo girado (como no js/eletilum.js tetoDe) */
        var cs = Math.cos(num(c.rotY, 0)), sn = Math.sin(num(c.rotY, 0)), h = num(c.comprimento, 0) / 2, w = num(c.espessura, 0) / 2;
        pts = [[-h, -w], [h, -w], [h, w], [-h, w]].map(function (q) { return [num(c.cx, 0) + q[0] * cs + q[1] * sn, num(c.cz, 0) - q[0] * sn + q[1] * cs]; });
      }
      sup.push({ tipo: "laje", id: String(c.id), P: pts, F: furosDe(c.furos), alt: num(c.altura, 0.1), y: function () { return fundo; } });
    });
    arr(estado && estado.telhados).forEach(function (t) {
      if (!t || t.ok === false || demolidoT(t)) return;
      arr(t.aguasCalc).forEach(function (a, ia) {
        var pl = a && a.plano; if (!pl) return;
        var A = num(pl.a, 0), bx = num(pl.bx, 0), bz = num(pl.bz, 0);
        arr(a.pecas).forEach(function (pc) { var P = arr(pc && pc.pts).map(xzDe); if (P.length >= 3) sup.push({ tipo: "telhado", id: String(t.id) + "#" + ia, P: P, F: [], y: function (x, z) { return A + bx * x + bz * z; } }); });
      });
    });
    /* os cômodos fechados sem forro no modelo (o forro cobre até 5 % deles: a sobra do vizinho na espessura da parede) */
    var FC = null;
    function fechados() {
      if (FC) return FC;
      var fr = sup.filter(function (S) { return S.tipo === "forro"; });
      return (FC = comodosFechados(estado).filter(function (A) {
        var P = A.P, x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity, n = 0, k = 0;
        P.forEach(function (q) { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); z0 = Math.min(z0, q[1]); z1 = Math.max(z1, q[1]); });
        if (fr.length) for (var i = 0; i < 9; i++) for (var j = 0; j < 9; j++) {
          var p = [x0 + (x1 - x0) * (i + 0.5) / 9, z0 + (z1 - z0) * (j + 0.5) / 9]; if (!dentroP(p, P)) continue; n++;
          if (fr.some(function (S) { var y = S.y(p[0], p[1]); return y > A.base + 1.5 && y < A.y + 0.5 && dentroP(p, S.P); })) k++;
        }
        A.S = { tipo: "ambiente", id: "amb:" + A.id, P: P, F: [], assumido: true, y: function () { return A.y; } };
        A.caixa = [x0 - FECHA.naParede, x1 + FECHA.naParede, z0 - FECHA.naParede, z1 + FECHA.naParede];
        return !(k > 0.05 * n);
      }));
    }
    /* o cômodo fechado do ponto: o que o contém ou, na espessura da parede, o mais perto (até 25 cm) */
    function fechadoEm(p, pz) {
      var best = null, bd = FECHA.naParede;
      fechados().forEach(function (A) {
        if (!(A.y > pz + 1.5) || p[0] < A.caixa[0] || p[0] > A.caixa[1] || p[1] < A.caixa[2] || p[1] > A.caixa[3]) return;
        var d = distP(p, A.P); if (d <= bd && (!best || d < bd)) { best = A; bd = d; }
      });
      /* a varanda ao lado é dona do que está dentro dela: na espessura da parede é que o cômodo fechado manda */
      if (best && bd > 0 && arr(estado && estado.ambientes).some(function (a) { return a && a.calc && a.calc.estado === "delimitado" && Math.abs(num(a.calc.base, 0) - best.base) < 1.0 && dentroP(p, arr(a.calc.contorno).map(xzDe)); })) return null;
      return best;
    }
    function em(x, z, piso, filtro) {
      var m = emReal(x, z, piso, filtro);
      if (m && m.tipo === "telhado") { var A = fechadoEm([x, z], num(piso, -1e9)); if (A && A.y < m.y - 1e-9 && !(filtro && !filtro(A.S))) return { y: A.y, tipo: "ambiente", id: A.S.id, esp: 0, S: A.S }; }
      return m;
    }
    function emReal(x, z, piso, filtro) {
      var m = null, p = [x, z], pz = num(piso, -1e9);
      sup.forEach(function (S) {
        if ((filtro && !filtro(S)) || !dentroP(p, S.P) || S.F.some(function (F) { return dentroP(p, F); })) return;
        var y = S.y(x, z); if (!(y > pz + 1.5)) return;
        if (!m || y < m.y - 1e-9) m = { y: y, tipo: S.tipo, id: S.id, esp: S.esp || 0, S: S };
      });
      return m;
    }
    /* ⚠ o teto DOMINANTE do ambiente (18/12/2026): onde o modelo não tem superfície mas o ambiente tem teto em boa parte dele (o
       telhado da área gourmet acaba 16 cm antes da parede; o da suíte cobre só parte dela), a superfície que cobre mais o ambiente
       vale no resto dele (o plano dela estendido). Sem isso o eletroduto descia do telhado para o pé-direito do ambiente no meio
       da sala — degrau no ar — e a luminária ficava no pé-direito, abaixo do telhado vizinho. Ambiente sem teto nenhum (jardim
       descoberto): null — quem chama usa o pé-direito e avisa. amb = { id, pts: [[x, z]…] | [{ x, z }…] } */
    var domCache = {};
    function dominante(amb, piso) {
      if (!amb) return null;
      var k = String(amb.id) + "|" + Math.round(num(piso, 0) * 100); if (k in domCache) return domCache[k];
      var P = arr(amb.pts).map(xzDe), cont = {}, porId = {}, best = null;
      if (P.length >= 3) {
        var x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity; P.forEach(function (q) { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); z0 = Math.min(z0, q[1]); z1 = Math.max(z1, q[1]); });
        for (var i = 0; i < 9; i++) for (var j = 0; j < 9; j++) {
          var x = x0 + (x1 - x0) * (i + 0.5) / 9, z = z0 + (z1 - z0) * (j + 0.5) / 9; if (!dentroP([x, z], P)) continue;
          var m = em(x, z, piso); if (!m) continue; cont[m.id] = (cont[m.id] || 0) + 1; porId[m.id] = m.S;
        }
        Object.keys(cont).forEach(function (id) { if (!best || cont[id] > cont[best]) best = id; });
      }
      return (domCache[k] = best ? porId[best] : null);
    }
    /* ⚠ ESTENDER COM LIMITE (revisão adversarial, 18/12/2026). Roteiro do defeito: telhado de 4 águas cobrindo metade de uma sala de
       8 × 6 m; a água dominante, estendida sem limite pela outra metade, subia além do fim dela — luminária a 3,73 m e eletroduto a
       4,63 m com a cumeeira a 3,28 m. A superfície dominante só vale até EXT (0,5 m) do contorno dela, e a altura fica entre a mais
       baixa e a mais alta da própria superfície (nos vértices). Mais longe: null — quem chama usa o pé-direito e avisa "sem forro,
       laje nem telhado". (No modelo real a suíte é coberta pela laje só em parte; o resto fica no pé-direito, que é a mesma cota.) */
    var EXT = 0.5;
    function dSegP(p, a, b) { var dx = b[0] - a[0], dz = b[1] - a[1], L = dx * dx + dz * dz, t = L > 1e-12 ? ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / L : 0; t = Math.max(0, Math.min(1, t)); return Math.sqrt(Math.pow(a[0] + dx * t - p[0], 2) + Math.pow(a[1] + dz * t - p[1], 2)); }
    function distP(p, P) { if (dentroP(p, P)) return 0; var m = Infinity; for (var i = 0; i < P.length; i++) m = Math.min(m, dSegP(p, P[i], P[(i + 1) % P.length])); return m; }
    function faixaY(S) { if (!S.faixaY) { var ys = S.P.map(function (q) { return S.y(q[0], q[1]); }); S.faixaY = [Math.min.apply(null, ys), Math.max.apply(null, ys)]; } return S.faixaY; }
    function limitada(S) {
      if (!S.limitada) { var b = faixaY(S); S.limitada = { tipo: S.tipo, id: S.id, P: S.P, F: S.F, esp: S.esp, y: function (x, z) { return Math.max(b[0], Math.min(b[1], S.y(x, z))); } }; }
      return S.limitada;
    }
    /* a superfície S estendida até (x, z): ela mesma (no plano dela) dentro da faixa de cotas, a limitada fora dela, null longe */
    function estende(S, x, z) {
      if (!S || !(distP([x, z], S.P) <= EXT)) return null;
      var b = faixaY(S), y = S.y(x, z); return y >= b[0] - 1e-9 && y <= b[1] + 1e-9 ? S : limitada(S);
    }
    function emAmb(x, z, piso, amb) { var m = em(x, z, piso); if (m || !amb) return m; var S = estende(dominante(amb, piso), x, z); return S ? { y: S.y(x, z), tipo: S.tipo, id: S.id, esp: S.esp || 0, S: S, estendido: true } : null; }
    function correAmb(x, z, piso, amb) { var m = emAmb(x, z, piso, amb); return m ? yTubo(m.S, x, z) : null; }
    /* (a cota da face fica na faixa da própria superfície também na ponta absorvida pelo vizinho — o drapear avalia o plano um pouco
       fora do contorno: sem o limite, o tubo passava 2 cm da cumeeira ou descia abaixo do beiral; dentro do contorno não muda nada,
       o plano tem o máximo e o mínimo nos vértices) */
    function yTubo(S, x, z) { var y = S.y(x, z); if (S.P && S.P.length >= 3) { var b = faixaY(S); y = Math.max(b[0], Math.min(b[1], y)); } return y + (S.tipo === "forro" ? (S.esp || 0) + TUBO.forro : (TUBO[S.tipo] || 0)); }
    function corre(x, z, piso, filtro) { var m = em(x, z, piso, filtro); return m ? yTubo(m.S, x, z) : null; }
    /* o caminho em planta "deitado" no teto: amostra a cada 5 cm, agrupa por superfície, acha a divisa (bissecção, 1 mm) e põe o
       degrau vertical nela. ⚠ Pedaço curto (< 30 cm) entre dois iguais — atravessar a parede entre dois forros, com a laje por
       cima da parede — é absorvido: sem isso o tubo subia e descia dentro da parede (um "U" de 15 cm). Nas pontas (< 20 cm), a
       caixa na face da parede pega a superfície do outro lado da divisa: também absorvido pelo vizinho. */
    /* opc: { fallback(x, z) → { id, y } | null (o teto de quem chama onde o modelo não tem superfície — o pé-direito do ambiente),
              parede(x, z, y0, y1) → bool (o ponto está numa parede que cobre a altura) }
       ⚠ O DEGRAU NA PAREDE: a divisa entre duas superfícies nem sempre cai numa parede (a laje da casa de teste passa 16 cm da parede
       do closet; o telhado da suíte acaba 25 cm antes da parede do corredor) — o degrau ficava no ar. Fora de parede, ele anda até
       60 cm pelo lado do teto MAIS BAIXO até achar uma parede: o trecho alto se estende por cima do teto baixo (fica dentro da
       laje/sobre o forro), nunca o baixo por baixo do alto (seria tubo boiando). */
    function drapear(P2, piso, yFalta, opc) {
      opc = opc || {};
      var am = [], dAc = 0, pseudo = {};
      function cls(x, z) {
        /* ⚠ DENTRO da parede o eletroduto não está "no teto": a amostra é neutra e segue o vizinho. Sem isso, o tubo que corre na
           linha da parede (para descer nela) ou que a atravessa entre dois forros subia até a laje por cima da parede e descia de
           novo — o "∩" junto da caixa (casa de teste: jantar → interruptor, 13 cm acima do forro e de volta) */
        if (opc.neutro && opc.neutro(x, z)) return null;
        var m = em(x, z, piso, opc.filtro); if (m) return m.S;
        var fb = opc.fallback ? opc.fallback(x, z) : null; if (!fb) return null;
        if (fb.S) return fb.S;   /* o teto dominante do ambiente, estendido */
        var k = "amb:" + fb.id; if (!pseudo[k]) { var yf = fb.y; pseudo[k] = { tipo: "ambiente", id: k, P: [], F: [], y: function () { return yf; } }; }
        return pseudo[k];
      }
      for (var i = 0; i + 1 < P2.length; i++) {
        var a = P2[i], b = P2[i + 1], Ls = Math.sqrt(Math.pow(b[0] - a[0], 2) + Math.pow(b[1] - a[1], 2)), n = Math.max(1, Math.ceil(Ls / 0.05));
        for (var k = (i === 0 ? 0 : 1); k <= n; k++) {
          var x = a[0] + (b[0] - a[0]) * k / n, z = a[1] + (b[1] - a[1]) * k / n, q = { x: x, z: z, d: dAc + Ls * k / n, S: cls(x, z), seg: i }; if (k === n) q.vert = i + 1; am.push(q);
        }
        dAc += Ls;
      }
      if (!am.length) return { P: [], sup: [] };
      /* os grupos (mesma superfície) */
      var G = [];
      am.forEach(function (q, j) { var g = G[G.length - 1]; if (g && g.S === q.S) g.j1 = j; else G.push({ S: q.S, j0: j, j1: j }); });
      function comp(g) { return am[g.j1].d - am[g.j0].d; }
      function yG(g, x, z) { return g.S ? yTubo(g.S, x, z) : null; }
      var mudou = true;
      while (mudou && G.length > 1) {
        mudou = false;
        for (var gi = 0; gi < G.length && !mudou; gi++) {
          var g = G[gi], ant = G[gi - 1], dep2 = G[gi + 1], ponta = gi === 0 || gi === G.length - 1, curto = !(g.S && g.S.faixa) && comp(g) < (ponta ? 0.20 : 0.30) - 1e-9;
          var viz = null;
          if (!g.S) viz = ant && ant.S ? ant : (dep2 && dep2.S ? dep2 : null);   /* sem teto (fora de qualquer superfície): segue o vizinho */
          else if (curto) {
            if (ant && dep2) { var xm = am[g.j0].x, zm = am[g.j0].z, ya = yG(ant, xm, zm), yd = yG(dep2, xm, zm); viz = ant.S === dep2.S ? ant : (ya == null ? dep2 : (yd == null ? ant : (ya <= yd ? ant : dep2))); }
            else viz = ant || dep2;
          }
          if (viz && viz !== g) { g.S = viz.S; mudou = true; }
          /* funde os vizinhos que ficaram iguais */
          if (mudou) { var H = []; G.forEach(function (x) { var h = H[H.length - 1]; if (h && h.S === x.S) h.j1 = x.j1; else H.push(x); }); G = H; }
        }
      }
      if (G.length === 1 && !G[0].S) {   /* nenhum teto no caminho todo: na altura de antes (pendência de quem chama) */
        return { P: P2.map(function (p) { return [p[0], yFalta, p[1]]; }), sup: P2.slice(1).map(function () { return null; }), semTeto: true };
      }
      /* ⚠ O DEGRAU NÃO FURA A VIGA (25/12/2026). Roteiro do defeito: a laje rebaixada do banho encosta na laje do hall numa VIGA (é onde
         o degrau de laje sempre fica); o eletroduto descia dentro dela e corria 7 cm pelo concreto da viga até a laje baixa. O pedaço
         ALTO segue por cima da viga, no enchimento do rebaixo, e o degrau vai para depois dela: o 1º ponto, até 60 cm para o lado do
         teto mais baixo, em que o pedaço alto, o degrau e o pedaço baixo ficam livres. Sem ponto livre nada muda (quem audita acusa). */
      function foraDaViga(g0, g1, ya, yb) {
        var desce = ya > yb, alto = Math.max(ya, yb), baixo = Math.min(ya, yb), b0 = g1.b, dB = (am[g1.j0 - 1].d + am[g1.j0].d) / 2;
        function ruim(c, fim) { var A = [c.x, alto, c.z], B = [c.x, baixo, c.z]; return !opc.livre([b0[0], alto, b0[1]], A) || !opc.livre(A, B) || !opc.livre(B, [fim.x, baixo, fim.z]); }
        function longe(j, passo, lim) { var q = am[j]; while (j !== lim && Math.abs(am[j + passo].d - dB) <= 0.60 && am[j + passo].seg === am[g1.j0].seg) { j += passo; q = am[j]; } return q; }
        var ini = { x: b0[0], z: b0[1] };
        if (desce) {
          if (!ruim(ini, longe(g1.j0, 1, g1.j1))) return;
          for (var j = g1.j0; j < g1.j1 && am[j].d <= dB + 0.60; j++) if (!ruim(am[j], longe(j, 1, g1.j1))) { g0.j1 = j; g1.j0 = j + 1; g1.b = [am[j].x, am[j].z]; return; }
        } else {
          if (!ruim(ini, longe(g1.j0 - 1, -1, g0.j0))) return;
          for (var i = g1.j0 - 1; i > g0.j0 && am[i].d >= dB - 0.60; i--) if (!ruim(am[i], longe(i, -1, g0.j0))) { g0.j1 = i - 1; g1.j0 = i; g1.b = [am[i].x, am[i].z]; return; }
        }
      }
      /* ⚠ A RAMPA (29/12/2026, pedido #244: "tem que fazer uma angulação certinho"). Roteiro do defeito: na divisa de dois tetos (forro a 2,60 com laje a 2,80 ao lado; o
         forro e a faixa da sanca) saía um toco em pé de 12 a 17 cm entre dois cantos de 90° — ninguém dobra um corrugado assim, e a curva não cabe no toco. Sobre o
         teto mais baixo há espaço livre (entreforro, vão do telhado): o eletroduto sobe inclinado por ali e já chega à divisa na altura do teto alto. Só vale para
         degrau de até RAMPA_MAX (acima disso ele desce em pé, dentro da parede, e a curva cabe) e para teto baixo que não é laje nem telha: nesses não há por onde.
         A testeira da sanca pede 10 cm de folga: a rampa acaba antes dela, senão o tubo raspa na faixa. */
      var RAMPA_MAX = 0.50, RAMPA = traj("rampa");
      function rampaEm(g0, g1, ya, yb) {
        var dy = Math.abs(ya - yb), baixa = ya < yb ? g0.S : g1.S; if (dy < 0.02 || dy >= RAMPA_MAX || !baixa || (baixa.tipo !== "forro" && baixa.tipo !== "ambiente")) return null;
        var alta = ya < yb ? g1.S : g0.S, fg = alta && alta.faixa ? 0.10 : 0, run = Math.max(RAMPA, 1.5 * dy), y = Math.max(ya, yb), b = g1.b, k = ya < yb ? g1.j0 - 1 : g1.j0, lim = ya < yb ? g0.j0 : g1.j1, passo = ya < yb ? -1 : 1;
        /* até onde o caminho segue reto no teto baixo: o canto (ou o fim) mais perto da divisa */
        while (k !== lim && am[k].vert == null) k += passo;
        var q = am[k], av = Math.sqrt(Math.pow(q.x - b[0], 2) + Math.pow(q.z - b[1], 2)), u = av > 1e-6 ? [(q.x - b[0]) / av, (q.z - b[1]) / av] : [0, 0];
        fg = Math.min(fg, Math.max(0, av - 0.05));
        var r2 = { baixa: ya < yb ? 0 : 1, y: y, alto: [b[0] + u[0] * fg, b[1] + u[1] * fg], fg: fg, pe: av > fg + run + 0.05 ? [b[0] + u[0] * (fg + run), b[1] + u[1] * (fg + run)] : null, av: av, run: run, u: u };
        if (opc.livre) {   /* a viga encostada na divisa: a rampa também não a fura */
          var pe = r2.pe || [q.x, q.z], yp = yTubo(baixa, pe[0], pe[1]);
          if (!opc.livre([pe[0], yp, pe[1]], [r2.alto[0], y, r2.alto[1]]) || !opc.livre([r2.alto[0], y, r2.alto[1]], [b[0], y, b[1]])) return null;
        }
        return r2;
      }
      /* as divisas: a bissecção (1 mm) ou, fora de parede, a parede mais perto pelo lado do teto mais baixo */
      for (var gb = 1; gb < G.length; gb++) {
        var g0 = G[gb - 1], g1 = G[gb], A0 = am[g1.j0 - 1], B0 = am[g1.j0], lo = [A0.x, A0.z], hi = [B0.x, B0.z];
        if (A0.seg === B0.seg) for (var it = 0; it < 10; it++) { var mid = [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2]; if (cls(mid[0], mid[1]) === g1.S) hi = mid; else lo = mid; }
        var xb = (lo[0] + hi[0]) / 2, zb = (lo[1] + hi[1]) / 2, ya2 = yTubo(g0.S, xb, zb), yb2 = yTubo(g1.S, xb, zb);
        g1.b = [xb, zb];
        if ((g1.rampa = rampaEm(g0, g1, ya2, yb2))) continue;
        if (opc.livre && Math.abs(ya2 - yb2) >= 0.02 && !opc.parede) foraDaViga(g0, g1, ya2, yb2);
        if (Math.abs(ya2 - yb2) < 0.02 || !opc.parede || opc.parede(xb, zb, Math.min(ya2, yb2), Math.max(ya2, yb2), 0.10)) continue;
        var dB = (A0.d + B0.d) / 2, achou = null;
        if (ya2 < yb2) { for (var j1 = g1.j0 - 1; j1 > g0.j0 && am[j1].d >= dB - 0.60 && achou == null; j1--) if (opc.parede(am[j1].x, am[j1].z, ya2, yb2, 0.02)) achou = j1; if (achou != null) { g0.j1 = achou - 1; g1.j0 = achou; g1.b = [am[achou].x, am[achou].z]; } }
        else { for (var j2 = g1.j0; j2 < g1.j1 && am[j2].d <= dB + 0.60 && achou == null; j2++) if (opc.parede(am[j2].x, am[j2].z, yb2, ya2, 0.02)) achou = j2; if (achou != null) { g0.j1 = achou; g1.j0 = achou + 1; g1.b = [am[achou].x, am[achou].z]; } }
      }
      /* o teto baixo entre dois altos: as duas rampas dividem o que há (senão a volta para baixo começava depois de já ter subido) */
      for (var gr = 1; gr + 1 < G.length; gr++) { var ra = G[gr].rampa, rb = G[gr + 1].rampa; if (ra && rb && ra.baixa === 1 && rb.baixa === 0 && ra.av < ra.fg + ra.run + rb.fg + rb.run + 0.10) { ra.pe = rb.pe = null; ra.junta = true; rb.junta = true; } }
      var out = [], sups = [];
      function poe(p, S) { var u = out[out.length - 1]; if (u && Math.abs(u[0] - p[0]) < 1e-4 && Math.abs(u[1] - p[1]) < 1e-4 && Math.abs(u[2] - p[2]) < 1e-4) return; if (out.length) sups.push(S); out.push(p); }
      function r(v) { return Math.round(v * 10000) / 10000; }
      G.forEach(function (g, gi) {
        var S = g.S;
        if (gi === 0) poe([r(am[0].x), r(yTubo(S, am[0].x, am[0].z)), r(am[0].z)], S);
        else {
          var Sa = G[gi - 1].S, xb = g.b[0], zb = g.b[1], ya2 = yTubo(Sa, xb, zb), yb = yTubo(S, xb, zb);
          var Ra = g.rampa;
          if (Ra) {
            var pe = Ra.pe, al = [r(Ra.alto[0]), r(Ra.y), r(Ra.alto[1])], bx = [r(xb), r(Ra.y), r(zb)], Sb = Ra.baixa ? S : Sa;
            if (Ra.baixa === 0) { if (pe) poe([r(pe[0]), r(yTubo(Sa, pe[0], pe[1])), r(pe[1])], Sa); if (Ra.fg > 0.01) poe(al, Sb); poe(bx, Sb); }
            else { poe(bx, Sa); if (Ra.fg > 0.01) poe(al, Sb); if (pe) poe([r(pe[0]), r(yTubo(S, pe[0], pe[1])), r(pe[1])], S); }
          }
          else if (Math.abs(ya2 - yb) < 0.02) poe([r(xb), r((ya2 + yb) / 2), r(zb)], S);   /* (menos de 2 cm: dobra, não degrau) */
          else { poe([r(xb), r(ya2), r(zb)], Sa); poe([r(xb), r(yb), r(zb)], "degrau"); }
        }
        /* os cantos do caminho dentro do grupo, e o fim; e a dobra onde o plano estendido bate na cota máxima ou mínima da superfície
           (yTubo limita: sem o ponto ali, a reta ia do teto alto direto ao fim, por dentro do telhado) */
        var lado0 = null;
        for (var j = g.j0; j <= g.j1; j++) {
          var q = am[j], lado = null;
          if (S.P && S.P.length >= 3) { var bq = faixaY(S), yq = S.y(q.x, q.z); lado = yq > bq[1] + 1e-9 ? 1 : (yq < bq[0] - 1e-9 ? -1 : 0); }
          var dobra = j > g.j0 && lado0 != null && lado !== lado0; lado0 = lado;
          if (q.vert != null || j === am.length - 1 || dobra) poe([r(q.x), r(yTubo(S, q.x, q.z)), r(q.z)], S);
        }
      });
      /* (a divisa em que o caminho segue reto em superfícies do mesmo tipo não vira emenda: a aplicação é a mesma) */
      function classe(S) { return S && S.tipo ? S.tipo + (S.assumido ? "!" : "") : S; }
      for (var ie = out.length - 2; ie > 0; ie--) if (classe(sups[ie - 1]) === classe(sups[ie]) && dSeg3(out[ie], [out[ie - 1], out[ie + 1]]) < 5e-4) { out.splice(ie, 1); sups.splice(ie, 1); }
      return { P: out, sup: sups };
    }
    return { sup: sup, em: em, corre: corre, drapear: drapear, yTubo: yTubo, dominante: dominante, estende: estende, emAmb: emAmb, correAmb: correAmb, emReal: emReal, fechados: fechados };
  }

  /* ---------------------------------------------------------------- O QUE ESTÁ NO CAMINHO (29/12/2026, pedido #244)
     ⚠ Roteiro do defeito: o caminho direto (28/12) corta o cômodo em diagonal e não olhava nada: passava por dentro do pilar do meio da sala, pela abertura da laje
     (shaft, escada) e pelo tubo de esgoto pendurado no entreforro. Três respostas, cada uma com o seu porquê:
       pilar e abertura da laje → CONTORNA em planta, pelo caminho mais curto com folga (na obra o corrugado passa ao lado, e na abertura não há onde embutir);
       viga → contorna quando ela acaba perto; senão cruza e o recado diz onde (furo em viga é decisão do projeto estrutural, não do traçado);
       tubo de água, esgoto, pluvial, gás ou refrigeração → LOMBADA suave por cima (ou por baixo, ou pela outra face da parede, onde couber): o eletroduto dobra, o tubo não.
     Duto retangular, bandeja e eletrocalha ficam de fora. Uma conta só para o traçado dos circuitos e para a ligação da iluminação (js/eletilum.js chama estas mesmas funções).
       obstaculos(estado) → [{ id, tipo: "pilar"|"viga", c, r, h }] · cortaCaixa({x,y,z}, {x,y,z}, o, tol) → bool
       barreiras(estado) → [{ id, tipo: "pilar"|"viga"|"abertura", P: [[x, z]…] (já com a folga), y0, y1 }] · batidas(P3, B) → as que o caminho 3D atravessa
       contorna([x, z], [x, z], [P…]) → [[x, z]…] | null · tubosDe(estado) → [{ id, sistema, a, b, r }] · salta(a, b, tubos, cabe) → { P: [[x, y, z]…], bate: [tubo] } */
  var RT = 0.0125;   /* meia largura do corrugado DN 20/25 (geometria) */
  function obstaculos(estado) {
    var out = [];
    arr(estado && estado.caixas).forEach(function (c) {
      if (!c || demolidoT(c)) return;
      if (c.tipo === "viga" || c.tipo === "pilar") out.push({ id: c.id, tipo: c.tipo, c: { x: num(c.cx, 0), y: num(c.cy, 0), z: num(c.cz, 0) }, r: num(c.rotY, 0), h: [num(c.comprimento, 0.2) / 2, num(c.altura, 0.3) / 2, num(c.espessura, 0.2) / 2] });
      else if (c.tipo === "metal" && c.metal && c.metal.o && c.metal.ex && isFinite(Number(c.metal.L))) {
        var m = c.metal, pf = m.perfil || {}, pad = Math.max(num(pf.d, 0.1), num(pf.bf, 0.1)) / 2, a = m.o, b = { x: m.o.x + m.ex.x * m.L, y: m.o.y + m.ex.y * m.L, z: m.o.z + m.ex.z * m.L };
        out.push({ id: c.id, tipo: /pilar|coluna/i.test(String(m.papel || "")) ? "pilar" : "viga", c: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, z: (a.z + b.z) / 2 }, r: 0,
          h: [Math.abs(a.x - b.x) / 2 + pad, Math.abs(a.y - b.y) / 2 + pad, Math.abs(a.z - b.z) / 2 + pad] });
      }
    });
    return out;
  }
  function cortaCaixa(p, q, o, tol) {
    var cs = Math.cos(o.r), sn = Math.sin(o.r);
    function loc(a) { var dx = a.x - o.c.x, dz = a.z - o.c.z; return [dx * cs - dz * sn, a.y - o.c.y, dx * sn + dz * cs]; }
    var A = loc(p), B = loc(q), t0 = 0, t1 = 1;
    for (var k = 0; k < 3; k++) {
      var h = o.h[k] - tol, d = B[k] - A[k];
      if (Math.abs(d) < 1e-12) { if (A[k] < -h || A[k] > h) return false; continue; }
      var ta = (-h - A[k]) / d, tb = (h - A[k]) / d; if (ta > tb) { var tt = ta; ta = tb; tb = tt; }
      t0 = Math.max(t0, ta); t1 = Math.min(t1, tb); if (t0 > t1) return false;
    }
    return true;
  }
  /* o canto da caixa em planta: a mesma rotação do cortaCaixa */
  function cantosDe(o) { var cs = Math.cos(o.r), sn = Math.sin(o.r); return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(function (s) { var a = s[0] * o.h[0], b = s[1] * o.h[2]; return [o.c.x + a * cs + b * sn, o.c.z - a * sn + b * cs]; }); }
  function vira(o, a, b) { return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); }
  /* casca convexa (anti-horária) e o afastamento dela para fora */
  function casca(P) {
    var L = P.slice().sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }), lo = [], up = [], i;
    for (i = 0; i < L.length; i++) { while (lo.length >= 2 && vira(lo[lo.length - 2], lo[lo.length - 1], L[i]) <= 1e-12) lo.pop(); lo.push(L[i]); }
    for (i = L.length - 1; i >= 0; i--) { while (up.length >= 2 && vira(up[up.length - 2], up[up.length - 1], L[i]) <= 1e-12) up.pop(); up.push(L[i]); }
    lo.pop(); up.pop(); return lo.concat(up);
  }
  function expande(P, d) {
    var n = P.length, R = P.map(function (p, i) { var q = P[(i + 1) % n], x = q[0] - p[0], z = q[1] - p[1], L = Math.sqrt(x * x + z * z) || 1; return { p: [p[0] + z / L * d, p[1] - x / L * d], u: [x / L, z / L] }; });
    return R.map(function (r1, i) {
      var r0 = R[(i + n - 1) % n], den = r0.u[0] * r1.u[1] - r0.u[1] * r1.u[0]; if (Math.abs(den) < 1e-9) return r1.p;
      var t = ((r1.p[0] - r0.p[0]) * r1.u[1] - (r1.p[1] - r0.p[1]) * r1.u[0]) / den; return [r0.p[0] + r0.u[0] * t, r0.p[1] + r0.u[1] * t];
    });
  }
  /* o trecho a–b atravessa o miolo do polígono convexo anti-horário? (encostar na borda não conta) */
  function cruzaPoly(a, b, P) {
    var t0 = 0, t1 = 1, dx = b[0] - a[0], dz = b[1] - a[1];
    for (var i = 0; i < P.length; i++) {
      var p = P[i], q = P[(i + 1) % P.length], ex = q[0] - p[0], ez = q[1] - p[1], L = Math.sqrt(ex * ex + ez * ez) || 1;
      var da = (ex * (a[1] - p[1]) - ez * (a[0] - p[0])) / L - 1e-4, dd = (ex * dz - ez * dx) / L;   /* > 0 = dentro */
      if (Math.abs(dd) < 1e-12) { if (da <= 0) return false; continue; }
      var t = -da / dd; if (dd > 0) t0 = Math.max(t0, t); else t1 = Math.min(t1, t);
      if (t0 >= t1) return false;
    }
    return true;
  }
  function contorna(A, B, Ps) {
    function dd(p, q) { return Math.sqrt(Math.pow(p[0] - q[0], 2) + Math.pow(p[1] - q[1], 2)); }
    function bate(p, q, L) { return L.some(function (P) { return cruzaPoly(p, q, P); }); }
    Ps = arr(Ps).filter(function (P) { return P.length >= 3 && !dentroP(A, P) && !dentroP(B, P); });   /* a ponta já dentro da folga: não há o que contornar */
    var uso = [], cam = [A, B];
    for (var it = 0; it < 8; it++) {
      var novos = Ps.filter(function (P) { return uso.indexOf(P) < 0 && cam.some(function (q, i) { return i > 0 && cruzaPoly(cam[i - 1], q, P); }); });
      if (!novos.length) return cam;
      uso = uso.concat(novos);
      var N = [A, B]; uso.forEach(function (P) { P.forEach(function (q) { if (!uso.some(function (O) { return O !== P && dentroP(q, O); })) N.push(q); }); });
      var D = N.map(function (n, i) { return i ? Infinity : 0; }), ant = [], ok = [];
      for (;;) {
        var u = -1; N.forEach(function (n, i) { if (!ok[i] && D[i] < Infinity && (u < 0 || D[i] < D[u])) u = i; });
        if (u < 0 || u === 1) break; ok[u] = 1;
        N.forEach(function (n, i) { if (ok[i]) return; var c = D[u] + dd(N[u], n); if (c < D[i] - 1e-9 && !bate(N[u], n, uso)) { D[i] = c; ant[i] = u; } });
      }
      if (D[1] === Infinity) return null;
      cam = []; for (var k = 1; k != null; k = ant[k]) cam.unshift(N[k]);
    }
    return null;
  }
  function barreiras(estado) {
    var f = traj("folgaEstrutura") + RT, out = [], fr = arr(estado && estado.forros).filter(function (x) { return x && x.ok !== false && !demolidoT(x) && arr(x.contorno).length >= 3; });
    obstaculos(estado).forEach(function (o) { out.push({ id: o.id, tipo: o.tipo, P: expande(casca(cantosDe(o)), f), y0: o.c.y - o.h[1], y1: o.c.y + o.h[1], o: o }); });
    arr(estado && estado.caixas).forEach(function (c) {
      if (!c || c.tipo !== "laje" || demolidoT(c)) return;
      arr(c.furos).forEach(function (q, i) {
        var P = arr(q && q.contorno ? q.contorno : q && q.pts ? q.pts : q).map(xzDe); if (P.length < 3) return;
        var H = casca(P), m = H.reduce(function (s, p) { return [s[0] + p[0] / H.length, s[1] + p[1] / H.length]; }, [0, 0]), y1 = num(c.cy, 0) + num(c.altura, 0) / 2, y0 = y1 - num(c.altura, 0);
        /* o vazio continua por baixo da laje (a caixa da escada, o shaft), a não ser que haja forro fechando ali */
        if (!fr.some(function (x) { return dentroP(m, x.contorno.map(xzDe)) && num(x.cota, 0) < y0 && num(x.cota, 0) > y0 - 1; })) y0 -= 1.0;
        out.push({ id: String((q && q.id) || c.id + "#" + (i + 1)), tipo: "abertura", P: expande(H, f), y0: y0, y1: y1 });
      });
    });
    return out;
  }
  function batidas(P3, B) {
    return arr(B).filter(function (b) {
      if (dentroP([P3[0][0], P3[0][2]], b.P) || dentroP([P3[P3.length - 1][0], P3[P3.length - 1][2]], b.P)) return false;   /* a caixa já está junto dele: não é o caminho que resolve */
      for (var i = 1; i < P3.length; i++) { var p = P3[i - 1], q = P3[i]; if (Math.max(p[1], q[1]) > b.y0 + 0.005 && Math.min(p[1], q[1]) < b.y1 - 0.005 && (Math.abs(p[0] - q[0]) + Math.abs(p[2] - q[2]) > 0.02 ? cruzaPoly([p[0], p[2]], [q[0], q[2]], b.P) : dentroP([p[0], p[2]], b.P))) return true; }
      return false;
    });
  }
  function tubosDe(estado) {
    var G = dep("HidGeo", "./biminstgeo.js");
    return arr(estado && estado.instalacoes && estado.instalacoes.trechos).filter(function (t) { return t && t.sistema !== "eletrica" && t.p1 && t.p2 && !demolidoT(t) && !(num(t.larg, 0) > 0) && num(t.dn, 0) > 0; }).map(function (t) {
      var c = null; try { c = G && G.cotasTubo ? G.cotasTubo(t.material, t.dn) : null; } catch (e) { c = null; }
      return { id: String(t.id), sistema: String(t.sistema), a: pt(t.p1), b: pt(t.p2), r: Math.max(num(t.dn, 0), num(c && c.de, 0)) / 2000 };
    });
  }
  /* a lombada do trecho reto a → b sobre os tubos que ele atravessa. cabe([x, y, z]) → bool: o eixo do eletroduto pode passar ali (dentro da laje, sobre o forro,
     dentro da parede)? Dois tubos juntos (água fria e quente) viram uma lombada só. O que não coube volta em bate. */
  /* ⚠ A RAMPA NÃO DEIXA TOCO NA PONTA (29/12/2026). Roteiro do defeito: a descida da tomada desviava do tubo de água, a rampa voltava ao prumo 10,5 cm acima da caixa e sobrava um
     pedaço reto de 8 cm até a boca dela. O grafo captura a ponta a até 12 cm (CAPT): o fio saltava da rampa para a caixa, o pedaço de 8 cm ficava sem fio, a limpeza do
     js/elecircuitos.js (3a) o tirava como inútil, e o eletroduto acabava no ar. Quando o que sobra é menor que a captura, a rampa vai direto até a ponta (fica mais suave, nunca mais
     perto do tubo) */
  var SALTO_MAX = 0.35;
  function salta(a, b, tubos, cabe) {
    var L = d3(a, b), fim = { P: [a, b], bate: [] }; if (L < 0.05 || !arr(tubos).length) return fim;
    var u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L, (b[2] - a[2]) / L], F = traj("folgaTubo") + RT, it = [];
    function esc(p, q) { return p[0] * q[0] + p[1] * q[1] + p[2] * q[2]; }
    tubos.forEach(function (T) {
      var D0 = T.r + F, k, Lt = d3(T.a, T.b); if (Lt < 1e-6) return;
      for (k = 0; k < 3; k++) if (Math.min(a[k], b[k]) - D0 > Math.max(T.a[k], T.b[k]) || Math.max(a[k], b[k]) + D0 < Math.min(T.a[k], T.b[k])) return;
      var v = [(T.b[0] - T.a[0]) / Lt, (T.b[1] - T.a[1]) / Lt, (T.b[2] - T.a[2]) / Lt], n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], s = Math.sqrt(esc(n, n)), w = [T.a[0] - a[0], T.a[1] - a[1], T.a[2] - a[2]];
      if (s < 0.26) {   /* quase paralelos (até 15°): não há o que saltar */
        for (k = 0; k <= 20; k++) if (dSeg3([a[0] + u[0] * L * k / 20, a[1] + u[1] * L * k / 20, a[2] + u[2] * L * k / 20], [T.a, T.b]) < D0 - 0.005) { fim.bate.push(T); return; }
        return;
      }
      n = [n[0] / s, n[1] / s, n[2] / s]; if ((Math.abs(n[1]) > 0.3 ? n[1] : (Math.abs(n[0]) > 0.3 ? n[0] : n[2])) < 0) n = [-n[0], -n[1], -n[2]];
      var d = esc(w, n), c = esc(u, v), sa = (esc(w, u) - c * esc(w, v)) / (s * s), sb = (c * esc(w, u) - esc(w, v)) / (s * s), m = D0 / s;
      if (Math.abs(d) >= D0 - 0.002 || sb < -D0 || sb > Lt + D0 || sa < -m || sa > L + m) return;
      it.push({ lo: sa - m, hi: sa + m, n: n, mais: d + D0, menos: d - D0, T: [T] });
    });
    if (!it.length) return fim;
    it.sort(function (x, y) { return x.lo - y.lo; });
    var G = []; it.forEach(function (x) { var g = G[G.length - 1]; if (g && x.lo - g.hi < 0.60 && esc(g.n, x.n) > 0.9) { g.hi = Math.max(g.hi, x.hi); g.mais = Math.max(g.mais, x.mais); g.menos = Math.min(g.menos, x.menos); g.T = g.T.concat(x.T); } else G.push(x); });
    var P = [a], at = 0;
    function em1(t, n, h) { return [a[0] + u[0] * t + n[0] * h, a[1] + u[1] * t + n[1] * h, a[2] + u[2] * t + n[2] * h]; }
    G.forEach(function (g) {
      var hs = [g.mais, g.menos].sort(function (x, y) { return Math.abs(x) - Math.abs(y); }).filter(function (h) { return Math.abs(h) <= SALTO_MAX && [g.lo, (g.lo + g.hi) / 2, g.hi].every(function (t) { return cabe(em1(t, g.n, h)); }); });
      if (!hs.length || g.lo < at + 0.03 || g.hi > L - 0.03) { fim.bate = fim.bate.concat(g.T); return; }
      var h = hs[0], run = Math.max(traj("rampa"), 1.5 * Math.abs(h)), i0 = Math.max(at, g.lo - run), i1 = Math.min(L, g.hi + run);
      if (i0 < CAPT) i0 = 0; if (i1 > L - CAPT) i1 = L;
      if (i0 > at + 0.01) P.push(em1(i0, g.n, 0)); P.push(em1(g.lo, g.n, h), em1(g.hi, g.n, h)); if (i1 < L - 0.01) P.push(em1(i1, g.n, 0));
      at = i1;
    });
    P.push(b); fim.P = P; return fim;
  }
  /* as paredes do modelo na forma do cabeEm (quem não tem a leitura do js/eleauto.js) */
  function paredesDe(estado) {
    return arr(estado && estado.caixas).filter(function (c) { return c && c.tipo === "parede" && !demolidoT(c); }).map(function (c) { var r = num(c.rotY, 0), y0 = num(c.cy, 0) - num(c.altura, 0) / 2; return { c: [num(c.cx, 0), num(c.cz, 0)], u: [Math.cos(r), -Math.sin(r)], n: [Math.sin(r), Math.cos(r)], h: num(c.comprimento, 0) / 2, e: num(c.espessura, 0.15) / 2, y0: y0, y1: y0 + num(c.altura, 0) }; });
  }
  /* cabe um eletroduto com o eixo em p? apl = a aplicação do trecho ("parede", "laje", "forro", "piso"); TT = tetos(estado); PWs = as paredes ({ c, u, n, h, e, y0, y1 }) */
  function cabeEm(TT, PWs, apl, p, piso) {
    if (apl === "parede") return arr(PWs).some(function (W) { return p[1] >= W.y0 - 0.02 && p[1] <= W.y1 + 0.02 && Math.abs((p[0] - W.c[0]) * W.u[0] + (p[2] - W.c[1]) * W.u[1]) <= W.h && Math.abs((p[0] - W.c[0]) * W.n[0] + (p[2] - W.c[1]) * W.n[1]) <= W.e - RT + 1e-6; });
    if (apl === "piso") return p[1] <= num(piso, p[1] + 0.03) - RT && p[1] >= num(piso, p[1] + 0.03) - 0.15;
    var y0 = p[1] - 2.0;
    if (apl === "laje") return TT.sup.some(function (S) { return S.tipo === "laje" && dentroP([p[0], p[2]], S.P) && p[1] >= S.y(p[0], p[2]) + RT - 0.003 && p[1] <= S.y(p[0], p[2]) + (S.alt || 0.1) - RT; });
    var m = TT.em(p[0], p[2], y0), e = TT.emReal(p[0], p[2], y0, function (S) { return S.tipo !== "forro"; }); if (!m) return true;
    if (m.tipo === "telhado") return p[1] <= m.y - RT && p[1] >= m.y - SALTO_MAX;
    if (m.tipo === "laje") return p[1] <= m.y - RT || cabeEm(TT, PWs, "laje", p, piso);
    return p[1] >= m.y + (m.esp || 0) + RT - 0.003 && (!e || p[1] <= e.y - RT);
  }

  /* ---------------------------------------------------------------- GRAFO */
  /* quadro = { id, p: [x, y, z] (centro), raio } · pontos = [{ id, no: [x, y, z] (centro da caixa ou do ponto), caixa: id|null }] */
  function grafo(estado, quadro, pontos) {
    var inst = (estado && estado.instalacoes) || {}, ts = arr(inst.trechos).filter(function (t) { return t && t.sistema === "eletrica" && t.p1 && t.p2; });
    var nos = [], adj = {}, pedacos = [], trechos = {};
    function novoNo(p, tipo, ref) { var k = nos.length; nos.push({ k: k, p: p, tipo: tipo, ref: ref }); adj[k] = []; return k; }
    function liga(a, b, L, trecho) { if (a === b) return; adj[a].push({ b: b, L: L, trecho: trecho }); adj[b].push({ b: a, L: L, trecho: trecho }); }
    /* as pontas (com união pela tolerância) */
    var pontas = [];
    ts.forEach(function (t) { trechos[String(t.id)] = t; pontas.push({ t: t, k: 0, p: pt(t.p1) }, { t: t, k: 1, p: pt(t.p2) }); });
    /* ⚠ A EMENDA DO CAMINHO NÃO É PONTA (28/12/2026). O eletroduto do lançador é um tubo contínuo gravado em pedaços: parte na dobra do telhado, no topo da
       subida do quadro, no canto. Roteiro do defeito: com o caminho direto, um tubo cruza o outro em ângulo a menos de 3 cm de uma dessas emendas e o grafo
       lia derivação — o fio "trocava" de tubo ali e nascia uma caixa octogonal no meio do teto, sem nada por baixo. Emenda = exatamente duas pontas do
       lançador no mesmo ponto (2 mm), sem caixa elétrica ao alcance; ela só encontra outro eletroduto que corra na MESMA direção (o paralelo da divisão dos
       lotados, o tronco dentro da ligação). A ponta sozinha e a feita à mão seguem como antes. */
    var cxE = arr(inst.pecas).filter(function (k) { return k && /^caixa_/.test(String(k.peca)) && (!k.sistema || k.sistema === "eletrica"); }).map(function (k) { return { p: [num(k.x, 0), num(k.y, 0), num(k.z, 0)], parede: /^caixa_4x/.test(String(k.peca)) }; });
    var AUTO_T = /^(elec|lig)-/, emenda = pontas.map(function (q, i) {
      if (!AUTO_T.test(String(q.t.id))) return null;
      var par = null, n = 0; pontas.forEach(function (o, j) { if (j !== i && d3(o.p, q.p) <= 0.002) { n++; par = o; } });
      if (n !== 1 || par.t === q.t || !AUTO_T.test(String(par.t.id))) return null;
      if (cxE.some(function (k) { return k.parede ? Math.sqrt(Math.pow(k.p[0] - q.p[0], 2) + Math.pow(k.p[2] - q.p[2], 2)) <= 0.07 && Math.abs(k.p[1] - q.p[1]) <= CAPT : d3(k.p, q.p) <= CAPT; })) return null;
      return [q.t, par.t];
    });
    function paralelos(t, u) {
      var a = pt(t.p1), b = pt(t.p2), c = pt(u.p1), d = pt(u.p2), v = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], w = [d[0] - c[0], d[1] - c[1], d[2] - c[2]];
      var m = d3(a, b) * d3(c, d); return m > 1e-9 && Math.abs(v[0] * w[0] + v[1] * w[1] + v[2] * w[2]) / m > 0.999;
    }
    function encontra(E, ts0) { return !E || E.some(function (t) { return ts0.some(function (u) { return u === t || paralelos(t, u); }); }); }
    var noPonta = [];
    pontas.forEach(function (q, i) {
      var achou = null;
      for (var j = 0; j < i && achou == null; j++) { var dj = d3(pontas[j].p, q.p); if (dj <= 0.002 || (dj <= TOL && (!emenda[i] || !emenda[j] || encontra(emenda[i], emenda[j])))) achou = noPonta[j]; }
      noPonta.push(achou != null ? achou : novoNo(q.p, "ponta"));
    });
    /* tês: a ponta que cai no MEIO de outro eletroduto parte o eletroduto ali */
    var cortes = {};
    ts.forEach(function (t) { cortes[t.id] = [{ s: 0, no: null }, { s: 1, no: null }]; });
    pontas.forEach(function (q, i) {
      ts.forEach(function (t) {
        if (t === q.t) return;
        var a = pt(t.p1), b = pt(t.p2), e = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l2 = e[0] * e[0] + e[1] * e[1] + e[2] * e[2]; if (!(l2 > 1e-9)) return;
        var s = ((q.p[0] - a[0]) * e[0] + (q.p[1] - a[1]) * e[1] + (q.p[2] - a[2]) * e[2]) / l2;
        if (s <= 1e-3 || s >= 1 - 1e-3) return;
        var c = [a[0] + e[0] * s, a[1] + e[1] * s, a[2] + e[2] * s];
        if (d3(c, q.p) <= TOL && encontra(emenda[i], [t])) cortes[t.id].push({ s: s, no: noPonta[i] });
      });
    });
    ts.forEach(function (t, it) {
      var C = cortes[t.id].slice(), a = pt(t.p1), b = pt(t.p2), L = t.comprimentoReal > 0 ? Math.min(d3(a, b), Number(t.comprimentoReal)) : d3(a, b);   /* (o corrugado com arco mede menos que a reta: o cabo também) */
      C[0].no = noPonta[it * 2]; C[1].no = noPonta[it * 2 + 1];
      C.sort(function (x, y) { return x.s - y.s; });
      for (var i = 0; i + 1 < C.length; i++) {
        var l = (C[i + 1].s - C[i].s) * L; if (C[i].no === C[i + 1].no) continue;
        pedacos.push({ trecho: String(t.id), a: C[i].no, b: C[i + 1].no, L: l });
        liga(C[i].no, C[i + 1].no, l, String(t.id));
      }
    });
    /* caixas e pontos: ligam as pontas próximas (sem comprimento) */
    var porCaixa = {};
    arr(inst.pecas).forEach(function (k) {
      if (!k || !/^caixa_/.test(String(k.peca))) return;
      var p = [num(k.x, 0), num(k.y, 0), num(k.z, 0)], n0 = novoNo(p, "caixa", String(k.id)), parede = /^caixa_4x/.test(String(k.peca)); porCaixa[String(k.id)] = n0;
      /* ⚠ a caixa de PAREDE só pega a ponta que chega nela (≤ 7 cm na horizontal): duas caixas costas com costas numa parede de
         10–15 cm ficavam a menos dos 12 cm da captura e uma "pegava" o eletroduto da outra — a rede passava pela parede e o
         chuveiro do banheiro chegava ao quadro pela descida do interruptor do corredor (13 m em vez de 7 m; integração n23) */
      nos.forEach(function (nd) { if (nd.tipo !== "ponta") return; var dh = Math.sqrt(Math.pow(nd.p[0] - p[0], 2) + Math.pow(nd.p[2] - p[2], 2)); if (parede ? dh <= 0.07 + 1e-9 && Math.abs(nd.p[1] - p[1]) <= CAPT + 1e-9 : d3(nd.p, p) <= CAPT + 1e-9) liga(n0, nd.k, 0, null); });
    });
    var noDePonto = {};
    arr(pontos).forEach(function (q) {
      if (q.caixa && porCaixa[q.caixa] != null) { noDePonto[q.id] = porCaixa[q.caixa]; return; }
      var n0 = novoNo(q.no, "ponto", q.id); noDePonto[q.id] = n0;
      nos.forEach(function (nd) { if (nd.tipo === "ponta" && d3(nd.p, q.no) <= CAPT + 1e-9) liga(n0, nd.k, 0, null); });
    });
    var noQD = null;
    if (quadro && quadro.p) {
      noQD = novoNo(quadro.p, "quadro", quadro.id);
      /* a ponta que chega no quadro: dentro da caixa do quadro, com folga (as subidas saem lado a lado pelo alto, ao longo da parede) */
      var u = quadro.u, dq = quadro.dir, lg = num(quadro.largura, 0.4), al = num(quadro.altura, 0.5);
      /* ⚠ a ponta que já chega numa CAIXA (a descida do interruptor ao lado do quadro) não é ponta do quadro: antes ela virava rota de
         comprimento 0 e a descida da ligação ficava sem fio no orçamento (integração n23, revisão adversarial) */
      var naCaixa = {}; Object.keys(porCaixa).forEach(function (cid) { adj[porCaixa[cid]].forEach(function (e) { if (!e.trecho) naCaixa[e.b] = 1; }); });
      nos.forEach(function (nd) {
        if (nd.tipo !== "ponta" || naCaixa[nd.k]) return;
        var dd = [nd.p[0] - quadro.p[0], nd.p[1] - quadro.p[1], nd.p[2] - quadro.p[2]], dentroQ;
        /* ⚠ (29/12/2026, #244) a subida mais afastada do leque fica a 44 cm do eixo: ele é feito com a largura do quadro PROPOSTO (0,40 m) e a do quadro posto é a do catálogo (0,28 m).
           O alcance dava 0,44 cravado: no sobrado a 23ª subida ficou 0,0004 mm fora, o quarto saiu sem ligação com o quadro e a rodada seguinte punha um ramal a mais */
        if (u && dq) dentroQ = Math.abs(dd[0] * u[0] + dd[2] * u[1]) <= lg / 2 + 0.31 + 1e-9 && Math.abs(dd[1]) <= al / 2 + 0.2 + 1e-9 && Math.abs(dd[0] * dq[0] + dd[2] * dq[1]) <= 0.25 + 1e-9;
        else dentroQ = d3(nd.p, quadro.p) <= num(quadro.raio, 0.3) + 1e-9;
        if (dentroQ) liga(noQD, nd.k, 0, null);
      });
    }
    return { nos: nos, adj: adj, trechos: trechos, pedacos: pedacos, noQD: noQD, noDePonto: noDePonto, noDeCaixa: porCaixa, noDe: function (id) { return noDePonto[id]; } };
  }

  /* ---------------------------------------------------------------- ROTAS (Dijkstra do quadro)
     opc = { pontos: [ids] (só estes), permitido: function (trechoId) → bool } — o circuito só passa pelos eletrodutos dele
     (o projeto grava qual circuito vai em qual eletroduto; o feito à mão, sem registro, serve a qualquer circuito) */
  function rotas(G, opc) {
    var out = {}; opc = opc || {}; if (!G || G.noQD == null) return out;
    var perm = typeof opc.permitido === "function" ? opc.permitido : null, pesoT = typeof opc.peso === "function" ? opc.peso : null;
    var dist = {}, ant = {}, feito = {}, fila = [G.noQD]; dist[G.noQD] = 0;
    while (fila.length) {
      var bi = 0; for (var i = 1; i < fila.length; i++) if (dist[fila[i]] < dist[fila[bi]]) bi = i;
      var u = fila.splice(bi, 1)[0]; if (feito[u]) continue; feito[u] = 1;
      G.adj[u].forEach(function (e) {
        if (e.trecho && perm && !perm(e.trecho)) return;
        var nd = dist[u] + e.L * (e.trecho && pesoT ? pesoT(e.trecho) : 1) + (e.trecho ? 0 : 1e-6); if (dist[e.b] == null || nd < dist[e.b] - 1e-9) { dist[e.b] = nd; ant[e.b] = { de: u, e: e }; fila.push(e.b); }
      });
    }
    (opc.pontos || Object.keys(G.noDePonto)).forEach(function (pid) {
      var n0 = G.noDePonto[pid]; if (n0 == null || dist[n0] == null) return;
      var ped = [], ids = [], x = n0, caixas = 0, passos = [];
      while (ant[x]) { var e = ant[x].e; if (e.trecho) { ped.push({ trecho: e.trecho, L: e.L }); if (ids.indexOf(e.trecho) < 0) ids.push(e.trecho); } passos.push({ de: ant[x].de, para: x, trecho: e.trecho || null }); if (G.nos[x].tipo === "caixa") caixas++; x = ant[x].de; }
      var Lr = 0; ped.forEach(function (q) { Lr += q.L; });
      /* passos: o caminho nó a nó (do quadro ao ponto) — o js/elecircuitos.js acha nele as DERIVAÇÕES sem caixa (6.2.11.1.9) */
      out[pid] = { comprimento: r4(Lr), trechos: ids.reverse(), pedacos: ped.reverse(), caixas: caixas, passos: passos.reverse() };
    });
    return out;
  }

  /* ---------------------------------------------------------------- O QUE SOBROU DE UMA RODADA ANTERIOR (29/12/2026, pedido #244)
     ⚠ Roteiro do defeito: projeto pronto; a luminária da sala anda 60 cm e a ligação da iluminação é refeita. Os ramais do lançador (elec-) continuavam indo até o lugar VELHO
     da caixa: ali se encontravam no ar, o grafo lia encontro de pontas, o fio seguia por eles e nascia uma caixa de derivação no meio do teto, sem nada embaixo; os que não
     serviam mais a ninguém ficavam no modelo e no orçamento, e a tomada debaixo do interruptor ganhava uma segunda descida. Quem roda o automático de novo espera o traçado certo.
     → { trechos: [ids elec- a retirar], caixas: [ids das de passagem (elecp-) que ficam sem eletroduto e das do teto (elel-…-cx) que ficam sem ele e sem luminária] }. Um ramal sai inteiro quando
         nenhum circuito passa por ele (semFio, dado por quem analisou), ou
         uma ponta dele não está em caixa, ponto ou quadro, nem no meio de outro eletroduto, nem numa ligação da iluminação.
     O que encosta em eletroduto feito à mão fica como está, e o ramal sem fio só sai quando o nome diz que é daqui (do quadro ou de um ponto do modelo). */
  /* o ramal e o número do pedaço, pelo nome: "elec-QD-L1-2" = pedaço 2 do ramal elec-QD-L1; "…-2-p2" = o paralelo dele. todos (os ids do modelo) desfaz a dúvida do nome antigo, em que
     o 2º ramal entre as mesmas caixas repetia o nome com um número atrás ("elec-QD-L1-0-2"); hoje ele nasce "elec-QD-L1-r2-0" */
  function ramalDe(id, todos) {
    id = String(id); var m = /^(.*)-(\d+)-(\d+)(-p\d+)?$/.exec(id); if (m && todos && Number(m[3]) >= 2 && !todos[m[1] + "-" + m[2] + "-0"] && !todos[m[1] + "-" + m[2] + "-1"]) return { b: m[1] + "~" + m[3], n: Number(m[2]) };
    m = /^(.*)-(\d+)(-p\d+)?$/.exec(id); return m ? { b: m[1], n: Number(m[2]) } : { b: id, n: 0 };
  }
  /* ⚠ O TOCO QUE CHEGA NA CAIXA FICA (29/12/2026). O pedaço de 8 a 11 cm antes da caixa tem as duas pontas na captura dela (12 cm): a rota pula da mais longe para a caixa e ele fica
     sem fio. Quem limpa o que não tem fio o apagava, e o eletroduto acabava no ar. Fica o pedaço sem fio que emenda num que TEM fio e leva até a caixa; o que está todo dentro da
     caixa, ou sobrou sozinho, sai como antes. vazio(id) → bool: não passa fio → { id: 1 } */
  function tocosDaCaixa(estado, vazio) {
    var I = (estado && estado.instalacoes) || {}, ts = arr(I.trechos).filter(function (t) { return t && t.sistema === "eletrica" && t.p1 && t.p2; }), cxs = arr(I.pecas).filter(function (k) { return k && /^caixa_/.test(String(k.peca)); }), fica = {};
    ts.forEach(function (t) {
      var a = pt(t.p1), b = pt(t.p2); if (!vazio(String(t.id)) || d3(a, b) > 2 * CAPT) return;
      cxs.forEach(function (k) {
        var c = [num(k.x, 0), num(k.y, 0), num(k.z, 0)], da = d3(a, c), db = d3(b, c), fora = da > db ? a : b; if (Math.max(da, db) > CAPT + 0.02 || Math.max(da, db) < 0.07 || Math.abs(da - db) < 0.02) return;
        if (ts.some(function (u) { return u !== t && !vazio(String(u.id)) && (d3(pt(u.p1), fora) <= 0.004 || d3(pt(u.p2), fora) <= 0.004); })) fica[String(t.id)] = 1;
      });
    });
    return fica;
  }
  function sobras(estado, quadro, pontos, semFio) {
    var I = (estado && estado.instalacoes) || {}, sai = {}, ehElec = function (id) { return /^elec-/.test(String(id)); }, ehAuto = function (id) { return /^(elec|lig)-/.test(String(id)); };
    var ts = arr(I.trechos).filter(function (t) { return t && t.sistema === "eletrica" && t.p1 && t.p2; }), porRamal = {}, todos = {}, RM = {};
    ts.forEach(function (t) { todos[String(t.id)] = 1; }); ts.forEach(function (t) { RM[String(t.id)] = ramalDe(t.id, todos); });
    ts.forEach(function (t) { if (ehElec(t.id)) (porRamal[RM[t.id].b] = porRamal[RM[t.id].b] || []).push(String(t.id)); });
    function nosso(id) { return id.indexOf("elec-QD-") === 0 || arr(pontos).some(function (q) { return id.indexOf("elec-" + q.id + "-") === 0; }); }
    var aMao = ts.filter(function (t) { return !ehAuto(t.id); });
    function encostaNaMao(t) { return aMao.some(function (m) { return [t.p1, t.p2].some(function (p) { return dSeg3(pt(p), [pt(m.p1), pt(m.p2)]) <= TOL; }) || [m.p1, m.p2].some(function (p) { return dSeg3(pt(p), [pt(t.p1), pt(t.p2)]) <= TOL; }); }); }
    var fixo = {}; ts.forEach(function (t) { if (ehElec(t.id) && encostaNaMao(t)) fixo[RM[t.id].b] = 1; });
    var vz = {}; arr(semFio).forEach(function (id) { vz[String(id)] = 1; }); var toco = tocosDaCaixa(estado, function (id) { return !!vz[id]; });
    arr(semFio).forEach(function (id) { id = String(id); if (RM[id] && !toco[id] && nosso(id) && !fixo[RM[id].b]) sai[id] = 1; });
    for (var volta = 0; volta < 20; volta++) {
      var est2 = { instalacoes: { trechos: ts.filter(function (t) { return !sai[String(t.id)]; }), pecas: I.pecas } }, G = grafo(est2, quadro, pontos), novos = 0;
      est2.instalacoes.trechos.forEach(function (t) {
        var id = String(t.id), R = RM[id]; if (!ehElec(id) || fixo[R.b] || sai[id]) return;
        var solta = [pt(t.p1), pt(t.p2)].some(function (p) {
          var N = G.nos.filter(function (nd) { return nd.tipo === "ponta" && d3(nd.p, p) <= TOL + 1e-6 && G.adj[nd.k].some(function (e) { return e.trecho === id; }); }); if (!N.length) return false;
          return !N.some(function (nd) {
            var n = {}; return G.adj[nd.k].some(function (e) {
              if (!e.trecho) return true; if (e.trecho === id) return false; if (!ehElec(e.trecho)) return true;
              var r = RM[e.trecho]; if (r.b === R.b) return r.n !== R.n;   /* (o paralelo -p2 é o mesmo pedaço, não um encosto) */
              if (/-desce$/.test(r.b) || /-desce$/.test(R.b)) return true;   /* a descida do teto até a luminária mais baixa: os ramais dela se encontram no alto (garanteDescida) */
              n[e.trecho] = (n[e.trecho] || 0) + 1; if (n[r.b] == null) n[r.b] = r.n; return n[e.trecho] >= 2 || n[r.b] !== r.n;    /* no meio de outro ramal: o tê */
            });
          });
        });
        if (solta) porRamal[R.b].forEach(function (x) { if (!sai[x]) { sai[x] = 1; novos++; } });
      });
      if (!novos) break;
    }
    var fica = ts.filter(function (t) { return !sai[String(t.id)]; }), tir = Object.keys(sai).sort();
    /* a octogonal do lançador (elel-…-cx) que ficou no lugar antigo da luminária: sem ponto nenhum embaixo (o js/eleauto.js já a retira no projeto completo; aqui é quem só refaz a ligação e os circuitos) */
    function semPonto(k) { return !arr(pontos).some(function (q) { return q.caixa === String(k.id) || (q.no && Math.sqrt(Math.pow(q.no[0] - num(k.x, 0), 2) + Math.pow(q.no[2] - num(k.z, 0), 2)) <= 0.15); }); }
    var cx = !tir.length ? [] : arr(I.pecas).filter(function (k) { return k && /^caixa_/.test(String(k.peca)) && (/^elecp-/.test(String(k.id)) || (/^elel-.*-cx$/.test(String(k.id)) && semPonto(k))); }).filter(function (k) {
      var p = [num(k.x, 0), num(k.y, 0), num(k.z, 0)], toca = function (t) { return d3(pt(t.p1), p) <= CAPT || d3(pt(t.p2), p) <= CAPT; }; return ts.some(function (t) { return sai[String(t.id)] && toca(t); }) && !fica.some(toca);
    }).map(function (k) { return String(k.id); });
    return { trechos: tir, caixas: cx };
  }

  /* ---------------------------------------------------------------- TRAÇADO (liga o que falta)
     o = { L (EleAuto.leitura), quadro: { id, p, topo, u, raio }, pontos: [{ id, kind, amb, pav, caixa, caixaP, luminaria, circ }],
           pesos: { circ: peso }, K (capacidade de um eletroduto em "pesos" de circuito), estado, grafoExistente, criterios }
     → { ops, trechos[{ id, op, L, apl, circuitos[] }], caixas[], atribuicao { trechoId: [circuitos] }, avisos, pendencias } */
  /* ⚠ A PONTA QUE CHEGA AO DRIVER DA SANCA (29/12/2026): a caixa dele fica em cima da faixa da sanca, 9 a 12 cm acima do forro em que o eletroduto corre. O tubo
     acabava embaixo dela, solto no ar (a captura da rede é de 12 cm: o auditor não via). O corrugado sobe ao longo do próprio trecho, reto até a caixa. Só a ponta
     de trecho deitado (≥ 0,30 m) que está no X, Z da caixa e de 2 a 15 cm fora da altura dela. ops: as operações de trecho (mudadas no lugar); cx = [x, y, z].
     (29/12/2026: com o eletroduto correndo por cima da faixa da sanca, a ponta vem de cima e para na tampa da caixa — 1,9 cm acima do centro —, sem descer pelo meio dela) */
  var SOBE_SANCA = 0.15;
  function pontaNaSanca(ops, cx) {
    arr(ops).forEach(function (t) {
      if (!t || t.op !== "trecho" || !t.p1 || !t.p2) return;
      var Lh = Math.sqrt(Math.pow(t.p1.x - t.p2.x, 2) + Math.pow(t.p1.z - t.p2.z, 2)); if (Lh < 0.02) return;
      ["p1", "p2"].forEach(function (k) {
        var q = t[k], dy = q.y - cx[1];
        if (Math.sqrt(Math.pow(q.x - cx[0], 2) + Math.pow(q.z - cx[2], 2)) > 2 * PAR + 0.005 || Math.abs(dy) > SOBE_SANCA) return;
        if (dy < 0 && Lh < 0.30) return;
        if (dy > 0.02) t[k] = { x: q.x, y: r4(cx[1] + 0.019), z: q.z }; else if (dy < -0.04) t[k] = { x: q.x, y: cx[1], z: q.z };
      });
    });
  }
  function tracar(o) {
    var L = o.L, T = TB(), Q = o.quadro, ops = [], novosT = [], novosK = [], avisos = [], pend = [], usados = {}, atrib = {};
    var K = num(o.K, 3), pesos = o.pesos || {};
    arr(o.estado && o.estado.instalacoes && o.estado.instalacoes.trechos).forEach(function (t) { usados[String(t.id)] = 1; });
    arr(o.estado && o.estado.instalacoes && o.estado.instalacoes.pecas).forEach(function (k) { usados[String(k.id)] = 1; });
    arr(o.estado && o.estado.familias).forEach(function (f) { usados[String(f.id)] = 1; });
    function novoId(pref) { var id = pref, k = 1; while (usados[id]) id = pref + "-" + (++k); usados[id] = 1; return id; }
    var porAmb = {}; L.ambientes.forEach(function (a) { porAmb[a.id] = a; });
    /* ⚠ o TETO REAL em cada ponto (ver tetos(), no alto): o pé-direito do ambiente (a.pe) só vale onde o modelo não tem forro, laje
       nem telhado por cima — e aí vira aviso, não silêncio */
    var TT = o.estado ? tetos(o.estado) : null, semTetoAvisado = {};
    var BAR = o.estado ? barreiras(o.estado) : [], TUBOS = o.estado ? tubosDe(o.estado) : [], obsPar = null, LADO_MIN = 0.21;   /* (o que está no caminho; LADO_MIN: ver aoLado) */
    function pisoDe(amb) { var a = porAmb[amb]; return a ? num(a.base, 0) : (Q ? Q.p[1] - 1.5 : 0); }
    function tetoDe(a) {
      var y = a && TT ? TT.correAmb(num(a.cx, 0), num(a.cz, 0), num(a.base, 0), a) : null;
      if (y != null) return y;
      avisaSemTeto(a, false);
      return a ? num(a.base, 0) + num(a.pe, 2.6) : (Q ? Q.p[1] + 1.3 : 2.6);
    }
    /* o nó de teto acima de um ponto (a altura do eixo do eletroduto ali) */
    function noTeto(p, amb) { var y = TT ? TT.correAmb(p[0], p[2], pisoDe(amb), porAmb[amb]) : null; return [p[0], y != null ? y : (porAmb[amb] ? tetoDe(porAmb[amb]) : p[1]), p[2]]; }
    function avisaSemTeto(a, parte) {
      if (a && !semTetoAvisado[a.id]) { semTetoAvisado[a.id] = 1; avisos.push("\"" + (a.nome || a.id) + "\": sem forro, laje nem telhado no modelo por cima" + (parte ? " de parte dele" : "") + " — o eletroduto de teto foi a " + (Math.round((num(a.base, 0) + num(a.pe, 2.6)) * 100) / 100) + " m (o pé-direito do ambiente)" + (parte ? " ali" : "") + "; modele o teto para ele acompanhar."); }
    }
    function aplTeto(a) { return a && a.forro ? "forro" : "laje"; }
    /* a aplicação do trecho de teto pela superfície que ele acompanha: sob o telhado sem forro o eletroduto corre no espaço do
       telhado — "forro" (espaço de construção, método B2 da Tabela 33: o de menor Iz dos dois, conservador). O teto ASSUMIDO do cômodo
       fechado sob o telhado também: não há laje no modelo que o embuta */
    function aplSup(S, a) { return S === "degrau" ? "parede" : (S && S.tipo && (S.tipo !== "ambiente" || S.assumido) ? (S.tipo === "laje" ? "laje" : "forro") : aplTeto(a)); }
    function mat(apl) { return apl === "laje" || apl === "piso" ? "elet_corrugado_ref" : "elet_corrugado"; }
    function peso(c) { return num(pesos[c], 1); }
    function pesoDe(S) { var t = 0; Object.keys(S).forEach(function (c) { t += peso(c); }); return t; }
    function uniao(a, b) { var o2 = {}; Object.keys(a).forEach(function (k) { o2[k] = 1; }); Object.keys(b).forEach(function (k) { o2[k] = 1; }); return o2; }
    /* a rede que JÁ existe: o que chega ao quadro */
    var Rx = rotas(o.grafoExistente), ligado = {};
    Object.keys(Rx).forEach(function (k) { ligado[k] = true; });
    /* ⚠ FONTE ÚNICA (integração n23, 23/10/2026): as COMPONENTES da rede que existe. O ponto que já chega por eletroduto a uma caixa
       de luminária (a descida que a "Ligação da iluminação" fez até o interruptor) NÃO ganha outra descida; e as luminárias já
       ligadas entre si formam UM hub para o tronco do quadro. Antes só valia "chega ao quadro": com a ligação em espera, cada
       interruptor e cada luminária ganhavam um segundo eletroduto ao lado do primeiro. */
    var GE = o.grafoExistente, paiC = {};
    function raiz(x) { while (paiC[x] !== x) { paiC[x] = paiC[paiC[x]]; x = paiC[x]; } return x; }
    if (GE) { GE.nos.forEach(function (nd) { paiC[nd.k] = nd.k; }); Object.keys(GE.adj).forEach(function (a) { GE.adj[a].forEach(function (e) { var ra = raiz(Number(a)), rb = raiz(e.b); if (ra !== rb) paiC[rb] = ra; }); }); }
    function compDe(pid) { if (!GE) return null; var k = GE.noDePonto[pid]; return k == null ? null : raiz(k); }
    /* as caixas elétricas que já existem (a de passagem não nasce em cima de nenhuma delas) */
    var caixasEx = arr(o.estado && o.estado.instalacoes && o.estado.instalacoes.pecas).filter(function (k) { return k && /^caixa_(4x|octog)/.test(String(k.peca)) && (!k.sistema || k.sistema === "eletrica"); }).map(function (k) { return { id: String(k.id), p: [num(k.x, 0), num(k.y, 0), num(k.z, 0)], parede: /^caixa_4x/.test(String(k.peca)) }; });
    /* os HUBS por ambiente (a caixa octogonal das luminárias); ambiente sem luminária ganha caixa de passagem no teto */
    var hubs = [], hubDeAmb = {};
    arr(o.pontos).forEach(function (q) { if (q.luminaria && q.caixaP) { var h = { id: q.id, caixa: q.caixa, p: q.caixaP, amb: q.amb, pav: q.pav, ligado: !!ligado[q.id], pendente: !!q.pendente, sanca: !!q.sanca, S: {} }; hubs.push(h); (hubDeAmb[q.amb] = hubDeAmb[q.amb] || []).push(h); } });
    arr(o.pontos).forEach(function (q) {
      if (q.luminaria || hubDeAmb[q.amb] || !porAmb[q.amb] || ligado[q.id]) return;
      var a = porAmb[q.amb], c = [num(a.cx, 0), tetoDe(a), num(a.cz, 0)];   /* no teto real do centro do ambiente */
      var id = novoId("elecp-" + a.id);
      ops.push({ op: "peca", id: id, peca: "caixa_octogonal", sistema: "eletrica", material: "pvc", x: r4(c[0]), y: r4(c[1]), z: r4(c[2]), rotY: 0 });
      novosK.push({ id: id, motivo: "caixa de passagem no teto: o ambiente não tem luminária para servir de caixa de derivação (6.2.11.1.9 b)" });
      var h = { id: id, caixa: id, p: c, amb: a.id, pav: a.pav, ligado: false, passagem: true, S: {} }; hubs.push(h); hubDeAmb[a.id] = [h];
    });
    if (!Q) return { ops: ops, trechos: novosT, caixas: novosK, atribuicao: atrib, avisos: avisos, pendencias: [{ texto: "Sem quadro de distribuição: os eletrodutos não foram traçados." }] };
    var PW = arr(L.paredes).filter(function (w) { return w && w.status !== "demolido"; }).map(function (w) {
      var r = num(w.rotY, 0), y0 = num(w.base, 0);
      return { w: w, c: [num(w.cx, 0), num(w.cz, 0)], u: [Math.cos(r), -Math.sin(r)], n: [Math.sin(r), Math.cos(r)], h: num(w.comprimento, 0) / 2, e: num(w.espessura, 0.15) / 2, y0: y0, y1: num(w.topo, y0 + num(w.altura, 2.8)) };
    });
    /* ⚠ A TOMADA POSTA À MÃO, SEM CAIXA (29/12/2026, #244: "entra na boca da caixa, sem ponta solta"). Roteiro: a pessoa põe só a tomada e roda o automático; o eletroduto ia
       até a origem da família, 5 mm FORA da face da parede, e descia por cima do reboco — e, debaixo do interruptor, ao lado da descida dele em vez de sair da caixa dele. A
       luminária posta à mão já ganhava a octogonal no ponto de chegada; a tomada ganha a 4×2 atrás dela, a 3 cm para dentro (o lugar da do lançador, js/eleauto.js). Só o ponto
       que recebe eletroduto NOVO e que encosta numa parede; o que já estava ligado fica como a pessoa fez. */
    var cxMao = {}, o1 = o, cxVelha = {}; arr(o1.estado && o1.estado.instalacoes && o1.estado.instalacoes.pecas).forEach(function (k) { if (k && /^caixa_4x/.test(String(k.peca))) cxVelha[String(k.id)] = 1; });
    o = {}; Object.keys(o1).forEach(function (k) { o[k] = o1[k]; });
    o.pontos = arr(o1.pontos).map(function (q) {
      var id = q.id + "-cx", dr = q.dir; if (q.caixa || !dr || !q.caixaP || (q.kind !== "tug" && q.kind !== "tue") || ligado[q.id] || (usados[id] && !cxVelha[id])) return q;
      var c = q.caixaP, rente = PW.some(function (W) { var x = c[0] - W.c[0], z = c[2] - W.c[1], t = Math.abs(x * W.n[0] + z * W.n[1]); return Math.abs(x * W.u[0] + z * W.u[1]) <= W.h && t >= W.e - 0.02 && t <= W.e + 0.03 && c[1] > W.y0 - 0.05 && c[1] < W.y1 + 0.05 && Math.abs(dr[0] * W.n[0] + dr[1] * W.n[1]) > 0.9; });
      if (!rente) return q;
      var q2 = {}; Object.keys(q).forEach(function (k) { q2[k] = q[k]; }); q2.caixaP = [c[0] - dr[0] * 0.03, c[1], c[2] - dr[1] * 0.03];
      cxMao[q.id] = { id: id, p: q2.caixaP, rotY: Math.atan2(dr[0], dr[1]), h: c[1] - pisoDe(q.amb) }; return q2;
    });
    var EAx = dep("EsqAuto", "./esqauto.js"), fbAmb = arr(L.ambientes).filter(function (a) { return a && arr(a.pts).length >= 3; });
    /* ⚠ A CAIXA TEM BOCA CONTADA (29/12/2026, pedido #244: "muitos eletrodutos chegando na mesma caixa" — 10 na luminária do meio da sala, 13 na da cozinha).
       A octogonal 4 × 4 tem uma medalha em cada uma das 8 faces (ficha do fabricante, js/elecatalogodados.js cx_oct_4x4_fundo_movel): 8 é o que cabe. O
       traçado procura ficar em até 6 (critério RA: sobra lugar para emendar o fio); acima de 8 o auditor acusa (ELE_CIRC_CAIXA_CHEIA). */
    var ALVO = num(o.criterios && o.criterios.bocasAlvo && o.criterios.bocasAlvo.valor, 6), nEnt = {};
    hubs.forEach(function (h) { nEnt[h.id] = 0; arr(o.estado && o.estado.instalacoes && o.estado.instalacoes.trechos).forEach(function (t) { if (t && t.sistema === "eletrica" && t.p1 && t.p2) [t.p1, t.p2].forEach(function (e) { if (d3([num(e.x, 0), num(e.y, 0), num(e.z, 0)], h.p) <= CAPT) nEnt[h.id]++; }); }); });
    /* o hub de cada ponto (o mais perto no ambiente; o seguinte quando a caixa dele já está cheia e o outro não fica longe) e os circuitos que cada hub recebe */
    var hubDoPonto = {}, servido = {};
    arr(o.pontos).forEach(function (q) {
      if (ligado[q.id] || !q.caixaP) return;
      var hs = hubDeAmb[q.amb]; if (!hs || !hs.length) return;
      var h0 = q.luminaria ? hs.filter(function (h) { return h.id === q.id; })[0] : (function (Lp) { var d0 = d3(Lp[0].p, q.caixaP); return Lp.filter(function (h) { return nEnt[h.id] < ALVO - 1 && d3(h.p, q.caixaP) <= d0 * 1.5 + 1; })[0] || Lp[0]; })(hs.slice().sort(function (x, y) { return d3(x.p, q.caixaP) - d3(y.p, q.caixaP); }));
      if (!q.luminaria) {
        var cq = compDe(q.id), hc = cq != null ? hs.filter(function (h) { return compDe(h.id) === cq; })[0] : null;   /* só o hub da MESMA sala */
        if (hc) { servido[q.id] = true; h0 = hc; }
      }
      hubDoPonto[q.id] = h0; if (!q.luminaria && !servido[q.id] && num(pesos[q.circ], 1) < K) nEnt[h0.id]++;
      if (q.circ && !h0.ligado) h0.S[q.circ] = 1;
    });
    /* os eletrodutos da LIGAÇÃO DA ILUMINAÇÃO (lig-<amb>-…) e os circuitos que já levam (o de luz da sala) */
    var luzDeAmb = {}; arr(o.pontos).forEach(function (q) { if (q.luminaria && q.circ && q.amb) (luzDeAmb[q.amb] = luzDeAmb[q.amb] || {})[q.circ] = 1; });
    /* (n: os condutores da luz que a ligação já pôs em cada um — o registro dela, js/eletilum.js fiacao) */
    var fioLuz = {}; arr(o.estado && o.estado.instalacoes && o.estado.instalacoes.ligacoes).forEach(function (r) { Object.keys((r && r.fiacao) || {}).forEach(function (t) { fioLuz[t] = Math.max(num(fioLuz[t], 0), num(r.fiacao[t] && r.fiacao[t].n, 0)); }); });
    var LIG = arr(o.estado && o.estado.instalacoes && o.estado.instalacoes.trechos).filter(function (t) { return t && t.sistema === "eletrica" && /^lig-/.test(String(t.id)) && t.p1 && t.p2; }).map(function (t) {
      var m = /^lig-(.+)-el-\d+$/.exec(String(t.id)); return { s: [pt(t.p1), pt(t.p2)], amb: m ? m[1] : null, S: uniao({}, (m && luzDeAmb[m[1]]) || {}), L: d3(pt(t.p1), pt(t.p2)), n: num(fioLuz[String(t.id)], 0), nX: 0, nPar: 0 };
    });
    /* as luminárias já ligadas entre si: UMA leva o tronco (a mais perto do quadro), as outras chegam por ela */
    /* (por sala: o eletroduto de uma sala que encosta no da vizinha não faz das duas um hub só — senão o chuveiro do banheiro
       chegava pela luz do corredor, 13 m em vez de 7 m) */
    /* ⚠ a luminária FORA de todo ambiente (a arandela da fachada, ligada pela caixa do interruptor da porta) que está na rede de uma sala
       entra no hub DESSA sala, e nunca é o representante dele (18/12/2026). Roteiro do defeito: sem ambiente ela formava um hub à parte,
       o tronco do quadro descia pela parede até a caixa dela e a alimentação da sala inteira passava pela caixa da luz externa */
    var porComp = {}, ambDeComp = {};
    hubs.forEach(function (h) { var c0 = compDe(h.id); if (c0 != null && porAmb[h.amb] && ambDeComp[c0] == null) ambDeComp[c0] = h.amb; });
    hubs.forEach(function (h) { var c0 = compDe(h.id); if (c0 == null) return; var a0 = porAmb[h.amb] ? h.amb : (ambDeComp[c0] != null ? ambDeComp[c0] : h.amb); (porComp[c0 + "|" + a0] = porComp[c0 + "|" + a0] || []).push(h); });
    Object.keys(porComp).forEach(function (c0) {
      var Lh = porComp[c0]; if (Lh.length < 2) return;
      if (Lh.some(function (h) { return h.ligado; })) { Lh.forEach(function (h) { h.ligado = true; }); return; }
      Lh.sort(function (x, y) { return (porAmb[x.amb] ? 0 : 1) - (porAmb[y.amb] ? 0 : 1) || custoQD(x) - custoQD(y); });
      Lh.slice(1).forEach(function (h) { Lh[0].S = uniao(Lh[0].S, h.S); h.S = {}; h.ligado = true; h.viaHub = Lh[0].id; });
    });
    /* ⚠ CAPACIDADE do eletroduto da ligação ENTRE as luminárias (revisão adversarial n23, 23/10/2026): o ponto servido pela luminária
       que chega pela outra (viaHub) leva os condutores dele pelo eletroduto da ligação — no SOBRADO de teste, a tomada e o split do
       quarto entravam no tubo entre as duas luminárias junto da luz (10 condutores num DN 20, que nem no DN 32 cabem pela ficha). Passou
       da capacidade (K pesos, contando a luz da sala), o ponto desce da luminária que recebe o tronco. */
    var hubPorId = {}; hubs.forEach(function (h) { hubPorId[h.id] = h; });
    /* ⚠ O APARELHO DE CIRCUITO PRÓPRIO VAI DIRETO DO QUADRO (29/12/2026, pedido #244: "ramais que atravessam a casa e voltam"). Roteiro do defeito: todo ponto
       saía da caixa da luminária do cômodo; o chuveiro, o forno e o cooktop, que já têm eletroduto só deles, entravam e saíam da caixa da luz sem emenda
       nenhuma — duas bocas a mais, e o caminho até o meio do cômodo e de volta à parede. Regra:
         o pesado (ocupa o eletroduto sozinho) vai direto sempre que o trecho cabe em 15 m − 3 m por curva com as 2 curvas (sobe e desce), com 0,25 m
         de folga; se não cabe, a caixa da luminária é a caixa de passagem dele, como antes;
         o leve (micro-ondas, geladeira, ar) divide o eletroduto do cômodo; vai direto só quando isso encurta o total ou alivia a caixa cheia:
         custo = metros de eletroduto + 2 m por eletroduto acima de ALVO na caixa (critério RA). */
    var direto = {}, porCirc = {};
    /* sobreposição no MESMO EIXO (um eletroduto por cima do outro) de [p, q] com os que já existem e os que este traçado já pôs */
    var POSTOS = arr(o.estado && o.estado.instalacoes && o.estado.instalacoes.trechos).filter(function (t) { return t && t.sistema === "eletrica" && t.p1 && t.p2 && !/^lig-/.test(String(t.id)); }).map(function (t) { return [pt(t.p1), pt(t.p2)]; });
    /* ---------- o que custa passar um circuito de tomada por dentro da ligação da iluminação */
    var CABO = traj("pesoCabo"), FIOS = 3, S_FIO = 2.5, PELOCUSTO = o.tracado === "custo", PELAPAREDE = PELOCUSTO || o.tracado === "parede", EPa = dep("EleParede", "./eleparede.js"), noGrupo = {}, raizS = {}, filhos = [], fonte = {}, cruza = [], relPar = null;   /* (3 fios — fase, neutro e terra — de 2,5 mm² por circuito) */
    function comOutro(Lg, S1) {   /* passar os circuitos S1 no vão Lg: metros de eletroduto a mais (0 = os fios cabem no que está lá), ou null se a capacidade em circuitos não deixa */
      if (!cabeNoLig(Lg, S1)) return null; var nv = Object.keys(S1).filter(function (c) { return !Lg.S[c]; }).length; if (!nv) return 0;
      if (!Lg.nPar && T.dnMinimo(Lg.n + Lg.nX + FIOS * nv, S_FIO) != null) return 0;
      return Lg.nPar && T.dnMinimo(Lg.nPar + FIOS * nv, S_FIO) != null ? 0 : Lg.L;
    }
    function passaNo(Lg, S1) {
      var nv = Object.keys(S1).filter(function (c) { return !Lg.S[c]; }).length, c = comOutro(Lg, S1); if (!nv) return;
      if (c === 0 && !Lg.nPar) Lg.nX += FIOS * nv; else Lg.nPar = (c === 0 ? Lg.nPar : 0) + FIOS * nv;
      Lg.S = uniao(Lg.S, S1);
    }
    /* os vãos da ligação da luminária r até cada alvo { id, p } da mesma sala (Dijkstra pelas pontas dos eletrodutos lig-) → { idDoAlvo: [LIG…] }; quem não está na corrente fica fora */
    function vaosDaLuz(r, alvos) {
      var nos = [], adj = {}, i; function no(p) { for (var k = 0; k < nos.length; k++) if (d3(nos[k], p) <= TOL) return k; nos.push(p); adj[nos.length - 1] = []; return nos.length - 1; }
      LIG.forEach(function (Lg) { if (Lg.amb !== r.amb) return; var a = no(Lg.s[0]), b = no(Lg.s[1]); adj[a].push({ b: b, Lg: Lg }); adj[b].push({ b: a, Lg: Lg }); });
      var np = nos.length, na = {}; function alvo(h) { i = nos.length; nos.push(h.p); adj[i] = []; for (var k = 0; k < np; k++) if (d3(nos[k], h.p) <= CAPT) { adj[k].push({ b: i, Lg: null }); adj[i].push({ b: k, Lg: null }); } return i; }
      na[r.id] = alvo(r); alvos.forEach(function (h) { if (na[h.id] == null) na[h.id] = alvo(h); });
      var dist = {}, de = {}, f = [na[r.id]], ok = {}; dist[na[r.id]] = 0;
      while (f.length) { f.sort(function (x, y) { return dist[x] - dist[y] || x - y; }); var u = f.shift(); if (ok[u]) continue; ok[u] = 1; adj[u].forEach(function (e) { var d = dist[u] + (e.Lg ? e.Lg.L : 0); if (dist[e.b] == null || d < dist[e.b] - 1e-9) { dist[e.b] = d; de[e.b] = { a: u, Lg: e.Lg }; f.push(e.b); } }); }
      var out = {}; [r].concat(alvos).forEach(function (h) { var k = na[h.id], L1 = []; if (dist[k] == null) return; while (de[k]) { if (de[k].Lg) L1.push(de[k].Lg); k = de[k].a; } out[h.id] = L1; });
      return out;
    }
    /* o interruptor que a ligação já serve, na rede da luminária h → { id, p, W } */
    function interruptoresDe(h) { var ch = compDe(h.id); return ch == null ? [] : arr(o.pontos).filter(function (p) { return p.kind === "interruptor" && servido[p.id] && p.caixaP && p.amb === h.amb && hubDoPonto[p.id] && compDe(p.id) === ch; }).map(function (p) { return { id: p.id, p: p.caixaP, sw: p }; }); }
    /* a descida do teto até a tomada: { W, m } = metros na parede (com o recuo de quem está debaixo de uma janela), peso do metro ali; null sem parede inteira */
    function descida(q) {
      var cx = q.caixaP, piso = pisoDe(q.amb), yT = noTeto(cx, q.amb)[1], W = paredeDaCaixa(cx, yT, piso).W; if (!W) return null;
      var cl = EPa ? EPa.cortavel(caixaDe(W.w.id) || W.w, 2 * W.e) : { tipo: "vedacao" }, s0 = sDe(W, cx[0], cx[2]), v = vaoCruza(W, s0, cx[1] + 0.026, yT), lad = v && cl.tipo !== "estrutural" ? pelaLateral(q, W, s0, v, cx, yT) : null;
      return { W: W, m: v ? (lad == null ? yT + cx[1] - 2 * piso : lad.m) : yT - cx[1], peso: cl.semRasgo || cl.tipo === "estrutural" ? traj("pesoParedeSeca") : traj("pesoParede") };
    }
    /* o que o js/eleparede.js precisa saber da parede: os vãos, os tubos, o quadro, as caixas e o que já foi cortado */
    function xParede(postos, rasgos) {
      return { PW: PW, caixaDe: caixaDe, vaoCruza: vaoCruza, tubos: TUBOS, quadro: Q, rasgos: rasgos, postos: postos,
        caixas: caixasEx.map(function (k) { return { id: k.id, p: k.p }; }).concat(arr(o.pontos).filter(function (q) { return q.caixaP && !q.luminaria; }).map(function (q) { return { id: q.id, p: q.caixaP }; })) };
    }
    /* ⚠ A DESCIDA AO LADO DO VÃO, EM DIAGONAL (29/12/2026, #262; a geometria é do EleParede.chega). Os prumos por onde a descida pode vir, do mais perto ao mais longe; em cada um, a
       chegada até a caixa. Junto do batente quando dá; se ali não há lugar (outra janela, pilar ou tubo encostado), o prumo livre seguinte, até rasgoMax, passando por baixo do que está no meio.
       Roteiro do defeito: só se tentava o batente; com duas janelas quase encostadas ou um pilar ao lado, a tomada ia PELO PISO a partir de outra parede — 13 m, três curvas e uma caixa
       de passagem no pé da parede. → { sJ, r (EleParede.chega) } | null. pena(sJ, r): os metros a mais que o lugar custa (cruzar outro eletroduto); sem ela, o primeiro que serve */
    function porOndeDesce(q, W, s0, v, cx, yT, X, t0, pena) {
      if (!EPa || !EPa.chega || !EPa.cortavel(caixaDe(W.w.id) || W.w, 2 * W.e).ok) return null;
      var alto = Math.min(yT, W.y1), minhas = {}, c = prumos(W, s0, v, cx[1], yT, t0), i, r, best = null, k; minhas[q.id] = 1; if (q.caixa) minhas[q.caixa] = 1;
      for (i = 0; i < c.length; i++) {
        r = EPa.chega(X, { id: q.id, ids: [q.caixa], p: cx, W: W, sJ: c[i], alto: alto }); if (!r.P) continue;
        /* ⚠ o pedaço em pé também: ao lado do batente costuma haver um interruptor, outra tomada ou o quadro, e a descida passava por dentro da caixa deles */
        if (EPa.livre(X, [r.P[0][0], alto, r.P[0][2]], r.P[0], minhas, false, 0.02).motivo) continue;
        k = pena ? pena(c[i], r) : 0; if (!best || r.L - r.sobe + k < best.c - 1e-6) best = { sJ: c[i], r: r, c: r.L - r.sobe + k }; if (!k) break;
      }
      return best;
    }
    /* a conta da descida ao lado do vão, para quem só mede o caminho (sem ver o que já está ocupado): { m (na parede), curvas (as da chegada) } | null. A mesma para a escolha da luminária e
       para o aparelho direto; guardada por ponto (é pedida uma vez por luminária da sala) */
    var ladoDe = {}, XM = null;
    function pelaLateral(q, W, s0, v, cx, yT) {
      if (ladoDe[q.id] !== undefined) return ladoDe[q.id]; XM = XM || xParede([], []);
      var g = porOndeDesce(q, W, s0, v, cx, yT, XM, null), sJ = g ? null : aoLado(W, s0, v, cx[1], yT);
      return (ladoDe[q.id] = g ? { m: yT - cx[1] - g.r.sobe + g.r.L, curvas: g.r.curvas } : (sJ == null ? null : { m: yT - cx[1] + Math.abs(sJ - s0), curvas: 1 }));
    }
    var cxPorId = null; function caixaDe(id) { if (!cxPorId) { cxPorId = {}; arr(o.estado && o.estado.caixas).forEach(function (c) { if (c && c.tipo === "parede") cxPorId[String(c.id)] = c; }); } return cxPorId[String(id)] || null; }
    /* os circuitos de cada luminária que recebe o tronco, de novo pelos pontos que ela alimenta agora */
    function refazS() {
      hubs.forEach(function (h) { h.S = {}; });
      arr(o.pontos).forEach(function (q) { var h = hubDoPonto[q.id]; if (!h || ligado[q.id] || !q.caixaP || !q.circ || direto[q.id]) return; var r = h.viaHub ? hubPorId[h.viaHub] : h; if (r && !r.ligado) r.S[q.circ] = 1; });
    }
    /* ---------- ⚠ PELA PAREDE, DE TOMADA A TOMADA (29/12/2026, #244; critério "tracado" = "parede"). Quem escolhe esta opção quer "economizar tubo" e "não ficar descendo cortes, tudo
       na vertical": a tomada sai da vizinha (ou do interruptor) sempre que isso gasta MENOS METROS DE ELETRODUTO que descer de novo do teto (pelo: o que cada uma custa pelo teto, com a
       luminária já escolhida). ⚠ O preço não entra aqui: 1 m na parede, com o rasgo e o chumbamento, custa o dobro de 1 m no forro, e com ele quase nada se ligava — a pessoa pedia a
       parede e recebia o desenho do teto. Quem mostra o preço das duas, lado a lado, é a comparação (js/eleopcoes.js). Só TUG e aparelho leve; o pesado ocupa o eletroduto sozinho, e o
       aparelho que já vai direto do quadro continua. O que não deu para juntar desce do teto, e o aviso diz por quê, cômodo por cômodo.
       ⚠ E SEM ESCOLHA, O MAIS BARATO (#262; "tracado" = "custo", o padrão do projeto novo — js/elecircuitos.js). Roteiro do defeito: quem não escolhia nada recebia "pelo teto", e duas
       tomadas a metro e meio uma da outra, na mesma parede, subiam as duas ao teto. Aqui a mesma ligação de tomada a tomada só é feita quando sai mais BARATA que a descida, com o rasgo, o
       chumbamento e o fio na conta (os pesos do TRAJETO): perto, pela parede; longe, pelo teto. pelo[id] vem em custo, não em metros. */
    function pelaParede(pelo, dir0) {
      var pesoP = function (S) { return pesoDe(S); }, rasgos = [], postos = POSTOS.concat(LIG.map(function (x) { return x.s; }));
      function rasgo(p, q, W) { if (Math.abs(p[0] - q[0]) + Math.abs(p[2] - q[2]) > 0.05) rasgos.push({ p: p, q: q, W: W }); }
      arr(o.estado && o.estado.instalacoes && o.estado.instalacoes.trechos).forEach(function (t) { if (t && t.sistema === "eletrica" && t.p1 && t.p2 && t.aplicacao === "parede") rasgo(pt(t.p1), pt(t.p2)); });
      var X = xParede(postos, rasgos);
      relPar = { ligacoes: 0, metros: 0, semUso: [], semTipo: [] }; var vistos = {}, semTipo = {};
      L.ambientes.forEach(function (a) {
        var hs = hubDeAmb[a.id]; if (!hs || !hs.length) return;
        var nos = [], motivos = {}, valeu = 0, sws = {};
        arr(o.pontos).forEach(function (q) {
          if (q.amb !== a.id || q.luminaria || !q.caixaP || !q.circ || dir0[q.id] || (q.kind !== "tug" && q.kind !== "tue") || peso(q.circ) >= K) return;
          var D = descida(q); if (!D) return; var S1 = {}; S1[q.circ] = 1;
          var pronto = !!(ligado[q.id] || servido[q.id]); if (!pronto && pelo[q.id] == null) return;
          nos.push({ id: q.id, ids: [q.caixa, q.id], q: q, p: q.caixaP, W: D.W, S: S1, raiz: pronto ? 0 : pelo[q.id], fixo: pronto, fechado: pronto });
        });
        if (!nos.some(function (n) { return !n.fixo; })) return;
        /* (o interruptor também é ponto de partida: a descida dele já existe. Quem se liga nele usa os eletrodutos da luz da sala, com a capacidade deles) */
        hs.forEach(function (h) { interruptoresDe(h).forEach(function (s) {
          if (sws[s.id]) return; var W = paredeDaCaixa(s.p, noTeto(s.p, a.id)[1], pisoDe(a.id)).W; if (!W) return; var r = h.viaHub ? hubPorId[h.viaHub] : h, V = vaosDaLuz(r, [s])[s.id]; if (!V || !V.length) return;
          sws[s.id] = V; nos.push({ id: s.id, ids: [s.sw.caixa, s.id], q: s.sw, p: s.p, W: W, S: uniao({}, luzDeAmb[a.id] || {}), raiz: 0, fixo: true, sw: V });
        }); });
        if (nos.length < 2) return;
        var memo = {};
        function so(S, fora) { var x = {}; Object.keys(S).forEach(function (c) { if (!fora[c]) x[c] = 1; }); return x; }
        function liga(i, j, S, A, B) {
          var k = i + "|" + j, r = memo[k]; if (!r) { r = memo[k] = EPa.corrida(X, nos[i], nos[j]); if (r.motivo) motivos[r.tipo] = motivos[r.tipo] || r.motivo; }
          if (r.motivo) return null;
          var nc = Object.keys(S).length, F = A.fixo ? A : (B.fixo ? B : null), c = PELOCUSTO ? r.custo + CABO * nc * r.L : r.L;
          if (F) {   /* preso num ponto que já tem eletroduto: o circuito novo tem de caber no que chega nele */
            var novo = so(S, F.S); if (Object.keys(novo).length) { var fx = F.nos.map(function (y) { return nos[y]; }).filter(function (y) { return y.fixo; })[0]; if (!fx.sw) return null; for (var y = 0; y < fx.sw.length; y++) { var m = comOutro(fx.sw[y], novo); if (m == null) return null; c += m + (PELOCUSTO ? CABO * Object.keys(novo).length * fx.sw[y].L : 0); } }
          }
          valeu = 1; return { custo: c, r: r };
        }
        function aceitou(e) {
          var P = e.r.P; for (var i = 1; i < P.length; i++) { postos.push([P[i - 1], P[i]]); rasgo(P[i - 1], P[i]); }
          Object.keys(memo).forEach(function (k) { var r = memo[k]; if (r.motivo ? r.tipo === "ocupado" || r.tipo === "rasgo" : r.paredes.some(function (w) { return e.r.paredes.indexOf(w) >= 0; })) delete memo[k]; });
          relPar.ligacoes++; relPar.metros += e.r.horizontal; if (e.r.horizontal > 0.05) e.r.paredes.forEach(function (w) { var c = EPa.cortavel(caixaDe(w), null); if (c.semTipo) semTipo[w] = 1; });
        }
        var Gs = EPa.encadeia(nos, liga, { pesoDe: pesoP, K: K, maxCirc: traj("circuitosParede"), grauMax: traj("entradasCaixa42"), ganhoMin: 0.10, aceitou: aceitou }).filter(function (g) { return g.nos.length > 1; });
        Gs.forEach(function (g) {
          var fx = g.nos.filter(function (k) { return nos[k].fixo; })[0], raiz = fx;
          if (raiz == null) raiz = g.nos.slice().sort(function (x, y) { return nos[x].raiz - nos[y].raiz || (nos[x].id < nos[y].id ? -1 : 1); })[0];
          grupoNaParede(g, raiz, nos, hs);
          if (fx != null && nos[fx].sw) nos[fx].sw.forEach(function (Lg) { passaNo(Lg, so(g.S, luzDeAmb[a.id] || {})); });
        });
        /* por que as que sobraram continuam no teto */
        var soltas = nos.filter(function (n, i) { return !n.fixo && !Gs.some(function (g) { return g.nos.indexOf(i) >= 0; }); });
        if (soltas.length && nos.filter(function (n) { return !n.fixo; }).length > 1) {
          var pq = motivos.estrutural || (valeu ? "a vizinha está mais longe que a caixa do teto, e pela parede gastaria mais eletroduto" : (motivos["vão"] || motivos.fina || motivos.concreto || motivos.muro || motivos.pilar || motivos.tubo || motivos.quadro || motivos.caixa || motivos.rasgo || motivos.longe || motivos["sem parede"] || motivos.curva || "não há caminho na parede"));
          relPar.semUso.push({ amb: a.id, nome: a.nome || a.id, pontos: soltas.map(function (n) { return n.id; }), motivo: pq, estrutural: !!motivos.estrutural });
        }
      });
      relPar.semTipo = Object.keys(semTipo).sort(); refazS();
      function grupoNaParede(g, raiz, nos, hs) {
        var rz = nos[raiz], hR = hubDoPonto[rz.id] || hs[0]; g.nos.forEach(function (k) { var q = nos[k].q; noGrupo[q.id] = 1; });
        if (!rz.fixo) raizS[rz.id] = { S: g.S, g: g, nos: nos };
        g.nos.forEach(function (k) { var n = nos[k]; if (n === rz || n.fixo) return; nEnt[hubDoPonto[n.id].id]--; });
        pendura(rz.id, raiz, g, nos, hR);
      }
    }
    /* os filhos de quem recebe a descida, da raiz para fora (a raiz pode mudar quando a luminária é escolhida) */
    function pendura(idRaiz, raiz, g, nos, hub) {
      filhos = filhos.filter(function (f) { return f.g !== g; });
      EPa.arvore(g, raiz, nos).forEach(function (e) { var q = nos[e.para].q; filhos.push({ g: g, de: nos[e.de].id, q: q, S: e.S, P: e.inv ? e.r.P.slice().reverse() : e.r.P }); hubDoPonto[q.id] = hub; });
      if (!nos[raiz].fixo) hubDoPonto[idRaiz] = hub;
    }
    function ehFilho(id) { return filhos.some(function (f) { return f.q.id === id; }); }
    arr(o.pontos).forEach(function (q) { if (q.circ) porCirc[q.circ] = (porCirc[q.circ] || 0) + 1; });
    function nPacotes(S) { var pk = []; Object.keys(S).sort(function (x, y) { return peso(y) - peso(x) || (x < y ? -1 : 1); }).forEach(function (c) { for (var i = 0; i < pk.length; i++) if (pk[i] + peso(c) <= K + 1e-9) { pk[i] += peso(c); return; } pk.push(peso(c)); }); return pk.length; }
    function dH(p, q) { return Math.sqrt(Math.pow(p[0] - q[0], 2) + Math.pow(p[2] - q[2], 2)); }
    /* → { L (do quadro ao ponto), curvas (2; até 3 quando a descida contorna uma janela no prumo do ponto), ate (até o alto da parede), W } | null */
    function comprDireto(q) {
      var cx = q.caixaP, yT = noTeto(cx, q.amb)[1], c2 = [[Q.topo[0], Q.topo[2]], [cx[0], cx[2]]], W = paredeDaCaixa(cx, yT, pisoDe(q.amb)).W, ate = dH(Q.topo, cx) + Math.abs(yT - Q.topo[1]);
      if (!W || foraDoTeto(c2, pisoDe(q.amb)) > 0.3) return null;
      var s0 = sDe(W, cx[0], cx[2]), v = vaoCruza(W, s0, cx[1] + 0.026, yT), lad = v ? pelaLateral(q, W, s0, v, cx, yT) : null; if (v && lad == null) return null;
      return { L: ate + (v ? lad.m : Math.abs(yT - cx[1])), curvas: v ? 2 + lad.curvas : 2, ate: ate, W: W };
    }
    /* quantos eletrodutos chegam na caixa do hub: os que já estão, os que descem dela e os do quadro */
    function entradas(h) { return nEnt[h.id] + (h.ligado ? 0 : nPacotes(h.S)); }
    function aparelhosDiretos() {
      var EL0 = T.ELETRODUTO, leves = {}, sobra = {};
      function limC(n) { return EL0.trechoInterno_m - n * EL0.reducaoPorCurva_m - 0.25; }
      arr(o.pontos).forEach(function (q) {
        if (q.kind !== "tue" || !q.circ || porCirc[q.circ] !== 1 || !hubDoPonto[q.id] || ligado[q.id] || servido[q.id] || noGrupo[q.id]) return;
        var cD = comprDireto(q), pes = peso(q.circ) >= K, h = hubDoPonto[q.id], r = h.viaHub ? hubPorId[h.viaHub] : h; if (!cD) { if (pes) nEnt[h.id]++; return; }
        if (cD.L > limC(cD.curvas)) { if (pes) nEnt[h.id]++; if (cD.ate <= limC(1)) (sobra[h.id] = sobra[h.id] || []).push({ q: q, pes: pes, L: cD.L, W: cD.W }); return; }
        var L1 = cD.L;
        if (pes) { direto[q.id] = { q: q }; return; }
        if (!r || r.ligado) return;
        (leves[r.id] = leves[r.id] || []).push({ q: q, dir: L1, hub: dH(h.p, q.caixaP) + Math.abs(h.p[1] - q.caixaP[1]) });
      });
      Object.keys(direto).forEach(function (id) { hubs.forEach(function (h) { delete h.S[direto[id].q.circ]; }); });
      Object.keys(leves).forEach(function (rid) {
        var r = hubPorId[rid], Lv = leves[rid].sort(function (x, y) { return (x.dir - x.hub) - (y.dir - y.hub) || (x.q.id < y.q.id ? -1 : 1); }), best = null, LQ = dH(r.p, Q.topo) + Math.abs(r.p[1] - Q.topo[1]);
        for (var m = 0; m <= Lv.length; m++) {
          var S = uniao({}, r.S), c = 0; Lv.forEach(function (x, i) { if (i < m) { delete S[x.q.circ]; c += x.dir; } else c += x.hub; });
          var np = nPacotes(S); c += np * LQ + 2 * Math.max(0, nEnt[rid] - m + np - ALVO);
          if (!best || c < best.c - 0.5) best = { c: c, m: m };
        }
        Lv.slice(0, best.m).forEach(function (x) { direto[x.q.id] = { q: x.q }; nEnt[rid]--; hubs.forEach(function (h) { delete h.S[x.q.circ]; }); });
      });
      /* ⚠ a caixa que AINDA passa das 8 bocas (a cozinha da casa de teste: 4 tomadas, forno, micro-ondas e geladeira numa luminária só): o aparelho que não coube
         direto vai direto com uma caixa de passagem DELE no teto, a 20 cm da parede em que desce — o pesado primeiro (são duas bocas a menos) */
      Object.keys(sobra).forEach(function (hid) {
        var h = hubPorId[hid], M = num(o.criterios && o.criterios.bocasMax && o.criterios.bocasMax.valor, 8);
        sobra[hid].sort(function (x, y) { return (y.pes ? 1 : 0) - (x.pes ? 1 : 0) || x.L - y.L || (x.q.id < y.q.id ? -1 : 1); }).forEach(function (x) {
          if (entradas(h) <= M) return;
          direto[x.q.id] = { q: x.q, W: x.W, comCaixa: true }; nEnt[hid]--; hubs.forEach(function (g) { delete g.S[x.q.circ]; });
        });
      });
      /* a caixa de passagem do cômodo sem luminária que só servia ao aparelho direto não nasce */
      hubs = hubs.filter(function (h) {
        if (!h.passagem || arr(o.pontos).some(function (q) { return hubDoPonto[q.id] === h && !direto[q.id]; })) return true;
        ops = ops.filter(function (op) { return op.id !== h.id; }); novosK = novosK.filter(function (k) { return k.id !== h.id; }); return false;
      });
    }
    /* ⚠ DE QUE LUMINÁRIA (OU INTERRUPTOR) SAI CADA TOMADA (29/12/2026, #244: "sempre deixar mais eficiente possível"). Roteiro do defeito: cada tomada saía da luminária MAIS PERTO dela;
       numa sala com seis luminárias em corrente (paralelo, dois retornos: 9 condutores de luz), o circuito das tomadas passava por todas, e como os 3 condutores dele não cabiam no DN 32 da
       luz, cada vão entre luminárias ganhava um eletroduto a mais do lado — 10,7 m e duas bocas em cada caixa, para poupar 1 m na descida de uma tomada. E a tomada debaixo do
       interruptor saía sempre da caixa dele, mesmo quando isso pedia o segundo eletroduto até lá. Agora a conta é da SALA (árvore por setor): entre os conjuntos de luminárias e
       interruptores de onde o circuito pode sair, ligados pela árvore mais barata, o de menor custo =
         metros de eletroduto novo (o vão da ligação custa zero se os condutores cabem nele; um eletroduto inteiro ao lado, se não cabem; ou um eletroduto novo, reto, entre duas
         luminárias que a ligação não une) + cabo × metros por onde o circuito passa + 2 m por eletroduto acima de ALVO bocas numa caixa.
       → { pontoId: metros de eletroduto que a tomada custa } (o que o traçado pela parede tem de bater; no traçado pelo mais barato, o custo dela) */
    function escolheSaidas() {
      var grupos = {}, ordem = [], real = {}, valor = {};
      arr(o.pontos).forEach(function (q) {
        var h = direto[q.id] ? null : hubDoPonto[q.id]; if (!h || q.luminaria || servido[q.id] || ligado[q.id] || !q.circ || ehFilho(q.id)) return;
        var r = h.viaHub ? hubPorId[h.viaHub] : h, S1 = {}; S1[q.circ] = 1; if (raizS[q.id]) S1 = uniao({}, raizS[q.id].S);
        /* a sala que já estava ligada ao quadro: não se sabe o que passa em cada vão dela, fica a luminária mais perto */
        var k = (r.ligado && !hubs.some(function (x) { return x.viaHub === r.id; }) ? "=" + h.id : r.id) + "|" + Object.keys(S1).sort().join("+");
        if (!grupos[k]) { grupos[k] = { r: k.charAt(0) === "=" ? h : r, S: S1, it: [] }; ordem.push(k); }
        grupos[k].it.push({ q: q, nos: raizS[q.id] ? raizS[q.id].g.nos.map(function (i) { return raizS[q.id].nos[i]; }) : null });
      });
      ordem.sort(function (x, y) { return grupos[y].it.length - grupos[x].it.length || (x < y ? -1 : 1); });
      ordem.forEach(function (k) { var g = grupos[k]; if (pesoDe(g.S) < K || g.it[0].nos) g.it.forEach(function (x) { nEnt[hubDoPonto[x.q.id].id]--; }); });
      ordem.forEach(function (k) { doGrupo(grupos[k]); });
      return PELOCUSTO ? valor : real;
      function doGrupo(g) {
        /* ⚠ a tomada não sai de ARANDELA (29/12/2026, #244): a subida dela até o teto já é da ligação da iluminação, então o ramal nascia no canto do alto da parede, três eletrodutos se
           encontrando sem caixa (6.2.11.1.9) — na sala comprida, na parede de FORA, junto da luz da fachada. Fica a luminária do teto (ou a única que o cômodo tem) */
        function noAlto(h) { return !!porAmb[h.amb] && (h.pendente || h.sanca || noTeto(h.p, h.amb)[1] - h.p[1] <= 0.30); }
        var r = g.r, leve = pesoDe(g.S) < K, nc = Object.keys(g.S).length, V0 = {}, hs = [r].concat(hubs.filter(function (x) { return x.viaHub === r.id && noAlto(x); })), sws = leve ? interruptoresDe(r) : [];
        var alc = vaosDaLuz(r, hs.concat(sws)); hs = hs.filter(function (h) { return alc[h.id]; }); sws = sws.filter(function (s) { return arr(alc[s.id]).length; });
        /* o que custa cada ponto de partida para cada tomada (ou grupo de tomadas da parede: a melhor porta de entrada dele) */
        g.it.forEach(function (x) {
          x.c = {};
          hs.forEach(function (h) { (x.nos || [{ q: x.q }]).forEach(function (n) { var D = descida(n.q), d0 = dH(h.p, n.q.caixaP), c = d0 * (1 + CABO * nc) + (D ? D.m * (D.peso + CABO * nc) : 0); if (!x.c[h.id] || c < x.c[h.id].c - 1e-6) x.c[h.id] = { c: c, h: h, n: n, m: d0 + (D ? D.m : 0) }; }); });
          if (!x.nos) sws.forEach(function (s) { var G0 = noInterruptor(x.q, s); if (G0) x.c[s.id] = { c: G0.m * (G0.peso + CABO * nc), s: s, G: G0, m: G0.m }; });
        });
        sws = sws.filter(function (s) { return g.it.some(function (x) { return x.c[s.id]; }); });
        var Fs = hs.concat(sws), N = Fs.length, E = [];
        if (N > 1) vaos();
        /* todos os conjuntos de pontos de partida até 9; acima disso, tira um por vez enquanto melhora */
        var best = custo([0]);
        if (N > 1 && N <= 9) { for (var bits = 1; bits < (1 << (N - 1)); bits++) { var L1 = [0]; for (var b = 1; b < N; b++) if (bits & (1 << (b - 1))) L1.push(b); melhor(custo(L1)); } }
        else if (N > 9) { for (var Lt = Fs.map(function (h, i) { return i; }), at = custo(Lt), mud = true; mud && Lt.length > 1;) { mud = false; var mi = null; Lt.slice(1).forEach(function (h) { var t = custo(Lt.filter(function (x) { return x !== h; })); if (t && (!at || t.c < at.c - 1e-6) && (!mi || t.c < mi.t.c)) mi = { h: h, t: t }; }); if (mi) { Lt = Lt.filter(function (x) { return x !== mi.h; }); at = mi.t; mud = true; } } melhor(at); }
        fecha();
        function melhor(t) { if (t && (!best || t.c < best.c - 1e-6)) best = t; }
        function tam(P) { return arr(P).reduce(function (s, Lg) { return s + Lg.L; }, 0); }
        /* os vãos possíveis entre dois pontos de partida: por dentro (ou ao lado) da ligação da iluminação, ou um eletroduto novo entre duas luminárias */
        function vaos() {
          hs.forEach(function (h) { V0[h.id] = vaosDaLuz(h, Fs); });
          for (var i = 0; i < hs.length; i++) for (var j = i + 1; j < N; j++) {
            var A = Fs[i], B = Fs[j], P = V0[A.id][B.id], m = 0, c = 0, ok = !!P;
            if (P && hs.some(function (h) { return h !== A && h !== B && V0[A.id][h.id] && V0[h.id][B.id] && tam(V0[A.id][h.id]) > 0.01 && tam(V0[h.id][B.id]) > 0.01 && tam(V0[A.id][h.id]) + tam(V0[h.id][B.id]) <= tam(P) + 1e-6; })) ok = false;   /* (passa por outra luminária: são dois vãos) */
            if (ok) { P.forEach(function (Lg) { var x = comOutro(Lg, g.S); if (x == null) ok = false; else { m += x; c += x + CABO * Lg.L * nc; } }); }
            if (ok) E.push({ i: i, j: j, c: c, m: m, vs: P });
            if (!leve || j >= hs.length || (ok && !(m > 0)) || A.sanca || B.sanca) continue;
            var d = dH(A.p, B.p) + Math.abs(A.p[1] - B.p[1]), a2 = [A.p[0], A.p[2]], b2 = [B.p[0], B.p[2]];
            if (d < 0.30 || d > T.ELETRODUTO.trechoInterno_m - 2 * T.ELETRODUTO.reducaoPorCurva_m || (ok && d > m - 0.10) || foraDoTeto([a2, b2], pisoDe(A.amb)) > 0.3) continue;
            if (hs.some(function (h) { if (h === A || h === B) return false; var k = ((h.p[0] - a2[0]) * (b2[0] - a2[0]) + (h.p[2] - a2[1]) * (b2[1] - a2[1])) / Math.pow(dH(A.p, B.p), 2); return k > 0 && k < 1 && Math.abs((h.p[0] - a2[0]) * (b2[1] - a2[1]) - (h.p[2] - a2[1]) * (b2[0] - a2[0])) / dH(A.p, B.p) < 0.20; })) continue;   /* (atravessaria a caixa de outra) */
            E.push({ i: i, j: j, c: d * (1 + CABO * nc), m: d, novo: true });
          }
          E.sort(function (x, y) { return x.c - y.c || x.i - y.i || x.j - y.j; });
        }
        /* o conjunto L1 (sempre com a luminária que recebe o tronco, a 0): a árvore mais barata entre eles, cada tomada no mais barato, e as bocas. Caixa cheia: refaz com 2 m a mais em
           quem passa por ela */
        function custo(L1) { var t = conta(L1, null); for (var v = 0; t && t.cheia && v < 2; v++) { var t2 = conta(L1, t.cheia); if (!t2 || t2.c >= t.c - 1e-6) break; t = t2; } return t; }
        function conta(L1, sc) {
          var dentro = {}, pai = {}, ar = [], c = 0, bo = {}, i; L1.forEach(function (k) { dentro[k] = 1; pai[k] = k; });
          function rz(x) { while (pai[x] !== x) x = pai[x]; return x; }
          function mais(k) { return sc && k < hs.length && sc[Fs[k].id] ? 2 : 0; }
          if (L1.length > 1) {
            var Es = E.filter(function (e) { return dentro[e.i] && dentro[e.j]; }); if (sc) Es = Es.map(function (e) { return { e: e, c: e.c + (e.m > 0 ? mais(e.i) + mais(e.j) : 0) }; }).sort(function (x, y) { return x.c - y.c; }).map(function (x) { return x.e; });
            Es.forEach(function (e) { var a = rz(e.i), b = rz(e.j); if (a !== b) { pai[b] = a; ar.push(e); } }); if (ar.length < L1.length - 1) return null;
          }
          var esc = []; for (i = 0; i < g.it.length; i++) { var m = null, mc = 0; L1.forEach(function (k) { var t = g.it[i].c[Fs[k].id]; if (t && (!m || t.c + mais(k) < mc - 1e-6)) { m = t; mc = t.c + mais(k); } }); if (!m) return null; esc.push(m); c += m.c; if (m.h && leve) bo[m.h.id] = (bo[m.h.id] || 0) + 1; }
          ar.forEach(function (e) { c += e.c; if (e.m > 0) [e.i, e.j].forEach(function (k) { if (k < hs.length) bo[Fs[k].id] = (bo[Fs[k].id] || 0) + 1; }); });
          var cheia = null; hs.forEach(function (h) { var x = nEnt[h.id] + (bo[h.id] || 0) + (h === r && !r.ligado ? nPacotes(r.S) : 0) - ALVO; if (x > 0) { c += 2 * x; (cheia = cheia || {})[h.id] = 1; } });
          return { c: c, esc: esc, ar: ar, bo: bo, cheia: cheia };
        }
        function fecha() {
          if (!best) { g.it.forEach(function (x) { nEnt[hubDoPonto[x.q.id].id]++; }); return; }
          var grau = {}, quantas = {}, visto = { 0: 1 }, falta = best.ar.slice(), v;
          best.ar.forEach(function (e) { grau[e.i] = (grau[e.i] || 0) + 1; grau[e.j] = (grau[e.j] || 0) + 1; }); best.esc.forEach(function (m) { var id = (m.h || m.s).id; quantas[id] = (quantas[id] || 0) + 1; });
          g.it.forEach(function (x, i) {
            var m = best.esc[i], id = (m.h || m.s).id, kn = Fs.indexOf(m.h || m.s), ult = kn > 0 && grau[kn] === 1 ? best.ar.filter(function (e) { return e.i === kn || e.j === kn; })[0] : null;
            real[x.q.id] = m.m + (ult ? ult.m / quantas[id] : 0) + (m.h && best.cheia && best.cheia[id] ? 2 : 0); valor[x.q.id] = m.c + (ult ? ult.c / quantas[id] : 0) + (m.h && best.cheia && best.cheia[id] ? 2 : 0);   /* (o eletroduto que só existe para chegar nessa luminária também é dela) */
            if (m.s) { fonte[x.q.id] = { s: m.s, G: m.G }; hubDoPonto[x.q.id] = r; return; }
            hubDoPonto[x.q.id] = m.h; if (!x.nos) return;
            var R0 = raizS[x.q.id]; delete raizS[x.q.id]; raizS[m.n.id] = R0; pendura(m.n.id, R0.nos.indexOf(m.n), R0.g, R0.nos, m.h);
          });
          /* da luminária do tronco para fora: os vãos que o circuito ocupa e os eletrodutos novos entre luminárias */
          for (v = 0; falta.length && v < 40; v++) falta = falta.filter(function (e) {
            if (!visto[e.i] && !visto[e.j]) return true; var a = visto[e.i] ? e.i : e.j, b = a === e.i ? e.j : e.i; visto[b] = 1;
            if (e.novo) cruza.push({ pai: Fs[a], filho: Fs[b], S: uniao({}, g.S) }); else e.vs.forEach(function (Lg) { passaNo(Lg, g.S); }); return false;
          });
          hs.forEach(function (h) { nEnt[h.id] += best.bo[h.id] || 0; });
        }
      }
    }
    if (PELAPAREDE && EPa) {
      /* quanto cada tomada custa pelo teto (medido com a escolha pronta, e desfeito): é o que a parede tem de bater */
      var F0 = foto(); aparelhosDiretos(); var pelo = escolheSaidas(), dir0 = direto; volta(F0); pelaParede(pelo, dir0);
    } else if (PELAPAREDE) avisos.push("O traçado pela parede não carregou (js/eleparede.js): as tomadas foram pelo teto.");
    aparelhosDiretos(); escolheSaidas();
    function copiaM(a) { var o2 = {}; Object.keys(a).forEach(function (k) { o2[k] = a[k]; }); return o2; }
    function foto() { return { n: copiaM(nEnt), h: copiaM(hubDoPonto), hubs: hubs.slice(), S: hubs.map(function (h) { return uniao({}, h.S); }), L: LIG.map(function (x) { return { S: uniao({}, x.S), nX: x.nX, nPar: x.nPar }; }), ops: ops.slice(), k: novosK.slice() }; }
    function volta(f) { nEnt = copiaM(f.n); hubDoPonto = copiaM(f.h); hubs = f.hubs.slice(); hubs.forEach(function (h, i) { h.S = uniao({}, f.S[i]); }); LIG.forEach(function (x, i) { x.S = f.L[i].S; x.nX = f.L[i].nX; x.nPar = f.L[i].nPar; }); ops = f.ops.slice(); novosK = f.k.slice(); direto = {}; fonte = {}; cruza = []; }
    function sobreposto(p, q, lista, tol) {
      var L0 = d3(p, q); if (L0 < 0.01) return 0;
      var u = [(q[0] - p[0]) / L0, (q[1] - p[1]) / L0, (q[2] - p[2]) / L0], tot = 0;
      lista.forEach(function (s) {
        var w = [s[1][0] - s[0][0], s[1][1] - s[0][1], s[1][2] - s[0][2]], Lw = Math.sqrt(w[0] * w[0] + w[1] * w[1] + w[2] * w[2]); if (Lw < 0.01) return;
        if (Math.abs(Math.abs((u[0] * w[0] + u[1] * w[1] + u[2] * w[2]) / Lw) - 1) > 1e-3) return;
        function pj(r) { var v = [r[0] - p[0], r[1] - p[1], r[2] - p[2]], t = v[0] * u[0] + v[1] * u[1] + v[2] * u[2], x = [v[0] - u[0] * t, v[1] - u[1] * t, v[2] - u[2] * t]; return { t: t, d: Math.sqrt(x[0] * x[0] + x[1] * x[1] + x[2] * x[2]) }; }
        var a0 = pj(s[0]), a1 = pj(s[1]); if (a0.d > tol || a1.d > tol) return;
        tot += Math.max(0, Math.min(L0, Math.max(a0.t, a1.t)) - Math.max(0, Math.min(a0.t, a1.t)));
      });
      return tot;
    }
    /* quase no mesmo eixo (até 5,7° — 28/12/2026): no caminho direto dois eletrodutos que saem do quadro a 4 cm um do outro e acabam no CENTRO da mesma caixa
       chegam um dentro do outro no último metro. Mede quanto do caminho fica a menos de `tol` do outro; a ponta anda 4 cm de lado e os dois correm em paralelo. */
    function rente(p, q, lista, tol) {
      var L0 = d3(p, q), n = Math.ceil(L0 / 0.05), tot = 0; if (L0 < 0.05) return 0;
      var u = [(q[0] - p[0]) / L0, (q[1] - p[1]) / L0, (q[2] - p[2]) / L0];
      lista.forEach(function (s) {
        var w = [s[1][0] - s[0][0], s[1][1] - s[0][1], s[1][2] - s[0][2]], Lw = Math.sqrt(w[0] * w[0] + w[1] * w[1] + w[2] * w[2]); if (Lw < 0.05) return;
        var c = 1 - Math.abs((u[0] * w[0] + u[1] * w[1] + u[2] * w[2]) / Lw); if (c > 5e-3) return;
        for (var k = 0; k <= n; k++) {
          var x = [p[0] + (q[0] - p[0]) * k / n, p[1] + (q[1] - p[1]) * k / n, p[2] + (q[2] - p[2]) * k / n];
          var t = Math.max(0, Math.min(1, ((x[0] - s[0][0]) * w[0] + (x[1] - s[0][1]) * w[1] + (x[2] - s[0][2]) * w[2]) / (Lw * Lw)));
          if (d3(x, [s[0][0] + w[0] * t, s[0][1] + w[1] * t, s[0][2] + w[2] * t]) <= tol) tot += L0 / (n + 1);
        }
      });
      return tot;
    }
    /* ⚠ CAPACIDADE do eletroduto da ligação (revisão adversarial n23, 23/10/2026): o tronco só passa POR DENTRO do eletroduto da sala
       se o conjunto (o circuito de luz dela + os do tronco + os de outro tronco que já passou ali) cabe em K "pesos". Roteiro do
       defeito: na casa de teste (ordem pontos → ligação → circuitos) o tronco da área de serviço (C2, C5, C9) entrava no eletroduto
       do ponto de luz do quarto 2 (C10): 4 circuitos e 11 condutores num DN 20, que nem num DN 32 cabem pela ficha do fabricante
       (6.2.11.1.6 a) — o lançador deixava o DN 20 sem pendência e o auditor acusava "lotado". Acima da capacidade o tronco passa AO
       LADO (desvio de PAR, com entrada e saída em diagonal curta). */
    function cabeNoLig(Lg, circs) { return pesoDe(uniao(Lg.S, circs || {})) <= K + 1e-9; }
    /* segue = há outro pedaço depois deste: o desvio que vai até a ponta não volta ao eixo no último palmo (saía um dente de 10 cm com 110° no canto, onde curva nenhuma cabe — 29/12/2026);
       o pedaço seguinte começa de onde ele parou */
    function recortar(a, b, circs, segue) {
      var L0 = d3(a, b); if (!LIG.length || L0 < 0.01) return [[a, b]];
      var u = [(b[0] - a[0]) / L0, (b[1] - a[1]) / L0, (b[2] - a[2]) / L0], tiras = [];
      /* ⚠ no eletroduto da ligação só se entra (e se sai) PELA CAIXA (29/12/2026; 6.2.11.1.9). Roteiro do defeito: no sobrado, o tronco vindo do quadro alcançava a linha da ligação no canto em
         cima do interruptor e seguia por dentro dela: três eletrodutos se encontrando no canto, sem caixa. Fora de caixa ele passa ao lado, até a caixa */
      function porCaixa(t) { if (t <= 0.02 || t >= L0 - 0.02) return true; var p = [a[0] + u[0] * t, a[1] + u[1] * t, a[2] + u[2] * t]; return caixasEx.concat(novosK, hubs).some(function (k) { return k.p && d3(k.p, p) <= CAPT; }); }
      LIG.forEach(function (Lg) {
        var s = Lg.s, w = [s[1][0] - s[0][0], s[1][1] - s[0][1], s[1][2] - s[0][2]], Lw = Math.sqrt(w[0] * w[0] + w[1] * w[1] + w[2] * w[2]); if (Lw < 0.01) return;
        if (Math.abs(Math.abs((u[0] * w[0] + u[1] * w[1] + u[2] * w[2]) / Lw) - 1) > 1e-3) return;
        function proj(p) { var q = [p[0] - a[0], p[1] - a[1], p[2] - a[2]], t = q[0] * u[0] + q[1] * u[1] + q[2] * u[2], r = [q[0] - u[0] * t, q[1] - u[1] * t, q[2] - u[2] * t]; return { t: t, d: Math.sqrt(r[0] * r[0] + r[1] * r[1] + r[2] * r[2]) }; }
        var p0 = proj(s[0]), p1 = proj(s[1]); if (p0.d > TOL || p1.d > TOL) return;
        var lo = Math.max(0, Math.min(p0.t, p1.t)), hi = Math.min(L0, Math.max(p0.t, p1.t)); if (hi - lo > 0.02) tiras.push({ lo: lo, hi: hi, lig: Lg, cabe: cabeNoLig(Lg, circs) && porCaixa(lo) && porCaixa(hi) });
      });
      if (!tiras.length) return [[a, b]];
      tiras.sort(function (x, y) { return x.lo - y.lo; });
      var out = [], cur = 0, ultCabe = false, ultLig = null;
      /* ⚠ o toco de até 2,5 cm só some se a ligação passa a MENOS da TOL do grafo da ponta que ele ligava (revisão adversarial,
         18/12/2026): a ligação pode correr até 3 cm de lado (TOL) — o toco medido só AO LONGO do eixo deixava a ponta do canto até
         √(2,5² + 3²) ≈ 3,9 cm da ligação, fora da TOL: o grafo não junta, a rota do ponto parte no canto e ele fica sem quadro */
      var JUNTA = TOL - 0.002;
      function P(t) { return [a[0] + u[0] * t, a[1] + u[1] * t, a[2] + u[2] * t]; }
      /* a direção do desvio: horizontal, perpendicular ao eletroduto (na vertical, ao longo da parede do quadro) */
      var nH = Math.abs(u[1]) > 0.9 ? (Q && Q.u ? [Q.u[0], 0, Q.u[1]] : [1, 0, 0]) : [-u[2], 0, u[0]], ln = Math.sqrt(nH[0] * nH[0] + nH[2] * nH[2]) || 1; nH = [nH[0] / ln, 0, nH[2] / ln];
      tiras.forEach(function (ti) {
        if (ti.cabe) {
          /* (o toco de menos de 2,5 cm (abaixo da TOL de 3 cm do grafo, que liga as pontas) entre a caixa e o começo da ligação fica dentro da caixa: não é eletroduto — era um segundo tubo
             de 1,5 cm no mesmo eixo da ligação, saindo da mesma caixa) */
          if (ti.lo - cur > (cur === 0 && dSeg3(a, ti.lig.s) <= JUNTA ? 0.025 : 0.005)) out.push([P(cur), P(ti.lo)]);
          ti.lig.S = uniao(ti.lig.S, circs || {});
          if (ti.hi > cur) { ultCabe = true; ultLig = ti.lig; }
          cur = Math.max(cur, ti.hi); return;
        }
        if (ti.hi <= cur + 0.005) return;
        /* (⚠ a diagonal que acaba na caixa mede mais que a captura de 12 cm: com 10 cm as duas pontas dela eram "da caixa", o fio a pulava, a limpeza do lançador a tirava e o eletroduto
           ficava no ar a 11 cm da caixa — o mesmo defeito da rampa em salta(), 29/12/2026) */
        var A0 = Math.max(cur, ti.lo - 0.10), B0 = Math.min(L0, ti.hi + 0.10), terco = (B0 - A0) / 3, sD = Math.min(A0 < 1e-6 ? CAPT + 0.05 : 0.10, terco), reto = segue && B0 > L0 - 0.10, sF = reto ? 0 : Math.min(B0 > L0 - 1e-6 ? CAPT + 0.05 : 0.10, terco); if (reto) B0 = L0;
        var lados = [[1, 1], [-1, 1], [1, 2], [-1, 2]], esc = null;
        lados.forEach(function (lv) {
          if (esc) return;
          var dlt = lv[0] * lv[1] * PAR, off = [nH[0] * dlt, 0, nH[2] * dlt], q1 = P(A0 + sD), q2 = P(B0 - sF);
          q1 = [q1[0] + off[0], q1[1], q1[2] + off[2]]; q2 = [q2[0] + off[0], q2[1], q2[2] + off[2]];
          if (!sobreposto(q1, q2, LIG.map(function (x) { return x.s; }).concat(POSTOS), TOL)) esc = [q1, q2];
        });
        if (!esc) { var dl = PAR, q1b = P(A0 + sD), q2b = P(B0 - sF); esc = [[q1b[0] + nH[0] * dl, q1b[1], q1b[2] + nH[2] * dl], [q2b[0] + nH[0] * dl, q2b[1], q2b[2] + nH[2] * dl]]; }
        if (A0 - cur > 0.005) out.push([P(cur), P(A0)]);
        out.push([P(A0), esc[0]], [esc[0], esc[1]]); if (reto) out.fim = esc[1]; else out.push([esc[1], P(B0)]);
        cur = B0; ultCabe = false;
      });
      if (L0 - cur > (ultCabe && dSeg3(b, ultLig.s) <= JUNTA ? 0.025 : 0.005)) out.push([P(cur), b]);   /* (idem no fim: a descida da ligação já chega à caixa) */
      return out;
    }
    function emDiagonal(a, b) { var h = dH(a, b), v = Math.abs(a[1] - b[1]); return h >= 0.10 && v >= 0.10 && v <= h * Math.tan((traj("diagonalGraus") + 5) * Math.PI / 180); }   /* (a subida do quadro em leque e a entrada a 8 cm do prumo são quase em pé: ficam de fora) */
    /* um trecho do lançador (aplicação explícita: o método de instalação da Tabela 33 sai dela) */
    function trecho(pref, p1, p2, apl, circs) {
      if (d3(p1, p2) < 0.005) return null;
      var id = novoId(pref);
      var op = { op: "trecho", id: id, sistema: "eletrica", material: mat(apl), dn: 20, p1: obj(p1), p2: obj(p2), aplicacao: apl, curvaDN: apl === "parede" && emDiagonal(p1, p2) ? traj("diagonalRaio") : traj("raioCurva") };   /* (curvaDN: o arco do corrugado — js/biminst.js curvasDe; a diagonal da parede vira mais aberta) */
      ops.push(op); var reg = { id: id, op: op, L: d3(p1, p2), apl: apl, circuitos: Object.keys(circs || {}).sort() }; novosT.push(reg); POSTOS.push([p1, p2]);
      atrib[id] = reg.circuitos;
      return op;
    }
    /* uma corrida entre caixas: lista de pontos 3D + aplicação de cada lado; caixa de passagem onde o trecho contínuo passa do limite da
       6.2.11.1.6 b) ou das 3 curvas da 6.2.11.1.7.
       ⚠ A CURVA É O ÂNGULO, NÃO A JUNÇÃO (28/12/2026). Roteiro do defeito: contava-se uma curva de 90° por junção entre dois pedaços — e o pedaço muda também
       na dobra leve do telhado, na divisa entre duas superfícies e no topo da parede, onde o tubo segue RETO. Com 4 "curvas" inventadas nascia uma caixa 4×4 a
       2,80 m no topo da parede (e a 3,52 e 4,00 m sob o telhado, no projeto do Rogério), e outra no meio do teto. Agora soma-se o desvio real: até 3 curvas de
       90° ou o equivalente em graus. */
    var EL = T.ELETRODUTO;
    function desvio(d0, a, b) {   /* o ângulo (em curvas de 90°) entre a direção d0 e a → b */
      if (!d0) return 0; var L0 = d3(a, b) || 1, c0 = d0[0] * (b[0] - a[0]) / L0 + d0[1] * (b[1] - a[1]) / L0 + d0[2] * (b[2] - a[2]) / L0;
      return Math.acos(Math.max(-1, Math.min(1, c0))) / (Math.PI / 2);
    }
    function corrida(pref, P, apls, circs, piso) {
      /* o 2º ramal entre as mesmas caixas ganha nome próprio (…-r2-0): com o mesmo nome e um número atrás, ninguém sabia de que ramal era o pedaço */
      var ram = pref, nr = 1; function temRamal(b) { return Object.keys(usados).some(function (id) { return id.indexOf(b + "-") === 0 && /^\d/.test(id.slice(b.length + 1)); }); }
      while (temRamal(ram)) ram = pref + "-r" + (++nr);
      if (TUBOS.length) {
        var Ps = [P[0]], aS = [], bateT = {};
        for (var ks = 0; ks + 1 < P.length; ks++) {
          var apS = apls[ks], sl = salta(P[ks], P[ks + 1], TUBOS, function (p) { return cabeEm(TT, PW, apS, p, piso); });
          sl.bate.forEach(function (Tb) { bateT[Tb.id] = 1; });
          for (var js = 1; js < sl.P.length; js++) { Ps.push(sl.P[js]); aS.push(apS); }
        }
        P = Ps; apls = aS; bateT = Object.keys(bateT).sort();
        if (bateT.length) avisos.push("O eletroduto " + pref.replace(/^elec-/, "") + " encosta em " + (bateT.length === 1 ? "tubo de outra instalação (" : bateT.length + " tubos de outra instalação (") + bateT.slice(0, 3).join(", ") + (bateT.length > 3 ? "…" : "") + ") e não há folga para passar por cima nem por baixo: desvie um dos dois.");
      }
      function limite(c) { return EL.trechoInterno_m - EL.reducaoPorCurva_m * c; }
      function passagem(q, apl, motivo) {
        /* ⚠ UMA caixa por lugar (28/12/2026): os ramais que sobem lado a lado do quadro, a 4 cm um do outro, punham cada um a sua, uma em cima da outra. A que já
           está a até 10 cm serve aos dois (a octogonal pega a ponta a até 12 cm; a de parede, 7 cm) */
        if (novosK.concat(caixasEx).some(function (k) { return k.p && d3(k.p, q) <= (k.parede ? 0.06 : 0.10); })) return;
        /* ⚠ a de PAREDE só dentro da parede, abaixo do topo dela: no encontro com o teto a caixa é a octogonal, que se abre por baixo */
        var naPar = apl === "parede" && topoDaColuna(q, q[1] - 0.05) > q[1] + 0.15;
        var idc = novoId("elecp-" + pref.replace(/^elec-/, ""));
        ops.push({ op: "peca", id: idc, peca: naPar ? "caixa_4x4" : "caixa_octogonal", sistema: "eletrica", material: "pvc", x: r4(q[0]), y: r4(q[1]), z: r4(q[2]), rotY: 0 });
        novosK.push({ id: idc, motivo: motivo, p: q.slice(), parede: naPar });
      }
      var pedaco = [], acc = 0, nSeg = 0, giro = 0, dir = null;   /* giro: as curvas do trecho contínuo, em unidades de 90° */
      /* ⚠ o pedaço que corre DENTRO de um eletroduto da ligação da iluminação (lig-) não é traçado de novo: o tronco usa o que já
         existe (o grafo liga as pontas pelo tê) — antes nascia outro tubo por baixo e o da ligação ficava sem circuito, cobrado e
         sem fio (revisão adversarial, integração n23) */
      /* ⚠ o RESTO do recorte que fica inteiro dentro de uma caixa (18/12/2026): a ligação da iluminação já chega na arandela de parede por
         cima, e o recorte deixava um toco de 5 cm do topo ao centro da caixa — eletroduto que rota nenhuma usa, cobrado no orçamento */
      function soNaCaixa(s) { return d3(s[0], s[1]) < 0.08 && hubs.some(function (h) { return [s[0], s[1]].every(function (p) { return Math.sqrt(Math.pow(p[0] - h.p[0], 2) + Math.pow(p[2] - h.p[2], 2)) <= 0.06 && Math.abs(p[1] - h.p[1]) <= 0.07; }); }); }
      function poe(a, b, apl, segue) { var rs = recortar(a, b, circs, segue), cortou = rs.length !== 1 || rs[0][0] !== a || rs[0][1] !== b; rs.forEach(function (s) { if (cortou && soNaCaixa(s)) return; var t = trecho(ram + "-" + (nSeg++), s[0], s[1], apl, circs); if (t) { pedaco.push(t); acc += d3(s[0], s[1]); } }); return rs.fim || null; }
      for (var i = 0; i + 1 < P.length; i++) {
        var a = P[i], b = P[i + 1], Ls = d3(a, b), apl = apls[i]; if (Ls < 0.005) continue;
        var c = pedaco.length ? giro + desvio(dir, a, b) : 0;   /* juntar este segmento = mais o desvio dele */
        if (pedaco.length && (acc + Ls > limite(c) + 1e-9 || c > EL.curvasMax + 0.01)) {
          var cT = (Math.round(c * 10) / 10).toString().replace(".", ",");
          passagem(a, apl, "trecho contínuo de " + (Math.round((acc + Ls) * 100) / 100) + " m com " + cT + " curva(s) de 90° passaria do limite (" + (Math.round(limite(c) * 10) / 10) + " m; no máximo " + EL.curvasMax + " curvas — " + T.n5410(EL.item) + ")");
          pedaco = []; acc = 0; c = 0;
        }
        giro = c; dir = [(b[0] - a[0]) / Ls, (b[1] - a[1]) / Ls, (b[2] - a[2]) / Ls];
        if (Ls > limite(0) + 1e-9) {
          var n = Math.ceil(Ls / limite(0) - 1e-9), prev = a;
          if (pedaco.length) passagem(a, apl, "antes da reta longa (" + T.n5410(EL.item) + ")");
          for (var k = 1; k <= n; k++) {
            var q = [a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n, a[2] + (b[2] - a[2]) * k / n];
            pedaco = []; acc = 0; giro = 0; poe(prev, q, apl);
            if (k < n) passagem(q, apl, "reta de " + (Math.round(Ls * 100) / 100) + " m sem caixa passaria de " + limite(0) + " m (" + T.n5410(EL.item) + ")");
            prev = q;
          }
          continue;
        }
        var fimR = poe(a, b, apl, i + 2 < P.length && d3(b, P[i + 2]) > 0.30);
        if (fimR) { P = P.slice(); P[i + 1] = fimR; }
      }
    }
    /* (a régua das duas L — primeiro x ou primeiro z — mora no pelaTeto, abaixo; o emL/emLmelhor antigos corriam numa altura só) */
    /* ---------- a árvore dos hubs, com CAPACIDADE: cada eletroduto leva no máximo K "pesos" de circuito (critério RA; o aparelho
       pesado vai sozinho) — sem isso o tronco junto do quadro levava todos os circuitos (fator de agrupamento de 10 circuitos, 0,50,
       e 30 condutores num DN 32) */
    var arestas = [];
    function caminho(h) { var L0 = []; var x = h; while (x && x.aresta) { L0.push(x.aresta); x = x.aresta.pai; } return L0; }
    var fora = hubs.filter(function (h) { return !h.ligado && Object.keys(h.S).length; });
    hubs.forEach(function (h) { if (!h.ligado && !Object.keys(h.S).length) h.semCircuito = true; });
    var naArvore = [];
    /* (a distância é a RETA, a do caminho direto: com a soma dos eixos a árvore escolhia o vizinho em ângulo reto e o ramal dava a volta) */
    function retaH(p, q) { return Math.sqrt(Math.pow(p[0] - q[0], 2) + Math.pow(p[2] - q[2], 2)); }
    function custoQD(h) { return retaH(h.p, Q.p) + Math.abs(h.p[1] - Q.topo[1]) + 0.5; }
    while (fora.length) {
      var best = null;
      fora.forEach(function (h) {
        var c0 = custoQD(h); if (!best || c0 < best.c) best = { h: h, de: null, c: c0 };
        if (pesoDe(h.S) > K) return;
        naArvore.forEach(function (d) {
          if (d.terminal || d.pav !== h.pav || nEnt[d.id] + 2 > num(o.criterios && o.criterios.bocasMax && o.criterios.bocasMax.valor, 8)) return;   /* (caixa cheia não passa ramal adiante) */
          var cam = caminho(d), ok = cam.every(function (e) { return pesoDe(uniao(e.S, h.S)) <= K; });
          if (!ok) return;
          var c1 = retaH(h.p, d.p) + Math.abs(h.p[1] - d.p[1]);
          if (c1 < best.c - 1e-9) best = { h: h, de: d, c: c1 };
        });
      });
      var h = best.h;
      if (best.de) {
        var e = { pai: best.de, filho: h, S: uniao({}, h.S) }; arestas.push(e); h.aresta = e;
        caminho(best.de).forEach(function (x) { x.S = uniao(x.S, h.S); }); nEnt[best.de.id]++;
      } else {
        /* direto do quadro; acima da capacidade: um ramal por pacote (empacotamento pelo peso) */
        var cs = Object.keys(h.S).sort(function (x, y) { return peso(y) - peso(x) || (x < y ? -1 : 1); }), pacotes = [];
        cs.forEach(function (c) { var alvo = pacotes.filter(function (p) { return pesoDe(p) + peso(c) <= K; })[0]; if (!alvo) { alvo = {}; pacotes.push(alvo); } alvo[c] = 1; });
        pacotes.forEach(function (S, i) { var e2 = { pai: null, filho: h, S: S, paralelo: i }; arestas.push(e2); if (i === 0) h.aresta = e2; });
        if (pacotes.length > 1) h.terminal = true;
      }
      h.ligado = true; naArvore.push(h); fora.splice(fora.indexOf(h), 1);
    }
    function sDe(W, x, z) { return (x - W.c[0]) * W.u[0] + (z - W.c[1]) * W.u[1]; }
    function tDe(W, x, z) { return (x - W.c[0]) * W.n[0] + (z - W.c[1]) * W.n[1]; }
    function dRet(W, x, z) { var ds = Math.max(0, Math.abs(sDe(W, x, z)) - W.h), dt = Math.max(0, Math.abs(tDe(W, x, z)) - W.e); return Math.sqrt(ds * ds + dt * dt); }
    function ptW(W, s, t) { return [W.c[0] + W.u[0] * s + W.n[0] * t, W.c[1] + W.u[1] * s + W.n[1] * t]; }
    /* a parede em que a caixa está: { W (a que chega ao teto — a descida vai nela), baixa (a mureta/parede baixa em que ela está, se
       não há outra) }. ⚠ Revisão adversarial, 18/12/2026 — roteiro do defeito: tomada numa mureta de 1,00 m; a descida vinha do teto a
       2,80 m até 0,33 m no prumo da caixa, 1,8 m pelo ar acima da mureta, e marcada "parede". A parede só serve à descida se chega ao
       teto (até 15 cm abaixo dele); a mureta é ponto longe de parede: pelo piso. "Chega ao teto" é a coluna da caixa ao teto coberta
       por paredes no prumo, somadas: no modelo real, a alvenaria que fecha a porta antiga (2,10 m) tem por cima a verga da parede
       original até o teto. Os VÃOS não contam aqui (a tomada debaixo da janela é parede inteira: a descida vai ao lado do vão — vaoCruza
       e aoLado, abaixo; tirar o vão daqui mandava esses pontos para o piso). */
    /* até onde a coluna de paredes no prumo de cx sobe a partir de y0 (as paredes a ≤ 10 cm, somadas sem buraco de mais de 2 cm) */
    function topoDaColuna(cx, y0) {
      var iv = [];
      PW.forEach(function (W) { if (dRet(W, cx[0], cx[2]) <= 0.10 + 1e-9) iv.push([W.y0, W.y1]); });
      iv.sort(function (a, b) { return a[0] - b[0]; });
      var at = y0;
      for (var i = 0; i < iv.length; i++) { if (iv[i][0] > at + 0.02) break; at = Math.max(at, iv[i][1]); }
      return at;
    }
    /* ⚠ PAREDE INTEIRA × MURETA (2ª revisão adversarial, 18/12/2026). Roteiro do defeito: casa de teste com telhado aparente (cumeeira
       4,15 m) e paredes internas de 2,80 m; exigir a coluna até 15 cm do TETO tratava a parede inteira como mureta — 16 avisos falsos de
       "não chega ao teto", +18 m de eletroduto de parede (+16 %): o ponto ia "pelo piso" e o paredePerto devolvia a própria parede (a
       descida pelo ar até o topo dela, a parede inteira até o contrapiso, 2,5 cm de piso e a subida — um "U" de 2,1 m no interruptor).
       A coluna precisa chegar ao MENOR entre (teto − 0,15) e (piso + 2,20) — o mesmo critério de parede inteira do paredePerto: só a
       parede baixa (mureta, bancada) manda o ponto pelo piso. Parede inteira sob telhado alto: a descida vem do teto pelo prumo dela
       (o pedaço acima do topo da parede, inevitável, sai com a aplicação do eletroduto sob o telhado — desceNaParede) */
    function paredeDaCaixa(cx, yTeto, piso) {
      var best = null;
      PW.forEach(function (W) { if (cx[1] < W.y0 - 0.05 || cx[1] > W.y1 + 0.05) return; var d = dRet(W, cx[0], cx[2]); if (d <= 0.10 + 1e-9 && (!best || d < best.d)) best = { W: W, d: d }; });
      if (!best) return { W: null, baixa: null };
      var topo = topoDaColuna(cx, Math.max(best.W.y0, Math.min(cx[1], best.W.y1)));
      return topo >= Math.min(yTeto - 0.15, piso + 2.20) - 1e-9 ? { W: best.W, baixa: null } : { W: null, baixa: best.W };
    }
    /* ⚠ o PILAR embutido na parede e a PRUMADA de água ou de esgoto também barram a descida (29/12/2026, #244): entram como vão, com o tipo dito */
    function obstaculosDaParede() {
      if (obsPar) return obsPar; obsPar = [];
      PW.forEach(function (W) {
        BAR.forEach(function (b) {
          if (b.tipo !== "pilar") return; var cs = cantosDe(b.o), ss = cs.map(function (q) { return sDe(W, q[0], q[1]); }), tt = cs.map(function (q) { return tDe(W, q[0], q[1]); }), s0 = Math.min.apply(null, ss), s1 = Math.max.apply(null, ss);
          if (Math.max.apply(null, tt) < -W.e + 0.01 || Math.min.apply(null, tt) > W.e - 0.01 || s1 < -W.h || s0 > W.h || b.y1 < W.y0 + 0.05 || b.y0 > W.y1 - 0.05) return;
          obsPar.push({ id: b.id, tipo: "pilar", parede: W.w.id, t: (s0 + s1) / 2, largura: s1 - s0, peitoril: b.y0 - W.y0, altura: b.y1 - b.y0 });
        });
        TUBOS.forEach(function (T) {
          if (Math.abs(T.a[1] - T.b[1]) < 0.9 * d3(T.a, T.b) || Math.abs(tDe(W, T.a[0], T.a[2])) > W.e || Math.abs(sDe(W, T.a[0], T.a[2])) > W.h) return;
          obsPar.push({ id: T.id, tipo: "tubo", parede: W.w.id, t: sDe(W, T.a[0], T.a[2]), largura: Math.max(0.005, 2 * (T.r + RT + traj("folgaTubo")) - 0.10), peitoril: Math.min(T.a[1], T.b[1]) - W.y0, altura: Math.abs(T.a[1] - T.b[1]) });
        });
      });
      return obsPar;
    }
    /* o vão da parede W que o prumo em s, de ya a yb, atravessa (com 5 cm de folga para o lado) */
    function vaoCruza(W, s, ya, yb, folga) {
      var lo = Math.min(ya, yb), hi = Math.max(ya, yb), f = folga == null ? 0.05 : folga;
      return arr(L.vaos).concat(BAR.length || TUBOS.length ? obstaculosDaParede() : []).filter(function (v) {
        if (v.parede !== W.w.id) return false;
        var v0 = W.y0 + num(v.peitoril, 0), v1 = v0 + num(v.altura, 0);
        return Math.abs(s - num(v.t, 0)) < num(v.largura, 0) / 2 + f && hi > v0 + 0.01 && lo < v1 - 0.01;
      })[0] || null;
    }
    /* ao lado do vão: o batente mais perto + 10 cm, dentro da parede e fora de outro vão no mesmo prumo.
       ⚠ (29/12/2026, #244) A CURVA TEM DE CABER entre o prumo e a caixa: a menos de LADO_MIN o corrugado chegava à caixa com um canto, não com um arco — a descida se afasta. E o
       prumo que já tem eletroduto anda de 4 em 4 cm (t0 = o recuo na parede; sem ele, a conta de quem só mede o caminho): duas tomadas debaixo da mesma janela desciam uma dentro
       da outra */
    function ocupado(W, s, t0, ya, yb, tol) { var q = ptW(W, s, t0); return sobreposto([q[0], ya, q[1]], [q[0], yb, q[1]], POSTOS.concat(LIG.map(function (x) { return x.s; })), tol || 0.025) > 0.05; }
    /* ⚠ ao lado do vão, a distância até a descida vizinha é a de dois eletrodutos lado a lado (PAR): a 3 cm uma da outra as pontas do alto se juntavam e nascia ali uma caixa de derivação */
    function vizinha(W, s, t0, ya, yb) { return ocupado(W, s, t0, ya, yb, PAR - 0.002); }
    function aoLado(W, s0, v, ya, yb, t0) {
      var c = [], larg = num(v.largura, 0) / 2 + 0.10;
      [-1, 1].forEach(function (sg) { var b = num(v.t, 0) + sg * larg; if ((b - s0) * sg < LADO_MIN) b = s0 + sg * LADO_MIN; for (var k = 0; k < (t0 == null ? 1 : 5); k++) c.push(b + sg * k * PAR); });
      c = c.sort(function (x, y) { return Math.abs(x - s0) - Math.abs(y - s0); }).filter(function (x) { return Math.abs(x) <= W.h - 0.05 && !vaoCruza(W, x, ya, yb, 0.02); });
      if (!c.length) return null;
      return t0 == null ? c[0] : (c.filter(function (x) { return !vizinha(W, x, t0, ya, yb); })[0] || c[0]);
    }
    /* todos os prumos livres para a descida de quem está em s0 debaixo do vão v: primeiro o do aoLado; depois ao lado de cada vão, pilar e tubo da parede (e do quadro: com ele encostado na
       janela, o lado dele ficava sem prumo nenhum e a descida ia para o outro lado, por cima das que já estavam lá), do mais perto ao mais longe, até rasgoMax. Sem os ocupados por outro eletroduto (t0 != null), se sobrar algum */
    function prumos(W, s0, v, ya, yb, t0) {
      var c = [], LM = traj("rasgoMax"), p0 = aoLado(W, s0, v, ya, yb, t0);
      function poe(b) { if (Math.abs(b) <= W.h - 0.05 && Math.abs(b - s0) >= LADO_MIN - 1e-9 && Math.abs(b - s0) <= LM && !vaoCruza(W, b, ya, yb, traj("rasgoFolgaVao") - 0.002) && (t0 == null || !vizinha(W, b, t0, ya, yb))) c.push(b); }
      arr(L.vaos).concat(BAR.length || TUBOS.length ? obstaculosDaParede() : [], Q && Q.p && Math.abs(tDe(W, Q.p[0], Q.p[2])) <= W.e + 0.10 ? [{ parede: W.w.id, t: sDe(W, Q.p[0], Q.p[2]), largura: num(Q.largura, 0.4) }] : []).forEach(function (x) {
        if (x.parede !== W.w.id) return; var l = num(x.largura, 0) / 2 + 0.10;
        [-1, 1].forEach(function (sg) { for (var k = 0; k < (t0 == null ? 1 : 5); k++) poe(num(x.t, 0) + sg * (l + k * PAR)); });
      });
      c.sort(function (a, b) { return Math.abs(a - s0) - Math.abs(b - s0) || a - b; });
      return (p0 == null ? [] : [p0]).concat(c.filter(function (x) { return p0 == null || Math.abs(x - p0) > 1e-6; }));
    }
    /* a parede mais perto do ponto solto, no pavimento dele (do piso até ao menos 2,20 m), fora de porta/vão que chega ao piso */
    function paredePerto(cx, piso, fora) {
      var best = null;
      PW.forEach(function (W) {
        if (W.y0 > piso + 0.10 || W.y1 < piso + 2.2) return;
        if (fora && W.w.id === fora.w.id) return;   /* (a parede baixa da caixa não é por onde descer: o ponto foi pelo piso por causa dela) */
        var s = Math.max(-W.h + 0.05, Math.min(W.h - 0.05, sDe(W, cx[0], cx[2]))), t = (tDe(W, cx[0], cx[2]) >= 0 ? 1 : -1) * W.e;
        var v = vaoCruza(W, s, piso + 0.05, piso + 2.0, 0.02); if (v) { s = prumos(W, s, v, piso + 0.05, piso + 2.0)[0]; if (s == null) return; }
        var p = ptW(W, s, t), d = Math.sqrt(Math.pow(p[0] - cx[0], 2) + Math.pow(p[1] - cx[2], 2));
        if (!best || d < best.d) best = { W: W, s: s, t: t, p: p, d: d };
      });
      return best;
    }
    /* o teto de quem não tem superfície no modelo: o pé-direito do ambiente onde o ponto cai (a mesma altura da luminária que o
       lançador põe ali); fora de ambiente, nenhum (o drapear segue o vizinho) */
    function fallbackTeto(piso) { return function (x, z) { for (var i = 0; i < fbAmb.length; i++) { var a = fbAmb[i]; if (Math.abs(num(a.base, 0) - piso) <= 0.3 && (EAx ? EAx.dentro([x, z], a.pts) : dentroP([x, z], a.pts))) { var Sd = TT.dominante(a, num(a.base, 0)), S0 = TT.estende(Sd, x, z); if (S0) return { S: S0 }; if (Sd) avisaSemTeto(a, true); return { id: a.id, y: num(a.base, 0) + num(a.pe, 2.6) }; } } return null; }; }
    function dentroParede(piso) { return function (x, z) { return PW.some(function (W) { return W.y1 >= piso + 2.0 && W.y0 <= piso + 0.5 && dRet(W, x, z) <= 0.001; }); }; }
    function naParede(x, z, y0, y1, tol) { return PW.some(function (W) { return Math.min(W.y1, y1) - Math.max(W.y0, y0) >= Math.min(0.05, (y1 - y0) / 2) && dRet(W, x, z) <= tol + 1e-9; }); }
    /* ---------- o caminho PELO TETO REAL entre dois pontos: das duas L em planta (primeiro x ou primeiro z) a que não corre no mesmo
       eixo de outro eletroduto, DEITADA no teto (tetos().drapear: acompanha o forro, a laje ou o telhado inclinado, com o degrau
       vertical na divisa). Sem superfície no modelo, na altura yFalta (o pé-direito: aviso em tetoDe).
       ⚠ A ESCOLHA DA L (revisão adversarial n23, 23/10/2026): só havia "primeiro x"; com o quadro numa parede ao longo de x, as subidas
       saíam lado a lado e as pernas deitadas caíam TODAS na mesma linha — na casa de teste, 68 pares de eletrodutos um por cima do
       outro (66 m de 208 m), e o grafo lia cada encontro como derivação (tê sem caixa) e passava fio de um tronco para o outro. A L
       que entra num eletroduto da ligação ACIMA da capacidade pesa 10x. Empate: primeiro x. (tools/test-ele-n23-rev.js [3]) */
    /* ⚠ LADO A LADO, NUNCA UM POR CIMA DO OUTRO (18/12/2026). Roteiro do defeito (o "U" que um cliente circulou junto das
       caixas da área gourmet): dois eletrodutos saindo da mesma caixa para o mesmo lado (a tomada da ponta e a do meio da parede) ou
       os ramais paralelos chegando ao mesmo hub corriam NO MESMO EIXO; com a ligação da iluminação 1,5 cm acima, o desenho emendava
       as pontas com curva e virava um U pendurado abaixo do teto. Quando as duas L sobrepõem, a ponta que pode (a saída de um hub,
       a chegada num hub — a caixa octogonal pega a ponta a até 12 cm) anda 4 ou 8 cm de lado e o eletroduto corre AO LADO.
       mover = { ini: bool, fim: bool, jogIni: bool } (a descida de um ponto de parede não anda: ela fica no prumo da caixa).
       jogIni: a ponta NÃO anda (a subida do quadro), mas a primeira perna corre 4 ou 8 cm ao lado, com um desvio curto logo na
       saída — o tronco da casa de teste saía do quadro na mesma linha do ramo entre as luminárias do corredor (1 cm de diferença). */
    var ROT_BAR = { pilar: "o pilar ", viga: "a viga ", abertura: "a abertura da laje " };
    function pelaTeto(a, b, piso, circs, antes, yFalta, mover) {
      var best = null, contorno = null, acima = LIG.filter(function (Lg) { return !cabeNoLig(Lg, circs); }).map(function (Lg) { return Lg.s; });
      var A0 = [a[0], a[2]], B0 = [b[0], b[2]], mv = mover || {};
      var desl = [[0, 0]];
      if (mv.ini) desl.push([1, 0], [-1, 0], [2, 0], [-2, 0]);
      if (mv.fim) desl.push([0, 1], [0, -1], [0, 2], [0, -2]);
      if (mv.ini && mv.fim) desl.push([1, 1], [-1, -1], [1, -1], [-1, 1]);
      if (mv.jogIni) desl.push([0, 0, 1], [0, 0, -1], [0, 0, 2], [0, 0, -2]);
      function perna(c2, i) { var p = c2[i], q = c2[i + 1], L0 = Math.sqrt(Math.pow(q[0] - p[0], 2) + Math.pow(q[1] - p[1], 2)) || 1; return [-(q[1] - p[1]) / L0, (q[0] - p[0]) / L0]; }
      function emL2(A, B, ord) {
        if (Math.abs(A[0] - B[0]) < 0.005 && Math.abs(A[1] - B[1]) < 0.005) return [A, A];
        if (Math.abs(A[0] - B[0]) < 0.01 || Math.abs(A[1] - B[1]) < 0.01) return [A, B];
        return ord === "z" ? [A, [A[0], B[1]], B] : [A, [B[0], A[1]], B];
      }
      /* ⚠ DIRETO DE CAIXA A CAIXA (28/12/2026, pedido do Rogério: "não faz 90 graus, tem que fazer uma angulação certinho"). Roteiro do defeito: só havia as duas
         L nos eixos; cada ramal tinha um canto de 90° no MEIO do cômodo, que somado à subida e à descida passava do limite de curvas e punha uma caixa de passagem
         ali, no teto da sala, sem luminária — 18 delas para 11 luminárias no cenário R03. O corrugado na laje vai reto de uma caixa à outra: menos tubo, menos
         curva, nenhuma caixa no caminho. As L continuam de reserva, para quando o direto corre por cima de outro ou sai do teto (planta em L ou em U) */
      var alinhado = Math.abs(A0[0] - B0[0]) < 0.01 || Math.abs(A0[1] - B0[1]) < 0.01, reto = d2xz(A0, B0);
      (alinhado ? ["d", "c"] : ["d", "c", "x", "z"]).forEach(function (ord) {
        /* ⚠ o CONTORNO (29/12/2026, #244): só quando o direto bate em pilar, viga ou abertura da laje — o caminho mais curto com folga em volta deles */
        if (ord === "c" && !contorno) return;
        var base0 = ord === "c" ? contorno : (ord === "d" ? (reto < 0.005 ? [A0, A0] : [A0, B0]) : emL2(A0, B0, ord));
        desl.forEach(function (dd) {
          var A = A0, B = B0;
          if (dd[0]) { if (base0.length < 2 || d2xz(base0[0], base0[1]) < 0.3) return; var n0 = perna(base0, 0); A = [A0[0] + n0[0] * dd[0] * PAR, A0[1] + n0[1] * dd[0] * PAR]; }
          if (dd[1]) { var m = base0.length; if (m < 2 || d2xz(base0[m - 2], base0[m - 1]) < 0.3) return; var n1 = perna(base0, m - 2); B = [B0[0] + n1[0] * dd[1] * PAR, B0[1] + n1[1] * dd[1] * PAR]; }
          var c2 = dd[0] || dd[1] ? (ord === "c" ? [A].concat(base0.slice(1, -1), [B]) : (ord === "d" ? [A, B] : emL2(A, B, ord))) : base0;
          if (dd[2]) {   /* o desvio na saída: [A, A+n·δ, (o canto)+n·δ, B] — todas as pernas continuam nos eixos */
            if (base0.length < 2 || d2xz(base0[0], base0[1]) < 0.3) return;
            var nj = perna(base0, 0), dj = dd[2] * PAR, Aj = [A0[0] + nj[0] * dj, A0[1] + nj[1] * dj], Cj = [base0[1][0] + nj[0] * dj, base0[1][1] + nj[1] * dj];
            c2 = base0.length === 2 ? [A0, Aj, Cj, base0[1]] : [A0, Aj, Cj].concat(base0.slice(2));
            /* (no caminho direto o desvio é um leque: abre os 4 ou 8 cm em 30 cm e segue reto — sem os dois cantos de 90°) */
            if (ord === "d") { var uj = [(B0[0] - A0[0]) / (reto || 1), (B0[1] - A0[1]) / (reto || 1)]; c2 = [A0, [Aj[0] + uj[0] * 0.30, Aj[1] + uj[1] * 0.30], B0]; }
          }
          var D = TT ? TT.drapear(c2, piso, yFalta, { fallback: fallbackTeto(piso), parede: naParede, neutro: dentroParede(piso) }) : null;
          if (!D || !D.P.length) D = { P: c2.map(function (p) { return [p[0], yFalta, p[1]]; }), sup: c2.slice(1).map(function () { return null; }) };
          var bt = BAR.length && reto > 0.005 ? batidas(D.P, BAR) : [];
          if (ord === "d" && !dd[0] && !dd[1] && !dd[2] && bt.length) {
            var ys = D.P.map(function (p) { return p[1]; }), yb0 = Math.min.apply(null, ys), yb1 = Math.max.apply(null, ys);
            contorno = contorna(A0, B0, BAR.filter(function (x) { return x.y0 < yb1 && x.y1 > yb0; }).map(function (x) { return x.P; }));
            if (contorno && contorno.length < 3) contorno = null;
          }
          D.bate = bt;
          var P0 = (antes || []).concat(D.P), sc = 0.01 * (Math.abs(dd[0]) + Math.abs(dd[1])) + 0.015 * Math.abs(dd[2] || 0);   /* (sem sobreposição, o caminho reto do centro) */
          for (var kc = 1, Lc = 0; kc < c2.length; kc++) Lc += d2xz(c2[kc - 1], c2[kc]);
          sc += Math.max(0, Lc - reto) + (ord === "d" || ord === "c" ? 0 : 1) + 5 * foraDoTeto(c2, piso);   /* a L custa o que anda a mais e a curva (critério RA: 1 m); sair do teto, 5 m por metro */
          bt.forEach(function (x) { sc += x.tipo === "viga" ? 2 : 8; });   /* (critério RA: vale andar até 2 m a mais para não furar viga e até 8 m para não atravessar pilar ou abertura) */
          var ov = 0;
          for (var k = 1; k < P0.length; k++) { var o1 = sobreposto(P0[k - 1], P0[k], POSTOS, 0.02), o2 = sobreposto(P0[k - 1], P0[k], acima, TOL); sc += Math.max(o1, rente(P0[k - 1], P0[k], POSTOS, 0.02)) + 10 * o2; ov += o1 + o2; }
          if (!best || sc < best.sc - 1e-6) best = { sc: sc, D: D, so: ov };
        });
      });
      best.D.sobre = best.so;
      return best.D;
    }
    /* quanto do caminho em planta passa onde não há teto, parede nem cômodo do pavimento (o vazio de uma planta em L ou em U): ali não há onde embutir */
    function foraDoTeto(c2, piso) {
      var naPar = dentroParede(piso), f = 0;
      for (var i = 1; i < c2.length; i++) {
        var L0 = d2xz(c2[i - 1], c2[i]), n = Math.max(1, Math.ceil(L0 / 0.15));
        for (var k = 0; k < n; k++) {
          var x = c2[i - 1][0] + (c2[i][0] - c2[i - 1][0]) * (k + 0.5) / n, z = c2[i - 1][1] + (c2[i][1] - c2[i - 1][1]) * (k + 0.5) / n;
          if ((TT && TT.em(x, z, piso)) || naPar(x, z)) continue;
          if (!fbAmb.some(function (a) { return Math.abs(num(a.base, 0) - piso) <= 0.3 && (EAx ? EAx.dentro([x, z], a.pts) : dentroP([x, z], a.pts)); })) f += L0 / n;
        }
      }
      return f;
    }
    function d2xz(p, q) { return Math.sqrt(Math.pow(q[0] - p[0], 2) + Math.pow(q[1] - p[1], 2)); }
    /* recado que não mente: quando a caixa já está cheia (todas as saídas a 4 e 8 cm ocupadas) e não há caminho sem correr junto de
       outro eletroduto, o traçado diz onde e quanto — a casa de teste tem 11 eletrodutos na caixa da luminária da cozinha */
    function avisoSobre(D, de, para) {
      if (D && arr(D.bate).length) avisos.push("O eletroduto de " + de + " até " + para + " cruza " + D.bate.map(function (x) { return ROT_BAR[x.tipo] + x.id; }).join(", ") + ": não achei caminho livre em volta" + (D.bate.some(function (x) { return x.tipo === "viga"; }) ? " (furo em viga só com o projeto estrutural)" : "") + ". Mude o caminho à mão ou mova a caixa.");
      if (D && D.sobre > 0.05) avisos.push("O eletroduto de " + de + " até " + para + " corre " + (Math.round(D.sobre * 100) / 100) + " m no mesmo eixo de outro (a caixa de saída está cheia): ponha uma caixa de passagem ou ajuste à mão.");
    }
    /* a ponta que andou de lado continua dentro da caixa: não precisa de toco até o centro (a caixa pega a ponta a até 12 cm) */
    /* ⚠ a ponta que anda 4 ou 8 cm de lado sob telhado inclinado desce junto com ele (2 a 3 cm) e passa por baixo da caixa (casa com telhado, 29/12/2026): na caixa ela fica na altura do meio */
    function naAltura(P, i, c) { if (P[i] && P[i][1] !== c[1] && naCaixaDe(P[i], c)) P[i] = [P[i][0], c[1], P[i][2]]; }
    function naCaixaDe(p, c) { return Math.sqrt(Math.pow(p[0] - c[0], 2) + Math.pow(p[2] - c[2], 2)) <= 2 * PAR + 0.005 && Math.abs(p[1] - c[1]) <= 0.02; }
    /* o nó de teto de cada hub (h.t) e a DESCIDA até a caixa quando a caixa não está no teto (luminária pendente declarada; caixa
       posta abaixo do teto vira pendência — ver abaixo) */
    function topoHub(h) {
      if (!h.t) {
        h.t = noTeto(h.p, h.amb); h.desce = h.p[1] < h.t[1] - 0.05;
        /* ⚠ a caixa ACIMA do teto do modelo (luminária com a altura de montagem somada duas vezes: a família em y = 2,60 com a altura de
           montagem padrão foi a 5,23 m, acima do forro e do telhado). Sem a subida o tronco parava no forro e o circuito ficava sem rota
           até o quadro; a subida liga, e a pendência diz o que conferir. */
        h.sobe = h.p[1] > h.t[1] + 0.05;
        /* a caixa do driver da sanca é mais alta por projeto (em cima da faixa): o próprio trecho sobe até ela (pontaNaSanca), sem toco e sem pendência */
        if (h.sanca && h.sobe && h.p[1] - h.t[1] <= SOBE_SANCA) h.sobe = false;
      }
      return h.t;
    }
    /* a descida (ou a subida) do nó de teto até a caixa do hub: uma vez só, e a pendência só quando ela existe de fato */
    /* ⚠ a pendência da caixa do hub fora do teto: UMA vez por hub, sempre que ele é usado nesta rodada (2ª revisão adversarial,
       18/12/2026 — ela só saía quando a descida era criada: na rodada seguinte, com a descida já no modelo, sumia do resumo) */
    function avisaHub(h) {
      if (h.avisado || !(h.desce || h.sobe)) return;
      h.avisado = true;
      if (h.desce && !h.pendente) pend.push({ ponto: h.id, texto: "A caixa da luminária " + h.id + " está " + (Math.round((h.t[1] - h.p[1]) * 100) / 100) + " m abaixo do teto do modelo: o eletroduto desce do teto até ela no ar. Suba a luminária para o teto (ou declare pendente)." });
      if (h.sobe) pend.push({ ponto: h.id, texto: "A caixa da luminária " + h.id + " está " + (Math.round((h.p[1] - h.t[1]) * 100) / 100) + " m ACIMA do teto do modelo (o eletroduto do teto corre a " + (Math.round(h.t[1] * 100) / 100) + " m e sobe até ela): confira a altura de montagem da luminária." });
    }
    /* ⚠ O HUB JÁ LIGADO numa rodada anterior (revisão adversarial, 18/12/2026). Roteiro do defeito: projeto feito com o traçado antigo
       (luminária no pé-direito, 2,77 m, sob um telhado de 3,2 m); a tomada nova saía do nó de teto do hub (h.t, na face do telhado) e
       nada ligava esse nó à caixa — o hub ligado não tem aresta nesta rodada, e só a aresta criava a descida: "sem rota" no circuito.
       Quem sai do nó de teto (o ponto, o hub filho) garante a descida antes; se ela já existe no modelo (rodada feita com este
       traçado), não põe outra. */
    function marcaDescida(h) { h.desceu = true; avisaHub(h); }
    function garanteDescida(h, circs) {
      var ht = topoHub(h); if (!(h.desce || h.sobe)) return;
      avisaHub(h); if (h.desceu) return;
      if (sobreposto(ht, h.p, POSTOS, 0.02) >= d3(ht, h.p) - 0.01) { h.desceu = true; return; }
      marcaDescida(h); corrida("elec-" + h.id + "-desce", [[ht[0], ht[1], ht[2]], [h.p[0], h.p[1], h.p[2]]], ["parede"], circs);
    }
    function apSup(D, a0) { return D.sup.map(function (S) { return aplSup(S, a0); }); }
    /* a descida do teto até p, no prumo da parede: o pedaço ACIMA do topo da parede (telhado aparente alto) não está embutido em nada —
       sai com a aplicação do eletroduto sob o telhado sem forro ("forro", B2: a de menor Iz, o mesmo corrugado); da parede para baixo,
       "parede". O comprimento é o mesmo da descida reta (um ponto a mais no mesmo prumo, sem curva) */
    function desceNaParede(R, p) {
      var u = R.P[R.P.length - 1], yT = topoDaColuna(p, p[1]);
      if (Math.abs(u[0] - p[0]) < 0.005 && Math.abs(u[2] - p[2]) < 0.005 && yT < u[1] - 0.05 && yT > p[1] + 0.05) { R.P.push([p[0], yT, p[2]]); R.ap.push("forro"); }
      R.P.push(p); R.ap.push("parede");
    }
    /* fecha o caminho no hub de destino: no nó de teto dele e, se a caixa está abaixo (pendente), a descida até ela (uma vez só) */
    function chegaHub(P, apls, h, primeira) {
      var ht = topoHub(h), u; naAltura(P, P.length - 1, ht); u = P[P.length - 1]; avisaHub(h);
      if (d3(u, ht) > 0.005 && (h.desce || h.sobe || !naCaixaDe(u, ht))) { P.push([ht[0], ht[1], ht[2]]); apls.push(Math.abs(u[1] - ht[1]) > 0.02 ? "parede" : apls[apls.length - 1] || "laje"); }
      if ((h.desce || h.sobe) && primeira && !h.desceu) { marcaDescida(h); P.push([h.p[0], h.p[1], h.p[2]]); apls.push("parede"); }
    }
    cruza.forEach(function (e) { arestas.push(e); });   /* (o eletroduto novo entre duas luminárias da sala: escolheSaidas) */
    /* ---------- a geometria das arestas da árvore */
    /* ⚠ AS SUBIDAS DO QUADRO EM LEQUE (28/12/2026): a vaga de cada subida sai pela DIREÇÃO do ramal — o que vai para a esquerda sobe à esquerda. Antes a vaga era
       pela ordem da árvore, e com o caminho direto os ramais se cruzavam a 1 cm um do outro logo em cima do quadro */
    var vagas = [];
    (function () {
      /* as subidas que já existem: as duas pontas de cada uma (a de baixo, no quadro, e a de cima) */
      var jaSubiu = POSTOS.map(function (s) { return s[0][1] < s[1][1] ? { baixo: s[0], alto: s[1] } : { baixo: s[1], alto: s[0] }; }).filter(function (s) { return dH(s.baixo, Q.topo) <= 0.50 && Math.abs(s.baixo[1] - Q.topo[1]) <= 0.30 && s.alto[1] - s.baixo[1] > 0.30; });
      var u = Q.u || [1, 0], dq = Q.dir || [0, 1], porFila = Math.max(1, Math.floor((num(Q.largura, 0.4) / 2 + 0.25) / PAR) * 2 + 1), sai = arestas.filter(function (e) { return !e.pai; }).concat(Object.keys(direto).sort().map(function (id) { return (direto[id].e = { filho: { id: id, p: direto[id].q.caixaP } }); })), livres = [];
      for (var kv = 0; livres.length < sai.length; kv++) {
        /* lado a lado ao longo da parede, dentro da largura do quadro + 25 cm; passou disso, uma segunda fileira junto da parede.
           ⚠ a vaga da subida que JÁ tem eletroduto (rodada anterior) é pulada: a contagem recomeça a cada traçado, e o ramal novo de um projeto já ligado
           subia no mesmo eixo da subida que estava lá (modelo real, 18/12/2026: a ligação refeita de um quarto ganhou ramal novo por cima do de outro) */
        var fila = Math.floor(kv / porFila), kf = kv % porFila, off = (kf % 2 ? 1 : -1) * Math.ceil(kf / 2) * PAR, b0 = [Q.topo[0] + u[0] * off - dq[0] * PAR * fila, Q.topo[1], Q.topo[2] + u[1] * off - dq[1] * PAR * fila];
        if (kv < 60 && (sobreposto(b0, [b0[0], b0[1] + 0.30, b0[2]], POSTOS, 0.02) > 0.05 || jaSubiu.some(function (s) { return dH(s.alto, b0) <= 0.02; }))) continue;
        livres.push({ b: b0, fila: fila, off: off });
      }
      function rumo(e) { var h = e.filho, x = (h.p[0] - Q.topo[0]) * u[0] + (h.p[2] - Q.topo[2]) * u[1], y = (h.p[0] - Q.topo[0]) * dq[0] + (h.p[2] - Q.topo[2]) * dq[1]; return x / (Math.sqrt(x * x + y * y) || 1); }
      sai.map(function (e, i) { return { e: e, i: i, r: Math.round(rumo(e) * 1000) }; }).sort(function (a, b) { return a.r - b.r || a.i - b.i; }).forEach(function (q, i) { q.ord = i; vagas.push(q); });
      livres.sort(function (a, b) { return a.off - b.off || a.fila - b.fila; });
      vagas.forEach(function (q, i) { q.e.base = livres[i].b; });
      /* ⚠ A SUBIDA NASCE DENTRO DO QUADRO (29/12/2026). Roteiro do defeito: o leque abre até 44 cm para cada lado e o quadro tem 28 cm de largura; na casa com 15 ramais, 7 eletrodutos
         acabavam na parede, ao LADO do quadro, e o Verificar das instalações acusava ponta solta em cada um. Em cima o leque fica como está (é ele que separa os ramais no teto); embaixo
         as pontas entram no topo do quadro, em até duas fileiras na profundidade dele, e a subida desce um pouco inclinada. Em parede estrutural o corte inclinado também é proibido:
         lá o leque já nasce estreito, na largura do quadro */
      var meia = num(Q.largura, 0.4) / 2 - 0.02, nQ = vagas.length + jaSubiu.length;
      if (meia > 0.02 && livres.some(function (l) { return Math.abs(l.off) > meia + 1e-6; })) {
        var fr = Q.novo ? 0.03 : num(Q.profundidade, 0.12) / 2, pr = num(Q.profundidade, 0.12), dp = fr + PAR + RT <= pr ? -PAR : (fr - PAR >= RT ? PAR : 0), nF = dp ? 2 : 1, nC = Math.ceil(nQ / nF), ps = nC > 1 ? Math.min(PAR, 2 * meia / (nC - 1)) : 0, cel = [], i;
        for (i = 0; i < nC * nF; i++) { var oC = (Math.floor(i / nF) - (nC - 1) / 2) * ps, dC = (i % nF) * dp; cel.push([Q.topo[0] + u[0] * oC + dq[0] * dC, Q.topo[1], Q.topo[2] + u[1] * oC + dq[1] * dC]); }
        var soltas = cel.filter(function (c) { return !jaSubiu.some(function (s) { return dH(s.baixo, c) < 0.018; }); }); if (soltas.length < vagas.length) soltas = cel;
        var Wq = PW.filter(function (W) { return Math.abs(sDe(W, Q.topo[0], Q.topo[2])) <= W.h && Math.abs(tDe(W, Q.topo[0], Q.topo[2])) <= W.e + 0.02 && Q.topo[1] >= W.y0 && Q.topo[1] <= W.y1; })[0], estr = !!(EPa && Wq && EPa.estrutural(caixaDe(Wq.w.id)));
        vagas.forEach(function (q, i) { q.e.baseQ = soltas[Math.min(soltas.length - 1, Math.floor(i * soltas.length / vagas.length))]; if (estr) q.e.base = q.e.baseQ; });
      }
    })();
    /* ⚠ NENHUMA CURVA ACIMA DE 90° (NBR 5410 6.2.11.1.7). A subida entra um pouco inclinada no quadro; quando ela se inclina para o lado contrário do ramal, a curva do teto abre além de
       90° (92,4° no sobrado, 29/12/2026). O topo dela anda sobre a linha do próprio ramal até a inclinação contrária acabar: no teto nenhum ramal muda de lugar */
    function subidaDe(baixo, V) {
      var t = V[0], q = V[1]; if (!q) return [baixo].concat(V);
      var dx = q[0] - t[0], dz = q[2] - t[2], L = Math.sqrt(dx * dx + dz * dz), k = L > 0.02 ? -((t[0] - baixo[0]) * dx + (t[2] - baixo[2]) * dz) / L : 0; if (k <= 1e-4 || k > L - 0.05) return [baixo].concat(V);
      return [baixo, [t[0] + dx / L * k, t[1] + (q[1] - t[1]) / L * k, t[2] + dz / L * k]].concat(V.slice(1));
    }
    arestas.forEach(function (e) {
      var h = e.filho, a0 = porAmb[h.amb], ht = topoHub(h), piso = pisoDe(h.amb);
      if (!e.pai) {
        /* a SUBIDA do quadro (uma por ramal, lado a lado na parede) até o teto real em cima do quadro, e o teto até o hub */
        var base = e.base;
        var D = pelaTeto(base, ht, piso, e.S, [base], ht[1], { fim: true, jogIni: true }), P = subidaDe(e.baseQ || base, D.P), apls = ["parede"].concat(apSup(D, a0));
        avisoSobre(D, "o quadro", h.id);
        chegaHub(P, apls, h, !e.paralelo);
        corrida("elec-QD-" + h.id, P, apls, e.S);
      } else {
        /* do nó de teto do hub pai ao do filho, pelo teto real (o degrau entre tetos de alturas diferentes fica na divisa, na parede) */
        var pt = topoHub(e.pai); garanteDescida(e.pai, e.S);
        var D2 = pelaTeto(pt, ht, piso, e.S, null, ht[1], { ini: true, fim: true }), P2 = D2.P.slice(), ap2 = apSup(D2, a0);
        avisoSobre(D2, e.pai.id, h.id);
        naAltura(P2, 0, pt);
        if (d3(P2[0], pt) > 0.005 && !naCaixaDe(P2[0], pt)) { P2.unshift([pt[0], pt[1], pt[2]]); ap2.unshift("parede"); }
        chegaHub(P2, ap2, h, true);
        corrida("elec-" + e.pai.id + "-" + h.id, P2, ap2, e.S);
      }
    });
    /* ---------- a DESCIDA de cada ponto de parede (18/12/2026). ⚠ Roteiro do defeito (prints de um projeto de cliente): a descida era
       sempre vertical no prumo da caixa, onde a caixa estivesse — atravessava o vão livre da cozinha para a gourmet "na frente dos
       armários" e desceria no ar até o ponto da ilha. Agora: a descida vai DENTRO da parede da caixa; se o prumo cruza um vão
       (janela, porta, vão livre), ela desce ao lado do vão (10 cm além do batente) e corre na parede até a caixa; o ponto longe de
       parede (ilha, bancada central) é alimentado PELO PISO a partir da parede mais perto. Só a coifa de ilha desce do teto (é a
       instalação dela: a caixa fica junto da chaminé). */
    /* a caixa do interruptor s, no mesmo prumo da tomada q (≤ 3 cm) e acima dela → { P, m, peso } do pedaço único | null. Se os fios cabem na descida do interruptor é a escolha da luminária
       (acima) que diz: fonte[q.id] */
    function noInterruptor(q, s) {
      var cx = q.caixaP, c = s.p; if (Math.sqrt(Math.pow(c[0] - cx[0], 2) + Math.pow(c[2] - cx[2], 2)) > 0.03 || !(c[1] > cx[1] + 0.20)) return null;
      var D = descida(q); if (!D) return null; var a1 = [cx[0], c[1] - 0.026, cx[2]], b1 = [cx[0], cx[1] + 0.026, cx[2]];
      return vaoCruza(D.W, sDe(D.W, cx[0], cx[2]), a1[1], b1[1]) || sobreposto(a1, b1, POSTOS, 0.025) > 0.05 ? null : { P: [a1, b1], m: a1[1] - b1[1], peso: D.peso };
    }
    function caixaNoPrumo(q, W, cx, yT) { return !(EPa && EPa.estrutural(caixaDe(W.w.id))) && arr(o.pontos).some(function (p) { return p.id !== q.id && !p.luminaria && p.caixaP && p.caixaP[1] > cx[1] + 0.12 && p.caixaP[1] < yT - 0.10 && dH(p.caixaP, cx) < 0.05; }); }
    function daCaixaDoInterruptor(q) { var F = fonte[q.id]; return F ? { P: F.G.P, ap: ["parede"], de: F.s.id } : null; }
    /* a descida ao lado do que está no prumo da caixa, com a chegada em diagonal → { P, ap, sobe } | null. Cruzar outro eletroduto da parede pesa 1 m (critério RA: vai para o outro lado do
       vão se for perto). Se com o reto na boca o ramal passaria do limite sem caixa (6.2.11.1.6 b), a diagonal entra direto na caixa: meia curva a menos.
       ⚠ doTeto é chamado UMA vez: ele põe caixa e aviso no projeto */
    function emDiagonalAte(q, W, s0, t0, v, cx, yT, doTeto) {
      if (!EPa || !EPa.chega) return null;
      var postos = POSTOS.concat(LIG.map(function (x) { return x.s; })), rasgos = [], g; filhos.forEach(function (f) { for (var i = 1; i < f.P.length; i++) postos.push([f.P[i - 1], f.P[i]]); });
      postos.forEach(function (s) { if (dH(s[0], s[1]) > 0.05 && PW.some(function (V) { return dRet(V, (s[0][0] + s[1][0]) / 2, (s[0][2] + s[1][2]) / 2) <= 0.001 && (s[0][1] + s[1][1]) / 2 < V.y1 - 0.10; })) rasgos.push({ p: s[0], q: s[1] }); });
      var X = xParede(postos, rasgos);
      g = porOndeDesce(q, W, s0, v, cx, yT, X, t0, function (sJ, r) {
        var P = r.P, a = ptW(W, sJ, t0), Ts = [[[a[0], yT, a[1]], P[0]]]; for (var i = 1; i < P.length; i++) Ts.push([P[i - 1], P[i]]);
        return Ts.some(function (t) { return postos.some(function (s) { return Math.min(s[0][1], s[1][1]) < yT - 0.10 && cruzaPerto(t, s); }); }) ? 1 : 0;
      }); if (!g) return null;
      if (EPa.cortavel(caixaDe(W.w.id) || W.w, 2 * W.e).semTipo) semTipoLado[String(W.w.id)] = 1;
      var J = ptW(W, g.sJ, t0), B = doTeto([J[0], cx[1], J[1]]), R = fecha(g.r), r2;
      if (!passaDoLimite(R.P.slice(B.corte || 0)) || !(g.r.sobe > 0)) return R;
      r2 = EPa.chega(X, { id: q.id, ids: [q.caixa], p: cx, W: W, sJ: g.sJ, alto: Math.min(yT, W.y1), direta: true }); if (!r2.P || !(r2.sobe > 0)) return R;
      var R2 = fecha(r2); return passaDoLimite(R2.P.slice(B.corte || 0)) ? R : R2;
      function fecha(r) { var x = { P: B.P.slice(), ap: B.ap.slice(), corte: B.corte, sobe: r.sobe }; desceNaParede(x, r.P[0]); r.P.slice(1).forEach(function (p) { x.P.push(p); x.ap.push("parede"); }); return x; }
    }
    /* dois eixos a menos de um diâmetro um do outro (fora da ponta comum) */
    function cruzaPerto(t, s) {
      var L0 = d3(t[0], t[1]), n = Math.max(1, Math.ceil(L0 / 0.02)), w = [s[1][0] - s[0][0], s[1][1] - s[0][1], s[1][2] - s[0][2]], l2 = w[0] * w[0] + w[1] * w[1] + w[2] * w[2] || 1e-9;
      for (var i = 0; i <= n; i++) { var x = [0, 1, 2].map(function (j) { return t[0][j] + (t[1][j] - t[0][j]) * i / n; }), k = Math.max(0, Math.min(1, ((x[0] - s[0][0]) * w[0] + (x[1] - s[0][1]) * w[1] + (x[2] - s[0][2]) * w[2]) / l2)); if (d3(x, [s[0][0] + w[0] * k, s[0][1] + w[1] * k, s[0][2] + w[2] * k]) < 2 * RT) return true; }
      return false;
    }
    /* o caminho inteiro, sem caixa, passa das 3 curvas ou de 15 m − 3 m por curva? (a mesma conta da corrida) */
    function passaDoLimite(P) {
      var L0 = 0, g = 0, d = null; for (var i = 1; i < P.length; i++) { var l = d3(P[i - 1], P[i]); if (l < 0.005) continue; g += desvio(d, P[i - 1], P[i]); L0 += l; d = [0, 1, 2].map(function (j) { return (P[i][j] - P[i - 1][j]) / l; }); }
      return g > EL.curvasMax + 0.01 || L0 > EL.trechoInterno_m - EL.reducaoPorCurva_m * g + 1e-9;
    }
    var semTipoLado = {}, yPisoTubo = 0.03;   /* eixo no contrapiso, abaixo do piso acabado (o mesmo pisoTubo do js/eletilum.js) */
    arr(o.pontos).forEach(function (q) {
      if (q.luminaria || ligado[q.id] || servido[q.id] || !q.caixaP || ehFilho(q.id)) return;
      var h0 = hubDoPonto[q.id];
      if (!h0) { pend.push({ ponto: q.id, texto: "O ponto " + q.id + " está fora de ambiente delimitado: ligue o eletroduto à mão." }); return; }
      var a = porAmb[q.amb], S = {}, cx = q.caixaP, piso = pisoDe(q.amb), ht = topoHub(h0), pref = "elec-" + (direto[q.id] ? "QD" : h0.id) + "-" + q.id; if (q.circ) S[q.circ] = 1; if (raizS[q.id]) S = uniao(S, raizS[q.id].S);
      var topoCx = [cx[0], cx[1] + 0.026, cx[2]], yTetoCx = noTeto(cx, q.amb)[1], PdC = paredeDaCaixa(cx, yTetoCx, piso), W = PdC.W, semLado = null, coifa = /coifa/i.test(String(q.aparelhoDef || ""));
      /* (o aparelho direto: a subida do quadro na vaga dele, o teto e a descida — ver "O APARELHO DE CIRCUITO PRÓPRIO") */
      function doQuadro(alvo) {
        var X = direto[q.id], b0 = X.e.base, al = alvo;
        if (X.comCaixa) { var nI = [X.W.n[0], X.W.n[1]]; if (!dentroP([alvo[0] + nI[0] * (X.W.e * 2 + 0.05), alvo[2] + nI[1] * (X.W.e * 2 + 0.05)], arr(a && a.pts).map(xzDe))) nI = [-nI[0], -nI[1]]; al = [alvo[0] + nI[0] * 0.20, alvo[1], alvo[2] + nI[1] * 0.20]; }
        var Dq = pelaTeto(b0, al, piso, S, [b0], yTetoCx, { jogIni: true }), R = { P: subidaDe(X.e.baseQ || b0, Dq.P), ap: ["parede"].concat(apSup(Dq, a)) }; avisoSobre(Dq, "o quadro", q.id);
        if (X.comCaixa) {
          var pc = R.P[R.P.length - 1], idc = novoId("elecp-" + q.id); R.corte = R.P.length - 1;
          ops.push({ op: "peca", id: idc, peca: "caixa_octogonal", sistema: "eletrica", material: "pvc", x: r4(pc[0]), y: r4(pc[1]), z: r4(pc[2]), rotY: 0 });
          novosK.push({ id: idc, motivo: "a caixa da luminária do cômodo já está com as bocas ocupadas e o trecho do quadro até " + q.id + " passa do limite sem caixa (" + T.n5410(T.ELETRODUTO.item) + ")", p: pc.slice(), parede: false });
          R.P.push([alvo[0], pc[1], alvo[2]]); R.ap.push(R.ap[R.ap.length - 1]);
        }
        return R;
      }
      function doTeto(alvo) { if (direto[q.id]) return doQuadro(alvo); garanteDescida(h0, S); var D = pelaTeto(ht, alvo, piso, S, null, ht[1], { ini: true }), P = D.P.slice(), ap = apSup(D, a); avisoSobre(D, h0.id, q.id); naAltura(P, 0, ht); if (d3(P[0], ht) > 0.005 && !naCaixaDe(P[0], ht)) { P.unshift([ht[0], ht[1], ht[2]]); ap.unshift("parede"); } return { P: P, ap: ap }; }
      var R0 = null;
      function naPeca(v, s, c) { return v.tipo === "pilar" && Math.abs(s - num(v.t, 0)) < num(v.largura, 0) / 2 && c[1] > W.y0 + num(v.peitoril, 0) && c[1] < W.y0 + num(v.peitoril, 0) + num(v.altura, 0); }
      if (W) {
        var s0 = sDe(W, cx[0], cx[2]), t0 = tDe(W, cx[0], cx[2]), yTeto = yTetoCx, v = vaoCruza(W, s0, topoCx[1], yTeto);
        var noVao = v && v.tipo !== "pilar" && v.tipo !== "tubo" && Math.abs(s0 - num(v.t, 0)) < num(v.largura, 0) / 2 && cx[1] > W.y0 + num(v.peitoril, 0) && cx[1] < W.y0 + num(v.peitoril, 0) + num(v.altura, 0);
        if (noVao) pend.push({ ponto: q.id, texto: "O ponto " + q.id + " está DENTRO do vão " + v.id + " (sem parede atrás): mova-o para a parede. O eletroduto foi pelo piso até ele." });
        else if (!v || naPeca(v, s0, cx)) {
          if (v) avisos.push("A caixa do ponto " + q.id + " está em cima do pilar " + v.id + ": mova o ponto para fora dele (a descida não pode cortar o pilar).");
          /* ⚠ A TOMADA NO MESMO PRUMO DO INTERRUPTOR (29/12/2026, #244). Roteiro do defeito: a tomada baixa debaixo do interruptor da porta ganhava descida própria; ela
             caía dentro da descida que a ligação da iluminação já fez até o interruptor, o recorte tirava só o pedaço em comum e o do teto ficava no modelo sem fio
             nenhum — e, com a ligação refeita depois, eram duas descidas no mesmo lugar. Como se faz na obra: a tomada sai da caixa do interruptor, um pedaço só, se
             os fios dela cabem nos eletrodutos da luz da sala. Se não cabem, ela desce ao lado, a 8 cm, e entra na caixa inclinada */
          /* ⚠ (#262) e a caixa de OUTRO ponto no mesmo prumo, mais acima: a descida passava por dentro dela, sem emenda nenhuma ali. Também desce ao lado */
          var der = daCaixaDoInterruptor(q, h0, W, cx), oc = !der && (ocupado(W, s0, t0, topoCx[1], yTeto) || caixaNoPrumo(q, W, cx, yTeto)) ? [0.08, -0.08, 0.12, -0.12].filter(function (o1) { return Math.abs(s0 + o1) <= W.h - 0.03 && !vaoCruza(W, s0 + o1, topoCx[1], yTeto, 0.02) && !ocupado(W, s0 + o1, t0, topoCx[1], yTeto); })[0] : null;
          if (der) R0 = der;
          else if (oc != null && yTeto > topoCx[1] + 0.60) {
            var Jo = ptW(W, s0 + oc, t0); R0 = doTeto([Jo[0], cx[1], Jo[1]]); desceNaParede(R0, [Jo[0], topoCx[1] + 0.30, Jo[1]]); R0.P.push(topoCx); R0.ap.push("parede");
          }
          else { R0 = doTeto(cx); if (cx[1] < R0.P[R0.P.length - 1][1] - 0.05) desceNaParede(R0, topoCx); }
        }
        else {
          /* ⚠ na parede ESTRUTURAL o pedaço na horizontal até o prumo da caixa seria um corte proibido (js/eleparede.js): desce em outra parede e chega pelo piso, por baixo */
          var estr = EPa && EPa.estrutural(caixaDe(W.w.id)), dg = estr ? null : emDiagonalAte(q, W, s0, t0, v, cx, yTeto, doTeto), sJ = estr || dg ? null : aoLado(W, s0, v, cx[1], yTeto, t0), qual = v.tipo === "pilar" || v.tipo === "tubo";
          if (dg) {
            R0 = dg; avisos.push("O ponto " + q.id + " fica no prumo d" + (v.tipo === "pilar" ? "o pilar " : (v.tipo === "tubo" ? "o tubo " : "o vão ")) + v.id + ": a descida foi ao lado d" + (qual ? "ele" : "o vão") + ", na parede, e " + (dg.sobe > 0 ? "entra na caixa por um corte em diagonal" + (passaDoLimite(dg.P.slice(dg.corte || 0)) ? "." : ", sem caixa de passagem.") : "corre na parede até a caixa."));
          } else if (sJ != null) {
            var J = ptW(W, sJ, t0), sg = sJ > s0 ? 1 : -1;
            /* (dois eletrodutos na mesma parede e na mesma altura: o segundo corre 4 cm acima ou abaixo e entra na mesma face da caixa) */
            var yJ = [0, PAR, -PAR].map(function (dy) { return cx[1] + dy; }).filter(function (y) { return !(sobreposto([J[0], y, J[1]], [cx[0], y, cx[2]], POSTOS, 0.025) > 0.05); })[0]; if (yJ == null) yJ = cx[1];
            var J3 = [J[0], yJ, J[1]], lado = [cx[0] + W.u[0] * sg * 0.04, yJ, cx[2] + W.u[1] * sg * 0.04];
            R0 = doTeto(J3); desceNaParede(R0, J3); R0.P.push(lado); R0.ap.push("parede");
            avisos.push("O ponto " + q.id + " fica no prumo d" + (v.tipo === "pilar" ? "o pilar " : (v.tipo === "tubo" ? "o tubo " : "o vão ")) + v.id + ": a descida foi ao lado d" + (v.tipo === "tubo" || v.tipo === "pilar" ? "ele" : "o vão") + ", na parede, e corre na parede até a caixa.");
          } else semLado = v;
        }
      } else if (coifa || cx[1] - piso > 1.80) {
        /* a coifa de ilha e o ponto ALTO longe de parede (acima de 1,80 m: o da coifa, do pendente, do projetor) descem do teto — pelo
           piso seria um eletroduto de mais de 1,80 m subindo no ar pelo meio do ambiente */
        R0 = doTeto(cx); if (cx[1] < R0.P[R0.P.length - 1][1] - 0.05) { R0.P.push(topoCx); R0.ap.push("parede"); }
        if (!coifa) avisos.push("O ponto " + q.id + " está longe de parede e a " + (Math.round((cx[1] - piso) * 100) / 100) + " m do piso: o eletroduto desce do teto até ele (confira se é a coifa ou um pendente).");
      }
      if (!R0) {
        /* PELO PISO: do hub ao alto da parede mais perto, a descida nela até o contrapiso, o piso em L até debaixo da caixa e a subida */
        var Wp = paredePerto(cx, piso, PdC.baixa);
        if (!Wp) { pend.push({ ponto: q.id, texto: "O ponto " + q.id + " está longe de parede e não achei parede para descer até o piso: ligue o eletroduto à mão." }); return; }
        var yP = piso - yPisoTubo, Jt = [Wp.p[0], cx[1], Wp.p[1]];
        R0 = doTeto(Jt); R0.P.push([Wp.p[0], yP, Wp.p[1]]); R0.ap.push("parede");
        /* (no contrapiso também vai direto da parede à ilha — 29/12/2026: a L tinha um canto a mais no meio do piso) */
        [[cx[0], yP, cx[2]]].forEach(function (p) { R0.P.push(p); R0.ap.push("piso"); });
        R0.P.push([cx[0], cx[1] - 0.026, cx[2]]); R0.ap.push("parede");
        /* (o recado diz POR QUE foi pelo piso: a mureta, o vão sem lugar ao lado — revisão adversarial, 18/12/2026: o ponto numa parede
           no prumo de um vão largo recebia "longe de parede (ilha/bancada central)", que é falso) */
        if (!noVao) avisos.push(PdC.baixa ? "O ponto " + q.id + " fica na parede " + PdC.baixa.w.id + ", que não chega ao teto (" + (Math.round((PdC.baixa.y1 - piso) * 100) / 100) + " m de altura): o eletroduto vai pelo piso a partir da parede " + Wp.W.w.id + "." :
          (semLado ? "O ponto " + q.id + " fica no prumo do vão " + semLado.id + (EPa && EPa.estrutural(caixaDe(W.w.id)) ? " e a parede é de bloco estrutural, que não se corta na horizontal" : " e não há lugar ao lado dele na parede") + ": o eletroduto vai pelo piso a partir da parede " + Wp.W.w.id + "." :
          "O ponto " + q.id + " está longe de parede (ilha/bancada central): o eletroduto vai pelo piso a partir da parede " + Wp.W.w.id + "."));
      }
      if (R0.de) pref = "elec-" + R0.de + "-" + q.id;
      if (R0.corte) { corrida(pref, R0.P.slice(0, R0.corte + 1), R0.ap.slice(0, R0.corte), S, piso); corrida(pref + "-b", R0.P.slice(R0.corte), R0.ap.slice(R0.corte), S, piso); }
      else corrida(pref, R0.P, R0.ap, S, piso);
    });
    /* de tomada a tomada, pela parede */
    filhos.forEach(function (f) { corrida("elec-" + f.de + "-" + f.q.id, f.P, f.P.slice(1).map(function () { return "parede"; }), f.S, pisoDe(f.q.amb)); });
    if (relPar && PELOCUSTO) {
      var nL = relPar.ligacoes; if (nL) avisos.push((nL > 1 ? nL + " ligações" : "1 ligação") + " de tomada a tomada pela parede" + (relPar.metros > 0.05 ? ", " + (Math.round(relPar.metros * 10) / 10).toString().replace(".", ",") + " m de corte deitado ou em diagonal" : "") + ": ali sai mais barato que descer de novo do teto, com o corte, o chumbamento e o fio na conta (1 m na parede vale " + String(traj("pesoParede")).replace(".", ",") + " m no teto). As outras tomadas descem do teto. Para usar uma opção só, escolha em \"Projeto elétrico completo\".");
    } else if (relPar) relPar.semUso.forEach(function (x) { avisos.push("\"" + x.nome + "\": " + (x.pontos.length > 1 ? x.pontos.length + " tomadas continuam" : "1 tomada continua") + " descendo do teto — " + x.motivo + (x.estrutural ? " (corte na horizontal é proibido)" : "") + "."); });
    /* ⚠ (#262) o corte da descida ao lado do vão também conta: parede sem o tipo marcado é lida como de vedação, e quem tem bloco estrutural precisa saber */
    var sT = Object.keys(semTipoLado).concat(relPar ? relPar.semTipo : []).filter(function (w, i, Lw) { return Lw.indexOf(w) === i; }).sort();
    if (sT.length) avisos.push(sT.length + " parede(s) cortada(s) na horizontal ou em diagonal sem a função marcada no modelo (" + sT.slice(0, 6).join(", ") + (sT.length > 6 ? "…" : "") + "): foram lidas como de vedação. Se alguma for de bloco estrutural, marque o tipo dela e refaça: ali o traçado fica na vertical.");
    arr(o.pontos).forEach(function (q) { if (q.sanca && q.caixaP) pontaNaSanca(ops, q.caixaP); });
    /* a 4×2 da tomada posta à mão: só da que ganhou eletroduto agora. ⚠ (#262) a boca do LADO fica a 4 cm do centro: com 3 cm de tolerância, a tomada debaixo da janela (e a ligada pela
       parede) ficava sem caixa, com o eletroduto acabando no reboco */
    Object.keys(cxMao).sort().forEach(function (k) {
      var X = cxMao[k], c = X.p; if (!ops.some(function (t) { return t.op === "trecho" && [t.p1, t.p2].some(function (p) { return Math.sqrt(Math.pow(p.x - c[0], 2) + Math.pow(p.z - c[2], 2)) <= 0.045 && Math.abs(p.y - c[1]) <= 0.08; }); })) return;
      ops.push({ op: "peca", id: X.id, peca: "caixa_4x2", sistema: "eletrica", material: "pvc", x: r4(c[0]), y: r4(c[1]), z: r4(c[2]), rotY: r4(X.rotY), alturaPiso: r4(X.h) });
      avisos.push("A tomada " + k + " foi posta sem caixa: ganhou a caixa 4×2 (" + X.id + ") atrás dela, onde o eletroduto entra.");
    });
    return { ops: ops, trechos: novosT, caixas: novosK, atribuicao: atrib, avisos: avisos, pendencias: pend, parede: relPar };
  }

  /* ---------------------------------------------------------------- OS CAMINHOS (29/12/2026, pedido #244): caixa a caixa, como estão no modelo
     A função ÚNICA de quem desenha ou mede o eletroduto (planta, relatório, auditor): lê o que está no modelo — do lançador, da ligação da iluminação ou feito à mão — e não decide nada.
     ⚠ Roteiro do defeito que ela resolve: a planta desenhava uma árvore própria (luminária a luminária) e as caixas de passagem de verdade apareciam soltas, sem linha nenhuma.
       caminhos({ estado, avaliarFam, analise, criterios }) → { ok, motivo, caminhos: [C], soltos: [ids] }
         analise = o resultado de EleCircuitos.analisar (sem ela, é feita aqui: passe a que já tem, é a parte cara)
       C = { id,                      o 1º trecho do caminho (estável enquanto o traçado não muda)
             de, para,                { id: a caixa (peça) ou o quadro (família), ponto: a família que ela serve | null, tipo, x, y, z (o centro da caixa) }
                                      tipo: "quadro" | "luz" | "interruptor" | "tug" | "tue" | "passagem" | "caixa" | "derivacao" (tê sem caixa) | "solta" (ponta no ar); de = o lado do quadro
             trechos: [ids],          na ordem, de → para
             circuitos: [ids], dn,    os circuitos que passam; o maior DN do caminho
             onde,                    "teto" (laje ou forro) | "piso" | "parede" (não sai da parede)
             pontos: [{ x, y, z, onde, raio, caixa }],
                                      o eixo do eletroduto, da boca de uma caixa à da outra: `onde` = por onde corre o pedaço que COMEÇA ali; `raio` (m) = o arco do corrugado naquele canto;
                                      `caixa` = o id da caixa de passagem que o caminho atravessa ali (é a mesma lista de `passagem`)
             passagem: [{ id, x, y, z }],
             comprimento }            m, com as curvas (o mesmo do quantitativo)
     Para a planta: a projeção (x, z) de pontos, emendada no símbolo de de e de para. A caixa de passagem (elecp-) com dois eletrodutos é atravessada; com três ou mais, o caminho acaba nela.
     Dois eletrodutos entre as mesmas caixas são dois caminhos; o toco dentro de uma caixa (até 24 cm, com as duas pontas nela) não é caminho. */
  function caminhos(o) {
    o = o || {}; var est = o.estado, EC = dep("EleCircuitos", "./elecircuitos.js"), A = o.analise || (EC ? EC.analisar({ estado: est, avaliarFam: o.avaliarFam, criterios: o.criterios }) : null);
    if (!A || !A.ok) return { ok: false, motivo: (A && A.motivo) || "Sem a leitura dos circuitos.", caminhos: [], soltos: [] };
    var G = A.grafo || grafo(est, null, []), I = (est && est.instalacoes) || {}, Bm = dep("BimInst", "./biminst.js"), cv = Bm && Bm.curvasDe ? Bm.curvasDe(I.trechos, I.pecas) : {};
    var todos = {}; Object.keys(G.trechos).forEach(function (t) { todos[t] = 1; }); function RM(t) { var r = ramalDe(t, todos), p = /-p\d+$/.exec(t); return { b: r.b + (p ? p[0] : ""), n: r.n }; }
    var ptoDaCaixa = {}, ptoPorId = {}, pecaPorId = {}; arr(A.pontos).forEach(function (p) { ptoPorId[p.id] = p; if (p.caixa) ptoDaCaixa[p.caixa] = p; }); arr(I.pecas).forEach(function (k) { if (k) pecaPorId[String(k.id)] = k; });
    /* a que caixa, ponto ou quadro chega cada ponta */
    var fim = {}; G.nos.forEach(function (nd) {
      if (nd.tipo !== "ponta") return; var best = null, ord = { caixa: 0, ponto: 1, quadro: 2 };
      G.adj[nd.k].forEach(function (e) { if (e.trecho) return; var m = G.nos[e.b], d = d3(m.p, nd.p); if (m.tipo in ord && (!best || ord[m.tipo] < ord[best.n.tipo] || (m.tipo === best.n.tipo && d < best.d))) best = { n: m, d: d }; });
      if (best) fim[nd.k] = best.n;
    });
    function term(k) {
      var m = fim[k]; if (!m) { var n = 0; G.adj[k].forEach(function (e) { if (e.trecho) n++; }); return { id: null, ponto: null, tipo: n > 1 ? "derivacao" : "solta", x: r4(G.nos[k].p[0]), y: r4(G.nos[k].p[1]), z: r4(G.nos[k].p[2]) }; }
      var p = m.tipo === "caixa" ? ptoDaCaixa[m.ref] : (m.tipo === "ponto" ? ptoPorId[m.ref] : null);
      return { id: m.ref != null ? String(m.ref) : null, ponto: p ? p.id : null, tipo: m.tipo === "quadro" ? "quadro" : (p ? p.kind : (/^elecp-/.test(String(m.ref)) ? "passagem" : "caixa")), x: r4(m.p[0]), y: r4(m.p[1]), z: r4(m.p[2]) };
    }
    /* os pedaços: de nó a nó; o caminho segue enquanto o nó não é caixa e a continuação é uma só */
    var usado = {}, porNo = {}, brutos = [];
    arr(G.pedacos).forEach(function (p, i) { (porNo[p.a] = porNo[p.a] || []).push(i); (porNo[p.b] = porNo[p.b] || []).push(i); });
    function segue(i, k) {
      if (fim[k]) return -1; var P = G.pedacos[i], L = porNo[k].filter(function (j) { return j !== i && !usado[j]; }), todosNo = porNo[k].length;
      var mesmo = L.filter(function (j) { return G.pedacos[j].trecho === P.trecho; }); if (mesmo.length) return mesmo[0];   /* o tubo que segue por baixo do tê */
      var R = RM(P.trecho), v = L.filter(function (j) { var r = RM(G.pedacos[j].trecho); return r.b === R.b && Math.abs(r.n - R.n) === 1; }); if (v.length === 1) return v[0];
      return L.length === 1 && todosNo === 2 ? L[0] : -1;
    }
    function anda(i, k0) {
      var L = [], k = k0; while (i >= 0) { usado[i] = 1; var P = G.pedacos[i]; L.push({ i: i, de: k, para: P.a === k ? P.b : P.a }); k = P.a === k ? P.b : P.a; i = segue(i, k); }
      brutos.push({ L: L, a: k0, b: k });
    }
    G.pedacos.forEach(function (P, i) { [P.a, P.b].forEach(function (k) { if (!usado[i] && fim[k]) anda(i, k); }); });
    G.pedacos.forEach(function (P, i) { [P.a, P.b].forEach(function (k) { if (!usado[i] && porNo[k].length !== 2) anda(i, k); }); });
    G.pedacos.forEach(function (P, i) { if (!usado[i]) anda(i, P.a); });
    /* ⚠ o toco dentro da própria caixa não é caminho (29/12/2026): a caixa posta a 3 cm da quina em que o eletroduto do teto desce pegava os dois lados dele, e saía um "caminho"
       de 3 cm da caixa para ela mesma — na planta, um risco solto em cima do símbolo */
    brutos = brutos.filter(function (c) { return !(fim[c.a] && fim[c.a] === fim[c.b] && c.L.reduce(function (s, p) { return s + G.pedacos[p.i].L; }, 0) <= 2 * CAPT); });
    /* a caixa de passagem com dois eletrodutos é atravessada */
    function chegam(ref) { var n = 0; brutos.forEach(function (c) { if (fim[c.a] && fim[c.a].ref === ref) n++; if (fim[c.b] && fim[c.b].ref === ref) n++; }); return n; }
    function invertido(c) { return { L: c.L.slice().reverse().map(function (s) { return { i: s.i, de: s.para, para: s.de, caixa: s.caixaDe, caixaDe: s.caixa }; }), a: c.b, b: c.a }; }
    for (var mudou = true; mudou;) {
      mudou = false;
      for (var i = 0; i < brutos.length && !mudou; i++) for (var j = i + 1; j < brutos.length && !mudou; j++) {
        var X = brutos[i], Y = brutos[j], ref = null;
        [[X.b, Y.a], [X.b, Y.b], [X.a, Y.a], [X.a, Y.b]].forEach(function (q, iq) { var m = fim[q[0]], n = fim[q[1]]; if (ref == null && m && m === n && m.tipo === "caixa" && /^elecp-/.test(String(m.ref)) && !ptoDaCaixa[m.ref] && chegam(m.ref) === 2) { ref = m.ref; if (iq >= 2) X = invertido(X); if (iq === 1 || iq === 3) Y = invertido(Y); } });
        if (ref == null) continue;
        X.L[X.L.length - 1].caixa = ref; Y.L[0].caixaDe = ref;
        brutos.splice(j, 1); brutos[i] = { L: X.L.concat(Y.L), a: X.a, b: Y.b }; mudou = true;
      }
    }
    /* a distância de cada nó ao quadro: diz qual ponta é o `de` */
    var dist = {}; (function () {
      if (G.noQD == null) return; var f = [G.noQD], ok = {}; dist[G.noQD] = 0;
      while (f.length) { var bi = 0; for (var q = 1; q < f.length; q++) if (dist[f[q]] < dist[f[bi]]) bi = q; var u = f.splice(bi, 1)[0]; if (ok[u]) continue; ok[u] = 1; G.adj[u].forEach(function (e) { var d = dist[u] + e.L; if (dist[e.b] == null || d < dist[e.b] - 1e-9) { dist[e.b] = d; f.push(e.b); } }); }
    })();
    function onde(t) { return /^(laje|forro)$/.test(String(t.aplicacao)) ? "teto" : (t.aplicacao === "piso" ? "piso" : "parede"); }
    var soltos = {}, out = brutos.map(function (c) {
      var da = dist[c.a] == null ? 1e9 : dist[c.a], db = dist[c.b] == null ? 1e9 : dist[c.b]; if (db < da - 1e-6) c = invertido(c);
      var ts = [], pts = [], pas = [], comp = 0, dn = 0, circ = {}, od = {};
      c.L.forEach(function (s, n) {
        var P = G.pedacos[s.i], t = G.trechos[P.trecho], a = G.nos[s.de].p, b = G.nos[s.para].p, w = onde(t); comp += P.L; od[w] = 1;
        /* a ponta de verdade deste trecho (o nó junta pontas a até 3 cm) */
        function real(p) { return [pt(t.p1), pt(t.p2)].filter(function (e) { return d3(e, p) <= TOL + 1e-6; }).sort(function (e, f) { return d3(e, p) - d3(f, p); })[0] || p; }
        a = real(a); b = real(b);
        if (ts[ts.length - 1] !== P.trecho) ts.push(P.trecho); dn = Math.max(dn, num(t.dn, 0)); arr(A.eletrodutos && A.eletrodutos[P.trecho] && A.eletrodutos[P.trecho].circuitos).forEach(function (x) { circ[x] = 1; });
        var u = pts[pts.length - 1]; if (!u || d3([u.x, u.y, u.z], a) > 0.004) { u = { x: r4(a[0]), y: r4(a[1]), z: r4(a[2]) }; pts.push(u); } u.onde = w;
        var q = { x: r4(b[0]), y: r4(b[1]), z: r4(b[2]) }, C = cv[P.trecho], ar = C && (d3(b, pt(t.p2)) < 0.002 ? C.p2 : (d3(b, pt(t.p1)) < 0.002 ? C.p1 : null)); if (ar) q.raio = r4(ar.R);
        if (s.caixa) { var k = pecaPorId[s.caixa]; q.caixa = s.caixa; pas.push({ id: s.caixa, x: r4(num(k && k.x, b[0])), y: r4(num(k && k.y, b[1])), z: r4(num(k && k.z, b[2])) }); }
        pts.push(q);
      });
      if (pts.length > 1) pts[pts.length - 1].onde = pts[pts.length - 2].onde;
      var R = { id: ts[0], de: term(c.a), para: term(c.b), trechos: ts, circuitos: Object.keys(circ).sort(), dn: dn, onde: od.teto ? "teto" : (od.piso ? "piso" : "parede"), pontos: pts, passagem: pas, comprimento: r4(comp) };
      if (R.de.tipo === "solta" || R.para.tipo === "solta") ts.forEach(function (t) { soltos[t] = 1; });
      return R;
    }).sort(function (a, b) { return a.id < b.id ? -1 : (a.id > b.id ? 1 : 0); });
    return { ok: true, motivo: "", caminhos: out, soltos: Object.keys(soltos).sort() };
  }

  var EleTracado = { grafo: grafo, rotas: rotas, caminhos: caminhos, tracar: tracar, sobras: sobras, tocosDaCaixa: tocosDaCaixa, ramalDe: ramalDe, tetos: tetos, pontaNaSanca: pontaNaSanca, obstaculos: obstaculos, cortaCaixa: cortaCaixa, barreiras: barreiras, batidas: batidas, contorna: contorna, tubosDe: tubosDe, salta: salta, cabeEm: cabeEm, paredesDe: paredesDe, curvaDN: function () { return traj("raioCurva"); }, TOL: TOL, CAPT: CAPT, PAR: PAR, TUBO: TUBO };
  global.EleTracado = EleTracado;
  if (typeof module !== "undefined" && module.exports) module.exports = EleTracado;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
