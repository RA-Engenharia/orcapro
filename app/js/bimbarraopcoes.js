/* =====================================================================
 * bimbarraopcoes.js — a BARRA DE OPÇÕES da ferramenta, fina, sob a fita do
 * BIM (prévia do modelador, 09/10/2026).
 *
 * Pedido do Rogério: "quando você clica na parede, mostra um painel nosso de
 * edição, feio pra caramba — aquele painel não tem que mostrar. Antes de
 * começar a modelagem, cliquei na parede (a ferramenta), já posso configurar o
 * que eu quero: o ortogonal, tudo que precisa. E já vem pré-definido:
 * ortogonal configurado, snap configurado, o padrão é o que estava anterior;
 * a maioria das vezes a gente usa 45°, 90°, 180°."
 *
 * O QUE MORA AQUI
 *   · MOTOR PURO (Node-testável, tools/test-bimbarraopcoes.js): a
 *     configuração de cada ferramenta (padrão da primeira vez e a última
 *     usada, lembrada POR FERRAMENTA e POR USUÁRIO), e a conta do ângulo:
 *     ortogonal e incrementos.
 *   · A TELA: a barra contextual (Parede: tipo, nível, altura, linha de
 *     localização, encadear, deslocamento, raio; o grupo Desenhar com as
 *     formas do js/bimdesenho.js). Propriedades continuam no painel
 *     lateral (o tipo e os parâmetros da peça); a barra é do COMANDO em curso.
 *   · DESDE 14/10/2026 a PRECISÃO (Ortogonal, Incrementos, Snaps e Grade) é
 *     UM estado só (`precisao()`, `precisaoMudar()`, `assinar()`), gravado por
 *     usuário, mostrado e mudado na barra de BAIXO do BIM (js/bimbarrasnaps.js)
 *     e lido por toda ferramenta de criar — `cfg(sub)` devolve os mesmos campos
 *     de antes, vindos dele.
 *
 * A REGRA DO ÂNGULO (a mesma na planta e no 3D)
 *   Os incrementos (15°, 30°, 45°, 90°, 180°; padrão 45°, 90° e 180°) dizem
 *   em que ângulos o traço anda: os múltiplos de cada um que está marcado.
 *   · Ortogonal LIGADO: o traço só anda nesses ângulos (trava dura) — o
 *     cursor é projetado na direção permitida mais perto.
 *   · Ortogonal DESLIGADO: o ângulo é livre, mas a ±5° de um ângulo
 *     permitido o traço é atraído para ele.
 *   · Shift inverte a trava enquanto está apertado.
 *   Convenção do ângulo = a do js/bimprecisao.js (atan2(−dz, dx), a do rotY
 *   das caixas): o "45°" da barra é o 45° que a parede recebe.
 *
 * ⚠ Lembrar a configuração é PREFERÊNCIA do aparelho (localStorage, com
 *   try/catch): navegador sem armazenamento usa o padrão e segue — nunca
 *   trava a ferramenta.
 * ===================================================================== */
