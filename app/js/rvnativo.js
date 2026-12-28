/* =====================================================================
 * rvnativo.js — o MODELO NATIVO que vai no link da RA/RV. Motor puro: sem DOM, sem Store, sem THREE.
 *
 * ⚠ POR QUE (pedido do dono, 26/12/2026): o link levava só o IFC, e a conversão joga fora a textura, a escrita do tubo,
 *   o bloco com alvéolos, o ferro e a peça real da biblioteca — o celular mostrava tubo verde facetado e louça amarela.
 *   Agora vão junto as OPERAÇÕES do modelo (as mesmas que o editor repete para desenhar a cena), e o visor monta tudo
 *   com o mesmo motor do computador. O IFC continua no link como reserva.
 *
 * ⚠ O QUE NUNCA SAI — DINHEIRO E DADO DE PESSOA. O link vai para o cliente final, sem login. Por isso aqui é LISTA BRANCA:
 *   tipo de operação e nome de campo que não estão escritos abaixo NÃO viajam. E há uma segunda tranca: nome de campo que
 *   lembre dinheiro, contrato ou pessoa é recusado mesmo dentro de um mapa livre (parâmetros de família, por exemplo).
 *   `test-rvnativo.js` reprova se qualquer um deles aparecer no JSON.
 * ===================================================================== */
