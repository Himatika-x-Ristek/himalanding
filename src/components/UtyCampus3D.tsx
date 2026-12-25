import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { Sky } from 'three/examples/jsm/objects/Sky.js';
import { computeCampusCameraPose } from '../hooks/camera3dMath';
import { clamp, computePinnedProgress, lerp } from '../hooks/parallaxMath';

interface UtyCampus3DProps {
  modelUrl: string;
  fallbackImageUrl: string;
  stageElementRef: React.RefObject<HTMLElement | null>;
}

interface FlagWaveTarget {
  attr: THREE.BufferAttribute;
  base: Float32Array;
  mask: Uint8Array;
}

function createRadialGroundAlphaTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(
    size * 0.5,
    size * 0.52,
    size * 0.22,
    size * 0.5,
    size * 0.52,
    size * 0.49
  );
  grad.addColorStop(0, '#ffffff');
  grad.addColorStop(0.55, '#d8d8d8');
  grad.addColorStop(0.82, '#404040');
  grad.addColorStop(1, '#000000');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Physical atmospheric sky cubemap for realistic glass window & ceramic tile reflections
 * without any artificial bloom halo.
 */
function createPhysicalSkyEnvironment(
  renderer: THREE.WebGLRenderer,
  sunDirection: THREE.Vector3
): THREE.Texture {
  const sky = new Sky();
  sky.scale.setScalar(450);
  const u = sky.material.uniforms;
  u['turbidity'].value = 3.6;
  u['rayleigh'].value = 2.0;
  u['mieCoefficient'].value = 0.004;
  u['mieDirectionalG'].value = 0.8;
  u['sunPosition'].value.copy(sunDirection);

  const skyScene = new THREE.Scene();
  skyScene.add(sky);

  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const envRT = pmrem.fromScene(skyScene, 0.02);
  pmrem.dispose();
  sky.geometry.dispose();
  sky.material.dispose();
  return envRT.texture;
}

