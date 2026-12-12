/* =====================================================================
 * infloteexport.js — EXPORTAÇÃO DO LOTEAMENTO (INF-5): GeoJSON, KML e SHAPEFILE (.shp, .shx, .dbf, .prj em um .zip). Motor PURO (ES5, Node-testável), sem biblioteca nova.
 *
 * GEORREFERÊNCIA: a obra tem a implantação { lat, lon, anguloNorte } no ponto (0, 0) do modelo (js/icargeo.js). Cada vértice (x, z) vai a latitude/longitude por
 * IcarGeo.deMotor (o MESMO caminho do "Terreno pelo mapa"): x leste, z sul → y = −z norte, girado pelo anguloNorte. SEM implantação não há como georreferenciar:
 * as funções devolvem { ok:false, motivo } e a tela diz para ligar a obra ao mapa — nenhuma coordenada é chutada.
 * DATUM: o IcarGeo trabalha em GRS80 (SIRGAS 2000). O KML e o GeoJSON são lidos pelos programas como WGS84; a diferença entre os dois é de poucos centímetros
 * e fica anotada. O .prj do shapefile declara SIRGAS 2000 geográfico.
 * SHAPEFILE: o formato é simples (cabeçalho de 100 bytes + registros); sai um conjunto por camada (gleba, quadras, lotes, ruas) com os atributos no .dbf (latin-1).
 * ZIP: método "armazenado" (sem compressão) com CRC-32 — 40 linhas, o suficiente para o QGIS, o ArcGIS e o Google Earth abrirem.
 * Teste: node tools/test-infloteexport.js (confere a estrutura dos bytes do .shp, o .dbf e o zip lido de volta).
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function IG() { return dep("IcarGeo", "./icargeo.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  var PRJ = 'GEOGCS["SIRGAS 2000",DATUM["Sistema_de_Referencia_Geocentrico_para_las_AmericaS_2000",SPHEROID["GRS 1980",6378137,298.257222101]],PRIMEM["Greenwich",0],UNIT["Degree",0.0174532925199433]]';

  function geoValida(geo) { return !!geo && fin(+geo.lat) && fin(+geo.lon) && geo.lat !== "" && geo.lon !== "" && geo.lat !== null && geo.lon !== null; }
  function conversor(geo) {
    var G = IG(), g = { lat: +geo.lat, lon: +geo.lon, norte: +geo.anguloNorte || 0, x0: 0, y0: 0 };
    return function (x, z) { var r = G.deMotor(g, x, -z); return [r.lon, r.lat]; };
  }
  function anelLL(p, conv) { return p.map(function (q) { return conv(q[0], q[1]); }); }
  function GR() { return dep("InfLoteRegiao", "./infloteregiao.js"); }
  function areaMod(p) { var a = 0, n = p.length, i; for (i = 0; i < n; i++) { var q = p[i], r = p[(i + 1) % n]; a += q[0] * r[1] - r[0] * q[1]; } return a / 2; }
  /* uma região (anéis com sinal: contorno > 0, furo < 0) → feições { aneis:[contorno, furo…] }: cada furo vai para o contorno que o contém. ⚠ Exportar o furo como polígono
     CHEIO pintaria de restrição uma área que não é (ilha de terreno suave dentro de declividade, por exemplo). */
  function feicoesDeRegiao(reg, props) {
    var G = GR(), rings = arr(reg).filter(function (a) { return a.p.length >= 3; }), outs = rings.filter(function (a) { return areaMod(a.p) > 0; }), furos = rings.filter(function (a) { return areaMod(a.p) < 0; });
    return outs.map(function (o) {
      var meus = furos.filter(function (f) { return G && G.contem([o], f.p[0][0], f.p[0][1]); }), liq = areaMod(o.p) + meus.reduce(function (s, f) { return s + areaMod(f.p); }, 0), pr = {}, k;
      for (k in props) pr[k] = props[k]; pr.area_m2 = +liq.toFixed(2);
      return { aneis: [o.p].concat(meus.map(function (f) { return f.p; })), props: pr };
    });
  }
  /* contorno anti-horário e furo horário em lon/lat (RFC 7946 e convenção do KML); `inverso` para o shapefile (contorno horário, furo anti-horário) */
  function orientar(aneis, conv, inverso) {
    return aneis.map(function (a, i) { var ll = anelLL(a, conv), cw = areaLL(ll) < 0, quer = (i === 0) !== !!inverso; if (quer === cw) ll = ll.slice().reverse(); ll.push(ll[0]); return ll; });
  }
  function areaLL(p) { var a = 0, n = p.length, i; for (i = 0; i < n; i++) { var q = p[i], r = p[(i + 1) % n]; a += q[0] * r[1] - r[0] * q[1]; } return a / 2; }

  /* as camadas em coordenadas do modelo: { nome, tipo: "poligono"|"linha", feicoes:[{ aneis:[[ [x,z]… ]]  | pts:[[x,z]…], props:{…} }] } */
  function camadas(R) {
    var q = R.quadro, L = [];
    L.push({ nome: "gleba", titulo: "Gleba", tipo: "poligono", feicoes: [{ aneis: [R.gleba.anel.p], props: { nome: R.def.nome, area_m2: +R.gleba.area.toFixed(2), perim_m: +R.gleba.perimetro.toFixed(2) } }] });
    L.push({ nome: "quadras", titulo: "Quadras", tipo: "poligono", feicoes: R.quadras.map(function (b) { return { aneis: b.regiao.map(function (a) { return a.p; }), props: { id: b.id, nome: b.nome, area_m2: +b.area.toFixed(2), lotes: b.lotes.length } }; }) });
    L.push({ nome: "lotes", titulo: "Lotes", tipo: "poligono", feicoes: R.lotes.map(function (l) { return { aneis: [l.anel.p], props: { id: l.id, quadra: l.quadra, lote: l.num, area_m2: +l.area.toFixed(2), frente_m: +l.frente.toFixed(2), esquina: l.esquina ? "sim" : "nao", situacao: l.ok ? "ok" : "abaixo do minimo", motivo: l.motivos.join("; ") } }; }) });
    L.push({ nome: "ruas", titulo: "Ruas (eixos)", tipo: "linha", feicoes: R.ruas.map(function (r) { return { pts: r.pts, props: { nome: r.nome, largura_m: +r.largura.toFixed(2), compr_m: +r.comprimento.toFixed(2), secao: r.secao } }; }) });
    var rest = [];
    ["leito", "dominio", "app", "faixa", "decl"].forEach(function (k) { feicoesDeRegiao(R.regioes[k], { tipo: k }).forEach(function (f) { rest.push(f); }); });
    L.push({ nome: "restricoes", titulo: "Restrições (APP, faixa, declividade)", tipo: "poligono", feicoes: rest });
    var pub = [];
    arr(R.publicas).forEach(function (pb) { feicoesDeRegiao(pb.regiao, { tipo: pb.tipo }).forEach(function (f) { pub.push(f); }); });
    L.push({ nome: "areas_publicas", titulo: "Áreas públicas desenhadas", tipo: "poligono", feicoes: pub });
    return L;
  }

  /* ---------- GeoJSON ---------- */
  function geojson(R, geo) {
    if (!geoValida(geo)) return { ok: false, motivo: "A obra não tem implantação (latitude e longitude do ponto 0,0): ligue o modelo ao mapa em Terreno pelo mapa ou em Implantação antes de exportar." };
    var conv = conversor(geo), feats = [];
    camadas(R).forEach(function (c) {
      c.feicoes.forEach(function (f) {
        var p = {}, k; for (k in f.props) p[k] = f.props[k]; p.camada = c.nome;
        if (c.tipo === "linha") feats.push({ type: "Feature", properties: p, geometry: { type: "LineString", coordinates: anelLL(f.pts, conv) } });
        else {
          var an = orientar(f.aneis, conv, false);
          /* GeoJSON (RFC 7946): contorno em sentido anti-horário, furos em horário */
          feats.push({ type: "Feature", properties: p, geometry: { type: "Polygon", coordinates: an } });
        }
      });
    });
    return { ok: true, json: JSON.stringify({ type: "FeatureCollection", name: R.def.nome, features: feats }), nFeicoes: feats.length };
  }

  /* ---------- KML ---------- */
  var ESTILO = { gleba: "ff2f6f3e", quadras: "ff8a8a8a", lotes: "ff3e7d3a", ruas: "ff1f6fd6", restricoes: "ff1c1cd0", areas_publicas: "ff50b050" };
  function kml(R, geo) {
    if (!geoValida(geo)) return { ok: false, motivo: "A obra não tem implantação (latitude e longitude do ponto 0,0): ligue o modelo ao mapa em Terreno pelo mapa ou em Implantação antes de exportar." };
    var conv = conversor(geo), s = '<?xml version="1.0" encoding="UTF-8"?>\n<kml xmlns="http://www.opengis.net/kml/2.2"><Document><name>' + esc(R.def.nome) + "</name>\n";
    s += "<description>Gerado pelo NativBIM Infra (INF-5, Loteamento). Coordenadas calculadas da implantação da obra (datum SIRGAS 2000; lido como WGS84, diferença de poucos centímetros).</description>\n";
    Object.keys(ESTILO).forEach(function (k) { s += '<Style id="s-' + k + '"><LineStyle><color>' + ESTILO[k] + '</color><width>' + (k === "lotes" ? 1 : 2) + '</width></LineStyle><PolyStyle><color>' + (k === "restricoes" ? "551c1cd0" : "00ffffff") + '</color><fill>' + (k === "restricoes" || k === "areas_publicas" ? 1 : 0) + "</fill></PolyStyle></Style>\n"; });
    function coordsLL(l) { return l.map(function (q) { return q[0].toFixed(8) + "," + q[1].toFixed(8) + ",0"; }).join(" "); }
    function coords(pts) { return coordsLL(anelLL(pts, conv)); }
    camadas(R).forEach(function (c) {
      s += "<Folder><name>" + esc(c.titulo) + "</name>\n";
      c.feicoes.forEach(function (f) {
        var nome = f.props.id || f.props.nome || f.props.tipo || c.titulo, desc = Object.keys(f.props).map(function (k) { return k + ": " + f.props[k]; }).join("; ");
        s += "<Placemark><name>" + esc(nome) + "</name><description>" + esc(desc) + '</description><styleUrl>#s-' + c.nome + "</styleUrl>";
        if (c.tipo === "linha") s += "<LineString><tessellate>1</tessellate><coordinates>" + coords(f.pts, false) + "</coordinates></LineString>";
        else { var an = orientar(f.aneis, conv, false); s += "<Polygon><outerBoundaryIs><LinearRing><coordinates>" + coordsLL(an[0]) + "</coordinates></LinearRing></outerBoundaryIs>" + an.slice(1).map(function (a) { return "<innerBoundaryIs><LinearRing><coordinates>" + coordsLL(a) + "</coordinates></LinearRing></innerBoundaryIs>"; }).join("") + "</Polygon>"; }
        s += "</Placemark>\n";
      });
      s += "</Folder>\n";
    });
    return { ok: true, kml: s + "</Document></kml>\n" };
  }

  /* ---------- SHAPEFILE ---------- */
  function latin1(s) { var b = [], i; s = String(s == null ? "" : s); for (i = 0; i < s.length; i++) { var c = s.charCodeAt(i); b.push(c < 256 ? c : 63); } return b; }
  function shapefile(camada, geo) {
    var conv = conversor(geo), pol = camada.tipo === "poligono", feats = camada.feicoes, partes = [];
    feats.forEach(function (f) {
      var rings = pol ? orientar(f.aneis, conv, true) : [anelLL(f.pts, conv)];   /* shapefile: contorno horário, furo anti-horário */
      partes.push(rings);
    });
    var nRec = partes.length, tam = 100, i, j, k, recLen = [], x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    partes.forEach(function (rings) {
      var np = 0; rings.forEach(function (r) { np += r.length; });
      recLen.push(44 + 4 * rings.length + 16 * np); tam += 8 + recLen[recLen.length - 1];
      rings.forEach(function (r) { r.forEach(function (q) { if (q[0] < x0) x0 = q[0]; if (q[0] > x1) x1 = q[0]; if (q[1] < y0) y0 = q[1]; if (q[1] > y1) y1 = q[1]; }); });
    });
    if (!nRec) { x0 = y0 = x1 = y1 = 0; }
    var shp = new Uint8Array(tam), dv = new DataView(shp.buffer), shx = new Uint8Array(100 + 8 * nRec), dx = new DataView(shx.buffer), tipo = pol ? 5 : 3;
    function cab(v, comp) { v.setInt32(0, 9994, false); v.setInt32(24, comp / 2, false); v.setInt32(28, 1000, true); v.setInt32(32, nRec ? tipo : 0, true); v.setFloat64(36, x0, true); v.setFloat64(44, y0, true); v.setFloat64(52, x1, true); v.setFloat64(60, y1, true); }
    cab(dv, tam); cab(dx, 100 + 8 * nRec);
    var off = 100;
    for (i = 0; i < nRec; i++) {
      var rings = partes[i], np = 0, bx0 = Infinity, by0 = Infinity, bx1 = -Infinity, by1 = -Infinity;
      rings.forEach(function (r) { np += r.length; r.forEach(function (q) { if (q[0] < bx0) bx0 = q[0]; if (q[0] > bx1) bx1 = q[0]; if (q[1] < by0) by0 = q[1]; if (q[1] > by1) by1 = q[1]; }); });
      dx.setInt32(100 + 8 * i, off / 2, false); dx.setInt32(104 + 8 * i, recLen[i] / 2, false);
      dv.setInt32(off, i + 1, false); dv.setInt32(off + 4, recLen[i] / 2, false);
      var p = off + 8; dv.setInt32(p, tipo, true); dv.setFloat64(p + 4, bx0, true); dv.setFloat64(p + 12, by0, true); dv.setFloat64(p + 20, bx1, true); dv.setFloat64(p + 28, by1, true);
      dv.setInt32(p + 36, rings.length, true); dv.setInt32(p + 40, np, true);
      var ini = 0; for (j = 0; j < rings.length; j++) { dv.setInt32(p + 44 + 4 * j, ini, true); ini += rings[j].length; }
      var q0 = p + 44 + 4 * rings.length;
      rings.forEach(function (r) { r.forEach(function (q) { dv.setFloat64(q0, q[0], true); dv.setFloat64(q0 + 8, q[1], true); q0 += 16; }); });
      off += 8 + recLen[i];
    }
    /* .dbf: todos os campos de texto (C, 80), números como texto com ponto — o QGIS converte pela leitura; simples e sem arredondamento escondido */
    var campos = []; feats.forEach(function (f) { Object.keys(f.props).forEach(function (kk) { if (campos.indexOf(kk) < 0) campos.push(kk); }); });
    var LC = 80, hdr = 32 + 32 * campos.length + 1, rl = 1 + campos.length * LC, dbf = new Uint8Array(hdr + rl * nRec + 1), dd = new DataView(dbf.buffer), hoje = new Date();
    dbf[0] = 3; dbf[1] = hoje.getFullYear() - 1900; dbf[2] = hoje.getMonth() + 1; dbf[3] = hoje.getDate(); dd.setInt32(4, nRec, true); dd.setInt16(8, hdr, true); dd.setInt16(10, rl, true); dbf[29] = 0x57;
    campos.forEach(function (nm, c) {
      var b = latin1(nm.slice(0, 10)), o = 32 + 32 * c; for (k = 0; k < b.length; k++) dbf[o + k] = b[k]; dbf[o + 11] = 67; dbf[o + 16] = LC;
    });
    dbf[hdr - 1] = 13;
    feats.forEach(function (f, r) {
      var o = hdr + rl * r; dbf[o] = 32;
      campos.forEach(function (nm, c) { var b = latin1(f.props[nm]).slice(0, LC), oo = o + 1 + c * LC; for (k = 0; k < LC; k++) dbf[oo + k] = k < b.length ? b[k] : 32; });
    });
    dbf[dbf.length - 1] = 26;
    return { shp: shp, shx: shx, dbf: dbf, prj: PRJ, n: nRec, campos: campos };
  }

  /* ---------- ZIP (armazenado) ---------- */
  var _crc = null;
  function crc32(b) {
    if (!_crc) { _crc = []; for (var n = 0; n < 256; n++) { var c = n, k; for (k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; _crc[n] = c >>> 0; } }
    var x = 0xFFFFFFFF, i; for (i = 0; i < b.length; i++) x = _crc[(x ^ b[i]) & 255] ^ (x >>> 8);
    return (x ^ 0xFFFFFFFF) >>> 0;
  }
  function bytes(s) { if (typeof s !== "string") return s; var b = []; var enc = typeof TextEncoder !== "undefined" ? new TextEncoder().encode(s) : null; if (enc) return enc; var i; for (i = 0; i < s.length; i++) b.push(s.charCodeAt(i) & 255); return new Uint8Array(b); }
  function zip(arquivos) {
    var partes = [], central = [], off = 0;
    arquivos.forEach(function (a) {
      var nome = bytes(a.nome), dado = bytes(a.dados), crc = crc32(dado), h = new Uint8Array(30 + nome.length), v = new DataView(h.buffer);
      v.setUint32(0, 0x04034b50, true); v.setUint16(4, 20, true); v.setUint16(6, 0x0800, true); v.setUint16(8, 0, true); v.setUint16(10, 0, true); v.setUint16(12, 0x21, true);
      v.setUint32(14, crc, true); v.setUint32(18, dado.length, true); v.setUint32(22, dado.length, true); v.setUint16(26, nome.length, true); v.setUint16(28, 0, true);
      h.set(nome, 30); partes.push(h, dado);
      var c = new Uint8Array(46 + nome.length), w = new DataView(c.buffer);
      w.setUint32(0, 0x02014b50, true); w.setUint16(4, 20, true); w.setUint16(6, 20, true); w.setUint16(8, 0x0800, true); w.setUint16(10, 0, true); w.setUint16(12, 0, true); w.setUint16(14, 0x21, true);
      w.setUint32(16, crc, true); w.setUint32(20, dado.length, true); w.setUint32(24, dado.length, true); w.setUint16(28, nome.length, true); w.setUint32(42, off, true);
      c.set(nome, 46); central.push(c); off += h.length + dado.length;
    });
    var tc = 0; central.forEach(function (c) { tc += c.length; });
    var fim = new Uint8Array(22), e = new DataView(fim.buffer); e.setUint32(0, 0x06054b50, true); e.setUint16(8, arquivos.length, true); e.setUint16(10, arquivos.length, true); e.setUint32(12, tc, true); e.setUint32(16, off, true);
    var total = off + tc + 22, out = new Uint8Array(total), p = 0;
    partes.concat(central, [fim]).forEach(function (b) { out.set(b, p); p += b.length; });
    return out;
  }
  function shapefileZip(R, geo) {
    if (!geoValida(geo)) return { ok: false, motivo: "A obra não tem implantação (latitude e longitude do ponto 0,0): ligue o modelo ao mapa antes de exportar." };
    var arq = [], resumo = [];
    camadas(R).forEach(function (c) {
      if (!c.feicoes.length) return;
      var s = shapefile(c, geo);
      arq.push({ nome: c.nome + ".shp", dados: s.shp }, { nome: c.nome + ".shx", dados: s.shx }, { nome: c.nome + ".dbf", dados: s.dbf }, { nome: c.nome + ".prj", dados: s.prj });
      resumo.push({ camada: c.nome, n: s.n });
    });
    arq.push({ nome: "LEIA-ME.txt", dados: "Loteamento " + R.def.nome + " — exportado pelo NativBIM Infra (INF-5).\r\nCoordenadas geográficas (graus) em SIRGAS 2000, calculadas da implantação da obra.\r\nCamadas: " + resumo.map(function (r) { return r.camada + " (" + r.n + ")"; }).join(", ") + ".\r\nOs atributos do .dbf estão como texto (latin-1); converta para número no SIG se for calcular." });
    return { ok: true, zip: zip(arq), resumo: resumo };
  }

  var InfLoteExport = { VERSAO: 1, camadas: camadas, feicoesDeRegiao: feicoesDeRegiao, areaLL: areaLL, geojson: geojson, kml: kml, shapefile: shapefile, shapefileZip: shapefileZip, zip: zip, crc32: crc32, geoValida: geoValida, PRJ: PRJ };
  global.InfLoteExport = InfLoteExport;
  if (typeof module !== "undefined" && module.exports) module.exports = InfLoteExport;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
