import * as THREE from 'three';

const SIMPLEX_NOISE_3D = /* glsl */ `
  vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
  vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}

  float snoise(vec3 v){
    const vec2  C = vec2(1.0/6.0, 1.0/3.0);
    const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod(i, 289.0);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 1.0/7.0;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ *ns.x + ns.yyyy;
    vec4 y = y_ *ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0)*2.0 + 1.0;
    vec4 s1 = floor(b1)*2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
    vec3 p0 = vec3(a0.xy,h.x);
    vec3 p1 = vec3(a0.zw,h.y);
    vec3 p2 = vec3(a1.xy,h.z);
    vec3 p3 = vec3(a1.zw,h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
  }
`;

/**
 * Custom GLSL Liquid Chrome Shader — Theme-Aware (Bright Platinum-Silver vs Obsidian-Midnight)
 */
export const liquidChromeShader = {
  uniforms: {
    uTime: { value: 0 },
    uMorph: { value: 0 },
    uNoiseAmp: { value: 0.28 },
    uPointer: { value: new THREE.Vector2(0, 0) },
    uIsLight: { value: 0 },
    uAccentColor: { value: new THREE.Color('#65B9FF') },
    uSoftColor: { value: new THREE.Color('#9BCFFF') }
  },
  vertexShader: /* glsl */ `
    ${SIMPLEX_NOISE_3D}
    uniform float uTime;
    uniform float uMorph;
    uniform float uNoiseAmp;
    uniform vec2 uPointer;
    varying vec3 vNormal;
    varying vec3 vViewDir;
    varying float vDisplacement;

    vec3 evalMorph(vec3 p, float t, float m) {
      float n1 = snoise(p * 1.15 + vec3(t * 0.26, -t * 0.18, t * 0.22));
      float n2 = snoise(p * 2.4 - vec3(t * 0.32, t * 0.2, 0.0)) * 0.45;
      float disp = (n1 + n2) * uNoiseAmp;

      float pointerFactor = dot(normalize(p.xy + vec2(0.0001)), normalize(uPointer + vec2(0.0001)));
      disp += pointerFactor * length(uPointer) * 0.12;

      vec3 spherePos = p + normalize(p) * disp;

      float ribbonPhase = clamp(m, 0.0, 1.0);
      vec3 ribbonPos = vec3(
        p.x * 2.35 + sin(p.y * 2.4 + t * 0.7) * 0.35,
        p.y * 0.58 + cos(p.x * 1.8 - t * 0.5) * 0.28,
        p.z * 0.65 + sin(p.x * 2.2 + t * 0.6) * 0.25
      ) + normalize(p) * (disp * 0.75);

      float canopyPhase = clamp(m - 1.0, 0.0, 1.0);
      vec3 canopyPos = vec3(
        p.x * 1.75,
        p.y * 0.48 + sin(length(p.xz) * 3.0 - t * 0.9) * 0.35,
        p.z * 1.75
      ) + normalize(p) * (disp * 0.6);

      vec3 blended = mix(spherePos, ribbonPos, ribbonPhase);
      blended = mix(blended, canopyPos, canopyPhase);
      return blended;
    }

    void main() {
      vec3 p = position;
      vec3 displaced = evalMorph(p, uTime, uMorph);

      float eps = 0.025;
      vec3 t1 = normalize(cross(normal, abs(normal.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0)));
      vec3 t2 = normalize(cross(normal, t1));
      vec3 pA = evalMorph(p + t1 * eps, uTime, uMorph);
      vec3 pB = evalMorph(p + t2 * eps, uTime, uMorph);
      vec3 computedNormal = normalize(cross(pA - displaced, pB - displaced));
      if (dot(computedNormal, normal) < 0.0) computedNormal = -computedNormal;

      vDisplacement = length(displaced) - length(p);
      vec4 mvPos = modelViewMatrix * vec4(displaced, 1.0);
      vNormal = normalize(normalMatrix * computedNormal);
      vViewDir = normalize(-mvPos.xyz);

      gl_Position = projectionMatrix * mvPos;
    }
  `,
  fragmentShader: /* glsl */ `
    uniform float uTime;
    uniform float uIsLight;
    uniform vec3 uAccentColor;
    uniform vec3 uSoftColor;
    varying vec3 vNormal;
    varying vec3 vViewDir;
    varying float vDisplacement;

    vec3 sampleDarkEnv(vec3 r) {
      float y = r.y * 0.5 + 0.5;
      vec3 horizon = mix(vec3(0.028, 0.05, 0.09), vec3(0.16, 0.26, 0.40), smoothstep(0.32, 0.54, y));
      vec3 zenith = mix(horizon, vec3(0.05, 0.09, 0.15), smoothstep(0.54, 0.94, y));

      float strip1 = smoothstep(0.68, 0.92, sin(r.x * 2.6 + r.y * 2.2 + uTime * 0.14));
      float strip2 = smoothstep(0.72, 0.95, cos(r.z * 3.1 - r.y * 2.0));
      float rimBand = exp(-pow((r.y - 0.14) * 8.0, 2.0)) * (0.55 + 0.45 * sin(r.x * 3.0));

      vec3 col = zenith;
      col += vec3(0.95, 0.98, 1.0) * strip1 * 0.92;
      col += uSoftColor * strip2 * 0.72;
      col += uAccentColor * max(rimBand, 0.0) * 0.75;
      return col;
    }

    vec3 sampleLightEnv(vec3 r) {
      float y = r.y * 0.5 + 0.5;
      // Arctic crystalline sky & brushed silver reflection bands
      vec3 ground = mix(vec3(0.52, 0.64, 0.78), vec3(0.76, 0.85, 0.94), smoothstep(0.0, 0.48, y));
      vec3 sky = mix(ground, vec3(0.92, 0.96, 1.0), smoothstep(0.48, 0.95, y));

      float strip1 = smoothstep(0.58, 0.9, sin(r.x * 2.6 + r.y * 2.1 + uTime * 0.14));
      float strip2 = smoothstep(0.64, 0.92, cos(r.z * 3.0 - r.y * 2.0));
      float rimBand = exp(-pow((r.y - 0.10) * 7.0, 2.0)) * (0.55 + 0.45 * sin(r.x * 3.0));

      vec3 col = sky;
      col = mix(col, vec3(1.0, 1.0, 1.0), strip1 * 0.65);
      col = mix(col, uSoftColor, strip2 * 0.35);
      col = mix(col, uAccentColor, max(rimBand, 0.0) * 0.48);
      return col;
    }

    void main() {
      vec3 N = normalize(vNormal);
      vec3 V = normalize(vViewDir);
      vec3 R = reflect(-V, N);

      vec3 env = mix(sampleDarkEnv(R), sampleLightEnv(R), uIsLight);
      float fresnel = pow(1.0 - max(dot(V, N), 0.0), 2.5);

      vec3 irid = mix(uSoftColor, uAccentColor, clamp(vDisplacement * 2.4 + 0.5, 0.0, 1.0));
      vec3 finalCol = mix(env, irid, fresnel * (uIsLight > 0.5 ? 0.35 : 0.62));
      finalCol += vec3(0.98, 0.99, 1.0) * pow(fresnel, 2.0) * (uIsLight > 0.5 ? 0.35 : 0.48);

      gl_FragColor = vec4(finalCol, 1.0);
    }
  `
};

