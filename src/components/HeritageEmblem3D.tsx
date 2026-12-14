import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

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

export function HeritageEmblem3D() {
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
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setClearColor(0x000000, 0);
    renderer.setSize(container.clientWidth || 260, container.clientHeight || 260);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Procedural studio environment reflections for brushed brass and enamel sheen
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(
      34,
      (container.clientWidth || 1) / Math.max(container.clientHeight || 1, 1),
      0.1,
      40
    );
    camera.position.set(0, 0.25, 6.2);
    camera.lookAt(0, 0, 0);

    // Balanced warm key + cool sky/ground fill + rim light
    const keyLight = new THREE.DirectionalLight(0xfff4dd, 2.2);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const hemiLight = new THREE.HemisphereLight(0xeef5ff, 0x1e3528, 0.9);
    scene.add(hemiLight);

    const rimLight = new THREE.DirectionalLight(0xcce8d8, 1.1);
    rimLight.position.set(-4, -2, -3);
    scene.add(rimLight);

    // Materials with varied roughness & metalness (>= 0.25 delta between adjacent parts)
    const brassMat = new THREE.MeshPhysicalMaterial({
      color: 0xc29b40,
      metalness: 0.92,
      roughness: 0.22,
      clearcoat: 0.35,
    });

    const enamelGreenMat = new THREE.MeshPhysicalMaterial({
      color: 0x14452f,
      metalness: 0.12,
      roughness: 0.52,
      clearcoat: 0.65,
      clearcoatRoughness: 0.2,
    });

    const ivoryStoneMat = new THREE.MeshStandardMaterial({
      color: 0xf4f1e6,
      metalness: 0.05,
      roughness: 0.72,
    });

    const orbitEmeraldMat = new THREE.MeshStandardMaterial({
      color: 0x2a6f4e,
      metalness: 0.75,
      roughness: 0.28,
    });

    // Composite 7-part procedural Academic Crest THREE.Group
    const crestGroup = new THREE.Group();
    scene.add(crestGroup);

    const disposables: Array<{ dispose: () => void }> = [
      brassMat,
      enamelGreenMat,
      ivoryStoneMat,
      orbitEmeraldMat,
      envTarget,
    ];

    // Part 1: Outer beveled heritage brass ring
    const outerRingGeo = new THREE.TorusGeometry(1.38, 0.095, 24, 64);
    disposables.push(outerRingGeo);
    const outerRing = new THREE.Mesh(outerRingGeo, brassMat);
    crestGroup.add(outerRing);

    // Part 2: Inner recessed enamel medallion disc
    const coreDiscGeo = new THREE.CylinderGeometry(1.24, 1.24, 0.14, 48);
    coreDiscGeo.rotateX(Math.PI / 2);
    disposables.push(coreDiscGeo);
    const coreDisc = new THREE.Mesh(coreDiscGeo, enamelGreenMat);
    crestGroup.add(coreDisc);

    // Part 3: Inner concentric brass hairline collar
    const innerRingGeo = new THREE.TorusGeometry(1.06, 0.032, 16, 56);
    disposables.push(innerRingGeo);
    const innerRingFront = new THREE.Mesh(innerRingGeo, brassMat);
    innerRingFront.position.z = 0.085;
    const innerRingBack = new THREE.Mesh(innerRingGeo, brassMat);
    innerRingBack.position.z = -0.085;
    crestGroup.add(innerRingFront, innerRingBack);

    // Part 4: Sculpted academic shield (ExtrudeGeometry with bevels)
    const shieldShape = new THREE.Shape();
    shieldShape.moveTo(0, 0.76);
    shieldShape.lineTo(0.56, 0.58);
    shieldShape.quadraticCurveTo(0.56, -0.15, 0, -0.78);
    shieldShape.quadraticCurveTo(-0.56, -0.15, -0.56, 0.58);
    shieldShape.closePath();

    const shieldGeo = new THREE.ExtrudeGeometry(shieldShape, {
      depth: 0.09,
      bevelEnabled: true,
      bevelThickness: 0.035,
      bevelSize: 0.03,
      bevelSegments: 4,
    });
    shieldGeo.center();
    disposables.push(shieldGeo);
    const shieldMesh = new THREE.Mesh(shieldGeo, ivoryStoneMat);
    shieldMesh.position.z = 0.095;
    crestGroup.add(shieldMesh);

    // Part 5: Sculpted Anglican cross emblem centered on the shield
    const crossVertGeo = new THREE.BoxGeometry(0.11, 0.86, 0.07);
    const crossHorizGeo = new THREE.BoxGeometry(0.58, 0.11, 0.07);
    disposables.push(crossVertGeo, crossHorizGeo);
    const crossVert = new THREE.Mesh(crossVertGeo, brassMat);
    crossVert.position.set(0, 0.04, 0.165);
    const crossHoriz = new THREE.Mesh(crossHorizGeo, brassMat);
    crossHoriz.position.set(0, 0.18, 0.165);
    crestGroup.add(crossVert, crossHoriz);

    // Part 6: Four cardinal compass studs on the outer bezel
    const studGeo = new THREE.OctahedronGeometry(0.085, 0);
    disposables.push(studGeo);
    const studAngles = [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2];
    studAngles.forEach((angle) => {
      const stud = new THREE.Mesh(studGeo, brassMat);
      stud.position.set(Math.cos(angle) * 1.38, Math.sin(angle) * 1.38, 0.07);
      crestGroup.add(stud);
    });

    // Part 7: Two tilted orbiting Science & Arts rings
    const scienceOrbitGeo = new THREE.TorusGeometry(1.78, 0.022, 12, 72);
    const artsOrbitGeo = new THREE.TorusGeometry(1.94, 0.018, 12, 72);
    disposables.push(scienceOrbitGeo, artsOrbitGeo);

    const scienceOrbit = new THREE.Mesh(scienceOrbitGeo, orbitEmeraldMat);
    scienceOrbit.rotation.set(0.55, 0.35, 0);
    const artsOrbit = new THREE.Mesh(artsOrbitGeo, brassMat);
    artsOrbit.rotation.set(-0.5, -0.45, 0.2);
    scene.add(scienceOrbit, artsOrbit);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let targetRotX = 0.08;
    let targetRotY = -0.2;
    const clock = new THREE.Clock();

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetRotY = THREE.MathUtils.clamp(nx * 0.55, -0.65, 0.65);
      targetRotX = THREE.MathUtils.clamp(ny * 0.4, -0.45, 0.45);
    };

    const handlePointerLeave = () => {
      targetRotX = 0.08;
      targetRotY = -0.2;
    };

    container.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave);

    const resizeObserver = new ResizeObserver(() => {
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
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

      crestGroup.position.y = Math.sin(elapsed * 1.4) * 0.08;
      crestGroup.rotation.x = THREE.MathUtils.damp(crestGroup.rotation.x, targetRotX, 5.5, dt);
      crestGroup.rotation.y = THREE.MathUtils.damp(
        crestGroup.rotation.y,
        targetRotY + Math.sin(elapsed * 0.55) * 0.25,
        4.5,
        dt
      );

      scienceOrbit.rotation.z = elapsed * 0.32;
      artsOrbit.rotation.z = -elapsed * 0.24;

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
      crestGroup.rotation.set(0.08, -0.22, 0);
      renderer.render(scene, camera);
    } else {
      tick();
    }

    return () => {
      isDisposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative flex flex-col items-center">
      <div
        ref={mountRef}
        role="img"
        aria-label="Interactive 3D heritage crest representing Atta High School, Anglican faith, Science, and Arts"
        className="w-full h-[220px] sm:h-[260px] cursor-grab active:cursor-grabbing"
      />
      <p className="text-[11px] font-medium text-[#525B55] text-center">
        Interactive 3D Crest · Move pointer to tilt
      </p>
    </div>
  );
}
