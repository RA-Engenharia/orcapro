/* =====================================================================
 * icargeo.js — GEOGRAFIA DO PLANO DE IÇAMENTO (ESPEC-ICAMENTO-CENARIO.md §II.7). Motor PURO (ES5, testável em Node).
 *  - local ↔ geográfico: deslocamento em metros (leste, norte) pelos RAIOS DO ELIPSOIDE (GRS80 = SIRGAS 2000) no ponto;
 *  - UTM (Krüger, série em n até n⁴ — milímetro dentro do fuso), ida e volta, com o fuso e o EPSG do SIRGAS 2000/WGS 84;
 *  - Web Mercator (tile e resolução);
 *  - SOL: posição e nascer/pôr pelo algoritmo da NOAA (Meeus), para a luz da cena e a janela do clima;
 *  - georreferência do MODELO: { lat, lon (do ponto x0,y0 do motor), x0, y0, norte (graus: o norte verdadeiro girado a partir do
 *    +Y do modelo, anti-horário) } — vinda do IFC (IfcSite + TrueNorth, ou IfcMapConversion + IfcProjectedCRS) ou marcada;
 *  - leitura de coordenada colada: link do Google Maps (@lat,lon / !3d…!4d… / q=lat,lon), "lat, lon", graus-minutos-segundos.
 * ⚠ As coordenadas do motor são as do IFC (o bim.js abre sem deslocar para a origem): a conversão do IfcMapConversion vale direto.
 * ===================================================================== */
