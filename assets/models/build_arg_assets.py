"""
ARG CORPORATION — PROJECT ODYSSEY 2.0
Procedural Blender 5.3 3D Asset Production Pipeline

Generates three original, production-grade 3D assets:
1. arg-insignia.glb   — Sculptural obsidian & brushed titanium corporate crest for the Hero Opening
2. arg-hq-monolith.glb — Cantilevered 2045 Global Headquarters architectural centerpiece
3. arg-quantum-core.glb — Cryogenic photonic compute assembly for ARG AI / ARG Research

Preserves .blend source files in assets/models/ and exports optimized .glb files to public/models/.
"""

import math
import os
import bpy
import bmesh
from mathutils import Vector, Euler

ROOT = r"d:\ARG Co"
BLEND_DIR = os.path.join(ROOT, "assets", "models")
GLB_DIR = os.path.join(ROOT, "public", "models")
os.makedirs(BLEND_DIR, exist_ok=True)
os.makedirs(GLB_DIR, exist_ok=True)


def reset_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.unit_settings.system = 'METRIC'
    return scene


def make_pbr_material(name, base_color, metallic=0.85, roughness=0.25, emission_color=None, emission_strength=0.0):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    links = mat.node_tree.links
    nodes.clear()

    out = nodes.new(type='ShaderNodeOutputMaterial')
    bsdf = nodes.new(type='ShaderNodeBsdfPrincipled')
    bsdf.inputs['Base Color'].default_value = (*base_color, 1.0)
    bsdf.inputs['Metallic'].default_value = metallic
    bsdf.inputs['Roughness'].default_value = roughness
    if emission_color and emission_strength > 0:
        bsdf.inputs['Emission Color'].default_value = (*emission_color, 1.0)
        bsdf.inputs['Emission Strength'].default_value = emission_strength
    links.new(bsdf.outputs['BSDF'], out.inputs['Surface'])
    return mat


def add_bevel(obj, width=0.02, segments=2):
    mod = obj.modifiers.new(name="Bevel", type='BEVEL')
    mod.width = width
    mod.segments = segments
    mod.limit_method = 'ANGLE'
    mod.angle_limit = math.radians(30)
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.modifier_apply(modifier=mod.name)


def export_glb(filepath):
    bpy.ops.export_scene.gltf(
        filepath=filepath,
        export_format='GLB',
        export_apply=True,
        export_materials='EXPORT',
        export_yup=True,
        export_normals=True,
        export_cameras=False,
        export_lights=False
    )


