/*RA:a528042d00ccdd6991347404b8ae7afb:34156e85c3d26e73a424840bc5deee4d*/
(function (a) {
"use strict";
var b = "img/texturas/";
var c = {
reboco_rustico_offwhite: { m: 1.0, asp: 1.0, media: [0.844, 0.829, 0.816], fonte: "ambientCG Plaster001", nome: "Reboco rústico", cat: "parede" },
tijolo_macico_colonial_palha: { m: 1.3, asp: 1.0, media: [0.769, 0.728, 0.635], natural: 1, fonte: "ambientCG Bricks053", nome: "Tijolo maciço colonial", cat: "alvenaria" },
pedra_moledo_clara: { m: 1.5, asp: 0.5, media: [0.686, 0.649, 0.513], natural: 1, fonte: "ambientCG Bricks084", nome: "Pedra moledo", cat: "pedra" },
madeira_tabua_vertical_avela: { m: 1.0, asp: 2.0, fibra: "v", media: [0.792, 0.758, 0.623], natural: 1, fonte: "ambientCG WoodSiding009 (girada 90°: tábuas em pé)", nome: "Tábua vertical (avelã)", cat: "madeira" },
madeira_angelim_pedra: { m: 1.0, asp: 1.0, fibra: "v", media: [0.669, 0.470, 0.328], natural: 1, fonte: "ambientCG Wood005", nome: "Madeira (angelim)", cat: "madeira" },
telha_shingle_marrom: { m: 2.4, asp: 1.0, media: [0.241, 0.161, 0.110], natural: 1, fonte: "ambientCG RoofingTiles003 (cor reescalada para o castanho da shingle)", nome: "Telha shingle", cat: "cobertura" },
pvc_amadeirado_caramelo: { m: 1.0, asp: 1.0, fibra: "u", media: [0.671, 0.438, 0.199], natural: 1, fonte: "ambientCG Wood023", nome: "PVC amadeirado", cat: "madeira" },
porcelanato_acetinado_claro: { m: 1.2, asp: 1.0, junta: 1, media: [0.876, 0.798, 0.676], natural: 1, fonte: "ambientCG Travertine009", nome: "Porcelanato acetinado claro", cat: "piso" },
porcelanato_antiderrapante_externo: { m: 1.2, asp: 1.0, junta: 1, media: [0.679, 0.644, 0.546], natural: 1, fonte: "ambientCG PavingStones133", nome: "Piso externo antiderrapante", cat: "piso" },
concreto_natural_greige: { m: 1.5, asp: 1.0, fibra: "v", media: [0.636, 0.596, 0.530], fonte: "ambientCG Concrete048", nome: "Concreto natural", cat: "concreto" },
piso_tijolo_macico: { m: 0.5, asp: 1.0, junta: 1, media: [0.394, 0.342, 0.274], natural: 1, fonte: "PolyHaven brick_floor", nome: "Piso de tijolo", cat: "externo" },
forro_madeira_lambri: { m: 1.8, asp: 1.0, fibra: "u", media: [0.609, 0.483, 0.369], natural: 1, fonte: "ambientCG WoodFloor051", nome: "Forro lambri", cat: "madeira" },
grama: { m: 2.0, asp: 1.0, media: [0.399, 0.518, 0.172], natural: 1, fonte: "ambientCG Grass005", nome: "Grama", cat: "externo" },
cascalho: { m: 1.5, asp: 1.0, media: [0.856, 0.841, 0.811], fonte: "ambientCG Gravel023", nome: "Brita / cascalho", cat: "externo" },
piso_permeavel: { m: 1.92, asp: 1.0, junta: 1, media: [0.407, 0.371, 0.327], natural: 1, fonte: "PolyHaven concrete_pavers", nome: "Piso permeável (concregrama)", cat: "externo" },
metal_preto_fosco: { m: 1.0, asp: 1.0, media: [0.117, 0.134, 0.130], metal: 0.3, fonte: "ambientCG Metal029", nome: "Metal preto fosco", cat: "metal" },
azulejo_porcelanato_bwc: { m: 1.0, asp: 1.0, junta: 1, media: [0.972, 0.972, 0.970], fonte: "ambientCG Tiles107", nome: "Azulejo branco", cat: "piso" },
madeira_deck: { m: 2.4, asp: 1.0, fibra: "u", media: [0.574, 0.508, 0.392], natural: 1, fonte: "ambientCG Planks029S", nome: "Deck de madeira", cat: "madeira" },
bloco_ceramico_furado: { m: 1.2, asp: 1.0, media: [0.675, 0.376, 0.274], natural: 1, fonte: "RA (procedural) — face do bloco 8 furos 9×19×19, junta 1 cm", nome: "Bloco cerâmico (tijolo furado)", cat: "alvenaria", modulo: [0.20, 0.20] },
tijolinho_laranja: { m: 1.1, asp: 1.0, media: [0.701, 0.465, 0.303], natural: 1, fonte: "ambientCG Bricks092", nome: "Tijolinho aparente", cat: "alvenaria" },
bloco_concreto: { m: 1.6, asp: 1.0, media: [0.589, 0.584, 0.568], fonte: "RA (procedural) — face do bloco 14×19×39 (NBR 6136), junta 1 cm", nome: "Bloco de concreto", cat: "alvenaria", modulo: [0.40, 0.20] },
concreto_aparente_formas: { m: 3.6, asp: 1.0, media: [0.630, 0.630, 0.632], fonte: "ambientCG Concrete008", nome: "Concreto aparente (fôrma)", cat: "concreto" },
concreto_liso_claro: { m: 1.1, asp: 0.5, media: [0.723, 0.723, 0.723], fonte: "ambientCG Concrete034", nome: "Concreto liso / pré-moldado", cat: "concreto" },
cimento_queimado: { m: 2.0, asp: 1.0, media: [0.494, 0.514, 0.529], fonte: "ambientCG Concrete016", nome: "Cimento queimado", cat: "concreto" },
pintura_lisa: { m: 1.5, asp: 1.0, media: [0.844, 0.830, 0.818], fonte: "ambientCG Plaster003", nome: "Pintura lisa (na cor do material)", cat: "parede" },
porcelanato_branco_60: { pasta: "azulejo_porcelanato_bwc", m: 4.8, asp: 1.0, junta: 1, media: [0.972, 0.972, 0.970], fonte: "ambientCG Tiles107 (a foto do azulejo a 60 cm por peça)", nome: "Porcelanato branco 60×60", cat: "piso" },
porcelanato_grafite: { m: 3.6, asp: 1.0, junta: 1, media: [0.316, 0.301, 0.287], natural: 1, fonte: "ambientCG Tiles140", nome: "Porcelanato grafite 60×60", cat: "piso" },
pastilha_vidro: { m: 0.3, asp: 1.0, junta: 1, media: [0.822, 0.870, 0.880], natural: 1, fonte: "ambientCG Tiles133A", nome: "Pastilha de vidro", cat: "piso" },
ladrilho_hidraulico: { m: 0.8, asp: 1.0, junta: 1, media: [0.636, 0.512, 0.345], natural: 1, fonte: "ambientCG Tiles131", nome: "Ladrilho hidráulico", cat: "piso" },
pedra_sao_tome: { m: 2.0, asp: 1.0, junta: 1, media: [0.852, 0.708, 0.556], natural: 1, fonte: "ambientCG Tiles143", nome: "Pedra São Tomé", cat: "pedra" },
granito_cinza: { m: 1.0, asp: 1.0, media: [0.632, 0.598, 0.604], natural: 1, fonte: "ambientCG Granite005A", nome: "Granito cinza", cat: "pedra" },
marmore_branco: { m: 1.5, asp: 1.0, fibra: "u", media: [0.678, 0.682, 0.715], natural: 1, fonte: "ambientCG Marble012", nome: "Mármore branco", cat: "pedra" },
pedra_rachao: { m: 2.2, asp: 0.5, media: [0.514, 0.478, 0.351], natural: 1, fonte: "ambientCG Bricks089", nome: "Pedra rachão (muro)", cat: "pedra" },
piso_laminado_claro: { m: 1.9, asp: 1.0, fibra: "v", media: [0.717, 0.532, 0.335], natural: 1, fonte: "ambientCG WoodFloor040", nome: "Piso laminado / assoalho", cat: "madeira" },
taco_espinha: { m: 1.5, asp: 1.0, junta: 1, media: [0.566, 0.444, 0.344], natural: 1, fonte: "ambientCG WoodFloor057", nome: "Taco espinha de peixe", cat: "madeira" },
madeira_escura_imbuia: { m: 0.6, asp: 1.0, fibra: "v", media: [0.353, 0.205, 0.077], natural: 1, fonte: "ambientCG Wood066 (girada 90°: veio em pé)", nome: "Madeira escura (imbuia)", cat: "madeira" },
madeira_clara_freijo: { m: 0.8, asp: 1.0, fibra: "u", media: [0.656, 0.512, 0.393], natural: 1, fonte: "ambientCG Wood094", nome: "Madeira clara (freijó, MDF)", cat: "madeira" },
aluminio_escovado: { m: 1.0, asp: 1.0, fibra: "u", media: [0.573, 0.583, 0.596], metal: 0.85, fonte: "ambientCG Metal009", nome: "Alumínio escovado / inox", cat: "metal" },
telha_ceramica: { m: 2.2, asp: 1.0, media: [0.562, 0.359, 0.265], natural: 1, fonte: "ambientCG RoofingTiles014A", nome: "Telha cerâmica", cat: "cobertura" },
telha_colonial: { m: 1.5, asp: 1.0, media: [0.464, 0.275, 0.184], natural: 1, fonte: "ambientCG RoofingTiles006", nome: "Telha colonial", cat: "cobertura" },
telha_fibrocimento: { m: 1.06, asp: 1.0, media: [0.788, 0.785, 0.785], fonte: "ambientCG CorrugatedSteel003 (onda assada na cor)", nome: "Telha de fibrocimento", cat: "cobertura" },
telha_metalica: { m: 0.76, asp: 1.0, media: [0.585, 0.591, 0.602], metal: 0.6, fonte: "ambientCG CorrugatedSteel005 (onda assada na cor)", nome: "Telha metálica", cat: "cobertura" },
terra: { m: 2.0, asp: 1.0, media: [0.480, 0.381, 0.265], natural: 1, fonte: "ambientCG Ground067", nome: "Terra", cat: "externo" },
areia: { m: 2.0, asp: 1.0, media: [0.708, 0.601, 0.453], natural: 1, fonte: "ambientCG Ground079L", nome: "Areia", cat: "externo" },
asfalto: { m: 2.5, asp: 1.0, media: [0.338, 0.321, 0.281], natural: 1, fonte: "ambientCG Asphalt033", nome: "Asfalto", cat: "externo" },
madeira_carvalho: { m: 1.0, asp: 1.0, fibra: "v", media: [0.633, 0.495, 0.344], natural: 1, fonte: "Poly Haven oak_veneer_01", nome: "Carvalho (folheado, MDF)", cat: "madeira" },
madeira_nogueira: { m: 1.0, asp: 1.0, fibra: "u", media: [0.536, 0.495, 0.448], natural: 1, fonte: "Poly Haven natural_walnut_veneer", nome: "Nogueira (folheado, MDF)", cat: "madeira" },
tecido_linho: { m: 0.4, asp: 1.0, fibra: "u", media: [0.730, 0.730, 0.730], fonte: "ambientCG Fabric036", nome: "Tecido linho", cat: "tecido" },
tecido_trama: { m: 0.4, asp: 1.0, fibra: "u", media: [0.358, 0.356, 0.359], fonte: "ambientCG Fabric030", nome: "Tecido de estofado (trama fechada)", cat: "tecido" },
tecido_veludo: { m: 0.4, asp: 0.9619, media: [0.681, 0.177, 0.279], fonte: "Poly Haven velour_velvet", nome: "Tecido veludo", cat: "tecido" },
couro_liso: { m: 0.5, asp: 1.0, media: [0.101, 0.097, 0.096], natural: 1, fonte: "ambientCG Leather026", nome: "Couro liso (preto)", cat: "tecido" },
couro_marrom: { m: 0.5, asp: 1.0, media: [0.318, 0.178, 0.063], natural: 1, fonte: "Poly Haven brown_leather", nome: "Couro marrom / caramelo", cat: "tecido" },
metal_cobre: { m: 0.5, asp: 1.0, media: [0.796, 0.519, 0.363], natural: 1, metal: 0.9, fonte: "ambientCG Metal047A", nome: "Cobre", cat: "metal" },
metal_latao: { m: 0.5, asp: 1.0, media: [0.952, 0.839, 0.569], natural: 1, metal: 0.9, fonte: "ambientCG Metal042A", nome: "Latão / dourado", cat: "metal" },
granito_preto: { m: 1.0, asp: 1.0, fibra: "u", media: [0.111, 0.110, 0.108], natural: 1, fonte: "ambientCG Marble006", nome: "Granito preto / pedra escura", cat: "pedra" },
tecido_estofado: { m: 0.4, asp: 1.0, fibra: "u", media: [0.730, 0.730, 0.730], fonte: "ambientCG Fabric036", nome: "Tecido de estofado (trama)", cat: "estofado" },
couro_claro: { m: 0.3, asp: 1.0, media: [0.880, 0.784, 0.652], fonte: "ambientCG Leather035D", nome: "Couro", cat: "estofado" },
aco_pintado_liso: { m: 1.0, asp: 1.0, media: [0.500, 0.500, 0.500], fonte: "ambientCG Metal029 (cor levada a cinza-médio)", nome: "Aço pintado (liso)", cat: "metal" },
inox_escovado: { m: 1.0, asp: 1.0, fibra: "u", media: [0.576, 0.582, 0.597], metal: 0.85, fonte: "ambientCG Metal009 (rugosidade reescalada)", nome: "Inox / alumínio escovado (anisotrópico)", cat: "metal" },
rocha_bruta: { m: 0.7, asp: 1.0, media: [0.789, 0.789, 0.789], fonte: "ambientCG Rock042L (cor neutra)", nome: "Rocha bruta (face quebrada)", cat: "pedra" },
rocha_laminada: { m: 1.0, asp: 1.0, media: [0.792, 0.791, 0.788], fonte: "ambientCG Rock024 (cor neutra)", nome: "Rocha laminada (ardósia, filete)", cat: "pedra" },
aco_galvanizado: { m: 1.0, asp: 1.0, media: [0.967, 0.975, 0.971], metal: 0.85, fonte: "ambientCG Metal051A", nome: "Aço galvanizado / alumínio escovado em círculos", cat: "metal" },
plastico_liso_branco: { m: 0.6, asp: 1.0, media: [0.932, 0.916, 0.913], fonte: "ambientCG Plastic013A", nome: "Plástico / PVC / laminado branco", cat: "estofado" },
borracha_preta: { m: 0.75, asp: 1.0, media: [0.166, 0.170, 0.195], fonte: "ambientCG Rubber004", nome: "Borracha", cat: "estofado" },
louca_porcelana: { m: 0.5, asp: 1.0, media: [0.976, 0.976, 0.976], fonte: "ambientCG Porcelain001", nome: "Louça sanitária (porcelana)", cat: "piso" },
casca_arvore: { m: 1.0, asp: 1.0, fibra: "v", media: [0.380, 0.345, 0.266], natural: 1, fonte: "PolyHaven bark_brown_02", nome: "Casca de árvore / tronco", cat: "externo" }
};
var d = [
{ id: "alvenaria", nome: "Alvenaria e tijolo" },
{ id: "concreto", nome: "Concreto e cimento" },
{ id: "parede", nome: "Reboco e pintura" },
{ id: "piso", nome: "Porcelanato, cerâmica e azulejo" },
{ id: "pedra", nome: "Pedra e mármore" },
{ id: "madeira", nome: "Madeira" },
{ id: "tecido", nome: "Tecido e couro" },
{ id: "metal", nome: "Metal e vidro" },
{ id: "estofado", nome: "Tecido, couro, plástico e borracha" },
{ id: "cobertura", nome: "Telhas" },
{ id: "externo", nome: "Terreno e pavimento" }
];
var e = { novosMB: 15, totalMB: 19, mapaKB: 250 };
var f = [
{ re: /vidro|glass|cristal temperado/i, classe: "vidro" },
{ re: /alum[ií]nio|inox/i, classe: "metal" },
{ re: /concregrama|perme[aá]vel|intertravad|paver|bloquete/i, slug: "piso_permeavel" },
{ re: /piso[^|]*tijolo|tijolo[^|]*piso|ladrilho de barro/i, slug: "piso_tijolo_macico" },
{ re: /amadeirad/i, slug: "pvc_amadeirado_caramelo" },
{ re: /deck|assoalho|piso de madeira|taco/i, slug: "madeira_deck" },
{ re: /lambri|forro[^|]*madeira|macho.?f[eê]mea/i, slug: "forro_madeira_lambri" },
{ re: /t[aá]bua|siding|mata.?junta/i, slug: "madeira_tabua_vertical_avela" },
{ re: /madeira|angelim|eucalipto|pinus|cumaru|jatob[aá]|\bip[eê]\b|wood|timber/i, slug: "madeira_angelim_pedra" },
{ re: /tijolo|brick/i, slug: "tijolo_macico_colonial_palha" },
{ re: /pedra|moledo|granito|ard[oó]sia|stone/i, slug: "pedra_moledo_clara" },
{ re: /telha|shingle|roof/i, slug: "telha_shingle_marrom" },
{ re: /antiderrapante|piso externo/i, slug: "porcelanato_antiderrapante_externo" },
{ re: /porcelanato|piso cer[aâ]mico|cer[aâ]mica de piso/i, slug: "porcelanato_acetinado_claro" },
{ re: /azulejo|pastilha|revestimento cer[aâ]mico/i, slug: "azulejo_porcelanato_bwc" },
{ re: /concreto|concrete|cimentado/i, slug: "concreto_natural_greige" },
{ re: /reboco|textura|argamassa|chapisco|embo[cç]o|grafiato|pintura\s+(acr[ií]lica\s+)?externa/i, slug: "reboco_rustico_offwhite" },
{ re: /grama|gramado|grass/i, slug: "grama" },
{ re: /brita|cascalho|pedrisco|gravel/i, slug: "cascalho" },
{ re: /ferro|\ba[cç]o\b|met[aá]lic|metal|steel/i, slug: "metal_preto_fosco" }
];
var g = { "á": "a", "à": "a", "â": "a", "ã": "a", "ä": "a", "é": "e", "ê": "e", "è": "e", "ë": "e", "í": "i", "ì": "i", "î": "i", "ï": "i",
"ó": "o", "ò": "o", "ô": "o", "õ": "o", "ö": "o", "ú": "u", "ù": "u", "û": "u", "ü": "u", "ç": "c", "ñ": "n" };
function h(J) {
return String(J == null ? "" : J).toLowerCase().replace(/[áàâãäéêèëíìîïóòôõöúùûüçñ]/g, function (K) { return g[K] || K; })
.replace(/[_\-\/]+/g, " ").replace(/\s+/g, " ").trim();
}
var i = [
{ re: /pastilha|glass mosaic|mosaico de vidro/, slug: "pastilha_vidro" },
{ re: /espelho|mirror/, classe: "metal" },
{ re: /vidro|glass|cristal|policarbonato/, classe: "vidro" },
{ re: /veludo|velvet|velour/, slug: "tecido_veludo" },
{ re: /\blinho|linen/, slug: "tecido_linho" },
{ re: /tecido|fabric|textile|estofad|upholster|boucle|chenille|\bcloth\b/, slug: "tecido_trama" },
{ re: /couro.{0,12}(marrom|caramelo|conhaque|tabaco|castanho)|(marrom|caramelo|brown|tan).{0,8}(couro|leather)/, slug: "couro_marrom" },
{ re: /couro|leather|courino|corino|\bskai\b/, slug: "couro_liso" },
{ re: /shingle/, slug: "telha_shingle_marrom" },
{ re: /telha.{0,30}(metal|aco|galvaniz|zinc|termoacust|sanduiche|trapez)|metal(lic)? roof|steel roof|termoacustic/, slug: "telha_metalica" },
{ re: /fibrocimento|fibro cimento|fib(er|re) ?cement|eternit|cimento amianto|telha ondulada/, slug: "telha_fibrocimento" },
{ re: /telha.{0,20}(colonial|capa|canal|romana|portuguesa|plan\b)|capa e canal|spanish tile|mission tile/, slug: "telha_colonial" },
{ re: /telha|roof ?til|clay roof|roofing/, slug: "telha_ceramica" },
{ re: /concregrama|permeavel|intertravad|paver|bloquete/, slug: "piso_permeavel" },
{ re: /piso.{0,20}tijolo|tijolo.{0,20}piso|ladrilho de barro|lajota/, slug: "piso_tijolo_macico" },
{ re: /ladrilho hidraulic|piso hidraulic|encaustic|cement tile/, slug: "ladrilho_hidraulico" },
{ re: /antiderrapante|piso externo|exterior floor/, slug: "porcelanato_antiderrapante_externo" },
{ re: /sao tome|miracema|pedra mineira|quartzito|pedra goia|arenito|sandstone|flagstone/, slug: "pedra_sao_tome" },
{ re: /rachao|pedra de mao|arrimo de pedra|alvenaria de pedra|muro de pedra|gabiao|rubble|fieldstone|stone wall/, slug: "pedra_rachao" },
{ re: /granito.{0,15}(preto|negro|black|escuro)|(preto|negro|black).{0,10}(granito|granite)|(marmore|marble).{0,10}(preto|negro|black|nero)|(preto|negro|black).{0,10}(marmore|marble)/, slug: "granito_preto" },
{ re: /granito|granite/, slug: "granito_cinza" },
{ re: /marmore|marble|travertin|quartzo|quartz\b/, slug: "marmore_branco" },
{ re: /ardosia|slate/, slug: "porcelanato_grafite" },
{ re: /porcelanato.{0,30}(grafite|preto|cinza escuro|chumbo|black|dark|antracite|anthracite)|(grafite|preto|chumbo).{0,20}porcelanato/, slug: "porcelanato_grafite" },
{ re: /porcelanato.{0,30}(branco|white|polido)|(branco|white).{0,20}porcelan/, slug: "porcelanato_branco_60" },
{ re: /azulejo|revestimento ceramic|wall til|subway/, slug: "azulejo_porcelanato_bwc" },
{ re: /porcelanato|porcelain|piso ceramic|ceramica\b|ceramic til|floor til|\btiles?\b/, slug: "porcelanato_acetinado_claro" },
{ re: /pintura|pintad|\btinta\b|painted|\bpaint\b|latex|gesso|drywall|gypsum|plasterboard|massa corrida|emassad/, slug: "pintura_lisa" },
{ re: /\b(mdf|mdp|laca|lacad[oa]|melamin\w*)\b.{0,15}\b(branc[oa]|off white|grafite|preto|preta|verde|azul|cinza|black|white|gray|grey)\b|metal.{0,8}\b(branco|white|off white)\b/, slug: "pintura_lisa" },
{ re: /reboco|rebocad|emboco|argamassa|chapisco|grafiato|textura|plaster|stucco|\brender\b/, slug: "reboco_rustico_offwhite" },
{ re: /(nogueira|escura) \(esquadria/, slug: "madeira_escura_imbuia" }, { re: /(clara|freijo) \(esquadria/, slug: "madeira_carvalho" },
{ re: /amadeirad/, slug: "pvc_amadeirado_caramelo" },
{ re: /\btaco|parquet|espinha|herringbone|chevron/, slug: "taco_espinha" },
{ re: /laminado|assoalho|vinilico|wood ?floor|flooring|piso de madeira|floorboard/, slug: "piso_laminado_claro" },
{ re: /\bdeck/, slug: "madeira_deck" },
{ re: /lambri|forro.{0,20}madeira|macho ?femea/, slug: "forro_madeira_lambri" },
{ re: /tabua|siding|mata ?junta|ripad/, slug: "madeira_tabua_vertical_avela" },
{ re: /nogueira|walnut/, slug: "madeira_nogueira" },
{ re: /\bmdf\b.{0,12}(carvalho|oak)|(carvalho|oak).{0,12}(folhead|veneer)|folhead.{0,12}(carvalho|oak)/, slug: "madeira_carvalho" },
{ re: /imbuia|mogno|\bipe\b|cumaru|jatoba|tabaco|nogueira|walnut|mahogany|dark wood|madeira escura|wenge|cerejeira|cherry/, slug: "madeira_escura_imbuia" },
{ re: /madeira pinus|pranchao|madeira eucalipto|calco de madeira/, slug: "madeira_angelim_pedra" },
{ re: /freijo|carvalho|\boak\b|marfim|madeira clara|light wood|\bmdf\b|compensado|plywood|\bosb\b|birch|maple|betula|pinus|\bpine\b/, slug: "madeira_clara_freijo" },
{ re: /madeira|angelim|eucalipto|\bwood|timber/, slug: "madeira_angelim_pedra" },
{ re: /bloco.{0,15}concreto|concrete block|\bcmu\b|cinder ?block|bloco estrutural|blocket/, slug: "bloco_concreto" },
{ re: /tijolo macico|tijolo colonial|demolicao|tijolo de barro|adobe/, slug: "tijolo_macico_colonial_palha" },
{ re: /tijolinho|tijolo aparente|tijolo a vista|brick veneer|face brick|brick slip|\bbrick/, slug: "tijolinho_laranja" },
{ re: /bloco ceramic|tijolo furado|tijolo baiano|\d furos|ceramic block|clay block|hollow (clay )?brick|tijolo ceramic|alvenaria|masonry|vedacao|tijolo/, slug: "bloco_ceramico_furado" },
{ re: /concreto aparente|exposed concrete|fair ?faced|architectural concrete|board ?formed/, slug: "concreto_aparente_formas" },
{ re: /cimento queimado|polished concrete|cimentad|contrapiso|screed/, slug: "cimento_queimado" },
{ re: /pre ?moldad|pre ?fabricad|precast|concreto liso/, slug: "concreto_liso_claro" },
{ re: /concreto|concrete|cimento|\bfck|\bc[2-5][05]\b/, slug: "concreto_natural_greige" },
{ re: /grama|gramado|\bgrass|\blawn|relva/, slug: "grama" },
{ re: /asfalt|asphalt|cbuq|bitum|tarmac/, slug: "asfalto" },
{ re: /\bareia|\bsand\b/, slug: "areia" },
{ re: /brita|cascalho|pedrisco|gravel|seixo|pebble/, slug: "cascalho" },
{ re: /\bterra\b|\bsolo\b|\bsoil|\bearth\b|\bdirt\b|aterro|terreno/, slug: "terra" },
{ re: /\bcobre\b|copper/, slug: "metal_cobre" },
{ re: /latao|dourad|\bbrass\b|\bgold\b|golden/, slug: "metal_latao" },
{ re: /cromad|chrome|chromium/, slug: "aluminio_escovado" },
{ re: /alumini|aluminum|inox|stainless|anodiz/, slug: "aluminio_escovado" },
{ re: /ferro|\baco\b|metalic|metal|steel|galvaniz|chapa/, slug: "metal_preto_fosco" },
{ re: /pedra|stone|moledo|rocha|\brock/, slug: "pedra_moledo_clara" }
];
function j(J) {
var K = h(J);
if (!K) return null;
for (var L = 0; L < i.length; L++) {
var M = i[L].re.exec(K);
if (M) return { slug: i[L].slug || "", classe: i[L].classe || "", termo: M[0], regra: L };
}
return null;
}
function k(J) { return h(J); }
function l(J) { var K = +J; return isFinite(K) ? K : 0; }
function m(J) { return String(J == null ? "" : J).trim(); }
function n(J, K, L) { return J < K ? K : (J > L ? L : J); }
function o(J) { return Object.prototype.hasOwnProperty.call(c, m(J)); }
function p(J, K) {
K = K || {};
var L = Array.isArray(J) ? J : [];
var M = { slug: "", escala: 0, asp: 1, fonte: "", classe: "", material: "" };
var N = K.alfa == null ? 1 : l(K.alfa);
var O, P, Q;
var R = K.trocas;
if (R && typeof R === "object") {
for (O = 0; O < L.length; O++) {
Q = m((L[O] || {}).n);
var S = Q ? R[k(Q)] : null;
if (!S) continue;
if (S === "#cor") return { slug: "", escala: 0, asp: 1, fonte: "troca", classe: "", material: Q };
if (S === "#vidro") return { slug: "", escala: 0, asp: 1, fonte: "troca", classe: "vidro", material: Q };
if (!o(S)) continue;
if (N < 0.95) return M;
return { slug: S, escala: c[S].m, asp: c[S].asp || 1, fonte: "troca", classe: "", material: Q };
}
}
for (O = 0; O < L.length; O++) {
P = L[O] || {};
if (P.tx && o(P.tx)) {
if (N < 0.95) return M;
var T = l(P.esc);
return { slug: m(P.tx), escala: (T > 0.01 && T < 100) ? T : c[m(P.tx)].m, asp: c[m(P.tx)].asp || 1,
fonte: "propriedade", classe: "", material: m(P.n) };
}
}
if (K.dic === "v2") {
for (O = 0; O < L.length; O++) {
Q = m((L[O] || {}).n);
var U = Q ? j(Q) : null;
if (!U) continue;
if (U.classe) return { slug: "", escala: 0, asp: 1, fonte: "palavra", classe: U.classe, material: Q, termo: U.termo };
if (N < 0.95) return M;
return { slug: U.slug, escala: c[U.slug].m, asp: c[U.slug].asp || 1, fonte: "palavra", classe: "", material: Q, termo: U.termo };
}
return M;
}
for (O = 0; O < L.length; O++) {
Q = m((L[O] || {}).n);
if (!Q) continue;
for (var V = 0; V < f.length; V++) {
if (!f[V].re.test(Q)) continue;
if (f[V].classe) return { slug: "", escala: 0, asp: 1, fonte: "palavra", classe: f[V].classe, material: Q };
if (N < 0.95) return M;
var W = f[V].slug;
return { slug: W, escala: c[W].m, asp: c[W].asp || 1, fonte: "palavra", classe: "", material: Q };
}
}
return M;
}
function q(J) {
if (!J) return "";
if (J.slug) return J.slug + "@" + l(J.escala).toFixed(3);
return J.classe ? ("#" + J.classe) : "";
}
function r(J) { J = n(l(J), 0, 1); return J <= 0.04045 ? J / 12.92 : Math.pow((J + 0.055) / 1.055, 2.4); }
function s(J) { var K = Math.max(J[0], J[1], J[2]), L = Math.min(J[0], J[1], J[2]); return K > 0.001 ? (K - L) / K : 0; }
function t(J, K) {
var L = c[m(K)];
if (!L || !J) return [1, 1, 1];
var M = [l(J[0]), l(J[1]), l(J[2])];
if (L.natural && s(M) < 0.1) return [1, 1, 1];
var N = [];
for (var O = 0; O < 3; O++) N.push(n(r(M[O]) / Math.max(r(L.media[O]), 0.002), 0.2, 5));
return N;
}
function u(J, K, L, M, N, O, P, Q, R, S) {
var T = P > 0 ? P : 1, U = T * (Q > 0 ? Q : 1);
var V = Math.sqrt(M * M + O * O), W, X, Y, Z, _;
if (V < 0.05) {
W = 1; X = 0; Y = 0; Z = 0; _ = N >= 0 ? -1 : 1;
} else {
W = O / V; X = -M / V;
Y = N * X; Z = O * W - M * X; _ = -N * W;
}
R[S] = (J * W + L * X) / T;
R[S + 1] = (J * Y + K * Z + L * _) / U;
return R;
}
function v(J, K, L, M, N, O, P, Q) {
var R = (J.length / 3) | 0, S = (Q | 0) * 2;
var T = P || new Float32Array(R * 2);
var U = O || [0, 0, 0], V = L || [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
for (var W = 0; W < R; W++) {
var X = J[W * 3], Y = J[W * 3 + 1], Z = J[W * 3 + 2];
var _ = V[3] * X + V[7] * Y + V[11] * Z + V[15]; if (!_) _ = 1;
var $ = (V[0] * X + V[4] * Y + V[8] * Z + V[12]) / _ - U[0];
var aa = (V[1] * X + V[5] * Y + V[9] * Z + V[13]) / _ - U[1];
var ba = (V[2] * X + V[6] * Y + V[10] * Z + V[14]) / _ - U[2];
var ca = K ? K[W * 3] : 0, da = K ? K[W * 3 + 1] : 1, ea = K ? K[W * 3 + 2] : 0;
var fa = V[0] * ca + V[4] * da + V[8] * ea, ga = V[1] * ca + V[5] * da + V[9] * ea, ha = V[2] * ca + V[6] * da + V[10] * ea;
var ia = Math.sqrt(fa * fa + ga * ga + ha * ha); if (ia > 1e-12) { fa /= ia; ga /= ia; ha /= ia; }
u($, aa, ba, fa, ga, ha, M, N, T, S + W * 2);
}
return T;
}
function w(J) {
var K = 0, L = 0, M = 0, N = 0;
for (var O = 0; O < (J || []).length; O++) {
var P = J[O]; if (!P || P.length < 16) continue;
K += l(P[12]); L += l(P[13]); M += l(P[14]); N++;
}
if (!N) return [0, 0, 0];
return [Math.round(K / N), Math.round(L / N), Math.round(M / N)];
}
function x(J) {
J = J || {};
var K = l(J.memoria);
if (K && K < 4) return true;
if (J.toque && l(J.telaMax) && l(J.telaMax) < 1000) return true;
return false;
}
function y(J) {
J = J || {};
if (J.frota === false) return { ligado: false, motivo: "desligado para todas as instalações" };
if (J.pref === "1") return { ligado: true, motivo: "ligado por você neste aparelho" };
if (J.pref === "0") return { ligado: false, motivo: "desligado por você neste aparelho" };
if (x(J.aparelho)) return { ligado: false, motivo: "aparelho com pouca memória: ligue na fita se quiser" };
if (J.temPropriedade) return { ligado: true, motivo: "o modelo traz as texturas dos materiais" };
return { ligado: false, motivo: "o modelo não traz textura: ligue na fita para adivinhar pelo nome do material" };
}
function z(J, K) {
var L = m(J);
if (!o(L)) return null;
var M = b + (c[L].pasta || L) + "/";
return K ? { cor: M + "cor.jpg" } : { cor: M + "cor.jpg", normal: M + "normal.jpg", rugosidade: M + "rugosidade.jpg" };
}
function A() {
var J = [{ id: "", nome: "Sem textura", itens: [{ slug: "#cor", nome: "Só a cor do material" }] }];
d.forEach(function (K) {
var L = Object.keys(c).filter(function (M) { return c[M].cat === K.id; })
.map(function (M) { return { slug: M, nome: c[M].nome || M }; })
.sort(function (M, N) { return M.nome < N.nome ? -1 : (M.nome > N.nome ? 1 : 0); });
if (K.id === "metal") L.push({ slug: "#vidro", nome: "Vidro (transparente, sem textura)" });
if (L.length) J.push({ id: K.id, nome: K.nome, itens: L });
});
return J;
}
function B(J) {
if (J === "#cor") return "Só a cor do material";
if (J === "#vidro") return "Vidro";
return o(J) ? (c[J].nome || J) : "";
}
function C(J) {
var K = {};
if (!J || typeof J !== "object") return K;
Object.keys(J).forEach(function (L) {
var M = h(L), N = m(J[L]);
if (!M || M.length > 200) return;
if (N === "#cor" || N === "#vidro" || o(N)) K[M] = N;
});
return K;
}
function D(J) {
var K = Array.isArray(J) ? J : [];
for (var L = 0; L < K.length; L++) { var M = m((K[L] || {}).n); if (M) return M; }
return "";
}
var E = ["linha", "sombreado", "textura", "realista"];
var F = { linha: "Linha oculta", sombreado: "Sombreado", textura: "Textura", realista: "Realista" };
function G(J) { return E.indexOf(m(J)) >= 0; }
function H(J) {
var K = G(J) ? m(J) : "sombreado";
var L = { estilo: K, nome: F[K], texturas: false, pbr: false, arestas: false, fundoBranco: false, luzNeutra: false, semTom: false,
facesClaras: false, sombras: false, env: null };
if (K === "linha") { L.arestas = true; L.fundoBranco = true; L.luzNeutra = true; L.semTom = true; L.facesClaras = true; }
else if (K === "textura") { L.texturas = true; L.env = 0.55; }
else if (K === "realista") { L.texturas = true; L.pbr = true; L.sombras = true; L.env = 1.0; }
return L;
}
var I = {
PASTA: b,
BIB: c,
REGRAS: f,
existe: o,
escolher: p,
chave: q,
tinta: t,
uvPlanar: u,
uvDeMalha: v,
ancoraDe: w,
aparelhoFraco: x,
padrao: y,
arquivos: z,
CATEGORIAS: d,
TETO: e,
DIC: i,
ESTILOS: E,
normalizar: h,
casar: j,
chaveMaterial: k,
catalogo: A,
nomeDe: B,
limparTrocas: C,
materialPrincipal: D,
estiloValido: G,
planoEstilo: H,
_lin: r
};
a.BimTextura = I;
if (typeof module !== "undefined" && module.exports) module.exports = I;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