export function UtyCampus3D({ modelUrl, fallbackImageUrl, stageElementRef }: UtyCampus3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'fallback'>('loading');

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isMobile = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setStatus('fallback');
      return;
    }

    const dpr = Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.90;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    renderer.domElement.className = 'h-full w-full block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Side-lit 76-deg Golden Afternoon Sun: sculpts deep 3D shadows across roof slopes, curved bay & pilasters
    const sunElevationRad = THREE.MathUtils.degToRad(22);
    const sunAzimuthRad = THREE.MathUtils.degToRad(76);
    const sunDir = new THREE.Vector3(
      Math.cos(sunElevationRad) * Math.sin(sunAzimuthRad),
      Math.sin(sunElevationRad),
      Math.cos(sunElevationRad) * Math.cos(sunAzimuthRad)
    ).normalize();

    const envTex = createPhysicalSkyEnvironment(renderer, sunDir);
    scene.environment = envTex;
    scene.environmentIntensity = 0.36;

    const camera = new THREE.PerspectiveCamera(
      isMobile ? 48 : 38,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.5,
      280
    );

    // Restrained sky bounce so shadow sides stay rich, cool, and dimensional (1:5 sun-to-shadow ratio)
    const hemiLight = new THREE.HemisphereLight(0xc8e0f8, 0x162030, 0.34);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xffe6c2, 2.75);
    sunLight.position.copy(sunDir).multiplyScalar(68);
    sunLight.castShadow = true;
    const shadowRes = isMobile ? 1024 : 2048;
    sunLight.shadow.mapSize.set(shadowRes, shadowRes);
    sunLight.shadow.camera.near = 8;
    sunLight.shadow.camera.far = 165;
    sunLight.shadow.camera.left = -54;
    sunLight.shadow.camera.right = 54;
    sunLight.shadow.camera.top = 54;
    sunLight.shadow.camera.bottom = -54;
    sunLight.shadow.bias = -0.0004;
    sunLight.shadow.normalBias = 0.018;
    scene.add(sunLight);

    const fillLight = new THREE.DirectionalLight(0x6fa8dc, 0.16);
    fillLight.position.set(-38, 16, 10);
    scene.add(fillLight);

    // Warm interior entrance glow under main dark andesite portico
    const lobbyLight = new THREE.PointLight(0xffae52, 6.5, 12, 1.8);
    lobbyLight.position.set(0, 2.4, 9.2);
    scene.add(lobbyLight);

    let disposed = false;
    let modelLoaded = false;
    let inViewport = true;
    let rafId = 0;

    const flagTargets: FlagWaveTarget[] = [];
    const foliageMeshes: THREE.Mesh[] = [];

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
    let reducedMotion = motionQuery.matches;

    let targetScroll = 0;
    let curScroll = 0;
    let targetMx = 0;
    let curMx = 0;
    let targetMy = 0;
    let curMy = 0;

    const startTime = performance.now();

    const renderFrame = (now: number) => {
      rafId = 0;
      if (disposed || !modelLoaded || !inViewport) return;

      const elapsedSec = (now - startTime) * 0.001;
      const blendFactor = reducedMotion ? 1 : 0.095;

      curScroll = lerp(curScroll, targetScroll, blendFactor);
      curMx = lerp(curMx, targetMx, 0.075);
      curMy = lerp(curMy, targetMy, 0.075);

      if (!reducedMotion) {
        for (const ft of flagTargets) {
          const arr = ft.attr.array as Float32Array;
          const base = ft.base;
          for (let i = 0; i < ft.mask.length; i++) {
            if (!ft.mask[i]) continue;
            const i3 = i * 3;
            const x0 = base[i3];
            const dist = Math.max(0, x0 - 0.05);
            const wave =
              Math.sin(elapsedSec * 4.5 - dist * 3.8) * 0.14 * dist +
              Math.sin(elapsedSec * 7.4 - dist * 6.2) * 0.035 * dist;
            arr[i3 + 2] = base[i3 + 2] + wave;
          }
          ft.attr.needsUpdate = true;
        }

        for (let i = 0; i < foliageMeshes.length; i++) {
          foliageMeshes[i].rotation.z = Math.sin(elapsedSec * 1.1 + i) * 0.003;
        }

        sunLight.position.x = sunDir.x * 68 + Math.sin(elapsedSec * 0.3) * 2.0;
      }

      const pose = computeCampusCameraPose(
        curScroll,
        curMx,
        curMy,
        false,
        reducedMotion,
        elapsedSec
      );

      camera.position.set(pose.position.x, pose.position.y, pose.position.z);
      camera.lookAt(pose.target.x, pose.target.y, pose.target.z);

      renderer.render(scene, camera);

      if (!reducedMotion && inViewport) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const startLoop = () => {
      if (!rafId && !disposed && modelLoaded && inViewport) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const groundAlphaTex = createRadialGroundAlphaTexture();
    const loader = new GLTFLoader();
    loader.load(
      modelUrl,
      (gltf) => {
        if (disposed) return;
        gltf.scene.traverse((child) => {
          if (!(child as THREE.Mesh).isMesh) return;
          const mesh = child as THREE.Mesh;
          mesh.castShadow = true;
          mesh.receiveShadow = true;

          const mat = mesh.material as THREE.MeshStandardMaterial | undefined;
          if (mat && mat.isMeshStandardMaterial) {
            if (mesh.geometry.attributes.color) {
              mat.vertexColors = true;
            }
            // Improve texture sharpness at oblique roof & wall angles
            const maps = [mat.map, mat.normalMap, mat.roughnessMap];
            const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
            for (const tex of maps) {
              if (tex) tex.anisotropy = maxAniso;
            }

            if (mesh.name.includes('Glass')) {
              mat.envMapIntensity = 1.45;
            } else if (mesh.name.includes('Terracotta')) {
              mat.envMapIntensity = 0.40;
            } else if (mesh.name.includes('WarmLamps')) {
              mat.emissiveIntensity = 1.4;
            } else if (mesh.name.includes('Portico_UTY') || mesh.name.includes('Text')) {
              mat.emissiveIntensity = 0.18;
            } else {
              mat.envMapIntensity = 0.32;
            }
            mat.needsUpdate = true;
          }

          if (mesh.name.includes('Asphalt')) {
            mesh.castShadow = false;
            const geom = mesh.geometry;
            geom.computeBoundingBox();
            const bb = geom.boundingBox;
            const pos = geom.attributes.position;
            if (bb && pos) {
              const spanX = Math.max(1, bb.max.x - bb.min.x);
              const spanZ = Math.max(1, bb.max.z - bb.min.z);
              const uv2 = new Float32Array(pos.count * 2);
              for (let i = 0; i < pos.count; i++) {
                uv2[i * 2] = (pos.getX(i) - bb.min.x) / spanX;
                uv2[i * 2 + 1] = 1 - (pos.getZ(i) - bb.min.z) / spanZ;
              }
              geom.setAttribute('uv1', new THREE.BufferAttribute(uv2, 2));
            }
            const oldMat = mesh.material as THREE.MeshStandardMaterial;
            const fadedMat = oldMat.clone();
            fadedMat.alphaMap = groundAlphaTex;
            fadedMat.alphaMap.channel = 1;
            fadedMat.transparent = true;
            fadedMat.depthWrite = false;
            mesh.material = fadedMat;
          }

          if (mesh.name.includes('FlagRed') || mesh.name.includes('MosqueDome')) {
            const posAttr = mesh.geometry.attributes.position as THREE.BufferAttribute | undefined;
            if (posAttr) {
              const mask = new Uint8Array(posAttr.count);
              let hasFlagVerts = false;
              for (let i = 0; i < posAttr.count; i++) {
                if (posAttr.getX(i) < 4 && posAttr.getZ(i) > 12) {
                  mask[i] = 1;
                  hasFlagVerts = true;
                }
              }
              if (hasFlagVerts) {
                flagTargets.push({
                  attr: posAttr,
                  base: new Float32Array(posAttr.array as Float32Array),
                  mask,
                });
              }
            }
          }

          if (mesh.name.includes('Trees')) {
            foliageMeshes.push(mesh);
          }
        });

        scene.add(gltf.scene);
        modelLoaded = true;
        setStatus('ready');
        onScroll();
        startLoop();
      },
      undefined,
      () => {
        if (!disposed) setStatus('fallback');
      }
    );

    const onScroll = () => {
      const stage = stageElementRef.current;
      if (!stage) return;
      const rect = stage.getBoundingClientRect();
      targetScroll = computePinnedProgress(
        rect.top,
        stage.offsetHeight,
        window.innerHeight,
        reducedMotion
      );
      startLoop();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (reducedMotion || coarsePointer) return;
      targetMx = clamp((e.clientX / window.innerWidth - 0.5) * 2, -1, 1);
      targetMy = clamp((e.clientY / window.innerHeight - 0.5) * 2, -1, 1);
      startLoop();
    };

    const onResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth;
      const h = Math.max(1, container.clientHeight);
      camera.fov = window.innerWidth < 768 ? 48 : 38;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      startLoop();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        inViewport = entries[0]?.isIntersecting ?? true;
        if (inViewport) startLoop();
      },
      { threshold: 0.01 }
    );
    observer.observe(container);

    const onMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      if (reducedMotion) {
        targetScroll = 0;
        targetMx = 0;
        targetMy = 0;
      }
      startLoop();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    if (!coarsePointer) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
    }
    motionQuery.addEventListener('change', onMotionChange);

    return () => {
      disposed = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
      motionQuery.removeEventListener('change', onMotionChange);
      groundAlphaTex.dispose();
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [modelUrl, stageElementRef]);

  return (
    <div ref={containerRef} className="relative h-full w-full">
      {status !== 'ready' && (
        <img
          src={fallbackImageUrl}
          alt="Gedung Kampus 1 Universitas Teknologi Yogyakarta"
          className={`pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-[74vh] w-full max-w-[1680px] object-cover object-bottom transition-opacity duration-500 sm:h-[84vh] lg:h-[90vh] ${
            status === 'loading' ? 'opacity-70' : 'opacity-100'
          }`}
        />
      )}
    </div>
  );
}
