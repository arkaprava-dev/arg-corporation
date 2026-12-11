"""
ARG CORPORATION — PROJECT ODYSSEY 3.0
Sculptural Metallic Insignia Generator (Blender 5.3)

Replaces primitive cube struts with smooth swept Bezier delta wings,
subdivided beveled obsidian monolith core, brushed titanium satin rings,
and a razor-thin recessed electric-blue optical filament.
"""

import math
import os
import bpy

ROOT = r"d:\ARG Co"
BLEND_DIR = os.path.join(ROOT, "assets", "models")
GLB_DIR = os.path.join(ROOT, "public", "models")
os.makedirs(BLEND_DIR, exist_ok=True)
os.makedirs(GLB_DIR, exist_ok=True)


def reset_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.context.scene.unit_settings.system = 'METRIC'


def make_pbr(name, color, metallic=0.95, roughness=0.18, clearcoat=0.0, emission=None, emission_strength=0.0):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    links = mat.node_tree.links
    nodes.clear()

    out = nodes.new(type='ShaderNodeOutputMaterial')
    bsdf = nodes.new(type='ShaderNodeBsdfPrincipled')
    bsdf.inputs['Base Color'].default_value = (*color, 1.0)
    bsdf.inputs['Metallic'].default_value = metallic
    bsdf.inputs['Roughness'].default_value = roughness
    if 'Coat Weight' in bsdf.inputs:
        bsdf.inputs['Coat Weight'].default_value = clearcoat
    if emission and emission_strength > 0:
        bsdf.inputs['Emission Color'].default_value = (*emission, 1.0)
        bsdf.inputs['Emission Strength'].default_value = emission_strength
    links.new(bsdf.outputs['BSDF'], out.inputs['Surface'])
    return mat


def create_curved_arc(name, points, bevel_depth=0.045, resolution=48, mat=None):
    curve_data = bpy.data.curves.new(name=f"{name}_Curve", type='CURVE')
    curve_data.dimensions = '3D'
    curve_data.resolution_u = resolution
    curve_data.bevel_depth = bevel_depth
    curve_data.bevel_resolution = 8
    curve_data.use_fill_caps = True

    spline = curve_data.splines.new('NURBS')
    spline.points.add(len(points) - 1)
    for idx, (x, y, z, w) in enumerate(points):
        spline.points[idx].co = (x, y, z, w)
    spline.use_endpoint_u = True
    spline.order_u = min(4, len(points))

    obj = bpy.data.objects.new(name, curve_data)
    bpy.context.collection.objects.link(obj)
    if mat:
        obj.data.materials.append(mat)
    return obj


def build_insignia_v3():
    reset_scene()

    mat_platinum = make_pbr("ARG_BrushedPlatinum", (0.76, 0.79, 0.84), metallic=0.98, roughness=0.16, clearcoat=0.25)
    mat_titanium = make_pbr("ARG_LiquidTitanium", (0.45, 0.49, 0.56), metallic=0.96, roughness=0.20, clearcoat=0.35)
    mat_obsidian = make_pbr("ARG_SmokedObsidian", (0.025, 0.03, 0.04), metallic=0.88, roughness=0.07, clearcoat=0.85)
    mat_optical = make_pbr(
        "ARG_OpticalBlueFilament",
        (0.23, 0.51, 0.96),
        metallic=0.1,
        roughness=0.1,
        emission=(0.23, 0.51, 0.96),
        emission_strength=3.6
    )

    # 1. Outer Gimbal Halo Ring (high-res sculpted ellipse)
    bpy.ops.mesh.primitive_torus_add(
        major_radius=1.62,
        minor_radius=0.032,
        major_segments=128,
        minor_segments=32,
        location=(0, 0, 0)
    )
    halo = bpy.context.active_object
    halo.name = "Odyssey_Halo_Outer"
    halo.scale = (1.0, 1.0, 0.55)
    bpy.ops.object.transform_apply(scale=True)
    bpy.ops.object.shade_smooth()
    halo.data.materials.append(mat_titanium)

    # 2. Inner Tilted Smoked-Obsidian Equatorial Ring
    bpy.ops.mesh.primitive_torus_add(
        major_radius=1.34,
        minor_radius=0.026,
        major_segments=128,
        minor_segments=28,
        location=(0, 0, 0),
        rotation=(math.radians(18), math.radians(-14), 0)
    )
    inner_halo = bpy.context.active_object
    inner_halo.name = "Odyssey_Halo_Inner"
    bpy.ops.object.shade_smooth()
    inner_halo.data.materials.append(mat_obsidian)

    # 3. Sculptural Swept Curved "A" Arch Blades (NURBS curves, organic Zaha-style flow)
    left_arc_pts = [
        (-0.82, 0.08, -0.92, 1.0),
        (-0.48, 0.14, -0.18, 1.0),
        (-0.16, 0.10, 0.58, 1.0),
        (0.0, 0.0, 1.12, 1.0)
    ]
    right_arc_pts = [
        (0.82, -0.08, -0.92, 1.0),
        (0.48, -0.14, -0.18, 1.0),
        (0.16, -0.10, 0.58, 1.0),
        (0.0, 0.0, 1.12, 1.0)
    ]
    create_curved_arc("Odyssey_Wing_Left", left_arc_pts, bevel_depth=0.085, mat=mat_platinum)
    create_curved_arc("Odyssey_Wing_Right", right_arc_pts, bevel_depth=0.085, mat=mat_platinum)

    # 4. Flowing Secondary Obsidian Ribbon Spine
    ribbon_pts = [
        (-0.56, -0.18, -0.68, 1.0),
        (-0.22, -0.05, 0.25, 1.0),
        (0.0, 0.08, 0.88, 1.0),
        (0.22, 0.05, 0.25, 1.0),
        (0.56, 0.18, -0.68, 1.0)
    ]
    create_curved_arc("Odyssey_Obsidian_Ribbon", ribbon_pts, bevel_depth=0.048, mat=mat_obsidian)

    # 5. Curved Optical Horizon Cross-Filament (Electric Blue)
    filament_pts = [
        (-0.52, 0.04, -0.24, 1.0),
        (-0.18, 0.12, -0.18, 1.0),
        (0.18, 0.12, -0.18, 1.0),
        (0.52, 0.04, -0.24, 1.0)
    ]
    create_curved_arc("Odyssey_Optical_Filament", filament_pts, bevel_depth=0.018, mat=mat_optical)

    # Convert curves to smooth meshes and align +Z forward for glTF
    bpy.ops.object.select_all(action='SELECT')
    for obj in list(bpy.context.scene.objects):
        if obj.type == 'CURVE':
            bpy.context.view_layer.objects.active = obj
            bpy.ops.object.convert(target='MESH')
            bpy.ops.object.shade_smooth()

    for obj in bpy.context.scene.objects:
        obj.rotation_euler.x += math.radians(90)

    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(BLEND_DIR, "arg_insignia_v3.blend"))
    bpy.ops.export_scene.gltf(
        filepath=os.path.join(GLB_DIR, "arg-insignia-v3.glb"),
        export_format='GLB',
        export_apply=True,
        export_materials='EXPORT',
        export_yup=True,
        export_normals=True,
        export_cameras=False,
        export_lights=False
    )
    print("ARG_INSIGNIA_V3_EXPORTED")


if __name__ == "__main__":
    build_insignia_v3()
