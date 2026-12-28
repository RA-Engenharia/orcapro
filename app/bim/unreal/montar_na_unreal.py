# -*- coding: utf-8 -*-
# =====================================================================
# montar_na_unreal.py - monta, dentro da Unreal Engine 5, o projeto que o
# NativBIM exportou (projeto.glb na MESMA pasta deste arquivo).
#
# Como usar: projeto criado pelo modelo "First Person", plugin "Python
# Editor Script Plugin" ligado, Tools > Execute Python Script.
#
# O que faz: mapa novo (nunca apaga um mapa seu), importa o GLB, sol, ceu,
# nuvens, Lumen, luminarias do projeto, colisao pela propria malha, ponto de
# partida do passeio, cameras e imagens em Saved/Screenshots.
#
# AVISO: a linha DADOS abaixo e preenchida pelo programa na exportacao.
# =====================================================================
import json
import math
import os

import unreal

DADOS = json.loads("__DADOS_NATIVBIM__")

PASTA = os.path.dirname(os.path.abspath(globals().get("__file__", "montar_na_unreal.py")))
DESTINO = "/Game/NativBIM"


def log(texto):
    unreal.log("[NativBIM] " + texto)


def avisar(texto):
    unreal.log_warning("[NativBIM] " + texto)


def definir(objeto, nome, valor):
    # Um nome de propriedade que mude entre versoes da Unreal nao pode parar a montagem.
    try:
        objeto.set_editor_property(nome, valor)
        return True
    except Exception as erro:  # noqa: BLE001
        avisar("nao consegui ajustar %s: %s" % (nome, erro))
        return False


def atores():
    return unreal.get_editor_subsystem(unreal.EditorActorSubsystem).get_all_level_actors()


def criar(classe, local, giro=None, nome=None):
    sub = unreal.get_editor_subsystem(unreal.EditorActorSubsystem)
    ator = sub.spawn_actor_from_class(classe, local, giro if giro is not None else unreal.Rotator())
    if ator is not None and nome:
        ator.set_actor_label(nome)
    return ator


def novo_mapa():
    niveis = unreal.get_editor_subsystem(unreal.LevelEditorSubsystem)
    caminho = DESTINO + "/Mapa_NativBIM"
    n = 1
    while unreal.EditorAssetLibrary.does_asset_exist(caminho):
        n += 1
        caminho = DESTINO + "/Mapa_NativBIM_%d" % n
    if not niveis.new_level(caminho):
        raise RuntimeError("A Unreal nao criou o mapa " + caminho)
    return caminho


def importar_glb(pasta_destino):
    arquivo = os.path.join(PASTA, DADOS["arquivo"])
    if not os.path.isfile(arquivo):
        raise RuntimeError("Nao achei %s. Descompacte o pacote inteiro numa pasta." % arquivo)
    fonte = unreal.InterchangeManager.create_source_data(arquivo)
    parametros = unreal.ImportAssetParameters()
    definir(parametros, "is_automated", True)
    antes = set(a.get_path_name() for a in atores())
    gestor = unreal.InterchangeManager.get_interchange_manager_scripted()
    if not gestor.import_scene(pasta_destino, fonte, parametros):
        raise RuntimeError("A Unreal nao conseguiu importar o GLB (veja o Output Log).")
    novos = [a for a in atores() if a.get_path_name() not in antes]
    if not novos:
        raise RuntimeError("O GLB foi lido, mas nenhuma peca entrou no mapa.")
    # O GLB leva as luminarias para o Twinmotion (nomes NBLUZ); aqui o roteiro cria as dele, e sem apagar ficaria em dobro
    sub = unreal.get_editor_subsystem(unreal.EditorActorSubsystem)
    for a in list(novos):
        if a.get_actor_label().startswith("NBLUZ"):
            sub.destroy_actor(a)
            novos.remove(a)
    return novos


# ---------------------------------------------------------------- eixos
def conversao(troca, sx, sy):
    # cena (metros, Y para cima) -> Unreal (centimetros, Z para cima)
    def f(p):
        u, v = (p[2], p[0]) if troca else (p[0], p[2])
        return (sx * u * 100.0, sy * v * 100.0, p[1] * 100.0)
    return f


