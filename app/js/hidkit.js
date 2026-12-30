/* =====================================================================
 * hidkit.js — PROJETO INTELIGENTE: o KIT de cada aparelho (frente 17/10/2026).
 * Motor PURO, ES5, Node-testável. A tela (js/hidkitui.js) só orquestra.
 *
 * Pedido do Rogério: "Quando ele posicionar o vaso, se é vaso com válvula, já vai
 * ser parametrizado inteligente: já coloca a conexão que entra na parede, que desce
 * lá de cima da laje, dentro da parede, com a válvula, com o tubo, deixa até lá em
 * cima: a prumada já fica pronta."
 *
 *   HidKit.gerar({ estado, avaliarFam, famInst, parametros? })
 *     → { ok, tipo, famInst, ops[], avisos[], pendencias[], decisoes[], fontes[], materiais[], assinatura }
 *   HidKit.reconciliar({ estado, avaliarFam, ops })      ← associativo (mover / apagar / editar à mão)
 *     → [{ acao: "gerar"|"atualizar"|"remover", famInst, ops[], manual: bool, motivo }]
 *   HidKit.aparelhosForcados(ops) → { famInst: aparelho }   (a válvula e a torneira são o PONTO do aparelho)
 *   HidKit.paraCalculo(estado, ops) → estado sem a descida da válvula (trecho de DESCARGA, não rede pressurizada)
 *
 * COMO O KIT É GUARDADO: ops comuns do editor (familia, trecho, acessorio, peca, instancia) com três marcas que o
 * BimEdit.sanear preserva (ele filtra, não reescreve a op): `kit` = id do aparelho, `kitParte` = papel da peça,
 * `kitAss` = assinatura da pose do aparelho quando o kit nasceu. Mexeu no aparelho → a assinatura não bate →
 * o reconciliar refaz o kit; apagou o aparelho → remove o kit; mexeu numa peça do kit À MÃO → o reconciliar
 * devolve manual = true e a tela PERGUNTA antes de sobrescrever (pedido: "a edição manual não é sobrescrita sem perguntar").
 *
 * ⚠ NENHUM número de norma ou de altura aqui (tools/test-hid-sem-numero-magico.js): alturas vêm de
 *   js/hidkitdados.js (dados-fonte/hidro/kits, Tigre p.40 conferida com o Deca) ou do conector da própria família;
 *   DN e UHC do HidNormas. Os números com "hid:ok" são geometria de desenho (folgas, toco embutido), os mesmos do
 *   HidRota.GEO e trocáveis em `parametros`.
 * ⚠ Faltou altura/DN com fonte → pendência com a chave; a peça que dependia dela NÃO nasce com número inventado.
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function BI() { return dep("BimInst", "./biminst.js"); }
  function HR() { return dep("HidRota", "./hidrota.js"); }
  function NN() { return dep("HidNormas", "./hidnormas.js"); }
  function DADOS() { return dep("HidKitDados", "./hidkitdados.js"); }
  function HF() { return dep("HidFamilias", "./hidfamilias.js"); }
  function CAT() { return dep("HidCatalogo", "./hidcatalogo.js"); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { if (v === null || v === undefined || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function txt(v) { return v == null ? "" : String(v); }
  function copia(o) { return o == null ? o : JSON.parse(JSON.stringify(o)); }
  var CASAS = 10000;   // hid:ok o biminst grava 4 casas (0,1 mm)
  function r4(v) { return Math.round(v * CASAS) / CASAS; }
  function f2(v) { return (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }
  var EPS = 1e-6;      // hid:ok tolerância numérica
  var CM = 100;        /* cm por m */

  /* ⚠ GEOMETRIA DE DESENHO (não é norma): o que não vier em parametros sai do HidRota.GEO (mesmos números do
     traçado, um lugar só) — e o que for assumido entra nas decisões, para o memorial dizer. */
  var GEO_KIT = {
    folgaValvula: 0.08,    // hid:ok vão entre o fim do tubo que chega na válvula e o começo da descida dela (corpo da válvula)
    lateralChuveiro: 0.10, // hid:ok perna lateral da espera do chuveiro (o ramal desce ao lado do tubo que sobe ao chuveiro)
    margemTopo: 0.03,      // hid:ok o tubo de espera para abaixo da laje/forro (não fura sem projeto)
    folgaTelhado: 0.40,    // hid:ok 27/10/2026: o teto de um ponto coberto só por TELHADO fica 40 cm abaixo da face de baixo dele — cabe a espera (margem de topo), o nó, o registro da coluna e o barrilete correndo sobre ela SEM encostar na telha (critério RA, "nada sobre o telhado")
    afastPeMaquina: 0.20,  // hid:ok 11/12/2026: o pé da espera da máquina a 20 cm da parede — a distância em que o Ligar ambiente põe a caixa sifonada da área: o ramal DN 50 vai reto até ela (a 15 cm saía um joelho de 45° colado na boca da caixa)
    afastRaloParede: 0.15, // hid:ok ralo do box nunca encostado na parede (porta-grelha + rodapé)
    raioRaloLigado: 1.20,    // hid:ok ralo que o usuário já ligou até a caixa: até 1,20 m do crivo (o comprimento de um box)
    raioRaloExistente: 0.60, // hid:ok ralo/caixa que o usuário já pôs a até 60 cm do ponto do ralo do box = o ralo do box (a área de um box)
    alcanceParedeCuba: 1.20, // hid:ok FRENTE H7: a parede atrás da cuba de bancada é procurada até 1,20 m do eixo (bancada de ilha não tem parede)
    tolParedeCuba: 0.005,    // hid:ok FRENTE H7: 5 mm — abaixo disto a distância medida é a que já está no parâmetro
    paralelaCos: 0.90,       // hid:ok FRENTE H7: a parede "de frente" para o fundo da peça (cos do ângulo entre as normais ≥ 0,90)
    sondaFrente: 0.15,       // hid:ok B2 (05/11/2026): o ponto que "olha" o cômodo, 15 cm à frente da origem — o mesmo frenteAparelho do js/hidambiente.js
    bordaAmbiente: 0.15      // hid:ok 16/12/2026: aparelho fora de todo ambiente por até 15 cm (a origem dentro de um shaft ou na espessura da parede) = do cômodo mais perto
  };
  /* as peças de esgoto que fazem o papel do ralo do box (o usuário pode ter posto qualquer uma delas à mão) */
  var RALOS_BOX = { ralo_seco: 1, ralo_sifonado: 1, caixa_sifonada: 1 };
  function geo(par, k) {
    if (par && par[k] != null && isFinite(Number(par[k]))) return Number(par[k]);
    var G = (HR() && HR().GEO) || {};
    if (G[k] != null) return G[k];
    return GEO_KIT[k];
  }

  /* ------------------------------------------------------------ DADOS */
  function kits() { var D = DADOS(); return (D && D.kits) || {}; }
  function decisaoTxt(id) { var D = DADOS(); return D && D.decisoes ? D.decisoes[id] || "" : ""; }
  var TIPO_DA_FAM = null, ANCORAS = null;
  /* o kit da família; a ÂNCORA (máquina de lavar) é uma família de outro tipo escolhida pelo nome do produto
     (a torneira "Tanque/Máquina" posta pelo usuário é o ponto da máquina) */
  function tipoDaFamilia(famId, tipoId) {
    if (!TIPO_DA_FAM) { TIPO_DA_FAM = {}; ANCORAS = []; var K = kits(); Object.keys(K).forEach(function (k) { arr(K[k].familias).forEach(function (f) { TIPO_DA_FAM[f] = k; }); if (K[k].ancora) ANCORAS.push({ kit: k, familia: K[k].ancora.familia, re: new RegExp(K[k].ancora.tipoNome, "i") }); }); }
    if (TIPO_DA_FAM[famId]) return TIPO_DA_FAM[famId];
    if (tipoId != null) for (var i = 0; i < ANCORAS.length; i++) if (ANCORAS[i].familia === famId) { var t = tipoFam(famId, null, tipoId); if (t && ANCORAS[i].re.test(txt(t.nome))) return ANCORAS[i].kit; }
    /* B2 (05/11/2026, Casa 487): a família do ARQUIVO que é embrulho da biblioteca (fam.mob = o id-base: a marcenaria da cozinha com cuba, a
       ilha) tem os pontos de água da base, mas o app nunca a apelidava (só o tools/opbim-hidro.js chamava o apelidarFamilia): o Verificar
       mostrava os pontos sem tubo e o Traçar automaticamente não a via como aparelho. Agora a base é procurada pela própria família. */
    var defF = null; try { defF = (HF() && HF().porId && HF().porId(famId)) || (global.FamiliasRA && global.FamiliasRA.obter ? global.FamiliasRA.obter(famId, true) : null); } catch (eF) { defF = null; }
    if (!(defF && defF.mob) && global.BIM && global.BIM.familiaBase) { try { defF = { mob: global.BIM.familiaBase(famId) }; } catch (eB) { defF = null; } }   /* 26/12/2026: no app, a família do ARQUIVO só o visor conhece (o registro da biblioteca não a tem) */
    if (defF && defF.mob && defF.mob !== famId) return apelidarFamilia(famId, defF.mob);
    return null;
  }
  /* F7 (Casa 487): a família do ARQUIVO do cliente é um embrulho da biblioteca (fam.mob = o id-base): ela ganha o kit da base, sem editar o kits.json
     (o id do cliente é dele). Devolve o kit herdado ou null. */
  function apelidarFamilia(famId, baseId) {
    if (!famId || !baseId || famId === baseId) return null;
    var k = tipoDaFamilia(baseId, null);
    if (k && !TIPO_DA_FAM[famId]) TIPO_DA_FAM[famId] = k;
    return k && TIPO_DA_FAM[famId] === k ? k : null;
  }
  /* altura do ponto (m acima do piso acabado) pela sigla da tabela da Tigre — com a fonte; sem a linha, pendência */
  function altura(sigla) {
    var D = DADOS(), A = D && D.alturas;
    if (!A || !A.fonte || !A.fonte.doc) return { ok: false, chave: "altura." + sigla, motivo: "tabela de alturas dos pontos não carregada (js/hidkitdados.js)" };
    var cols = arr(A.colunas), iS = cols.indexOf("sigla"), iH = cols.indexOf("altura_cm"), iP = cols.indexOf("ponto"), iD = cols.indexOf("descricao_fonte");
    var l = arr(A.dados).filter(function (x) { return x[iS] === sigla; })[0];
    if (!l || !(num(l[iH], NaN) > 0)) return { ok: false, chave: "altura." + sigla, motivo: "a tabela de alturas (" + A.fonte.doc + ") não tem a sigla " + sigla };
    var conf = arr(A.conferencias).filter(function (c) { return c.sigla === sigla; });
    return { ok: true, valor: num(l[iH], 0) / CM, ponto: l[iP], descricao: l[iD], fonte: { doc: A.fonte.doc, pagina: A.fonte.pagina, tabela: A.fonte.tabela, tipo: A.fonte.tipo },
             conferencias: conf.map(function (c) { return c.com + (c.concorda ? " — concorda" : " — difere (" + c.valor_cm + " cm)"); }) };
  }

  /* altura do ponto de ESGOTO (boca da espera, m acima do piso acabado) pela chave de alturas-pontos.json › esgoto — com a fonte (fabricante) e a faixa aceitável;
     sem a linha, pendência (nunca valor inventado). 11/12/2026: a espera da máquina de lavar roupa (padrão 1,00 m; 0,90 a 1,20 m — manuais Brastemp e Electrolux). */
  function alturaEsgoto(chave) {
    var D = DADOS(), A = D && D.alturas, l = A ? arr(A.esgoto).filter(function (x) { return x.chave === chave; })[0] : null;
    if (!l || !(num(l.padrao_cm, NaN) > 0) || !l.fonte || !l.fonte.doc) return { ok: false, chave: chave, motivo: "a altura do ponto de esgoto (" + chave + ") não está na tabela de alturas (js/hidkitdados.js)" };
    var f = arr(l.faixa_cm);
    return { ok: true, valor: num(l.padrao_cm, 0) / CM, minimo: f.length === 2 ? num(f[0], 0) / CM : null, maximo: f.length === 2 ? num(f[1], 0) / CM : null, ponto: l.ponto, descricao: l.descricao,
             fonte: { doc: l.fonte.doc, pagina: l.fonte.pagina, tabela: l.chave, tipo: l.fonte.tipo, url: l.fonte.url } };
  }

  /* ALTURA PADRÃO DE INSTALAÇÃO (colocação, 19/10/2026): a cota da ORIGEM da família acima do piso acabado, quando ela entra
     no modelo. Os números ficam em dados-fonte/hidro/kits/alturas-instalacao.json (sigla da tabela da Tigre, altura de catálogo
     ou referência de mercado, sempre com a fonte). Devolve { ok, valor (m), piso, origem, fonte, texto }; { ok:false, motivo }
     quando a família é sem padrão (de teto, de boia…) e { ok:false, semFicha:true } quando ela não está na tabela. */
  function alturaInstalacao(famId, nomeTipo) {
    var D = DADOS(), I = D && D.instalacao, F = I && I.familias ? I.familias[famId] : null;
    if (!F) return { ok: false, semFicha: true, motivo: "família " + txt(famId) + " sem altura padrão de instalação" };
    if (F.piso) return { ok: true, valor: 0, piso: true, origem: "piso", texto: txt(F.piso), fonte: null };
    var rs = arr(F.regras), r = null, i;
    for (i = 0; i < rs.length && !r; i++) { if (!rs[i].tipo || new RegExp(rs[i].tipo, "i").test(txt(nomeTipo))) r = rs[i]; }
    if (!r) return { ok: false, semFicha: true, motivo: "o produto " + txt(nomeTipo) + " não tem regra de altura padrão (" + txt(famId) + ")" };
    if (r.sem_padrao) return { ok: false, motivo: r.sem_padrao };
    if (r.sigla) {
      var a = altura(r.sigla);
      return a.ok ? { ok: true, valor: a.valor, piso: false, origem: txt(F.origem), sigla: r.sigla, fonte: a.fonte, texto: a.descricao + " — " + a.fonte.doc.split(",")[0] + ", p." + a.fonte.pagina } : { ok: false, motivo: a.motivo };
    }
    var f = r.bancada ? ((I.bancadas || {})[r.bancada] || {}).fonte : r.fonte, h = r.bancada ? ((I.bancadas || {})[r.bancada] || {}).altura_cm : r.altura_cm;
    if (!(h > 0) || !f) return { ok: false, motivo: "regra de altura sem número ou sem fonte (" + txt(famId) + ")" };
    return { ok: true, valor: h / CM, piso: false, origem: txt(F.origem), fonte: f, texto: f.doc.split(":")[0] + (f.tipo === "referencia_de_mercado" ? " (referência de mercado)" : "") };
  }

  /* a linha da Tabela 3 da NBR 8160 (es.aparelhos) do aparelho: o mictório depende do TIPO DE DESCARGA da instância
     (válvula, caixa, automática, calha; padrão declarado = válvula); os demais usam o próprio nome */
  /* BANCADA (kit porCuba): o tipo de APARELHO da norma (tabelas de DN/UHC, caixa de gordura, caixa sifonada) — a bancada de
     cozinha é pia de cozinha e a de banheiro é lavatório (o kit declara `aparelhoNorma`). Sem isto o Traçar automaticamente
     via "bancada_cozinha": sem caixa de gordura, DN padrão sem tabela e, com 2 cubas, os 4 pontos ficavam sem tubo. */
  function aparelhoNorma(tipo) { var k = tipo ? kits()[tipo] : null; return k && k.aparelhoNorma ? k.aparelhoNorma : tipo; }
  /* USO DO APARELHO (CASO B, 15/11/2026): a cuba/pia que a família chama de "pia de cozinha" mas está na LAVANDERIA / área de serviço
     (ou é a cuba/tanque de lavanderia) é TANQUE: NBR 8160 — só pia de COZINHA (e máquina de lavar louça) vai à caixa de gordura; tanque e
     máquina de lavar roupa vão ao ramal pelo sifão próprio ou à caixa sifonada. O Uso é editável (inst.Uso: "pia de cozinha" |
     "tanque / lavanderia" | "lavatório") e, se escrito, MANDA sobre a regra. Cuba em cozinha/gourmet continua pia de cozinha. */
  var USO_ROTULO = { pia_cozinha: "pia de cozinha", tanque: "tanque / lavanderia", lavatorio: "lavatório" };
  function semAc(s) { s = txt(s).toLowerCase(); return (s.normalize ? s.normalize("NFD").replace(/[̀-ͯ]/g, "") : s).replace(/[^a-z0-9]+/g, " ").trim(); }
  function usoDeTexto(v) {
    var t = " " + semAc(v) + " ";
    if (/ (tanque|lavanderia|lavander) /.test(t)) return "tanque";
    if (/ lavatorio /.test(t)) return "lavatorio";
    if (/ (pia|cozinha) /.test(t)) return "pia_cozinha";
    return null;
  }
  var RE_AMB_LAVANDERIA = / (lavanderia|lavander|area de servico|area servico|area serv|a servico|a serv|as|a s) /;
  function aparelhoDoElemento(f, tipoKit, nomeAmb) {
    var base = aparelhoNorma(tipoKit);
    if (!base || !USO_ROTULO[base]) return { aparelho: base, uso: base, origem: "kit" };
    var man = f && f.inst && f.inst.Uso != null && txt(f.inst.Uso) !== "" ? usoDeTexto(f.inst.Uso) : null;
    if (man) return { aparelho: man, uso: man, origem: "manual" };
    if (base === "pia_cozinha") {
      var nomeF = " " + semAc((f && f.famId) + " " + (f && f.tipoId)) + " ";
      if (RE_AMB_LAVANDERIA.test(" " + semAc(nomeAmb) + " ")) return { aparelho: "tanque", uso: "tanque", origem: "ambiente lavanderia/área de serviço" };
      if (/ (tanque|lavanderia|lavander) /.test(nomeF)) return { aparelho: "tanque", uso: "tanque", origem: "família de tanque/cuba de lavanderia" };
    }
    return { aparelho: base, uso: base, origem: "kit" };
  }
  function aparelhoEsDe(tipo, inst) {
    if (tipo !== "mictorio") return null;
    var HEk = dep("HidES", "./hides.js"), md = HEk && HEk.mictorioDe ? HEk.mictorioDe(inst || {}) : null;
    return md ? md.aparelho : null;
  }

  /* --------------------------------------------------- GEOMETRIA DO APARELHO */
  function famDe(estado, id) { return arr(estado && estado.familias).filter(function (f) { return String(f.id) === String(id); })[0] || null; }
  /* perf 15/11/2026: a avaliação da família (gera as malhas) é a mesma para o mesmo (família, tipo, instância): o traçado a pedia dezenas de vezes por aparelho
     (membros/pisoDe de cada ambiente). Memória curta ligada à FUNÇÃO avaliarFam (cada Traçar cria a sua) e que se esvazia após 60 s parada — editar a família
     entre dois cliques nunca enxerga a conta velha. */
  var AVC = { fn: null, m: null, t: 0 };
  function avaliar(avaliarFam, fi) {
    try {
      if (typeof avaliarFam !== "function") return null;
      var agora = Date.now();
      if (AVC.fn !== avaliarFam || !AVC.m || agora - AVC.t > 60000) { AVC.fn = avaliarFam; AVC.m = {}; }
      AVC.t = agora;
      var k = String(fi.famId) + "|" + String(fi.tipoId) + "|" + JSON.stringify(fi.inst === undefined ? null : fi.inst);
      if (Object.prototype.hasOwnProperty.call(AVC.m, k)) return AVC.m[k];
      return (AVC.m[k] = avaliarFam(fi.famId, fi.tipoId, fi.inst));
    } catch (e) { return null; }
  }
  function conectores(avaliarFam, fi, pose) {
    var av = avaliar(avaliarFam, fi); if (!av) return [];
    var p = pose || fi;
    return BI().conectoresDe(av, { id: fi.id, x: p.x, y: p.y, z: p.z, rotY: p.rotY }).map(function (k) { k.cid = BI().cidDoPonto(k.id); return k; });
  }
  function porCid(cs, cid) { return cs.filter(function (k) { return k.cid === cid; })[0] || null; }
  function porSis(cs, s) { return cs.filter(function (k) { return k.sistema === s; })[0] || null; }
  /* do local da família para o mundo (o mesmo giro do biminst/three) */
  function mundo(p, lx, ly, lz) { var c = Math.cos(num(p.rotY, 0)), s = Math.sin(num(p.rotY, 0)); return { x: r4(num(p.x, 0) + lx * c + lz * s), y: r4(num(p.y, 0) + ly), z: r4(num(p.z, 0) - lx * s + lz * c) }; }
  /* a normal que ENTRA na parede, na pose (o Z local sai da parede) */
  function normalParede(p) { var c = Math.cos(num(p.rotY, 0)), s = Math.sin(num(p.rotY, 0)); return { x: r4(-s), z: r4(-c) }; }
  function tangente(n) { return { x: -n.z, z: n.x }; }
  function eixo(pt, n, e, y) { return { x: r4(pt.x + n.x * e), y: r4(y == null ? pt.y : y), z: r4(pt.z + n.z * e) }; }

  /* FRENTE H7 (21/10/2026): a face da parede ATRÁS da peça (no sentido da normal que entra na parede), na cota da peça —
     a distância da origem até ela, ou null (nenhuma parede perpendicular ao fundo, a até alcanceParedeCuba). */
  function ajustarParede(estado, avaliarFam, fi) {
    var av = avaliar(avaliarFam, fi), v = av && av.valores; if (!v || v.Distancia_parede == null) return null;
    var ins = fi.inst || {};
    if (ins.Distancia_parede != null && !ins.Distancia_parede_auto) return null;   /* o usuário pôs o valor à mão: fica */
    var n = normalParede(fi), o = { x: num(fi.x, 0), z: num(fi.z, 0) }, y = num(fi.y, 0), melhor = null, alc = geo(null, "alcanceParedeCuba");
    paredes(estado).forEach(function (w) {
      if (!(y >= w.base - EPS && y <= w.topo + EPS)) return;
      var dx = w.p2.x - w.p1.x, dz = w.p2.z - w.p1.z, L = Math.sqrt(dx * dx + dz * dz); if (L < EPS) return;
      var u = { x: dx / L, z: dz / L }, nw = { x: -u.z, z: u.x }, dn = n.x * nw.x + n.z * nw.z;
      if (Math.abs(dn) < geo(null, "paralelaCos")) return;   /* a parede tem de ficar de frente para o fundo da peça */
      var t = -((o.x - w.p1.x) * nw.x + (o.z - w.p1.z) * nw.z) / dn, face = t - (w.esp / 2) / Math.abs(dn);
      if (!(face > EPS && face <= alc)) return;
      var tl = (o.x + n.x * t - w.p1.x) * u.x + (o.z + n.z * t - w.p1.z) * u.z;
      if (tl < -EPS || tl > L + EPS) return;
      if (melhor == null || face < melhor) melhor = face;
    });
    if (melhor == null) return null;
    melhor = r4(melhor);
    if (Math.abs(melhor - num(v.Distancia_parede, 0)) < geo(null, "tolParedeCuba")) return null;   /* já está na parede */
    var f = copia(fi), inst = { Distancia_parede: melhor, Distancia_parede_auto: 1 };
    f.inst = Object.assign({}, ins, inst);
    return { fi: f, inst: inst, valor: melhor };
  }

  /* --------------------------------------------------- PISO / TETO
   * piso = a base do aparelho de piso (caixa y0 ≈ 0 na origem); senão a base da parede onde ele encosta; senão o
   * ambiente do BIM que o contém; senão a base do aparelho de piso mais perto. Sem nada: pendência. */
  function paredes(estado) {
    return arr(estado && estado.caixas).filter(function (c) { return c && c.tipo === "parede" && !c.shaft && !(c.faseDemolida && String(c.faseDemolida) !== "Nenhum"); })   /* B2b: a parede demolida não hospeda ponto */   /* N23: o fechamento do shaft não hospeda ponto nem é a parede do aparelho */.map(function (c) {
      var cs = Math.cos(num(c.rotY, 0)), sn = Math.sin(num(c.rotY, 0)), h = num(c.comprimento, 0) / 2, alt = num(c.altura, 0);
      return { id: c.id, c: c, p1: { x: c.cx - h * cs, z: c.cz + h * sn }, p2: { x: c.cx + h * cs, z: c.cz - h * sn }, esp: num(c.espessura, 0), base: c.cy - alt / 2, topo: c.cy + alt / 2 };
    });
  }
  function distSeg(p, a, b) { var dx = b.x - a.x, dz = b.z - a.z, L2 = dx * dx + dz * dz, t = L2 > 0 ? ((p.x - a.x) * dx + (p.z - a.z) * dz) / L2 : 0; t = Math.max(0, Math.min(1, t)); var qx = a.x + dx * t, qz = a.z + dz * t; return Math.sqrt((p.x - qx) * (p.x - qx) + (p.z - qz) * (p.z - qz)); }
  /* a parede em que o ponto encosta (face a ≤ meia espessura + tolerância), na faixa de cota dela */
  function paredeDe(estado, p, y) {
    var tol = geo(null, "tolFace"), melhor = null, dm = Infinity;
    /* ⚠ PRÉDIO (etapa 3): a parede do pavimento de baixo termina na cota em que a de cima começa — com a mesma planta as
       duas "encostavam" no ponto. A cota decide: vale a parede que CONTÉM y no intervalo [base, topo); a tolerância só
       desempata quando nenhuma contém */
    var fora0 = 2;   // hid:ok 0 = contém, 1 = só pela tolerância
    paredes(estado).forEach(function (w) {
      var d = distSeg(p, w.p1, w.p2) - w.esp / 2; if (!(Math.abs(d) <= tol + EPS)) return;
      if (y != null && !(y >= w.base - tol && y <= w.topo + tol)) return;
      var fora = y == null || (y >= w.base - EPS && y < w.topo - EPS) ? 0 : 1;
      if (fora < fora0 || (fora === fora0 && Math.abs(d) < dm)) { fora0 = fora; dm = Math.abs(d); melhor = w; }
    });
    return melhor;
  }
  function dentroPoli(p, pts) { var dentro = false; for (var i = 0, j = pts.length - 1; i < pts.length; j = i++) { var a = pts[i], b = pts[j]; if (((a.z > p.z) !== (b.z > p.z)) && (p.x < (b.x - a.x) * (p.z - a.z) / (b.z - a.z) + a.x)) dentro = !dentro; } return dentro; }
  /* ⚠ PAVIMENTO (27/11/2026 — caderno HID-R00 do Rogério: o banheiro do PAV. SUPERIOR saiu como "HALL/ENTRADA", o cômodo do TÉRREO logo abaixo): com
     cômodos empilhados, o contorno em planta não basta. Entre os que contêm o ponto, vale o do pavimento da peça — a maior base de ambiente que
     não passa da altura dela (o chuveiro a 5,62 m é do nível 3,42, não do 0,30). Ponto sem altura, ou nenhum com base abaixo: o primeiro, como antes. */
  var TOL_BASE_AMB = 0.05;   // hid:ok 5 cm: a origem da louça de piso fica na cota do piso (geometria, não norma)
  /* ⚠ O EPS NA COMPARAÇÃO NÃO É ENFEITE (23/12/2026): na casa com o piso 60 cm abaixo do nível do ambiente, a louça vem a -0,6000000000000002 e
     caía "fora" do cômodo por 2e-16, enquanto o chuveiro (que o kit sobe a 1,60 m) ficava "dentro": o cômodo se partia em dois e o Traçar de novo
     deixava o chuveiro sem água fria e o ralo sem ramal, sem acusar nada. */
  var TOL_ABAIXO_AMB = 0.6;  // hid:ok 60 cm abaixo do piso: ralo, caixa sifonada e tubo de esgoto sob o piso são do cômodo (a mesma faixa de corte do piso das pranchas)
  function ambienteNoPonto(estado, p) {
    var L = arr(estado && estado.ambientes).filter(function (a) { return a && a.calc && arr(a.calc.contorno).length >= 3 && dentroPoli(p, a.calc.contorno); });   // hid:ok polígono tem 3+ vértices
    if (!L.length || !p || p.y == null || !isFinite(+p.y)) return L[0] || null;
    /* a peça na FAIXA do cômodo (base → topo: o térreo de 0,30 a 3,10 m não pega a bacia do superior a 3,42 m); entre os que servem, o de base
       mais alta. Nenhum serve: nenhum cômodo (a peça do superior não vira do térreo) */
    var y = +p.y, best = null;
    L.forEach(function (a) {
      var b = num(a.calc.base, 0), t = num(a.calc.topo, Infinity);
      if (y < b - TOL_ABAIXO_AMB - EPS || y >= t + TOL_BASE_AMB) return;
      if (!best || b > num(best.calc.base, 0)) best = a;
    });
    return best;
  }
  /* B2 (05/11/2026, Casa 487): o aparelho encostado com a ORIGEM NA FACE DA PAREDE (o chuveiro, a bancada, o ponto da máquina) cai na borda do
     contorno do ambiente — e o par-ímpar o punha "fora de um ambiente": o TA juntava a peça com os vizinhos à vista e o cômodo saía partido
     (o chuveiro do banheiro dos fundos num grupo sozinho, sem parede, "ponto de alimentação não informado"). Critério de projetista: a peça
     pertence ao cômodo para onde ela OLHA (a frente da família, a mesma do HidAmbiente.membros). Só vale quando a origem não está em nenhum
     ambiente — o aparelho que já está dentro continua onde está (R-C9: o ponto serve o cômodo do lado de dentro). */
  function ambienteDe(estado, p) {
    var a = ambienteNoPonto(estado, p);
    if (a || !p || p.famId == null || !tipoDaFamilia(p.famId, p.tipoId)) return a;   /* só o APARELHO (ralo, caixa e peça de esgoto: o ponto exato) */
    var r = num(p.rotY, 0), o = geo(null, "sondaFrente");
    var q = { x: num(p.x, 0) + o * Math.sin(r), z: num(p.z, 0) + o * Math.cos(r), y: p.y };
    /* ⚠ 3º recurso (16/12/2026, sobrado de referência): o shaft que o Traçar anterior pôs no banheiro de cima entrou no contorno do ambiente
       (o ambiente é delimitado na face das paredes, e o shaft é parede) e a bacia ficou 1 cm "fora" da suíte — o cômodo se partiu em dois
       (a bacia num, lavatório e chuveiro no outro), o da bacia não fechou e o "mantive o anterior" segurou o tubo de queda velho por baixo do
       novo. Fora de todo ambiente, a peça é do cômodo cujo contorno está a até bordaAmbiente da frente dela (ou da origem). */
    return ambienteNoPonto(estado, q) || ambientePerto(estado, q, geo(null, "bordaAmbiente")) || ambientePerto(estado, p, geo(null, "bordaAmbiente"));
  }
  function ambientePerto(estado, p, tol) {
    var y = p && p.y != null && isFinite(+p.y) ? +p.y : null, best = null, bd = Infinity;
    arr(estado && estado.ambientes).forEach(function (a) {
      var C = a && a.calc ? arr(a.calc.contorno) : []; if (C.length < 3) return;   // hid:ok polígono tem 3+ vértices
      if (y != null) { var b = num(a.calc.base, 0), t = num(a.calc.topo, Infinity); if (y < b - TOL_ABAIXO_AMB - EPS || y >= t + TOL_BASE_AMB) return; }
      for (var i = 0; i < C.length; i++) { var d = distSegXZ(p, C[i], C[(i + 1) % C.length]); if (d < bd) { bd = d; best = a; } }
    });
    return bd <= tol ? best : null;
  }
  function distSegXZ(p, a, b) {
    var vx = b.x - a.x, vz = b.z - a.z, L2 = vx * vx + vz * vz, t = L2 ? ((num(p.x, 0) - a.x) * vx + (num(p.z, 0) - a.z) * vz) / L2 : 0;
    t = Math.max(0, Math.min(1, t)); var dx = num(p.x, 0) - (a.x + t * vx), dz = num(p.z, 0) - (a.z + t * vz); return Math.sqrt(dx * dx + dz * dz);
  }
  /* aparelho DE PISO = o corpo começa exatamente na origem (bacia, lavatório de coluna, tanque); o chuveiro e a torneira
     têm o corpo abaixo da origem (haste, canopla) e não servem de piso */
  var TOL_PISO = 0.001;   // hid:ok 1 mm
  /* ⚠ a peça que a colocação SOBE (mictório, torneira, válvula…) tem a origem acima do piso: não marca o piso */
  function aoPiso(av, f) {
    if (f) { var h = alturaInstalacao(f.famId, nomeDoTipo(f)); if (h.ok && !h.piso) return false; }
    return !!(av && av.caixa && isFinite(av.caixa.y0) && Math.abs(av.caixa.y0) <= TOL_PISO);
  }
  function nomeDoTipo(f) { var t = tipoFam(f.famId, null, f.tipoId); return t ? t.nome : ""; }
  function d2(a, b) { var dx = num(a.x, 0) - num(b.x, 0), dz = num(a.z, 0) - num(b.z, 0); return Math.sqrt(dx * dx + dz * dz); }
  function pisoDe(estado, avaliarFam, fi, ponto) {
    var av = avaliar(avaliarFam, fi);
    if (aoPiso(av, fi)) return { ok: true, y: r4(num(fi.y, 0)), origem: "base do próprio aparelho (de piso)" };
    var amb = ambienteDe(estado, fi);
    var yF = num(fi.y, 0);
    /* o aparelho de piso mais perto (o chão de verdade); com `amb0`, só os do MESMO ambiente */
    function vizinhoDePiso(amb0) {
      return arr(estado && estado.familias).filter(function (f) { var yv = num(f.y, 0); return f.id !== fi.id && aoPiso(avaliar(avaliarFam, f), f) && yv <= yF + EPS && yF - yv < geo(null, "peDireito") && (!amb0 || ambienteDe(estado, f) === amb0); })
        .sort(function (a, b) { return d2(a, fi) - d2(b, fi); })[0];
    }
    /* B2 (06/11/2026): com o chuveiro/a bancada agora DENTRO do ambiente (ambienteDe olha para onde a peça olha), a base do ambiente
       (cota do pavimento) passava na frente do chão que a louça de piso do MESMO cômodo mostra — a casa sobre terreno rebaixado
       (paredes e louças a -0,60 m, ambiente a 0) punha o ralo do box 60 cm acima do piso e a bacia ficava "sem caminho livre". O chão
       da louça de piso do cômodo vale primeiro; sem ela, a base do ambiente, como era. */
    if (amb) {
      var vA = vizinhoDePiso(amb);
      if (vA) return { ok: true, y: r4(num(vA.y, 0)), origem: "base do aparelho de piso " + vA.id + " (mesmo ambiente)" };
    }
    if (amb && isFinite(num(amb.calc.base, NaN))) return { ok: true, y: r4(num(amb.calc.base, 0)), origem: "base do ambiente " + (amb.nome || amb.id) };
    var w = ponto ? paredeDe(estado, ponto, num(fi.y, null)) : null;   /* a cota do aparelho escolhe o pavimento (prédio) */
    if (w) return { ok: true, y: r4(w.base), origem: "base da parede " + w.id };
    var viz = vizinhoDePiso(null);
    if (viz && d2(viz, fi) <= geo(null, "raioAmbiente")) return { ok: true, y: r4(num(viz.y, 0)), origem: "base do aparelho de piso " + viz.id + " (mesmo ambiente)" };
    return { ok: false, motivo: "não achei o piso do aparelho " + fi.id + " (sem parede, ambiente ou louça de piso perto)" };
  }
  GEO_KIT.raioAmbiente = 4.0;   // hid:ok raio para achar o piso por um aparelho vizinho (m)
  /* B3 (06/11/2026, conexões mínimas): os aparelhos VIZINHOS do mesmo cômodo — até raioAmbiente e sem parede entre os dois (a linha de um
     ao outro não atravessa o eixo de nenhuma parede). A espera do chuveiro vira para o lado deles, que é por onde o ramal chega; com o
     banheiro do lado (atrás da divisória) contando, a espera virava para a divisória e a subida do chuveiro ficava ENTRE o ramal e a
     espera: o ramal desviava 5 cm para o fundo da parede no cômodo inteiro (dois tocos de 5 cm; CASA, PRÉDIO). */
  function vizinhosDe(estado, fi) {
    if (!fi) return [];
    var ws = paredes(estado);
    function corta(a, b) { return ws.some(function (w) { var ux = b.x - a.x, uz = b.z - a.z, vx = w.p2.x - w.p1.x, vz = w.p2.z - w.p1.z, den = ux * vz - uz * vx; if (Math.abs(den) < 1e-9) return false; var wx = w.p1.x - a.x, wz = w.p1.z - a.z, t = (wx * vz - wz * vx) / den, u = (wx * uz - wz * ux) / den; return t > 1e-6 && t < 1 - 1e-6 && u > 1e-6 && u < 1 - 1e-6; }); }   // hid:ok tolerância numérica
    /* o pavimento pela base das paredes que existem na cota da origem (o chuveiro tem a origem no piso ou a 2,20 m: a cota sozinha não diz) */
    function nivel(y) { var b = null; ws.forEach(function (w) { if (w.base <= y + 1e-6 && w.topo > y + 1e-6 && (b == null || w.base > b)) b = w.base; }); return b; }   // hid:ok tolerância numérica
    var p0 = { x: num(fi.x, 0), z: num(fi.z, 0) }, n0 = nivel(num(fi.y, 0));
    function mesmoPiso(x) { var n1 = nivel(num(x.y, 0)); return n0 != null && n1 != null ? Math.abs(n0 - n1) < 0.01 : Math.abs(num(x.y, 0) - num(fi.y, 0)) <= geo(null, "peDireito") / 2; }   // hid:ok 1 cm: a mesma base de parede
    return arr(estado.familias).filter(function (x) { if (!x || x.id === fi.id || !tipoDaFamilia(x.famId, x.tipoId)) return false; var q = { x: num(x.x, 0), z: num(x.z, 0) }; return d2(q, p0) <= GEO_KIT.raioAmbiente && mesmoPiso(x) && !corta(p0, q); }).map(function (x) { return { x: num(x.x, 0), z: num(x.z, 0) }; });
  }
  /* teto do ponto de espera: o fundo da laje logo acima; sem laje, o topo da parede; sem nada, o pé-direito do traçado */
  /* a face de baixo do telhado do estado (BimTelhado: as águas calculadas) no ponto (x, z): { y, id } ou null */
  function telhadoEm(estado, x, z) {
    var melhor = null;
    arr(estado && estado.telhados).forEach(function (t) {
      arr(t && t.aguasCalc).forEach(function (ag) {
        if (!ag || !ag.plano) return;
        var dentro = arr(ag.pecas).some(function (pc) {
          var pg = arr(pc.pts), d = false;
          for (var i = 0, j = pg.length - 1; i < pg.length; j = i++) { var a = pg[i], b = pg[j]; if (((a.z > z) !== (b.z > z)) && (x < (b.x - a.x) * (z - a.z) / (b.z - a.z) + a.x)) d = !d; }
          return d;
        });
        if (!dentro) return;
        var y = num(ag.plano.a, 0) + num(ag.plano.bx, 0) * x + num(ag.plano.bz, 0) * z;
        if (!melhor || y < melhor.y) melhor = { y: y, id: String(t.id) };
      });
    });
    return melhor;
  }
  /* a cota do forro (base + deslocamento) que cobre o ponto (x, z): { y, id } ou null */
  function forroEm(estado, x, z) {
    var melhor = null;
    arr(estado && estado.forros).forEach(function (f) {
      var pg = arr(f && f.contorno), d = false;
      for (var i = 0, j = pg.length - 1; i < pg.length; j = i++) { var a = pg[i], b = pg[j]; if (((a.z > z) !== (b.z > z)) && (x < (b.x - a.x) * (z - a.z) / (b.z - a.z) + a.x)) d = !d; }
      if (!d) return;
      var y = num(f.base, 0) + num(f.deslocNivel, 0);
      if (y > 0 && (!melhor || y < melhor.y)) melhor = { y: y, id: String(f.id) };
    });
    return melhor;
  }
  function tetoDe(estado, p, piso) {
    var lajes = arr(estado && estado.caixas).filter(function (c) { return c && c.tipo === "laje" && !(c.faseDemolida && String(c.faseDemolida) !== "Nenhum"); }), melhor = null;   /* B2b: laje demolida não é teto */
    lajes.forEach(function (c) {
      var cs = Math.cos(num(c.rotY, 0)), sn = Math.sin(num(c.rotY, 0)), h = num(c.comprimento, 0) / 2, hw = num(c.espessura, 0) / 2, xs = [], zs = [];
      [[-h, -hw], [h, -hw], [h, hw], [-h, hw]].forEach(function (q) { xs.push(c.cx + q[0] * cs + q[1] * sn); zs.push(c.cz - q[0] * sn + q[1] * cs); });
      var fundo = c.cy - num(c.altura, 0) / 2;
      if (p.x >= Math.min.apply(null, xs) - EPS && p.x <= Math.max.apply(null, xs) + EPS && p.z >= Math.min.apply(null, zs) - EPS && p.z <= Math.max.apply(null, zs) + EPS &&
          fundo > piso + geo(null, "peDireito") / 2 && (!melhor || fundo < melhor.y)) melhor = { y: fundo, origem: "fundo da laje " + c.id };
    });
    /* 27/10/2026 (Casa 487, "nada sobre o telhado"): o ponto coberto por TELHADO (a face de baixo da água do telhado sobre ele) não tem teto
       acima disso: o teto vira a face de baixo dele menos a folga — antes o teto era o topo da platibanda (4,47 m) e a espera da água ficava
       POR CIMA da telha (a 3,8 m). A laje abaixo do telhado continua mandando (é mais baixa). */
    var tel = telhadoEm(estado, p.x, p.z), yTel = tel ? r4(tel.y - geo(null, "folgaTelhado")) : null;
    /* o ponto coberto por telhado E por forro (drywall/gesso): o forro é o teto do cômodo e o tubo corre acima dele, no entreforro, abaixo da telha —
       a espera termina na cota do forro (assim o barrilete cabe sob a cobertura mesmo onde ela desce até o beiral) */
    var fo = null;
    if (tel) [[0, 0], [0.3, 0], [-0.3, 0], [0, 0.3], [0, -0.3]].forEach(function (o) { if (!fo) fo = forroEm(estado, p.x + o[0], p.z + o[1]); });   // hid:ok a espera fica na espessura da parede, junto do forro: sonda 30 cm ao redor
    if (fo && fo.y > piso + EPS && fo.y < yTel) { tel = { y: fo.y + geo(null, "folgaTelhado"), id: tel.id, forro: fo.id }; yTel = fo.y; }
    var rTel = tel && yTel > piso + EPS ? { y: yTel, origem: tel.forro ? "forro " + tel.forro + " (" + f2(yTel) + " m), abaixo do telhado " + tel.id + " — o tubo corre no entreforro, abaixo da cobertura" : "face de baixo do telhado " + tel.id + " (" + f2(tel.y) + " m) menos " + f2(geo(null, "folgaTelhado")) + " m — o tubo corre abaixo da cobertura" } : null;
    if (melhor) return rTel && rTel.y < melhor.y ? rTel : melhor;
    var w = paredeDe(estado, p, piso + geo(null, "peDireito") / 2);   /* a parede DESTE pavimento (prédio) */
    var rPar = w && w.topo > piso + EPS ? { y: w.topo, origem: "topo da parede " + w.id } : null;
    if (rTel && rPar) return rTel.y < rPar.y ? rTel : rPar;
    if (rTel || rPar) return rTel || rPar;
    return { y: piso + geo(null, "peDireito"), origem: "pé-direito assumido de " + f2(geo(null, "peDireito")) + " m (sem laje nem parede no modelo — informe o do projeto)", assumido: true };
  }

  /* --------------------------------------------------- NORMA (DN) */
  function dnEsgoto(ctx, aparelho, conector, pend) {
    var c = ctx.consulta("es.aparelhos", { aparelho: aparelho }, "dn_min", "kit: " + aparelho);
    if (c.ok) return { dn: num(c.valor, 0), fonte: c.fonte };
    if (conector && conector.dn > 0) return { dn: conector.dn, fonte: { doc: "conector da família (catálogo)" } };
    pend.push({ chave: "es.aparelhos[" + aparelho + "].dn_min", motivo: "DN do ramal de descarga de " + aparelho + " sem tabela nem DN no conector", elementos: [] });
    return null;
  }
  /* DN do sub-ramal de água: tabela da norma (af.aparelhos.dn_min / af.aparelhos); sem ela, o DN do conector; sem nada,
     o padrão do material COM pendência (o dimensionamento acerta) */
  function dnAgua(ctx, aparelho, conector, pend) {
    /* B3 (06/11/2026): fora das tabelas da 1998 (a ducha higiênica) — o DN do fabricante (Tigre, Manual Técnico 2025 p.67, secundária);
       consulta muda antes (a que falha no contexto vira pendência mesmo quando a tabela do fabricante responde) */
    var Nk = dep("HidNormas"), muda = function (k) { return Nk && Nk.consulta ? Nk.consulta(k, { aparelho: aparelho }, "dn_min") : { ok: false }; };
    if (Nk && Nk.consulta && !muda("af.aparelhos.dn_min").ok && !muda("af.aparelhos").ok && muda("af.aparelhos.dn_min_fabricante").ok) { var cf = ctx.consulta("af.aparelhos.dn_min_fabricante", { aparelho: aparelho }, "dn_min", "kit: " + aparelho); if (cf.ok) return num(cf.valor, 0); }
    var c = ctx.consulta("af.aparelhos.dn_min", { aparelho: aparelho }, "dn_min", "kit: " + aparelho);
    if (!c.ok) c = ctx.consulta("af.aparelhos", { aparelho: aparelho }, "dn_min", "kit: " + aparelho);
    if (c.ok) return num(c.valor, 0);
    if (conector && conector.dn > 0) return conector.dn;
    pend.push({ chave: "af.aparelhos.dn_min[" + aparelho + "]", motivo: "DN do sub-ramal de " + aparelho + " sem tabela nem DN no ponto: usado o padrão do PVC soldável — rode o dimensionamento", elementos: [] });
    return BI().MATERIAIS.pvc_soldavel.dn;
  }
  /* DN do tubo soldável que recebe a bitola da válvula (rosca do catálogo → DE soldável pela tabela da NBR 5648 do biminst) */
  function deDaBitola(bitola) {
    var R = (BI().BITOLA_REF || {}).pvc_soldavel || {}, ach = null;
    Object.keys(R).forEach(function (de) { if (R[de] === bitola) ach = num(de, null); });
    return ach;
  }
  function bitolaDoTipo(tipo) {
    var C = CAT(), v = (tipo && tipo.valores) || {};
    var it = C && C.porCodigo && v.Fabricante && v.Codigo ? C.porCodigo(v.Fabricante, v.Codigo) : null;
    if (it && it.dados && it.dados.bitola_pol) return { bitola: String(it.dados.bitola_pol), fonte: v.Fabricante + " " + v.Codigo + (it.pagina ? " (p." + it.pagina + ")" : "") };
    var m = /\((\d+(?:\s\d\/\d)?|\d\/\d)\s*pol\)/i.exec(txt(tipo && tipo.nome));
    return m ? { bitola: m[1], fonte: "nome do produto no catálogo (" + txt(tipo.nome) + ")" } : null;
  }
  function tipoFam(famId, regex, tipoId) {
    var f = HF() && HF().porId ? HF().porId(famId) : null; if (!f) return null;
    if (tipoId != null) return arr(f.tipos).filter(function (x) { return x.id === tipoId; })[0] || null;
    var t = regex ? arr(f.tipos).filter(function (x) { return regex.test(txt(x.nome)); })[0] : null;
    return t || arr(f.tipos)[0] || null;
  }

  /* --------------------------------------------------- OPS (com as marcas do kit) */
  function Construtor(fi, tipo, ass, sufCuba) {
    var ops = [], pref = "k" + fi.id + "-" + (sufCuba ? "c" + String(sufCuba).replace(/\W/g, "") + "-" : "");
    function marca(o, parte) { o.kit = String(fi.id); o.kitParte = parte; o.kitAss = ass; o.kitTipo = tipo; var Kv = kits()[tipo]; if (Kv && Kv.versao != null) o.kitVer = Kv.versao; return o; }
    return {
      ops: ops, pref: pref,
      trecho: function (suf, sis, mat, dn, p1, p2, parte, extra) {
        var o = { op: "trecho", id: pref + suf, sistema: sis, material: mat, dn: dn, p1: { x: r4(p1.x), y: r4(p1.y), z: r4(p1.z) }, p2: { x: r4(p2.x), y: r4(p2.y), z: r4(p2.z) } };
        Object.keys(extra || {}).forEach(function (k) { o[k] = extra[k]; });
        ops.push(marca(o, parte)); return o;
      },
      familia: function (suf, famId, tipoId, p, rotY, parte) { var o = { op: "familia", id: pref + suf, famId: famId, tipoId: tipoId, x: r4(p.x), y: r4(p.y), z: r4(p.z), rotY: r4(num(rotY, 0)), inst: {} }; ops.push(marca(o, parte)); return o; },
      acessorio: function (suf, famId, tipoId, trecho, p, parte) { var o = { op: "acessorio", id: pref + suf, famId: famId, tipoId: tipoId, trecho: trecho.id, novoId: trecho.id + "b", x: r4(p.x), y: r4(p.y), z: r4(p.z), comprimento: BI().ACESSORIO_PADRAO }; ops.push(marca(o, parte)); return o; },
      peca: function (suf, peca, p, parte) { var o = { op: "peca", id: pref + suf, peca: peca, sistema: "esgoto", x: r4(p.x), y: r4(p.y), z: r4(p.z) }; ops.push(marca(o, parte)); return o; },
      instancia: function (y, parte) { var o = { op: "instancia", id: fi.id, y: r4(y) }; ops.push(marca(o, parte)); return o; },
      /* FRENTE H7: parâmetro de instância que o kit acerta (a distância da cuba à parede medida no modelo) */
      parametros: function (inst, parte) { var o = { op: "instancia", id: fi.id, inst: inst }; ops.push(marca(o, parte)); return o; }
    };
  }
  /* FRENTE B (19/10/2026, D-01): o giro do registro posto no trecho `t` (eixo = p1→p2 dele, o mesmo do BimInst) para a frente
     apontar para `frente` (para dentro do cômodo); 0 sem o BimInstColocar */
  function giroDentro(t, frente) {
    var C = dep("BimInstColocar", "./biminstcolocar.js"); if (!C || !C.giroPara || !t) return 0;
    return C.giroPara({ x: t.p2.x - t.p1.x, y: t.p2.y - t.p1.y, z: t.p2.z - t.p1.z }, frente);
  }
  /* assinatura da pose: o que, mudando, refaz o kit */
  function assinatura(fi, y) {
    var a = [fi.famId, fi.tipoId, r4(num(fi.x, 0)), r4(y != null ? y : num(fi.y, 0)), r4(num(fi.z, 0)), r4(num(fi.rotY, 0))].join("|");
    /* BANCADA (kit porCuba, js/marmoraria.js): a cuba e a torneira mudam pelos parâmetros da instância — eles entram na assinatura
       (mudou a cuba, a posição, o comprimento ou a torneira → o kit se refaz e os pontos acompanham) */
    var K0 = kits()[tipoDaFamilia(fi.famId, fi.tipoId)];
    if (K0 && K0.porCuba) { var ins = fi.inst || {}, ks = Object.keys(ins).filter(function (k) { return k.charAt(0) !== "$"; }).sort(); a += "|" + ks.map(function (k) { return k + "=" + txt(ins[k]); }).join(";"); }
    return a;
  }

  /* ESPERA DE ÁGUA: toco do ponto (face) ao eixo embutido e o tubo embutido subindo/descendo até a cota do ramal.
     É PROVISÓRIA (kitParte "espera"): o "Ligar ambiente" a troca pelo traçado completo do ambiente. */
  function esperaAgua(K, suf, ponto, n, e, yRamal, dn, sis, mat) {
    if (!n) return null;
    var A = eixo(ponto, n, e);
    sis = sis || "agua_fria"; mat = mat || "pvc_soldavel";
    /* FRENTE B (19/10/2026, D-04): no sentido da água — da cota do ramal (a ponta aberta, p1) ao eixo embutido e dele ao ponto */
    var v = Math.abs(yRamal - ponto.y) > geo(null, "margemNo") ? K.trecho(suf + "-v", sis, mat, dn, eixo(ponto, n, e, yRamal), A, "espera", { continua: "p1" }) : null;
    K.trecho(suf + "-t", sis, mat, dn, A, ponto, "espera");
    return v;
  }
  /* ESPERA DE ESGOTO: saída de piso desce até o ramal sob o piso; saída de parede vai ao eixo embutido e desce. Provisória. */
  function esperaEsgoto(K, suf, ponto, n, e, piso, dn) {
    var yFim = r4(piso - geo(null, "alturaEnchimento") / 2), mat = "pvc_esgoto";
    if (n) {
      /* o toco de parede já sai com a declividade mínima do DN (biminst + HidNormas): nada nasce com aviso de inclinação */
      var A = eixo(ponto, n, e), i = BI().declMinDn("esgoto", dn) / 100, yA = Math.floor((ponto.y - i * e) * CASAS - EPS) / CASAS;
      K.trecho(suf + "-t", "esgoto", mat, dn, ponto, { x: A.x, y: yA, z: A.z }, "espera");
      return K.trecho(suf + "-v", "esgoto", mat, dn, { x: A.x, y: yA, z: A.z }, eixo(ponto, n, e, yFim), "espera", { continua: "p2" });
    }
    return K.trecho(suf + "-v", "esgoto", mat, dn, ponto, { x: ponto.x, y: yFim, z: ponto.z }, "espera", { continua: "p2" });
  }

  /* ======================================================= GERAR O KIT */
  function gerar(e) {
    e = e || {};
    var estado = e.estado || {}, avaliarFam = e.avaliarFam, par = e.parametros || {}, fi = famDe(estado, e.famInst);
    var out = { ok: false, tipo: null, famInst: e.famInst, ops: [], avisos: [], pendencias: [], decisoes: [], fontes: [], materiais: [], assinatura: null };
    function pend(chave, motivo, acao) { out.pendencias.push({ chave: chave, motivo: motivo, texto: motivo, elementos: [String(e.famInst)], acao: acao || null }); }
    function aviso(t, acao) { out.avisos.push({ texto: t, elementos: [String(e.famInst)], acao: acao || null }); }
    function decide(id, extra) { out.decisoes.push({ id: id, texto: decisaoTxt(id) + (extra ? " " + extra : "") }); }
    function fonteAlt(a) { if (a && a.ok && !out.fontes.some(function (f) { return f.doc === a.fonte.doc; })) out.fontes.push(a.fonte); }
    if (!fi) { pend("kit.aparelho", "aparelho " + e.famInst + " não está no modelo"); return out; }
    var tipo = e.tipo || tipoDaFamilia(fi.famId, fi.tipoId), K0 = kits()[tipo];
    out.tipo = tipo;
    if (!K0) { pend("kit.tipo", "a família " + fi.famId + " não tem kit (não é aparelho sanitário conhecido)"); return out; }
    if (K0.semFicha) { pend(K0.semFicha, "sem ficha/família para o kit de " + K0.nome); return out; }
    /* BANCADA (porCuba): um kit por cuba — os conectores "esgoto", "af", "aq" (cuba 1) e "esgoto_2", "af_2", "aq_2" (cuba 2) */
    if (K0.porCuba && e.cuba == null) return gerarPorCuba(e, fi, tipo, out);
    var ctx = NN().contexto(), cs = conectores(avaliarFam, fi);
    /* FRENTE H7 (21/10/2026): a CUBA DE BANCADA (parâmetro Distancia_parede, js/hidfamilias.js) tem o ponto de água na parede atrás
       dela — o kit mede a face da parede no modelo e acerta o parâmetro (op "instancia" do kit, no mesmo lote). Valor posto pelo
       usuário (sem a marca Distancia_parede_auto) não se mexe. */
    var ajP = ajustarParede(estado, avaliarFam, fi);
    if (ajP) { fi = ajP.fi; cs = conectores(avaliarFam, fi); }
    if (K0.porCuba) {
      var sfx = String(e.cuba);
      cs = cs.filter(function (k) { var m = /^(.*?)(_\d+)?$/.exec(k.cid); return (m[2] || "") === sfx; }).map(function (k) { k.cid = k.cid.replace(/_\d+$/, ""); return k; });
    }
    var e0 = geo(par, "embutir");
    /* ponto de parede de referência: a normal que ENTRA na parede (do conector, ou da pose) */
    var refPt = cs.filter(function (k) { return k.parede; })[0] || null;
    var n = refPt ? { x: refPt.parede.x, z: refPt.parede.z } : normalParede(fi);
    /* N23 EMBUTIDO (26/10/2026): o eixo embutido se mede da parede DE VERDADE (js/biminstembutido.js paredeAtras) — com a louça a uns cm da
       parede, o "embutido" a 5 cm do fundo dela ficava no ar; encostada, a conta é a de sempre (a face da louça = a face da parede) */
    var HEk = dep("HidEmbutido", "./biminstembutido.js"), ALC_K = 0.60;   // hid:ok a mesma procura do js/hidambiente.js (paredeAtrasMax)
    function faceReal(k, nn) {
      var d0 = Math.max(0, num(k && k.parede && k.parede.d, 0)); if (!HEk || !HEk.paredeAtras || !k || !nn) return d0;
      var Pw = HEk.paredeAtras(estado, k, nn, { alcance: d0 + ALC_K }); if (!Pw || Math.abs(Pw.face - d0) <= geo(par, "tolParedeCuba")) return d0;
      return Pw.face;
    }
    function emb(k) { return e0 + (k && k.parede ? faceReal(k, k.parede) : 0); }
    /* v3-água (06/11/2026): com aquecedor no modelo (equipamento com água quente — a mesma conta do js/hidambiente.js reservaAQ) a água FRIA
       corre uma camada (um passo) mais funda que a quente, a espera e a subida dela inclusive: o ramal, que passa por trás das descidas da
       água quente, chega ao ponto no mesmo plano — sem o Z de 5 cm (joelho + toco + joelho). parametros.embutirExtraAF manda, se vier. */
    var extraAF = (function () {
      if (par && par.embutirExtraAF != null && isFinite(Number(par.embutirExtraAF))) return Math.max(0, Number(par.embutirExtraAF));
      var HFq = HF(); if (!HFq || !HFq.porId) return 0;
      return arr(estado && estado.familias).some(function (f) { var F = HFq.porId(f.famId); return !!F && F.categoria === "equipamento" && arr(F.sistemas).indexOf("agua_quente") >= 0; }) ? geo(par, "passo") : 0;
    })();
    function embAF(k) { return emb(k) + extraAF; }
    var P = pisoDe(estado, avaliarFam, fi, refPt);
    if (!P.ok) { pend("kit.piso", P.motivo, { tipo: "parametro", campo: "piso" }); return out; }
    var piso = P.y, yRamalAlt = altura("RG");
    if (!yRamalAlt.ok) pend(yRamalAlt.chave, yRamalAlt.motivo);
    var yRamal = yRamalAlt.ok ? r4(piso + yRamalAlt.valor) : null;
    var poseY = num(fi.y, 0), K;

    /* ---------------- CHUVEIRO: a altura do ponto é a do kit (move o aparelho para lá) */
    /* ⚠ ao REFAZER o kit (o aparelho mudou) a altura que está no modelo manda: se o usuário mudou a cota do chuveiro à mão,
       o kit acompanha — não devolve o chuveiro para a altura da tabela (edição manual não se sobrescreve) */
    if (K0.agua && (K0.agua.tipo === "chuveiro" || K0.agua.tipo === "ancora") && e.manterAltura) { var aCH = altura(K0.agua.altura); fonteAlt(aCH); }
    else if (K0.agua && (K0.agua.tipo === "chuveiro" || K0.agua.tipo === "ancora")) {
      var aCH = altura(K0.agua.altura); fonteAlt(aCH);
      if (!aCH.ok) { pend(aCH.chave, aCH.motivo); return out; }
      var cf = porCid(cs, K0.agua.conector || "af") || porSis(cs, "agua_fria");
      if (!cf) { pend("kit.conector", fi.id + " não tem ponto de água fria"); return out; }
      /* o conector na pose final: y do aparelho tal que o PONTO fique em piso + CH */
      var dyCon = cf.y - poseY;
      poseY = r4(piso + aCH.valor - dyCon);
    }
    out.assinatura = assinatura(fi, poseY);
    K = Construtor(fi, tipo, out.assinatura, K0.porCuba ? e.cuba : null);
    if (ajP) { K.parametros(ajP.inst, "parede"); decide("kit.ponto.familia", "Ponto de água na parede atrás da cuba, a " + f2(ajP.valor) + " m do eixo (medido no modelo)."); }
    if (Math.abs(poseY - num(fi.y, 0)) > EPS) { K.instancia(poseY, "altura"); cs = conectores(avaliarFam, fi, { x: fi.x, y: poseY, z: fi.z, rotY: fi.rotY }); }
    var esg = porCid(cs, (K0.esgoto || {}).conector || "esgoto") || porSis(cs, "esgoto");

    /* ---------------- ÁGUA */
    var A0 = K0.agua || {};
    if (A0.tipo === "valvula") {
      /* BACIA COM VÁLVULA: válvula na parede (VD), ramal EXCLUSIVO subindo embutido até a laje/forro (espera do barrilete),
         registro de gaveta (RG) nesse ramal e a DESCIDA da saída da válvula até o tubo de ligação da bacia (BS) */
      var ponto = porCid(cs, "af") || porSis(cs, "agua_fria"), aVD = altura(A0.altura), aRG = altura(A0.registro), aBS = altura("BS");
      [aVD, aRG, aBS].forEach(fonteAlt);
      if (!ponto) pend("kit.conector", "a bacia " + fi.id + " não tem o ponto do tubo de ligação");
      else if (!aVD.ok) pend(aVD.chave, aVD.motivo);
      else {
        var tv = tipoFam(A0.familia, null);
        if (!tv) pend("kit.familia." + A0.familia, "família da válvula de descarga (" + A0.familia + ") não carregada");
        else {
          var bit = bitolaDoTipo(tv), de = bit ? deDaBitola(bit.bitola) : null;
          if (!de) { pend("kit.valvula.bitola", "bitola da válvula " + txt(tv.nome) + " sem correspondência com o PVC soldável (NBR 5648) — informe o DN"); de = null; }
          var nV = ponto.parede ? { x: ponto.parede.x, z: ponto.parede.z } : n, eV = emb(ponto), yv = r4(piso + aVD.valor);
          var faceV = { x: ponto.x, y: yv, z: ponto.z };
          var vop = K.familia("vd", A0.familia, tv.id, faceV, fi.rotY, "valvula");
          var T = tetoDe(estado, faceV, piso), yTop = r4(T.y - geo(par, "margemTopo"));
          if (T.assumido) aviso("ponto de espera da válvula no " + T.origem, { tipo: "parametro", campo: "peDireito" });
          if (de) {
            /* VÁLVULA EM LINHA (15/11/2026, print do Rogério: joelho na altura da válvula e outro no pé): o prumo de água embutido entra pelo
               TOPO da válvula (conector "af": z = −Embutir) e a descarga sai pelo PÉ dela, na face da parede (conector "descarga"), e desce
               pela face até o tubo de ligação da bacia (BS) — tudo vertical, SEM joelho de AF. A válvula leva a medida do embutido (inst.Embutir) */
            vop.inst = { Embutir: r4(eV) };
            var csV = conectores(avaliarFam, { id: vop.id, famId: vop.famId, tipoId: vop.tipoId, inst: vop.inst, x: vop.x, y: vop.y, z: vop.z, rotY: vop.rotY });
            var entV = porCid(csV, "af"), saiV = porCid(csV, "descarga");
            var Av = entV ? { x: entV.x, y: entV.y, z: entV.z } : eixo(faceV, nV, eV);
            var sobe = K.trecho("vd-ramal", "agua_fria", "pvc_soldavel", de, { x: Av.x, y: yTop, z: Av.z }, Av, "valvula", { continua: "p1" });
            if (aRG.ok && piso + aRG.valor > Av.y + geo(par, "margemNo") && piso + aRG.valor < yTop - geo(par, "margemNo")) K.acessorio("vd-rg", "ra-registro-gaveta", "acabamento", sobe, { x: Av.x, y: r4(piso + aRG.valor), z: Av.z }, "valvula");
            else if (aRG.ok) aviso("registro de gaveta da válvula não coube entre a válvula (" + f2(Av.y) + " m) e a espera (" + f2(yTop) + " m): ponha à mão");
            /* TUBO DE DESCARGA (depois da válvula): tubo de PVC BRANCO DN 40 (1 1/2") com o joelho do pé AZUL, material próprio (pvc_descarga) — NÃO é o marrom da coluna. Nasce na SAÍDA da
               válvula (conector "descarga", pé do corpo, mesmo prumo da entrada), desce embutido até a altura do tubo de ligação da bacia (BS) e ali faz a
               CURVA DE DESCARGA COM ANEL (peça própria do material) até o ponto da bacia. Sem o conector (família antiga) a ponta fica SOLTA e o
               verificador acusa — nunca "continua". */
            var Ab = eixo(ponto, nV, eV), DNd = BI().MATERIAIS.pvc_descarga.dn;
            var Ad = saiV ? { x: saiV.x, y: saiV.y, z: saiV.z } : { x: Ab.x, y: r4(yv - geo(par, "folgaValvula")), z: Ab.z };
            if (Ad.y > ponto.y + geo(par, "margemNo")) {
              var Ab2 = { x: Ad.x, y: Ab.y, z: Ad.z };
              K.trecho("vd-desc", "agua_fria", "pvc_descarga", DNd, Ad, { x: Ab2.x, y: ponto.y, z: Ab2.z }, "descida");
              if (d2(Ab2, ponto) > EPS) K.trecho("vd-desct", "agua_fria", "pvc_descarga", DNd, { x: Ab2.x, y: ponto.y, z: Ab2.z }, { x: ponto.x, y: ponto.y, z: ponto.z }, "descida");
            }
            out.materiais.push({ item: "Válvula de descarga " + txt(tv.nome), fonte: bit ? bit.fonte : "" });
            out.materiais.push({ item: "Tubo PVC soldável DE " + de + " (bitola " + bit.bitola + "): coluna/ramal exclusivo acima da válvula", fonte: "NBR 5648 (DE × referência, biminst)" });
            /* PEÇA ÚNICA DE CATÁLOGO (Rogério + pesquisa, 15/11/2026): "tubo de descida com joelho azul" — tubo de PVC BRANCO 1 1/2" (DN 40) de 82 cm com o
               joelho 90° AZUL na ponta de baixo, já com anéis de vedação (aecweb, produto TVDV 120798; Krona, catálogo técnico de acessórios 01/2023). Entra UMA vez na lista. */
            var hDesc = r4(Ad.y - ponto.y);
            out.materiais.push({ item: "Tubo de descida com joelho azul 1 1/2\" x 82 cm (com anéis)", fonte: "peça de catálogo (aecweb TVDV 120798; Krona acessórios 01/2023); SINAPI sem composição (pendente)" });
            if (hDesc > 0.82 + 1e-6) aviso("a descida da válvula à bacia pede " + f2(hDesc * 100) + " cm e a peça de catálogo tem 82 cm: cortar/emendar — a conferir");
            out.materiais.push({ item: "Ligação à entrada da bacia (espude/luva com anel)", fonte: "acessório da bacia; a conferir com o catálogo" });
          }
          decide("kit.valvula.ponto", "Válvula " + txt(tv.nome) + " a " + f2(aVD.valor) + " m (" + aVD.fonte.doc.split(",")[0] + ", p." + aVD.fonte.pagina + (aVD.conferencias.length ? "; " + aVD.conferencias.join("; ") : "") + ").");
          decide("kit.valvula.ramal_exclusivo", "Espera em " + f2(yTop) + " m (" + T.origem + ").");
          if (aRG.ok) decide("kit.valvula.registro", "Registro a " + f2(aRG.valor) + " m.");
          decide("kit.valvula.descida", "Ponto da bacia a " + f2(ponto.y - piso) + " m (conector da família)" + (aBS.ok ? "; Tigre BS = " + f2(aBS.valor) + " m" : "") + ".");
          out.pontoAgua = { famInst: vop.id, aparelho: "bacia_valvula" };
        }
      }
    } else if (A0.tipo === "ponto") {
      var pa = porCid(cs, A0.conector || "af") || porSis(cs, "agua_fria");
      if (!pa) pend("kit.conector", fi.id + " sem ponto de água fria na família");
      else if (yRamal != null) {
        var dnA = dnAgua(ctx, K0.aparelhoNorma || tipo, pa, out.pendencias);
        esperaAgua(K, "af", pa, pa.parede ? { x: pa.parede.x, z: pa.parede.z } : n, embAF(pa), yRamal, dnA);
        /* BANCADA: o ponto de água quente do misturador ganha a espera dele (PPR, o material padrão do sistema no biminst) */
        var pq = A0.quente ? porCid(cs, A0.quente) : null;
        if (pq) esperaAgua(K, "aq", pq, pq.parede ? { x: pq.parede.x, z: pq.parede.z } : n, emb(pq), yRamal, dnA, "agua_quente", BI().SISTEMAS && BI().SISTEMAS.agua_quente ? BI().SISTEMAS.agua_quente.material : "ppr");
        decide("kit.ponto.familia", "Água a " + f2(pa.y - piso) + " m do piso (conector da família)" + (A0.engate ? "; engate flexível da caixa acoplada (acessório da louça)" : "") + ".");
        if (A0.engate) out.materiais.push({ item: "Engate flexível (ligação da caixa acoplada ao ponto)", fonte: "acessório da bacia" });
      }
    } else if (A0.tipo === "chuveiro") {
      /* CHUVEIRO: ponto em CH; tubo embutido descendo até o registro de pressão (RP); a espera sai pela lateral,
         abaixo do registro (o ramal desce até ela ao lado do tubo que sobe) */
      var pc = porCid(cs, A0.conector || "af") || porSis(cs, "agua_fria"), aRP = altura(A0.registro); fonteAlt(aRP);
      if (!aRP.ok) pend(aRP.chave, aRP.motivo);
      else if (pc) {
        var nC = pc.parede ? { x: pc.parede.x, z: pc.parede.z } : n, eC = embAF(pc), Ac = eixo(pc, nC, eC), yRP = r4(piso + aRP.valor);
        var Lacc = BI().ACESSORIO_PADRAO, yBase = r4(yRP - Lacc / 2 - geo(par, "margemNo"));
        /* 15/11/2026 (auditoria do PDF real, decisão do coordenador): o ramal embutido na parede corre na altura do RG (alturaRamalAF, acima do registro de pressão da tabela).
           A espera na altura da tabela (abaixo do RP) obrigava o ramal a DESCER até ela e a água a voltar a subir pelo registro: dois joelhos inúteis. Agora a espera fica NA ALTURA
           DO RAMAL e o registro de pressão vai para o trecho que sobe reto ao chuveiro, logo acima dela (nunca abaixo da espera). Ramal mais baixo que a tabela: nada muda. */
        var yRamal = geo(par, "alturaRamalAF"), yRPk = yRP;
        if (par.chuveiroNaAlturaDoRamal !== false && isFinite(yRamal) && piso + yRamal > yBase + EPS && piso + yRamal + Lacc / 2 + geo(par, "margemNo") < Ac.y - geo(par, "margemNo")) { yBase = r4(piso + yRamal); yRPk = r4(yBase + Lacc / 2 + geo(par, "margemNo")); }
        var tg = tangente(nC), outros = e.vizinhos ? arr(e.vizinhos) : vizinhosDe(estado, fi);
        if (outros.length) { var cx = 0, cz = 0; outros.forEach(function (v) { cx += v.x; cz += v.z; }); cx /= outros.length; cz /= outros.length; if ((cx - Ac.x) * tg.x + (cz - Ac.z) * tg.z < 0) tg = { x: -tg.x, z: -tg.z }; }
        var dnC = dnAgua(ctx, "chuveiro", pc, out.pendencias);
        K.trecho("ch-toco", "agua_fria", "pvc_soldavel", dnC, Ac, pc, "chuveiro");
        var desce = K.trecho("ch-sobe", "agua_fria", "pvc_soldavel", dnC, { x: Ac.x, y: yBase, z: Ac.z }, Ac, "chuveiro");
        /* o volante do RP sai para DENTRO do box pelo passo do fim do gerar (FRENTE B, 19/10/2026, D-01): antes o 3D usava a frente
           padrão (+Z do mundo) e o volante saía ao longo da parede — o Rogério girava à mão (giro 90) */
        K.acessorio("ch-rp", "ra-registro-pressao", "acabamento", desce, { x: Ac.x, y: yRPk, z: Ac.z }, "chuveiro");
        var Lt = geo(par, "lateralChuveiro"), E = { x: r4(Ac.x + tg.x * Lt), y: yBase, z: r4(Ac.z + tg.z * Lt) };
        /* FRENTE B (19/10/2026, D-04): desenhado no sentido da água — p1 = a espera (por onde o ramal chega), p2 = o pé da subida */
        K.trecho("ch-espera", "agua_fria", "pvc_soldavel", dnC, E, { x: Ac.x, y: yBase, z: Ac.z }, "chuveiro", { continua: "p1" });
        out.esperaChuveiro = E;
        decide("kit.chuveiro.altura", "Ponto a " + f2(aCH.valor) + " m (" + aCH.fonte.doc.split(",")[0] + ", p." + aCH.fonte.pagina + ").");
        decide("kit.chuveiro.registro", "Registro de pressão a " + f2(yRPk - piso) + " m" + (yRPk !== yRP ? " (acima da espera, que fica na altura do ramal)" : "") + "; espera lateral a " + f2(Lt) + " m.");
        out.materiais.push({ item: "Registro de pressão com acabamento (chuveiro)", fonte: "kit" });
      }
    } else if (A0.tipo === "ancora") {
      /* MÁQUINA: a torneira de tanque/máquina posta pelo usuário é o ponto — já levada à altura MLR acima */
      var pm = porSis(cs, "agua_fria");
      if (pm && yRamal != null) esperaAgua(K, "mq-af", pm, pm.parede ? { x: pm.parede.x, z: pm.parede.z } : n, embAF(pm), yRamal, dnAgua(ctx, tipo, pm, out.pendencias));
      out.pontoAgua = { famInst: fi.id, aparelho: tipo };
      decide("kit.torneira.altura", "Ponto da máquina a " + f2(aCH.valor) + " m (" + aCH.fonte.doc.split(",")[0] + ", p." + aCH.fonte.pagina + ").");
    } else if (A0.tipo === "torneira") {
      /* PIA / TANQUE / MÁQUINA: torneira de parede na altura da tabela, sobre o eixo do aparelho */
      var aT = altura(A0.altura); fonteAlt(aT);
      if (!aT.ok) pend(aT.chave, aT.motivo);
      else {
        var rx = tipo === "pia_cozinha" ? /Cozinha de Parede/i : /Tanque|M[áa]quina|Jardim/i, tt = tipoFam(A0.familia, rx);
        if (!tt) pend("kit.familia." + A0.familia, "família de torneira (" + A0.familia + ") não carregada");
        else {
          var base = esg && esg.parede ? esg : null, nT = base ? { x: base.parede.x, z: base.parede.z } : n;
          /* a face da parede atrás do aparelho, sobre o eixo dele (o ponto de esgoto de parede marca a face) */
          var face = base ? { x: base.x, z: base.z } : (function () { var av = avaliar(avaliarFam, fi), z0 = av && av.caixa ? av.caixa.z0 : 0; return mundo(fi, 0, 0, z0); })();
          var pt = { x: r4(face.x), y: r4(piso + aT.valor), z: r4(face.z) };
          var top = K.familia("tn", A0.familia, tt.id, pt, fi.rotY, "torneira");
          if (yRamal != null) {
            var csT = conectores(avaliarFam, { id: top.id, famId: top.famId, tipoId: top.tipoId, inst: {}, x: pt.x, y: pt.y, z: pt.z, rotY: top.rotY }), pT = porSis(csT, "agua_fria") || pt;
            esperaAgua(K, "tn-af", { x: pT.x, y: pT.y, z: pT.z }, nT, e0 + extraAF, yRamal, dnAgua(ctx, tipo, pT, out.pendencias));
          }
          out.pontoAgua = { famInst: top.id, aparelho: tipo };
          decide("kit.torneira.altura", "Torneira " + txt(tt.nome) + " a " + f2(aT.valor) + " m (" + aT.fonte.doc.split(",")[0] + ", p." + aT.fonte.pagina + ").");
        }
      }
    }

    /* ---------------- ESGOTO */
    var E0 = K0.esgoto || {};
    if (E0.tipo === "saida_piso" || E0.tipo === "saida_parede") {
      if (!esg) pend("kit.conector", fi.id + " sem ponto de esgoto na família");
      else {
        var aparelhoNorma = K0.aparelhoNorma || (tipo === "bacia_valvula" ? "bacia_valvula" : (tipo === "bacia_caixa_acoplada" ? "bacia_caixa_acoplada" : tipo));
        /* mictório: a linha da Tabela 3 da NBR 8160 sai do TIPO DE DESCARGA (propriedade da instância; padrão declarado no HidES) */
        if (tipo === "mictorio") {
          var HEk = dep("HidES", "./hides.js"), mdK = HEk && HEk.mictorioDe ? HEk.mictorioDe(fi.inst) : null;
          if (mdK) { aparelhoNorma = mdK.aparelho; decide("kit.mictorio.descarga", mdK.texto + "."); }
          else pend("mictorio.tipo_descarga", "mictório: informe o tipo de descarga (válvula, caixa ou automática) — a NBR 8160 dá UHC e DN diferentes");
        }
        var d = dnEsgoto(ctx, aparelhoNorma, esg, out.pendencias);
        if (d) {
          /* N23 EMBUTIDO: a saída de PAREDE com o ponto fora da face (a saída do sifão no meio da peça, família do catálogo) entra na
             parede atrás dela (a normal da pose) — nunca desce no ar; sem parede perto, desce no ponto (o Traçar avisa) */
          var nEs = esg.parede ? { x: esg.parede.x, z: esg.parede.z } : null, eEs = emb(esg);
          if (!nEs && E0.tipo === "saida_parede" && HEk && HEk.paredeAtras) { var Pes = HEk.paredeAtras(estado, esg, normalParede(fi), { alcance: ALC_K }); if (Pes) { nEs = Pes.n; eEs = e0 + Pes.face; } }
          esperaEsgoto(K, "es", esg, nEs, eEs, piso, d.dn);
          if (tipo === "bacia_valvula" || tipo === "bacia_caixa_acoplada") decide("kit.esgoto.bacia", "DN " + d.dn + " (" + (d.fonte && d.fonte.norma ? d.fonte.norma : (d.fonte && d.fonte.doc) || "") + ").");
          else if (E0.destino === "caixa_gordura") decide("kit.esgoto.caixa_gordura");
          else if (E0.destino === "caixa_sifonada") decide("kit.esgoto.caixa_sifonada", "Ramal de descarga DN " + d.dn + ".");
        }
      }
    } else if (E0.tipo === "ralo_box" || E0.tipo === "ralo_piso") {
      /* ralo seco no box, sob o crivo (projeção do braço da família) — afastado da parede */
      var av2 = avaliar(avaliarFam, fi), cx2 = E0.tipo === "ralo_box" && av2 ? (av2.caixaObstaculo || av2.caixa) : null, prof = cx2 ? Math.max(num(cx2.z1, 0), geo(par, "afastRaloParede")) - (num(cx2.x1, 0) - num(cx2.x0, 0)) / 2 : geo(par, "afastRaloParede");
      prof = Math.max(prof, geo(par, "afastRaloParede"));
      var pr = mundo(fi, 0, 0, prof); pr.y = piso;
      /* NÍVEL AUTOMÁTICO (js/hidnivel.js): a grelha no piso ACABADO no ponto (box rebaixado, contrapiso + revestimento) */
      var HNk = dep("HidNivel", "./hidnivel.js"); if (HNk) pr.y = HNk.em(estado, pr, piso, par).y;
      /* REAPROVEITA (18/10/2026, "Traçar automaticamente"): o ralo ou a caixa sifonada que o usuário JÁ pôs no box faz o papel
         do ralo — o kit não põe outro por cima. Só peça do usuário: não a deste kit (prefixo) nem a gerada por outro kit,
         ambiente ou rede (e.gerados) — senão, ao refazer, o kit "aproveitava" a própria peça velha que está saindo. */
      var gerados = e.gerados || {}, jaTem = arr(estado.instalacoes && estado.instalacoes.pecas).filter(function (k) {
        return k && k.sistema === "esgoto" && RALOS_BOX[k.peca] && String(k.id).indexOf(K.pref) !== 0 && !gerados[String(k.id)] &&
          d2(k, pr) <= geo(par, "raioRaloExistente") && Math.abs(num(k.y, 0) - pr.y) <= geo(par, "margemNo") * 2;
      }).sort(function (a, b) { return d2(a, pr) - d2(b, pr); })[0];
      /* a caixa/o ralo posto como FAMÍLIA (do OrçaPRO ou da biblioteca do escritório) também vale (HidAmbiente.tipoDisp) */
      var HAk = dep("HidAmbiente", "./hidambiente.js");
      if (!jaTem && HAk && HAk.dispositivosFamilia) jaTem = HAk.dispositivosFamilia(estado).filter(function (q) {
        /* o ralo que o usuário já LIGOU (js/hidjaligado.js) vale até mais longe: o ralo linear no fundo do box fica a 67 cm do crivo, e o kit
           punha um 2º ralo no mesmo box, sem destino */
        var rMax = par && par.ralosLigados && par.ralosLigados[q.id] ? geo(par, "raioRaloLigado") : geo(par, "raioRaloExistente");
        /* o raio maior é só do RALO ligado; a caixa sifonada, ligada ou não, vale no raio de sempre */
        if (q.tipo === "caixa_sifonada") rMax = geo(par, "raioRaloExistente");
        return RALOS_BOX[q.tipo] && !gerados[q.id] && d2(q.f, pr) <= rMax && Math.abs(num(q.f.y, 0) - pr.y) <= geo(par, "margemNo") * 2;
      }).map(function (q) { return { id: q.id, peca: q.tipo, x: num(q.f.x, 0), y: num(q.f.y, 0), z: num(q.f.z, 0) }; }).sort(function (a, b) { return d2(a, pr) - d2(b, pr); })[0];
      if (jaTem) { out.raloExistente = String(jaTem.id); decide("kit.ralo.existente", "Aproveita " + ((BI().PECAS[jaTem.peca] || {}).nome || jaTem.peca).toLowerCase() + " " + jaTem.id + " já colocado (a " + f2(d2(jaTem, pr)) + " m do ponto do ralo): nenhum ralo novo."); }
      else {
        K.peca("ralo", E0.peca || "ralo_seco", pr, "ralo");
        if (E0.tipo === "ralo_box") decide("kit.chuveiro.ralo", "Ralo a " + f2(prof) + " m da parede.");
        else decide("kit.maquina.esgoto");
      }
      if (E0.pendente) pend(E0.pendente, "altura da espera do esgoto de " + K0.nome + ": sem fonte no acervo — o ralo do piso recebe a descarga (confira com o manual da máquina)");
    } else if (E0.tipo === "espera_vertical") {
      /* MÁQUINA DE LAVAR ROUPA (11/12/2026, D3 da revisão do especialista): o ponto de esgoto é o APARELHO da NBR 8160:1999, Tabela 3 (3 UHC, DN mínimo 50) — tubo de espera
         VERTICAL DN 50 com a boca na altura do mangote (alturas-pontos.json › esgoto), sem ralo seco de piso. O pé da espera é a peça "espera_maquina" (o esgoto a conta como a
         máquina); dele sai o ramal até a caixa sifonada da área (o desconector), traçado pelo Ligar ambiente como o do antigo ralo. Mesmo ponto do antigo ralo (afastado da parede). */
      var aEs = alturaEsgoto(E0.altura); fonteAlt(aEs);
      var dnM = dnEsgoto(ctx, "maquina_lavar_roupa", null, out.pendencias);
      if (!aEs.ok) pend(aEs.chave, aEs.motivo);
      else if (dnM) {
        /* EMBUTIDA NA PAREDE (decisão da sessão principal, 11/12/2026): em obra a espera da lavadora sai da FACE da parede na altura do mangote — não é tubo solto à frente dela.
           Mesmo padrão do tanque/pia (esperaEsgoto): toco horizontal da face ao eixo embutido (e0 = parâmetro "embutir", com a declividade mínima do DN) e a descida DENTRO da parede
           até o pé; o pé fica no nível do piso (peça "espera_maquina") e dele o Ligar ambiente traça o ramal até a caixa sifonada. A boca (ponta aberta) está no plano da face. */
        /* a perna lateral sai do CRITÉRIO de afastamento (água × esgoto, livre): metade dos dois DN + o afastamento — o esgoto DN 50 ao lado do tubo de água da torneira sem se cruzarem */
        var trAFm = K.ops.filter(function (o) { return o.op === "trecho" && o.sistema === "agua_fria"; })[0], dnAFm = num(trAFm && trAFm.dn, 0) || num((porSis(cs, "agua_fria") || {}).dn, 0), lat = r4((num(dnM.dn, 50) + dnAFm) / 2000 + geo(par, "afastamento"));
        /* ⚠ O LADO DA ESPERA (27/12/2026, "por que aquele tubo está descendo ali?"): sempre à esquerda da torneira, a descida ficava ENTRE a máquina e o tanque e o ramal de água que
           passa pelos dois a atravessava (quatro das sete plantas de prova). A espera fica do lado oposto ao aparelho de água mais perto na mesma parede; sem vizinho, à esquerda, como antes */
        var viz = null; arr(estado.familias).forEach(function (o) {
          if (!o || String(o.id) === String(fi.id) || Math.abs(num(o.y, 0) - num(fi.y, 0)) > 1.5 || !tipoDaFamilia(o.famId, o.tipoId)) return;   // hid:ok 1,50 m: o mesmo pavimento
          var ox = num(o.x, 0) - num(fi.x, 0), oz = num(o.z, 0) - num(fi.z, 0), tg = mundo(fi, 1, 0, 0), ld = ox * (tg.x - num(fi.x, 0)) + oz * (tg.z - num(fi.z, 0)), pr = Math.sqrt(Math.max(0, ox * ox + oz * oz - ld * ld));
          if (pr > 0.6 || Math.abs(ld) < 0.2 || Math.abs(ld) > 3) return;   // hid:ok na mesma parede (0,60 m) e a até 3 m ao longo dela
          if (!viz || Math.abs(ld) < Math.abs(viz)) viz = ld;
        });
        if (viz != null && viz < 0) lat = -lat;
        var nM = n, d0M = refPt ? faceReal(refPt, refPt.parede) : 0, o0 = mundo(fi, -lat, 0, 0);
        var pF = { x: r4(o0.x + nM.x * d0M), y: 0, z: r4(o0.z + nM.z * d0M) };
        var HNm = dep("HidNivel", "./hidnivel.js"), yPe = piso; if (HNm) yPe = HNm.em(estado, pF, piso, par).y;
        var yBoca = r4(yPe + aEs.valor), bocaM = { x: pF.x, y: yBoca, z: pF.z };
        var iM = BI().declMinDn("esgoto", dnM.dn) / 100, AM = eixo(pF, nM, e0), yAM = Math.floor((yBoca - iM * e0) * CASAS - EPS) / CASAS;
        /* a descida vai DENTRO da parede até piso − alturaEnchimento/2 (como a espera do tanque) e dali um trecho curto, ENTERRADO no contrapiso (nada à vista no piso), leva ao pé: o nó onde o
           Ligar ambiente parte. O pé não pode ficar na linha da descida: ao lado do tubo de água ele ficaria fora do eixo da espera do ambiente (o ramal volta para trás: ciclo) */
        var yFundoM = r4(yPe - geo(null, "alturaEnchimento") / 2), pM = mundo(fi, 0, 0, geo(par, "afastPeMaquina")); pM.y = yFundoM;
        /* trecho enterrado até o pé: DIAGONAL em planta. Testado (11/12/2026): o pé na mesma lateral da descida faz o roteador formar ciclo no test-hid-espera-tanque, e o trecho ortogonal (2 trechos a 90°) cria joelho 90° no horizontal (ESGOTO_90_HORIZONTAL, alto) */
        /* 12/12/2026 (V12, item D): o horizontal do pé sai em 0/45/90° — ângulo de conexão de catálogo. Antes era UMA diagonal em ângulo qualquer (65° em planta: não existe peça com esse ângulo).
           Agora: um trecho reto (no eixo da frente, ou no lateral se a frente for menor que o desvio) e UMA diagonal de 45° até o pé: a mudança de direção é a curva de 45° (entre os dois
           trechos) e a do pé, nunca o joelho de 90° no horizontal. O vertical vira horizontal pela curva de 90° do pé de queda (vertical → horizontal vale 90°, NBR 8160 4.2.3.4). */
        var dAMx = pM.x - AM.x, dAMz = pM.z - AM.z, dNn = dAMx * nM.x + dAMz * nM.z, dTx = dAMx - dNn * nM.x, dTz = dAMz - dNn * nM.z, sLat = Math.sqrt(dTx * dTx + dTz * dTz), fFr = -dNn;
        var qM = null;
        if (sLat > EPS && fFr > EPS) {
          var dLeg = Math.abs(fFr - sLat), ux = dLeg > EPS ? (fFr > sLat ? -nM.x : dTx / sLat) : 0, uz = dLeg > EPS ? (fFr > sLat ? -nM.z : dTz / sLat) : 0;
          if (dLeg > EPS) { qM = { x: r4(AM.x + ux * dLeg), z: r4(AM.z + uz * dLeg) }; }
        }
        var lDiag = d2(qM || AM, pM), lLeg = qM ? d2(AM, qM) : 0;
        var yQ = r4(yFundoM + Math.ceil(iM * lDiag * CASAS + EPS) / CASAS);
        var pAM = { x: AM.x, y: qM ? r4(yQ + Math.ceil(iM * lLeg * CASAS + EPS) / CASAS) : yQ, z: AM.z };
        /* REAPROVEITA (11/12/2026): o RALO SECO que o usuário (ou o kit antigo) já pôs no ponto da máquina sai — a espera agora tem o aparelho da NBR 8160 e o desconector é a caixa sifonada
           da área (a do usuário, se ele já a pôs, vira o destino sozinha: o Ligar ambiente usa a caixa que existe). Sai COM AVISO, nunca calado */
        var pAnt = mundo(fi, 0, 0, geo(par, "afastRaloParede")), gerM = e.gerados || {}, raloUsr = arr(estado.instalacoes && estado.instalacoes.pecas).filter(function (k) {
          return k && k.sistema === "esgoto" && k.peca === "ralo_seco" && String(k.id).indexOf(K.pref) !== 0 && !gerM[String(k.id)] &&
            d2(k, pAnt) <= geo(par, "raioRaloExistente") && Math.abs(num(k.y, 0) - yPe) <= geo(par, "margemNo") * 2;
        }).sort(function (a, b) { return d2(a, pAnt) - d2(b, pAnt); });
        raloUsr.forEach(function (k) {
          /* só o ralo na posição do ralo do kit ANTIGO (afastRaloParede à frente do eixo da torneira, tolerância margemNo) sai; outro ralo (lavagem de piso) fica, com aviso */
          if (d2(k, pAnt) > geo(par, "margemNo")) { aviso("o ralo seco " + k.id + " (a " + f2(d2(k, pAnt)) + " m do ponto do ralo do kit antigo da máquina) FICA: não é o ralo do kit antigo; a máquina descarrega pela espera própria na caixa sifonada"); return; }
          K.ops.push({ op: "apagar", id: k.id, kit: fi.id, kitParte: "ralo_antigo" });
          aviso("o ralo seco " + k.id + " (na posição do ralo do kit antigo da máquina) foi retirado: a máquina de lavar tem espera própria (DN " + dnM.dn + ", 3 UHC) e descarrega na caixa sifonada da área — confira se a caixa sifonada está no projeto");
        });
        K.peca("espera", E0.peca || "espera_maquina", pM, "espera_maquina");
        /* a boca (p1, ponta aberta marcada "continua" + "saída livre") vai ao eixo embutido (toco com declividade) e desce ao pé (p2, dentro da peça): no sentido do esgoto. aplicacao "ramal": é a descida do ramal de descarga, NÃO um tubo de queda (o esgoto classifica vertical como TQ) */
        K.trecho("mq-es-t", "esgoto", "pvc_esgoto", dnM.dn, bocaM, { x: AM.x, y: yAM, z: AM.z }, "espera_maquina", { aplicacao: "ramal", continua: "p1", saidaLivre: "boca do tubo de espera da máquina de lavar roupa, na face da parede (o mangote entra aqui)" });
        K.trecho("mq-es-v", "esgoto", "pvc_esgoto", dnM.dn, { x: AM.x, y: yAM, z: AM.z }, pAM, "espera_maquina", { aplicacao: "ramal" });
        if (qM) K.trecho("mq-es-p0", "esgoto", "pvc_esgoto", dnM.dn, pAM, { x: qM.x, y: yQ, z: qM.z }, "espera_maquina", { aplicacao: "ramal" });
        K.trecho("mq-es-p", "esgoto", "pvc_esgoto", dnM.dn, qM ? { x: qM.x, y: yQ, z: qM.z } : pAM, pM, "espera_maquina", { aplicacao: "ramal" });
        out.materiais.push({ item: "Tubo PVC esgoto DN " + dnM.dn + " de espera da máquina de lavar roupa, vertical, " + f2(aEs.valor) + " m", fonte: "NBR 8160:1999, Tabela 3 (DN mínimo 50); altura: " + aEs.fonte.doc.split(" — ")[0] });
        decide("kit.maquina.esgoto", "Espera embutida na parede, DN " + dnM.dn + ", com a boca na face a " + f2(aEs.valor) + " m do piso (faixa aceitável " + f2(aEs.minimo) + " a " + f2(aEs.maximo) + " m; " + aEs.fonte.tipo + ": Brastemp e Electrolux); desconector: a caixa sifonada da área.");
        if (!(aEs.valor >= aEs.minimo - EPS && aEs.valor <= aEs.maximo + EPS)) aviso("a espera da máquina a " + f2(aEs.valor) + " m do piso está fora da faixa dos fabricantes (" + f2(aEs.minimo) + " a " + f2(aEs.maximo) + " m): a máquina pode não completar o nível ou não escoar");
      }
    }
    arr(K0.pendencias).forEach(function (pp) { pend(pp, pp === "mictorio.tipo_descarga" ? "mictório: informe o tipo de descarga (válvula, caixa ou automática) — a NBR 8160 dá UHC e DN diferentes" : pp); });
    ctx.pendencias().forEach(function (p) { pend(p.chave, p.motivo); });
    ctx.normas().forEach(function (f) { out.fontes.push(f); });
    /* FRENTE B (19/10/2026, D-01): todo registro do kit que ainda não tem giro (o RG da válvula, os de jardim/tanque que vierem)
       sai com o volante para DENTRO do cômodo — contra a normal que entra na parede do aparelho (critério RA, R-C9) */
    K.ops.forEach(function (o) {
      if (o.op !== "acessorio" || o.giro || !/registro/.test(txt(o.famId))) return;
      var tr = K.ops.filter(function (x) { return x.op === "trecho" && x.id === o.trecho; })[0], g = tr && n ? giroDentro(tr, { x: -n.x, y: 0, z: -n.z }) : 0;
      if (g) o.giro = g;
    });
    out.ops = K.ops;
    out.ok = !!K.ops.length;
    out.piso = piso; out.pisoOrigem = P.origem;
    return out;
  }

  /* BANCADA (porCuba): junta os kits de cada cuba num só (a mesma assinatura; os ids levam o sufixo da cuba) */
  function gerarPorCuba(e, fi, tipo, out) {
    var avs = avaliar(e.avaliarFam, fi), sufs = [];
    arr(avs && avs.conectores).forEach(function (k) { var m = /^esgoto(_\d+)?$/.exec(txt(k.id)); if (m && sufs.indexOf(m[1] || "") < 0) sufs.push(m[1] || ""); });
    if (!sufs.length) { out.pendencias.push({ chave: "kit.conector", motivo: fi.id + " sem cuba (nenhum ponto de esgoto na bancada)", texto: fi.id + " sem cuba", elementos: [String(fi.id)], acao: null }); return out; }
    sufs.forEach(function (sf) {
      var g = gerar(Object.assign({}, e, { cuba: sf, tipo: tipo }));
      out.ops = out.ops.concat(g.ops); out.avisos = out.avisos.concat(g.avisos); out.pendencias = out.pendencias.concat(g.pendencias);
      g.decisoes.forEach(function (d) { if (!out.decisoes.some(function (x) { return x.id === d.id; })) out.decisoes.push(d); });
      g.fontes.forEach(function (f) { if (!out.fontes.some(function (x) { return x.doc === f.doc; })) out.fontes.push(f); });
      out.materiais = out.materiais.concat(g.materiais); out.assinatura = g.assinatura; out.piso = g.piso; out.pisoOrigem = g.pisoOrigem;
    });
    out.ok = !!out.ops.length; out.cubas = sufs.length;
    return out;
  }

  /* =========================================== ASSOCIATIVO: o que mudou desde o kit */
  function achatar(ops) { var o = []; arr(ops).forEach(function (x) { if (x && x.op === "lote") arr(x.ops).forEach(function (y) { if (y && y.op !== "lote") o.push(y); }); else if (x) o.push(x); }); return o; }
  /* os kits gravados: { famInst: { ids:{}, ass, tipo, criados:[ids], posicao } } — o kit mais RECENTE de cada aparelho manda
     (um "atualizar" apaga o anterior e grava outro com a mesma marca) */
  function kitsDoModelo(ops) {
    var lista = achatar(ops), kits = {}, apagados = {};
    lista.forEach(function (o, i) {
      /* ⚠ o "apagar" do próprio kit (ao refazer) leva a marca kit, sem assinatura: não é peça do kit (antes zerava o registro) */
      if (o.op === "apagar") { if (o.id != null) apagados[o.id] = i; return; }
      if (o.kit == null || !o.kitParte) return;
      var k = kits[o.kit] || (kits[o.kit] = { famInst: String(o.kit), ids: {}, ordem: [], ass: o.kitAss, tipo: o.kitTipo, ultimo: i });
      if (o.kitAss !== k.ass) { k.ids = {}; k.ordem = []; k.ass = o.kitAss; }
      k.ultimo = i;
      if (o.op !== "instancia") { k.ids[o.id] = { op: o.op, parte: o.kitParte, i: i, tr: o.op === "acessorio" ? o.trecho : null, trNovo: o.op === "acessorio" ? o.novoId : null }; k.ordem.push(o.id); if (o.op === "acessorio" && o.novoId != null) k.ids[o.novoId] = { op: "trecho", parte: o.kitParte, i: i, novo: true }; }
    });
    /* o que o usuário mexeu À MÃO depois do kit (op sem marca de kit/ambiente tocando uma peça do kit) */
    Object.keys(kits).forEach(function (f) {
      var k = kits[f]; k.vivos = k.ordem.filter(function (id) {
        var e = k.ids[id];
        if (apagados[id] > e.i) return false;
        /* 27/10/2026 (Casa 487): o registro cujo tubo foi apagado depois não é kit vivo (o kit se refaz inteiro, com o registro novo) */
        return !(e.op === "acessorio" && e.tr != null && (apagados[e.tr] > e.i || (e.trNovo != null && apagados[e.trNovo] > e.i)));
      });
      k.manual = lista.some(function (o, i) {
        if (i <= k.ultimo || o.kit != null || o.amb != null) return false;
        var alvo = o.id != null && k.ids[o.id] ? o.id : (o.trecho != null && k.ids[o.trecho] ? o.trecho : null);
        return alvo != null && ["instAlterar", "mover", "apagar", "acessorio", "instancia", "trecho"].indexOf(o.op) >= 0;   /* N23: o tubo do kit refeito à mão (o Corrigir, o Trocar DN) também é edição manual */
      });
      /* acessórios do usuário vivos num tubo deste kit (removidos ao refazer, antes do tubo) */
      k.acUsuario = [];
      lista.forEach(function (o, i) {
        if (o.op !== "acessorio" || o.kit != null || o.amb != null || o.id == null || o.trecho == null) return;
        if (!k.ids[o.trecho] || k.ids[o.trecho].op !== "trecho" || apagados[o.id] > i || apagados[o.trecho] > i) return;
        k.acUsuario.push(o.id);
      });
    });
    return kits;
  }
  /* as ops que tiram o kit: acessórios primeiro (devolvem o tubo inteiro), depois tubos, peças e famílias */
  function opsRemover(k) {
    /* JUNÇÃO 18/10/2026: o `.filter` estava DEPOIS do "// hid:ok" (virou comentário) — a metade nova do tubo dividido
       pelo acessório do kit entrava na lista de apagar; o apagar do acessório já a emenda de volta */
    var ordem = { acessorio: 0, trecho: 1, peca: 2, familia: 3 }, ids = k.vivos.filter(function (id) { return !k.ids[id].novo; });   // hid:ok ordem de remoção (acessório devolve o tubo inteiro)
    /* o acessório que o USUÁRIO inseriu num tubo do kit sai primeiro (emenda o tubo); sem isto a metade e o registro
       ficavam soltos depois de refazer o kit (COLOCAÇÃO × PROJETO INTELIGENTE) */
    var doUsuario = arr(k.acUsuario).map(function (id) { return { op: "apagar", id: id, kit: k.famInst, kitParte: "remover" }; });
    return doUsuario.concat(ids.sort(function (a, b) { return ordem[k.ids[a].op] - ordem[k.ids[b].op]; }).map(function (id) { return { op: "apagar", id: id, kit: k.famInst, kitParte: "remover" }; }));
  }
  /* KIT DESATUALIZADO (11/12/2026): o projeto salvo com o kit ANTIGO da máquina de lavar roupa (ralo seco de 2 UHC / DN 40, sem marca de versão) não se refaz sozinho — só avisa */
  function desatualizados(ops) {
    var vistos = {}, out = [], K = kits();
    achatar(ops).forEach(function (o) {
      if (!o || o.kit == null || !o.kitParte || !K[o.kitTipo] || K[o.kitTipo].versao == null) return;
      var k = vistos[o.kit] || (vistos[o.kit] = { tipo: o.kitTipo, ver: null, ralo: false, id: String(o.kit) });
      if (o.kitVer != null) k.ver = o.kitVer;
      if (o.op === "peca" && o.kitParte === "ralo") k.ralo = true;
    });
    Object.keys(vistos).forEach(function (id) { var k = vistos[id]; if (k.ver == null || k.ver < K[k.tipo].versao) out.push({ famInst: id, tipo: k.tipo, texto: "kit da máquina de lavar desatualizado (ralo seco de 2 UHC, DN 40) — refaça o kit: a espera agora é o aparelho da NBR 8160 (3 UHC, DN 50)" }); });
    return out;
  }
  function reconciliar(e) {
    e = e || {};
    var estado = e.estado || {}, ks = kitsDoModelo(e.ops), out = [], porId = {}, gerados = {};
    arr(estado.familias).forEach(function (f) { porId[String(f.id)] = f; });
    /* as peças que o projeto inteligente gerou (kit, ambiente, rede, prédio): o kit não as "aproveita" como ralo do usuário */
    achatar(e.ops).forEach(function (o) { if (o && o.id != null && (o.kit != null || (o.amb != null && o.ambParte !== "reaproveitada") || o.rede != null || o.predio != null)) gerados[String(o.id)] = 1; });
    Object.keys(ks).forEach(function (f) {
      var k = ks[f], fi = porId[f];
      if (!k.vivos.length) return;
      if (!fi) { out.push({ acao: "remover", famInst: f, ops: opsRemover(k), manual: k.manual, motivo: "o aparelho " + f + " foi apagado" }); return; }
      var assAgora = assinatura(fi), mesmaPose = k.ass === assAgora;
      if (mesmaPose) return;
      var g = gerar({ estado: estado, avaliarFam: e.avaliarFam, famInst: f, parametros: e.parametros, vizinhos: e.vizinhos ? e.vizinhos(f) : null, manterAltura: true, gerados: gerados });
      /* o kit novo pode mover o aparelho (chuveiro na altura CH): se a pose ATUAL já é a pose que o kit pede, nada mudou */
      if (g.assinatura === k.ass) return;
      out.push({ acao: "atualizar", famInst: f, ops: opsRemover(k).concat(g.ops), manual: k.manual, motivo: "o aparelho " + f + " mudou (posição, giro ou tipo)", kit: g });
    });
    if (e.novos) arr(e.novos).forEach(function (f) {
      if (ks[f] && ks[f].vivos.length) return;
      var fi = porId[f]; if (!fi || !tipoDaFamilia(fi.famId, fi.tipoId)) return;
      var g = gerar({ estado: estado, avaliarFam: e.avaliarFam, famInst: f, parametros: e.parametros, vizinhos: e.vizinhos ? e.vizinhos(f) : null, gerados: gerados });
      if (g.ops.length) out.push({ acao: "gerar", famInst: f, ops: g.ops, manual: false, motivo: "aparelho novo", kit: g });
    });
    return out;
  }

  /* ============================================ CÁLCULO: o que o dimensionamento lê do kit
     A válvula e a torneira da pia/tanque são o PONTO DE UTILIZAÇÃO do aparelho (a pressão mínima da peça é na
     entrada dela); a descida da válvula é DESCARGA (depois da válvula), não rede pressurizada. */
  function aparelhosForcados(ops) {
    var o = {}, K = kits();
    achatar(ops).forEach(function (x) {
      if (x.op === "instancia" && x.kit != null && K[x.kitTipo] && K[x.kitTipo].ancora) { o[x.kit] = x.kitTipo; return; }
      if (x.op !== "familia" || x.kit == null) return;
      if (x.kitParte === "valvula") o[x.id] = "bacia_valvula";
      else if (x.kitParte === "torneira" && K[x.kitTipo]) o[x.id] = x.kitTipo;
    });
    /* CASO B (15/11/2026): o USO do aparelho (cuba de lavanderia = tanque; Uso escrito manda) vale também no cálculo — esgoto (UHC, DN mínimo,
       destino) e água (vazão/peso da tabela af.aparelhos; pia e tanque têm hoje a mesma linha, mas o rótulo e a consistência são os do Uso) */
    try {
      var BEk = dep("BimEdit", "./bimedit.js");
      if (BEk && BEk.aplicar) {
        var est = BEk.aplicar(ops);
        arr(est.familias).forEach(function (f) {
          if (o[f.id] != null) return;
          var tk = tipoDaFamilia(f.famId, f.tipoId); if (!tk) return;
          var amb = ambienteDe(est, f), u = aparelhoDoElemento(f, tk, amb && amb.nome);
          if (u.origem !== "kit" && u.aparelho !== aparelhoNorma(tk)) o[f.id] = u.aparelho;
        });
      }
    } catch (eU) {}
    return o;
  }
  /* o ramal exclusivo e a descida da válvula ficam na BITOLA DA VÁLVULA (catálogo): o cálculo verifica e não reduz
     (reduzir para DE 40 deixava a válvula de 1 1/2" ligada num tubo menor que a rosca dela) */
  /* dnPressao: o tubo que cresceu para dar pressão sem subir a caixa (js/hidsemsubir.js) — o cálculo seguinte não o devolve ao DN de antes */
  /* ⚠ o DN de pressão vale para o tubo de HOJE: Traçar de novo recria os mesmos ids, e a marca do tubo que saiu travava o novo no DN de antes (a bomba ficava sem pressão na entrada) */
  function travados(ops) { var o = [], pr = {}; achatar(ops).forEach(function (x) { if (x.id != null && (x.op === "trecho" || x.op === "instAlterar" && x.dn != null || x.op === "apagar")) { if (x.dnPressao) pr[x.id] = 1; else delete pr[x.id]; } if (x.kit != null && x.op === "trecho" && (x.kitParte === "valvula" || x.kitParte === "descida")) { o.push(x.id); o.push(x.id + "b"); } }); Object.keys(pr).forEach(function (id) { o.push(id); }); return o; }
  /* FRENTE H8 (21/10/2026): as SAÍDAS LIVRES da caixa d'água (js/hidbarrilete.js — extravasor, limpeza, ventilação do barrilete,
     espera do alimentador da boia e o respiro do boiler) também saem do cálculo: não são rede pressurizada a jusante da saída (o
     HidAF avisaria "trechos sem ligação com a alimentação" e a ventilação seria um ramal sem consumo) */
  var BAR_FORA = { extravasor: 1, limpeza: 1, ventilacao: 1, alimentacao: 1, respiro: 1 };
  function idsDescida(ops) { var s = {}; achatar(ops).forEach(function (x) { if (x.op !== "trecho") return; if (x.kit != null && x.kitParte === "descida") s[x.id] = 1; if (x.bar != null && BAR_FORA[x.barParte]) s[x.id] = 1; });
    /* o registro num desses trechos (a limpeza, a entrada da boia) sai junto, com a metade que ele criou (novoId) */
    achatar(ops).forEach(function (x) { if (x.op === "acessorio" && x.bar != null && x.trecho != null && s[x.trecho]) { s[x.id] = 1; if (x.novoId != null) s[x.novoId] = 1; } });
    return s; }
  function paraCalculo(estado, ops) {
    var fora = idsDescida(ops); if (!Object.keys(fora).length || !estado || !estado.instalacoes) return estado;
    var e2 = {}; Object.keys(estado).forEach(function (k) { e2[k] = estado[k]; });
    var inst = {}; Object.keys(estado.instalacoes).forEach(function (k) { inst[k] = estado.instalacoes[k]; });
    inst.trechos = arr(estado.instalacoes.trechos).filter(function (t) { return !fora[t.id]; });
    /* ⚠ 24/12/2026: o ramo que sai do cálculo (a ventilação do barrilete) não consome, mas o TÊ dele continua no caminho da água. Sem esta marca o nó
       ficava com dois tubos e a perda era a de um joelho (DN 50: 3,20 m contra os 7,30 m do tê de saída bilateral): conta a favor da pressão. */
    inst.ramosMortos = [];
    arr(estado.instalacoes.trechos).forEach(function (t) {
      if (!fora[t.id]) return;
      [["p1", "p2"], ["p2", "p1"]].forEach(function (k) {
        var P = t[k[0]], Q = t[k[1]];
        if (!inst.trechos.some(function (u) { return u.sistema === t.sistema && [u.p1, u.p2].some(function (q) { return Math.abs(q.x - P.x) + Math.abs(q.y - P.y) + Math.abs(q.z - P.z) <= 0.02; }); })) return;   // hid:ok o TOL do biminst (mesmo nó)
        inst.ramosMortos.push({ trecho: t.id, sistema: t.sistema, dn: t.dn, x: P.x, y: P.y, z: P.z, dir: { x: Q.x - P.x, y: Q.y - P.y, z: Q.z - P.z } });
      });
    });
    if (estado.instalacoes.acessorios) inst.acessorios = arr(estado.instalacoes.acessorios).filter(function (a) { return !fora[a.id]; });
    e2.instalacoes = inst;
    return e2;
  }
  /* as decisões automáticas que o memorial descreve (kits vivos + ambientes ligados) */
  function decisoesDoModelo(estado, avaliarFam, ops) {
    var ks = kitsDoModelo(ops), out = [];
    Object.keys(ks).forEach(function (f) {
      if (!ks[f].vivos.length || !famDe(estado, f)) return;
      var g = gerar({ estado: estado, avaliarFam: avaliarFam, famInst: f });
      out.push({ famInst: f, tipo: g.tipo, nome: (kits()[g.tipo] || {}).nome || g.tipo, decisoes: g.decisoes, pendencias: g.pendencias, fontes: g.fontes });
    });
    return out;
  }

  var HidKit = {
    VERSAO: 1, GEO_KIT: GEO_KIT,
    kits: kits, tipoDaFamilia: tipoDaFamilia, apelidarFamilia: apelidarFamilia, aparelhoNorma: aparelhoNorma, aparelhoDoElemento: aparelhoDoElemento, USO_ROTULO: USO_ROTULO, altura: altura, alturaEsgoto: alturaEsgoto, alturaInstalacao: alturaInstalacao, aparelhoEsDe: aparelhoEsDe, gerar: gerar, reconciliar: reconciliar, kitsDoModelo: kitsDoModelo, achatar: achatar,
    aparelhosForcados: aparelhosForcados, paraCalculo: paraCalculo, travados: travados, decisoesDoModelo: decisoesDoModelo, assinatura: assinatura, desatualizados: desatualizados,
    _int: { pisoDe: pisoDe, tetoDe: tetoDe, paredeDe: paredeDe, paredes: paredes, vizinhosDe: vizinhosDe, conectores: conectores, deDaBitola: deDaBitola, bitolaDoTipo: bitolaDoTipo, ambienteDe: ambienteDe, geo: geo }
  };
  global.HidKit = HidKit;
  if (typeof module !== "undefined" && module.exports) module.exports = HidKit;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
