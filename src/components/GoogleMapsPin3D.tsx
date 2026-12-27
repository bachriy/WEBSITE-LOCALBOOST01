import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface GoogleMapsPin3DProps {
  className?: string;
  ariaLabel?: string;
}

// Pre-allocated scratch helpers to avoid per-frame allocations.
const _targetQuat = new THREE.Quaternion();
const _euler = new THREE.Euler(0, 0, 0, 'YXZ');

function detectSoftwareGl(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createPinShape(): THREE.Shape {
  const shape = new THREE.Shape();
  // Iconic teardrop silhouette centered with tip near y = -1.65 and head centered around y = 0.25
  shape.moveTo(0, -1.65);
  shape.bezierCurveTo(0.28, -1.18, 0.96, -0.35, 1.0, 0.22);
  shape.absarc(0, 0.22, 1.0, 0, Math.PI, false);
  shape.bezierCurveTo(-0.96, -0.35, -0.28, -1.18, 0, -1.65);

  const hole = new THREE.Path();
  hole.absarc(0, 0.22, 0.48, 0, Math.PI * 2, true);
  shape.holes.push(hole);
  return shape;
}

function createStarShape(outerRadius: number, innerRadius: number): THREE.Shape {
  const shape = new THREE.Shape();
  const points = 5;
  for (let i = 0; i < points * 2; i += 1) {
    const angle = (i * Math.PI) / points + Math.PI / 2;
    const r = i % 2 === 0 ? outerRadius : innerRadius;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  return shape;
}

function createCompassDialTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const cx = size / 2;
    const cy = size / 2;

    // Deep slate circular base with subtle radial glow
    const bgGrad = ctx.createRadialGradient(cx, cy, 40, cx, cy, size * 0.49);
    bgGrad.addColorStop(0, 'rgba(22, 184, 166, 0.34)');
    bgGrad.addColorStop(0.32, 'rgba(15, 29, 54, 0.92)');
    bgGrad.addColorStop(0.75, 'rgba(9, 17, 33, 0.96)');
    bgGrad.addColorStop(1, 'rgba(5, 10, 20, 0.0)');
    ctx.fillStyle = bgGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, size * 0.49, 0, Math.PI * 2);
    ctx.fill();

    // Subtle city-grid crosshairs
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, size * 0.44, 0, Math.PI * 2);
    ctx.clip();
    ctx.strokeStyle = 'rgba(66, 133, 244, 0.18)';
    ctx.lineWidth = 2;
    const step = 64;
    for (let p = 0; p <= size; p += step) {
      ctx.beginPath();
      ctx.moveTo(p, 0);
      ctx.lineTo(p, size);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, p);
      ctx.lineTo(size, p);
      ctx.stroke();
    }
    ctx.restore();

    // Concentric radar rings
    const rings = [
      { r: size * 0.16, color: 'rgba(45, 212, 191, 0.72)', width: 3.5, dash: [] as number[] },
      { r: size * 0.27, color: 'rgba(66, 133, 244, 0.52)', width: 2.5, dash: [12, 10] },
      { r: size * 0.37, color: 'rgba(22, 184, 166, 0.58)', width: 3, dash: [] },
      { r: size * 0.445, color: 'rgba(244, 185, 66, 0.45)', width: 2.5, dash: [6, 14] },
    ];
    rings.forEach((ring) => {
      ctx.save();
      ctx.strokeStyle = ring.color;
      ctx.lineWidth = ring.width;
      ctx.setLineDash(ring.dash);
      ctx.beginPath();
      ctx.arc(cx, cy, ring.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    });

    // Precision degree tick marks around outer bezel
    for (let deg = 0; deg < 360; deg += 6) {
      const rad = (deg * Math.PI) / 180;
      const isMajor = deg % 30 === 0;
      const isCardinal = deg % 90 === 0;
      const inner = isCardinal ? size * 0.39 : isMajor ? size * 0.405 : size * 0.42;
      const outer = size * 0.44;
      ctx.strokeStyle = isCardinal
        ? 'rgba(244, 185, 66, 0.92)'
        : isMajor
        ? 'rgba(45, 212, 191, 0.78)'
        : 'rgba(148, 163, 184, 0.38)';
      ctx.lineWidth = isCardinal ? 4.5 : isMajor ? 2.8 : 1.5;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(rad) * inner, cy + Math.sin(rad) * inner);
      ctx.lineTo(cx + Math.cos(rad) * outer, cy + Math.sin(rad) * outer);
      ctx.stroke();
    }

    // Small glowing intersection nodes
    const nodes = [
      { a: 0.4, r: 0.27, c: '#2DD4BF' },
      { a: 1.9, r: 0.37, c: '#F4B942' },
      { a: 3.1, r: 0.27, c: '#4285F4' },
      { a: 4.5, r: 0.37, c: '#34A853' },
      { a: 5.5, r: 0.16, c: '#2DD4BF' },
    ];
    nodes.forEach((n) => {
      const x = cx + Math.cos(n.a) * (size * n.r);
      const y = cy + Math.sin(n.a) * (size * n.r);
      ctx.fillStyle = n.c;
      ctx.beginPath();
      ctx.arc(x, y, 7, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 4, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(2, 6, 16, 0.72)');
    grad.addColorStop(0.45, 'rgba(14, 122, 110, 0.22)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function GoogleMapsPin3D({
  className = '',
  ariaLabel = 'Interactive 3D Google Maps location pin',
}: GoogleMapsPin3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = Math.max(container.clientWidth, 280);
    const height = Math.max(container.clientHeight, 260);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Studio environment reflection for metallic & clearcoat materials on every device.
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 1.35, 8.2);
    camera.lookAt(0, 0.25, 0);

    // Three-point warm/cool studio lighting rig
    const hemiLight = new THREE.HemisphereLight(0x8ec5ff, 0x0b1629, 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.35);
    keyLight.position.set(4.5, 6.2, 5.4);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.width = 1024;
      keyLight.shadow.mapSize.height = 1024;
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 20;
      keyLight.shadow.camera.left = -4;
      keyLight.shadow.camera.right = 4;
      keyLight.shadow.camera.top = 4;
      keyLight.shadow.camera.bottom = -4;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x2dd4bf, 1.75);
    rimLight.position.set(-4.8, 3.0, -4.5);
    scene.add(rimLight);

    const accentPoint = new THREE.PointLight(0x4285f4, 2.6, 12, 1.6);
    accentPoint.position.set(0, -0.5, 2.8);
    scene.add(accentPoint);

    // Dispose trackers
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };
    const trackTex = <T extends THREE.Texture>(t: T): T => {
      textures.push(t);
      return t;
    };

    const rootGroup = new THREE.Group();
    rootGroup.position.set(0, 0.25, 0);
    scene.add(rootGroup);

    // ─── Pedestal Base Group (grounded compass radar disc) ──────────────
    const baseGroup = new THREE.Group();
    baseGroup.position.set(0, -1.55, 0);
    rootGroup.add(baseGroup);

    // Outer anodized slate plinth
    const plinthGeo = trackGeo(new THREE.CylinderGeometry(2.05, 2.28, 0.18, 64));
    const plinthMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x101c31,
        metalness: 0.62,
        roughness: 0.42,
      })
    );
    const plinth = new THREE.Mesh(plinthGeo, plinthMat);
    plinth.position.y = -0.11;
    plinth.receiveShadow = true;
    baseGroup.add(plinth);

    // Brushed metallic outer rim ring around plinth
    const plinthRimGeo = trackGeo(new THREE.TorusGeometry(2.05, 0.032, 16, 80));
    const plinthRimMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x16b8a6,
        emissiveIntensity: 0.55,
        metalness: 0.85,
        roughness: 0.2,
      })
    );
    const plinthRim = new THREE.Mesh(plinthRimGeo, plinthRimMat);
    plinthRim.rotation.x = Math.PI / 2;
    plinthRim.position.y = -0.02;
    baseGroup.add(plinthRim);

    // Procedural compass dial plate (with polygonOffset to avoid z-fighting)
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const dialTex = trackTex(createCompassDialTexture(maxAniso));
    const dialGeo = trackGeo(new THREE.CircleGeometry(2.02, 64));
    const dialMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: dialTex,
        transparent: true,
        roughness: 0.36,
        metalness: 0.25,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      })
    );
    const dialMesh = new THREE.Mesh(dialGeo, dialMat);
    dialMesh.rotation.x = -Math.PI / 2;
    dialMesh.position.y = 0.005;
    dialMesh.receiveShadow = true;
    baseGroup.add(dialMesh);

    // Soft radial contact shadow beneath floating pin tip
    const shadowTex = trackTex(createContactShadowTexture());
    const shadowGeo = trackGeo(new THREE.PlaneGeometry(2.2, 2.2));
    const shadowMat = trackMat(
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.85,
      })
    );
    const contactShadow = new THREE.Mesh(shadowGeo, shadowMat);
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.y = 0.015;
    baseGroup.add(contactShadow);

    // Expanding subtle radar ring on the base
    const radarRingGeo = trackGeo(new THREE.TorusGeometry(0.95, 0.018, 12, 64));
    const radarRingMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x2dd4bf,
        emissive: 0x16b8a6,
        emissiveIntensity: 1.35,
        transparent: true,
        opacity: 0.72,
        metalness: 0.3,
        roughness: 0.25,
      })
    );
    const radarRing = new THREE.Mesh(radarRingGeo, radarRingMat);
    radarRing.rotation.x = Math.PI / 2;
    radarRing.position.y = 0.03;
    baseGroup.add(radarRing);

    // ─── Floating Hero Pin Group (Composite Multi-Part 3D Pin) ──────────
    const pinGroup = new THREE.Group();
    pinGroup.position.set(0, 0.52, 0);
    rootGroup.add(pinGroup);

    // 1. Primary silhouette: Extruded beveled teardrop pin body
    const pinShape = createPinShape();
    const pinDepth = 0.42;
    const pinGeo = trackGeo(
      new THREE.ExtrudeGeometry(pinShape, {
        depth: pinDepth,
        bevelEnabled: true,
        bevelThickness: 0.14,
        bevelSize: 0.11,
        bevelSegments: 8,
        curveSegments: 40,
      })
    );
    pinGeo.translate(0, 0, -pinDepth / 2);
    pinGeo.computeVertexNormals();

    const pinBodyMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x16b8a6,
        emissive: 0x064e4b,
        emissiveIntensity: 0.25,
        metalness: 0.32,
        roughness: 0.18,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
      })
    );
    const pinBody = new THREE.Mesh(pinGeo, pinBodyMat);
    pinBody.castShadow = !isSoftwareGl;
    pinBody.receiveShadow = true;
    pinGroup.add(pinBody);

    // 2. Accent rear-edge chamfer shell (rich Google-blue silhouette contrast on side views)
    const trimGeo = trackGeo(
      new THREE.TorusGeometry(1.06, 0.045, 14, 64, Math.PI * 1.12)
    );
    const trimMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x4285f4,
        emissive: 0x1d4ed8,
        emissiveIntensity: 0.45,
        metalness: 0.85,
        roughness: 0.18,
      })
    );
    const headTrim = new THREE.Mesh(trimGeo, trimMat);
    headTrim.position.set(0, 0.22, 0);
    headTrim.rotation.z = -0.18;
    pinGroup.add(headTrim);

    // 3. Brushed champagne-gold inner aperture bezel (front & back)
    const bezelGeo = trackGeo(new THREE.TorusGeometry(0.49, 0.068, 20, 48));
    const goldMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xf4b942,
        emissive: 0x7a4e05,
        emissiveIntensity: 0.15,
        metalness: 0.94,
        roughness: 0.2,
      })
    );
    const frontBezel = new THREE.Mesh(bezelGeo, goldMat);
    frontBezel.position.set(0, 0.22, pinDepth / 2 + 0.12);
    pinGroup.add(frontBezel);

    const backBezel = new THREE.Mesh(bezelGeo, goldMat);
    backBezel.position.set(0, 0.22, -(pinDepth / 2 + 0.12));
    pinGroup.add(backBezel);

    // 4. Inner aperture glossy core orb (optical center beacon)
    const coreGeo = trackGeo(new THREE.SphereGeometry(0.32, 32, 32));
    const coreMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xe6fffc,
        emissive: 0x2dd4bf,
        emissiveIntensity: 0.55,
        metalness: 0.1,
        roughness: 0.06,
        clearcoat: 1.0,
      })
    );
    const coreOrb = new THREE.Mesh(coreGeo, coreMat);
    coreOrb.position.set(0, 0.22, 0);
    pinGroup.add(coreOrb);

    // 5. Metallic titanium needle tip cap grounded visually at the bottom point
    const tipGeo = trackGeo(new THREE.ConeGeometry(0.11, 0.34, 24));
    const titaniumMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xe2e8f0,
        metalness: 0.92,
        roughness: 0.22,
      })
    );
    const tipCap = new THREE.Mesh(tipGeo, titaniumMat);
    tipCap.rotation.x = Math.PI;
    tipCap.position.set(0, -1.78, 0);
    pinGroup.add(tipCap);

    // 6. Tilted orbital navigation rings around the pin
    const orbitGroup = new THREE.Group();
    orbitGroup.position.set(0, 0.18, 0);
    rootGroup.add(orbitGroup);

    const orbitRingGeo1 = trackGeo(new THREE.TorusGeometry(1.72, 0.016, 12, 96));
    const orbitRingMat1 = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x60a5fa,
        emissive: 0x2563eb,
        emissiveIntensity: 0.6,
        transparent: true,
        opacity: 0.72,
        metalness: 0.75,
        roughness: 0.22,
      })
    );
    const orbitRing1 = new THREE.Mesh(orbitRingGeo1, orbitRingMat1);
    orbitRing1.rotation.set(Math.PI * 0.44, 0.22, 0.1);
    orbitGroup.add(orbitRing1);

    const orbitRingGeo2 = trackGeo(new THREE.TorusGeometry(2.08, 0.012, 12, 96));
    const orbitRingMat2 = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x2dd4bf,
        emissive: 0x16b8a6,
        emissiveIntensity: 0.65,
        transparent: true,
        opacity: 0.55,
        metalness: 0.7,
        roughness: 0.25,
      })
    );
    const orbitRing2 = new THREE.Mesh(orbitRingGeo2, orbitRingMat2);
    orbitRing2.rotation.set(Math.PI * 0.56, -0.34, -0.18);
    orbitGroup.add(orbitRing2);

    // 7. Five orbiting golden 3D stars (representing 5-star Google Maps ratings)
    const starShape = createStarShape(0.18, 0.08);
    const starGeo = trackGeo(
      new THREE.ExtrudeGeometry(starShape, {
        depth: 0.06,
        bevelEnabled: true,
        bevelThickness: 0.025,
        bevelSize: 0.02,
        bevelSegments: 2,
      })
    );
    starGeo.center();

    const starMeshes: Array<{ mesh: THREE.Mesh; angle: number; radius: number; yOffset: number }> = [];
    for (let i = 0; i < 5; i += 1) {
      const mesh = new THREE.Mesh(starGeo, goldMat);
      const angle = (i / 5) * Math.PI * 2;
      const radius = 1.72;
      const yOffset = Math.sin(angle * 2) * 0.22;
      orbitGroup.add(mesh);
      starMeshes.push({ mesh, angle, radius, yOffset });
    }

    // 8. Instanced ambient floating geo-nodes for depth
    const nodeCount = 28;
    const nodeGeo = trackGeo(new THREE.OctahedronGeometry(0.045, 0));
    const nodeMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0x16b8a6,
        emissiveIntensity: 0.55,
        roughness: 0.25,
        metalness: 0.55,
      })
    );
    const nodesMesh = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    const dummy = new THREE.Object3D();
    const palette = [
      new THREE.Color(0x2dd4bf),
      new THREE.Color(0x60a5fa),
      new THREE.Color(0xf4b942),
      new THREE.Color(0x34d399),
    ];
    for (let i = 0; i < nodeCount; i += 1) {
      const a = (i / nodeCount) * Math.PI * 2;
      const dist = 2.0 + (i % 5) * 0.34;
      const y = ((i % 7) - 3) * 0.42;
      dummy.position.set(Math.cos(a) * dist, y, Math.sin(a) * dist * 0.72);
      const s = 0.7 + (i % 4) * 0.25;
      dummy.scale.set(s, s, s);
      dummy.rotation.set(i * 0.5, i * 0.8, 0);
      dummy.updateMatrix();
      nodesMesh.setMatrixAt(i, dummy.matrix);
      nodesMesh.setColorAt(i, palette[i % palette.length]);
    }
    nodesMesh.instanceMatrix.needsUpdate = true;
    if (nodesMesh.instanceColor) nodesMesh.instanceColor.needsUpdate = true;
    nodesMesh.computeBoundingSphere();
    rootGroup.add(nodesMesh);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // ─── Interaction (drag spin + gentle pointer parallax) ──────────────
    let isDragging = false;
    let lastX = 0;
    let dragYawOffset = 0;
    let targetDragYaw = 0;
    let pointerX = 0;
    let pointerY = 0;
    let curTiltX = 0;
    let curTiltY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
      container.style.cursor = 'grabbing';
    };
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        pointerX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointerY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      }
      if (isDragging) {
        const dx = e.clientX - lastX;
        lastX = e.clientX;
        targetDragYaw += dx * 0.011;
      }
    };
    const onPointerUp = () => {
      isDragging = false;
      container.style.cursor = 'grab';
    };
    const onPointerLeave = () => {
      isDragging = false;
      pointerX = 0;
      pointerY = 0;
      container.style.cursor = 'grab';
    };

    container.style.cursor = 'grab';
    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    container.addEventListener('pointerleave', onPointerLeave);

    // ─── Resize handling ────────────────────────────────────────────────
    const ro = new ResizeObserver(() => {
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    // ─── Animation loop with software-WebGL pacing ──────────────────────
    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();
    let elapsed = 0;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const delta = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += delta;

      // Damped interactive drag & subtle pointer parallax
      dragYawOffset = THREE.MathUtils.damp(dragYawOffset, targetDragYaw, 5.5, delta);
      curTiltX = THREE.MathUtils.damp(curTiltX, pointerY * 0.14, 4.0, delta);
      curTiltY = THREE.MathUtils.damp(curTiltY, pointerX * 0.24, 4.0, delta);

      // Smooth idle hover & gentle sculptural spin on the Google Maps pin
      const floatY = Math.sin(elapsed * 1.45) * 0.14;
      pinGroup.position.y = 0.52 + floatY;
      _euler.set(curTiltX * 0.65, elapsed * 0.55 + dragYawOffset + curTiltY, 0);
      _targetQuat.setFromEuler(_euler);
      pinGroup.quaternion.copy(_targetQuat);

      // Core orb gentle breathing glow
      coreMat.emissiveIntensity = 0.52 + Math.sin(elapsed * 2.2) * 0.18;

      // Compass base slowly counter-rotates for rich depth
      dialMesh.rotation.z = -elapsed * 0.08;

      // Expanding subtle radar ring wave on the pedestal base
      const radarPhase = (elapsed * 0.55) % 1;
      const radarScale = 0.35 + radarPhase * 1.7;
      radarRing.scale.set(radarScale, radarScale, 1);
      radarRingMat.opacity = (1 - radarPhase) * 0.72;

      // Contact shadow scales softly with pin altitude
      const shadowScale = 1 - floatY * 0.55;
      contactShadow.scale.set(shadowScale, shadowScale, 1);

      // Orbit rings & 5 floating golden stars
      orbitGroup.rotation.y = elapsed * 0.22 + dragYawOffset * 0.35;
      orbitRing2.rotation.z = -0.18 + Math.sin(elapsed * 0.6) * 0.08;
      for (let i = 0; i < starMeshes.length; i += 1) {
        const s = starMeshes[i];
        const a = s.angle + elapsed * 0.38;
        s.mesh.position.set(
          Math.cos(a) * s.radius,
          s.yOffset + Math.sin(elapsed * 1.6 + i) * 0.09,
          Math.sin(a) * s.radius * 0.92
        );
        s.mesh.rotation.y = elapsed * 0.9 + i * 0.8;
      }

      // Ambient instanced nodes gently rotate
      nodesMesh.rotation.y = -elapsed * 0.06;

      renderer.render(scene, camera);
      if (isSoftwareGl) afterDraw(tick);
      else frameId = window.requestAnimationFrame(tick);
    };

    tick();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      ro.disconnect();
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      container.removeEventListener('pointerleave', onPointerLeave);

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      role="img"
      aria-label={ariaLabel}
      className={`select-none touch-none ${className}`}
    />
  );
}
