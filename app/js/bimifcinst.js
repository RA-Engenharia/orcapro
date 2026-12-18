/* =====================================================================
 * bimifcinst.js — CONVERTER AS INSTALAÇÕES DO IFC (eletroduto, eletrocalha, caixa, luminária, tomada,
 * interruptor, quadro, tubo) EM PEÇAS NATIVAS EDITÁVEIS (motor PURO, ES5, Node-testável:
 * node tools/test-bimifcinst.js). 17/12/2026.
 *
 * O PEDIDO: o IFC de instalações (o do QiBuilder, por exemplo) abre no BIM como malha morta — não dá para
 * editar, medir nem orçar. O conversor de arquitetura (js/bimifcconv.js) decide pela GEOMETRIA de uma malha
 * genérica; aqui o IFC já TEM a informação (tipo, diâmetro, material, circuito, potência) e o motor a LÊ.
 *
 * COMO FUNCIONA (a régua inteira, para ninguém "melhorar" sem entender):
 *   1) lerPeca: lê do próprio IFC a geometria PARAMÉTRICA (diretriz de um IfcSweptDiskSolid, ou a seção e a
 *      profundidade de um IfcExtrudedAreaSolid), compondo a cadeia de IfcLocalPlacement até a raiz, em METROS
 *      (o fator vem do LENGTHUNIT do arquivo: o QiBuilder sai em CENTÍMETRO).
 *   2) indice: o tipo (IfcRelDefinesByType), as propriedades (IfcRelDefinesByProperties → IfcPropertySet),
 *      a camada e o sistema de cada peça, UMA vez por modelo.
 *   3) ajustar: o IFC-mundo vira a CENA do BIM — a cena do web-ifc é (x, z, −y) do IFC mais uma translação que o
 *      BIM pode ter aplicado. A translação sai da MEDIANA de (centro da malha − centro da geometria lida), e o
 *      RESÍDUO de cada peça é a prova de que o que foi lido bate com o que está desenhado. Resíduo > 2 cm =
 *      confiança baixa e a peça NÃO converte ("a geometria lida não bate com a malha").
 *   4) classificar/analisar/gerarOps: classe + confiança + motivo, e UM lote de ops do editor (as mesmas do
 *      js/qibeletrica.js paraOps), mais apagarIfc para esconder o original. O arquivo nunca é alterado.
 *
 * ⚠ NUNCA CHUTAR: confiança baixa nunca aplica; o que não é reconhecido fica IFC, com o motivo escrito.
 * ⚠ O DN lido do TEXTO ("1\"") vale mais que o da geometria (2 × raio): o diâmetro externo do desenho não é o
 *   nominal. Pela geometria o item sai com confiança MÉDIA e o motivo.
 * ⚠ Medidas em METROS no espaço da CENA (Y para cima), o mesmo do BIM. A altura do ponto vai em `y` absoluto
 *   da cena (o IFC do QiBuilder não tem pavimento; Altura_montagem fica 0).
 * ===================================================================== */
