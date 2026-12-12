/* =====================================================================
 * inflandxml.js — LandXML 1.2 (INF-1, 04/12/2026), motor PURO (ES5, Node-testável). Plano §3.11.
 *
 * LÊ:    CgPoints (pontos de levantamento), Surfaces/Surface/Definition (Pnts + Faces; face com i="1" é invisível e fica de fora)
 *        e Surfaces/Surface/SourceData/Breaklines (PntList3D e PntList2D; a 2D sem cota é ignorada com aviso).
 * ESCREVE: Units, Application, CgPoints (opcional) e Surfaces com Definition (Pnts + Faces) e, quando há, SourceData/Breaklines.
 * VALIDAÇÃO: o esquema oficial LandXML-1.2.xsd (www.landxml.org/schema/LandXML-1.2/LandXML-1.2.xsd, público) é conferido pelo teste
 *   tools/test-infsuperficie.js com o validador do Python (lxml) quando há rede e lxml; sem eles o teste DECLARA que não validou.
 *
 * COORDENADAS: o LandXML guarda "northing easting elevation" (N E Z). Aqui a planta é (x, z) com z para o SUL: x = E − e0, z = −(N − n0),
 *   y = Z. A origem {e, n} (e0, n0) é a deslocada do modelo (coordenada local, §3.6): sem ela e com coordenadas grandes (UTM) ela é
 *   escolhida sozinha (centro da caixa arredondado ao metro) e devolvida em `origem` para gravar a conversão.
 * UNIDADE: Metric (meter, centimeter, millimeter, kilometer) e Imperial (foot, USSurveyFoot, inch); o fator vira metro com aviso.
 * Não lê o que não conhece (alinhamentos, redes, lotes): AVISA o que ficou de fora, nunca perde em silêncio.
 * ===================================================================== */
