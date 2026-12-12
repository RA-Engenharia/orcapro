/* =====================================================================
 * infcenamotor.js — A CENA DE INFRAESTRUTURA dentro do render ao vivo (INF-R2, frente A "terreno e paisagem", 05/12/2026)
 *
 * Módulo ES, importado por js/bimrendervivo.js (`this.infra = new InfraCena(this)`). O que ESTÁ nos dados (grade, pesos de material, curvas,
 * plantio, lâmina d'água) é js/infcena.js — puro e testado em node (tools/test-infcena.js); aqui só se põe isso na cena three r186 (TSL).
 * NÃO é um segundo motor: o material nasce de `vivo._material(p)` (mesma luz das sondas, mesmo céu, mesma sombra do sol, mesmo tone mapping),
 * as árvores vão para o Entorno (js/bimentorno.js: instâncias, LOD, vento e sombra) e a qualidade é a que a Cena já escolheu para o aparelho.
 *
 * O QUE ENTRA NA CENA (tudo com userData.infra = true; nada vai para o BIM, o quantitativo ou a luz assada):
 *   · TERRENO — uma malha (grade suave) com a foto de satélite (sRGB, iluminada pelo sol da Cena) ou, sem foto, o material por classe:
 *     grama, solo exposto, brita e asfalto (texturas 2K quando já baixadas, senão as de 1K do pacote), misturados por pesos de vértice
 *     (declividade, vias, corte/aterro, margem molhada). Mais a MOLDURA: o terreno segue além da borda, na cota da borda, e a neblina apaga o fim.
 *   · CURVAS DE NÍVEL — linhas finas e mestras mais fortes, ligáveis.
 *   · ÁGUA — lâmina com cor pela profundidade (raso claro, fundo escuro), reflexo do céu, ondulação leve e margem que some.
 *   · VEGETAÇÃO — as áreas plantadas (js/bimcena.js `plantios`) viram árvores do Entorno, assentadas na cota do terreno.
 * ===================================================================== */
import * as CORE from '../bim/vendor/jsm/pathtracer/three/three.core.js';
import * as GPU from '../bim/vendor/jsm/pathtracer/three/three.webgpu.js';
import {
  reflector, uniform, float, vec2, vec3, vec4, attribute, texture, uv, positionWorld, normalWorld, mix, smoothstep, clamp, step, max, min,
  normalize, sin, cos, transformNormalToView, mx_fractal_noise_float, dot, abs, pow, length, cameraPosition, exp, instanceIndex, positionGeometry, positionLocal
} from '../bim/vendor/jsm/pathtracer/three/three.tsl.js';

const THREE = Object.assign({}, CORE, GPU);
const ESC_TEX = { grama: 3.0, terra: 2.2, cascalho: 1.4, asfalto: 3.5 };   /* metros por repetição */
const COR_MEDIA = { grama: [0.20, 0.30, 0.09], terra: [0.30, 0.20, 0.12], cascalho: [0.38, 0.36, 0.32], asfalto: [0.10, 0.10, 0.11] };   /* linear: a reserva quando a textura não chega */

function IC() { return typeof window !== 'undefined' ? window.InfCena : null; }

export class InfraCena {
  constructor(vivo) {
    this.vivo = vivo; this.grupo = new THREE.Group(); this.grupo.name = 'infra-cena'; this.grupo.userData.infra = true;
    this.uT = uniform(0); this.uFoto = uniform(0); this.uCurvas = uniform(1); this.uOndas = uniform(1); this.uEspOn = uniform(0); this.uCeu = uniform(new THREE.Color(0.45, 0.58, 0.72));
    this.recursos = []; this.dados = null; this.info = null; this.ativo = false;
    this.plantios = []; this.cfg = { curvas: true, passoCurvas: 0, foto: true }; this._arv = [];
    this.malhas = {};
  }
  _guardar(r) { this.recursos.push(r); return r; }
  _nivel() { const q = this.vivo.qual; return String((q && q.nome) || (q && q.id) || '').toLowerCase().replace(/[^a-z]/g, '') || this._nivelPorObjeto(); }
  _nivelPorObjeto() { return this.vivo.o && this.vivo.o.qualidade ? String(this.vivo.o.qualidade) : 'alta'; }
  _origem() { const o = this.vivo._origemCena; return o && o.length >= 3 ? o : [0, 0, 0]; }

