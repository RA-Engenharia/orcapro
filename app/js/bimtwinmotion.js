/*RA:b4999a9fc17cb1f4da0d69308a4ad85d:83737767ed9358e960d90f6ec1dc3bfd*/
(function (a) {
"use strict";
var b = "http://127.0.0.1:8892";
var c = 1500;
var d = 3000;
var e = 3;
var f = 150;
var g = 1e-4;
var h = { IFCPIPESEGMENT: 1, IFCPIPEFITTING: 1, IFCVALVE: 1, IFCWASTETERMINAL: 1 };
var i = { IFCWALL: 1, IFCSLAB: 1, IFCCOVERING: 1, IFCCOLUMN: 1 };
var j = { IFCBEAM: 1, IFCCOLUMN: 1 };
function k() { return String((a && a.OrcaTwURL) || b).replace(/\/+$/, ""); }
function l(L) {
var M = String((L || (a && a.location) || {}).hostname || "").toLowerCase();
return M === "localhost" || M === "127.0.0.1" || M === "[::1]" || M === "::1";
}
function m(L) { for (var M = L; M; M = M.parent) if (M.visible === false && !(M.userData && M.userData._vgOc)) return false; return true; }
function n(L) { return Array.isArray(L) ? L.map(n) : (L && L._vgBase ? L._vgBase : L); }
function o(L) {
if (L.revest) return "rev:" + L.revest.peca + ":" + L.revest.face + ":" + (L.revest.camada || "0");
if (L.expressID != null) return String(L.expressID);
if (L.acabPiso) return "piso:" + L.acabPiso;
if (L.p4Pintura) return "pint:" + L.p4Pintura + ":" + (L.face || "") + ":" + (L.regiao || "") + (L.requadro ? ":requadro" : "");
return null;
}
var p = /(^|-)mob-(sofa|mesa|cadeira|poltrona|cama|criado|tapete|aparador|escrivaninha|banqueta|pufe|puff)|(^|-)lazer-(mesa|espreguic|guarda-sol|cadeira)|(^|-)pais-/;
function q(L) { return L && L.famSolido ? String(L.famSolido).split(":")[0] : ""; }
function r(L, M, N) {
if (h[M.tipo]) return null;
if (p.test(q(M))) return null;
if (j[M.tipo] && N) return null;
if (M.linhaDivisa) return null;
if (M.tipo === "IFCLIGHTFIXTURE") return "luz";
if (M.tipo === "IFCDOOR" || M.tipo === "IFCWINDOW") return "abertura";
if (M.acabPiso) return "piso";
if (M.p4Pintura) return "pintura";
if (M.revest) return "revestimento";
return "fixo";
}
function s(L, M) {
var N = L.color ? L.color.getHexString() : "000000";
return (M ? M.replace(/[^A-Za-z0-9_-]+/g, "_") + "__" : (L.name ? L.name.replace(/[^A-Za-z0-9_]+/g, "_") + "_" : "")) + N +
(L.opacity < 0.99 ? "_t" + Math.round(L.opacity * 100) : "") + (L.transmission > 0 ? "_vidro" : "");
}
var t = /coz-ilha/;
function u(L, M, N) {
var O = M.index ? M.toNonIndexed() : M.clone(), P = O.attributes.position, Q = [];
for (var R = 0; R < P.count; R += 3) { var S = (P.getZ(R) + P.getZ(R + 1) + P.getZ(R + 2)) / 3; if (S <= N) Q.push(R); }
if (!Q.length) return null;
var T = new L.BufferGeometry();
Object.keys(O.attributes).forEach(function (U) {
var V = O.attributes[U], W = V.itemSize, X = new V.array.constructor(Q.length * 3 * W), Y = 0;
Q.forEach(function (Z) { for (var _ = 0; _ < 3; _++) for (var $ = 0; $ < W; $++) X[Y++] = V.array[(Z + _) * W + $]; });
T.setAttribute(U, new L.BufferAttribute(X, W, V.normalized));
});
return T;
}
function v(L) {
if (!L || typeof L !== "object") return null;
var M = [];
(Array.isArray(L.materiais) ? L.materiais : []).forEach(function (O) {
if (!O || !O.id || !O.nome) return;
var P; try { P = new RegExp(O.id); } catch (Q) { return; }
M.push({ re: P, ifc: O.ifc || null, nome: String(O.nome), cor: O.cor ? parseInt(String(O.cor).replace("#", ""), 16) : null, metal: O.metal, rug: O.rug });
});
var N = L.trocas && typeof L.trocas === "object" ? L.trocas : null;
return (M.length || (N && Object.keys(N).length)) ? { trocas: N, materiais: M } : null;
}
function w(L, M, N) {
if (!L) return null;
for (var O = 0; O < L.materiais.length; O++) { var P = L.materiais[O]; if (P.re.test(M) && (!P.ifc || P.ifc === N)) return P; }
return null;
}
function x(L, M, N) {
M.updateMatrixWorld(true);
var O = v(N);
var P = new L.Scene(), Q = {}, R = new Map(), S = 0, T = 0;
function U(_, $) {
var aa = _.uuid + ($ ? "|" + $ : "");
if (R.has(aa)) return R.get(aa);
var ba = _.clone();
[ba.color, ba.emissive].forEach(function (da) { if (da && da.isColor) { var ea = !isFinite(da.r) || !isFinite(da.g) || !isFinite(da.b), fa = da === ba.color ? 0.8 : 0; if (ea) da.setRGB(fa, fa, fa); da.r = Math.min(1, Math.max(0, da.r)); da.g = Math.min(1, Math.max(0, da.g)); da.b = Math.min(1, Math.max(0, da.b)); } });
if ("attenuationDistance" in ba && !isFinite(ba.attenuationDistance)) ba.attenuationDistance = 1e6;
if (O && O.trocas && ba.color) { var ca = ba.color.getHexString(); if (O.trocas[ca]) ba.color.set("#" + O.trocas[ca]); }
ba.name = s(ba, $); R.set(aa, ba); return ba;
}
var V = {};
M.traverse(function (_) {
if (!_.isMesh || !_.geometry || !m(_)) return;
var $ = _.userData || {}; if ($.expressID == null || !t.test(String($.famSolido || ""))) return;
_.geometry.computeBoundingBox(); var aa = _.geometry.boundingBox; if (aa.min.y < 0.8) return;
var ba = String($.expressID); V[ba] = Math.max(V[ba] == null ? -1e9 : V[ba], aa.max.z - 0.2);
});
var W = [], X = function (_) { _.geometry.computeBoundingBox(); return _.geometry.boundingBox.clone().applyMatrix4(_.matrixWorld); };
M.traverse(function (_) { if (_.isMesh && _.geometry && m(_) && _.userData && _.userData.tipo === "IFCWALL" && !_.isInstancedMesh) W.push(X(_).expandByScalar(0.02)); });
function Y(_) {
if (_.isInstancedMesh) return false;
var $ = X(_);
for (var aa = 0; aa < W.length; aa++) if (W[aa].containsBox($)) return true;
return false;
}
var Z = {};
M.traverse(function (_) { if (_.isMesh && _.userData && _.userData.acabPiso && m(_) && !Array.isArray(_.material)) Z[String(_.userData.acabPiso)] = n(_.userData._p10orig || _.material); });
M.traverse(function (_) {
if (!_.isMesh || !_.geometry || !m(_)) return;
var $ = _.userData || {}, aa = o($); if (!aa) return;
var ba = r(aa, $, j[$.tipo] ? Y(_) : false); if (!ba) return;
var ca = _.geometry;
if (V[aa] != null && t.test(q($))) {
var da = V[aa]; ca.computeBoundingBox();
if (ca.boundingBox.min.z > da) return;
if (ca.boundingBox.max.z > da) { ca = u(L, ca, da); if (!ca) return; }
}
var ea = Q[aa];
if (!ea) {
ea = new L.Group(); ea.name = aa;
ea.userData = { ra_id: aa, ra_cat: ba, ra_tipo: $.tipo || "" };
P.add(ea); Q[aa] = ea; T++;
}
var fa = [];
if (_.isInstancedMesh) {
var ga = new L.Matrix4();
for (var ha = 0; ha < _.count; ha++) { _.getMatrixAt(ha, ga); fa.push(new L.Matrix4().multiplyMatrices(_.matrixWorld, ga)); }
} else fa.push(_.matrixWorld.clone());
var ia = n($._p10orig || _.material); if (!ia) return;
if (/(^|-)mob-rack-tv/.test(q($)) && [].concat(ia).some(function (ma) { return ma && ma.color && ma.color.getHexString() === "0b0c0e"; })) return;
var ja = (ba === "piso" || ba === "pintura" || i[$.tipo]) ? aa : null;
if (ba === "revestimento") ja = "rev:" + ($.revest.item || $.revest.material) + ($.revest.papel === "fundo" ? ":junta" : "");
if ($.rodapePiso != null) { ja = "piso:" + $.rodapePiso; if (Z[String($.rodapePiso)]) ia = Z[String($.rodapePiso)]; }
var ka = w(O, aa, $.tipo); if (ka) ja = ka.nome;
var la = Array.isArray(ia) ? ia.map(function (ma, na) { return U(ma, ja ? ja + (na ? "_" + na : "") : null); }) : U(ia, ja);
if (ka) [].concat(la).forEach(function (ma) {
if (ka.cor != null && ma.color) ma.color.setHex(ka.cor);
ma.name = ka.nome;
if (ka.metal != null && "metalness" in ma) ma.metalness = ka.metal;
if (ka.rug != null && "roughness" in ma) ma.roughness = ka.rug;
});
fa.forEach(function (ma) {
var na = new L.Mesh(ca, la);
ma.decompose(na.position, na.quaternion, na.scale);
na.name = aa + "|" + ($.parte || "") + "|" + ($.famSolido ? String($.famSolido) : "") + "|" + (S++);
na.userData = { ra_id: aa, ra_parte: $.parte || "", ra_solido: $.famSolido ? String($.famSolido) : "", ra_parteDe: $.parteDe || "" };
ea.add(na);
});
});
return { cena: P, grupos: T, malhas: S, materiais: R.size };
}
function y(L, M, N, O) {
var P = x(L, N, O);
return new Promise(function (Q, R) {
new M().parse(P.cena, function (S) { Q({ buffer: S, grupos: P.grupos, malhas: P.malhas, materiais: P.materiais }); }, R,
{ binary: true, onlyVisible: true, maxTextureSize: 2048 });
});
}
function z(L) {
var M = 0, N = 5381;
L.traverse(function (O) {
if (!O.isMesh || !O.geometry) return;
var P = O.userData || {}, Q = o(P); if (!Q || !m(O)) return;
var R = n(P._p10orig || O.material), S = Array.isArray(R) ? R.map(function (V) { return V && V.uuid; }).join(",") : (R && R.uuid), T = Q + "|" + S + "|" + (O.isInstancedMesh ? O.count : 1);
M++; for (var U = 0; U < T.length; U++) N = ((N << 5) + N + T.charCodeAt(U)) | 0;
});
return M + ":" + N;
}
function A(L, M, N, O) {
if (!M || !M.isPerspectiveCamera) return null;
M.updateMatrixWorld(true);
var P = new L.Vector3().setFromMatrixPosition(M.matrixWorld);
var Q = new L.Vector3(); M.getWorldDirection(Q);
var R = N ? P.distanceTo(N) : 10;
if (!(R > 0.5)) R = 10;
var S = P.clone().add(Q.multiplyScalar(R));
var T = new L.Vector3(0, 1, 0).applyQuaternion(M.quaternion);
var U = O && O.clientHeight > 0 ? O.clientWidth / O.clientHeight : (M.aspect || 16 / 9);
var V = function (W) { return Math.round(W * 10000) / 10000; };
return { pos: [V(P.x), V(P.y), V(P.z)], alvo: [V(S.x), V(S.y), V(S.z)], up: [V(T.x), V(T.y), V(T.z)], fov: V(M.fov), aspecto: V(U) };
}
function B(L, M) {
if (!L || !M) return true;
var N = ["pos", "alvo", "up"];
for (var O = 0; O < N.length; O++) for (var P = 0; P < 3; P++) if (Math.abs(L[N[O]][P] - M[N[O]][P]) > g) return true;
return Math.abs(L.fov - M.fov) > g || Math.abs(L.aspecto - M.aspecto) > g;
}
var C = ".rv-tw{display:inline-flex;align-items:center;gap:6px;margin-left:6px;padding-left:6px;border-left:1px solid rgba(128,128,128,.35)}" +
".rv-tw button{display:inline-flex;align-items:center;gap:4px;border:0;border-radius:5px;padding:3px 6px;background:transparent;color:inherit;font:600 11px var(--fonte,system-ui),sans-serif;cursor:pointer}" +
".rv-tw button:hover{background:rgba(128,128,128,.22)}.rv-tw button[aria-pressed=true]{background:var(--aco,#2d6a9c);color:var(--sobre-aco,#fff)}.rv-tw button:focus-visible{outline:2px solid var(--aco,#2d6a9c);outline-offset:1px}" +
".rv-tw [data-tw=status]{font:500 11px var(--fonte,system-ui),sans-serif;opacity:.85;white-space:nowrap}.rv-tw [data-tw=status][data-ok=sim]{color:#2e9e5b;opacity:1}";
var D = [], E = null;
function F() {
if (typeof document === "undefined" || document.getElementById("rv-tw-css")) return;
var L = document.createElement("style"); L.id = "rv-tw-css"; L.textContent = C; document.head.appendChild(L);
}
function G(L, M) {
if (!l()) return null;
F();
var N = L("span", "rv-tw"); N.setAttribute("data-rv-tw", "1");
var O = L("button", null, ""); O.type = "button"; O.setAttribute("data-tw", "botao");
O.innerHTML = M("ciclo", 14) + "<span>Twinmotion</span>";
O.title = "Sincronizar com Twinmotion: a câmera do Twinmotion acompanha o 3D e o modelo atualiza lá a cada edição, sem salvar. Precisa do programa OrçaPRO Direct Link aberto.";
O.setAttribute("aria-label", "Sincronizar com Twinmotion"); O.setAttribute("aria-pressed", "false");
O.onclick = function () { if (E) E.alternar(); else H("O 3D ainda não está pronto para sincronizar. Abra um projeto e tente de novo."); };
var P = L("span", null, ""); P.setAttribute("data-tw", "status"); P.hidden = true;
N.appendChild(O); N.appendChild(P);
D.push(N);
I();
return N;
}
function H(L) {
try { if (a.UI && a.UI.toast) { a.UI.toast(L, "erro"); return; } } catch (M) {}
try { if (E && E.S._hint) { E.S._hint(L); return; } } catch (M) {}
}
function I() {
var L = !!(E && E.ligado()), M = !!(E && E.conectado()), N = E ? E.dicaStatus() : "";
D = D.filter(function (O) { if (O.isConnected) O._visto = true; return O.isConnected || !O._visto; });
D.forEach(function (O) {
var P = O.querySelector('[data-tw="botao"]'), Q = O.querySelector('[data-tw="status"]');
if (P) P.setAttribute("aria-pressed", L ? "true" : "false");
if (Q) {
Q.hidden = !L; Q.setAttribute("data-ok", M ? "sim" : "nao");
Q.textContent = M ? "Twinmotion: conectado" : "Twinmotion: sem conexão"; Q.title = N;
}
});
}
function J(L, M, N) {
N = N || {};
var O = N.win || (typeof window !== "undefined" ? window : null);
if (!O || !L || !M) return null;
if (O.__bimTwDispor) { try { O.__bimTwDispor(); } catch (ya) {} }
var P = false, Q = false, R = false, S = "", T = null, U = 0, V = null, W = null, X = false, Y = false, Z = 0;
var _ = null, $ = 0, aa = null;
var ba = null, ca = "", da = null, ea = 0, fa = null, ga = false, ha = 0, ia = false;
var ja = null;
var ka = { glb: 0, cam: 0, falhas: 0 };
function la(ya, za) {
var Aa = typeof AbortController === "function" ? new AbortController() : null, Ba = Aa ? setTimeout(function () { Aa.abort(); }, za) : null;
return fetch(ya, { signal: Aa ? Aa.signal : undefined }).then(function (Ca) { if (Ba) clearTimeout(Ba); return Ca; }, function (Ca) { if (Ba) clearTimeout(Ba); throw Ca; });
}
function ma() {
return la(k() + "/estado?vivo=1", 1500).then(function (ya) { return ya.ok ? ya.json() : Promise.reject(new Error("estado " + ya.status)); });
}
function na(ya) {
R = !!ya && !ga;
ba = (ya && ya.regras) || null;
var za = ba ? JSON.stringify(ba) : "";
if (za !== ca) { ca = za; if (P && da !== null && za !== da) ta(); }
S = R ? "Fonte \"" + ((ya && ya.fonte) || "OrçaPRO") + "\" publicada. No Twinmotion: Importar › Direct Link e, para a câmera, escolha \"OrçaPRO — Vista 3D\"." : "";
I();
}
function oa() { R = false; S = "Sem resposta do OrçaPRO Direct Link. Abra o atalho na área de trabalho."; I(); }
function pa() {
if (ja) return Promise.resolve(ja);
var ya = N.importar || function () { return import("three/examples/jsm/exporters/GLTFExporter.js"); };
return ya().then(function (za) { ja = za.GLTFExporter; return ja; });
}
function qa() {
if (!P) return Promise.resolve(false);
if (X) { Y = true; return Promise.resolve(false); }
X = true; Y = false; var ya = Z;
return pa().then(function (za) { da = ca; try { _ = z(L.scene); } catch (Aa) { _ = null; } if (L._revest && L._revest.pendentes()) L._revest.terminar(); return y(M, za, L.scene, ba); }).then(function (za) {
if (!P || ya !== Z) return false;
return fetch(k() + "/glb", { method: "POST", headers: { "Content-Type": "application/octet-stream" }, body: za.buffer }).then(function (Aa) {
if (!Aa.ok) throw new Error("glb " + Aa.status);
ka.glb++; ea = 0; ga = false;
if (fa) { clearTimeout(fa); fa = null; }
return ma().then(na, oa).then(function () { return true; });
}).catch(function (Aa) { ka.falhas++; ra(); return false; });
}).catch(function (za) { ka.falhas++; oa(); return false; }).then(function (za) {
X = false;
if (Y && P) qa();
return za;
});
}
function ra() {
oa();
if (!P) return;
if (ea < e) {
ea++;
if (fa) clearTimeout(fa);
fa = setTimeout(function () { fa = null; qa(); }, d);
} else { ga = true; ha = Date.now(); ia = false; }
}
function sa() {
if (!P) return;
var ya = (typeof performance !== "undefined" ? performance.now() : Date.now());
if (ya - $ > 1000) {
$ = ya;
if (!V && !X && !fa && !ga && _ !== null) { try { if (z(L.scene) !== _) ta(); } catch (Aa) {} }
}
if (ya - U < f) return;
var za = A(M, L.camera, L.orbit ? L.orbit.target : null, L.renderer && L.renderer.domElement);
if (!za || !B(za, T)) return;
U = ya; T = za;
ka.cam++;
try { fetch(k() + "/camera", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(za) }).catch(function () {}); } catch (Aa) {}
}
L._tickExtra.push(sa);
aa = function () { ta(); };
try { O.addEventListener("bim:p10-vista", aa); } catch (ya) {}
function ta() {
if (!P) return;
if (V) clearTimeout(V);
V = setTimeout(function () { V = null; qa(); }, c);
}
function ua() {
var ya = P;
P = false; Z++; Y = false; ea = 0; ga = false; da = null;
if (fa) { clearTimeout(fa); fa = null; }
if (ya) { try { fetch(k() + "/estado?vivo=0").catch(function () {}); } catch (za) {} }
if (V) { clearTimeout(V); V = null; }
if (W) { clearInterval(W); W = null; }
T = null; R = false; I();
}
function va() {
if (Q) return Promise.resolve(false);
Q = true;
return ma().then(function (ya) {
if (!L.scene) throw new Error("sem cena");
P = true; Z++; T = null; U = 0; _ = null; na(ya);
W = setInterval(function () {
if (!P) return;
ma().then(function (za) {
na(za);
if (ga && P && (ia || Date.now() - ha >= 30000)) { ga = false; ia = false; ea = 0; qa(); }
}, function () { ia = true; oa(); });
}, 5000);
return qa().then(function () { sa(); return true; });
}, function () {
H("Abra o OrçaPRO Direct Link (atalho na área de trabalho) e tente de novo.");
return false;
}).then(function (ya) { Q = false; return ya; }, function (ya) { Q = false; H("Não consegui sincronizar com o Twinmotion: " + ((ya && ya.message) || ya)); return false; });
}
function wa() { if (P) { ua(); return Promise.resolve(false); } return va(); }
function xa() { ua(); try { O.removeEventListener("bim:p10-vista", aa); } catch (ya) {} if (O.__bimTwDispor === xa) O.__bimTwDispor = null; if (E && E.dispor === xa) { E = null; I(); } }
O.__bimTwDispor = xa;
E = {
S: L, alternar: wa, ligar: va, desligar: ua, dispor: xa, aoReconstruir: ta, enviarGlb: qa,
ligado: function () { return P; }, conectado: function () { return R; }, dicaStatus: function () { return S; }, diag: ka
};
return E;
}
var K = {
URL_PADRAO: b, DEBOUNCE_GLB: c, INTERVALO_CAM: f,
ehLocal: l, baseUrl: k, idDe: o, categoria: r, nomeMaterial: s,
montarCena: x, exportarGLB: y, cameraPayload: A, cameraMudou: B,
instalar: J, botaoBarra: G, assinatura: z, prepararRegras: v, cortarZ: u, RETRY_GLB: d, TENTATIVAS_GLB: e,
aoReconstruir: function () { if (E) E.aoReconstruir(); },
atual: function () { return E; }
};
a.BimTwinmotion = K;
if (typeof module !== "undefined" && module.exports) module.exports = K;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