(function (global) {
  "use strict";
  var A = 6378137, F = 1 / 298.257222101, E2 = F * (2 - F);   // GRS80 (SIRGAS 2000); WGS 84 difere em décimos de mm aqui
  var RAD = Math.PI / 180;

  /* ---------- local (metros) ↔ geográfico ---------- */
  function raios(lat) { var s = Math.sin(lat * RAD), w = Math.sqrt(1 - E2 * s * s); return { M: A * (1 - E2) / (w * w * w), N: A / w }; }
  function deslocar(lat, lon, leste, norte) { var r = raios(lat); return { lat: lat + norte / r.M / RAD, lon: lon + leste / (r.N * Math.cos(lat * RAD)) / RAD }; }
  function enu(lat0, lon0, lat, lon) { var r = raios(lat0); return { e: (lon - lon0) * RAD * r.N * Math.cos(lat0 * RAD), n: (lat - lat0) * RAD * r.M }; }

  /* ---------- UTM (Krüger) ---------- */
  var n_ = F / (2 - F), n2 = n_ * n_, n3 = n2 * n_, n4 = n3 * n_;
  var AA = A / (1 + n_) * (1 + n2 / 4 + n4 / 64);
  var ALF = [n_ / 2 - 2 * n2 / 3 + 5 * n3 / 16 + 41 * n4 / 180, 13 * n2 / 48 - 3 * n3 / 5 + 557 * n4 / 1440, 61 * n3 / 240 - 103 * n4 / 140, 49561 * n4 / 161280];
  var BET = [n_ / 2 - 2 * n2 / 3 + 37 * n3 / 96 - n4 / 360, n2 / 48 + n3 / 15 - 437 * n4 / 1440, 17 * n3 / 480 - 37 * n4 / 840, 4397 * n4 / 161280];
  var DEL = [2 * n_ - 2 * n2 / 3 - 2 * n3 + 116 * n4 / 45, 7 * n2 / 3 - 8 * n3 / 5 - 227 * n4 / 45, 56 * n3 / 15 - 136 * n4 / 35, 4279 * n4 / 630];
  var K0 = 0.9996;
  function atanh(x) { return 0.5 * Math.log((1 + x) / (1 - x)); }
  function sinh(x) { return (Math.exp(x) - Math.exp(-x)) / 2; }
  function cosh(x) { return (Math.exp(x) + Math.exp(-x)) / 2; }
  function fusoDe(lon) { return Math.floor((lon + 180) / 6) + 1; }
  function utm(lat, lon, fuso) {
    fuso = fuso || fusoDe(lon);
    var l0 = ((fuso - 1) * 6 - 180 + 3) * RAD, phi = lat * RAD, dl = lon * RAD - l0, c = 2 * Math.sqrt(n_) / (1 + n_);
    var t = sinh(atanh(Math.sin(phi)) - c * atanh(c * Math.sin(phi))), xi = Math.atan(t / Math.cos(dl)), eta = atanh(Math.sin(dl) / Math.sqrt(1 + t * t));
    var e = eta, nn = xi;
    for (var j = 1; j <= 4; j++) { e += ALF[j - 1] * Math.cos(2 * j * xi) * sinh(2 * j * eta); nn += ALF[j - 1] * Math.sin(2 * j * xi) * cosh(2 * j * eta); }
    return { fuso: fuso, sul: lat < 0, e: 500000 + K0 * AA * e, n: (lat < 0 ? 10000000 : 0) + K0 * AA * nn };
  }
  function deUtm(e, n, fuso, sul) {
    var xi = (n - (sul ? 10000000 : 0)) / (K0 * AA), eta = (e - 500000) / (K0 * AA), xp = xi, ep = eta;
    for (var j = 1; j <= 4; j++) { xp -= BET[j - 1] * Math.sin(2 * j * xi) * cosh(2 * j * eta); ep -= BET[j - 1] * Math.cos(2 * j * xi) * sinh(2 * j * eta); }
    var chi = Math.asin(Math.sin(xp) / cosh(ep)), phi = chi;
    for (var k = 1; k <= 4; k++) phi += DEL[k - 1] * Math.sin(2 * k * chi);
    var l0 = ((fuso - 1) * 6 - 180 + 3) * RAD;
    return { lat: phi / RAD, lon: (l0 + Math.atan(sinh(ep) / Math.cos(xp))) / RAD };
  }
  /* EPSG → fuso UTM: SIRGAS 2000 (31965–31985: 11N…25S do Brasil), WGS 84 (326NN norte, 327NN sul) */
  function fusoDoEpsg(cod) {
    var c = +String(cod || "").replace(/[^0-9]/g, "");
    if (c >= 31978 && c <= 31985) return { fuso: c - 31960, sul: true, nome: "SIRGAS 2000 / UTM " + (c - 31960) + "S" };
    if (c === 31977) return { fuso: 17, sul: true, nome: "SIRGAS 2000 / UTM 17S" };
    /* ⚠ norte: 31965 = 11N … 31976 = 22N (registro EPSG). Com 31955 no lugar de 31954, Roraima e Amapá iam para o fuso vizinho (centenas de km). */
    if (c >= 31965 && c <= 31976) return { fuso: c - 31954, sul: false, nome: "SIRGAS 2000 / UTM " + (c - 31954) + "N" };
    if (c >= 32601 && c <= 32660) return { fuso: c - 32600, sul: false, nome: "WGS 84 / UTM " + (c - 32600) + "N" };
    if (c >= 32701 && c <= 32760) return { fuso: c - 32700, sul: true, nome: "WGS 84 / UTM " + (c - 32700) + "S" };
    return null;
  }

  /* ---------- Web Mercator ---------- */
  function tileDe(lat, lon, z) { var nz = Math.pow(2, z), la = lat * RAD; return { x: (lon + 180) / 360 * nz, y: (1 - Math.log(Math.tan(la) + 1 / Math.cos(la)) / Math.PI) / 2 * nz }; }
  function resolucao(lat, z) { return 156543.03392 * Math.cos(lat * RAD) / Math.pow(2, z); }

  /* ---------- SOL (NOAA / Meeus) ---------- */
  function diaJuliano(ms) { return ms / 86400000 + 2440587.5; }
  function solNoInstante(jd) {
    var T = (jd - 2451545) / 36525;
    var L0 = (280.46646 + T * (36000.76983 + T * 0.0003032)) % 360, M = 357.52911 + T * (35999.05029 - 0.0001537 * T), e = 0.016708634 - T * (0.000042037 + 0.0000001267 * T);
    var C = Math.sin(M * RAD) * (1.914602 - T * (0.004817 + 0.000014 * T)) + Math.sin(2 * M * RAD) * (0.019993 - 0.000101 * T) + Math.sin(3 * M * RAD) * 0.000289;
    var lamb = L0 + C - 0.00569 - 0.00478 * Math.sin((125.04 - 1934.136 * T) * RAD);
    var eps0 = 23 + (26 + (21.448 - T * (46.815 + T * (0.00059 - T * 0.001813))) / 60) / 60, eps = eps0 + 0.00256 * Math.cos((125.04 - 1934.136 * T) * RAD);
    var dec = Math.asin(Math.sin(eps * RAD) * Math.sin(lamb * RAD)) / RAD;
    var y = Math.tan(eps / 2 * RAD); y *= y;
    var eqt = 4 / RAD * (y * Math.sin(2 * L0 * RAD) - 2 * e * Math.sin(M * RAD) + 4 * e * y * Math.sin(M * RAD) * Math.cos(2 * L0 * RAD) - 0.5 * y * y * Math.sin(4 * L0 * RAD) - 1.25 * e * e * Math.sin(2 * M * RAD));
    return { dec: dec, eqt: eqt };
  }
  /* posição do sol: elevação (graus acima do horizonte) e azimute (graus a partir do NORTE, horário) */
  function sol(lat, lon, ms) {
    var s = solNoInstante(diaJuliano(ms)), d = new Date(ms), minUtc = d.getUTCHours() * 60 + d.getUTCMinutes() + d.getUTCSeconds() / 60;
    var tst = minUtc + s.eqt + 4 * lon, ha = tst / 4 - 180;
    var cz = Math.sin(lat * RAD) * Math.sin(s.dec * RAD) + Math.cos(lat * RAD) * Math.cos(s.dec * RAD) * Math.cos(ha * RAD);
    cz = Math.max(-1, Math.min(1, cz));
    var zen = Math.acos(cz) / RAD, az;
    var den = Math.cos(lat * RAD) * Math.sin(zen * RAD);
    if (Math.abs(den) < 1e-9) az = 0;
    else { var ca = (Math.sin(lat * RAD) * Math.cos(zen * RAD) - Math.sin(s.dec * RAD)) / den; ca = Math.max(-1, Math.min(1, ca)); az = Math.acos(ca) / RAD; az = ha > 0 ? (az + 180) % 360 : (540 - az) % 360; }
    return { elevacao: 90 - zen, azimute: az };
  }
  /* nascer e pôr (instantes em ms UTC) do dia civil `dia` (AAAA-MM-DD) — duas passadas (a segunda com o sol do próprio instante) */
  function nascerPor(lat, lon, dia) {
    var b = Date.UTC(+dia.slice(0, 4), +dia.slice(5, 7) - 1, +dia.slice(8, 10));
    function evento(sinal) {
      var t = b + 12 * 3600000 - lon / 15 * 3600000;
      for (var k = 0; k < 2; k++) {
        var s = solNoInstante(diaJuliano(t));
        var cH = Math.cos(90.833 * RAD) / (Math.cos(lat * RAD) * Math.cos(s.dec * RAD)) - Math.tan(lat * RAD) * Math.tan(s.dec * RAD);
        if (cH > 1 || cH < -1) return null;   // sol da meia-noite / noite polar
        var H = Math.acos(cH) / RAD, minUtc = 720 - 4 * (lon + sinal * H) - s.eqt;
        t = b + minUtc * 60000;
      }
      return t;
    }
    var noon = b + (720 - 4 * lon - solNoInstante(diaJuliano(b + 12 * 3600000)).eqt) * 60000;
    return { nascer: evento(1), por: evento(-1), meioDia: noon };
  }


  /* ---------- PLUS CODE (Open Location Code, algoritmo aberto do Google — github.com/google/open-location-code, Apache 2.0) ----------
     Completo ("58HHXJXP+38W") ou curto ("XJXP+38W", que só vale com uma referência perto: a localidade, buscada pelo mapa). Aritmética
     inteira, como as implementações de referência (nada de acumular erro de ponto flutuante dígito a dígito). */
  var OLC_A = "23456789CFGHJMPQRVWX", OLC_PAR = 8000, OLC_FLAT = 8000 * 3125, OLC_FLNG = 8000 * 1024;
  function olcValido(c) {
    var s = String(c || "").toUpperCase(), i = s.indexOf("+");
    if (!s || i < 0 || i !== s.lastIndexOf("+") || i > 8 || i % 2 === 1) return false;
    if (s.length - i - 1 === 1) return false;
    var pad = s.indexOf("0");
    if (pad >= 0) { if (i < 8 || pad === 0 || pad % 2 === 1 || s.length > i + 1) return false; if (!/^[^0]*0+\+$/.test(s)) return false; }
    for (var k = 0; k < s.length; k++) { var ch = s.charAt(k); if (ch !== "+" && ch !== "0" && OLC_A.indexOf(ch) < 0) return false; }
    return true;
  }
  function olcCompleto(c) { var s = String(c || "").toUpperCase(); if (!olcValido(s) || s.indexOf("+") !== 8) return false; return OLC_A.indexOf(s.charAt(0)) <= 8 && (OLC_A.indexOf(s.charAt(1)) <= 17); }
  function olcCurto(c) { var s = String(c || "").toUpperCase(), i = s.indexOf("+"); return olcValido(s) && i >= 0 && i < 8; }
  function olcEncode(lat, lon, tam) {
    tam = tam || 10; if (tam < 2 || (tam < 10 && tam % 2 === 1)) tam = 10; if (tam > 15) tam = 15;
    lat = Math.min(90, Math.max(-90, +lat)); lon = +lon; while (lon < -180) lon += 360; while (lon >= 180) lon -= 360;
    if (lat === 90) lat -= Math.pow(20, 2 - Math.min(tam, 10) / 2);
    var la = Math.floor(Math.round((lat + 90) * OLC_FLAT * 1e6) / 1e6), lo = Math.floor(Math.round((lon + 180) * OLC_FLNG * 1e6) / 1e6), grade = "", pares = "", i;
    if (tam > 10) { for (i = 0; i < 5; i++) { grade = OLC_A.charAt((la % 5) * 4 + (lo % 4)) + grade; la = Math.floor(la / 5); lo = Math.floor(lo / 4); } }
    else { la = Math.floor(la / 3125); lo = Math.floor(lo / 1024); }
    for (i = 0; i < 5; i++) { pares = OLC_A.charAt(la % 20) + OLC_A.charAt(lo % 20) + pares; la = Math.floor(la / 20); lo = Math.floor(lo / 20); }
    /* acima: cada passo põe (lat, lon) NA FRENTE do que já existe, o que inverte a ordem dentro do par — corrige aqui */
    var fix = ""; for (i = 0; i < 10; i += 2) fix += pares.charAt(i) + pares.charAt(i + 1);
    var code = fix + grade;
    code = code.slice(0, 8) + "+" + code.slice(8);
    return tam >= 8 ? code.slice(0, tam + 1) : code.slice(0, tam) + new Array(8 - tam + 1).join("0") + "+";
  }
  function olcDecodifica(c) {
    var s = String(c || "").toUpperCase().replace("+", "").replace(/0+$/, "");
    if (!olcCompleto(String(c).toUpperCase())) return null;
    var nl = -90 * OLC_PAR, ng = -180 * OLC_PAR, gl = 0, gg = 0, n = Math.min(s.length, 10), pv = 160000, i;
    for (i = 0; i < n; i += 2) { nl += OLC_A.indexOf(s.charAt(i)) * pv; ng += OLC_A.indexOf(s.charAt(i + 1)) * pv; if (i < n - 2) pv /= 20; }
    var pl = pv / OLC_PAR, pg = pv / OLC_PAR;
    if (s.length > 10) {
      var rv = 625, cv = 256, m = Math.min(s.length, 15);
      for (i = 10; i < m; i++) { var d = OLC_A.indexOf(s.charAt(i)); gl += Math.floor(d / 4) * rv; gg += (d % 4) * cv; if (i < m - 1) { rv /= 5; cv /= 4; } }
      pl = rv / OLC_FLAT; pg = cv / OLC_FLNG;
    }
    var la = nl / OLC_PAR + gl / OLC_FLAT, lo = ng / OLC_PAR + gg / OLC_FLNG;
    return { sul: la, oeste: lo, norte: la + pl, leste: lo + pg, lat: la + pl / 2, lon: lo + pg / 2, tamanho: s.length };
  }
  /* o código curto → o completo mais perto da referência (recoverNearest do algoritmo aberto) */
  function olcRecuperar(curto, refLat, refLon) {
    var s = String(curto || "").toUpperCase();
    if (!olcCurto(s)) return null;
    var pad = 8 - s.indexOf("+"), res = Math.pow(20, 2 - pad / 2), meio = res / 2;
    refLat = Math.min(90, Math.max(-90, +refLat)); refLon = +refLon;
    var area = olcDecodifica(olcEncode(refLat, refLon).slice(0, pad) + s);
    if (!area) return null;
    var la = area.lat, lo = area.lon;
    if (refLat + meio < la && la - res >= -90) la -= res; else if (refLat - meio > la && la + res <= 90) la += res;
    if (refLon + meio < lo) lo -= res; else if (refLon - meio > lo) lo += res;
    var cod = olcEncode(la, lo, area.tamanho), dec = olcDecodifica(cod);
    return { lat: dec.lat, lon: dec.lon, codigo: cod };
  }
  /* texto digitado → { tipo:"completo", lat, lon, codigo } | { tipo:"curto", codigo, localidade } | null. "XJXP+38W Miraporanga, Uberlândia" = curto + localidade */
  function lerPlusCode(txt) {
    var s = String(txt || "").trim(), m = /(^|\s)([23456789CFGHJMPQRVWXcfghjmpqrvwx0]{2,8}\+[23456789CFGHJMPQRVWXcfghjmpqrvwx]{0,7})(?=$|[\s,;])/.exec(s);
    if (!m) return null;
    var cod = m[2].toUpperCase(); if (!olcValido(cod)) return null;
    var resto = (s.slice(0, m.index) + " " + s.slice(m.index + m[0].length)).replace(/^[\s,;]+|[\s,;]+$/g, "").replace(/\s+/g, " ");
    if (olcCompleto(cod)) { var d = olcDecodifica(cod); return d ? { tipo: "completo", lat: d.lat, lon: d.lon, codigo: cod } : null; }
    return olcCurto(cod) ? { tipo: "curto", codigo: cod, localidade: resto } : null;
  }

  /* ---------- coordenada colada ---------- */
  function lerCoordenada(txt) {
    var s = String(txt || "").trim(), m;
    if (!s) return null;
    if ((m = /!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/.exec(s))) return valida(+m[1], +m[2], "link do Google Maps");
    if ((m = /@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/.exec(s))) return valida(+m[1], +m[2], "link do Google Maps");
    if ((m = /[?&](?:q|query|ll|destination)=(-?\d+(?:\.\d+)?)(?:,|%2C)\s*(-?\d+(?:\.\d+)?)/i.exec(s))) return valida(+m[1], +m[2], "link de mapa");
    var dms = /(\d+)\s*[°º]\s*(\d+)\s*['′]\s*(\d+(?:[.,]\d+)?)\s*(?:"|″|'')?\s*([NSns])\W+(\d+)\s*[°º]\s*(\d+)\s*['′]\s*(\d+(?:[.,]\d+)?)\s*(?:"|″|'')?\s*([EWOLewol])/.exec(s);
    if (dms) {
      var la = (+dms[1] + +dms[2] / 60 + +dms[3].replace(",", ".") / 3600) * (/[Ss]/.test(dms[4]) ? -1 : 1);
      var lo = (+dms[5] + +dms[6] / 60 + +dms[7].replace(",", ".") / 3600) * (/[WwOo]/.test(dms[8]) ? -1 : 1);
      return valida(la, lo, "graus, minutos e segundos");
    }
    if ((m = /^(-?\d+(?:[.,]\d+)?)\s*[;,\s]\s*(-?\d+(?:[.,]\d+)?)$/.exec(s.replace(/\s+/g, " ")))) return valida(+m[1].replace(",", "."), +m[2].replace(",", "."), "coordenadas");
    return null;
  }
  function valida(lat, lon, fonte) { return isFinite(lat) && isFinite(lon) && Math.abs(lat) <= 90 && Math.abs(lon) <= 180 ? { lat: lat, lon: lon, fonte: fonte } : null; }
  /* IfcCompoundPlaneAngleMeasure: [graus, minutos, segundos, milionésimos de segundo] — todos com o mesmo sinal */
  function anguloIfc(v) {
    if (!v || !v.length) return null;
    var g = +v[0] || 0, mi = +v[1] || 0, se = +v[2] || 0, mic = +v[3] || 0;
    return g + mi / 60 + (se + mic / 1e6) / 3600;
  }

  /* ---------- georreferência do modelo ---------- */
  function norteDeTrueNorth(x, y) { return Math.atan2(-(+x || 0), +y || 1) / RAD; }   // TrueNorth (0,1) → 0°; (-0,5; 0,866) → 30°
  /* lat/lon → motor (x, y) */
  function paraMotor(geo, lat, lon) {
    var d = enu(geo.lat, geo.lon, lat, lon), t = (+geo.norte || 0) * RAD, c = Math.cos(t), s = Math.sin(t);
    /* o eixo norte (0,1) vira (−sen θ, cos θ); o leste (1,0) vira (cos θ, sen θ) */
    return { x: (+geo.x0 || 0) + d.e * c - d.n * s, y: (+geo.y0 || 0) + d.e * s + d.n * c };
  }
  function deMotor(geo, x, y) {
    var t = (+geo.norte || 0) * RAD, c = Math.cos(t), s = Math.sin(t), dx = x - (+geo.x0 || 0), dy = y - (+geo.y0 || 0);
    var e = dx * c + dy * s, n = -dx * s + dy * c, r = deslocar(geo.lat, geo.lon, e, n);
    return r;
  }
  /* ---------- 3D FOTORREALISTA DO GOOGLE: ECEF (WGS 84) → MOTOR ----------
     Os blocos do Google chegam em ECEF (centro da Terra, metros, elipsoide WGS 84 — não o GRS80 de cima: a diferença é de décimos
     de milímetro, mas aqui vale a constante do provedor). A matriz leva ECEF ao motor: leste/norte/cima (ENU) no ponto lat/lon da
     obra, na altura 0 do elipsoide, girado pelo norte do modelo e posto em (x0, y0) — a MESMA conta do paraMotor — e a altura
     deslocada de `zDesloc` (a tela acha o chão do Google no ponto da obra e põe na cota do chão do modelo: zDesloc = zChão − hChão).
     Coluna a coluna, como o three guarda (elements[col * 4 + lin]). */
  var WA = 6378137, WF = 1 / 298.257223563, WE2 = WF * (2 - WF);
  function ecef(lat, lon, h) {
    var fi = lat * RAD, la = lon * RAD, sf = Math.sin(fi), cf = Math.cos(fi), N = WA / Math.sqrt(1 - WE2 * sf * sf), hh = +h || 0;
    return [(N + hh) * cf * Math.cos(la), (N + hh) * cf * Math.sin(la), (N * (1 - WE2) + hh) * sf];
  }
  function matrizEcefMotor(geo, zDesloc) {
    var fi = geo.lat * RAD, la = geo.lon * RAD, sf = Math.sin(fi), cf = Math.cos(fi), sl = Math.sin(la), cl = Math.cos(la);
    var E = [-sl, cl, 0], N = [-sf * cl, -sf * sl, cf], U = [cf * cl, cf * sl, sf], O = ecef(geo.lat, geo.lon, 0);
    var t = (+geo.norte || 0) * RAD, c = Math.cos(t), s = Math.sin(t);
    /* motor x = x0 + e·cos θ − n·sen θ ; y = y0 + e·sen θ + n·cos θ ; z = u + zDesloc  (e, n, u = linhas E, N, U aplicadas a P − O) */
    var rx = [E[0] * c - N[0] * s, E[1] * c - N[1] * s, E[2] * c - N[2] * s], ry = [E[0] * s + N[0] * c, E[1] * s + N[1] * c, E[2] * s + N[2] * c], rz = U;
    function pe(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
    var tx = (+geo.x0 || 0) - pe(rx, O), ty = (+geo.y0 || 0) - pe(ry, O), tz = (+zDesloc || 0) - pe(rz, O);
    return [rx[0], ry[0], rz[0], 0, rx[1], ry[1], rz[1], 0, rx[2], ry[2], rz[2], 0, tx, ty, tz, 1];
  }
  /* aplica a matriz (coluna a coluna) a um ponto */
  function aplicarMatriz(m, p) { return [m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12], m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13], m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14]]; }
  /* IfcMapConversion (Eastings, Northings, XAxisAbscissa, XAxisOrdinate, Scale) + EPSG → georreferência do motor */
  function geoDoMapConversion(mc, epsg) {
    var fz = fusoDoEpsg(epsg); if (!fz || !mc) return null;
    var sc = +mc.Scale || 1, ax = +mc.XAxisAbscissa, ay = +mc.XAxisOrdinate;
    if (!isFinite(ax) || !isFinite(ay) || (ax === 0 && ay === 0)) { ax = 1; ay = 0; }
    var nrm = Math.sqrt(ax * ax + ay * ay), ca = ax / nrm, sa = ay / nrm;
    function ll(x, y) { return deUtm(+mc.Eastings + sc * (x * ca - y * sa), +mc.Northings + sc * (x * sa + y * ca), fz.fuso, fz.sul); }
    var o = ll(0, 0), p = ll(0, 100), d = enu(o.lat, o.lon, p.lat, p.lon);
    /* o +Y do modelo aponta para o azimute de d; o norte, girado dele: θ = atan2(e, n) do +Y */
    return { lat: o.lat, lon: o.lon, x0: 0, y0: 0, norte: Math.atan2(d.e, d.n) / RAD, fonte: "IfcMapConversion (" + fz.nome + ")", escala: sc };
  }

  var IcarGeo = { deslocar: deslocar, enu: enu, raios: raios, utm: utm, deUtm: deUtm, fusoDe: fusoDe, fusoDoEpsg: fusoDoEpsg, tileDe: tileDe, resolucao: resolucao,
    sol: sol, nascerPor: nascerPor, lerCoordenada: lerCoordenada, anguloIfc: anguloIfc, norteDeTrueNorth: norteDeTrueNorth, paraMotor: paraMotor, deMotor: deMotor,
    geoDoMapConversion: geoDoMapConversion, olcValido: olcValido, olcEncode: olcEncode, olcDecodifica: olcDecodifica, olcRecuperar: olcRecuperar, lerPlusCode: lerPlusCode, ecef: ecef, matrizEcefMotor: matrizEcefMotor, aplicarMatriz: aplicarMatriz };
  global.IcarGeo = IcarGeo;
  if (typeof module !== "undefined" && module.exports) module.exports = IcarGeo;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