/**
 * Fullscreen Fluid Glass Refraction Shader — Theme-Aware (Icy Arctic Glass vs Obsidian Midnight)
 */
export const fluidGlassBackdropShader = {
  uniforms: {
    uTime: { value: 0 },
    uFluidMap: { value: null },
    uScroll: { value: 0 },
    uIsLight: { value: 0 },
    uBgColor: { value: new THREE.Color('#070D17') },
    uBgSecondary: { value: new THREE.Color('#0D1725') },
    uAccentColor: { value: new THREE.Color('#65B9FF') }
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = vec4(position.xy, 0.0, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform float uTime;
    uniform sampler2D uFluidMap;
    uniform float uScroll;
    uniform float uIsLight;
    uniform vec3 uBgColor;
    uniform vec3 uBgSecondary;
    uniform vec3 uAccentColor;
    varying vec2 vUv;

    void main() {
      vec4 fluid = texture2D(uFluidMap, vUv);
      vec2 grad = fluid.ba;
      float wave = fluid.r;

      vec2 distortedUv = vUv + grad * 0.25;
      float c1 = sin(distortedUv.x * 5.0 + uTime * 0.28 + uScroll * 3.14) *
                 cos(distortedUv.y * 4.0 - uTime * 0.22);
      float caustic = smoothstep(0.45, 0.92, abs(c1));

      vec3 col = mix(uBgColor, uBgSecondary, caustic * 0.48 + abs(wave) * 0.55);
      float rippleStrength = length(grad) * 2.2 + max(wave, 0.0) * 0.18;
      col = mix(col, uAccentColor, clamp(rippleStrength * (uIsLight > 0.5 ? 0.45 : 0.75), 0.0, 0.45));

      gl_FragColor = vec4(col, uIsLight > 0.5 ? 0.75 : 0.88);
    }
  `
};

/**
 * GPU-Interpolated Multi-State Morphing Particle Shader (5 Continuous States)
 */
export const gpuMorphParticleShader = {
  uniforms: {
    uTime: { value: 0 },
    uMorphStage: { value: 0 },
    uPixelRatio: { value: 1.5 },
    uPointer3D: { value: new THREE.Vector3() },
    uIsLight: { value: 0 },
    uColorA: { value: new THREE.Color('#65B9FF') },
    uColorB: { value: new THREE.Color('#E2EEFF') }
  },
  vertexShader: /* glsl */ `
    uniform float uTime;
    uniform float uMorphStage;
    uniform float uPixelRatio;
    uniform vec3 uPointer3D;

    attribute vec3 aPos1;
    attribute vec3 aPos2;
    attribute vec3 aPos3;
    attribute vec3 aPos4;
    attribute float aRandom;

    varying float vAlpha;
    varying float vHighlight;

    void main() {
      vec3 p0 = position;
      vec3 p = p0;

      if (uMorphStage <= 1.0) {
        p = mix(p0, aPos1, smoothstep(0.0, 1.0, uMorphStage));
      } else if (uMorphStage <= 2.0) {
        p = mix(aPos1, aPos2, smoothstep(0.0, 1.0, uMorphStage - 1.0));
      } else if (uMorphStage <= 3.0) {
        p = mix(aPos2, aPos3, smoothstep(0.0, 1.0, uMorphStage - 2.0));
      } else {
        p = mix(aPos3, aPos4, smoothstep(0.0, 1.0, clamp(uMorphStage - 3.0, 0.0, 1.0)));
      }

      float phase = aRandom * 6.2831 + uTime * 0.55;
      p.x += sin(phase + p.y * 0.8) * 0.08;
      p.y += cos(phase * 0.8 + p.z * 0.8) * 0.08;
      p.z += sin(phase * 0.6 + p.x * 0.8) * 0.08;

      vec3 toPointer = p - uPointer3D;
      float d = length(toPointer);
      if (d < 1.8 && d > 0.001) {
        p += normalize(toPointer) * (1.8 - d) * 0.22;
      }

      vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
      gl_Position = projectionMatrix * mvPos;

      float baseSize = mix(10.0, 22.0, aRandom);
      gl_PointSize = baseSize * uPixelRatio * (1.0 / max(-mvPos.z, 1.5));

      vHighlight = aRandom;
      vAlpha = clamp(1.15 - (-mvPos.z * 0.065), 0.18, 0.9);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform float uIsLight;
    uniform vec3 uColorA;
    uniform vec3 uColorB;
    varying float vAlpha;
    varying float vHighlight;

    void main() {
      float d = length(gl_PointCoord - vec2(0.5));
      if (d > 0.5) discard;
      float soft = smoothstep(0.5, 0.05, d);
      vec3 col = mix(uColorB, uColorA, step(0.55, vHighlight));
      float alphaScale = uIsLight > 0.5 ? 0.55 : 0.72;
      gl_FragColor = vec4(col, soft * vAlpha * alphaScale);
    }
  `
};

export const globeAtmosphereShader = {
  uniforms: {
    uColor: { value: new THREE.Color('#65B9FF') }
  },
  vertexShader: /* glsl */ `
    varying vec3 vNormal;
    varying vec3 vViewDir;
    void main() {
      vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
      vNormal = normalize(normalMatrix * normal);
      vViewDir = normalize(-mvPos.xyz);
      gl_Position = projectionMatrix * mvPos;
    }
  `,
  fragmentShader: /* glsl */ `
    uniform vec3 uColor;
    varying vec3 vNormal;
    varying vec3 vViewDir;
    void main() {
      float fresnel = pow(1.0 - max(dot(vNormal, vViewDir), 0.0), 3.4);
      gl_FragColor = vec4(uColor, fresnel * 0.55);
    }
  `
};

export const neuralWaveMeshShader = {
  uniforms: {
    uTime: { value: 0 },
    uColorA: { value: new THREE.Color('#1E293B') },
    uColorB: { value: new THREE.Color('#65B9FF') }
  },
  vertexShader: /* glsl */ `
    uniform float uTime;
    varying float vElevation;
    varying vec2 vUv;

    void main() {
      vUv = uv;
      vec3 pos = position;
      float wave1 = sin(pos.x * 0.42 + uTime * 0.85) * cos(pos.z * 0.42 + uTime * 0.55) * 0.68;
      float wave2 = sin((pos.x + pos.z) * 0.75 - uTime * 1.05) * 0.24;
      pos.y += wave1 + wave2;
      vElevation = pos.y;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform vec3 uColorA;
    uniform vec3 uColorB;
    varying float vElevation;
    varying vec2 vUv;

    void main() {
      float strength = smoothstep(-0.6, 0.9, vElevation);
      vec3 col = mix(uColorA, uColorB, strength * 0.85);
      float edgeFade = smoothstep(0.0, 0.16, vUv.x) * smoothstep(1.0, 0.84, vUv.x) *
                       smoothstep(0.0, 0.16, vUv.y) * smoothstep(1.0, 0.84, vUv.y);
      gl_FragColor = vec4(col, (0.38 + strength * 0.55) * edgeFade);
    }
  `
};