def descobrir_eixos(pecas):
    # Mede onde as pecas importadas cairam e escolhe a conversao que explica isso.
    achadas = {}
    for ator in pecas:
        nome = ator.get_actor_label()[:5]
        if nome.startswith("NB"):
            origem, meia = ator.get_actor_bounds(False)
            achadas[nome] = ((origem.x, origem.y, origem.z), (meia.x, meia.y, meia.z))
    melhor = None
    for troca in (False, True):
        for sx in (1, -1):
            for sy in (1, -1):
                f = conversao(troca, sx, sy)
                erro, n = 0.0, 0
                for no in DADOS["nos"]:
                    if no["nome"] not in achadas:
                        continue
                    a, b = f(no["min"]), f(no["max"])
                    centro = [(a[i] + b[i]) / 2.0 for i in range(3)]
                    meia = [abs(a[i] - b[i]) / 2.0 for i in range(3)]
                    real, rmeia = achadas[no["nome"]]
                    erro += sum(abs(centro[i] - real[i]) + abs(meia[i] - rmeia[i]) for i in range(3))
                    n += 1
                if n and (melhor is None or erro / n < melhor[0]):
                    melhor = (erro / n, f, n)
    if melhor is None:
        avisar("nao reconheci as pecas pelo nome; usando o padrao da Unreal para glTF (x, z, y)")
        return conversao(False, 1, 1)
    if melhor[0] > 60.0:
        avisar("os eixos podem estar errados (desvio medio de %.0f cm): confira o sol e as cameras" % melhor[0])
    else:
        log("eixos conferidos em %d pecas (desvio medio %.1f cm)" % (melhor[2], melhor[0]))
    return melhor[1]


def vetor(f, p):
    x, y, z = f(p)
    return unreal.Vector(x, y, z)


def olhar(de, para):
    return unreal.MathLibrary.find_look_at_rotation(de, para)


def rumo(f, direcao):
    return olhar(unreal.Vector(0.0, 0.0, 0.0), vetor(f, direcao))


def cor(c):
    return unreal.LinearColor(c[0], c[1], c[2], 1.0)


# ---------------------------------------------------------------- cena
def movel(componente):
    componente.set_mobility(unreal.ComponentMobility.MOVABLE)


def colisao(pecas):
    n = 0
    for ator in pecas:
        componente = ator.get_component_by_class(unreal.StaticMeshComponent)
        if componente is None:
            continue
        malha = componente.get_editor_property("static_mesh")
        if malha is None:
            continue
        corpo = malha.get_editor_property("body_setup")
        if corpo is not None and definir(corpo, "collision_trace_flag", unreal.CollisionTraceFlag.CTF_USE_COMPLEX_AS_SIMPLE):
            unreal.EditorAssetLibrary.save_loaded_asset(malha)
            n += 1
    log("colisao ligada em %d pecas" % n)


def ceu_e_sol(f):
    sol = DADOS.get("sol")
    if sol:
        para_o_sol = sol["direcao"]
        luz = criar(unreal.DirectionalLight, unreal.Vector(0.0, 0.0, 2000.0), rumo(f, [-v for v in para_o_sol]), "NativBIM_Sol")
        c = luz.get_component_by_class(unreal.DirectionalLightComponent)
        movel(c)
        definir(c, "intensity", float(sol["lux"]))
        definir(c, "atmosphere_sun_light", True)
        c.set_light_color(cor(sol["cor"]), True)
    criar(unreal.SkyAtmosphere, unreal.Vector(0.0, 0.0, 0.0), nome="NativBIM_Atmosfera")
    criar(unreal.VolumetricCloud, unreal.Vector(0.0, 0.0, 0.0), nome="NativBIM_Nuvens")
    ceu = criar(unreal.SkyLight, unreal.Vector(0.0, 0.0, 1500.0), nome="NativBIM_Ceu")
    c = ceu.get_component_by_class(unreal.SkyLightComponent)
    movel(c)
    definir(c, "real_time_capture", True)
    neblina = criar(unreal.ExponentialHeightFog, unreal.Vector(0.0, 0.0, 0.0), nome="NativBIM_Neblina")
    definir(neblina.get_component_by_class(unreal.ExponentialHeightFogComponent), "fog_density", 0.005)


def pos_processo():
    volume = criar(unreal.PostProcessVolume, unreal.Vector(0.0, 0.0, 0.0), nome="NativBIM_Imagem")
    definir(volume, "unbound", True)
    ajustes = volume.get_editor_property("settings")
    for nome, valor in (
        ("override_dynamic_global_illumination_method", True),
        ("dynamic_global_illumination_method", unreal.DynamicGlobalIlluminationMethod.LUMEN),
        ("override_reflection_method", True),
        ("reflection_method", unreal.ReflectionMethod.LUMEN),
    ):
        definir(ajustes, nome, valor)
    definir(volume, "settings", ajustes)