(function (global) {
  "use strict";

  function arr(v) { return Array.isArray(v) ? v : []; }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function BT() { return global.BimTerreno || (typeof require === "function" ? require("./bimterreno.js") : null); }

  /* ---------------------------------------------------------- XML mínimo
   * Árvore { tag, attrs, text, filhos }. Sem prefixo de espaço de nomes; entende comentário, CDATA, declaração e entidades básicas. */
  function desescapar(s) {
    return String(s).replace(/&(lt|gt|amp|quot|apos);|&#(\d+);|&#x([0-9a-fA-F]+);/g, function (m, n, d, h) {
      if (n) return { lt: "<", gt: ">", amp: "&", quot: "\"", apos: "'" }[n];
      return String.fromCharCode(d ? parseInt(d, 10) : parseInt(h, 16));
    });
  }
  function escapar(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function parseXML(txt) {
    var s = String(txt || ""), i = 0, n = s.length, raiz = null, pilha = [];
    function nome(t) { var k = t.indexOf(":"); return k >= 0 ? t.slice(k + 1) : t; }
    function atributos(trecho) {
      var a = {}, re = /([A-Za-z_][\w:.\-]*)\s*=\s*("([^"]*)"|'([^']*)')/g, m;
      while ((m = re.exec(trecho))) { if (m[1].indexOf("xmlns") === 0) continue; a[nome(m[1])] = desescapar(m[3] != null ? m[3] : m[4]); }
      return a;
    }
    var guarda = 0;
    while (i < n && guarda++ < 5e7) {
      var lt = s.indexOf("<", i);
      if (lt < 0) { if (pilha.length) pilha[pilha.length - 1].text += s.slice(i); break; }
      if (lt > i && pilha.length) pilha[pilha.length - 1].text += s.slice(i, lt);
      if (s.substr(lt, 4) === "<!--") { var fc = s.indexOf("-->", lt + 4); if (fc < 0) throw new Error("XML: comentário sem fim"); i = fc + 3; continue; }
      if (s.substr(lt, 9) === "<![CDATA[") { var fd = s.indexOf("]]>", lt + 9); if (fd < 0) throw new Error("XML: CDATA sem fim"); if (pilha.length) pilha[pilha.length - 1].text += s.slice(lt + 9, fd); i = fd + 3; continue; }
      if (s.charAt(lt + 1) === "?" || s.charAt(lt + 1) === "!") { var fp = s.indexOf(">", lt); if (fp < 0) throw new Error("XML: declaração sem fim"); i = fp + 1; continue; }
      var gt = s.indexOf(">", lt); if (gt < 0) throw new Error("XML: tag sem fim");
      var corpo = s.slice(lt + 1, gt);
      if (corpo.charAt(0) === "/") {
        var t = pilha.pop(); if (!t || t.tag !== nome(corpo.slice(1).trim())) throw new Error("XML: fechamento fora de ordem em </" + corpo.slice(1).trim() + ">");
        i = gt + 1; continue;
      }
      var vazio = corpo.charAt(corpo.length - 1) === "/"; if (vazio) corpo = corpo.slice(0, -1);
      var sp = corpo.search(/[\s]/), tg = sp < 0 ? corpo : corpo.slice(0, sp), no = { tag: nome(tg), attrs: sp < 0 ? {} : atributos(corpo.slice(sp)), text: "", filhos: [] };
      if (pilha.length) pilha[pilha.length - 1].filhos.push(no); else if (!raiz) raiz = no; else throw new Error("XML: mais de uma raiz");
      if (!vazio) pilha.push(no);
      i = gt + 1;
    }
    if (pilha.length) throw new Error("XML: tag <" + pilha[pilha.length - 1].tag + "> não fechada");
    if (!raiz) throw new Error("XML vazio");
    function textoFinal(no) { no.text = desescapar(no.text); no.filhos.forEach(textoFinal); }
    textoFinal(raiz);
    return raiz;
  }
  function filhos(no, tag) { return no ? no.filhos.filter(function (f) { return f.tag === tag; }) : []; }
  function filho(no, tag) { return filhos(no, tag)[0] || null; }
  function numeros(txt) { var t = String(txt || "").trim(); if (!t) return []; return t.split(/\s+/).map(Number); }

  var FATOR_LINEAR = { meter: 1, centimeter: 0.01, millimeter: 0.001, kilometer: 1000, foot: 0.3048, USSurveyFoot: 1200 / 3937, inch: 0.0254 };
  var TIPOS_BRK = { crista: "standard", pe: "standard", meiofio: "standard", agua: "standard", diagonal: "standard", outra: "standard" };

  /* ---------------------------------------------------------- LER
   * → { ok, versao, unidade, fator, origem:{e,n}|null, cgpoints:[{nome, codigo, desc, x, z, y}],
   *     superficies:[{nome, desc, pontos:[{x,z,y}], faces:[[i,j,k]] (índices em pontos, anti-horárias em x,z), ocultas, quebras:[{tipo, nome, pts}]}], avisos } */
  function ler(texto, opts) {
    opts = opts || {};
    var res = { ok: false, versao: "", unidade: "meter", fator: 1, origem: null, cgpoints: [], superficies: [], avisos: [] };
    var raiz;
    try { raiz = parseXML(texto); } catch (e) { res.motivo = "Arquivo XML inválido: " + e.message; return res; }
    if (raiz.tag !== "LandXML") { res.motivo = "Não é um arquivo LandXML (a raiz é <" + raiz.tag + ">)."; return res; }
    res.versao = raiz.attrs.version || "";
    if (res.versao && !/^1\.[0-2]$/.test(res.versao)) res.avisos.push("Versão LandXML " + res.versao + ": o motor foi feito para a 1.2; o que for igual foi lido.");
    var un = filho(raiz, "Units"), met = un && (filho(un, "Metric") || filho(un, "Imperial"));
    if (met) {
      var lu = met.attrs.linearUnit || "meter";
      if (FATOR_LINEAR[lu] == null) { res.motivo = "Unidade linear \"" + lu + "\" desconhecida."; return res; }
      res.unidade = lu; res.fator = FATOR_LINEAR[lu];
      if (res.fator !== 1) res.avisos.push("Unidade linear \"" + lu + "\": convertida para metros (× " + res.fator + ").");
    } else res.avisos.push("O arquivo não declara as unidades: foi tratado como metro.");
    var f = res.fator;
    /* coleta crua (N E Z) para decidir a origem */
    var cruas = [];
    function lerPontoNEZ(txt) { var v = numeros(txt); return v.length >= 2 && v.every(fin) ? { n: v[0] * f, e: v[1] * f, z: v.length >= 3 ? v[2] * f : NaN } : null; }
    var cgs = [];
    filhos(raiz, "CgPoints").forEach(function (grupo) {
      (function andar(g) {
        filhos(g, "CgPoint").forEach(function (c) { var p = lerPontoNEZ(c.text); if (!p) { res.avisos.push("CgPoint \"" + (c.attrs.name || "?") + "\" com coordenada ilegível: ignorado."); return; } cgs.push({ nome: c.attrs.name || "", codigo: c.attrs.code || "", desc: c.attrs.desc || "", p: p }); cruas.push(p); });
        filhos(g, "CgPoints").forEach(andar);
      })(grupo);
    });
    var sups = [];
    filhos(raiz, "Surfaces").forEach(function (gs) {
      filhos(gs, "Surface").forEach(function (sf) {
        var so = { nome: sf.attrs.name || "", desc: sf.attrs.desc || "", ids: {}, pts: [], faces: [], ocultas: 0, quebras: [] };
        var def = filho(sf, "Definition");
        if (def) {
          if (def.attrs.surfType && def.attrs.surfType !== "TIN") res.avisos.push("Superfície \"" + so.nome + "\": tipo \"" + def.attrs.surfType + "\" (grade) não é lido; só TIN.");
          else {
            var pn = filho(def, "Pnts"), fcs = filho(def, "Faces");
            filhos(pn, "P").forEach(function (p) { var q = lerPontoNEZ(p.text); if (!q || !fin(q.z)) { res.avisos.push("Superfície \"" + so.nome + "\": ponto " + p.attrs.id + " sem cota ou ilegível: faces com ele saem."); return; } so.ids[p.attrs.id] = so.pts.length; so.pts.push(q); cruas.push(q); });
            filhos(fcs, "F").forEach(function (fc) {
              if (fc.attrs.i === "1") { so.ocultas++; return; }
              var ids = String(fc.text).trim().split(/\s+/);
              if (ids.length !== 3) { res.avisos.push("Superfície \"" + so.nome + "\": face com " + ids.length + " vértices ignorada."); return; }
              var ix = ids.map(function (id) { return so.ids[id]; });
              if (ix.some(function (v) { return v === undefined; })) { res.avisos.push("Superfície \"" + so.nome + "\": face que cita ponto inexistente ignorada."); return; }
              so.faces.push(ix);
            });
          }
        }
        filhos(sf, "SourceData").forEach(function (sd) {
          filhos(sd, "Breaklines").forEach(function (bs) {
            filhos(bs, "Breakline").forEach(function (b) {
              var l3 = filho(b, "PntList3D"), l2 = filho(b, "PntList2D");
              if (!l3) { res.avisos.push("Linha de quebra \"" + (b.attrs.name || "?") + "\" só em 2D (sem cota): ignorada."); return; }
              var v = numeros(l3.text).map(function (q) { return q * f; }), pts = [];
              for (var i = 0; i + 2 < v.length; i += 3) pts.push({ n: v[i], e: v[i + 1], z: v[i + 2] });
              if (pts.length < 2) return;
              pts.forEach(function (p) { cruas.push(p); });
              so.quebras.push({ tipo: b.attrs.desc && TIPOS_BRK[b.attrs.desc] ? b.attrs.desc : (b.attrs.brkType === "wall" ? "meiofio" : "outra"), nome: b.attrs.name || "", pts: pts });
            });
          });
          ["Contours", "Boundaries", "PointFiles", "DataPoints", "Chain"].forEach(function (t) { if (filhos(sd, t).length) res.avisos.push("Superfície \"" + so.nome + "\": <" + t + "> do SourceData não é lido."); });
        });
        sups.push(so);
      });
    });
    ["Alignments", "Parcels", "PipeNetworks", "Roadways", "Survey", "PlanFeatures", "GradeModel", "Monuments"].forEach(function (t) { var q = filhos(raiz, t).length; if (q) res.avisos.push("<" + t + "> não é lido por esta versão (ficou de fora)."); });
    /* a origem */
    var o = opts.origem;
    if (o === "auto" || o == null) {
      var grande = cruas.some(function (p) { return Math.abs(p.e) > 1e5 || Math.abs(p.n) > 1e5; });
      if (cruas.length && (o === "auto" || grande)) {
        var e0 = Infinity, e1 = -Infinity, n0 = Infinity, n1 = -Infinity;
        cruas.forEach(function (p) { if (p.e < e0) e0 = p.e; if (p.e > e1) e1 = p.e; if (p.n < n0) n0 = p.n; if (p.n > n1) n1 = p.n; });
        o = { e: Math.round((e0 + e1) / 2), n: Math.round((n0 + n1) / 2) };
      } else o = null;
    }
    res.origem = o ? { e: Number(o.e), n: Number(o.n) } : null;
    var eo = res.origem ? res.origem.e : 0, no = res.origem ? res.origem.n : 0;
    function cv(p) { return { x: p.e - eo, z: -(p.n - no), y: p.z }; }
    cgs.forEach(function (c) { var q = cv(c.p); res.cgpoints.push({ nome: c.nome, codigo: c.codigo, desc: c.desc, x: q.x, z: q.z, y: q.y }); });
    sups.forEach(function (so) {
      var P = so.pts.map(cv), T = so.faces.map(function (t) {
        var a = P[t[0]], b = P[t[1]], c = P[t[2]], s = (b.x - a.x) * (c.z - a.z) - (b.z - a.z) * (c.x - a.x);
        return s >= 0 ? t : [t[0], t[2], t[1]];
      });
      res.superficies.push({ nome: so.nome, desc: so.desc, pontos: P, faces: T, ocultas: so.ocultas, quebras: so.quebras.map(function (b) { return { tipo: b.tipo, nome: b.nome, pts: b.pts.map(cv) }; }) });
    });
    if (!res.cgpoints.length && !res.superficies.length) { res.motivo = "O arquivo não tem CgPoints nem Surfaces que o motor leia."; return res; }
    res.ok = true;
    return res;
  }
  /* a superfície do arquivo, EXATAMENTE como veio (a malha das faces), no formato do P11 */
  function superficieDe(surf) {
    var bt = BT();
    if (!surf || surf.pontos.length < 3 || !surf.faces.length) return { ok: false, motivo: "Superfície sem pontos ou sem faces.", P: [], T: [], avisos: [] };
    var P = surf.pontos.map(function (p) { return [p.x, p.z, p.y]; });
    var S = bt.montar(P, surf.faces.map(function (t) { return t.slice(); }), [], true);
    return S;
  }
  /* o que a op topossolido guarda: pontos e quebras (a malha é refeita pelo motor, respeitando as quebras) */
  function paraOp(surf) {
    var vis = {}, pontos = [];
    surf.pontos.forEach(function (p) { var k = Math.round(p.x * 1000) + "|" + Math.round(p.z * 1000); if (vis[k]) return; vis[k] = 1; pontos.push({ x: p.x, z: p.z, y: p.y }); });
    return { pontos: pontos, quebras: surf.quebras.map(function (b, i) { return { id: "q" + (i + 1), tipo: b.tipo, pts: b.pts.map(function (p) { return { x: p.x, z: p.z, y: p.y }; }) }; }) };
  }

  /* ---------------------------------------------------------- ESCREVER
   * superficies: [{ nome, desc?, S, quebras?:[{tipo, nome?, pts:[{x,z,y}]}] }]; opts: { origem:{e,n}, cgpoints:[{nome, codigo?, desc?, x, z, y}], projeto?, aplicacao?, data? } */
  function fmt(v) { var s = (Math.round(v * 1e6) / 1e6).toFixed(6); s = s.replace(/0+$/, "").replace(/\.$/, ""); return s === "-0" ? "0" : s; }
  function escrever(superficies, opts) {
    opts = opts || {};
    var eo = opts.origem ? Number(opts.origem.e) : 0, no = opts.origem ? Number(opts.origem.n) : 0;
    var d = opts.data instanceof Date ? opts.data : new Date();
    function dois(v) { return (v < 10 ? "0" : "") + v; }
    var data = d.getFullYear() + "-" + dois(d.getMonth() + 1) + "-" + dois(d.getDate()), hora = dois(d.getHours()) + ":" + dois(d.getMinutes()) + ":" + dois(d.getSeconds());
    function nez(x, z, y) { return fmt(-z + no) + " " + fmt(x + eo) + (fin(y) ? " " + fmt(y) : ""); }
    var o = [];
    o.push("<?xml version=\"1.0\" encoding=\"UTF-8\"?>");
    o.push("<LandXML xmlns=\"http://www.landxml.org/schema/LandXML-1.2\" version=\"1.2\" date=\"" + data + "\" time=\"" + hora + "\" language=\"Portuguese\">");
    o.push("  <Units><Metric areaUnit=\"squareMeter\" linearUnit=\"meter\" volumeUnit=\"cubicMeter\" temperatureUnit=\"celsius\" pressureUnit=\"HPA\"/></Units>");
    if (opts.projeto) o.push("  <Project name=\"" + escapar(opts.projeto) + "\"/>");
    o.push("  <Application name=\"" + escapar(opts.aplicacao || "NativBIM Infra") + "\" desc=\"Superficies\"/>");
    var cg = arr(opts.cgpoints);
    if (cg.length) {
      o.push("  <CgPoints>");
      cg.forEach(function (c, i) { o.push("    <CgPoint name=\"" + escapar(c.nome != null && c.nome !== "" ? c.nome : String(i + 1)) + "\"" + (c.codigo ? " code=\"" + escapar(c.codigo) + "\"" : "") + (c.desc ? " desc=\"" + escapar(c.desc) + "\"" : "") + ">" + nez(c.x, c.z, c.y) + "</CgPoint>"); });
      o.push("  </CgPoints>");
    }
    var sups = arr(superficies).filter(function (s) { return s && s.S && s.S.ok; });
    if (sups.length) {
      o.push("  <Surfaces>");
      sups.forEach(function (sf, k) {
        var S = sf.S;
        o.push("    <Surface name=\"" + escapar(sf.nome || ("Superficie " + (k + 1))) + "\"" + (sf.desc ? " desc=\"" + escapar(sf.desc) + "\"" : "") + ">");
        var qs = arr(sf.quebras).filter(function (q) { return arr(q.pts).length >= 2 && q.tipo !== "diagonal"; });
        if (qs.length) {
          o.push("      <SourceData>");
          o.push("        <Breaklines>");
          qs.forEach(function (q, i) {
            o.push("          <Breakline brkType=\"standard\" name=\"" + escapar(q.nome || q.id || ("quebra " + (i + 1))) + "\" desc=\"" + escapar(q.tipo || "outra") + "\"><PntList3D>" +
              q.pts.map(function (p) { return nez(p.x, p.z, p.y); }).join(" ") + "</PntList3D></Breakline>");
          });
          o.push("        </Breaklines>");
          o.push("      </SourceData>");
        }
        o.push("      <Definition surfType=\"TIN\" area2DSurf=\"" + fmt(S.areaProjetada) + "\" area3DSurf=\"" + fmt(S.areaSuperficie) + "\" elevMax=\"" + fmt(S.zmax) + "\" elevMin=\"" + fmt(S.zmin) + "\">");
        o.push("        <Pnts>");
        S.P.forEach(function (p, i) { o.push("          <P id=\"" + (i + 1) + "\">" + nez(p[0], p[1], p[2]) + "</P>"); });
        o.push("        </Pnts>");
        o.push("        <Faces>");
        S.T.forEach(function (t) {
          /* nosso (x, z) com z para o sul reflete a planta: o que é anti-horário aqui é horário em (E, N); a face sai anti-horária em (E, N) */
          o.push("          <F>" + (t[0] + 1) + " " + (t[2] + 1) + " " + (t[1] + 1) + "</F>");
        });
        o.push("        </Faces>");
        o.push("      </Definition>");
        o.push("    </Surface>");
      });
      o.push("  </Surfaces>");
    }
    o.push("</LandXML>");
    return o.join("\n") + "\n";
  }

  var InfLandXML = { VERSAO: 1, ler: ler, escrever: escrever, superficieDe: superficieDe, paraOp: paraOp, parseXML: parseXML, escapar: escapar };
  global.InfLandXML = InfLandXML;
  if (typeof module !== "undefined" && module.exports) module.exports = InfLandXML;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