def build_arg_insignia():
    reset_scene()
    mat_titanium = make_pbr_material("ARG_Titanium", (0.68, 0.72, 0.78), metallic=0.96, roughness=0.22)
    mat_obsidian = make_pbr_material("ARG_Obsidian", (0.04, 0.045, 0.055), metallic=0.88, roughness=0.12)
    mat_graphite = make_pbr_material("ARG_Graphite", (0.14, 0.16, 0.20), metallic=0.85, roughness=0.32)
    mat_blue = make_pbr_material("ARG_ElectricBlue", (0.23, 0.51, 0.96), metallic=0.2, roughness=0.15,
                                 emission_color=(0.23, 0.51, 0.96), emission_strength=4.5)

    # 1. Outer Precision Gimbal Ring
    bpy.ops.mesh.primitive_torus_add(
        major_radius=1.55,
        minor_radius=0.055,
        major_segments=64,
        minor_segments=16,
        location=(0, 0, 0)
    )
    outer_ring = bpy.context.active_object
    outer_ring.name = "Insignia_OuterRing"
    outer_ring.data.materials.append(mat_titanium)

    # 2. Inner Machined Bezel Ring (tilted slightly for sculptural depth)
    bpy.ops.mesh.primitive_torus_add(
        major_radius=1.28,
        minor_radius=0.032,
        major_segments=64,
        minor_segments=12,
        location=(0, 0, 0),
        rotation=(math.radians(14), math.radians(-10), 0)
    )
    inner_ring = bpy.context.active_object
    inner_ring.name = "Insignia_InnerRing"
    inner_ring.data.materials.append(mat_graphite)

    # 3. Four Precision Cardinal Index Fin Anchors
    for i in range(4):
        angle = i * math.pi / 2.0
        bpy.ops.mesh.primitive_cube_add(size=1.0)
        fin = bpy.context.active_object
        fin.name = f"Insignia_CardinalFin_{i}"
        fin.scale = (0.06, 0.22, 0.10)
        fin.location = (math.sin(angle) * 1.52, 0, math.cos(angle) * 1.52)
        fin.rotation_euler = (0, -angle, 0)
        bpy.ops.object.transform_apply(scale=True)
        add_bevel(fin, 0.008, 2)
        fin.data.materials.append(mat_obsidian)

    # 4. Central Monumental "A" Architectural Monolith Chevron (Left & Right Pillars + Crossbar)
    # Left Strut
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(-0.36, 0, 0.02))
    left_strut = bpy.context.active_object
    left_strut.name = "Insignia_Monolith_Left"
    left_strut.scale = (0.20, 0.26, 1.85)
    left_strut.rotation_euler = (0, math.radians(21), 0)
    bpy.ops.object.transform_apply(scale=True)
    add_bevel(left_strut, 0.018, 2)
    left_strut.data.materials.append(mat_titanium)

    # Right Strut
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0.36, 0, 0.02))
    right_strut = bpy.context.active_object
    right_strut.name = "Insignia_Monolith_Right"
    right_strut.scale = (0.20, 0.26, 1.85)
    right_strut.rotation_euler = (0, math.radians(-21), 0)
    bpy.ops.object.transform_apply(scale=True)
    add_bevel(right_strut, 0.018, 2)
    right_strut.data.materials.append(mat_titanium)

    # Obsidian Inner Crest Core
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0, 0, 0.24))
    apex = bpy.context.active_object
    apex.name = "Insignia_Apex_Core"
    apex.scale = (0.26, 0.30, 0.36)
    apex.rotation_euler = (0, math.radians(45), 0)
    bpy.ops.object.transform_apply(scale=True)
    add_bevel(apex, 0.015, 2)
    apex.data.materials.append(mat_obsidian)

    # Electric Blue Optical Crossbar Conduit
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0, 0, -0.26))
    crossbar = bpy.context.active_object
    crossbar.name = "Insignia_OpticalCrossbar"
    crossbar.scale = (0.84, 0.16, 0.075)
    bpy.ops.object.transform_apply(scale=True)
    add_bevel(crossbar, 0.008, 2)
    crossbar.data.materials.append(mat_blue)

    # Subtle Obsidian Backplate Frame
    bpy.ops.mesh.primitive_cylinder_add(vertices=6, radius=0.92, depth=0.05, location=(0, -0.18, 0),
                                        rotation=(math.radians(90), 0, 0))
    backplate = bpy.context.active_object
    backplate.name = "Insignia_HexBackplate"
    add_bevel(backplate, 0.012, 2)
    backplate.data.materials.append(mat_obsidian)

    # Rotate assembly so Z-up Blender maps cleanly to Y-up GLB facing +Z
    for obj in bpy.context.scene.objects:
        obj.rotation_euler.x += math.radians(90)

    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(BLEND_DIR, "arg_insignia.blend"))
    export_glb(os.path.join(GLB_DIR, "arg-insignia.glb"))