def luminarias(f):
    n = 0
    for i, l in enumerate(DADOS["luzes"]):
        classe, componente = {
            "painel": (unreal.RectLight, unreal.RectLightComponent),
            "spot": (unreal.SpotLight, unreal.SpotLightComponent),
        }.get(l["tipo"], (unreal.PointLight, unreal.PointLightComponent))
        ator = criar(classe, vetor(f, l["pos"]), rumo(f, l["dir"]), "NativBIM_Luz_%03d" % (i + 1))
        if ator is None:
            continue
        c = ator.get_component_by_class(componente)
        movel(c)
        definir(c, "intensity_units", unreal.LightUnits.CANDELAS)
        intensidade = float(l["intensidade"])
        if l["tipo"] == "painel":
            # o programa guarda o painel em cd/m2: vezes a area, vira candela
            area = l["largura"] * l["profundidade"] * (math.pi / 4.0 if l["circular"] else 1.0)
            intensidade = intensidade * area
            definir(c, "source_width", l["largura"] * 100.0)
            definir(c, "source_height", l["profundidade"] * 100.0)
        if l["tipo"] == "spot":
            definir(c, "outer_cone_angle", l["angulo"] / 2.0)
        definir(c, "intensity", intensidade)
        definir(c, "attenuation_radius", 1200.0)
        c.set_light_color(cor(l["cor"]), True)
        n += 1
    log("%d luminarias do projeto acesas" % n)


def passeio(f):
    ini = DADOS["inicio"]
    frente = [-math.sin(ini["yaw"]), 0.0, -math.cos(ini["yaw"])]
    giro = rumo(f, frente)
    criar(unreal.PlayerStart, vetor(f, ini["pos"]), giro, "NativBIM_Inicio")


def cameras(f):
    largura, altura = DADOS["imagem"]["largura"], DADOS["imagem"]["altura"]
    criadas = []
    for c in DADOS["cameras"]:
        de = vetor(f, c["pos"])
        ator = criar(unreal.CameraActor, de, olhar(de, vetor(f, c["alvo"])), "NativBIM_" + c["nome"])
        if ator is None:
            continue
        lente = ator.get_component_by_class(unreal.CameraComponent)
        horizontal = 2.0 * math.degrees(math.atan(math.tan(math.radians(c["fov"]) / 2.0) * largura / float(altura)))
        definir(lente, "field_of_view", min(horizontal, 110.0))
        definir(lente, "aspect_ratio", largura / float(altura))
        criadas.append((c["nome"], ator))
    return criadas


def tirar_imagens(lista):
    # Uma imagem por vez: a Unreal so grava a ultima se pedirmos todas no mesmo quadro.
    largura, altura = DADOS["imagem"]["largura"], DADOS["imagem"]["altura"]
    fila = list(lista)
    estado = {"espera": 240, "tarefa": None, "gancho": None}

    def tique(_delta):
        if estado["espera"] > 0:
            estado["espera"] -= 1
            return
        if estado["tarefa"] is not None and not estado["tarefa"].is_task_done():
            return
        if not fila:
            unreal.unregister_slate_post_tick_callback(estado["gancho"])
            log("imagens gravadas em " + unreal.Paths.screen_shot_dir())
            return
        nome, camera = fila.pop(0)
        estado["tarefa"] = unreal.AutomationLibrary.take_high_res_screenshot(largura, altura, "NativBIM_%s.png" % nome, camera)
        estado["espera"] = 60

    estado["gancho"] = unreal.register_slate_post_tick_callback(tique)


def montar():
    log("montando " + DADOS["nome"])
    mapa = novo_mapa()
    pecas = importar_glb(DESTINO + "/Pecas")
    f = descobrir_eixos(pecas)
    colisao(pecas)
    ceu_e_sol(f)
    pos_processo()
    luminarias(f)
    passeio(f)
    lista = cameras(f)
    unreal.get_editor_subsystem(unreal.LevelEditorSubsystem).save_current_level()
    log("pronto: %s. Aperte Play para andar." % mapa)
    tirar_imagens(lista)


if __name__ == "__main__":
    montar()