  /* ---- as texturas do material por classe: 2K se já está guardado (js/bimpesado.js), senão o 1K do pacote */
  async _urlTex(slug, nivel) {
    const rel2k = 'img/texturas2k/' + slug + '/cor.jpg', rel1k = new URL('../img/texturas/' + slug + '/cor.jpg', import.meta.url).href;
    if (nivel === 'leve') return { url: rel1k, k: 1 };
    try {
      const P = await import('./bimpesado.js');
      let d = await P.disponiveis([rel2k]);
      if (!d.urls[rel2k] && d.faltam && d.faltam.length) { try { await Promise.race([P.baixar([rel2k], { aviso: false }), new Promise((f) => setTimeout(f, 4000))]); } catch (e) { /* fica o 1K */ } d = await P.disponiveis([rel2k]); }
      if (d.urls[rel2k]) return { url: d.urls[rel2k], k: 2 };
    } catch (e) { /* sem a entrega pesada: 1K */ }
    return { url: rel1k, k: 1 };
  }
  async _carregarTex(url, srgb) {
    const t = new THREE.Texture(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = this.vivo.aniso || 8;
    try { const img = await new THREE.ImageLoader().loadAsync(url); t.image = img; t.needsUpdate = true; return this._guardar(t); } catch (e) { t.dispose(); return null; }
  }

  /* MONTAR: lê a obra (js/infcena.js `dadosCena`), monta terreno, moldura, curvas e água. Devolve { ok, ... } ou { ok:false, motivo }. */
  async montar(opc) {
    opc = opc || {}; const v = this.vivo, ICn = IC(); if (!ICn) return { ok: false, motivo: 'js/infcena.js não carregou' };
    const t0 = performance.now(), nivel = opc.nivel || this._nivel(), O = this._origem();
    const d = ICn.dadosCena({ origem: O, nivel: nivel, plantios: this.plantios, vias: opc.vias, lagos: opc.lagos, cortes: opc.cortes, passoCurvas: this.cfg.passoCurvas, semFoto: false });
    if (!d || !d.ok) { this.info = { ok: false, motivo: d && d.motivo || 'a obra não tem superfície da infraestrutura' }; return this.info; }
    this.dados = d; this.ativo = true; this.nivel = nivel;
    const sc = v.scene, pf = d.perfil;
    /* neblina leve: o padrão da Cena (0,0075) apaga um terreno de 300 m; aqui o fim da moldura é que some */
    sc.fog = new THREE.FogExp2(0xffffff, pf.moldura >= 1800 ? 0.0007 : (pf.moldura >= 1200 ? 0.0010 : 0.0016));
    /* a caixa da cena abrange o terreno: o sol enquadra a sombra nele e a câmera nasce a uma distância sensata */
    const bx = new THREE.Box3(new THREE.Vector3(d.caixa.x0 - O[0], d.caixa.zmin - O[1], d.caixa.z0 - O[2]), new THREE.Vector3(d.caixa.x1 - O[0], d.caixa.zmax - O[1] + 12, d.caixa.z1 - O[2]));
    v.caixa = v.caixa && !v.caixa.isEmpty() ? v.caixa.union(bx) : bx;
    if (!v.caixaCasa || v.caixaCasa.isEmpty() || v.caixaCasa === v.caixa) v.caixaCasa = bx.clone();
    /* ---- o material do terreno */
    const slugs = ['grama', 'terra', 'cascalho', 'asfalto'], tex = {}, nrm = {}; let k2 = 0;
    await Promise.all(slugs.map(async (s) => { const u = await this._urlTex(s, nivel); tex[s] = await this._carregarTex(u.url, true); if (tex[s] && u.k === 2) k2++; }));
    await Promise.all(['grama', 'terra'].map(async (sl) => { nrm[sl] = await this._carregarTex(new URL('../img/texturas/' + sl + '/normal.jpg', import.meta.url).href, false); }));
    let foto = null;
    if (d.foto && d.foto.canvas) {
      const ct = new THREE.CanvasTexture(d.foto.canvas); ct.colorSpace = THREE.SRGBColorSpace; ct.anisotropy = Math.min(pf.aniso, v.aniso || 8); ct.wrapS = ct.wrapT = THREE.ClampToEdgeWrapping; ct.needsUpdate = true;
      foto = this._guardar(ct);
    }
    this.uFoto.value = foto && this.cfg.foto ? 1 : 0;
    const m = this._materialTerreno(tex, foto, nrm); this._guardar(m);
    /* ---- a malha */
    const M = d.malha, geo = this._guardar(new THREE.BufferGeometry());
    geo.setAttribute('position', new THREE.BufferAttribute(M.pos, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(M.nor, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(M.uv || new Float32Array(M.n * 2), 2));
    geo.setAttribute('aCls', new THREE.BufferAttribute(M.cls, 4)); geo.setAttribute('aUmid', new THREE.BufferAttribute(M.umid, 1));
    geo.setIndex(new THREE.BufferAttribute(M.idx, 1)); geo.computeBoundingBox(); geo.computeBoundingSphere();
    const terreno = new THREE.Mesh(geo, m); terreno.name = 'infra-terreno'; terreno.userData.infra = true; terreno.castShadow = true; terreno.receiveShadow = true;   /* o relevo faz sombra em si mesmo (sol baixo) */ terreno.frustumCulled = false;
    this.grupo.add(terreno); this.malhas.terreno = terreno;
    /* ---- a moldura (cinto até o horizonte): mesmo material, UV fora da foto = grama */
    const Mo = d.moldura, gm = this._guardar(new THREE.BufferGeometry());
    gm.setAttribute('position', new THREE.BufferAttribute(Mo.pos, 3)); gm.setAttribute('normal', new THREE.BufferAttribute(Mo.nor, 3));
    const uvM = new Float32Array(Mo.n * 2).fill(-5); gm.setAttribute('uv', new THREE.BufferAttribute(uvM, 2));
    const cl = new Float32Array(Mo.n * 4); for (let i = 0; i < Mo.n; i++) cl[i * 4] = 1;
    gm.setAttribute('aCls', new THREE.BufferAttribute(cl, 4)); gm.setAttribute('aUmid', new THREE.BufferAttribute(new Float32Array(Mo.n), 1));
    gm.setIndex(new THREE.BufferAttribute(Mo.idx, 1));
    const mol = new THREE.Mesh(gm, m); mol.name = 'infra-moldura'; mol.userData.infra = true; mol.castShadow = false; mol.receiveShadow = true; mol.frustumCulled = false; mol.raycast = () => {}; mol.layers.set(2); v.camera.layers.enable(2);   /* camada 2: a câmera vê, o espelho do lago não */
    this.grupo.add(mol); this.malhas.moldura = mol;
    this._montarCurvas(d);
    this._montarAgua(d);
    if ((d.laminas || []).some((L) => L.tipo === 'lago') && v.reflexo) this._montarProxyEspelho(d);
    this._montarTufos(d);
    v.scene.add(this.grupo);
    this.info = { ok: true, nivel, ms: Math.round(performance.now() - t0), terreno: { celulas: M.n, triangulos: M.tris, passo: d.G.dx, foto: !!foto, texturas2k: k2 }, moldura: Mo.idx.length / 3,
      curvas: d.curvas ? { finas: d.curvas.nFinas, mestras: d.curvas.nMestras, passo: d.curvas.passo } : null, laminas: d.laminas.map((l) => ({ tipo: l.tipo, area: Math.round(l.area), volume: Math.round(l.volume), pMax: +l.pMax.toFixed(2) })),
      local: d.local, ausentes: d.ausentes, caixa: d.caixa };
    v.mexeu(); return this.info;
  }

  /* o material do terreno: nasce de vivo._material (sondas, céu, sombra) e troca só a COR e a NORMAL.
     Sem foto de satélite REAL (a obra sem "Terreno pelo mapa"), o terreno é PBR por classe e calibrado contra a referência (verde acinzentado, solo terroso):
       · macroescala: 4 tons de grama (mata escura, verde oliva, verde claro, capim seco) em manchas de 25 a 100 m, e manchas de solo exposto;
       · solo exposto e brita onde a declividade é alta (normal do terreno) e nas áreas de corte/aterro/via (pesos de vértice de js/infcena.js);
       · microescala: o relevo fino das texturas (luminância + normal map) em DUAS escalas, a segunda girada — a repetição não aparece — e some com a distância. */
  _materialTerreno(tex, foto, nrm) {
    nrm = nrm || {};
    const v = this.vivo, m = v._material({ id: 'infra-terreno', cor: [1, 1, 1], rugosidade: 0.94, metalicidade: 0, ior: 1.45 });
    const w = attribute('aCls', 'vec4'), um = attribute('aUmid', 'float'), p = positionWorld.xz, ny = normalWorld.y;
    const rf = (esc, o) => mx_fractal_noise_float(p.mul(esc), o || 3, 2.0, 0.5).mul(0.5).add(0.5);
    const macro = rf(0.037), micro = mx_fractal_noise_float(p.mul(0.31), 2, 2.0, 0.5).mul(0.5).add(0.5);
    const n1 = rf(0.021), n2 = rf(0.047), n3 = rf(0.0105), n4 = rf(0.09, 2), n5 = rf(0.033);
    const LUM = vec3(0.2126, 0.7152, 0.0722), MEDIA = { grama: 0.197, terra: 0.137, cascalho: 0.682, asfalto: 0.085 };
    /* o relevo fino da textura (luminância relativa à média dela), duas escalas, a 2ª com os eixos trocados */
    const detalhe = (slug, esc) => {
      const t = tex[slug]; if (!t) return float(1);
      const a = dot(texture(t, p.div(esc)).rgb, LUM), b = dot(texture(t, vec2(p.y, p.x).div(esc * 4.3).add(vec2(0.37, 0.11))).rgb, LUM);
      return mix(mix(a, b.mul(1.05), smoothstep(0.3, 0.7, macro)).div(MEDIA[slug]), float(1), 0.35).max(0.25);
    };
    const C3 = (r, g, b) => vec3(r, g, b);
    let gr = mix(mix(C3(0.066, 0.082, 0.047), C3(0.092, 0.108, 0.056), smoothstep(0.34, 0.62, n1)), C3(0.120, 0.130, 0.064), smoothstep(0.42, 0.64, n2).mul(0.7));
    gr = mix(gr, C3(0.215, 0.180, 0.100), smoothstep(0.58, 0.72, n3).mul(0.6));   /* capim seco */
    const grama = gr.mul(mix(0.9, 1.1, n4)).mul(detalhe('grama', ESC_TEX.grama));
    const solo = mix(C3(0.205, 0.145, 0.092), C3(0.300, 0.250, 0.180), smoothstep(0.4, 0.62, n2)).mul(detalhe('terra', ESC_TEX.terra)).mul(mix(0.85, 1.12, macro));
    const brita = C3(0.300, 0.282, 0.248).mul(detalhe('cascalho', ESC_TEX.cascalho)).mul(mix(0.85, 1.1, macro));
    const asf = tex.asfalto ? texture(tex.asfalto, p.div(ESC_TEX.asfalto)).rgb : C3(0.09, 0.09, 0.1);
    /* declividade e manchas → solo exposto; muito inclinado → brita/pedra; corte/aterro/via vêm dos pesos do vértice */
    const inclin = float(1).sub(smoothstep(0.80, 0.93, ny)), muito = float(1).sub(smoothstep(0.60, 0.76, ny));
    const manchas = smoothstep(0.64, 0.72, n5).mul(0.55).mul(float(1).sub(muito));
    const pSolo = clamp(w.y.add(inclin.mul(0.9)).add(manchas), 0, 1), pBrita = clamp(w.z.add(muito.mul(0.85)), 0, 1);
    const pc = mix(mix(mix(grama, solo, pSolo), brita, pBrita), asf, w.w);
    let cor = pc;
    if (foto) {
      /* foto de satélite REAL (sRGB já convertida pelo three), iluminada pelo sol da Cena; fora da imagem (moldura) volta ao material por classe */
      const uvv = uv(), dentro = step(0, uvv.x).mul(step(uvv.x, 1)).mul(step(0, uvv.y)).mul(step(uvv.y, 1));
      const f = texture(foto, uvv).rgb.mul(0.92), det = mix(0.82, 1.22, micro).mul(mix(0.9, 1.1, macro));
      const perto = float(1).sub(smoothstep(8.0, 60.0, length(positionWorld.sub(cameraPosition))));
      const fd = f.mul(mix(float(1), det, perto.mul(0.9)));
      const comFoto = mix(fd, solo.mul(0.9), w.y.mul(0.5)); const sobre = mix(comFoto, brita, w.z); const sobre2 = mix(sobre, asf, w.w);
      cor = mix(pc, mix(pc, sobre2, dentro), this.uFoto);
    }
    m.colorNode = cor.mul(mix(float(1), float(0.5), um));
    /* normal map de microescala perto da câmera (grama e terra, 2 escalas), some entre 30 e 140 m */
    if (nrm.grama || nrm.terra) {
      const dist = length(positionWorld.sub(cameraPosition)), k = float(1).sub(smoothstep(30.0, 140.0, dist)).mul(0.62);
      const nt = (slug, esc) => { const t = nrm[slug] || nrm.grama || nrm.terra, a = texture(t, p.div(esc)).rgb.mul(2).sub(1), b = texture(t, vec2(p.y, p.x).div(esc * 4.3).add(vec2(0.21, 0.63))).rgb.mul(2).sub(1); return mix(a, b, 0.4); };
      const t = mix(nt('grama', ESC_TEX.grama), nt('terra', ESC_TEX.terra), pSolo);
      m.normalNode = transformNormalToView(normalize(normalWorld.add(vec3(t.x, 0, t.y).mul(k))));
    }
    m.userData.infra = true;
    return m;
  }

  /* ---- curvas de nível */
  _montarCurvas(d) {
    const C = d.curvas; if (!C) return;
    /* finas e discretas: cinza escuro a ~30 % (as mestras um pouco mais fortes) e esmaecendo com a distância (a aérea não vira um desenho de linhas) */
    const mk = (arr, cor, op, nome) => {
      if (!arr.length) return null;
      const g = this._guardar(new THREE.BufferGeometry()); g.setAttribute('position', new THREE.BufferAttribute(arr, 3));
      const mt = this._guardar(new THREE.LineBasicNodeMaterial({ color: cor, transparent: true, opacity: 1, depthWrite: false }));
      mt.opacityNode = float(op).mul(float(1).sub(smoothstep(110.0, 620.0, length(positionWorld.sub(cameraPosition)))));
      const l = new THREE.LineSegments(g, mt); l.name = nome; l.userData.infra = true; l.frustumCulled = false; l.raycast = () => {}; l.renderOrder = 5;
      this.grupo.add(l); return l;
    };
    this.malhas.curvasFinas = mk(C.finas, 0x2c2c26, 0.30, 'infra-curvas-finas');
    this.malhas.curvasMestras = mk(C.mestras, 0x1c1c18, 0.52, 'infra-curvas-mestras');
    this._curvasVisiveis();
  }
  _curvasVisiveis() { ['curvasFinas', 'curvasMestras'].forEach((k) => { if (this.malhas[k]) this.malhas[k].visible = !!this.cfg.curvas; }); }

  /* ---- água: lâmina com cor pela profundidade, fresnel, ondulação e REFLEXO.
     O material é "sem luz de sonda" (MeshBasicNodeMaterial): a água lisa mostrava a grade das sondas de luz como um xadrez; aqui a cor é
     corpo (raso esverdeado → fundo azul-escuro) misturado com o REFLEXO pelo fresnel de Schlick. O reflexo é o espelho planar do three
     (reflector + js/bimreflexo.js `limitar`) só do lago e só de perto: a câmera virtual vê a camada 1 (árvores) e um proxy grosso do terreno
     (camada 1, 0,6 m abaixo do terreno de verdade) — o terreno inteiro, com o material pesado, derrubava o quadro a 1–4 fps. Sem espelho (de longe,
     de cima, ou a lâmina da chuva), o reflexo é a cor do horizonte da neblina. */
  _materialAgua(refl) {
    const m = new THREE.MeshBasicNodeMaterial({ transparent: true, depthWrite: false });
    const prof = attribute('aProf', 'float'), T = this.uT, A = this.uOndas, pw = positionWorld;
    /* ondulação leve: 5 ondas senoidais de direções e comprimentos incomensuráveis (gradiente analítico → normal) */
    const ondas = [[3.6, 0.040, 20], [1.9, 0.030, 63], [0.95, 0.014, 112], [0.62, 0.006, 171], [5.5, 0.032, 300]];
    let gx = float(0), gz = float(0);
    ondas.forEach(([lambda, a, grau]) => {
      const k = (2 * Math.PI) / lambda, w = Math.sqrt(9.81 * k) * 0.55, r = grau * Math.PI / 180, dx = Math.cos(r), dz = Math.sin(r);
      const c = float(a * k).mul(cos(pw.x.mul(dx * k).add(pw.z.mul(dz * k)).sub(T.mul(w))));
      gx = gx.add(c.mul(dx)); gz = gz.add(c.mul(dz));
    });
    const gX = gx.negate().mul(A).mul(0.5), gZ = gz.negate().mul(A).mul(0.5);
    const nW = normalize(vec3(gX, 1, gZ));
    /* fresnel (Schlick, F0 da água = 0,02) */
    const vd = normalize(cameraPosition.sub(pw)), cosT = clamp(dot(vd, nW), 0, 1), F = float(0.02).add(float(0.98).mul(pow(float(1).sub(cosT), 5.0)));
    const t = smoothstep(0.0, 1.7, prof);
    const corpo = mix(vec3(0.150, 0.250, 0.170), vec3(0.012, 0.050, 0.100), t);   /* raso esverdeado e claro, fundo azul-escuro (já na escala da luz da Cena) */
    let reflexo = this.uCeu;
    if (refl) { refl.uvNode = refl.uvNode.add(vec2(gX, gZ).mul(0.25)); reflexo = mix(this.uCeu, refl.rgb, this.uEspOn); }   /* a ondulação entorta o reflexo */
    const Fp = clamp(F.mul(1.1).add(0.03), 0, 1);
    m.colorNode = mix(corpo, reflexo, Fp);
    const alfa = mix(float(0.40), float(0.97), smoothstep(0.05, 1.3, prof)).mul(smoothstep(0.0, 0.10, prof));
    m.opacityNode = clamp(alfa.add(Fp.mul(0.7)), 0, 0.98).mul(smoothstep(0.0, 0.10, prof));
    m.userData.infra = true;
    return m;
  }
  _montarAgua(d) {
    const ICn = IC(), lam = d.laminas || []; if (!lam.length) return;
    const matChuva = this._guardar(this._materialAgua(null));
    lam.forEach((L, i) => {
      const M = ICn.malhaLamina(L); if (!M.tris) return;
      const g = this._guardar(new THREE.BufferGeometry()); g.setAttribute('position', new THREE.BufferAttribute(M.pos, 3));
      const nor = new Float32Array(M.n * 3); for (let k = 1; k < nor.length; k += 3) nor[k] = 1;
      g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(M.n * 2), 2));
      g.setAttribute('aProf', new THREE.BufferAttribute(M.prof, 1)); g.setIndex(new THREE.BufferAttribute(M.idx, 1)); g.computeBoundingSphere(); g.computeBoundingBox();
      let mat = matChuva;
      if (L.tipo === 'lago' && this.vivo.reflexo) { try { mat = this._guardar(this._materialLago(L, g)); } catch (e) { mat = matChuva; try { console.warn('infra (espelho do lago):', e); } catch (x) { /* sem console */ } } }
      const ms = new THREE.Mesh(g, mat); ms.name = 'infra-agua-' + L.tipo + '-' + i; ms.userData.infra = true; ms.castShadow = false; ms.receiveShadow = false; ms.frustumCulled = false; ms.raycast = () => {}; ms.renderOrder = 8;
      this.grupo.add(ms); (this.malhas.aguas = this.malhas.aguas || []).push(ms);
    });
  }
  /* o lago: a mesma água + o espelho planar na cota do nível */
  _materialLago(L, g) {
    const v = this.vivo;
    const refl = reflector({ resolutionScale: this._nivel() === 'ultra' ? 0.5 : 0.4, generateMipmaps: false, bounces: false });
    refl.target.position.set(L.x0 + (L.nx - 1) * L.dx / 2, L.nivel, L.z0 + (L.nz - 1) * L.dx / 2);
    refl.target.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 1, 0)); refl.target.updateMatrixWorld();
    refl.target.userData.infra = true; this.grupo.add(refl.target);
    const m = this._materialAgua(refl);
    const bx = g.boundingBox.clone().expandByScalar(0.4); v.reflexo.limitar(refl, bx);
    /* custo: o espelho só redesenha quando a água pode ser vista de perto e de lado (de longe ou de cima o reflexo não aparece) */
    const base = refl.reflector, orig = base.updateBefore, self = this, cx = refl.target.position.x, cz = refl.target.position.z, ny = refl.target.position.y;
    base.updateBefore = function (frame) {
      const c = frame && frame.camera;
      if (c) {
        const h = Math.hypot(c.position.x - cx, c.position.z - cz), dy = c.position.y - ny;
        if (h > 150 || dy > 1.3 * Math.max(h, 20)) { self.uEspOn.value = 0; self._espelhoPulado = (self._espelhoPulado | 0) + 1; return; }
        try { base.getVirtualCamera(c).layers.set(1); } catch (e) { /* sem câmera virtual ainda */ }   /* só árvores + proxy do terreno */
      }
      self.uEspOn.value = 1; self._espelhoFeito = (self._espelhoFeito | 0) + 1; return orig.call(this, frame);
    };
    this._espelhos = (this._espelhos || []).concat([refl]);
    return m;
  }
  /* o terreno GROSSO que o espelho do lago enxerga (camada 1, no mínimo da vizinhança menos 1 m: nunca fura o terreno de verdade) */
  _montarProxyEspelho(d) {
    const G = d.G, k = Math.max(2, Math.round(6 / G.dx)), nx = Math.floor((G.nx - 1) / k) + 1, nz = Math.floor((G.nz - 1) / k) + 1, O = this._origem();
    const pos = new Float32Array(nx * nz * 3), idx = []; let c = 0;
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const gi = Math.min(G.nx - 1, i * k), gj = Math.min(G.nz - 1, j * k); pos[c++] = G.x0 + gi * G.dx - O[0]; let ym = Infinity; for (let b = Math.max(0, gj - k); b <= Math.min(G.nz - 1, gj + k); b++) for (let a = Math.max(0, gi - k); a <= Math.min(G.nx - 1, gi + k); a++) ym = Math.min(ym, G.y[b * G.nx + a]); pos[c++] = ym - O[1] - 1.0;   /* o mínimo da vizinhança, 1 m abaixo: nunca fura o terreno de verdade */ pos[c++] = G.z0 + gj * G.dx - O[2]; }
    for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i; idx.push(a, a + nx, a + 1, a + 1, a + nx, a + nx + 1); }
    const g = this._guardar(new THREE.BufferGeometry()); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setIndex(idx);
    const m = this._guardar(new THREE.MeshBasicNodeMaterial({ side: THREE.DoubleSide })); m.colorNode = vec3(0.11, 0.135, 0.065);
    const ms = new THREE.Mesh(g, m); ms.name = 'infra-proxy-espelho'; ms.userData.infra = true; ms.layers.set(1); ms.frustumCulled = false; ms.raycast = () => {}; ms.castShadow = false; ms.receiveShadow = false;
    this.grupo.add(ms); this.malhas.proxy = ms;
  }

  /* ---- VEGETAÇÃO: as áreas plantadas viram árvores do Entorno */
  /* a lista que vai para o Entorno (coordenadas do motor) — o ObjetosCena a junta às árvores arrastadas à mão */
  arvores() { return this._arv; }
  async plantar(plantios) {
    const v = this.vivo, ICn = IC(); this.plantios = ICn ? ICn.normalizarPlantios(plantios) : [];
    if (!this.ativo || !this.dados) return { ok: false, motivo: 'a cena não tem terreno da infraestrutura' };
    const d = this.dados, pf = d.perfil, O = this._origem();
    const r = ICn.plantarTodos(this.plantios, { G: d.G, vias: d.vias, evitar: d.evitar, aguas: d.aguas, declMax: 32 }, pf.arvores);
    this._arv = r.itens.map((a) => ({ sp: a.sp, x: a.x - O[0], y: a.y - O[1], z: a.z - O[2], yaw: a.yaw, esc: a.esc, h: a.h, ref: a.ref }));
    /* árvores ISOLADAS, espalhadas pelo terreno todo (além das manchas): nascem do terreno, não são gravadas */
    const iso = ICn.isoladas({ G: d.G, vias: d.vias, evitar: d.evitar, aguas: d.aguas, declMax: 24 }, pf.isoladas || 0, 11);
    iso.forEach((a) => this._arv.push({ sp: a.sp, x: a.x - O[0], y: a.y - O[1], z: a.z - O[2], yaw: a.yaw, esc: a.esc, h: a.h, ref: a.ref }));
    if (!v.entorno) {
      const M = await import('./bimentorno.js');
      const e = new M.Entorno({ qualidade: this._nivel() === 'leve' ? 'leve' : (this._nivel() === 'ultra' ? 'ultra' : 'alta'), aniso: v.aniso, auto: false });
      e._camera = v.camera; v.scene.add(e.grupo); v.entorno = e; e.ligar(true);
    }
    v.entorno.dLOD1 = 1500;   /* a paisagem é vista de longe: a árvore pequena (LOD 1) vai até 1,5 km em vez de sumir aos 260 m */
    const manuais = v.objetos && v.objetos._arvoresUlt ? v.objetos._arvoresUlt : [];
    const info = await v.entorno.definirManual(manuais.concat(this._arv));
    if (v.sol) v.sol.shadow.needsUpdate = true;
    v.mexeu();
    return { ok: true, plantios: r.plantios, isoladas: iso.length, arvores: this._arv.length, entorno: info };
  }

  /* ---- CAPIM / TUFOS: instanciados em volta da câmera (anel de ~32 m), só quando ela está perto do chão; somem aos poucos com a distância e
     de longe ficam desligados (a aérea não paga nada). Posição estável: cada célula de 0,6 m do mundo sorteia o próprio tufo (semente = célula). */
  _montarTufos(d) {
    const nv = this.nivel, cap = nv === 'leve' ? 0 : (nv === 'ultra' ? 7500 : 3600); this._tufoCap = cap; if (!cap) return;
    const pos = [], idx = [], nB = 5;
    for (let b = 0; b < nB; b++) {   /* 5 lâminas em leque, cada uma um triângulo afilado */
      const a = b * 2.399, ox = Math.cos(a) * 0.05, oz = Math.sin(a) * 0.05, lx = Math.cos(a) * 0.09, lz = Math.sin(a) * 0.09, hh = 0.75 + 0.25 * ((b * 37) % 5) / 4, tx = Math.cos(a + 0.6) * 0.07, tz = Math.sin(a + 0.6) * 0.07;
      const k = pos.length / 3; pos.push(ox - lz * 0.35, 0, oz + lx * 0.35, ox + lz * 0.35, 0, oz - lx * 0.35, ox + tx, hh, oz + tz); idx.push(k, k + 1, k + 2);
    }
    const g = this._guardar(new THREE.BufferGeometry()); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3)); g.setIndex(idx); g.computeVertexNormals();
    const m = this._guardar(new THREE.MeshStandardNodeMaterial({ side: THREE.DoubleSide, roughness: 0.92, metalness: 0 }));
    const ph = instanceIndex.toFloat(), alt = positionGeometry.y, tom = mx_fractal_noise_float(positionWorld.xz.mul(0.045), 2, 2.0, 0.5).mul(0.5).add(0.5);
    m.colorNode = mix(vec3(0.035, 0.050, 0.022), mix(vec3(0.150, 0.165, 0.068), vec3(0.260, 0.215, 0.110), smoothstep(0.48, 0.66, tom)), smoothstep(0.0, 0.8, alt));
    m.positionNode = positionLocal.add(vec3(sin(this.uT.mul(1.7).add(ph.mul(0.37))).mul(0.07).mul(alt.mul(alt)), 0, cos(this.uT.mul(1.3).add(ph.mul(0.53))).mul(0.05).mul(alt.mul(alt))));
    const im = new THREE.InstancedMesh(g, m, cap); im.count = 0; im.frustumCulled = false; im.castShadow = false; im.receiveShadow = false; im.userData.infra = true; im.raycast = () => {}; im.name = 'infra-tufos'; im.visible = false;
    this.grupo.add(im); this.malhas.tufos = im; this._tufoRef = null; this._tufoM = new THREE.Matrix4(); this._tufoQ = new THREE.Quaternion(); this._tufoP = new THREE.Vector3(); this._tufoS = new THREE.Vector3(); this._tufoE = new THREE.Euler();
  }
  _tufos() {
    const im = this.malhas.tufos, d = this.dados, ICn = IC(); if (!im || !d || !ICn) return;
    const cam = this.vivo.camera.position, O = this._origem(), G = d.G, yc = ICn.cotaGrade(G, cam.x + O[0], cam.z + O[2]), alto = cam.y + O[1] - yc;
    const liga = this.cfg.tufos !== false && alto < 55 && alto > -5;
    if (im.visible !== liga) { im.visible = liga; this.vivo.mexeu(); }
    if (!liga) return;
    if (this._tufoRef && Math.hypot(cam.x - this._tufoRef[0], cam.z - this._tufoRef[1]) < 4) return;
    this._tufoRef = [cam.x, cam.z];
    const R = this._nivel() === 'ultra' ? 34 : 26, cel = 0.6, ci = Math.floor((cam.x + O[0]) / cel), cj = Math.floor((cam.z + O[2]) / cel), nr = Math.ceil(R / cel);
    const M = this._tufoM, Q = this._tufoQ, Pp = this._tufoP, S = this._tufoS, E = this._tufoE, vias = d.vias || [], aguas = d.aguas || [];
    let n = 0;
    for (let j = cj - nr; j <= cj + nr && n < this._tufoCap; j++) for (let i = ci - nr; i <= ci + nr && n < this._tufoCap; i++) {
      const dx = (i + 0.5) * cel - (cam.x + O[0]), dz = (j + 0.5) * cel - (cam.z + O[2]), dd = Math.hypot(dx, dz); if (dd > R) continue;
      let h = (Math.imul(i, 73856093) ^ Math.imul(j, 19349663)) >>> 0; h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0; h = Math.imul(h ^ (h >>> 13), 3266489917) >>> 0;
      const r1 = (h & 1023) / 1024, r2 = ((h >>> 10) & 1023) / 1024, r3 = ((h >>> 20) & 1023) / 1024;
      if (r1 > 0.72) continue;
      const x = (i + 0.15 + 0.7 * r2) * cel, z = (j + 0.15 + 0.7 * r3) * cel;
      if (!this._tufoOk(x, z, vias, aguas)) continue;
      const fade = 1 - Math.min(1, Math.max(0, (dd - R * 0.55) / (R * 0.45))), esc = (0.55 + 0.9 * r2) * fade; if (esc < 0.08) continue;
      Pp.set(x - O[0], ICn.cotaGrade(G, x, z) - O[1] - 0.02, z - O[2]); E.set(0, r3 * 6.2832, 0); Q.setFromEuler(E); S.set(esc * (0.8 + 0.5 * r1), esc * (0.5 + 0.8 * r2), esc * (0.8 + 0.5 * r1));
      M.compose(Pp, Q, S); im.setMatrixAt(n++, M);
    }
    im.count = n; im.instanceMatrix.needsUpdate = true; this.vivo.mexeu();
  }
  _tufoOk(x, z, vias, aguas) {
    const ICn = IC(), G = this.dados.G;
    if (ICn.declGrade(G, x, z) > 24) return false;
    for (let i = 0; i < vias.length; i++) if (ICn.distPoli(vias[i].linha, x, z, false) < vias[i].larg / 2 + 1.2) return false;
    const y = ICn.cotaGrade(G, x, z); for (let i = 0; i < aguas.length; i++) if (isFinite(aguas[i].nivel) && y < aguas[i].nivel + 0.25) return false;
    for (let i = 0; i < (this.dados.evitar || []).length; i++) if (ICn.dentroPoli(this.dados.evitar[i], x, z)) return false;
    return true;
  }

  /* opções da Cena (js/bimcena.js `infra`): curvas ligadas, passo, foto */
  configurar(cfg) {
    cfg = cfg || {}; const antes = JSON.stringify(this.cfg);
    this.cfg = { curvas: cfg.curvas !== false, passoCurvas: +cfg.passoCurvas || 0, foto: cfg.foto !== false };
    this.uFoto.value = this.dados && this.dados.foto && this.cfg.foto ? 1 : 0;
    this._curvasVisiveis(); this.vivo.mexeu();
    return { mudou: antes !== JSON.stringify(this.cfg), passoMudou: !!this.dados && this.dados.curvas && this.cfg.passoCurvas > 0 && this.dados.curvas.passo !== this.cfg.passoCurvas };
  }
  /* o contorno que a pessoa está marcando para plantar: linha e um mastro em cada canto (some ao fechar). pts = [[x, z, y]] em BIM */
  previa(pts) {
    if (this._previa) { this.grupo.remove(this._previa); try { this._previa.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); } catch (e) { /* já */ } this._previa = null; }
    if (pts && pts.length) {
      const O = this._origem(), seg = [], n = pts.length;
      for (let i = 0; i < n; i++) {
        const a = pts[i], b = pts[(i + 1) % n], y = (q) => (q[2] == null ? 0 : q[2]) - O[1] + 0.25;
        seg.push(a[0] - O[0], y(a), a[1] - O[2], a[0] - O[0], y(a) + 5, a[1] - O[2]);
        if (n > 1 && (i < n - 1 || n >= 3)) seg.push(a[0] - O[0], y(a), a[1] - O[2], b[0] - O[0], y(b), b[1] - O[2]);
      }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(seg), 3));
      const l = new THREE.LineSegments(g, new THREE.LineBasicNodeMaterial({ color: 0xffd23c, depthTest: false, transparent: true })); l.renderOrder = 30; l.frustumCulled = false; l.userData.infra = true; l.raycast = () => {};
      this._previa = l; this.grupo.add(l);
    }
    this.vivo.mexeu();
  }
  /* troca só as curvas de nível (intervalo novo) */
  recalcularCurvas(passo) {
    const d = this.dados, ICn = IC(); if (!d || !ICn || !d.perfil.curvas) return null;
    ['curvasFinas', 'curvasMestras'].forEach((k) => { const l = this.malhas[k]; if (l) { this.grupo.remove(l); try { l.geometry.dispose(); l.material.dispose(); } catch (e) { /* já */ } this.malhas[k] = null; } });
    d.curvas = ICn.curvasSuaves(d.G, { origem: this._origem(), passo: passo > 0 ? passo : 0 });
    this._montarCurvas(d); this.vivo.mexeu(); return { finas: d.curvas.nFinas, mestras: d.curvas.nMestras, passo: d.curvas.passo };
  }
  ondas(on) { this.uOndas.value = on ? 1 : 0; this.vivo.mexeu(); }

  quadro(dt) { if (!this.ativo) return; this.uT.value += Math.min(0.1, dt || 0.016); try { const fg = this.vivo.scene && this.vivo.scene.fog; if (fg && fg.color) this.uCeu.value.copy(fg.color); } catch (e) { /* sem neblina */ } try { this._tufos(); } catch (e) { /* sem tufos neste quadro */ } }
  /* a água se mexe: pede o próximo quadro só se há lâmina visível (o motor desenha em laço, então só mantemos o tempo andando) */
  aoLimpar() {
    this.recursos.forEach((r) => { try { r.dispose(); } catch (e) { /* já descartado */ } }); this.recursos = [];
    if (this.grupo.parent) this.grupo.parent.remove(this.grupo); this.grupo.clear(); this.malhas = {};
    this.dados = null; this.ativo = false; this._arv = []; this._tufoRef = null; this._espelhos = [];
    try { if (this.vivo.scene) this.vivo.scene.fog = null; } catch (e) { /* sem cena */ }
  }
  descartar() { this.aoLimpar(); }
  resumo() { return this.info; }
}