def build_arg_hq_monolith():
    reset_scene()
    mat_obsidian_glass = make_pbr_material("HQ_ObsidianGlass", (0.03, 0.038, 0.052), metallic=0.82, roughness=0.08)
    mat_titanium_rib = make_pbr_material("HQ_TitaniumRib", (0.60, 0.64, 0.70), metallic=0.94, roughness=0.25)
    mat_basalt = make_pbr_material("HQ_BasaltPlinth", (0.06, 0.065, 0.075), metallic=0.15, roughness=0.55)
    mat_blue_seam = make_pbr_material("HQ_OpticalSeam", (0.23, 0.51, 0.96), metallic=0.1, roughness=0.2,
                                      emission_color=(0.23, 0.51, 0.96), emission_strength=3.2)

    # Reflecting Plinth Base
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0, 0, 0.15))
    plinth = bpy.context.active_object
    plinth.name = "HQ_ReflectingPlinth"
    plinth.scale = (7.5, 5.5, 0.3)
    bpy.ops.object.transform_apply(scale=True)
    add_bevel(plinth, 0.02, 1)
    plinth.data.materials.append(mat_basalt)

    # Twin Asymmetric Cantilevered Towers
    towers = [
        ("HQ_Tower_North", (-1.15, 0.0, 4.2), (1.85, 1.55, 8.2), mat_obsidian_glass),
        ("HQ_Tower_South", (1.25, 0.25, 3.2), (1.65, 1.45, 6.2), mat_obsidian_glass),
        ("HQ_Cantilever_Wing", (0.15, -0.1, 5.1), (4.6, 1.25, 0.85), mat_obsidian_glass),
    ]
    for name, loc, scl, mat in towers:
        bpy.ops.mesh.primitive_cube_add(size=1.0, location=loc)
        t = bpy.context.active_object
        t.name = name
        t.scale = scl
        bpy.ops.object.transform_apply(scale=True)
        add_bevel(t, 0.025, 1)
        t.data.materials.append(mat)

    # Vertical Titanium Exoskeleton Fins along North Tower
    for i in range(6):
        x_pos = -1.9 + i * 0.30
        bpy.ops.mesh.primitive_cube_add(size=1.0, location=(x_pos, -0.82, 4.2))
        rib = bpy.context.active_object
        rib.name = f"HQ_ExoRib_{i}"
        rib.scale = (0.055, 0.12, 8.35)
        bpy.ops.object.transform_apply(scale=True)
        rib.data.materials.append(mat_titanium_rib)

    # Illuminated Skybridge & Crown Optical Seams
    seams = [
        ("HQ_Skybridge_Seam", (0.15, -0.74, 5.1), (4.5, 0.06, 0.07)),
        ("HQ_North_Crown_Seam", (-1.15, 0.0, 8.35), (1.90, 1.60, 0.06)),
        ("HQ_South_Crown_Seam", (1.25, 0.25, 6.35), (1.70, 1.50, 0.06)),
    ]
    for name, loc, scl in seams:
        bpy.ops.mesh.primitive_cube_add(size=1.0, location=loc)
        s = bpy.context.active_object
        s.name = name
        s.scale = scl
        bpy.ops.object.transform_apply(scale=True)
        s.data.materials.append(mat_blue_seam)

    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(BLEND_DIR, "arg_hq_monolith.blend"))
    export_glb(os.path.join(GLB_DIR, "arg-hq-monolith.glb"))


def build_arg_quantum_core():
    reset_scene()
    mat_titanium = make_pbr_material("Core_Titanium", (0.65, 0.70, 0.76), metallic=0.95, roughness=0.18)
    mat_copper = make_pbr_material("Core_GoldCopper", (0.78, 0.56, 0.32), metallic=0.94, roughness=0.22)
    mat_blue = make_pbr_material("Core_PhotonicRing", (0.23, 0.51, 0.96), metallic=0.1, roughness=0.1,
                                 emission_color=(0.23, 0.51, 0.96), emission_strength=4.0)

    # Stepped Cryogenic Cooling Flanges
    for idx, (z, r) in enumerate([(1.4, 1.25), (0.95, 1.02), (0.50, 0.80), (0.05, 0.58), (-0.40, 0.38)]):
        bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=r, depth=0.055, location=(0, 0, z))
        plate = bpy.context.active_object
        plate.name = f"Cryo_Flange_{idx}"
        add_bevel(plate, 0.008, 2)
        plate.data.materials.append(mat_titanium if idx % 2 == 0 else mat_copper)

    # 6 Vertical Thermal Rods
    for i in range(6):
        ang = i * math.pi / 3.0
        bpy.ops.mesh.primitive_cylinder_add(
            vertices=16,
            radius=0.025,
            depth=2.0,
            location=(math.cos(ang) * 0.34, math.sin(ang) * 0.34, 0.50)
        )
        rod = bpy.context.active_object
        rod.name = f"Cryo_Rod_{i}"
        rod.data.materials.append(mat_copper)

    # Photonic Quantum Processor Ring at Base
    bpy.ops.mesh.primitive_torus_add(
        major_radius=0.45,
        minor_radius=0.022,
        major_segments=48,
        minor_segments=12,
        location=(0, 0, -0.65)
    )
    ring = bpy.context.active_object
    ring.name = "Cryo_OpticalRing"
    ring.data.materials.append(mat_blue)

    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(BLEND_DIR, "arg_quantum_core.blend"))
    export_glb(os.path.join(GLB_DIR, "arg-quantum-core.glb"))


if __name__ == "__main__":
    build_arg_insignia()
    build_arg_hq_monolith()
    build_arg_quantum_core()
    print("ARG_BLENDER_EXPORT_COMPLETE")