(function (global) {
  "use strict";

  var CHAVE = "orcapro:bim:barra-opcoes:v1";
  var INCREMENTOS = [15, 30, 45, 90, 180];
  var PADRAO_INC = [45, 90, 180];
  var JANELA = 5;   /* graus de atração com o ortogonal desligado */
  /* os tipos de snap (14/10/2026: os snaps completos — a mesma lista do js/bimprecisao.js TIPOS; este
     arquivo não depende dele para o teste em Node). A FACE nasce desligada: o ponto na face do modelo
     importado tira o clique do plano de trabalho — quem quer liga no menu. */
  var TIPOS_SNAP = ["fim", "intersecao", "meio", "centro", "centroide", "quadrante", "insercao", "no",
                    "perpendicular", "tangente", "aparente", "extensao", "paralelo", "rastreamento", "eixo", "proximo", "grade",
                    "eixos", "vertice", "aresta", "face"];
  var TIPO_PADRAO = {}; TIPOS_SNAP.forEach(function (t) { TIPO_PADRAO[t] = t !== "face"; });
  function tipoDe(T, t) { return T && typeof T[t] === "boolean" ? T[t] : TIPO_PADRAO[t]; }
  /* ferramentas de TRAÇO: têm ponto base, então o ortogonal e os incrementos valem (a cobertura não:
     o 2º clique dela é o canto OPOSTO, uma diagonal — travar faria todo telhado quadrado) */
  var TRACO = { parede: 1, viga: 1, eixo: 1, laje: 1, furo: 1, forro: 1, guarda: 1, escada: 1, rampa: 1, trelica: 1, inst: 1,
                extrusao: 1, varredura: 1, mover: 1, copiar: 1, espelhar: 1, girar: 1, matriz: 1, cota: 1, separador: 1 };
  var ROTULOS = { "cob-descida": "Posicionar descida", parede: "Parede", laje: "Laje", furo: "Furo na laje", forro: "Forro", pilar: "Pilar", viga: "Viga", eixo: "Eixo", escada: "Escada",
                  rampa: "Rampa", trelica: "Treliça", guarda: "Guarda-corpo", familia: "Componente", inst: "Instalações", cobertura: "Cobertura",
                  mover: "Mover", copiar: "Copiar", espelhar: "Espelhar", girar: "Girar", matriz: "Matriz", cota: "Cota", apagar: "Apagar",
                  anotar: "Anotar", ambiente: "Ambiente", separador: "Separador de ambiente", extrusao: "Extrusão", revolucao: "Revolução",
                  varredura: "Varredura", unir: "Unir", subtrair: "Subtrair", empurrar: "Empurrar/puxar", volprops: "Propriedades do volume",
                  telhado: "Telhado", fundacao: "Fundação", "met-pronta-colocar": "Peça pronta" };
  var VOL = { extrusao: 1, revolucao: 1, varredura: 1, unir: 1, subtrair: 1, empurrar: 1, volprops: 1 };

  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function clone(o) { return o == null ? o : JSON.parse(JSON.stringify(o)); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function fmt(v, c) { return (Math.round(v * Math.pow(10, c == null ? 2 : c)) / Math.pow(10, c == null ? 2 : c)).toFixed(c == null ? 2 : c).replace(".", ","); }
  function fmtAng(g) { var r = Math.round(g * 10) / 10; return String(r).replace(".", ",") + "°"; }

  /* ------------------------------------------------------------ CONFIGURAÇÃO */
  /* o padrão da PRIMEIRA vez (o pedido: ortogonal e snaps ligados, 45°, 90° e 180°) */
  function padrao(sub) {
    return { orto: true, inc: PADRAO_INC.slice(), snap: true, tipos: null, grade: true, passo: 0.10,
             forma: "linha", encadear: true, desloc: 0, raio: 0, linhaLoc: "eixo", lados: 6, virar: false, mao: false,
             unir: true,   /* UNIÃO (js/bimuniao.js): a parede nova une com as que encontra — ligado por padrão */
             marcar: true };   /* MARCADOR AUTOMÁTICO (js/bimmarcaauto.js, Fase 2): porta e janela nascem com o identificador — ligado por padrão */
  }
  /* o que vem do armazenamento passa pela mesma peneira: lixo vira o padrão daquele campo */
  function sanear(c, sub) {
    var p = padrao(sub), o = {};
    c = c && typeof c === "object" ? c : {};
    o.orto = typeof c.orto === "boolean" ? c.orto : p.orto;
    var inc = Array.isArray(c.inc) ? c.inc.map(Number).filter(function (g) { return INCREMENTOS.indexOf(g) >= 0; }) : null;
    o.inc = inc ? INCREMENTOS.filter(function (g) { return inc.indexOf(g) >= 0; }) : p.inc;   /* em ordem, sem repetir */
    o.snap = typeof c.snap === "boolean" ? c.snap : p.snap;
    if (c.tipos && typeof c.tipos === "object") { o.tipos = {}; TIPOS_SNAP.forEach(function (t) { o.tipos[t] = tipoDe(c.tipos, t); }); } else o.tipos = null;
    o.grade = typeof c.grade === "boolean" ? c.grade : p.grade;
    var ps = num(c.passo, p.passo); o.passo = ps > 0 && ps <= 10 ? ps : p.passo;
    o.forma = typeof c.forma === "string" && /^[a-zA-Z0-9_-]{1,40}$/.test(c.forma) ? c.forma : p.forma;
    o.encadear = typeof c.encadear === "boolean" ? c.encadear : p.encadear;
    var dl = num(c.desloc, 0); o.desloc = Math.abs(dl) <= 50 ? dl : 0;
    var ra = num(c.raio, 0); o.raio = ra >= 0 && ra <= 100 ? ra : 0;
    o.linhaLoc = typeof c.linhaLoc === "string" && /^[a-zA-Z]{1,20}$/.test(c.linhaLoc) ? c.linhaLoc : p.linhaLoc;
    var la = Math.round(num(c.lados, p.lados)); o.lados = la >= 3 && la <= 64 ? la : p.lados;
    o.virar = !!c.virar; o.mao = !!c.mao;
    o.unir = typeof c.unir === "boolean" ? c.unir : p.unir;
    o.marcar = typeof c.marcar === "boolean" ? c.marcar : p.marcar;
    return o;
  }

  /* ------------------------------------------------- A PRECISÃO É UMA SÓ (14/10/2026)
   * Pedido do Rogério: "os botões de snap ficam lá embaixo, na barra de baixo, e o que
   * deixa a linha na horizontal/vertical também — para qualquer coisa que for criar".
   * Ortogonal, incrementos de ângulo, snaps (geral e por tipo), grade e passo deixaram de
   * ser memória POR FERRAMENTA: viraram UM estado, gravado por usuário, que a barra de
   * baixo (js/bimbarrasnaps.js) mostra e muda e que TODA ferramenta de criar lê. Quem
   * pergunta `cfg(sub)` continua recebendo os mesmos campos (a API não mudou) — eles só
   * vêm deste estado, e não mais da ferramenta. ⚠ Antes, ligar o ortogonal na parede e
   * armar a viga trazia o ortogonal desligado de novo: a pessoa não sabia em que estado
   * estava. Um estado só, sempre à vista embaixo, é o que acaba com isso. */
  var CAMPOS_PREC = ["orto", "inc", "snap", "tipos", "grade", "passo", "vinculos", "vincInst"];   /* VÍNCULOS (js/bimvinculos.js): o que está amarrado acompanha — ligado por padrão */
  var FORTE = { fim: 1, intersecao: 1, meio: 1, centro: 1, perpendicular: 1,
                centroide: 1, quadrante: 1, insercao: 1, no: 1, tangente: 1, aparente: 1, paralelo: 1, rastreamento: 1 };   /* snaps completos: o paralelo e a guia do rastreamento também mandam na direção */
  function sanearPrec(c) {
    var p = padrao(), o = {};
    c = c && typeof c === "object" ? c : {};
    o.orto = typeof c.orto === "boolean" ? c.orto : p.orto;
    var inc = Array.isArray(c.inc) ? c.inc.map(Number).filter(function (g) { return INCREMENTOS.indexOf(g) >= 0; }) : null;
    o.inc = inc ? INCREMENTOS.filter(function (g) { return inc.indexOf(g) >= 0; }) : p.inc;
    o.snap = typeof c.snap === "boolean" ? c.snap : p.snap;
    var T = c.tipos && typeof c.tipos === "object" ? c.tipos : {};
    o.tipos = {}; TIPOS_SNAP.forEach(function (t) { o.tipos[t] = tipoDe(T, t); });
    o.grade = typeof c.grade === "boolean" ? c.grade : p.grade;
    o.tipos.grade = o.grade;   /* "Grade" é um só: o botão e o tipo de snap andam juntos */
    var ps = num(c.passo, p.passo); o.passo = ps > 0 && ps <= 10 ? ps : p.passo;
    o.vinculos = typeof c.vinculos === "boolean" ? c.vinculos : true;   /* sem o campo (quem usava antes): ligado */
    o.vincInst = typeof c.vincInst === "boolean" ? c.vincInst : true;   /* a parede leva as peças e os tubos presos nela (js/hidseguirparede.js) */
    return o;
  }

  /* ------------------------------------------------------------ O ÂNGULO */
  function norm360(g) { var t = g % 360; if (t < 0) t += 360; return Math.abs(t - 360) < 1e-9 ? 0 : t; }
  function difAng(a, b) { var d = Math.abs(norm360(a) - norm360(b)); return d > 180 ? 360 - d : d; }
  /* o ângulo permitido mais perto de `g` (múltiplos de cada incremento marcado; sem nenhum, 90°) */
  function maisPerto(g, inc) {
    var L = inc && inc.length ? inc : [90], melhor = null, dm = Infinity;
    L.forEach(function (passo) {
      var a = norm360(Math.round(g / passo) * passo), d = difAng(g, a);
      if (d < dm - 1e-9) { dm = d; melhor = a; }
    });
    return { graus: melhor, dif: dm };
  }
  /* graus (0..360) → { graus, travado }: a regra do cabeçalho */
  function ajustarAngulo(g, cfg, shift) {
    cfg = cfg || padrao();
    var travar = !!cfg.orto !== !!shift, m = maisPerto(norm360(g), cfg.inc);
    if (travar) return { graus: m.graus, travado: true };
    if (cfg.inc && cfg.inc.length && m.dif <= JANELA) return { graus: m.graus, travado: true };
    return { graus: norm360(g), travado: false };
  }
  function grausDe(base, p) { var g = Math.atan2(-(p.z - base.z), p.x - base.x) * 180 / Math.PI; return norm360(g); }
  /* o ponto do cursor ajustado: na direção permitida, PROJETADO nela (o cursor
     fica em cima da linha) — o comprimento é o da projeção */
  function ajustarPonto(base, p, cfg, shift) {
    if (!base || !p || !fin(base.x) || !fin(base.z) || !fin(p.x) || !fin(p.z)) return { p: p, graus: null, dist: 0, travado: false };
    var dx = p.x - base.x, dz = p.z - base.z, d = Math.sqrt(dx * dx + dz * dz);
    if (d < 1e-9) return { p: { x: p.x, z: p.z }, graus: null, dist: 0, travado: false };
    var g = grausDe(base, p), a = ajustarAngulo(g, cfg, shift);
    if (!a.travado) return { p: { x: p.x, z: p.z }, graus: g, dist: d, travado: false };
    var r = a.graus * Math.PI / 180, ux = Math.cos(r), uz = -Math.sin(r), L = dx * ux + dz * uz;
    if (L < 0) L = 0;
    return { p: { x: base.x + ux * L, z: base.z + uz * L }, graus: a.graus, dist: L, travado: true };
  }
  /* com o ângulo travado e a GRADE ligada, o COMPRIMENTO anda no passo da grade (3,00 m e não
     2,97 m): projetar o ponto da grade na direção travada dava um comprimento quebrado, e a
     parede a 45° saía com 2,97 m — o número que ninguém desenha de propósito */
  function arredondar(base, aj, passo) {
    if (!aj || !aj.travado || !(passo > 0) || aj.graus == null) return aj;
    var L = Math.round(aj.dist / passo) * passo, r = aj.graus * Math.PI / 180;
    L = Math.round(L * 1e6) / 1e6;
    return { p: { x: base.x + Math.cos(r) * L, z: base.z - Math.sin(r) * L }, graus: aj.graus, dist: L, travado: true };
  }

  /* ------------------------------------------------------------ ARMAZENAMENTO */
  function armazenamento() { try { return global.localStorage || null; } catch (e) { return null; } }
  function usuario() {
    try { var u = global.Auth && global.Auth._usuario; return u ? String(u.uid || u.email || "local").slice(0, 80) : "local"; } catch (e) { return "local"; }
  }

  var BimBarraOpcoes = {
    CHAVE: CHAVE, INCREMENTOS: INCREMENTOS, PADRAO_INC: PADRAO_INC, JANELA: JANELA, TRACO: TRACO, TIPOS_SNAP: TIPOS_SNAP, TIPO_PADRAO: TIPO_PADRAO, CAMPOS_PREC: CAMPOS_PREC,
    padrao: padrao, sanear: sanear, sanearPrec: sanearPrec, ajustarAngulo: ajustarAngulo, ajustarPontoCom: ajustarPonto, arredondar: arredondar, grausDe: grausDe, maisPerto: maisPerto,
    _armaz: null,      /* teste: troca o localStorage */
    _cache: null,
    _ouvintes: [],
    _chave: function () { return CHAVE + ":" + usuario(); },
    _ler: function () {
      if (this._cache && this._cache.k === this._chave()) return this._cache.v;
      var a = this._armaz || armazenamento(), v = null;
      try { v = a ? JSON.parse(a.getItem(this._chave()) || "null") : null; } catch (e) { v = null; }
      if (!v || typeof v !== "object" || typeof v.ferr !== "object" || !v.ferr) v = { v: 1, ferr: {} };
      /* MIGRAÇÃO (14/10/2026): quem já usava a barra antiga tinha a precisão gravada POR
         ferramenta. O estado único nasce da PAREDE (a ferramenta mais usada), senão da primeira
         gravada, senão do padrão. A memória antiga das ferramentas fica onde está (nada apagado). */
      if (!v.prec || typeof v.prec !== "object") {
        var fonte = v.ferr.parede || v.ferr[Object.keys(v.ferr)[0]] || null;
        v.prec = sanearPrec(fonte);
      } else v.prec = sanearPrec(v.prec);
      this._cache = { k: this._chave(), v: v };
      return v;
    },
    _salvar: function (v) {
      var a = this._armaz || armazenamento();
      try { if (a) a.setItem(this._chave(), JSON.stringify(v)); } catch (e) { /* armazenamento cheio: fica na memória até fechar */ }
    },
    /* ---------------------------------------- o ESTADO ÚNICO da precisão */
    precisao: function () { return clone(this._ler().prec); },
    /* muda um ou mais campos ({ orto, inc, snap, tipos, grade, passo }); devolve o estado novo.
       Só avisa quem escuta quando algo mudou de verdade (idempotente). */
    precisaoMudar: function (patch) {
      var v = this._ler(), atual = v.prec, novo = clone(atual);
      patch = patch && typeof patch === "object" ? patch : {};
      CAMPOS_PREC.forEach(function (f) {
        if (!(f in patch)) return;
        if (f === "tipos") { var T = patch.tipos || {}; Object.keys(T).forEach(function (t) { if (TIPOS_SNAP.indexOf(t) >= 0) novo.tipos[t] = T[t] !== false; }); if ("grade" in T && !("grade" in patch)) novo.grade = T.grade !== false; }
        else novo[f] = patch[f];
      });
      novo = sanearPrec(novo);
      if (JSON.stringify(novo) === JSON.stringify(atual)) return clone(atual);
      v.prec = novo; this._salvar(v);
      var copia = clone(novo);
      this._ouvintes.slice().forEach(function (fn) { try { fn(clone(copia)); } catch (e) {} });
      return copia;
    },
    /* liga/desliga orto, snap ou grade; um TIPO de snap com `tipo:<nome>` */
    alternar: function (campo) {
      var p = this.precisao(), o = {};
      if (/^tipo:/.test(campo)) { var t = campo.slice(5); if (TIPOS_SNAP.indexOf(t) < 0) return null; o.tipos = {}; o.tipos[t] = !p.tipos[t]; if (t === "grade") o.grade = !p.tipos[t]; return this.precisaoMudar(o).tipos[t]; }
      if (campo !== "orto" && campo !== "snap" && campo !== "grade" && campo !== "vinculos" && campo !== "vincInst") return null;
      o[campo] = !p[campo];
      return this.precisaoMudar(o)[campo];
    },
    /* "Marcar todos" / "Nenhum" do menu da barra de baixo: todos os tipos de uma vez (o Snap geral fica como está) */
    tiposTodos: function (on) { var T = {}; TIPOS_SNAP.forEach(function (t) { T[t] = !!on; }); return this.precisaoMudar({ tipos: T, grade: !!on }); },
    /* o snap geral está ligado E este tipo também? (sem tipo: só o geral) */
    snapLigado: function (t) { var p = this._ler().prec; return !!p.snap && (t == null || p.tipos[t] !== false); },
    /* quem precisa repintar quando a precisão muda (as barras, o desenho de precisão) */
    assinar: function (fn) {
      if (typeof fn !== "function") return function () {};
      var L = this._ouvintes; L.push(fn);
      return function () { var i = L.indexOf(fn); if (i >= 0) L.splice(i, 1); };
    },
    /* a configuração da ferramenta: a última usada (ou o padrão da primeira vez) nos campos
       DA ferramenta, e a precisão do estado único (os mesmos campos de sempre) */
    cfg: function (sub) {
      var k = String(sub || "geral"), v = this._ler(), o = sanear(v.ferr[k], k), p = v.prec;
      CAMPOS_PREC.forEach(function (f) { o[f] = clone(p[f]); });
      return o;
    },
    /* grava a ferramenta (só ela: as outras ficam como estão); a precisão que vier junto vai
       para o estado único (quem gravava a cfg inteira continua funcionando) */
    gravar: function (sub, c) {
      var k = String(sub || "geral"), v = this._ler(), s = sanear(c, k), pat = {};
      CAMPOS_PREC.forEach(function (f) { if (c && typeof c === "object" && f in c && c[f] != null) pat[f] = s[f]; delete s[f]; });
      if (pat.tipos === null) delete pat.tipos;
      v.ferr[k] = s;
      this._salvar(v);
      if (Object.keys(pat).length) this.precisaoMudar(pat);
      return this.cfg(k);
    },
    mudar: function (sub, campo, valor) {
      if (CAMPOS_PREC.indexOf(campo) >= 0) { var o = {}; o[campo] = valor; this.precisaoMudar(o); return this.cfg(sub); }
      var c = this.cfg(sub); c[campo] = valor; return this.gravar(sub, c);
    },
    /* o ponto ajustado pela configuração DA ferramenta (o gancho do js/bim.js e a planta usam);
       `o.grade`: o ponto veio da grade (ou de lugar nenhum) — aí o comprimento anda no passo dela */
    ajustarPonto: function (sub, base, p, shift, o) {
      var c = this.cfg(sub), aj = this.ajustarPontoCom(base, p, c, shift);
      return (o && o.grade && c.snap && c.grade) ? this.arredondar(base, aj, c.passo) : aj;
    },
    /* O PONTO DE QUALQUER FERRAMENTA DE CRIAR com a precisão única (14/10/2026): telhado e radier
       por contorno, baldrame, linha e região 2D, peça pronta em linha, cota com ponto livre…
       `o.tipoSnap`: o tipo do snap que deu o ponto — ponto NOTÁVEL (fim, interseção, meio, centro,
       perpendicular) ganha da trava, senão fechar o contorno no 1º canto puxaria a ponta para longe
       dele (a mesma regra da parede, js/bim.js editAjustarPonto); `o.shift`: inverte a trava.
       Devolve o mesmo { p, graus, dist, travado } do ajustarPontoCom. */
    travar: function (base, p, o) {
      o = o || {};
      if (!base || !p || !fin(base.x) || !fin(base.z) || !fin(p.x) || !fin(p.z)) return { p: p, graus: null, dist: 0, travado: false };
      if (o.tipoSnap && FORTE[o.tipoSnap]) return { p: { x: p.x, z: p.z }, graus: grausDe(base, p), dist: Math.sqrt(Math.pow(p.x - base.x, 2) + Math.pow(p.z - base.z, 2)), travado: false, forte: true };
      var c = this.precisao(), aj = ajustarPonto(base, p, c, !!o.shift);
      if (aj.travado && (!o.tipoSnap || o.tipoSnap === "grade") && c.snap && c.grade) aj = arredondar(base, aj, c.passo);
      return aj;
    },
    /* a ferramenta armada ENCAIXA nos EIXOS da grade (cruzamento, ponta, meio)? As da metálica e as
       peças prontas já pediam (js/metalcriarui.js, js/metalprontasui.js); a FUNDAÇÃO (sapata, bloco,
       estaca, baldrame, radier) e o PILAR de concreto também — a simulação do pórtico (14/10/2026)
       teve de "mover" a sapata para o cruzamento 1×A porque o clique não pegava o eixo. */
    EIXOS_CRIAR: { fundacao: 1, pilar: 1 },
    querEixos: function (sub) {
      if (!sub) return false;
      /* SNAPS COMPLETOS (14/10/2026): "Eixos da grade" é um tipo do menu do Snap — marcado, TODA ferramenta
         de criar encaixa nos eixos (linhas e cruzamentos); desmarcado, nenhuma */
      if (TIPOS_SNAP.indexOf("eixos") >= 0) return this.snapLigado("eixos");
      if (this.EIXOS_CRIAR[sub]) return true;
      try {
        if (global.MetalCriarUI && global.MetalCriarUI.querEixos && global.MetalCriarUI.querEixos(sub)) return true;
        if (global.MetalProntasUI && global.MetalProntasUI.querEixos && global.MetalProntasUI.querEixos(sub)) return true;
      } catch (e) {}
      return false;
    },
    ehTraco: function (sub) { return !!TRACO[sub]; },
    /* uma ferramenta de OUTRO módulo (as da metálica, js/metalcriarui.js) diz o nome que a barra
       mostra e se é de TRAÇO (tem ponto base: ortogonal, incrementos e o comprimento digitado na planta) */
    declarar: function (sub, o) {
      if (!sub || !o || typeof sub !== "string") return false;
      if (o.rotulo) ROTULOS[sub] = String(o.rotulo).slice(0, 40);
      if (o.traco) TRACO[sub] = 1; else delete TRACO[sub];
      return true;
    },
    /* sem nome próprio na tabela, o código da ferramenta vira texto de gente: "remover-pintura" aparece como "Remover pintura" */
    rotulo: function (sub) { var t = sub ? String(sub) : ""; return ROTULOS[sub] || t.charAt(0).toUpperCase() + t.slice(1).replace(/-/g, " "); },
    textoInc: function (inc) { return inc && inc.length ? inc.map(function (g) { return g + "°"; }).join(" ") : "livre"; },
    fmtAng: fmtAng
  };

  /* =====================================================================
   * A TELA — só no navegador e só com a prévia do modelador
   * ===================================================================== */
  function previa() { try { return !!(global.BimPrevia && global.BimPrevia.modelador()); } catch (e) { return false; } }
  function B() { return global.BIM || null; }
  function AU() { return global.BimArqUI || null; }
  function A() { return global.BimArq || null; }
  function PM() { return global.BimPlantaModelar || null; }
  function status(t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); } catch (e) {} }
  function ico(nome, tam) { var I = global.IconesBim || global.Icones, t = !tam || tam < 20 ? 16 : (tam > 28 ? 32 : 24); try { return I && I.get ? (I.get(nome, t) || "") : ""; } catch (e) { return ""; } }   /* só 16, 24 ou 32 (js/bimshell.js ico) */
  /* o desenho das formas, para quando o js/bimdesenho.js não manda ícone próprio */
  var GLIFO_FORMA = {
    linha: '<path d="M4 18 L20 6"/>',
    retangulo: '<rect x="4" y="6" width="16" height="12"/>',
    poligonoInscrito: '<circle cx="12" cy="12" r="8" stroke-dasharray="2 2"/><path d="M12 4 L19 8 L19 16 L12 20 L5 16 L5 8 Z"/>',
    poligonoCircunscrito: '<circle cx="12" cy="12" r="6.5" stroke-dasharray="2 2"/><path d="M12 3 L20 7.5 L20 16.5 L12 21 L4 16.5 L4 7.5 Z"/>',
    circulo: '<circle cx="12" cy="12" r="8"/>',
    arco3p: '<path d="M4 17 Q12 3 20 17"/><circle cx="4" cy="17" r="1.3"/><circle cx="12" cy="10" r="1.3"/><circle cx="20" cy="17" r="1.3"/>',
    arcoCentro: '<path d="M5 15 A8 8 0 0 1 19 15"/><circle cx="12" cy="15" r="1.3"/>',
    arcoTangente: '<path d="M3 18 L10 18 A7 7 0 0 0 17 11"/>',
    arcoConcordancia: '<path d="M5 20 L5 11 A6 6 0 0 1 11 5 L20 5"/>',
    selecionarLinhas: '<path d="M4 18 L20 6" stroke-dasharray="3 2"/><path d="M14 14 L19 19"/>'
  };
  function glifo(f) {
    if (f && typeof f.icone === "string" && /^<svg/i.test(f.icone)) return f.icone;
    var g = f && GLIFO_FORMA[f.id];
    if (g) return '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">' + g + "</svg>";
    return ico(f && f.icone, 16) || esc((f && f.rotulo || "?").slice(0, 3));
  }

  var UIst = { el: null, sub: null, menu: null, tProps: 0 };

  BimBarraOpcoes.ativa = function () { return previa() && typeof document !== "undefined"; };
  /* a barra substitui o painel antigo do editor? (gancho do js/bim.js): só com a
     prévia E com a casca montada — sem a fita não há onde a barra morar, e aí o
     painel de sempre continua sendo o único lugar das opções */
  BimBarraOpcoes.substituiPainel = function () {
    if (!this.ativa()) return false;
    try { return !!(global.BimShell && global.BimShell.raiz && global.BimShell.raiz() && global.BimShell.raiz().querySelector(".rv-fita")); } catch (e) { return false; }
  };
  /* ferramenta que não é traço do 3D: { rotulo, campos:[{id,rotulo,opcoes,valor,dica}], mudar(id,valor) }; null tira */
  BimBarraOpcoes.externa = function (x) {
    var antes = UIst.ext; UIst.ext = x && x.campos ? x : null;
    if (this.ativa()) { this.pintar(); if (!!antes !== !!UIst.ext || (antes && UIst.ext && antes.rotulo !== UIst.ext.rotulo)) this._avisarFita(); }   /* ⚠ só quando MUDA: quem chama isto a cada pintura não pode disparar outra pintura */
    return !!UIst.ext;
  };
  /* a fita acompanha a ferramenta (aba amarela, rótulo, painéis). Num fio à parte: trocar de ferramenta desarma e arma no mesmo gesto, e pintar no meio faria a aba ir e voltar */
  BimBarraOpcoes._avisarFita = function () {
    var F = global.BimFita, self = this; if (!F || !F.armou) return;
    F.armou(UIst.sub || (UIst.ext ? "externa" : null), UIst.sub ? this._nome(UIst.sub) : UIst.ext ? UIst.ext.rotulo : "");
    if (UIst.agFita) return; UIst.agFita = true;
    var vai = function () { UIst.agFita = false; try { if (self.ativa() && global.BimShell && global.BimShell.raiz && global.BimShell.raiz()) global.BimShell.pintarFita(); } catch (e) {} };
    if (global.Promise) global.Promise.resolve().then(vai); else setTimeout(vai, 0);
  };
  /* onde a barra das ferramentas de transformar (js/bimprecisaoui.js) entra */
  BimBarraOpcoes.slot = function () { var e = this._garantir(); return e ? e.querySelector('[data-bbo="slot"]') : null; };
  function tecla(k) {
    var S = global.BimShell, ev;
    try { ev = new global.KeyboardEvent("keydown", { key: k, code: k, bubbles: true, cancelable: true }); } catch (e) { return; }
    if (S) S._semRepetir = true;   /* ⚠ o Enter sem contorno para fechar repetiria o último comando da fita (js/bimshell.js _onKey) */
    try { document.body.dispatchEvent(ev); } finally { if (S) S._semRepetir = false; }
  }
  /* sai da ferramenta: o 1º Esc larga o traço, o seguinte desarma (três bastam em qualquer ferramenta) */
  BimBarraOpcoes.cancelar = function () { for (var i = 0; i < 3 && UIst.sub; i++) tecla("Escape"); return !UIst.sub; };
  /* fecha o contorno e sai da ferramenta; contorno que ainda não fecha (falta ponto) continua aberto, com a mensagem de sempre */
  BimBarraOpcoes.concluir = function () {
    var self = this; tecla("Enter");
    setTimeout(function () {
      var P = PM(), t = null, resta = false;
      try { t = P && P.api && P.api() ? P.api().traco() : null; } catch (e) { t = null; }
      if (t && (t.p1 || (t.pts && t.pts.length))) resta = true;
      if (P && P.formaPendente && P.formaPendente()) resta = true;
      if (!resta) self.cancelar();
    }, 0);
    return true;
  };
  BimBarraOpcoes.elemento = function () { return UIst.el; };
  BimBarraOpcoes.ferramenta = function () { return UIst.sub; };

  BimBarraOpcoes._garantir = function () {
    if (!this.ativa()) return null;
    var raiz = null; try { raiz = global.BimShell && global.BimShell.raiz ? global.BimShell.raiz() : null; } catch (e) { raiz = null; }
    if (!raiz) return null;
    var fita = raiz.querySelector(".rv-fita"); if (!fita) return null;
    var el = UIst.el;
    if (!el || !raiz.contains(el)) {
      el = document.createElement("div");
      el.className = "bbo"; el.setAttribute("data-bbo", "barra"); el.setAttribute("role", "toolbar"); el.setAttribute("aria-label", "Opções da ferramenta");
      el.innerHTML = '<div class="bbo-corpo" data-bbo="corpo"></div><span class="bbo-slot" data-bbo="slot"></span>';
      UIst.el = el; this._ligar(el);
    }
    var dentro = this._naFita(raiz);
    if (dentro ? el.parentNode !== fita : el.previousElementSibling !== fita) {
      if (dentro) fita.appendChild(el); else fita.parentNode.insertBefore(el, fita.nextSibling);
      el.setAttribute("data-bbo-lugar", dentro ? "fita" : "barra");
      /* o palco ganhou ou perdeu a altura da barra: o canvas do 3D se mede de novo (senão o clique cai fora) */
      try { requestAnimationFrame(function () { try { var b = B(); if (b && b.redimensionar) b.redimensionar(); if (b && b.vistasRedimensionar) b.vistasRedimensionar(); } catch (e2) {} }); } catch (e3) {}
    }
    this._vigiarLargura(el);
    return el;
  };
  /* ONDE ELA MORA (29/12/2026, pedido 263): dentro da fita, como painéis da aba amarela "Modificar | Colocar Parede" (Tipo e nível, Desenhar, Opções).
     Tela estreita (a fita é gaveta), fita recolhida e modo modelagem não têm faixa à vista: ali ela segue sendo a barra logo abaixo. */
  BimBarraOpcoes._naFita = function (raiz) {
    var larg = global.innerWidth || 1280;
    return larg > 900 && raiz.getAttribute("data-rv-fita-rec") !== "1" && raiz.getAttribute("data-rv-foco") !== "1";
  };
  BimBarraOpcoes.lugar = function () { return UIst.el && this.ativa() ? !!this._garantir() : false; };
  /* a barra mudou de largura (outra ferramenta, a gaveta de Mover/Copiar): a faixa refaz a conta do que cabe */
  BimBarraOpcoes._vigiarLargura = function (el) {
    if (UIst.roEl === el || !global.ResizeObserver) return;
    UIst.roEl = el;
    try {
      if (UIst.ro) UIst.ro.disconnect();
      UIst.ro = new global.ResizeObserver(function () {
        var e = UIst.el, S = global.BimShell; if (!e || !S || !S._ajustarFita) return;
        var w = e.getAttribute("data-bbo-lugar") === "fita" ? e.offsetWidth : 0;
        if (w === UIst.larg) return; UIst.larg = w;
        (global.requestAnimationFrame || setTimeout)(function () { try { S._ajustarFita(); } catch (e2) {} });
      });
      UIst.ro.observe(el);
    } catch (e3) { UIst.ro = null; }
  };
  /* a casca acabou de montar (gancho no js/gestao.js): a barra nasce já, com a ferramenta que estiver armada */
  BimBarraOpcoes.montar = function () {
    if (!this.ativa()) return false;
    try { var b = B(), a = b && b.planta2d ? b.planta2d() : null, t = a ? a.traco() : null; UIst.sub = t && t.on ? t.sub : null; } catch (e) { UIst.sub = null; }
    /* a PRECISÃO na barra de baixo (js/bimbarrasnaps.js) nasce junto com a casca */
    try { if (global.BimBarraSnaps && global.BimBarraSnaps.garantir) global.BimBarraSnaps.garantir(); } catch (eS) {}
    return this.pintar();
  };

  /* --------------------------------------------- campos de cada ferramenta */
  function opcoes(lista, valor) {
    function op(o) { return '<option value="' + esc(o.id) + '"' + (String(o.id) === String(valor) ? " selected" : "") + (o.inativo ? " disabled" : "") + ">" + esc(o.rotulo) + "</option>"; }
    /* 30/11/2026: a lista dos tipos de parede passou de 700 — com `grupo`, sai em <optgroup> (na ordem em que o grupo aparece; sem grupo, no topo) */
    if (!lista.some(function (o) { return o.grupo; })) return lista.map(op).join("");
    var soltos = [], ordem = [], por = {};
    lista.forEach(function (o) { if (!o.grupo) { soltos.push(o); return; } if (!por[o.grupo]) { por[o.grupo] = []; ordem.push(o.grupo); } por[o.grupo].push(o); });
    return soltos.map(op).join("") + ordem.map(function (g) { return '<optgroup label="' + esc(g) + '">' + por[g].map(op).join("") + "</optgroup>"; }).join("");
  }
  /* `rot` é o nome do painel na fita (css: ::after); a barra solta (tela estreita) mostra o .bbo-rot, menos onde `mudo` */
  function grupo(rot, html, cls, mudo) { return '<span class="bbo-grupo' + (cls ? " " + cls : "") + '"' + (rot ? ' data-bbo-grupo="' + esc(rot) + '"' : "") + ">" + (rot && !mudo ? '<span class="bbo-rot">' + esc(rot) + "</span>" : "") + html + "</span>"; }
  var X_MODO = '<svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true"><path d="M9 9 L23 23 M23 9 L9 23" fill="none" stroke="#e5484d" stroke-width="5" stroke-linecap="square"/></svg>';
  var OK_MODO = '<svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true"><path d="M7 17 L13.5 23.5 L25.5 9.5" fill="none" stroke="#2f9e44" stroke-width="5" stroke-linecap="square"/></svg>';
  /* o contorno se conclui no visto e se abandona no xis, os mesmos do Enter e do Esc (que continuam valendo) */
  function painelModo() {
    return grupo("Modo", '<button type="button" class="bbo-modo-b" data-bbo="cancelar" title="Cancelar o contorno (Esc)" aria-label="Cancelar o contorno">' + X_MODO + '</button><button type="button" class="bbo-modo-b" data-bbo="concluir" title="Concluir o contorno (Enter)" aria-label="Concluir o contorno">' + OK_MODO + "</button>", "bbo-modo", true);
  }
  function liga(id, rot, on, dica, icone) {
    return '<button type="button" class="bbo-liga" data-bbo="' + id + '" aria-pressed="' + (on ? "true" : "false") + '" title="' + esc(dica) + '">' + (icone ? ico(icone, 15) : "") + "<span>" + esc(rot) + "</span></button>";
  }
  function campoNum(id, rot, valor, un, dica, larg) {
    return '<label class="bbo-campo" title="' + esc(dica || "") + '">' + esc(rot) + ' <input data-bbo="' + id + '" inputmode="decimal" autocomplete="off" value="' + esc(valor) + '"' + (larg ? ' style="width:' + larg + '"' : "") + ">" + (un ? " " + esc(un) : "") + "</label>";
  }
  function campoSel(id, rot, lista, valor, dica) {
    return '<label class="bbo-campo" title="' + esc(dica || "") + '">' + esc(rot) + ' <select data-bbo="' + id + '">' + opcoes(lista, valor) + "</select></label>";
  }

  BimBarraOpcoes._formas = function (sub) {
    var P = PM(), D = P && P.desenho ? P.desenho() : null, L = [];
    if (!P || !P.aceitaForma || !P.aceitaForma(sub)) return L;   /* pilar, porta, escada…: um clique, sem forma */
    try { L = D && D.ferramentas ? (D.ferramentas(P.alvoForma ? P.alvoForma(sub) : sub) || []) : []; } catch (e) { L = []; }
    return L.filter(function (f) { return f && f.id; });
  };
  BimBarraOpcoes.formaAtual = function (sub) {
    var L = this._formas(sub), c = this.cfg(sub);
    if (!L.length) return null;
    var f = L.filter(function (x) { return x.id === c.forma; })[0];
    return f || L[0];
  };

  /* a esquadria que vai ser colocada: o peitoril (instância) e a altura (tipo) da família escolhida, pelo nome que a família dá
     ao vão (abertura.peitoril / abertura.altura — js/familiasra.js). null quando não há família de vão na ferramenta. */
  BimBarraOpcoes._esquadria = function () {
    var P = PM(), a = P && P.api ? P.api() : null, t = null, b = B();
    try { t = a && a.traco ? a.traco() : null; } catch (e) { t = null; }
    var fs = t && t.famSel; if (!fs || !b || !b.familiaAvaliar) return null;
    var av = null, ab = null;
    try { av = b.familiaAvaliar(fs.famId, fs.tipoId, fs.inst || {}); } catch (e2) { av = null; }
    try { ab = b.familiaAbertura ? b.familiaAbertura(fs.famId) : null; } catch (e3) { ab = null; }
    if (!av || !av.valores) return null;
    ab = ab || {};
    var v = av.valores;
    /* ⚠ `abertura` pode trazer uma CONTA em vez do nome de um parâmetro: na porta de giro a altura do vão é "Altura + Batente" (folha mais batente). Procurar
       por esse texto entre os parâmetros não achava nada, e a barra escondia a altura justamente da porta mais usada (24/12/2026). Nesse caso vale a da FOLHA,
       que é como a porta é pedida (80 x 210). */
    var daConta = typeof ab.altura === "string" && !Object.prototype.hasOwnProperty.call(v, ab.altura);
    var nP = ab.peitoril || "Peitoril", nA = daConta ? "Altura" : (ab.altura || "Altura");
    var temP = Object.prototype.hasOwnProperty.call(v, nP) && fin(+v[nP]), temA = Object.prototype.hasOwnProperty.call(v, nA) && fin(+v[nA]);
    if (!temP && !temA) return null;
    return { peitoril: temP ? +v[nP] : null, altura: temA ? +v[nA] : null, daFolha: temA && daConta, nomePeitoril: temP ? nP : null };
  };

  /* o nome no começo da barra é o do que vai ser colocado: com a Porta armada ela dizia "Componente" */
  BimBarraOpcoes._nome = function (sub) {
    var T = global.BimArqTipos, P = PM(), a = P && P.api ? P.api() : null, t = null, nome = "";
    if (sub === "familia" && T && T._atual && a) {
      try { t = a.traco ? a.traco() : null; } catch (e) { t = null; }
      if (t && t.famSel) (T.ORDEM || []).forEach(function (c) { if (!nome && String(T._atual[c] || "").indexOf(c + ":" + t.famSel.famId + ":") === 0) nome = T.CATS[c].rotulo; });
    }
    return nome || this.rotulo(sub);
  };

  BimBarraOpcoes._camposB2 = function (sub, c) {
    var U = AU(), Ar = A(), h = "";
    if (!U || !Ar || !U.ativo || !U.ativo()) return h;
    var L = [], at = null;
    try { L = U.niveis() || []; at = U.nivelAtivo(); } catch (e) { L = []; }
    var temNivel = { parede: 1, laje: 1, furo: 1, forro: 1, pilar: 1, viga: 1, escada: 1, rampa: 1, guarda: 1, familia: 1, eixo: 0, trelica: 1 };
    if (sub === "parede") {
      var tipos = global.AlvTipos ? global.AlvTipos.listar().map(function (t) { return { id: t.id, rotulo: t.rotulo, grupo: t.grupo }; }) : [];
      var G = global.Gestao, tid = G && G._alvTipoId ? G._alvTipoId : "";
      if (tipos.length) h += campoSel("tipoParede", "Tipo", tipos, tid, "Tipo de parede: espessura e camadas (o mesmo de Propriedades)");
    }
    if (sub === "laje" && Ar.TIPOS_LAJE) h += campoSel("tipoLaje", "Tipo", Ar.TIPOS_LAJE.map(function (t) { return { id: t.id, rotulo: t.rotulo }; }), (U.cfg() || {}).tipoLajeId, "Tipo de laje");
    if (temNivel[sub] && L.length && at) h += campoSel("nivel", "Nível", L.map(function (n) { return { id: String(n.id), rotulo: n.nome }; }), String(at.id), "Nível em que a peça nasce (a planta aberta passa a ser o nível)");
    if ((sub === "parede" || sub === "pilar") && Ar.nivelAcima) {
      var r = ((U.cfg() || {}).rs || {})[sub] || {}, acima = L.length && at ? Ar.nivelAcima(L, at.id) : null;
      var opS = [{ id: "", rotulo: "Não conectada" }].concat(acima ? [{ id: "acima", rotulo: "Até " + acima.nome + " (acima)" }] : [])
        .concat(L.filter(function (n) { return at && n.elevacao > at.elevacao && (!acima || String(n.id) !== String(acima.id)); }).map(function (n) { return { id: String(n.id), rotulo: "Até " + n.nome }; }));
      if (L.length && at) {
        var sup = r.sup === "acima" && !acima ? "" : (r.sup || "");
        h += campoSel("sup", "Altura", opS, sup, "Topo: preso a um nível (acompanha quando o nível muda) ou altura não conectada");
        if (!sup) {
          var hnc = r.alturaNaoConectada > 0 ? r.alturaNaoConectada : (at.peDireito > 0 ? at.peDireito : 2.8);
          h += campoNum("alturaNC", "", fmt(hnc), "m", "Altura não conectada", "3.4em");
        }
      }
    }
    return h;
  };

  BimBarraOpcoes.pintar = function () {
    var el = this._garantir(); if (!el) return false;
    var sub = UIst.sub, corpo = el.querySelector('[data-bbo="corpo"]'), slot = el.querySelector('[data-bbo="slot"]');
    el.setAttribute("data-bbo-sub", sub || "");
    if (!sub && !UIst.ext) el.setAttribute("data-bbo-vazio", "1"); else el.removeAttribute("data-bbo-vazio");
    if (!sub && UIst.ext) {   /* ferramenta de outra tela (o Detalhe na planta 2D): os campos dela na mesma barra */
      var x = UIst.ext;
      corpo.innerHTML = '<span class="bbo-nome">' + esc(x.rotulo) + "</span>" + grupo("Opções", x.campos.map(function (c2) { return campoSel("ext:" + c2.id, c2.rotulo, c2.opcoes, c2.valor, c2.dica); }).join(""), "bbo-cmd", true);
      this._fecharMenu(); return true;
    }
    if (!sub) { corpo.innerHTML = '<span class="bbo-nome bbo-vazio">Modificar</span>'; this._fecharMenu(); return true; }
    var c = this.cfg(sub), h = '<span class="bbo-nome">' + esc(this._nome(sub)) + "</span>";
    var F = global.BimFita;
    if (F && F.CONTORNO && F.CONTORNO[sub]) h += painelModo();
    var b2 = this._camposB2(sub, c);
    var esp = "";
    if (sub === "parede") {
      var LL = (A() && A().LINHAS_LOC) ? A().LINHAS_LOC.map(function (x) { return { id: x.id, rotulo: x.nome }; }) : [];
      if (LL.length) esp += campoSel("linhaLoc", "Localização", LL, c.linhaLoc, "Linha de localização: qual linha da parede é a linha que você desenha");
      esp += liga("encadear", "Encadear", c.encadear, "Cada parede continua do fim da anterior (Esc encerra o traço)");
      /* UNIÃO (js/bimuniao.js): a parede nova une com as que ela encontra — canto, T, X, emenda — e
         a planta sai sem a linha cortando o encontro. Desligado: a junta fica separada (lembrado) */
      esp += liga("unir", "Unir automaticamente", c.unir, "Ligado: a parede nova une com as que encontra (canto em L, T, X, emenda) e a planta sai sem a linha no encontro. Desligado: a junta fica separada. Para mudar depois: Propriedades › Unir nos cantos, ou Modificar › Desunir geometria.", "parede");
      esp += campoNum("desloc", "Desloc.", fmt(c.desloc), "m", "Deslocamento: a parede nasce paralela à linha clicada, a esta distância (positivo: à esquerda de quem desenha)", "3.4em");
      esp += campoNum("raio", "Raio", fmt(c.raio), "m", "Raio de concordância nos cantos do traço (0 = canto vivo)", "3.4em");
    }
    if (sub === "familia") {
      var P = PM(), fl = P && P.familiaVira ? P.familiaVira() : null;
      if (fl) esp += liga("virar", "Abrir para fora", !!fl.valor, "Lado para onde a folha abre. O Espaço passa pelas quatro posições.");
      var pf = P && P.familiaPosicao ? P.familiaPosicao() : null;
      if (pf && pf.mao != null) esp += liga("mao", "Trocar o lado da dobradiça", pf.mao, "A dobradiça (ou o lado em que a folha corre) passa para a outra ponta do vão. O Espaço passa pelas quatro posições.");
      /* PEITORIL E ALTURA (16/12/2026, Fase 1 do plano): ao colocar porta ou janela a barra só mostrava o nível e o lado da folha —
         o peitoril (de instância: cada vão tem o seu) se mudava DEPOIS, em Propriedades, peça a peça. Agora ele vai antes do clique e
         vale para as próximas; a ALTURA é do TIPO (todas as instâncias dele), então aparece só para ler — muda em Editar tipo. */
      var esqV = this._esquadria();
      if (esqV && esqV.peitoril != null) esp += campoNum("fam:peitoril", "Peitoril", fmt(esqV.peitoril), "m", "Peitoril: altura do piso até a base do vão. Vale para as próximas que você colocar (cada uma guarda o seu).", "3.4em");
      if (esqV && esqV.altura != null) esp += '<span class="bbo-campo bbo-leitura" data-bbo-ler="altura" title="Altura ' + (esqV.daFolha ? "da folha" : "do vão") + ' — é do tipo (vale para todas as deste tipo); muda em Propriedades › Editar tipo.">Altura <b>' + esc(fmt(esqV.altura)) + "</b> m</span>";
      /* MARCADOR AUTOMÁTICO (Fase 2): porta e janela nascem com o identificador (P01, J01) na planta aberta — o mesmo do
         "Identificar todos não identificados" (js/bimanot.js P5), sem precisar passar por ele depois. Ligado por padrão. */
      var MA = global.BimMarcaAuto, catMA = MA && MA.catArmada ? MA.catArmada() : null;
      if (catMA) esp += liga("marcar", "Marcador", c.marcar !== false, "Ligado: cada " + catMA + " nasce com o identificador (a marca, P01/J01) na planta aberta — um Ctrl+Z tira a peça e a etiqueta juntas. Desligado: identifique depois (Anotar › Identificar todos).", (global.Icones && global.Icones.deComando) ? global.Icones.deComando("identificar-categoria", "nota") : "nota");
    }
    if (sub === "pilar") {
      var U2 = AU(); if (U2 && U2.ativo && U2.ativo()) esp += campoNum("giroPilar", "Giro", String(+(U2.cfg() || {}).giroPilar || 0).replace(".", ","), "°", "Giro do pilar na planta", "3.4em");
    }
    /* TUBO (17/10/2026): o DESLOCAMENTO (altura de trabalho do nível) e a INCLINAÇÃO à vista e editáveis durante o
       desenho — mudar a altura no meio do traço sobe/desce na vertical no ponto atual (js/biminstui.js mudarAltura) */
    if (sub === "inst") {
      var IU = global.BimInstUI, ic = IU && IU.cfg, ISi = global.BimInst;
      if (ic && ic.ferramenta !== "peca" && ic.ferramenta !== "acessorio") {
        /* O TUBO CLICADO MANDA (23/12/2026): o sistema e o diâmetro à vista ANTES do clique — "Do tubo clicado" ou o que a pessoa escolher */
        var esT = ic.ferramenta === "tubo" && IU.escolhasTubo ? IU.escolhasTubo() : null;
        if (esT) esp += campoSel("inst:sistema", "Sistema", esT.sistema.opcoes, esT.sistema.valor, "Do tubo clicado: clique em cima de um tubo e o traço sai igual a ele. Ou escolha o sistema.") +
          campoSel("inst:dn", "Diâmetro", esT.dn.opcoes, esT.dn.valor, "Do tubo clicado: o mesmo DN do tubo onde você clicar. Ou escolha outro; a redução entra sozinha.");
        /* ELETRODUTO ENTRE CAIXAS (29/12/2026, js/elemanual.js): por cima ou pela parede, à vista antes do clique */
        if (ic.ferramenta === "eletroduto" && ic.sistema === "eletrica" && global.EleManual && IU.caminhoElet) esp += campoSel("inst:caminho", "Caminho", [{ id: "teto", rotulo: "Por cima (teto)" }, { id: "parede", rotulo: "Pela parede" }], IU.caminhoElet(), "Entre duas caixas ou tomadas: por cima (sobe até o teto) ou pela parede. Durante o traço a tecla C troca.");
        esp += campoNum("inst:cota", "Deslocamento", fmt(IU.cotaMostrada ? IU.cotaMostrada() : (IU.alturaTrabalho ? IU.alturaTrabalho(false) : ic.cota)), "m", "Altura em relação ao nível (piso). Clicando num tubo, vale a altura dele; este número é para o ponto solto. Mudar no meio do traço sobe/desce na vertical no ponto atual.", "4em");
        if (ISi && ISi.SISTEMAS[ic.sistema] && ISi.SISTEMAS[ic.sistema].gravidade) esp += campoNum("inst:incl", "Inclinação", fmt(ic.inclinacao), "%", "Inclinação do esgoto/pluvial (padrão: a mínima do DN pela norma)", "3.4em");
      }
    }
    if (global.BimSubFerr) esp += global.BimSubFerr.campos(sub, campoNum, campoSel);
    if (sub === "anotar") esp += '<label class="bbo-campo">Texto <input data-bbo="texto" maxlength="200" style="width:14em" value="' + esc((this._texto || "")) + '"></label>';
    if (VOL[sub]) {
      var vp = null; try { vp = B() && B().volumeParametros ? B().volumeParametros({}) : null; } catch (eV) { vp = null; }
      if (vp) {
        if (sub === "extrusao") esp += campoNum("vol:altura", "Altura", fmt(num(vp.altura, 1)), "m", "", "4.2em");
        if (sub === "revolucao") esp += campoNum("vol:angulo", "Ângulo", String(num(vp.angulo, 360)), "°", "", "3.6em");
        if (sub === "varredura") {
          esp += campoSel("vol:perfil", "Perfil", [{ id: "retangulo", rotulo: "Retângulo" }, { id: "circulo", rotulo: "Círculo" }], vp.perfil, "");
          if (vp.perfil === "circulo") esp += campoNum("vol:diametro", "Ø", fmt(num(vp.diametro, 0.1)), "m", "", "4em");
          else esp += campoNum("vol:largura", "L", fmt(num(vp.largura, 0.2)), "m", "", "4em") + campoNum("vol:alturaPerfil", "A", fmt(num(vp.alturaPerfil, 0.4)), "m", "", "4em");
        }
        if (sub === "extrusao" || sub === "revolucao" || sub === "varredura" || sub === "volprops") esp += '<label class="bbo-campo">Material <input data-bbo="vol:material" maxlength="60" style="width:8em" value="' + esc(vp.material || "") + '"></label>';
      }
    }
    /* a ORDEM (fixa, em uma linha): as formas, a precisão — o que se usa a cada traço — e por
       último os campos da ferramenta, que também estão em Propriedades (tela estreita corta à direita) */
    /* o grupo DESENHAR: as formas que o js/bimdesenho.js oferece para esta ferramenta */
    /* T4 (telhado paramétrico, 20/10/2026): os ícones do TELHADO — tipo (1 água, 2 águas, várias águas), modo de
       desenho (retângulo, linha, corte), a linha de referência, "Seguir inclinação de…" e as cotas (js/bimp3ui.js) */
    if (sub === "telhado" && global.BimP3UI && global.BimP3UI.barraTelhado) { try { h += global.BimP3UI.barraTelhado(); } catch (eT) {} }
    var L = this._formas(sub);
    if (L.length > 1) {
      var fa = this.formaAtual(sub);
      h += grupo("Desenhar", L.map(function (f) {
        return '<button type="button" class="bbo-forma" data-bbo="forma" data-forma="' + esc(f.id) + '" aria-pressed="' + (fa && fa.id === f.id ? "true" : "false") + '" title="' + esc(f.rotulo + (f.dica ? " — " + f.dica : "")) + '" aria-label="' + esc(f.rotulo) + '">' + glifo(f) + "</button>";
      }).join("") + (fa && /^poligono/.test(fa.id) ? campoNum("lados", "Lados", String(c.lados), "", "Número de lados do polígono", "2.6em") : ""), "bbo-desenhar");
    }
    /* PRECISÃO (14/10/2026): Ortogonal, incrementos, Snaps (e quais), Grade e passo SAÍRAM daqui —
       moram na barra de baixo (js/bimbarrasnaps.js), uma vez só, valendo para toda ferramenta de
       criar. Aqui ficam só os campos DO comando (tipo, nível, encadear, deslocamento, formas…). */
    void c;
    if (b2) h += grupo("Tipo e nível", b2, "bbo-cmd", true);
    if (esp) h += grupo("Opções", esp, "bbo-cmd", true);

    corpo.innerHTML = h;
    void slot;
    if (UIst.menu) this._abrirMenu(UIst.menu, true);
    /* FAVORITOS (Fase 2): a receita da ferramenta armada acompanha o que a barra mostra (é ela que vira "recente" ao sair) */
    try { if (global.BimFavoritosUI && global.BimFavoritosUI.aoPintarBarra) global.BimFavoritosUI.aoPintarBarra(); } catch (eFv) {}
    return true;
  };

  /* ------------------------------------------------------------ menus */
  BimBarraOpcoes._fecharMenu = function () {
    var el = UIst.el, m = el ? el.querySelector(".bbo-pop") : null;
    if (m) m.parentNode.removeChild(m);
    UIst.menu = null;
  };
  /* os menus de incrementos e de snaps desta barra saíram com a precisão (14/10/2026): eles moram
     na barra de baixo (js/bimbarrasnaps.js). Fica o nome, para quem ainda chamar não estourar. */
  BimBarraOpcoes._abrirMenu = function () { UIst.menu = null; };

  /* ------------------------------------------------------------ eventos */
  BimBarraOpcoes._ligar = function (el) {
    var self = this;
    el.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("[data-bbo]") : null; if (!b || !el.contains(b)) return;
      var k = b.getAttribute("data-bbo"), sub = UIst.sub; if (!sub) return;
      if (k === "cancelar" || k === "concluir") { self[k](); return; }
      if (k === "forma") { self.mudar(sub, "forma", b.getAttribute("data-forma")); self._aplicar(sub, "forma"); self.pintar(); return; }
      if (k === "p3") { if (global.BimP3UI && global.BimP3UI.barraClique) global.BimP3UI.barraClique(b.getAttribute("data-p3")); self.pintar(); self._repintarProps(sub); return; }
      if (k === "orto" || k === "snap" || k === "grade" || k === "encadear" || k === "virar" || k === "mao" || k === "unir" || k === "marcar") {
        var c = self.cfg(sub), v = !c[k];
        if (k === "virar") { var P = PM(); if (P && P.familiaVirar) P.familiaVirar(v); }
        if (k === "mao") { var P3 = PM(); if (P3 && P3.familiaPor) P3.familiaPor({ Mao_direita: v }); }
        self.mudar(sub, k, v); self._aplicar(sub, k); self.pintar();
        status(({ orto: v ? "Ortogonal ligado: o traço anda só nos ângulos dos incrementos." : "Ortogonal desligado: ângulo livre (atraído a ±" + JANELA + "° dos incrementos).",
                  snap: v ? "Snaps ligados." : "Snaps desligados: o ponto fica onde o cursor está.", grade: v ? "Grade ligada." : "Grade desligada.",
                  encadear: v ? "Encadear ligado: cada parede continua da anterior." : "Encadear desligado.", virar: v ? "A folha abre para fora." : "A folha abre para dentro.", mao: "A dobradiça passou para a outra ponta do vão.",
                  unir: v ? "Unir automaticamente: a parede nova une com as que encontra (sem linha no encontro)." : "Unir desligado: a parede nova nasce com a junta separada.",
                  marcar: v ? "Marcador ligado: a próxima porta/janela já nasce identificada na planta." : "Marcador desligado: a peça nasce sem identificador (Anotar › Identificar todos faz depois)." })[k]);
      }
    });
    el.addEventListener("change", function (e) {
      var t = e.target, sub = UIst.sub; if (!t) return;
      var k = t.getAttribute("data-bbo"); if (!k) return;
      if (k.indexOf("ext:") === 0) { var x = UIst.ext; if (x) { x.campos.forEach(function (c2) { if ("ext:" + c2.id === k) c2.valor = t.value; }); if (x.mudar) x.mudar(k.slice(4), t.value); } return; }
      if (!sub) return;
      self._campo(sub, k, t.value, t);
    });
    /* tela estreita: a roda do mouse rola a barra na horizontal (ela tem uma linha só) */
    el.addEventListener("wheel", function (e) {
      var corpo = el.querySelector('[data-bbo="corpo"]'); if (!corpo || corpo.scrollWidth <= corpo.clientWidth + 1 || !e.deltaY) return;
      corpo.scrollLeft += e.deltaY; e.preventDefault();
    }, { passive: false });
    el.addEventListener("keydown", function (e) {
      e.stopPropagation();   /* digitar na barra não aciona atalho do visualizador (G da grade, WASD do voo) */
      if (e.key === "Enter" && e.target && e.target.tagName === "INPUT") {
        e.preventDefault();
        /* T4: a cota do telhado confirma no Enter (o campo foi aberto digitando — o change do blur não viria) */
        var kk = e.target.getAttribute("data-bbo");
        if (kk && kk.indexOf("p3:") === 0 && UIst.sub) { self._campo(UIst.sub, kk, e.target.value, e.target); return; }
        e.target.blur();
      }
      if (e.key === "Escape") { self._fecharMenu(); if (e.target && e.target.blur) e.target.blur(); }
    });
    /* ⚠ os ouvintes do documento entram UMA vez: a casca remontada cria outra barra, e cada
       remontagem somaria um par de ouvintes (o menu fecharia N vezes, a barra repintaria N vezes) */
    if (UIst.docLigado) return;
    UIst.docLigado = true;
    document.addEventListener("pointerdown", function (e) { if (UIst.menu && UIst.el && !UIst.el.contains(e.target)) self._fecharMenu(); }, true);
    /* Propriedades mudou o tipo ou o nível: a barra acompanha */
    document.addEventListener("change", function (e) {
      if (!UIst.sub || !e.target || !e.target.closest || !e.target.closest(".rv-props")) return;
      clearTimeout(UIst.tProps); UIst.tProps = setTimeout(function () { self.pintar(); }, 60);
    });
    /* F3/F8 e os botões da barra de baixo mudam o estado ÚNICO (js/bimbarrasnaps.js): esta barra
       não mostra mais a precisão, então não há o que repintar aqui */
  };
  /* o Tubo mudou por fora (clique num tubo, fim do traço): só a barra das instalações se repinta */
  BimBarraOpcoes.pintarInst = function () { if (UIst.sub === "inst") this.pintar(); };
  BimBarraOpcoes._campo = function (sub, k, valor, alvo) {
    var U = AU();
    if (k === "fam:peitoril") {
      var pe = num(valor, NaN), apiP = PM() && PM().api ? PM().api() : null, eq = this._esquadria();
      if (!(pe >= 0 && pe <= 10) || !apiP || !eq || !eq.nomePeitoril) { if (alvo && eq && eq.peitoril != null) alvo.value = fmt(eq.peitoril); status("Peitoril entre 0 e 10 m."); return; }
      var o = {}; o[eq.nomePeitoril] = pe; apiP.famInst(o);
      status("Peitoril " + fmt(pe) + " m para as próximas.");
      this.pintar(); return;
    }
    function b2(pid, v) { if (!U || !U.mudarFerramenta) return; U.mudarFerramenta(sub, pid, v); try { if (U._sub === sub && U._repintar) U._repintar(); } catch (e) {} }
    if (k.indexOf("ex:") === 0) { if (global.BimSubFerr) global.BimSubFerr.mudar(sub, k.slice(3), valor); this.pintar(); return; }
    if (k.indexOf("p3:") === 0) { if (global.BimP3UI && global.BimP3UI.barraCampo) global.BimP3UI.barraCampo(k.slice(3), valor); this.pintar(); this._repintarProps(sub); return; }
    if (k === "tipoParede") { b2("b2f:tipoParede", valor); this.pintar(); return; }
    if (k === "tipoLaje") { b2("b2f:tipoLaje", valor); return; }
    if (k === "nivel") { b2("b2f:nivel", valor); status("Nível atual: " + (alvo && alvo.selectedOptions && alvo.selectedOptions[0] ? alvo.selectedOptions[0].textContent : valor) + "."); this.pintar(); return; }
    if (k === "sup") { b2("b2f:rs:sup", valor); this.pintar(); return; }
    if (k === "alturaNC") { var h = num(valor, NaN); if (h >= 0.1 && h <= 30) b2("b2f:rs:alturaNaoConectada", h); this.pintar(); return; }
    if (k === "giroPilar") { b2("b2f:giroPilar", num(valor, 0)); return; }
    if (k === "inst:sistema" || k === "inst:dn") { var IU3 = global.BimInstUI; if (IU3 && IU3.mudarCfg) { IU3.mudarCfg(k === "inst:dn" ? "i:dn" : "i:sistema", valor); IU3.pintarProps(); } this.pintar(); return; }
    if (k === "inst:caminho") { var IU4 = global.BimInstUI; if (IU4 && IU4.mudarCfg) { IU4.mudarCfg("i:caminho", valor); IU4.pintarProps(); } this.pintar(); return; }
    if (k === "inst:cota" || k === "inst:incl") { var IU2 = global.BimInstUI, vv = num(valor, NaN); if (IU2 && IU2.mudarCfg && isFinite(vv)) { IU2.mudarCfg(k === "inst:cota" ? "i:cota" : "i:inclinacao", vv); IU2.pintarProps(); } this.pintar(); return; }
    if (k === "linhaLoc") { this.mudar(sub, "linhaLoc", valor); this._aplicar(sub, "linhaLoc"); return; }
    if (k === "desloc" || k === "raio" || k === "passo" || k === "lados") {
      var c = this.cfg(sub), v = k === "lados" ? Math.round(num(valor, c.lados)) : num(valor, c[k]);
      if (k === "raio" && v < 0) v = 0;
      c[k] = v; c = this.gravar(sub, c);
      if (alvo) alvo.value = k === "lados" ? String(c.lados) : fmt(c[k]);
      this._aplicar(sub, k); return;
    }
    if (k === "texto") { this._texto = String(valor || ""); var P = PM(); if (P && P.textoAnotar) P.textoAnotar(this._texto); return; }
    if (k.indexOf("vol:") === 0) {
      var par = {}, ck = k.slice(4); par[ck] = (ck === "perfil" || ck === "material") ? valor : num(valor, undefined);
      try { if (B() && B().volumeParametros) B().volumeParametros(par); } catch (e) {}
      if (ck === "perfil") this.pintar();
    }
  };
  /* as Propriedades da ferramenta acompanham o que a barra mudou (T4: o telhado) */
  BimBarraOpcoes._repintarProps = function (sub) { var U = AU(); try { if (U && U._sub === sub && U._repintar) U._repintar(); } catch (e) {} };
  /* a configuração vale para o visualizador: snaps e grade no desenho de precisão
     (js/bimprecisaoui.js), encadear e linha de localização no editor */
  BimBarraOpcoes._aplicar = function (sub, campo) {
    var c = this.cfg(sub), b = B();
    if (!b) return;
    try {
      /* snaps, grade e passo: o desenho de precisão (js/bimprecisaoui.js) lê o estado único direto —
         não há mais o que empurrar para ele aqui */
      if ((!campo || campo === "encadear") && sub === "parede" && b.planta2d && b.planta2d()) b.planta2d().encadear(c.encadear);
      /* ⚠ só com o modo B2 JÁ ligado (o BimArqUI mandou a configuração): editarB2 CRIA a configuração
         B2 quando ela não existe, e ligar o modo B2 por um campo da barra muda toda parede nova (ímã de
         12 px nas pontas, laje por contorno) — foi o que a e2e-bim-b3 pegou */
      var pl = b.planta2d ? b.planta2d() : null;
      if ((!campo || campo === "linhaLoc") && sub === "parede" && b.editarB2 && pl && pl.traco().b2) b.editarB2({ linhaLoc: c.linhaLoc === "eixo" ? null : c.linhaLoc });
      /* UNIÃO: "Unir automaticamente" vale para a parede NOVA — a configuração do modelador (js/bimarqui.js)
         acompanha; o visor só recebe se o modo B2 já estiver ligado (a mesma ressalva do editarB2 acima) */
      if ((!campo || campo === "unir") && sub === "parede") {
        var U = AU(), cu = U && U.cfg ? U.cfg() : null;
        if (cu) cu.unir = c.unir !== false;
        if (b.editarB2 && pl && pl.traco().b2) b.editarB2({ unir: c.unir !== false });
      }
    } catch (e) {}
    var P = PM(); if (P && P.aoMudarBarra) P.aoMudarBarra(sub, campo);
  };

  /* a ferramenta armada mudou (gancho no js/bim.js: setEditSub/setEdit) */
  BimBarraOpcoes.armou = function (sub) {
    if (!this.ativa()) return;
    var mudou = sub !== UIst.sub;
    UIst.sub = sub || null;
    if (mudou) this._fecharMenu();
    if (sub) this._aplicar(sub, null);
    var P = PM(); if (P && P.aoSub) P.aoSub(sub || null);
    try { if (global.BimBarraSnaps && global.BimBarraSnaps.garantir && !global.BimBarraSnaps.elemento()) global.BimBarraSnaps.garantir(); } catch (eS) {}
    /* ⚠ PROPRIEDADES PRESAS NA FERRAMENTA (pendência da Fase 1, 16/12/2026): Esc tirava a Porta, mas Propriedades seguia
       dizendo "Está armado: clique numa parede…" (o esquema da ferramenta, js/bimarqtipos.js / js/bimarqui.js) até a pessoa
       clicar em alguma coisa — e quem lia achava que a porta ainda ia ser colocada. Desarmou: se o que está em Propriedades é
       o esquema de uma FERRAMENTA, volta ao de sempre (a vista ativa). Seleção e outros painéis não são tocados. */
    if (!sub) {
      try {
        var SHp = global.BimShell, ep = SHp && SHp._estado ? SHp._estado.props : null;
        if (ep && (ep.arqCat || /^Ferramenta: /.test(String(ep.titulo || ""))) && SHp.pintarProps) SHp.pintarProps(null);
      } catch (eP) {}
    }
    try { if (global.BimFavoritosUI && global.BimFavoritosUI.aoArmar) global.BimFavoritosUI.aoArmar(sub || null); } catch (eFv) {}
    this.pintar();
    if (mudou) this._avisarFita();
  };

  global.BimBarraOpcoes = BimBarraOpcoes;
  if (typeof module !== "undefined" && module.exports) module.exports = BimBarraOpcoes;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