(function (global) {
  "use strict";

  /* ------------------------------------------------------------------ util */
  function num(v, d) { var n = Number(v); return isFinite(n) ? n : d; }
  function r4(v) { return Math.round(v * 10000) / 10000; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function arr(v) { return Array.isArray(v) ? v : (v == null ? [] : [v]); }
  function br(v, c) { var k = Math.pow(10, c == null ? 2 : c); return String(Math.round(v * k) / k).replace(".", ","); }
  function dep(nome, arq) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arq); } catch (e) {} }
    return null;
  }
  /* IfcLabel/IfcReal etc. chegam do web-ifc como { type, value }; ref = { type: 5, value: id } */
  function valor(x) { return x != null && typeof x === "object" && x.value !== undefined ? x.value : x; }
  function ref(x) { return x != null && typeof x === "object" && x.value != null && typeof x.value === "number" ? x.value : null; }
  function nums(a) { return arr(a).map(function (v) { var n = Number(valor(v)); return isFinite(n) ? n : 0; }); }

  /* texto do IFC em cp1252 escapado (\S\x = char 0x80+x, \X\HH, \X2\HHHH\X0\): o web-ifc já decodifica, mas se vier cru, aqui também */
  function dec(s) {
    s = String(s == null ? "" : s);
    if (s.indexOf("\\") < 0) return s;
    return s.replace(/\\S\\(.)/g, function (m, c) { return String.fromCharCode(c.charCodeAt(0) + 128); })
      .replace(/\\X\\([0-9A-Fa-f]{2})/g, function (m, h) { return String.fromCharCode(parseInt(h, 16)); })
      .replace(/\\X2\\((?:[0-9A-Fa-f]{4})+)\\X0\\/g, function (m, h) { var o = "", i; for (i = 0; i < h.length; i += 4) o += String.fromCharCode(parseInt(h.substr(i, 4), 16)); return o; });
  }
  /* minúsculas sem acento, para casar regra de texto */
  var DE = "àáâãäåèéêëìíîïòóôõöùúûüçñ", PARA = "aaaaaaeeeeiiiiooooouuuucn";
  function sem(s) {
    s = dec(s).toLowerCase();
    var o = "", i, k;
    for (i = 0; i < s.length; i++) { k = DE.indexOf(s.charAt(i)); o += k >= 0 ? PARA.charAt(k) : s.charAt(i); }
    return o;
  }

  /* ------------------------------------------------------------------ álgebra 3D (matriz = { x, y, z, o }: p' = o + p0·x + p1·y + p2·z) */
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function norm(a) { return Math.sqrt(dot(a, a)); }
  function unit(a, pad) { var n = norm(a); return n > 1e-12 ? [a[0] / n, a[1] / n, a[2] / n] : pad; }
  function ident() { return { x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, 1], o: [0, 0, 0] }; }
  function aplicar(M, p) {
    var a = p[0], b = p[1], c = p[2] || 0;
    return [M.o[0] + a * M.x[0] + b * M.y[0] + c * M.z[0], M.o[1] + a * M.x[1] + b * M.y[1] + c * M.z[1], M.o[2] + a * M.x[2] + b * M.y[2] + c * M.z[2]];
  }
  function girar(M, v) { return [v[0] * M.x[0] + v[1] * M.y[0] + v[2] * M.z[0], v[0] * M.x[1] + v[1] * M.y[1] + v[2] * M.z[1], v[0] * M.x[2] + v[1] * M.y[2] + v[2] * M.z[2]]; }
  /* A·B: aplica B primeiro, depois A */
  function compor(A, B) { return { x: girar(A, B.x), y: girar(A, B.y), z: girar(A, B.z), o: aplicar(A, B.o) }; }

  /* IfcAxis2Placement3D: Z = Axis (padrão 0,0,1), X = RefDirection projetada em ⟂ a Z (padrão 1,0,0), Y = Z × X */
  function eixo2(L, id) {
    var a = id != null ? L(id) : null;
    if (!a) return ident();
    var loc = a.Location ? L(ref(a.Location)) : null, o = loc ? nums(loc.Coordinates) : [0, 0, 0];
    while (o.length < 3) o.push(0);
    var z = a.Axis ? unit(nums(L(ref(a.Axis)) && L(ref(a.Axis)).DirectionRatios), [0, 0, 1]) : [0, 0, 1];
    while (z.length < 3) z.push(0);
    var rd = a.RefDirection ? nums(L(ref(a.RefDirection)) && L(ref(a.RefDirection)).DirectionRatios) : [1, 0, 0];
    while (rd.length < 3) rd.push(0);
    if (!rd.length || norm(rd) < 1e-12) rd = [1, 0, 0];
    var x = sub(rd, [z[0] * dot(rd, z), z[1] * dot(rd, z), z[2] * dot(rd, z)]);
    if (norm(x) < 1e-9) x = Math.abs(z[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0], x = sub(x, [z[0] * dot(x, z), z[1] * dot(x, z), z[2] * dot(x, z)]);
    x = unit(x, [1, 0, 0]);
    return { x: x, y: cross(z, x), z: z, o: o.slice(0, 3) };
  }
  /* cadeia IfcLocalPlacement → IFC-mundo (nas unidades do arquivo; a escala entra no fim) */
  function colocacao(L, id, prof) {
    if (id == null || (prof || 0) > 60) return ident();
    var pl = L(id);
    if (!pl) return ident();
    var pai = pl.PlacementRelTo ? colocacao(L, ref(pl.PlacementRelTo), (prof || 0) + 1) : ident();
    return compor(pai, eixo2(L, ref(pl.RelativePlacement)));
  }

  /* ------------------------------------------------------------------ lerPeca */
  function caixaDe(pts) {
    var mn = [Infinity, Infinity, Infinity], mx = [-Infinity, -Infinity, -Infinity], i, k;
    for (i = 0; i < pts.length; i++) for (k = 0; k < 3; k++) { if (pts[i][k] < mn[k]) mn[k] = pts[i][k]; if (pts[i][k] > mx[k]) mx[k] = pts[i][k]; }
    return pts.length ? { min: mn, max: mx } : null;
  }
  function uniao(a, b) {
    if (!a) return b; if (!b) return a;
    return { min: [Math.min(a.min[0], b.min[0]), Math.min(a.min[1], b.min[1]), Math.min(a.min[2], b.min[2])], max: [Math.max(a.max[0], b.max[0]), Math.max(a.max[1], b.max[1]), Math.max(a.max[2], b.max[2])] };
  }
  function centroDe(c) { return c ? [(c.min[0] + c.max[0]) / 2, (c.min[1] + c.max[1]) / 2, (c.min[2] + c.max[2]) / 2] : null; }
  function esc3(p, f) { return [p[0] * f, p[1] * f, p[2] * f]; }

  /* pontos de uma IfcPolyline / IfcCompositeCurve (nas coordenadas do sólido) */
  function pontosDaCurva(L, adapt, id, prof) {
    var c = id != null ? L(id) : null, out = [], nome;
    if (!c || (prof || 0) > 8) return out;
    nome = adapt.nomeClasse ? String(adapt.nomeClasse(id) || "").toUpperCase() : "";
    if (c.Points) {
      arr(c.Points).forEach(function (h) { var p = L(ref(h)); if (p) { var v = nums(p.Coordinates); while (v.length < 3) v.push(0); out.push(v.slice(0, 3)); } });
      return out;
    }
    if (c.Segments) {
      arr(c.Segments).forEach(function (h) {
        var sg = L(ref(h)); if (!sg) return;
        var pts = pontosDaCurva(L, adapt, ref(sg.ParentCurve), (prof || 0) + 1);
        if (sg.SameSense && valor(sg.SameSense) === false) pts = pts.slice().reverse();
        pts.forEach(function (p) { var u = out[out.length - 1]; if (!u || norm(sub(p, u)) > 1e-9) out.push(p); });
      });
      return out;
    }
    if (c.BasisCurve) return pontosDaCurva(L, adapt, ref(c.BasisCurve), (prof || 0) + 1);   /* IfcTrimmedCurve: usa a base inteira */
    return out;
  }

  /* contorno 2D do perfil (no plano XY do Position do sólido) */
  function perfil2D(L, adapt, id) {
    var p = id != null ? L(id) : null;
    if (!p) return null;
    var nome = adapt.nomeClasse ? String(adapt.nomeClasse(id) || "").toUpperCase() : "";
    if (p.OuterCurve) {
      var pts = pontosDaCurva(L, adapt, ref(p.OuterCurve), 0).map(function (q) { return [q[0], q[1]]; });
      return pts.length > 2 ? { pts: pts, forma: "poligono" } : null;
    }
    if (p.XDim !== undefined && p.YDim !== undefined && p.XDim !== null) {
      var xd = num(valor(p.XDim), 0), yd = num(valor(p.YDim), 0), M = p.Position ? eixo2(L, ref(p.Position)) : ident();
      /* IfcAxis2Placement2D: Location (2D) e RefDirection (2D); eixo2 lê 3 coordenadas, mas funciona com 2 (z = 0) */
      var q = [[-xd / 2, -yd / 2], [xd / 2, -yd / 2], [xd / 2, yd / 2], [-xd / 2, yd / 2]].map(function (c) {
        var w = aplicar(M, [c[0], c[1], 0]); return [w[0], w[1]];
      });
      return { pts: q, forma: "retangulo" };
    }
    if (p.Radius !== undefined && p.Radius !== null) {
      var r = num(valor(p.Radius), 0), M2 = p.Position ? eixo2(L, ref(p.Position)) : ident(), c0 = aplicar(M2, [0, 0, 0]);
      return { pts: [[c0[0] - r, c0[1] - r], [c0[0] + r, c0[1] - r], [c0[0] + r, c0[1] + r], [c0[0] - r, c0[1] + r]], forma: "circulo", raio: r, centro: [c0[0], c0[1]] };
    }
    return null;
  }

  /* lerPeca(adapt, eid, escala) → geometria em METROS no IFC-MUNDO.
     adapt = { linha(id), nomeClasse(id) }.
     { tipo, eixos:[[[x,y,z]…]], raio }                       (swept disk — a diretriz inteira)
     { tipo, eixo:[p1,p2], larg, alt, raio?, profundidade }   (extrusão — o sólido de maior profundidade)
     sempre: caixa {min,max} e centro (união de todos os sólidos lidos); null se nada foi lido. */
  function lerPeca(adapt, eid, escala) {
    var L = adapt.linha, f = escala > 0 ? escala : 1;
    var el = L(eid);
    if (!el) return null;
    var M = colocacao(L, ref(el.ObjectPlacement), 0);
    var pds = el.Representation ? L(ref(el.Representation)) : null, reps = pds ? arr(pds.Representations) : [], itens = [], avisos = [];
    reps.forEach(function (h) {
      var r = L(ref(h)); if (!r) return;
      var idf = String(dec(valor(r.RepresentationIdentifier) || "")).toLowerCase();
      if (idf === "axis" || idf === "footprint" || idf === "box" || idf === "boundingbox") return;
      arr(r.Items).forEach(function (it) { itens.push(ref(it)); });
    });
    var swept = null, ext = [], caixa = null, nIgn = 0;
    itens.forEach(function (iid) {
      var s = L(iid); if (!s) return;
      var cl = String(adapt.nomeClasse ? adapt.nomeClasse(iid) : "").toUpperCase();
      if (cl === "IFCSWEPTDISKSOLID" || (s.Directrix && s.Radius !== undefined)) {
        var pts = pontosDaCurva(L, adapt, ref(s.Directrix), 0);
        if (pts.length < 2) { nIgn++; return; }
        var mundo = pts.map(function (p) { return esc3(aplicar(M, p), f); }), ra = num(valor(s.Radius), 0) * f;
        /* ⚠ a caixa do tubo NÃO é "pontos ± raio": um disco perpendicular à direção d só se estende r·√(1−dₖ²) no eixo k. Com ± r cheio,
           o eletroduto de 5" (r = 7,6 cm) em curva sobrava 5 cm contra a malha e o resíduo reprovava uma peça certa. */
        var cx = null, qs;
        for (qs = 0; qs + 1 < mundo.length; qs++) {
          var dv = unit(sub(mundo[qs + 1], mundo[qs]), [1, 0, 0]), ex = [ra * Math.sqrt(Math.max(0, 1 - dv[0] * dv[0])), ra * Math.sqrt(Math.max(0, 1 - dv[1] * dv[1])), ra * Math.sqrt(Math.max(0, 1 - dv[2] * dv[2]))];
          cx = uniao(cx, { min: [Math.min(mundo[qs][0], mundo[qs + 1][0]) - ex[0], Math.min(mundo[qs][1], mundo[qs + 1][1]) - ex[1], Math.min(mundo[qs][2], mundo[qs + 1][2]) - ex[2]],
            max: [Math.max(mundo[qs][0], mundo[qs + 1][0]) + ex[0], Math.max(mundo[qs][1], mundo[qs + 1][1]) + ex[1], Math.max(mundo[qs][2], mundo[qs + 1][2]) + ex[2]] });
        }
        if (!swept) swept = { eixos: [mundo], raio: ra }; else swept.eixos.push(mundo);
        caixa = uniao(caixa, cx);
        return;
      }
      if (cl === "IFCEXTRUDEDAREASOLID" || (s.SweptArea && s.ExtrudedDirection)) {
        var pf = perfil2D(L, adapt, ref(s.SweptArea));
        if (!pf) { nIgn++; return; }
        var Ms = compor(M, s.Position ? eixo2(L, ref(s.Position)) : ident());
        var dl = L(ref(s.ExtrudedDirection)), d = unit(nums(dl && dl.DirectionRatios), [0, 0, 1]);
        while (d.length < 3) d.push(0);
        var dp = num(valor(s.Depth), 0), mnx = Infinity, mny = Infinity, mxx = -Infinity, mxy = -Infinity;
        pf.pts.forEach(function (p) { if (p[0] < mnx) mnx = p[0]; if (p[0] > mxx) mxx = p[0]; if (p[1] < mny) mny = p[1]; if (p[1] > mxy) mxy = p[1]; });
        var cantos = [];
        pf.pts.forEach(function (p) {
          cantos.push(esc3(aplicar(Ms, [p[0], p[1], 0]), f));
          cantos.push(esc3(aplicar(Ms, [p[0] + d[0] * dp, p[1] + d[1] * dp, d[2] * dp]), f));
        });
        var cc = [(mnx + mxx) / 2, (mny + mxy) / 2];
        var e0 = esc3(aplicar(Ms, [cc[0], cc[1], 0]), f), e1 = esc3(aplicar(Ms, [cc[0] + d[0] * dp, cc[1] + d[1] * dp, d[2] * dp]), f);
        var bx = (mxx - mnx) * f, by = (mxy - mny) * f;
        ext.push({ eixo: [e0, e1], larg: Math.max(bx, by), alt: Math.min(bx, by), profundidade: dp * f, raio: pf.forma === "circulo" ? pf.raio * f : null, forma: pf.forma, eixoX: girar(Ms, [1, 0, 0]) });
        caixa = uniao(caixa, caixaDe(cantos));
        return;
      }
      nIgn++;
    });
    if (nIgn) avisos.push(nIgn + " item(ns) de geometria sem leitor (mapeado, booleano ou malha): fora da conta");
    if (swept) return { tipo: "varredura", eixos: swept.eixos, raio: swept.raio, caixa: caixa, centro: centroDe(caixa), avisos: avisos };
    if (ext.length) {
      ext.sort(function (a, b) { return b.profundidade - a.profundidade; });
      var m = ext[0];
      return { tipo: "extrusao", eixo: m.eixo, larg: m.larg, alt: m.alt, raio: m.raio, forma: m.forma, profundidade: m.profundidade, nSolidos: ext.length, frente: m.eixoX, caixa: caixa, centro: centroDe(caixa), avisos: avisos };
    }
    /* sem geometria lida: o ponto de colocação é tudo o que se sabe */
    var o = esc3(M.o, f);
    return { tipo: "outro", caixa: null, centro: null, origem: o, avisos: avisos.concat(["geometria não lida: só o ponto de colocação"]) };
  }

  /* ------------------------------------------------------------------ índice (uma vez por modelo) */
  /* adapt.idsDoTipo(nome) → [expressID] ; adapt.linha(id) ; adapt.nomeClasse(id) → "IFCXXX"
     opts.so = { eid: 1 }: só estes produtos (lê só as propriedades que importam). */
  function indice(adapt, opts) {
    opts = opts || {};
    var L = adapt.linha, so = opts.so || null, I = {};
    function dono(eid) { return I[eid] || (I[eid] = { tipoNome: "", predef: "", tipoClasse: "", props: {}, psets: {}, camada: "", sistema: "" }); }
    function quer(eid) { return !so || so[eid]; }
    function lerPset(ps, eid, ehTipo) {
      if (!ps) return;
      var pn = dec(valor(ps.Name) || ""), D = dono(eid), alvo = D.psets[pn] || (D.psets[pn] = {});
      arr(ps.HasProperties).forEach(function (h) {
        var p = L(ref(h)); if (!p) return;
        var n = dec(valor(p.Name) || ""), v = p.NominalValue !== undefined && p.NominalValue !== null ? valor(p.NominalValue) : null;
        if (typeof v === "string") v = dec(v);
        if (!n) return;
        alvo[n] = v;
        if (!ehTipo || D.props[n] === undefined) D.props[n] = v;
      });
    }
    /* tipo */
    adapt.idsDoTipo("IFCRELDEFINESBYTYPE").forEach(function (rid) {
      var r = L(rid); if (!r) return;
      var tid = ref(r.RelatingType), t = tid != null ? L(tid) : null; if (!t) return;
      arr(r.RelatedObjects).forEach(function (h) {
        var e = ref(h); if (e == null || !quer(e)) return;
        var D = dono(e);
        D.tipoNome = dec(valor(t.Name) || ""); D.predef = String(valor(t.PredefinedType) || ""); D.tipoClasse = String(adapt.nomeClasse ? adapt.nomeClasse(tid) || "" : "").toUpperCase();
        arr(t.HasPropertySets).forEach(function (ph) { lerPset(L(ref(ph)), e, true); });
      });
    });
    /* propriedades */
    adapt.idsDoTipo("IFCRELDEFINESBYPROPERTIES").forEach(function (rid) {
      var r = L(rid); if (!r) return;
      var obj = arr(r.RelatedObjects).map(ref).filter(function (e) { return e != null && quer(e); });
      if (!obj.length) return;
      var ps = L(ref(r.RelatingPropertyDefinition));
      if (!ps || !ps.HasProperties) return;
      obj.forEach(function (e) { lerPset(ps, e, false); });
    });
    /* sistema (IfcSystem / circuito) */
    adapt.idsDoTipo("IFCRELASSIGNSTOGROUP").forEach(function (rid) {
      var r = L(rid); if (!r) return;
      var gid = ref(r.RelatingGroup), g = gid != null ? L(gid) : null; if (!g) return;
      var cn = String(adapt.nomeClasse ? adapt.nomeClasse(gid) || "" : "").toUpperCase();
      if (!/SYSTEM|CIRCUIT|ZONE/.test(cn)) return;
      var nome = dec(valor(g.Name) || "");
      arr(r.RelatedObjects).forEach(function (h) { var e = ref(h); if (e != null && quer(e)) dono(e).sistema = nome; });
    });
    /* camada: item/representação → nome → produto (como o js/bim.js faz para o conversor de arquitetura) */
    var porItem = {};
    adapt.idsDoTipo("IFCPRESENTATIONLAYERASSIGNMENT").forEach(function (lid) {
      var l = L(lid), nome = l ? dec(valor(l.Name) || "") : "";
      if (!nome) return;
      arr(l.AssignedItems).forEach(function (h) { var i = ref(h); if (i != null && porItem[i] == null) porItem[i] = nome; });
    });
    if (Object.keys(porItem).length) {
      (opts.produtos || (so ? Object.keys(so).map(Number) : [])).forEach(function (e) {
        var p = L(e), pds = p && p.Representation ? L(ref(p.Representation)) : null; if (!pds) return;
        var cam = porItem[ref(p.Representation)] || "";
        arr(pds.Representations).some(function (h) {
          var rid = ref(h), r = L(rid); if (!r) return false;
          var c = porItem[rid]; if (c == null) arr(r.Items).some(function (it) { var k = porItem[ref(it)]; if (k != null) { c = k; return true; } return false; });
          if (c != null) { cam = c; return true; }
          return false;
        });
        if (cam) dono(e).camada = cam;
      });
    }
    return I;
  }

  /* ------------------------------------------------------------------ ajustar: IFC-mundo → cena */
  function mediana(v) {
    if (!v.length) return 0;
    var s = v.slice().sort(function (a, b) { return a - b; }), m = Math.floor(s.length / 2);
    return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
  }
  /* IFC-mundo → cena: (x, y, z) → (x, z, −y), antes da translação */
  function caixaParaCena(c) {
    return { min: [c.min[0], c.min[2], -c.max[1]], max: [c.max[0], c.max[2], -c.min[1]] };
  }
  function paraCena(p, T) { return [p[0] + T[0], p[2] + T[1], -p[1] + T[2]]; }
  var LIM = { residuo: 0.02, colinear: 0.002, trechoMin: 0.01 };
  /* pecas: [{ uid, mid?, geo, caixaMalha:{min,max} (cena) }] — cada peça ganha .cena, .residuo e .ajuste */
  function ajustar(pecas) {
    var grupos = {}, ordem = [], res = { ok: false, motivo: "", modelos: {}, residuos: {}, residuoMax: 0, usadas: 0 };
    pecas.forEach(function (p) { var k = String(p.mid == null ? "" : p.mid); if (!grupos[k]) { grupos[k] = []; ordem.push(k); } grupos[k].push(p); });
    var algum = false;
    ordem.forEach(function (k) {
      var g = grupos[k], dx = [], dy = [], dz = [], com = [];
      g.forEach(function (p) {
        if (!p.geo || !p.geo.caixa || !p.caixaMalha) return;
        var a = centroDe(caixaParaCena(p.geo.caixa)), b = centroDe(p.caixaMalha);
        dx.push(b[0] - a[0]); dy.push(b[1] - a[1]); dz.push(b[2] - a[2]); com.push(p);
      });
      if (!com.length) {
        g.forEach(function (p) { p.cena = null; p.residuo = null; p.ajuste = "sem peça com a malha e a geometria lidas para calibrar"; });
        res.modelos[k] = { ok: false, T: null, n: 0 };
        return;
      }
      var T = [mediana(dx), mediana(dy), mediana(dz)];
      algum = true; res.usadas += com.length;
      res.modelos[k] = { ok: true, T: T, n: com.length };
      g.forEach(function (p) {
        p.ajuste = ""; p.cena = null; p.residuo = null;
        if (p.geo && p.geo.tipo !== "outro") {
          var c = {};
          if (p.geo.eixos) c.eixos = p.geo.eixos.map(function (e) { return e.map(function (q) { return paraCena(q, T); }); });
          if (p.geo.eixo) c.eixo = p.geo.eixo.map(function (q) { return paraCena(q, T); });
          if (p.geo.caixa) { var cc = caixaParaCena(p.geo.caixa); c.caixa = { min: [cc.min[0] + T[0], cc.min[1] + T[1], cc.min[2] + T[2]], max: [cc.max[0] + T[0], cc.max[1] + T[1], cc.max[2] + T[2]] }; c.centro = centroDe(c.caixa); }
          p.cena = c;
        } else if (p.geo && p.geo.origem) {
          p.cena = { centro: paraCena(p.geo.origem, T), caixa: null };
        }
        if (p.cena && p.cena.caixa && p.caixaMalha) {
          var a = p.cena.centro, b = centroDe(p.caixaMalha);
          p.residuo = norm([b[0] - a[0], b[1] - a[1], b[2] - a[2]]);
          res.residuos[p.uid] = p.residuo; if (p.residuo > res.residuoMax) res.residuoMax = p.residuo;
        }
      });
    });
    res.ok = algum;
    if (!algum) res.motivo = "nenhuma peça tem, ao mesmo tempo, a malha desenhada e a geometria lida do IFC: não há como calibrar a posição, então nada é convertido";
    return res;
  }

  /* ------------------------------------------------------------------ leitura de texto técnico */
  /* "ø1 1/4\"" → "1 1/4" ; "3/4\"" → "3/4" ; "1\"" → "1". Vários no texto: vale o ÚLTIMO (o insumo termina na bitola). */
  function polegada(t) {
    t = dec(t).replace(/[øØ⌀∅]/g, " ");
    var re = /(\d+)[ .]+(\d+)\s*\/\s*(\d+)\s*(?:"|''|pol)?|(\d+)\s*\/\s*(\d+)\s*(?:"|''|pol)?|(\d+(?:[.,]\d+)?)\s*(?:"|''|pol\b)/g, m, ult = null;
    while ((m = re.exec(t))) {
      if (m[1] != null) ult = m[1] + " " + m[2] + "/" + m[3];
      else if (m[4] != null) ult = m[4] + "/" + m[5];
      else ult = String(parseFloat(String(m[6]).replace(",", ".")));
    }
    return ult;
  }
  function milimetros(t) {
    var m = /(?:dn|d|[øØ⌀∅])\s*(\d+(?:[.,]\d+)?)\s*(?:mm)?/i.exec(dec(t)) || /(\d+(?:[.,]\d+)?)\s*mm/i.exec(dec(t));
    return m ? parseFloat(String(m[1]).replace(",", ".")) : null;
  }
  /* polegada → DN do eletroduto (o mesmo da js/qibeletrica.js dnDe; no aço é o DN da SINAPI: 3/4" = 20) */
  var POL_ELET = { "1/2": 15, "3/4": 20, "1": 25, "1 1/4": 32, "1 1/2": 40, "2": 50, "2 1/2": 65, "3": 80, "4": 100, "5": 125, "6": 150 };
  /* PVC: SINAPI 06/2026 "ELETRODUTO RÍGIDO ROSCÁVEL, PVC, DN 25 MM (3/4")" — igual ao POL_PVC da js/qibeletrica.js */
  var POL_PVC = { "1/2": 20, "3/4": 25, "1": 32, "1 1/4": 40, "1 1/2": 50, "2": 60, "2 1/2": 75, "3": 85, "4": 110 };
  /* polegada → DN do tubo hidráulico (equivalência comercial usual: soldável NBR 5648 e esgoto NBR 5688) */
  var POL_AGUA = { "1/2": 20, "3/4": 25, "1": 32, "1 1/4": 40, "1 1/2": 50, "2": 60, "2 1/2": 75, "3": 85, "4": 110 };
  var POL_ESG = { "1 1/2": 40, "2": 50, "3": 75, "4": 100, "6": 150 };

  function maisProximo(lista, v) {
    var best = null, d = Infinity;
    lista.forEach(function (x) { var dd = Math.abs(x - v); if (dd < d) { d = dd; best = x; } });
    return best;
  }
  /* o rank da confiança */
  var RANK = { alta: 3, media: 2, baixa: 1 };
  function pior(a, b) { return RANK[a] <= RANK[b] ? a : b; }

  /* material e DN de cada sistema: do próprio biminst.js quando carregado, com a mesma lista como reserva */
  function sistemaInfo(id) {
    var BI = dep("BimInst", "./biminst.js"), S = BI && BI.SISTEMAS && BI.SISTEMAS[id], Mt = BI && BI.MATERIAIS;
    var reserva = {
      agua_fria: { material: "pvc_soldavel", dns: [20, 25, 32, 40, 50, 60, 75, 85, 110] },
      agua_quente: { material: "ppr", dns: [20, 25, 32, 40, 50, 63, 75, 90, 110] },
      esgoto: { material: "pvc_esgoto", dns: [40, 50, 75, 100, 150] },
      ventilacao: { material: "pvc_esgoto", dns: [40, 50, 75, 100, 150] },
      pluvial: { material: "pvc_serie_r", dns: [40, 50, 75, 100, 150] }
    }[id];
    var mat = S && S.material ? S.material : reserva.material;
    var dns = Mt && Mt[mat] && Mt[mat].dns && Mt[mat].dns.length ? Mt[mat].dns : reserva.dns;
    return { material: mat, dns: dns, nome: S && S.nome ? S.nome : id };
  }
  function listaDn(material) {
    var BI = dep("BimInst", "./biminst.js"), M = BI && BI.MATERIAIS && BI.MATERIAIS[material];
    if (M && M.dns && M.dns.length) return M.dns;
    return { elet_aco: [20, 25, 32, 40], elet_corrugado_ref: [20, 25, 32], elet_roscavel: [20, 25, 32, 40] }[material] || [];
  }

  /* ------------------------------------------------------------------ classificar */
  var QUADRO_RE = /^(qd|qm|qg|qgbt|qf|qfl|qdl|ql|qc|al|cdl|pdl)\s*[-_]?\d*$/i;
  function props(el) { return el.props || {}; }
  function prop(el) {   /* acha a primeira propriedade cujo nome (sem acento) casa com algum dos padrões */
    var P = props(el), ks = Object.keys(P), i, j;
    for (j = 1; j < arguments.length; j++) for (i = 0; i < ks.length; i++) if (arguments[j].test(sem(ks[i]))) return { nome: ks[i], valor: P[ks[i]] };
    return null;
  }
  function insumos(el) {
    var out = [];
    Object.keys(el.psets || {}).forEach(function (pn) { if (/itens.?associados|insumo/i.test(sem(pn))) Object.keys(el.psets[pn]).forEach(function (k) { out.push(k); }); });
    return out;
  }
  function textoTipo(el) { var cl = props(el).Classe; return sem([el.tipoNome, el.nome, el.camada, typeof cl === "string" ? cl : "", insumos(el).join(" | ")].join(" | ")); }

  function pontosTrecho(el) {
    /* a(s) diretriz(es) na cena, sem ponto colinear (< 2 mm de desvio) e sem trecho < 1 cm */
    var eixos = el.cena && el.cena.eixos ? el.cena.eixos : (el.cena && el.cena.eixo ? [el.cena.eixo] : []), out = [];
    eixos.forEach(function (pts) {
      var s = [], i;
      for (i = 0; i < pts.length; i++) {
        var u = s[s.length - 1];
        if (!u || norm(sub(pts[i], u)) >= LIM.trechoMin) s.push(pts[i]);
        else if (i === pts.length - 1 && s.length > 1) s[s.length - 1] = pts[i];   /* o último ponto manda: troca o penúltimo se ficou colado */
      }
      var k = [s[0]], j;
      for (j = 1; j < s.length - 1; j++) {
        var a = k[k.length - 1], b = s[j], c = s[j + 1], ac = sub(c, a), n = norm(ac);
        var desvio = n < 1e-12 ? norm(sub(b, a)) : norm(cross(ac, sub(b, a))) / n;
        if (desvio >= LIM.colinear) k.push(b);
      }
      if (s.length > 1) k.push(s[s.length - 1]);
      if (k.length >= 2) out.push(k);
    });
    return out;
  }
  function comprimento(poli) { var L = 0, i; for (i = 0; i + 1 < poli.length; i++) L += norm(sub(poli[i + 1], poli[i])); return L; }
  function pt(p) { return { x: r4(p[0]), y: r4(p[1]), z: r4(p[2]) }; }

  function nomeTipoOuNome(el) { return el.tipoNome || el.nome || el.classeIfc || ""; }

  function eletroduto(el) {
    var tx = textoTipo(el), g = el.geo, motivos = [], conf = "alta";
    var aco = /metalic|galvan|\baco\b/.test(tx), flex = /flexivel|corrugad/.test(tx);
    var material = aco ? "elet_aco" : (flex ? "elet_corrugado_ref" : "elet_roscavel");
    var aparente = /bracad/.test(tx);
    var fonte = el.tipoClasse === "IFCCABLECARRIERSEGMENTTYPE" && /CONDUIT/i.test(el.predef) ? "tipo CONDUITSEGMENT" : (/eletroduto|conduite/.test(tx) ? "nome do tipo/insumo" : "geometria");
    if (fonte !== "tipo CONDUITSEGMENT") conf = "media";
    /* DN: o texto (prop Diâmetro → prop Nome → insumo) vale mais que a geometria */
    var dn = 0, dnFonte = "", cands = [];
    var pd = prop(el, /^diametro$/, /^diametro nominal$/, /^dn$/), pn = prop(el, /^nome$/);
    if (pd) cands.push(["prop \"" + pd.nome + "\"", String(pd.valor)]);
    if (pn) cands.push(["prop \"" + pn.nome + "\"", String(pn.valor)]);
    insumos(el).forEach(function (n) { cands.push(["insumo", n]); });
    /* ⚠ aço: 3/4" = DN 20 (SINAPI); PVC rígido/flexível: 3/4" = DN 25 (o DN do PVC é o diâmetro externo). Uma tabela só
       punha todo PVC um diâmetro abaixo e o orçamento puxava o tubo menor. PEAD fica na nominal. */
    var TAB = (aco || /pead/.test(tx)) ? POL_ELET : POL_PVC;
    cands.some(function (c) { var p = polegada(c[1]); var d = p != null ? (TAB[p] != null ? TAB[p] : POL_ELET[p]) : null; if (d != null) { dn = d; dnFonte = c[0] + " (" + p + "\")"; return true; } return false; });
    if (!dn) cands.some(function (c) { var mm = milimetros(c[1]); if (mm && /mm|dn/i.test(c[1])) { dn = Math.round(mm); dnFonte = c[0] + " (" + mm + " mm)"; return true; } return false; });
    var lista = listaDn(material);
    if (!dn) {
      var raio = g && g.raio != null ? g.raio : null;
      if (raio) {
        /* ⚠ no PVC o DN é o diâmetro externo (DN 25 = Ø 25 mm); no aço o DN da SINAPI é a polegada (DN 20 = 3/4" ≈ Ø 26,7 mm
           externo, rosca BSP/NPT): escolher pelo número do DN punha o aço um diâmetro acima. */
        var OD_ACO = [[20, 26.7], [25, 33.4], [32, 42.2], [40, 48.3], [50, 60.3]], dm = 2 * raio * 1000;
        if (aco) { var bo = null, bd = Infinity; OD_ACO.forEach(function (x) { if (Math.abs(x[1] - dm) < bd) { bd = Math.abs(x[1] - dm); bo = x[0]; } }); dn = bo; }
        else dn = maisProximo(lista, dm);
        dnFonte = "geometria (Ø " + br(dm, 1) + " mm)";
        conf = pior(conf, "media"); motivos.push("DN sem texto no IFC: tirado do diâmetro da geometria (Ø " + br(2 * raio * 1000, 1) + " mm → DN " + dn + ")");
      } else { dn = 0; }
    }
    var dados = { material: material, aplicacao: aparente ? "aparente" : "", dn: dn, dnFonte: dnFonte, aviso: "", pontos: null, aco: aco, flex: flex, leve: /leve/.test(tx), nome: el.tipoNome || el.nome };
    if (!dn) { return { conf: "baixa", motivo: "sem DN no texto nem raio na geometria", dados: dados }; }
    if (lista.indexOf(dn) < 0) { dados.aviso = "DN " + dn + " fora da lista do material (" + lista.join(", ") + ")"; motivos.push(dados.aviso + ": entra e fica pendente no orçamento"); conf = pior(conf, "media"); }
    if (!g || (g.tipo !== "varredura" && !(g.tipo === "extrusao" && g.forma === "circulo"))) return { conf: "baixa", motivo: "a geometria do IFC não é um tubo (varredura de disco ou extrusão circular)", dados: dados };
    var polis = pontosTrecho(el);
    if (!polis.length) return { conf: "baixa", motivo: "a diretriz não tem trecho de 1 cm ou mais", dados: dados };
    dados.pontos = polis;
    var base = "eletroduto " + (aco ? "de aço" : (flex ? "flexível" : "PVC rígido")) + " " + (aparente ? "aparente " : "") + "DN " + dn + (dnFonte ? " — DN pelo " + dnFonte : "") + " — por " + fonte;
    return { conf: conf, motivo: base + (motivos.length ? "; " + motivos.join("; ") : ""), dados: dados };
  }

  function eletrocalha(el) {
    var g = el.geo, fonte = el.tipoClasse === "IFCCABLECARRIERSEGMENTTYPE" && /CABLETRAY/i.test(el.predef) ? "tipo CABLETRAYSEGMENT" : "nome do tipo/insumo";
    var conf = fonte === "tipo CABLETRAYSEGMENT" ? "alta" : "media";
    if (!g || g.tipo !== "extrusao" || !el.cena || !el.cena.eixo) return { conf: "baixa", motivo: "a geometria do IFC não é uma extrusão de seção (calha em U)", dados: {} };
    if (g.forma === "circulo") return { conf: "baixa", motivo: "seção circular: não é calha", dados: {} };
    var larg = r4(g.larg), alt = r4(g.alt), L = norm(sub(el.cena.eixo[1], el.cena.eixo[0]));
    /* a medida NOMINAL do insumo ("... tipo U - 300x100mm chapa 18") manda: a malha traz a chapa por fora (302 × 101) e o
       orçamento casa pela nominal. Só vale se a nominal estiver a menos de 1 cm da medida desenhada (senão é outro item). */
    var nomi = null; [el.tipoNome].concat(insumos(el)).some(function (t) { var m = /(\d{2,4})\s*x\s*(\d{2,4})\s*mm/i.exec(dec(String(t || ""))); if (m) { nomi = [+m[1] / 1000, +m[2] / 1000]; return /eletrocalha|calha|leito/i.test(dec(String(t))); } return false; });
    if (nomi && Math.abs(nomi[0] - larg) < 0.01 && Math.abs(nomi[1] - alt) < 0.01) { larg = nomi[0]; alt = nomi[1]; }
    if (L < LIM.trechoMin) return { conf: "baixa", motivo: "trecho com menos de 1 cm", dados: {} };
    return { conf: conf, motivo: "eletrocalha " + br(larg * 1000, 0) + " × " + br(alt * 1000, 0) + " mm, " + br(L, 2) + " m — por " + fonte + (g.nSolidos > 1 ? "; " + g.nSolidos + " sólidos: vale o de maior profundidade" : ""),
      dados: { larg: larg, alt: alt, p1: el.cena.eixo[0], p2: el.cena.eixo[1], metros: L, nome: el.tipoNome || el.nome } };
  }

  function sistemaHidro(el) {
    var fontes = [["sistema do IFC", el.sistema], ["tipo", el.tipoNome], ["camada", el.camada], ["nome", el.nome]], i, achados;
    function casar(t) {
      t = sem(t); var s = [];
      if (/pluvia|chuva|\bap\b/.test(t)) s.push("pluvial");
      if (/ventila|\bve\b|\bvt\b/.test(t)) s.push("ventilacao");
      if (/esgoto|sanitari|cloaca|gordura|efluente|\bes\b/.test(t)) s.push("esgoto");
      if (/quente|\baq\b/.test(t)) s.push("agua_quente");
      if (/agua fria|\baf\b|potavel|\bfria\b/.test(t)) s.push("agua_fria");
      return s;
    }
    for (i = 0; i < fontes.length; i++) {
      if (!fontes[i][1]) continue;
      achados = casar(fontes[i][1]);
      if (achados.length === 1) return { sistema: achados[0], fonte: fontes[i][0], conf: i < 2 ? "alta" : "media" };
      if (achados.length > 1) return { sistema: null, fonte: fontes[i][0], ambiguo: achados };
    }
    return { sistema: null, fonte: "" };
  }
  function tubo(el) {
    var g = el.geo, sh = sistemaHidro(el);
    if (!sh.sistema) return { conf: "baixa", motivo: sh.ambiguo ? "o " + sh.fonte + " cita mais de um sistema (" + sh.ambiguo.join(", ") + ")" : "não diz a que sistema pertence (nem o sistema do IFC, nem o tipo, a camada ou o nome)", dados: {} };
    var si = sistemaInfo(sh.sistema), conf = sh.conf, motivos = [], dn = 0, dnFonte = "";
    var pd = prop(el, /^diametro$/, /^diametro nominal$/, /^dn$/, /^bitola$/), pn = prop(el, /^nome$/), cands = [];
    if (pd) cands.push(["prop \"" + pd.nome + "\"", String(pd.valor)]);
    if (pn) cands.push(["prop \"" + pn.nome + "\"", String(pn.valor)]);
    cands.push(["tipo", el.tipoNome || ""]);
    cands.some(function (c) { var mm = /mm|dn|[øØ⌀∅]\s*\d/i.test(c[1]) ? milimetros(c[1]) : (/^\s*\d+(?:[.,]\d+)?\s*$/.test(c[1]) ? parseFloat(c[1].replace(",", ".")) : null);
      /* ⚠ número puro menor que 1 é METRO (o IFC grava "Diâmetro" = 0.025): sem converter, virava DN 0,03 */
      if (mm && mm < 1 && /^\s*\d+(?:[.,]\d+)?\s*$/.test(c[1])) { mm = Math.round(mm * 1000 * 100) / 100; motivos.push("\"" + c[1].trim() + "\" lido como metro (" + mm + " mm)"); }
      if (mm) { dn = Math.round(mm * 100) / 100; dnFonte = c[0] + " (" + mm + " mm)"; return true; } return false; });
    if (!dn) cands.some(function (c) {
      var p = polegada(c[1]), tab = sh.sistema === "agua_fria" || sh.sistema === "agua_quente" ? POL_AGUA : POL_ESG;
      if (p && tab[p] != null) { dn = tab[p]; dnFonte = c[0] + " (" + p + "\")"; conf = pior(conf, "media"); motivos.push("DN pela polegada do texto (equivalência comercial usual)"); return true; }
      return false;
    });
    if (!dn) {
      var raio = g && g.raio != null ? g.raio : null;
      if (!raio) return { conf: "baixa", motivo: "sem DN no texto nem raio na geometria", dados: { sistema: sh.sistema } };
      var ext = 2 * raio * 1000;
      dn = maisProximo(si.dns, ext); dnFonte = "geometria (Ø externo " + br(ext, 1) + " mm)";
      conf = pior(conf, "media"); motivos.push("DN sem texto no IFC: do diâmetro externo da geometria (Ø " + br(ext, 1) + " mm → DN " + dn + ")");
    }
    var dados = { sistema: sh.sistema, material: si.material, dn: dn, dnFonte: dnFonte, aviso: "", pontos: null, nome: el.tipoNome || el.nome, sistemaNome: si.nome };
    /* DN fora da lista do material: entra como PENDÊNCIA e nunca com confiança alta (o número pode estar errado) */
    if (si.dns.indexOf(dn) < 0) { dados.aviso = "DN " + dn + " fora da lista do material (" + si.dns.join(", ") + ")"; motivos.push(dados.aviso + ": entra e fica pendente no orçamento"); conf = pior(conf, "media"); }
    if (!g || (g.tipo !== "varredura" && !(g.tipo === "extrusao" && g.forma === "circulo"))) return { conf: "baixa", motivo: "a geometria do IFC não é um tubo (varredura de disco ou extrusão circular)", dados: dados };
    var polis = pontosTrecho(el);
    if (!polis.length) return { conf: "baixa", motivo: "a diretriz não tem trecho de 1 cm ou mais", dados: dados };
    dados.pontos = polis;
    return { conf: conf, motivo: si.nome + " DN " + dn + " (" + si.material + ") — sistema pelo " + sh.fonte + "; DN pelo " + dnFonte + (motivos.length ? "; " + motivos.join("; ") : ""), dados: dados };
  }

  function potenciaDe(el) {
    var p = prop(el, /^potencia\s*\(?w?\)?$/, /^potencia/);
    var n = p ? Number(String(p.valor).replace(",", ".")) : NaN;
    return isFinite(n) ? n : null;
  }
  function circuitoDe(el) {
    var ks = Object.keys(props(el)).filter(function (k) { return /^circuito/i.test(sem(k)); }).sort(), i;
    for (i = 0; i < ks.length; i++) {
      var v = props(el)[ks[i]]; if (v == null || v === "") continue;
      var m = /^\s*(\d+)\s*[-–]?\s*(.*)$/.exec(String(v));
      return { rotulo: m ? "C" + m[1] : String(v), descricao: m ? m[2] : "", n: m ? +m[1] : null };
    }
    return null;
  }
  function posicao(el) {
    var c = el.cena && el.cena.centro;
    return c ? { x: r4(c[0]), y: r4(c[1]), z: r4(c[2]) } : null;
  }
  function dimsCaixa(el) {
    var c = el.cena && el.cena.caixa; if (!c) return null;
    var d = [c.max[0] - c.min[0], c.max[1] - c.min[1], c.max[2] - c.min[2]].sort(function (a, b) { return b - a; });
    return d;
  }

  function terminal(el) {
    var tx = textoTipo(el), pos = posicao(el), dims = dimsCaixa(el), tc = el.tipoClasse;
    if (!pos) return { classe: "fica", conf: "baixa", motivo: "sem posição lida", dados: {} };
    var conf = tc === "IFCJUNCTIONBOXTYPE" || tc === "IFCLIGHTFIXTURETYPE" ? "alta" : "media";
    var pot = potenciaDe(el), circ = circuitoDe(el), tp = prop(el, /tipo de ponto/);
    if (tc === "IFCLIGHTFIXTURETYPE" || /luminari|ponto de luz|fita.*led|\bled\b/.test(sem(el.tipoNome))) {
      var tipoId = /tubular/.test(tx) ? "pc12s" : (/fita/.test(tx) ? "spote" : "pq18e");
      return { classe: "luminaria", conf: conf, motivo: "luminária \"" + (el.tipoNome || el.nome) + "\"" + (pot != null ? ", " + br(pot, 0) + " W" : ", sem potência no IFC") + (circ ? ", " + circ.rotulo : "") + " — por " + (tc === "IFCLIGHTFIXTURETYPE" ? "tipo LIGHTFIXTURE" : "nome do tipo"),
        dados: { pos: pos, tipoId: tipoId, potencia: pot, circuito: circ, origem: el.tipoNome || el.nome } };
    }
    if (tc === "IFCJUNCTIONBOXTYPE" || /caixa|condulete|junction/.test(sem(el.tipoNome))) {
      var q = quadro(el, pos);
      if (q) return q;
      var tpTxt = tp ? sem(String(tp.valor)) : "";
      if (tp && /interruptor|comando|paralelo|intermedi|botao|pulsador/.test(tpTxt)) {
        return { classe: "interruptor", conf: conf, motivo: "interruptor (\"Tipo de ponto\" = " + tp.valor + ")", dados: { pos: pos, tipoId: /intermedi/.test(tpTxt) ? "i1" : (/paralelo/.test(tpTxt) ? "p1" : "s1"), origem: el.tipoNome || el.nome, circuito: circ } };
      }
      if (tp && /tomada|forca|tug|tue|\bt\d/.test(tpTxt)) {
        return { classe: "tomada", conf: conf, motivo: "tomada (\"Tipo de ponto\" = " + tp.valor + ")" + (pot != null ? ", " + br(pot, 0) + " W" : ""), dados: { pos: pos, tipoId: pot != null && pot > 1500 ? "t20" : "t10", potencia: pot, origem: el.tipoNome || el.nome, circuito: circ } };
      }
      var metal = /metalic|condulete|galvan|aluminio/.test(tx);
      var peca = /octogon/.test(tx) ? "caixa_octogonal" : (dims && dims[0] >= 0.095 && dims[1] >= 0.095 ? "caixa_4x4" : "caixa_4x2");
      return { classe: "caixa", conf: conf, motivo: "caixa " + peca.replace("caixa_", "") + (metal ? " metálica" : " de PVC") + (dims ? " (" + br(dims[0] * 100, 1) + " × " + br(dims[1] * 100, 1) + " cm)" : "") + " — sem \"Tipo de ponto\": fica caixa", dados: { pos: pos, peca: peca, material: metal ? "metalica" : "pvc" } };
    }
    return { classe: "fica", conf: "baixa", motivo: "terminal \"" + (el.tipoNome || el.nome) + "\" sem regra (nem caixa, nem luminária)", dados: {} };
  }

  /* quadro: o nome (QD1, QM1, AL1…) e/ou a camada. ⚠ No IFC do QiBuilder o quadro de distribuição vem como IfcFlowFitting de tipo
     IfcJunctionBoxType (e não como IfcFlowController): por isso a regra vale para os dois caminhos. null = não é quadro. */
  function quadro(el, pos) {
    var cam = sem(el.camada), pelaCamada = /quadro de distribuicao|quadro/.test(cam), pelaSigla = QUADRO_RE.test(String(el.nome || "").trim());
    if (!pelaCamada && !pelaSigla && !/quadro|painel/.test(sem(el.tipoNome))) return null;
    if (!pos) return { classe: "fica", conf: "baixa", motivo: "quadro sem posição lida", dados: {} };
    var ic = prop(el, /nominalcurrent|corrente nominal/);
    return { classe: "quadro", conf: pelaSigla && pelaCamada ? "alta" : "media", motivo: "quadro \"" + (el.nome || el.tipoNome) + "\" — sem circuitos (o IFC não os traz)" + (ic ? "; corrente nominal " + ic.valor + " A só informativa" : ""),
      dados: { pos: pos, nome: String(el.nome || el.tipoNome || "QD"), correnteNominal: ic ? ic.valor : null, origem: el.tipoNome || el.nome } };
  }
  function controlador(el) {
    if (el.tipoClasse === "IFCFLOWMETERTYPE") return { classe: "fica", conf: "alta", motivo: "medidor (tipo FLOWMETER): o BIM não tem o equipamento — fica como IFC", dados: { medidor: true } };
    var q = quadro(el, posicao(el));
    return q || { classe: "fica", conf: "baixa", motivo: "controlador \"" + (el.nome || el.tipoNome) + "\" que não parece quadro", dados: {} };
  }

  function conexao(el) {
    var tx = textoTipo(el), tc = el.tipoClasse, fam = null;
    if (tc === "IFCCABLECARRIERFITTINGTYPE" || /eletric|eletro|fiacao|condulete|eletrocalha/.test(tx)) fam = "eletrica";
    else if (tc === "IFCPIPEFITTINGTYPE" || /conexao.*(tubo|pvc)|joelho|luva|\bte\b|curva|tubo/.test(tx)) fam = "hidro";
    if (!fam) return { classe: "fica", conf: "baixa", motivo: "conexão sem família conhecida (nem elétrica, nem hidráulica)", dados: {} };
    var sub = fam === "eletrica" ? (/eletrocalha|calha/.test(tx) ? "eletrocalha" : (/eletroduto|conduite/.test(tx) ? "eletroduto" : "")) : "";
    return { classe: "conexao", conf: tc ? "alta" : "media", motivo: "conexão " + (fam === "eletrica" ? "elétrica" + (sub ? " de " + sub : "") : "hidráulica") + ": some se o sistema for convertido (o BIM gera as conexões)", dados: { familia: fam, sub: sub } };
  }

  /* classificar(el): el = { uid, eid, mid, arq, classeIfc, nome, tipoNome, predef, tipoClasse, props, psets, camada, sistema, geo, cena, residuo, ajuste } */
  function classificar(el) {
    var cl = String(el.classeIfc || "").toUpperCase(), r, tx = textoTipo(el);
    var base = { uid: el.uid, eid: el.eid != null ? el.eid : el.id, mid: el.mid, arq: el.arq, nome: el.nome || el.tipoNome || "", classeIfc: cl, tipoNome: el.tipoNome || "", camada: el.camada || "" };
    function fim(classe, rr) {
      var conf = rr.conf, motivo = rr.motivo;
      if (classe !== "fica" && classe !== "conexao") {
        if (el.ajuste && el.cena == null) { conf = "baixa"; motivo = "sem calibração da posição: " + el.ajuste; }
        else if (el.residuo != null && el.residuo > LIM.residuo) { conf = "baixa"; motivo = "a geometria lida não bate com a malha (" + br(el.residuo * 100, 1) + " cm)"; }
        else if (el.residuo == null && el.cena) { conf = pior(conf, "media"); motivo += "; sem malha para conferir a posição"; }
      }
      /* ⚠ para onde a caixa/ponto olha: o eixo X do sólido no IFC (o QiBuilder põe ali a normal da parede, para dentro do
         ambiente — conferido: 135 de 135 caixas de parede batem com o ponto diretor do .qibzip). IFC (x, y) → cena (x, −y);
         no BIM a frente é o +Z local girado por rotY = atan2(dx, dz) (js/eleauto.js). Sem eixo horizontal → 0. */
      if ((classe === "caixa" || classe === "tomada" || classe === "interruptor") && rr.dados && el.geo && el.geo.frente) {
        var fx = el.geo.frente[0], fz = -el.geo.frente[1];
        rr.dados.rotY = Math.sqrt(fx * fx + fz * fz) > 0.5 ? Math.round(Math.atan2(fx, fz) * 10000) / 10000 : 0;
      }
      var out = { uid: base.uid, eid: base.eid, mid: base.mid, arq: base.arq, nome: base.nome, classeIfc: cl, tipoNome: base.tipoNome, camada: base.camada, classe: conf === "baixa" && classe === "fica" ? "fica" : classe, conf: conf, motivo: motivo, dados: rr.dados || {}, residuo: el.residuo == null ? null : el.residuo };
      return out;
    }
    if (cl === "IFCPIPESEGMENT" || el.tipoClasse === "IFCPIPESEGMENTTYPE") { r = tubo(el); return fim("tubo", r); }
    if (cl === "IFCFLOWSEGMENT" || cl === "IFCCABLESEGMENT" || cl === "IFCCABLECARRIERSEGMENT") {
      var cab = el.tipoClasse === "IFCCABLECARRIERSEGMENTTYPE";
      if (cab && /CABLETRAY|CABLELADDER|CABLETRUNKING/i.test(el.predef) || /eletrocalha|bandeja|calha/.test(tx) && !/eletroduto/.test(sem(el.tipoNome))) { r = eletrocalha(el); return fim("eletrocalha", r); }
      if (cab && /CONDUIT/i.test(el.predef) || /eletroduto|conduite/.test(tx)) { r = eletroduto(el); return fim("eletroduto", r); }
      if (!cab && el.tipoClasse === "" && el.geo && el.geo.tipo === "varredura" && /^(el|ed)\d*/i.test(String(el.nome || ""))) { r = eletroduto(el); r.conf = pior(r.conf, "baixa"); r.motivo = "sem tipo no IFC: só o nome e a geometria sugerem eletroduto (" + r.motivo + ")"; return fim("eletroduto", r); }
      return fim("fica", { conf: "baixa", motivo: "segmento \"" + (el.tipoNome || el.nome) + "\" que não é eletroduto, eletrocalha nem tubo reconhecido", dados: {} });
    }
    /* o TIPO manda sobre a classe da ocorrência: o QiBuilder põe caixa, ponto e quadro como IfcFlowFitting de tipo IfcJunctionBoxType */
    if (el.tipoClasse === "IFCFLOWMETERTYPE") { r = controlador(el); return fim(r.classe, r); }
    if (el.tipoClasse === "IFCJUNCTIONBOXTYPE" || el.tipoClasse === "IFCLIGHTFIXTURETYPE" || cl === "IFCFLOWTERMINAL" || cl === "IFCLIGHTFIXTURE") { r = terminal(el); return fim(r.classe, r); }
    if (cl === "IFCFLOWCONTROLLER") { r = controlador(el); return fim(r.classe, r); }
    if (cl === "IFCFLOWFITTING") { r = conexao(el); return fim(r.classe, r); }
    return fim("fica", { conf: "baixa", motivo: "classe " + cl + " sem regra de conversão", dados: {} });
  }

  /* ------------------------------------------------------------------ analisar / gerarOps */
  var ORDEM = ["eletroduto", "eletrocalha", "caixa", "luminaria", "tomada", "interruptor", "quadro", "tubo", "conexao"];
  var ROTULO = { eletroduto: "Eletrodutos", eletrocalha: "Eletrocalhas", caixa: "Caixas", luminaria: "Luminárias", tomada: "Tomadas", interruptor: "Interruptores", quadro: "Quadros", tubo: "Tubos hidráulicos", conexao: "Conexões (somem junto do sistema)" };

  function analisar(lista) {
    var aj = ajustar(lista), itens = lista.map(classificar), por = {}, ficam = [];
    ORDEM.forEach(function (c) { por[c] = { n: 0, alta: 0, media: 0, baixa: 0, aplicaveis: 0, metros: 0 }; });
    itens.forEach(function (it) {
      if (it.classe === "fica") { ficam.push({ uid: it.uid, nome: it.nome, tipoNome: it.tipoNome, classeIfc: it.classeIfc, motivo: it.motivo }); return; }
      var s = por[it.classe]; s.n++; s[it.conf]++;
      if (it.conf !== "baixa") s.aplicaveis++;
      var d = it.dados || {};
      if (d.pontos) d.pontos.forEach(function (p) { s.metros += comprimento(p); });
      else if (d.metros) s.metros += d.metros;
      if (it.conf === "baixa") ficam.push({ uid: it.uid, nome: it.nome, tipoNome: it.tipoNome, classeIfc: it.classeIfc, motivo: it.motivo, classe: it.classe });
    });
    ORDEM.forEach(function (c) { por[c].metros = r1(por[c].metros); });
    return { itens: itens, porClasse: por, ficam: ficam, ajuste: aj, ORDEM: ORDEM, ROTULO: ROTULO, total: itens.length };
  }

  function idDe(uid, k) { return "ifci-" + String(uid).replace(/[^A-Za-z0-9]+/g, "_") + "-" + k; }

  /* gerarOps(res, { aceitar:{classe:bool}, novoId(uid,k), loteId }) → { lote, ops, criadas, ocultados, conexoesOcultadas, metros, pendencias } */
  function gerarOps(res, opts) {
    opts = opts || {};
    var aceitar = opts.aceitar || {}, novoId = opts.novoId || idDe, ops = [], criadas = {}, ocultados = 0, ocultos = {}, pend = [], metros = {}, feitos = {}, acoP = {};
    function quer(c) { return aceitar[c] !== false; }
    function conta(c) { criadas[c] = (criadas[c] || 0) + 1; }
    function esconde(it) { if (ocultos[it.uid]) return; ocultos[it.uid] = 1; ops.push({ op: "apagarIfc", uid: it.uid, arq: it.arq != null ? it.arq : null, eid: it.eid }); }
    function somaAco(tipo, nome, L, novo) { var kk = tipo + "|" + nome, g = acoP[kk] || (acoP[kk] = { tipo: tipo, nome: nome, n: 0, m: 0 }); g.m += L; if (novo) g.n++; }
    res.itens.forEach(function (it) {
      if (it.conf === "baixa" || it.classe === "fica" || it.classe === "conexao" || !quer(it.classe)) return;
      var d = it.dados || {}, k;
      if (it.classe === "eletroduto") {
        d.pontos.forEach(function (poli) {
          for (k = 0; k + 1 < poli.length; k++) {
            var op = { op: "trecho", id: novoId(it.uid, k), sistema: "eletrica", material: d.material, dn: d.dn, p1: pt(poli[k]), p2: pt(poli[k + 1]) };
            if (d.aplicacao) op.aplicacao = d.aplicacao;
            ops.push(op);
            var Lk = norm(sub(poli[k + 1], poli[k])); metros.eletroduto = (metros.eletroduto || 0) + Lk;
            if (d.aco) {
              if (d.dn > 40) somaAco("acima", d.nome, Lk, !k);
              else if (d.leve) somaAco("leve", d.nome, Lk, !k);
            } else if (d.flex && d.dn > 32) somaAco("flex", d.nome, Lk, !k);
          }
        });
        if (d.aviso) pend.push("Eletroduto \"" + d.nome + "\": " + d.aviso + " — entra no desenho e fica pendente no orçamento.");
        conta("eletroduto"); esconde(it);
      } else if (it.classe === "eletrocalha") {
        ops.push({ op: "trecho", id: novoId(it.uid, 0), sistema: "bandeja", material: "eletrocalha", larg: d.larg, alt: d.alt, p1: pt(d.p1), p2: pt(d.p2) });
        metros.eletrocalha = (metros.eletrocalha || 0) + d.metros;
        conta("eletrocalha"); esconde(it);
      } else if (it.classe === "tubo") {
        d.pontos.forEach(function (poli) {
          for (k = 0; k + 1 < poli.length; k++) {
            ops.push({ op: "trecho", id: novoId(it.uid, k), sistema: d.sistema, material: d.material, dn: d.dn, p1: pt(poli[k]), p2: pt(poli[k + 1]) });
            metros.tubo = (metros.tubo || 0) + norm(sub(poli[k + 1], poli[k]));
          }
        });
        if (d.aviso) pend.push("Tubo \"" + d.nome + "\" (" + d.sistemaNome + "): " + d.aviso + " — entra no desenho e fica pendente no orçamento.");
        conta("tubo"); esconde(it);
      } else if (it.classe === "caixa") {
        ops.push({ op: "peca", id: novoId(it.uid, 0), peca: d.peca, sistema: "eletrica", material: d.material, x: d.pos.x, y: d.pos.y, z: d.pos.z, rotY: d.rotY || 0 });
        conta("caixa"); esconde(it);
      } else if (it.classe === "luminaria") {
        var inst = { Potencia_W: d.potencia != null ? String(d.potencia) : "", Circuito_quadro: d.circuito ? d.circuito.rotulo : "", Origem: "IFC: " + d.origem };
        ops.push({ op: "familia", id: novoId(it.uid, 0), famId: "ra-luminaria", tipoId: d.tipoId, x: d.pos.x, y: d.pos.y, z: d.pos.z, rotY: 0, inst: inst });
        if (d.potencia == null) pend.push("Luminária \"" + d.origem + "\": o IFC não traz a potência (W) — preencher.");
        conta("luminaria"); esconde(it);
      } else if (it.classe === "tomada") {
        ops.push({ op: "familia", id: novoId(it.uid, 0), famId: "ra-tomada", tipoId: d.tipoId, x: d.pos.x, y: d.pos.y, z: d.pos.z, rotY: d.rotY || 0,
          inst: { Circuito: d.circuito ? d.circuito.rotulo : "", Potencia_W: d.potencia != null ? d.potencia : "", Origem: "IFC: " + d.origem } });
        conta("tomada"); esconde(it);
      } else if (it.classe === "interruptor") {
        ops.push({ op: "familia", id: novoId(it.uid, 0), famId: "ra-interruptor", tipoId: d.tipoId, x: d.pos.x, y: d.pos.y, z: d.pos.z, rotY: d.rotY || 0, inst: { Comandos: "", Origem: "IFC: " + d.origem } });
        conta("interruptor"); esconde(it);
      } else if (it.classe === "quadro") {
        var proj = { versao: 1, origem: "IFC", circuitos: [], geral: null, alimentador: null };
        ops.push({ op: "familia", id: novoId(it.uid, 0), famId: "ele-quadro", tipoId: "pvc-12", x: d.pos.x, y: d.pos.y, z: d.pos.z, rotY: 0,
          inst: { Nome: d.nome, Altura_montagem: 0, Projeto_eletrico: JSON.stringify(proj), Origem: "IFC: " + d.origem } });
        pend.push("Quadro " + d.nome + ": o IFC não traz os circuitos — entra vazio; o dimensionamento fica com o projeto original.");
        conta("quadro"); esconde(it);
      }
      feitos[it.classe] = 1;
    });
    /* conexões: somem junto do sistema convertido (o BIM nativo gera as conexões dos trechos) */
    var elet = !!(criadas.eletroduto || criadas.eletrocalha), hid = !!criadas.tubo, conex = 0;
    if (quer("conexao")) res.itens.forEach(function (it) {
      if (it.classe !== "conexao" || it.conf === "baixa") return;
      var f = it.dados && it.dados.familia;
      var sb = it.dados && it.dados.sub, eletOk = sb === "eletrocalha" ? !!criadas.eletrocalha : (sb === "eletroduto" ? !!criadas.eletroduto : elet);
      if ((f === "eletrica" && eletOk) || (f === "hidro" && hid)) { esconde(it); conex++; }
    });
    if (conex) criadas.conexao = conex;
    ocultados = Object.keys(ocultos).length;
    Object.keys(acoP).sort().forEach(function (kk) {
      var g = acoP[kk], q = g.n + " trecho(s), " + br(g.m, 1) + " m";
      if (g.tipo === "leve") pend.push(g.nome + " (" + q + "): a SINAPI só tem o eletroduto de aço TIPO PESADO — orçado com a composição do pesado; conferir o preço do leve.");
      else if (g.tipo === "flex") pend.push(g.nome + " (" + q + "): o BIM só tem o eletroduto flexível de PVC até DN 32 — sem composição; cotar.");
      else pend.push(g.nome + " (" + q + "): a SINAPI 06/2026 não tem eletroduto de aço acima de 1 1/2\" — sem composição no orçamento; cotar.");
    });
    var vistoP = {}; pend = pend.filter(function (t) { if (vistoP[t]) return false; vistoP[t] = 1; return true; });
    Object.keys(metros).forEach(function (k2) { metros[k2] = r1(metros[k2]); });
    var lote = ops.length ? { op: "lote", id: opts.loteId || "lote-ifcinst-" + Date.now(), origem: "ifc-instalacoes", pedido: "Converter instalações do IFC em peças editáveis", ops: ops } : null;
    return { lote: lote, ops: ops, criadas: criadas, ocultados: ocultados, conexoesOcultadas: conex, metros: metros, pendencias: pend };
  }

  /* prepararPeca: junta o que o BIM entrega (uid, id, mid, arq, classe, nome, caixaMalha) com o índice e a geometria lida */
  function prepararPeca(adapt, idx, escala, peca) {
    var I = (idx && idx[peca.id]) || {}, geo = null;
    try { geo = lerPeca(adapt, peca.id, escala); } catch (e) { geo = null; }
    return { uid: peca.uid, eid: peca.id, id: peca.id, mid: peca.mid, arq: peca.arq, classeIfc: String(peca.classe || "").toUpperCase(), nome: dec(peca.nome || ""), caixaMalha: peca.caixaMalha || null,
      tipoNome: I.tipoNome || "", predef: I.predef || "", tipoClasse: I.tipoClasse || "", props: I.props || {}, psets: I.psets || {}, camada: I.camada || "", sistema: I.sistema || "", geo: geo };
  }

  var X = {
    lerPeca: lerPeca, indice: indice, ajustar: ajustar, classificar: classificar, analisar: analisar, gerarOps: gerarOps, prepararPeca: prepararPeca,
    ORDEM: ORDEM, ROTULO: ROTULO, LIM: LIM,
    _util: { dec: dec, polegada: polegada, milimetros: milimetros, sem: sem, colocacao: colocacao, eixo2: eixo2, pontosTrecho: pontosTrecho, caixaParaCena: caixaParaCena, paraCena: paraCena, idDe: idDe }
  };
  global.BimIfcInst = X;
  if (typeof module !== "undefined" && module.exports) module.exports = X;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
