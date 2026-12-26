/* =====================================================================
 * hidvistacalc.js — VISTA DE CÁLCULO do hidrossanitário: a situação de CADA TUBO (motor PURO, ES5, Node-testável).
 * Pedido do Rogério (26/12/2026): "uma vista que vai chamar vista de cálculo (…) os tubos que não estiver passando em vermelho,
 * os que estiver passando em verde, os que estiver em amarelo porque está no limite".
 *
 *   HidVistaCalc.classificar({ resultado, estado, avaliarFam, rede? }) → {
 *       trechos: { id: { estado:"passa"|"limite"|"falha"|"sem", sistema, motivos:[texto], pm_kpa, pj_kpa, v_ms } },
 *       cores: { id: hex }, contagem: { passa, limite, falha, sem }, pontos: [ponto da pressão, js/hidpressaocores.js] }
 *   HidVistaCalc.pintar2D(dados, estilos, C) → { dados, estilos }     (cópias; o desenho da folha fica intacto)
 *
 * NÃO CALCULA NADA: lê o resultado do js/hiddimensionar.js (que tem as normas) e as cores de pressão do js/hidpressaocores.js.
 *   vermelho  o cálculo reprovou alguma verificação deste tubo (ou a pressão do aparelho ligado nele)
 *   amarelo   passou usando mais de 90 % do limite, ou com a pressão a menos de 25 % acima da mínima (a faixa do HidPressaoCores)
 *   verde     passou com folga
 *   cinza     ainda não verificado, com o motivo. ⚠ NUNCA verde por falta de conta.
 * O tubo sem vazão de consumo (extravasor, limpeza) não tem pressão a verificar: cinza, com esse motivo.
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function PC() { return dep("HidPressaoCores", "./hidpressaocores.js"); }
  function BI() { return dep("BimInst", "./biminst.js"); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { if (v === null || v === undefined || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }

  var SISTEMAS = ["agua_fria", "agua_quente", "esgoto", "pluvial"];
  var DO_HIDRO = { agua_fria: 1, agua_quente: 1, esgoto: 1, ventilacao: 1, pluvial: 1 };   /* eletroduto, gás e piscina têm cálculo próprio: ficam fora da contagem */
  var AGUA = { agua_fria: 1, agua_quente: 1 };
  var PESO = { passa: 0, sem: 1, limite: 2, falha: 3 };        // hid:ok ordem de gravidade
  var USO_LIMITE = 0.90;                                       // hid:ok decisão RA (cabeçalho): acima de 90 % do limite = "no limite"
  /* exigências de MÍNIMO CONSTRUTIVO: cumprir exatamente (caimento de 2 %, DN pedido) é o projeto normal, não é "raspando" */
  var SEM_FAIXA = /declividade|aclive|^DN |DN da|di[âa]metro|terminal|ventilador ≥|inspe[çc][ãa]o/i;
  /* o tubo que não leva água a ninguém: o motivo diz o que ele é, em vez de "ligue as duas pontas" */
  function semConsumo(t) {
    var s = String((t && t.saidaLivre) || ""), p = String((t && t.barParte) || "");
    if (/ventila/i.test(s + p)) return "ventilação da caixa ou do barrilete: não leva água, não há pressão a verificar";
    if (p === "alimentacao") return "entrada da caixa pela rua: a conta é a do alimentador predial, no memorial";
    if (/extravasor|limpeza/i.test(s + p)) return "extravasor ou limpeza da caixa: não há pressão de uso a verificar";
    return t && t.sistema === "agua_fria" && t.material === "pvc_descarga" ? "tubo de descarga da bacia: verificado junto com a válvula" : null;
  }
  var DE_PRESSAO = { verde: "passa", amarelo: "limite", vermelho: "falha" };

  function hex() { var H = PC() ? PC().HEX : {}; return { passa: H.verde, limite: H.amarelo, falha: H.vermelho, sem: H.pendente }; }
  function fmt(v) { v = num(v, null); return v == null ? "" : (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }   // hid:ok formatação
  function frase(v) {
    var s = String(v.nome || "verificação"), u = v.unidade ? " " + v.unidade : "";
    if (num(v.valor, null) != null && num(v.limite, null) != null) s += ": " + fmt(v.valor) + u + " (limite " + fmt(v.limite) + u + ")";
    return s;
  }

  function classificar(o) {
    o = o || {};
    var R = o.resultado, est = o.estado || {}, HX = hex(), out = { trechos: {}, cores: {}, contagem: { passa: 0, limite: 0, falha: 0, sem: 0 }, pontos: [], geral: [] }, geralDe = {};
    var lista = arr(est.instalacoes && est.instalacoes.trechos).filter(function (t) { return t && DO_HIDRO[t.sistema]; }), doModelo = {};
    lista.forEach(function (t) { if (t && t.id != null) doModelo[String(t.id)] = t; });
    function T(id) { return out.trechos[id] || (out.trechos[id] = { estado: null, sistema: doModelo[id] ? doModelo[id].sistema : null, motivos: [], pm_kpa: null, pj_kpa: null, v_ms: null }); }
    function sobe(id, e, motivo) {
      id = String(id); if (!doModelo[id] || !e) return;
      var t = T(id);
      if (t.estado == null || PESO[e] > PESO[t.estado]) { t.estado = e; t.motivos = []; }
      if (motivo && t.estado === e && t.motivos.indexOf(motivo) < 0) t.motivos.push(motivo);
    }

    if (R && R.sistemas) {
      var rede = o.rede || null, doAparelho = {};
      if (!rede && BI()) { try { rede = BI().rede(est, o.avaliarFam); } catch (e) { rede = null; } }
      arr(rede && rede.ligacoes).forEach(function (l) {
        if (!l || l.trecho == null) return;
        [l.famInst, l.alvo].forEach(function (k) { if (k != null) (doAparelho[String(k)] = doAparelho[String(k)] || []).push(String(l.trecho)); });
      });

      /* 1) o que o cálculo disse do próprio tubo */
      SISTEMAS.forEach(function (s) {
        var S = R.sistemas[s]; if (!S) return;
        /* a rede inteira parou (ex.: água fria sem caixa ligada): o motivo de verdade, uma vez só, e não "ligue as duas pontas" em cada tubo */
        if (!arr(S.trechos).length) arr(S.avisos).forEach(function (a) { if (!geralDe[s] && a && a.gravidade === "erro" && !arr(a.elementos).length && lista.some(function (t) { return t.sistema === s; })) { geralDe[s] = String(a.texto || ""); out.geral.push({ sistema: s, texto: geralDe[s] }); } });
        arr(S.trechos).concat(arr(S.ventilacao)).forEach(function (t) {
          if (!t || t.id == null || !doModelo[String(t.id)]) return;
          var x = T(String(t.id));
          x.pm_kpa = num(t.pressaoMontante_kpa, null); x.pj_kpa = num(t.pressaoJusante_kpa, null); x.v_ms = num(t.velocidade_ms, null);
          if (t.status === "reprovado") sobe(t.id, "falha", null);
          else if (t.status === "ok") sobe(t.id, "passa", null);
          else sobe(t.id, "sem", arr(t.pendencias).length ? "falta dado para verificar: " + arr(t.pendencias).slice(0, 2).join(", ") : "ainda não verificado");   // hid:ok quantas pendências cabem na frase
        });
        /* 2) a pressão, nos dois sistemas de água: a mesma cor do painel do dimensionamento */
        if (AGUA[s] && PC()) {
          var m = PC().mapa(S, est, o.avaliarFam, rede);
          arr(m.pontos).forEach(function (p) { out.pontos.push(p); });
          var porAp = {}; arr(m.pontos).forEach(function (p) { porAp[String(p.famInst)] = p; });
          Object.keys(m.trechos).forEach(function (id) {
            var e = DE_PRESSAO[m.trechos[id]]; if (!e || !doModelo[id] || doModelo[id].sistema !== s) return;
            var mot = null;
            Object.keys(porAp).forEach(function (f) { if (!mot && DE_PRESSAO[porAp[f].cor] === e && arr(doAparelho[f]).indexOf(id) >= 0) mot = "pressão no aparelho: " + porAp[f].motivo; });
            sobe(id, e, e === "passa" ? null : (mot || "pressão no tubo: " + fmt(T(id).pj_kpa) + " kPa (mínima da rede " + fmt(m.limites.redeMin) + " kPa)"));
          });
          arr(S.trechos).forEach(function (t) {
            if (t && t.id != null && doModelo[String(t.id)] && !(num(t.vazao_ls, 0) > 0)) { var x = T(String(t.id)); if (x.estado !== "falha") { x.estado = "sem"; x.motivos = [semConsumo(doModelo[String(t.id)]) || "nenhum aparelho com vazão conhecida depois deste tubo: não há pressão a verificar"]; } }
          });
        }
      });

      /* 3) as verificações: a que aponta o tubo, ou o aparelho/peça ligado nele, só no MESMO sistema */
      arr(R.verificacoes).forEach(function (v) {
        if (!v || v.alvo == null || !v.sistema) return;
        var k = String(v.alvo), alvos = doModelo[k] ? [k] : arr(doAparelho[k]), eta = num(v.eta, null), e = null, m = frase(v);
        if (v.status === "reprovado") e = "falha";
        else if (v.status === "pendente") { e = "sem"; m = "não verificado: " + String(v.nome || ""); }
        else if (eta != null && eta > USO_LIMITE && eta <= 1 && v.unidade !== "mm" && !SEM_FAIXA.test(String(v.nome || "")) && !/press[ãa]o din[âa]mica/i.test(String(v.nome || ""))) e = "limite";   /* a dinâmica já tem faixa própria */
        if (!e) return;
        alvos.forEach(function (id) {
          if (!doModelo[id] || !mesmoSistema(v.sistema, doModelo[id].sistema)) return;
          if (e === "falha" && /press[ãa]o din[âa]mica no ponto/i.test(String(v.nome || "")) && out.trechos[id] && out.trechos[id].motivos.some(function (q) { return /^pressão no aparelho/.test(q); })) return;   /* já dito, com o nome certo */
          if (e === "sem" && out.trechos[id] && out.trechos[id].estado) { if (out.trechos[id].estado === "passa") sobe(id, "sem", m); return; }
          sobe(id, e, m);
        });
      });
      arr(R.avisos).forEach(function (a) {
        if (!a || a.gravidade !== "erro") return;
        arr(a.elementos).forEach(function (id) { if (doModelo[String(id)] && (!a.sistema || mesmoSistema(a.sistema, doModelo[String(id)].sistema))) {
          var x = out.trechos[id]; if (x && x.estado === "falha" && x.motivos.length) return;   /* a verificação já disse, com o número */
          sobe(id, "falha", String(a.texto || "").replace(/^trecho \S+:\s*/i, "").replace(/\s*\(trecho travado\)/i, "").slice(0, 200));   // hid:ok tamanho da frase
        } });
      });
    }

    lista.forEach(function (t) {
      if (!t || t.id == null) return;
      var x = T(String(t.id));
      if (x.estado == null) { x.estado = "sem"; x.motivos = [R ? semConsumo(t) || geralDe[t.sistema] || "este tubo não entrou no cálculo (ligue as duas pontas)" : "o projeto ainda não foi calculado"]; }
      if (x.estado === "falha" && !x.motivos.length) x.motivos.push("o cálculo reprovou este tubo (veja o memorial)");
      out.cores[String(t.id)] = HX[x.estado]; out.contagem[x.estado]++;
    });
    return out;
  }
  function mesmoSistema(a, b) { return a === b || (a === "esgoto" && b === "ventilacao") || (a === "ventilacao" && b === "esgoto"); }

  /* PLANTA: só o tubo (e a conexão, pela cor do tubo dela) muda de cor; a chave nova mantém o "|inst:" para seguir desenhado por cima da parede. */
  function pintar2D(dados, estilos, C) {
    var d = dados || {}, est = {}, out = {}, HX = hex(), cores = (C && C.trechos) || {};
    Object.keys(estilos || {}).forEach(function (k) { est[k] = estilos[k]; });
    Object.keys(d).forEach(function (k) { out[k] = d[k]; });
    function idDe(u) { u = String(u == null ? "" : u); return u.indexOf("edit:") === 0 ? u.slice(5) : u; }   // hid:ok tamanho do prefixo "edit:"
    function chave(u, k) {
      var c = cores[idDe(u)]; if (!c || !k) return k;
      var nova = String(k).replace("|inst:", "|vc" + c.estado + "|inst:"); if (nova === k) nova = k + "|vc" + c.estado;
      if (!est[nova]) {
        var b = est[k] || est._ || {}, s = {}; Object.keys(b).forEach(function (q) { s[q] = b[q]; });
        s.cor = HX[c.estado]; s.meioTom = false; if (s.preench && s.preench !== "vazio") { s.preench = "solido"; s.corPreench = HX[c.estado]; s.corCat = HX[c.estado]; }
        est[nova] = s;
      }
      return nova;
    }
    out.cortes = arr(d.cortes).map(function (c) { var k = chave(c && c.u, c && c.k); if (!c || k === c.k) return c; var n = {}; Object.keys(c).forEach(function (q) { n[q] = c[q]; }); n.k = k; return n; });
    var ud = arr(d.linhasUd); if (d.linhasK) out.linhasK = arr(d.linhasK).map(function (k, i) { return chave(ud[i] && ud[i].u, k); });
    return { dados: out, estilos: est };
  }

  var HidVistaCalc = { classificar: classificar, pintar2D: pintar2D, HEX: hex, USO_LIMITE: USO_LIMITE,
    ROTULO: { passa: "Passa", limite: "No limite", falha: "Não passa", sem: "Não verificado" } };
  if (typeof module !== "undefined" && module.exports) module.exports = HidVistaCalc;
  global.HidVistaCalc = HidVistaCalc;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
