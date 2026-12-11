import * as THREE from 'three';

/**
 * GPU Ping-Pong FBO Ripple & Fluid Wake Simulation
 * Computes damped wave propagation and cursor velocity splats at 60–120fps
 * using pre-allocated orthographic render targets with zero GC churn.
 */
export class FluidFBO {
  private simRes: number;
  private rtA: THREE.WebGLRenderTarget;
  private rtB: THREE.WebGLRenderTarget;
  private readTarget: THREE.WebGLRenderTarget;
  private writeTarget: THREE.WebGLRenderTarget;
  private orthoCam: THREE.OrthographicCamera;
  private simScene: THREE.Scene;
  private simMaterial: THREE.ShaderMaterial;
  private quad: THREE.Mesh;

  constructor(simRes = 128) {
    this.simRes = simRes;
    const opts: THREE.RenderTargetOptions = {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      type: THREE.HalfFloatType,
      depthBuffer: false,
      stencilBuffer: false
    };

    this.rtA = new THREE.WebGLRenderTarget(this.simRes, this.simRes, opts);
    this.rtB = new THREE.WebGLRenderTarget(this.simRes, this.simRes, opts);
    this.readTarget = this.rtA;
    this.writeTarget = this.rtB;

    this.orthoCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.simScene = new THREE.Scene();

    this.simMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uPrev: { value: null },
        uTexel: { value: new THREE.Vector2(1 / this.simRes, 1 / this.simRes) },
        uMouse: { value: new THREE.Vector2(0.5, 0.5) },
        uPrevMouse: { value: new THREE.Vector2(0.5, 0.5) },
        uVelocity: { value: 0 },
        uTime: { value: 0 }
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform sampler2D uPrev;
        uniform vec2 uTexel;
        uniform vec2 uMouse;
        uniform vec2 uPrevMouse;
        uniform float uVelocity;
        uniform float uTime;
        varying vec2 vUv;

        void main() {
          vec4 cur = texture2D(uPrev, vUv);
          float h = cur.r;
          float v = cur.g;

          // Neighbor average for smooth wave propagation
          float n = texture2D(uPrev, vUv + vec2(0.0, uTexel.y)).r;
          float s = texture2D(uPrev, vUv - vec2(0.0, uTexel.y)).r;
          float e = texture2D(uPrev, vUv + vec2(uTexel.x, 0.0)).r;
          float w = texture2D(uPrev, vUv - vec2(uTexel.x, 0.0)).r;

          float laplacian = (n + s + e + w) * 0.25 - h;
          v += laplacian * 0.42;
          v *= 0.962;
          h += v;
          h *= 0.985;

          // Cursor splat impulse
          float d = distance(vUv, uMouse);
          float impulse = exp(-d * d * 420.0) * clamp(uVelocity * 1.4, 0.0, 0.55);
          h += impulse;

          // Store height in R, velocity in G, and gradient slopes in B/A for normal distortion
          float dx = (e - w) * 0.5;
          float dy = (n - s) * 0.5;

          gl_FragColor = vec4(clamp(h, -1.0, 1.0), clamp(v, -1.0, 1.0), dx, dy);
        }
      `
    });

    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.simMaterial);
    this.simScene.add(this.quad);
  }

  public get texture(): THREE.Texture {
    return this.readTarget.texture;
  }

  public step(
    renderer: THREE.WebGLRenderer,
    mouseX: number,
    mouseY: number,
    velocity: number,
    time: number
  ) {
    const prevTarget = renderer.getRenderTarget();

    this.simMaterial.uniforms.uPrev.value = this.readTarget.texture;
    this.simMaterial.uniforms.uPrevMouse.value.copy(this.simMaterial.uniforms.uMouse.value);
    this.simMaterial.uniforms.uMouse.value.set(mouseX, mouseY);
    this.simMaterial.uniforms.uVelocity.value = velocity;
    this.simMaterial.uniforms.uTime.value = time;

    renderer.setRenderTarget(this.writeTarget);
    renderer.render(this.simScene, this.orthoCam);
    renderer.setRenderTarget(prevTarget);

    const tmp = this.readTarget;
    this.readTarget = this.writeTarget;
    this.writeTarget = tmp;
  }

  public dispose() {
    this.rtA.dispose();
    this.rtB.dispose();
    this.quad.geometry.dispose();
    this.simMaterial.dispose();
  }
}