(function (global) {
  "use strict";
  var VERSAO = 1;
  /* teto do pacote dentro de `dados` do link (o servidor aceita 3 MB para todos os dados juntos) */
  var MAX_PACOTE = 2400000;

  function mapaDe(s) { var m = {}; s.split(" ").forEach(function (k) { if (k) m[k] = 1; }); return m; }

  /* as operações que DESENHAM a peça. Ficam de fora: orçar, anotar, tabelas, revisões, ajuste de vista, identificadores de folha. */
  var OPS = mapaDe("criar mover apagar familia instancia volume volBool volEmpurrar volProps cobertura apagarIfc eixo renomear furo ajustar ajustarTipo marcar " +
    "unirGeometria desunirGeometria alternarUniao vinculoPonta vinculoDesatualizar elevar forro fases grupo opcoes topossolido subregiao plataforma divisa " +
    "implantacao compTerreno rotuloCurvas telhado borda fundacao ambiente ajustarAmbiente separador delimitar ambienteRegra trecho peca instAlterar instOpcao " +
    "instPrumada instRef instSistema ligEletrica acessorio armadura graute grupomovel hidNivel metal metalcriar metalLigBiblio metalLigConfig pintar " +
    "removerPintura piscinaDeriv precisao rodape travaAlinhar vinculos dividir dividirFace escala esticar fixar matriz transformar rufo calha condutor platibanda lote");

  /* os campos de desenho: geometria, tipo/família, material, sistema, armadura, níveis, fase */
  var CAMPOS = mapaDe("op id ids tipo tipoId famId caixa b2 rotulo funcao servico kit kitParte kitAss kitTipo amb ambParte ambInfo deFamilia prof x y z x0 y0 z0 x1 y1 z1 cx cy cz a b c d e k t u v i j m n p q s w h H L A E " +
    "dx dy dz bx bz sistema material dn dn2 nome nomeSistema comprimento altura largura espessura profundidade diametro raio secao contorno ponto pontos pos furo furos " +
    "p1 p2 area volume rotX rotY rotZ giro inclinacao inclinacaoMinPct inclinacaoPartidaPct inclinacoes declividade declividadePct declividade_pct caimento " +
    "categoria cat ifc ifcPre forma modo perfil perfilTerca topo base nivel nivelId nivelBase nivelSup deslocBase deslocSuperior deslocTopo deslocNivel deslocNivelEf " +
    "restricaoSuperior alturaNaoConectada elevacao cota cotaTopo cotaTerreno cotaFundo cotaInicial cotaPontaEstacas terreno lado lados face faces linha linhas " +
    "ang angulo eixo dir normal offset sobrepor recuo balanco beiral beirais cumeeira espigao rincao agua aguas nAguas telhado pacote borda tipoBorda tipoForro tipoFundacao tipoParede tipoLaje tipoPiso " +
    "tipoTelhado tipoFrio tipoCaixa tipoComp tipoNomeado tipoDado escopo grupo unidade fechada arco arcos curva vertices aresta arestas camada camadas segs segmentos " +
    "regiao area1 areaFuros perimetro inicio fim ate de motivo aplicacao forroId topoId ambiente ambienteId delimita delimitaAmbiente separador rodape pintar pinturas cor cores " +
    "revests revest juntaCanto juntaIni juntaFim juntaDe linhaLoc virar uniao unir anexarTopo anexarTelhado anexarParedes inverterFaces divFaces fixo fixos travado trava " +
    "estrut rampa escada guarda corte calc medidas blocosPlanta blocos fiada fiadas amarracao graute armadura arm bitola recobrimento " +
    "host inst params campos valores parametros formula valor padrao opcoes campo chave ref novo novoId acessorio peca pecaIni pecaFim paredeId ferramenta " +
    "trecho trechos ramo ramos prumada prumadas shaft bar barParte rede redeParte saidaLivre continua transpLado sec faseCriada faseDemolida demolicao reforma fases lista renomear " +
    "pisoManter opcaoProjeto conjunto acao principal membros dx0 copia novos itens vinculos vinculoSolto solto ponta ligacao ligEletrica condutores luz interruptor tomada " +
    "nichos abertura peitoril partidoIni partidoFim entrada saida bocais modelo variante serie fabricante produto linhaProduto acabamento louca metal " +
    "isolamento sifao grelha tampa prolongador aplicacaoAuto cotaAuto nivelAuto alturaAuto anexarTopoAuto ajuste origem ops " +
    "kg pesoKg massa calcMadeira calcMadeiraV1 wfEspac wfPregoBorda wfOsbE wfCanto apoios apoio espApoio espTerca vao rufoCapa rufoCapaAtivo contraRufo contraRufoAtivo " +
    "contraFeito calhas passantes livre seq ordem faixas largurasCalha folga folgaCalha nEstacas comprimentoEstaca espacamento lastro taxaAco taxaAcoEstaca fck base2 " +
    "alturaBase larguraTopo comprimentoTopo diametroEf estacas receita talude aterro contorno3 passoCurvas curvas cotas divisa sub subregioes plataforma");

  /* mapas em que o NOME do campo é o nome do parâmetro, do lado ou da peça (não dá para listar); a segunda tranca continua valendo */
  var LIVRES = mapaDe("inst params campos valores restricoes renomear demolicao cores pinturas parametrosInst mapa vals porFace faces");

  /* A SEGUNDA TRANCA: dinheiro, contrato e pessoa. Comparada no nome do campo sem acento, minúsculo. */
  var PROIBIDO = /(preco|custo|bdi|venda|lucro|desconto|imposto|cliente|contrat|orcament|orcar|cotac|fornecedor|sinapi|sicro|composic|insumo|servicos|codorc|codigo|quantitativo|telefone|^fone|celular|e_?mail|cpf|cnpj|endereco|^cep$|autor|usuario|responsavel|licenca|senha|token|comentario|observac|^obs|descricao|pedido|^texto|^nota|notas|assinatura|^dono|proprietario|^valor(total|unit|venda|custo|r)|dataurl|^foto|^logo)/;

  function semAcento(s) { return String(s).normalize ? String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "") : String(s); }
  function campoProibido(k) { return PROIBIDO.test(semAcento(k).toLowerCase()); }
  /* texto que carrega dinheiro ou dado de pessoa, ou um arquivo embutido */
  function textoProibido(s) { return /R\$\s*\d/.test(s) || /[^\s@]+@[^\s@]+\.[a-z]{2,}/i.test(s) || /\b\d{3}\.\d{3}\.\d{3}-\d{2}\b/.test(s) || /\b\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}\b/.test(s) || /^data:/i.test(s); }

  /* copia só o que pode sair. `livre` = dentro de um mapa de parâmetros. `cortes` = o que ficou de fora, para o teste e o diagnóstico */
  function limpar(v, livre, cortes, fundo) {
    if (v === null || typeof v === "boolean") return v;
    if (typeof v === "number") return isFinite(v) ? v : null;
    if (typeof v === "string") { if (textoProibido(v)) { cortes.textos = (cortes.textos || 0) + 1; return undefined; } return v.length > 60000 ? undefined : v; }
    if (fundo > 12 || typeof v !== "object") return undefined;
    if (Array.isArray(v)) { var l = []; for (var i = 0; i < v.length; i++) { var x = limpar(v[i], livre, cortes, fundo + 1); l.push(x === undefined ? null : x); } return l; }
    /* {campo: "Preco_unitario", valor: 12}: o nome do dado está no VALOR do irmão */
    if ((typeof v.campo === "string" && campoProibido(v.campo)) || (typeof v.param === "string" && campoProibido(v.param))) { cortes.objetos = (cortes.objetos || 0) + 1; return undefined; }
    var o = {};
    Object.keys(v).forEach(function (k) {
      if (campoProibido(k)) { cortes[k] = (cortes[k] || 0) + 1; return; }
      if (!livre && !CAMPOS[k] && !LIVRES[k] && !/^\d+$/.test(k)) { cortes[k] = (cortes[k] || 0) + 1; return; }
      var w = limpar(v[k], livre || !!LIVRES[k], cortes, fundo + 1);
      if (w !== undefined) o[k] = w;
    });
    return o;
  }

  function opsLimpas(ops, cortes) {
    var out = [];
    (Array.isArray(ops) ? ops : []).forEach(function (o) {
      if (!o || !OPS[o.op]) { if (o && o.op) cortes["op:" + o.op] = (cortes["op:" + o.op] || 0) + 1; return; }
      if (o.op === "lote") {
        var d = opsLimpas(o.ops, cortes);
        /* o recado do lote ("pedido" escrito pela pessoa) e o que guarda cota de desfazer ficam: só as peças viajam */
        if (d.length) { var lt = { op: "lote", id: o.id, ops: d }; if (typeof o.origem === "string") lt.origem = o.origem.slice(0, 20); out.push(lt); }
        return;
      }
      var x = limpar(o, false, cortes, 0);
      if (x) out.push(x);
    });
    return out;
  }

  /* ---------------------------------------------------------------- famílias da empresa (as da biblioteca já estão no visor) */
  var CAMPOS_FAM = mapaDe("id nome categoria hospedagem sistemas tipos parametros abertura solidos conectores partesMoveis geometria cortaPiso faceParede mep mob previa versao unidade");
  /* os ids de texto que aparecem em qualquer ponto das operações: é como a família entra (famId, cuba, torneira, perfil…) */
  function textosDe(v, m, fundo) {
    if (typeof v === "string") { m[v] = 1; return m; }
    if (!v || typeof v !== "object" || fundo > 12) return m;
    Object.keys(v).forEach(function (k) { textosDe(v[k], m, fundo + 1); });
    return m;
  }
  function limparFamilia(f, cortes) {
    var o = {};
    Object.keys(f).forEach(function (k) {
      if (!CAMPOS_FAM[k]) return;
      var w = limpar(f[k], true, cortes, 1);
      if (w !== undefined) o[k] = w;
    });
    /* parâmetro cujo NOME é de dinheiro ou de pessoa sai inteiro */
    if (Array.isArray(o.parametros)) o.parametros = o.parametros.filter(function (p) { return p && typeof p.nome === "string" && !campoProibido(p.nome); });
    return o;
  }
  function familiasUsadas(ops, familias, cortes) {
    var usados = textosDe(ops, {}, 0), out = [], mais = true, feitos = {}, importadas = [];
    var lista = (Array.isArray(familias) ? familias : []).filter(function (f) { return f && typeof f.id === "string"; });
    while (mais) {
      mais = false;
      lista.forEach(function (f) {
        if (feitos[f.id] || !usados[f.id]) return;
        feitos[f.id] = 1; mais = true;
        /* malha importada mora fora da definição (no aparelho): sem ela o visor desenharia um marcador no lugar da peça */
        if (f.importada) { importadas.push(f.nome || f.id); return; }
        var l = limparFamilia(f, cortes); out.push(l); textosDe(l, usados, 0);
      });
    }
    return { lista: out, importadas: importadas };
  }

  var CAMPOS_MAT = ["id", "nome", "classe", "cor", "transparencia", "padraoSup", "corSup", "padraoCorte", "corCorte", "apBase", "apCor", "apRugosidade", "apMetalicidade", "apTransmissao", "apIor", "apClearcoat", "apClearcoatRug", "apRelevo", "apEscala", "massa"];
  function materiaisLimpos(l) {
    return (Array.isArray(l) ? l : []).filter(Boolean).map(function (m) {
      var o = {}; CAMPOS_MAT.forEach(function (k) { var v = m[k]; if (typeof v === "number" && isFinite(v)) o[k] = v; else if (typeof v === "string" && !textoProibido(v)) o[k] = v.slice(0, 80); }); return o;
    });
  }
  function niveisLimpos(l) {
    return (Array.isArray(l) ? l : []).filter(function (n) { return n && n.id != null && isFinite(Number(n.elevacao)); }).map(function (n) { return { id: String(n.id), nome: String(n.nome == null ? "" : n.nome).slice(0, 60), elevacao: Number(n.elevacao) }; });
  }
  var SISTEMAS = ["agua_fria", "agua_quente", "esgoto", "pluvial", "gas", "incendio", "ventilacao", "outros"];
  function coresLimpas(c) { var o = {}; SISTEMAS.forEach(function (k) { if (c && /^#[0-9a-f]{6}$/i.test(c[k])) o[k] = c[k]; }); return o; }

  /* MONTA o pacote. fonte = {ops, familias (as da empresa), niveis, materiais, cores, modeloId}
     → {ok, pacote, cortes, motivo, importadas}. ⚠ Não deu para montar completo e fiel: ok=false e o link segue com o IFC */
  function montar(fonte) {
    fonte = fonte || {};
    var cortes = {}, ops = opsLimpas(fonte.ops, cortes);
    if (!ops.length) return { ok: false, motivo: "sem peça modelada no sistema", cortes: cortes, importadas: [] };
    var fam = familiasUsadas(ops, fonte.familias, cortes);
    if (fam.importadas.length) return { ok: false, motivo: "usa família importada de arquivo (" + fam.importadas.slice(0, 3).join(", ") + ")", cortes: cortes, importadas: fam.importadas };
    var pac = { v: VERSAO, ops: ops, fam: fam.lista, niv: niveisLimpos(fonte.niveis), mat: materiaisLimpos(fonte.materiais), cores: coresLimpas(fonte.cores) };
    if (typeof fonte.modeloId === "string" && fonte.modeloId) pac.modeloId = fonte.modeloId.slice(0, 300);
    var sobra = dinheiro(pac);
    /* ⚠ tranca final: se algo escapou, nada nativo sai */
    if (sobra.length) return { ok: false, motivo: "o modelo tem campo que não pode sair (" + sobra.slice(0, 3).join(", ") + ")", cortes: cortes, importadas: [] };
    return { ok: true, pacote: pac, cortes: cortes, importadas: [] };
  }

  /* os caminhos proibidos que existirem num objeto (usado pelo teste e como tranca final) */
  function dinheiro(obj) {
    var achados = [];
    (function andar(v, caminho) {
      if (typeof v === "string") { if (textoProibido(v)) achados.push(caminho + " (texto)"); return; }
      if (!v || typeof v !== "object") return;
      Object.keys(v).forEach(function (k) {
        if (!Array.isArray(v) && campoProibido(k)) achados.push(caminho + "." + k);
        andar(v[k], caminho + "." + k);
      });
    })(obj, "$");
    return achados;
  }

  function forma(p) { return !!(p && p.v === VERSAO && Array.isArray(p.ops) && p.ops.length && Array.isArray(p.fam) && Array.isArray(p.niv)); }

  /* ---------------------------------------------------------------- transporte: gzip quando o navegador sabe, texto quando é pequeno */
  function b64(bytes) { var s = "", i; for (i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000)); return global.btoa(s); }
  function deB64(t) { var s = global.atob(t), u = new Uint8Array(s.length), i; for (i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; }
  function passar(bytes, Fluxo) {
    var f = new Fluxo("gzip");
    return new global.Response(new global.Blob([bytes]).stream().pipeThrough(f)).arrayBuffer().then(function (ab) { return new Uint8Array(ab); });
  }
  /* cb(campo | null). Pacote pequeno vai aberto (abre em aparelho antigo); grande vai comprimido; grande demais não vai */
  function compactar(pac, cb) {
    var texto = JSON.stringify(pac);
    if (texto.length < 200000 || !global.CompressionStream) { cb(texto.length <= MAX_PACOTE ? { v: VERSAO, pacote: pac, n: texto.length } : null); return; }
    passar(new global.TextEncoder().encode(texto), global.CompressionStream).then(function (z) {
      var t = b64(z); cb(t.length <= MAX_PACOTE ? { v: VERSAO, gz: t, n: texto.length } : null);
    }, function () { cb(null); });
  }
  /* cb(pacote | null, motivo) */
  function abrir(campo, cb) {
    if (!campo || campo.v !== VERSAO) { cb(null, "versão do modelo nativo desconhecida"); return; }
    if (campo.pacote) { cb(forma(campo.pacote) ? campo.pacote : null, forma(campo.pacote) ? "" : "pacote incompleto"); return; }
    if (!campo.gz || !global.DecompressionStream) { cb(null, "este navegador não abre o modelo completo"); return; }
    var z; try { z = deB64(campo.gz); } catch (e) { cb(null, "pacote corrompido"); return; }
    passar(z, global.DecompressionStream).then(function (u) {
      var p = null; try { p = JSON.parse(new global.TextDecoder().decode(u)); } catch (e2) {}
      cb(forma(p) ? p : null, forma(p) ? "" : "pacote corrompido");
    }, function () { cb(null, "pacote corrompido"); });
  }

  var RvNativo = { VERSAO: VERSAO, MAX_PACOTE: MAX_PACOTE, montar: montar, dinheiro: dinheiro, campoProibido: campoProibido, limpar: limpar, forma: forma, compactar: compactar, abrir: abrir };
  global.RvNativo = RvNativo;
  if (typeof module !== "undefined" && module.exports) module.exports = RvNativo;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
