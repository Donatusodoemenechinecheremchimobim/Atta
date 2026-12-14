import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

const WAVE_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const WAVE_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec2 uResolution;

  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 4; i++) {
      value += amp * noise(p);
      p = p * 2.02 + vec2(1.7, 9.2);
      amp *= 0.5;
    }
    return value;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 st = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);
    vec2 mousePos = vec2((uMouse.x - 0.5) * aspect, uMouse.y - 0.5);

    float t = uTime * 0.14;
    float n1 = fbm(st * 1.9 + vec2(t, -t * 0.6));
    float n2 = fbm(st * 3.1 - vec2(t * 0.7, t * 0.4) + n1 * 0.85);

    float mouseDist = length(st - mousePos);
    float mouseGlow = exp(-mouseDist * mouseDist * 3.2);

    // Archival ivory canvas blended with gentle Anglican forest mist & antique brass sunlight
    vec3 ivory = vec3(0.980, 0.980, 0.973);
    vec3 sageMist = vec3(0.895, 0.935, 0.910);
    vec3 warmGold = vec3(0.965, 0.945, 0.890);
    vec3 deepForestHint = vec3(0.805, 0.880, 0.838);

    vec3 color = mix(ivory, sageMist, smoothstep(0.28, 0.82, n2));
    color = mix(color, warmGold, smoothstep(0.45, 0.95, n1) * 0.55);
    color = mix(color, deepForestHint, mouseGlow * 0.42);

    // Subtle organic contour ribbons
    float ribbon = smoothstep(0.47, 0.50, fract(n2 * 3.0 + t * 0.25))
                 - smoothstep(0.50, 0.53, fract(n2 * 3.0 + t * 0.25));
    color = mix(color, vec3(0.86, 0.90, 0.87), ribbon * 0.22);

    // Soft fade near bottom edge into page canvas
    float bottomFade = smoothstep(0.0, 0.18, uv.y);
    color = mix(ivory, color, bottomFade);

    gl_FragColor = vec4(color, 1.0);
  }
`;

const MOTES_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uPixelRatio;

  attribute float aScale;
  attribute float aSpeed;
  attribute float aPhase;

  varying float vAlpha;

  void main() {
    vec3 pos = position;
    pos.y += sin(uTime * aSpeed + aPhase) * 0.22;
    pos.x += cos(uTime * aSpeed * 0.7 + aPhase) * 0.18;

    // Subtle parallax response to cursor
    pos.x += (uMouse.x - 0.5) * 0.45 * aScale;
    pos.y += (uMouse.y - 0.5) * 0.35 * aScale;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = (12.0 * aScale) * uPixelRatio * (1.0 / max(-mvPosition.z, 1.0));
    gl_Position = projectionMatrix * mvPosition;
    vAlpha = 0.22 + 0.22 * sin(uTime * 1.1 + aPhase);
  }
`;

const MOTES_FRAGMENT_SHADER = /* glsl */ `
  precision mediump float;

  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float soft = smoothstep(0.5, 0.05, d);
    vec3 moteColor = mix(vec3(0.078, 0.271, 0.184), vec3(0.549, 0.427, 0.137), soft);
    gl_FragColor = vec4(moteColor, soft * vAlpha);
  }
`;

export function HeroWebGLCanvas() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareWebGL();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const pixelRatio = isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(pixelRatio);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setSize(container.clientWidth || 1, container.clientHeight || 1);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      (container.clientWidth || 1) / Math.max(container.clientHeight || 1, 1),
      0.1,
      50
    );
    camera.position.z = 5;

    // 1. Fullscreen organic GLSL atmospheric wave shader
    const waveGeo = new THREE.PlaneGeometry(2, 2);
    const waveUniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.62, 0.52) },
      uResolution: {
        value: new THREE.Vector2(container.clientWidth || 1280, container.clientHeight || 720),
      },
    };
    const waveMat = new THREE.ShaderMaterial({
      uniforms: waveUniforms,
      vertexShader: WAVE_VERTEX_SHADER,
      fragmentShader: WAVE_FRAGMENT_SHADER,
      depthWrite: false,
      depthTest: false,
    });
    const waveMesh = new THREE.Mesh(waveGeo, waveMat);
    waveMesh.frustumCulled = false;
    waveMesh.renderOrder = -1;
    scene.add(waveMesh);

    // 2. Floating academic light motes
    const moteCount = 46;
    const positions = new Float32Array(moteCount * 3);
    const scales = new Float32Array(moteCount);
    const speeds = new Float32Array(moteCount);
    const phases = new Float32Array(moteCount);

    for (let i = 0; i < moteCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 9.5;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 5.2;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 2.2;
      scales[i] = 0.65 + Math.random() * 1.35;
      speeds[i] = 0.35 + Math.random() * 0.55;
      phases[i] = Math.random() * Math.PI * 2;
    }

    const motesGeo = new THREE.BufferGeometry();
    motesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    motesGeo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
    motesGeo.setAttribute('aSpeed', new THREE.BufferAttribute(speeds, 1));
    motesGeo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

    const motesUniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.62, 0.52) },
      uPixelRatio: { value: pixelRatio },
    };
    const motesMat = new THREE.ShaderMaterial({
      uniforms: motesUniforms,
      vertexShader: MOTES_VERTEX_SHADER,
      fragmentShader: MOTES_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
    });
    const motes = new THREE.Points(motesGeo, motesMat);
    scene.add(motes);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const targetMouse = new THREE.Vector2(0.62, 0.52);
    const smoothMouse = new THREE.Vector2(0.62, 0.52);
    const clock = new THREE.Clock();

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = THREE.MathUtils.clamp((e.clientX - rect.left) / rect.width, 0, 1);
      const ny = THREE.MathUtils.clamp(1 - (e.clientY - rect.top) / rect.height, 0, 1);
      targetMouse.set(nx, ny);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const resizeObserver = new ResizeObserver(() => {
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      waveUniforms.uResolution.value.set(w, h);
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    });
    resizeObserver.observe(container);

    let isVisible = true;
    let isDisposed = false;
    let frameId = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (isDisposed) return;
        const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      if (isDisposed || !isVisible) return;
      const dt = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      smoothMouse.x = THREE.MathUtils.damp(smoothMouse.x, targetMouse.x, 4.5, dt);
      smoothMouse.y = THREE.MathUtils.damp(smoothMouse.y, targetMouse.y, 4.5, dt);

      waveUniforms.uTime.value = elapsed;
      waveUniforms.uMouse.value.copy(smoothMouse);
      motesUniforms.uTime.value = elapsed;
      motesUniforms.uMouse.value.copy(smoothMouse);

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const nextVisible = Boolean(entry?.isIntersecting);
        if (nextVisible && !isVisible && !prefersReducedMotion) {
          isVisible = true;
          clock.getDelta();
          tick();
        } else if (!nextVisible) {
          isVisible = false;
          cancelAnimationFrame(frameId);
          clearTimeout(frameId);
        }
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(container);

    if (prefersReducedMotion) {
      renderer.render(scene, camera);
    } else {
      tick();
    }

    return () => {
      isDisposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      waveGeo.dispose();
      waveMat.dispose();
      motesGeo.dispose();
      motesMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    />
  );
}
