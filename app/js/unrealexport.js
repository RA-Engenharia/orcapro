/* =====================================================================
 * unrealexport.js — O PACOTE PARA A UNREAL (motor puro, ES5,
 * Node-testável). window.UnrealExport
 *
 * Pedido (27/12): render e passeio com a qualidade da Unreal. Ela não roda
 * no navegador, então o programa leva o projeto ATÉ lá:
 *   · projeto.glb — a MESMA cena que o render lê (js/bimrender.js › extrair):
 *     geometria, materiais físicos e texturas;
 *   · montar_na_unreal.py — o roteiro que, dentro da Unreal, importa o GLB,
 *     acende o sol e as luminárias, liga a colisão, põe o ponto de partida do
 *     passeio e tira as imagens.
 * Daqui sai só leitura: nada escreve no projeto.
 *
 * ⚠ COORDENADAS: o GLB fica em metros, Y para cima (a da cena). A Unreal usa
 *   centímetros e Z para cima, e o mapeamento dos eixos depende do importador:
 *   por isso vão junto as caixas de algumas peças (`nos`) — o roteiro mede
 *   onde elas caíram e descobre os eixos, em vez de presumir.
 *
 * Teste: node tools/test-unrealexport.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function num(v, d) { v = +v; return isFinite(v) ? v : d; }
  function ascii(s) {
    var t = String(s == null ? "" : s);
    if (t.normalize) t = t.normalize("NFD").replace(/[̀-ͯ]/g, "");
    return t.replace(/[^A-Za-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 40) || "peca";
  }

  /* ---------------------------------------------------------------- materiais */
  /* p: os números do material (js/bimrender.js › _params). Devolve o material glTF SEM índices de textura, a conversão do uv e a lista
     das texturas pedidas: { papel, chave, fonte: {url}|{imagem}|{pixels,w,h} } */
  function planoMaterial(p, indice) {
    var cor = p.cor || [0.8, 0.8, 0.8], tx = p.textura || null, texturas = [];
    var uv = { su: 1, sv: 1, ou: 0, ov: 0, inverte: false };
    var base = [num(cor[0], 0.8), num(cor[1], 0.8), num(cor[2], 0.8), 1];
    var pbr = { baseColorFactor: base, metallicFactor: num(p.metalicidade, 0), roughnessFactor: num(p.rugosidade, 0.8) };
    var m = { name: String(p.nome || p.id || "material"), pbrMetallicRoughness: pbr, doubleSided: true };
    /* ⚠ a chave é o material da LISTA, não o nome: dois "Porcelanato" de fotos ou peças diferentes saíam com a textura do primeiro */
    var quem = indice == null ? m.name : indice + ":" + m.name;
    var ext = {};
    if (tx && tx.tipo === "cc0" && tx.arquivos) {
      var esc = num(tx.escala, 1) || 1;
      uv = { su: 1 / esc, sv: 1 / (esc * (num(tx.asp, 1) || 1)), ou: 0, ov: 0, inverte: true };
      if (tx.arquivos.cor) texturas.push({ papel: "cor", chave: tx.arquivos.cor, fonte: { url: tx.arquivos.cor } });
      if (p.relevo > 0 && tx.arquivos.normal) texturas.push({ papel: "normal", chave: tx.arquivos.normal, fonte: { url: tx.arquivos.normal }, escala: num(p.relevo, 1) });
      /* ⚠ o mapa de rugosidade é cinza: no glTF o canal azul da mesma imagem é o METAL. Em metal ele viraria metalicidade manchada */
      if (tx.arquivos.rugosidade && !(pbr.metallicFactor > 0)) texturas.push({ papel: "orm", chave: tx.arquivos.rugosidade, fonte: { url: tx.arquivos.rugosidade } });
      if (tx.tinta) {
        var forte = tx.tinta[0] > 1 || tx.tinta[1] > 1 || tx.tinta[2] > 1;
        /* ⚠ tinta acima de 1 CLAREIA a foto, e o glTF não aceita fator acima de 1: a conta vai para dentro da imagem (a tela faz) —
           cortar em 1 deixava a parede 30% mais escura na Unreal */
        if (forte && texturas.length && texturas[0].papel === "cor") {
          texturas[0].chave += "|tinta:" + tx.tinta.join(",");
          texturas[0].fonte.tinta = tx.tinta.slice(0, 3);
          base[0] = base[1] = base[2] = 1;
        } else base[0] = Math.min(1, tx.tinta[0]), base[1] = Math.min(1, tx.tinta[1]), base[2] = Math.min(1, tx.tinta[2]);
      }
    } else if (tx && tx.tipo === "imagem" && tx.imagem) {
      uv = { su: num(tx.repeat && tx.repeat[0], 1), sv: num(tx.repeat && tx.repeat[1], 1), ou: num(tx.offset && tx.offset[0], 0), ov: num(tx.offset && tx.offset[1], 0), inverte: true };
      texturas.push({ papel: "cor", chave: "imagem:" + quem, fonte: { imagem: tx.imagem } });
    } else if (tx && tx.tipo === "rejunte" && tx.mapas) {
      var g = tx.mapas, k = "rejunte:" + quem + ":" + g.largura + "x" + g.altura + ":" + base.slice(0, 3).join(",");
      uv = { su: 1 / g.repeticao[0], sv: 1 / g.repeticao[1], ou: 0, ov: 0, inverte: false };
      base[0] = base[1] = base[2] = 1;
      pbr.roughnessFactor = 1;
      texturas.push({ papel: "cor", chave: k + ":cor", fonte: { pixels: g.cor, w: g.largura, h: g.altura } });
      texturas.push({ papel: "orm", chave: k + ":msk", fonte: { pixels: g.mascara, w: g.largura, h: g.altura, canal: "g" } });
      if (p.relevo > 0) texturas.push({ papel: "normal", chave: k + ":nor", fonte: { pixels: g.normal, w: g.largura, h: g.altura }, escala: num(p.relevo, 1) * 2 });
    }
    if (p.transmissao > 0) {
      ext.KHR_materials_transmission = { transmissionFactor: num(p.transmissao, 1) };
      ext.KHR_materials_ior = { ior: num(p.ior, 1.5) };
    }
    if (p.clearcoat > 0) ext.KHR_materials_clearcoat = { clearcoatFactor: num(p.clearcoat, 0), clearcoatRoughnessFactor: num(p.clearcoatRugosidade, 0) };
    if (p.id === "espelho") { base[0] = base[1] = base[2] = 0.9; pbr.metallicFactor = 1; pbr.roughnessFactor = 0.02; }
    for (var q = 0; q < 3; q++) base[q] = Math.max(0, Math.min(1, base[q]));
    pbr.metallicFactor = Math.max(0, Math.min(1, pbr.metallicFactor)); pbr.roughnessFactor = Math.max(0, Math.min(1, pbr.roughnessFactor));
    if (Object.keys(ext).length) m.extensions = ext;
    return { material: m, uv: uv, texturas: texturas };
  }

  /* as texturas de todos os materiais usados, sem repetir: a tela baixa/converte e devolve { chave: {bytes, mime} } */
  function texturasDe(cena) {
    var vistas = {}, out = [], usados = {};
    (cena.grupos || []).forEach(function (g) { usados[g.mat] = 1; });
    Object.keys(usados).forEach(function (i) {
      var p = cena.materiais[+i]; if (!p) return;
      planoMaterial(p, +i).texturas.forEach(function (t) { if (!vistas[t.chave]) { vistas[t.chave] = 1; out.push(t); } });
    });
    return out;
  }

  /* ---------------------------------------------------------------- GLB */
  function utf8(s) {
    if (typeof TextEncoder !== "undefined") return new TextEncoder().encode(s);
    var b = unescape(encodeURIComponent(s)), a = new Uint8Array(b.length), i;
    for (i = 0; i < b.length; i++) a[i] = b.charCodeAt(i);
    return a;
  }

  function nomesDos(cena) {
    return (cena.grupos || []).map(function (g, i) {
      var p = cena.materiais[g.mat] || {};
      return "NB" + ("00" + i).slice(-3) + "_" + (g.chao ? "chao_automatico" : ascii(p.nome || p.id));
    });
  }

  /* cena: { grupos, materiais }; imagens: { chave: {bytes, mime} } — sem a imagem, o material sai só com a cor (e a chave vai em `faltaram`) */
  function montarGLB(cena, imagens, opc) {
    imagens = imagens || {}; opc = opc || {};
    var blocos = [], tam = 0, faltaram = [];
    var json = { asset: { version: "2.0", generator: "NativBIM" }, scene: 0, scenes: [{ name: opc.nome || "Projeto", nodes: [] }], nodes: [], meshes: [], materials: [], accessors: [], bufferViews: [], buffers: [] };
    var imgs = [], texs = [], usadas = {};
    function bloco(bytes, alvo) {
      var v = { buffer: 0, byteOffset: tam, byteLength: bytes.byteLength };
      if (alvo) v.target = alvo;
      blocos.push(bytes); tam += bytes.byteLength;
      var sobra = (4 - tam % 4) % 4; if (sobra) { blocos.push(new Uint8Array(sobra)); tam += sobra; }
      json.bufferViews.push(v); return json.bufferViews.length - 1;
    }
    function bytesDe(t) { return new Uint8Array(t.buffer, t.byteOffset, t.byteLength); }
    function acessor(arr, tipo, comp, alvo, minmax) {
      var n = tipo === "VEC3" ? 3 : (tipo === "VEC2" ? 2 : 1);
      var a = { bufferView: bloco(bytesDe(arr), alvo), componentType: comp, count: arr.length / n, type: tipo };
      if (minmax) {
        var mn = [Infinity, Infinity, Infinity], mx = [-Infinity, -Infinity, -Infinity], i, c;
        for (i = 0; i < arr.length; i += 3) for (c = 0; c < 3; c++) { var v = arr[i + c]; if (v < mn[c]) mn[c] = v; if (v > mx[c]) mx[c] = v; }
        a.min = mn; a.max = mx;
      }
      json.accessors.push(a); return json.accessors.length - 1;
    }
    function textura(chave) {
      if (chave in usadas) return usadas[chave];
      var im = imagens[chave];
      if (!im || !im.bytes || !im.bytes.length) { faltaram.push(chave); usadas[chave] = null; return null; }
      imgs.push({ bufferView: bloco(im.bytes), mimeType: im.mime || "image/png" });
      texs.push({ source: imgs.length - 1, sampler: 0 });
      return (usadas[chave] = texs.length - 1);
    }
    var mats = {}, extensoes = {};
    function material(i) {
      if (mats[i]) return mats[i];
      var pl = planoMaterial(cena.materiais[i] || {}, +i), m = pl.material;
      pl.texturas.forEach(function (t) {
        var k = textura(t.chave); if (k == null) return;
        if (t.papel === "cor") m.pbrMetallicRoughness.baseColorTexture = { index: k };
        else if (t.papel === "orm") m.pbrMetallicRoughness.metallicRoughnessTexture = { index: k };
        else if (t.papel === "normal") m.normalTexture = { index: k, scale: t.escala || 1 };
      });
      Object.keys(m.extensions || {}).forEach(function (e) { extensoes[e] = 1; });
      json.materials.push(m);
      return (mats[i] = { indice: json.materials.length - 1, uv: pl.uv });
    }
    var nomes = nomesDos(cena);
    (cena.grupos || []).forEach(function (g, gi) {
      if (!g.pos || !g.pos.length || !g.idx || !g.idx.length) return;
      var mat = material(g.mat), u = mat.uv, nome = nomes[gi];
      var atributos = { POSITION: acessor(new Float32Array(g.pos), "VEC3", 5126, 34962, true), NORMAL: acessor(new Float32Array(g.nor), "VEC3", 5126, 34962) };
      if (g.uv && g.uv.length) {
        var uv = new Float32Array(g.uv.length), i;
        for (i = 0; i < uv.length; i += 2) {
          uv[i] = g.uv[i] * u.su + u.ou;
          var v = g.uv[i + 1] * u.sv + u.ov;
          uv[i + 1] = u.inverte ? 1 - v : v;
        }
        atributos.TEXCOORD_0 = acessor(uv, "VEC2", 5126, 34962);
      }
      if (g.cor && g.cor.length === g.pos.length) atributos.COLOR_0 = acessor(new Float32Array(g.cor), "VEC3", 5126, 34962);
      json.meshes.push({ name: nome, primitives: [{ attributes: atributos, indices: acessor(new Uint32Array(g.idx), "SCALAR", 5125, 34963), material: mat.indice }] });
      json.nodes.push({ name: nome, mesh: json.meshes.length - 1 });
      json.scenes[0].nodes.push(json.nodes.length - 1);
    });
    /* ⚠ as luminárias vão DENTRO do GLB para o Twinmotion (que não roda o roteiro) já abrir com elas. O sol NÃO vai:
       o Twinmotion tem o dele, e os dois juntos estouram a imagem. O roteiro da Unreal apaga estas e cria as próprias. */
    var luzes = (opc && opc.luzes) || [];
    if (luzes.length) {
      extensoes.KHR_lights_punctual = 1;
      json.extensions = { KHR_lights_punctual: { lights: luzes.map(function (l, li) {
        var painel = l.tipo === "painel", area = l.largura * l.profundidade * (l.circular ? Math.PI / 4 : 1);
        var q = paraOnde(l.dir || [0, -1, 0]), nome = "NBLUZ_" + ("00" + (li + 1)).slice(-3);
        var luz = { name: nome, type: l.tipo === "ponto" || l.tipo === "pontual" ? "point" : "spot", color: l.cor,
                    /* o painel está em cd/m²: vezes a área, vira candela (o glTF não tem luz de área) */
                    intensity: Math.round((painel ? l.intensidade * area : l.intensidade) * 10) / 10 };
        if (luz.type === "spot") luz.spot = { innerConeAngle: 0, outerConeAngle: Math.min(Math.PI / 2, (painel ? 160 : l.angulo) / 2 * Math.PI / 180) };
        json.nodes.push({ name: nome, translation: l.pos, rotation: q, extensions: { KHR_lights_punctual: { light: li } } });
        json.scenes[0].nodes.push(json.nodes.length - 1);
        return luz;
      }) } };
    }
    if (imgs.length) { json.images = imgs; json.textures = texs; json.samplers = [{ magFilter: 9729, minFilter: 9987, wrapS: 10497, wrapT: 10497 }]; }
    if (Object.keys(extensoes).length) json.extensionsUsed = Object.keys(extensoes).sort();
    json.buffers.push({ byteLength: tam });

    var cab = utf8(JSON.stringify(json)), jTam = cab.length + (4 - cab.length % 4) % 4;
    var total = 12 + 8 + jTam + 8 + tam, out = new Uint8Array(total), dv = new DataView(out.buffer), p = 0, k;
    dv.setUint32(0, 0x46546C67, true); dv.setUint32(4, 2, true); dv.setUint32(8, total, true);
    dv.setUint32(12, jTam, true); dv.setUint32(16, 0x4E4F534A, true);
    out.set(cab, 20); for (k = cab.length; k < jTam; k++) out[20 + k] = 0x20;
    p = 20 + jTam;
    dv.setUint32(p, tam, true); dv.setUint32(p + 4, 0x004E4942, true); p += 8;
    for (k = 0; k < blocos.length; k++) { out.set(blocos[k], p); p += blocos[k].byteLength; }
    return { bytes: out, json: json, faltaram: faltaram };
  }

  /* ---------------------------------------------------------------- os dados do roteiro */
  function caixaDe(pos) {
    var mn = [Infinity, Infinity, Infinity], mx = [-Infinity, -Infinity, -Infinity], i, c;
    for (i = 0; i < pos.length; i += 3) for (c = 0; c < 3; c++) { if (pos[i + c] < mn[c]) mn[c] = pos[i + c]; if (pos[i + c] > mx[c]) mx[c] = pos[i + c]; }
    return { min: mn, max: mx };
  }
  function r3(v) { return v.map(function (x) { return Math.round(x * 1000) / 1000; }); }

  /* a direção para onde a luminária aponta (a convenção do render: a face −Z girada por rotX e depois rotY; spot traz `dir`) */
  function direcaoLuz(l) {
    if (l.tipo === "painel") {
      var rx = l.rotX == null ? -Math.PI / 2 : l.rotX, ry = l.rotY || 0;
      var y = Math.sin(rx), z = -Math.cos(rx);
      return r3([z * Math.sin(ry), y, z * Math.cos(ry)]);
    }
    return r3(l.dir || [0, -1, 0]);
  }

  /* o giro (quatérnio) que leva o −Z, para onde a luz do glTF aponta, até a direção pedida */
  function paraOnde(d) {
    var n = Math.sqrt(d[0] * d[0] + d[1] * d[1] + d[2] * d[2]) || 1, x = d[0] / n, y = d[1] / n, z = d[2] / n, w = 1 - z;
    if (w < 1e-6) return [0, 1, 0, 0];
    var q = [y, -x, 0, w], m = Math.sqrt(q[0] * q[0] + q[1] * q[1] + q[3] * q[3]);
    return [q[0] / m, q[1] / m, 0, q[3] / m];
  }

  /* a Unreal guarda a cor da luz de 0 a 1: o que passa disso vira intensidade (sem isto o sol quente saía branco) */
  function corELuz(cor, intensidade) {
    var c = cor || [1, 1, 1], m = Math.max(1, c[0], c[1], c[2]);
    return { cor: r3([c[0] / m, c[1] / m, c[2] / m]), intensidade: intensidade * m };
  }

  /* distância (m) do ponto à parede mais próxima; negativa = fora do ambiente */
  function folgaNoAmbiente(P, x, z) {
    var dentro = false, d = Infinity, i, j;
    for (i = 0, j = P.length - 1; i < P.length; j = i++) {
      var a = P[j], b = P[i], ex = b.x - a.x, ez = b.z - a.z, c = ex * ex + ez * ez;
      if ((a.z > z) !== (b.z > z) && x < ex * (z - a.z) / ez + a.x) dentro = !dentro;
      var t = c ? Math.max(0, Math.min(1, ((x - a.x) * ex + (z - a.z) * ez) / c)) : 0;
      d = Math.min(d, Math.sqrt(Math.pow(a.x + t * ex - x, 2) + Math.pow(a.z + t * ez - z, 2)));
    }
    return dentro ? d : -d;
  }

  /* os ambientes do editor ({nome, calc:{contorno:[{x,z}], base}}, coordenadas do BIM) → onde ficar em cada um, na cena:
     térreo primeiro e o maior primeiro (é onde o passeio começa), olhando pelo lado mais comprido */
  function comodosDe(ambientes, origem) {
    var o = origem || [0, 0, 0], l = [];
    (ambientes || []).forEach(function (a) {
      var c = a && a.calc, P = c && c.contorno;
      if (!P || P.length < 3) return;
      var area = 0, x = 0, z = 0, mn = [Infinity, Infinity], mx = [-Infinity, -Infinity], i;
      for (i = 0; i < P.length; i++) {
        var p = P[i], q = P[(i + 1) % P.length], k = p.x * q.z - q.x * p.z;
        area += k; x += (p.x + q.x) * k; z += (p.z + q.z) * k;
        mn[0] = Math.min(mn[0], p.x); mx[0] = Math.max(mx[0], p.x); mn[1] = Math.min(mn[1], p.z); mx[1] = Math.max(mx[1], p.z);
      }
      if (Math.abs(area) < 1.6) return;   /* menor que 0,8 m²: shaft, nicho */
      var cx = x / (3 * area), cz = z / (3 * area);
      /* ⚠ sala em L: o centro da área cai na parede ou no cômodo ao lado, e o passeio COMEÇA ali. Sem 40 cm de folga, vai para o
         ponto mais folgado do ambiente */
      if (folgaNoAmbiente(P, cx, cz) < 0.4) {
        var melhor = -Infinity, gx = cx, gz = cz, u, w;
        for (u = 1; u < 24; u++) for (w = 1; w < 24; w++) {
          var px = mn[0] + (mx[0] - mn[0]) * u / 24, pz = mn[1] + (mx[1] - mn[1]) * w / 24, fg = folgaNoAmbiente(P, px, pz);
          if (fg > melhor + 1e-9) { melhor = fg; gx = px; gz = pz; }
        }
        cx = gx; cz = gz;
      }
      cx -= o[0]; cz -= o[2];
      var yaw = (mx[0] - mn[0]) > (mx[1] - mn[1]) ? -Math.PI / 2 : 0;
      l.push({ nome: String(a.nome || "Ambiente"), x: cx, y: num(c.base, 0) - o[1], z: cz, yaw: yaw, area: Math.abs(area) / 2 });
    });
    l.sort(function (p, q) { return (Math.round(p.y) - Math.round(q.y)) || (q.area - p.area); });
    return l;
  }

  /* comodos: [{nome, x, y, z, yaw}] nas coordenadas da cena (onde o passeio e as câmeras internas ficam) */
  function dadosRoteiro(o) {
    var cena = o.cena, nomes = nomesDos(cena), nos = [], casa = { min: [Infinity, Infinity, Infinity], max: [-Infinity, -Infinity, -Infinity] };
    cena.grupos.forEach(function (g, i) {
      if (g.chao || !g.pos || !g.pos.length) return;
      var cx = caixaDe(g.pos), c;
      if (cx.max[0] - cx.min[0] < 120 && cx.max[2] - cx.min[2] < 120) for (c = 0; c < 3; c++) { casa.min[c] = Math.min(casa.min[c], cx.min[c]); casa.max[c] = Math.max(casa.max[c], cx.max[c]); }
      nos.push({ nome: nomes[i].slice(0, 5), min: r3(cx.min), max: r3(cx.max), n: g.pos.length });
    });
    nos.sort(function (a, b) { return b.n - a.n; });
    nos = nos.slice(0, 24).map(function (n) { return { nome: n.nome, min: n.min, max: n.max }; });
    if (!isFinite(casa.min[0])) casa = { min: [-5, 0, -5], max: [5, 3, 5] };
    /* ⚠ o chão NÃO é o ponto mais baixo do modelo: a fundação desce metros e as câmeras de fachada nasciam enterradas */
    var piso = isFinite(+o.solo) && o.solo !== null ? +o.solo : casa.min[1];
    casa.min[1] = Math.min(Math.max(casa.min[1], piso), casa.max[1]);
    var centro = [(casa.min[0] + casa.max[0]) / 2, casa.min[1], (casa.min[2] + casa.max[2]) / 2];
    var dx = casa.max[0] - casa.min[0], dz = casa.max[2] - casa.min[2], R = Math.max(8, Math.sqrt(dx * dx + dz * dz) * 0.45), alt = casa.max[1] - casa.min[1];
    var cameras = [];
    if (o.camera && o.camera.pos) {
      var q = o.camera.quat, alvo = o.camera.alvo;
      if (!alvo && q) alvo = [o.camera.pos[0] - 2 * (q[0] * q[2] + q[3] * q[1]) * 10, o.camera.pos[1] - 2 * (q[1] * q[2] - q[3] * q[0]) * 10, o.camera.pos[2] - (1 - 2 * (q[0] * q[0] + q[1] * q[1])) * 10];
      if (alvo) cameras.push({ nome: "vista_atual", pos: r3(o.camera.pos), alvo: r3(alvo), fov: num(o.camera.fov, 50) });
    }
    [["fachada_1", 0.75, 1], ["fachada_2", -0.75, -1]].forEach(function (f) {
      cameras.push({ nome: f[0], pos: r3([centro[0] + f[1] * R, casa.min[1] + Math.max(1.7, alt * 0.55), centro[2] + f[2] * R]), alvo: r3([centro[0], casa.min[1] + alt * 0.4, centro[2]]), fov: 45 });
    });
    cameras.push({ nome: "aerea", pos: r3([centro[0] - R, casa.max[1] + R * 0.8, centro[2] + R]), alvo: r3(centro), fov: 45 });
    var comodos = (o.comodos || []).slice(0, 8);
    comodos.forEach(function (c, i) {
      var d = [-Math.sin(c.yaw || 0), 0, -Math.cos(c.yaw || 0)];
      cameras.push({ nome: ("0" + (i + 1)).slice(-2) + "_" + ascii(c.nome), pos: r3([c.x, c.y + 1.5, c.z]), alvo: r3([c.x + d[0] * 3, c.y + 1.3, c.z + d[2] * 3]), fov: 65, interna: true });
    });
    var inicio = comodos.length ? { pos: r3([comodos[0].x, comodos[0].y + 1.0, comodos[0].z]), yaw: comodos[0].yaw || 0 }
      : { pos: r3([centro[0], casa.min[1] + 1.0, casa.max[2] + 3]), yaw: 0 };
    return {
      nome: o.nome || "Projeto", arquivo: o.arquivo || "projeto.glb",
      sol: o.sol ? (function (s) { var k = corELuz(o.sol.cor, o.sol.lux); return { direcao: r3(s.direcao), lux: Math.round(k.intensidade), cor: k.cor }; })(o.sol) : null,
      luzes: (o.luzes || []).filter(function (l) { return l.ligada !== false && l.posicao && l.intensidade > 0; }).map(function (l) {
        var k = corELuz(l.cor, l.intensidade);
        return { tipo: l.tipo, pos: r3(l.posicao), dir: direcaoLuz(l), cor: k.cor, intensidade: Math.round(k.intensidade * 10) / 10,
                 largura: num(l.largura, 0.3), profundidade: num(l.profundidade, l.largura || 0.3), angulo: num(l.angulo, 90), circular: !!l.circular };
      }),
      cameras: cameras, inicio: inicio, nos: nos, casa: { min: r3(casa.min), max: r3(casa.max) },
      imagem: { largura: num(o.largura, 3840), altura: num(o.altura, 2160) }
    };
  }

  /* põe os dados no roteiro. O JSON.stringify de um texto é um texto válido em Python (mesmas fugas) */
  function roteiro(modelo, dados) {
    var marca = '"__DADOS_NATIVBIM__"';
    if (String(modelo).indexOf(marca) < 0) throw new Error("o modelo do roteiro não tem a marca dos dados");
    return String(modelo).split(marca).join(JSON.stringify(JSON.stringify(dados)).replace(/[\u2028\u2029]/g, " "));
  }

  function leiaMe(nome) {
    return [
      "NativBIM — " + (nome || "Projeto") + " na Unreal",
      "",
      "1. Descompacte esta pasta (o projeto.glb e o montar_na_unreal.py ficam juntos).",
      "2. Na Unreal Engine 5, crie um projeto pelo modelo \"First Person\" (é ele que já anda, com colisão).",
      "3. Edit > Plugins: ligue \"Python Editor Script Plugin\" e reinicie.",
      "4. Tools > Execute Python Script > escolha montar_na_unreal.py.",
      "   O roteiro cria o mapa, importa o projeto, acende o sol e as luminárias e grava as imagens em Saved/Screenshots.",
      "5. Play (Alt+P) para andar. W A S D e o mouse.",
      "",
      "Programa para o cliente (Windows):",
      "  Project Settings > Maps & Modes > Game Default Map = o mapa NativBIM;",
      "  Platforms > Windows > Package Project. Envie a pasta gerada compactada.",
      "",
      "Vídeo: Window > Cinematics > Movie Render Queue, com as câmeras NativBIM do mapa.",
      "",
      "No Twinmotion (mais simples, sem o roteiro):",
      "  1. Import > escolha o projeto.glb. Vêm a casa, os materiais e as texturas.",
      "     Na janela de importação, em luzes (Process), deixe All: as luminárias da casa vêm junto.",
      "  2. Ajuste lá só o sol e a hora. Se o vidro vier estranho, aplique um vidro do Twinmotion.",
      "  3. Crie as imagens e o vídeo em Media. Para o cliente passear, use Export > Local Presentation.",
      "",
      "Atenção: o programa gerado leva o projeto inteiro. Envie só a quem pode ver o projeto."
    ].join("\r\n");
  }

  var UnrealExport = {
    ascii: ascii, planoMaterial: planoMaterial, texturasDe: texturasDe, nomesDos: nomesDos, montarGLB: montarGLB,
    direcaoLuz: direcaoLuz, comodosDe: comodosDe, dadosRoteiro: dadosRoteiro, roteiro: roteiro, leiaMe: leiaMe
  };
  global.UnrealExport = UnrealExport;
  if (typeof module !== "undefined" && module.exports) module.exports = UnrealExport;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
