import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface CrmEcosystem3DProps {
  className?: string;
  ariaLabel?: string;
}

const _euler = new THREE.Euler(0, 0, 0, 'YXZ');
const _quat = new THREE.Quaternion();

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

function roundedRectShape(w: number, h: number, r: number): THREE.Shape {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

function createStarShape(outerR: number, innerR: number): THREE.Shape {
  const s = new THREE.Shape();
  for (let i = 0; i < 10; i += 1) {
    const a = (i * Math.PI) / 5 + Math.PI / 2;
    const r = i % 2 === 0 ? outerR : innerR;
    const px = Math.cos(a) * r;
    const py = Math.sin(a) * r;
    if (i === 0) s.moveTo(px, py);
    else s.lineTo(px, py);
  }
  s.closePath();
  return s;
}

function createModuleCardTexture(
  title: string,
  subtitle: string,
  accentHex: string,
  kind: 'clients' | 'voice' | 'reviews' | 'social',
  maxAnisotropy: number
): THREE.CanvasTexture {
  const w = 512;
  const h = 340;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    // Rich dark card surface
    ctx.fillStyle = '#0D1729';
    ctx.fillRect(0, 0, w, h);

    // Subtle top accent bar
    ctx.fillStyle = accentHex;
    ctx.fillRect(0, 0, w, 14);

    // Soft corner glow
    const grad = ctx.createRadialGradient(w * 0.85, h * 0.12, 10, w * 0.85, h * 0.12, 220);
    grad.addColorStop(0, `${accentHex}38`);
    grad.addColorStop(1, 'rgba(13,23,41,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Border frame
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, w - 4, h - 4);

    // Typography
    ctx.fillStyle = '#F8FAFC';
    ctx.font = '700 34px Manrope, system-ui, sans-serif';
    ctx.fillText(title, 34, 78);

    ctx.fillStyle = '#94A3B8';
    ctx.font = '500 22px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(subtitle, 34, 116);

    // Domain visual motif
    if (kind === 'clients') {
      // Mini list rows + map pin accent
      for (let i = 0; i < 3; i += 1) {
        const y = 152 + i * 50;
        ctx.fillStyle = 'rgba(255,255,255,0.06)';
        ctx.fillRect(34, y, 444, 38);
        ctx.fillStyle = i === 0 ? accentHex : '#64748B';
        ctx.beginPath();
        ctx.arc(58, y + 19, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(226,232,240,0.75)';
        ctx.fillRect(82, y + 13, 180 + (i % 2) * 50, 12);
        ctx.fillStyle = 'rgba(45,212,191,0.45)';
        ctx.fillRect(380, y + 12, 74, 14);
      }
    } else if (kind === 'voice') {
      // Soundwave bars
      const bars = [26, 48, 86, 112, 70, 96, 122, 78, 54, 98, 66, 42, 74, 36];
      bars.forEach((bh, i) => {
        const bx = 40 + i * 31;
        const by = 228 - bh / 2;
        ctx.fillStyle = i % 3 === 0 ? '#60A5FA' : accentHex;
        ctx.fillRect(bx, by, 18, bh);
      });
    } else if (kind === 'reviews') {
      // 5 golden stars + review quote lines
      for (let i = 0; i < 5; i += 1) {
        const sx = 54 + i * 52;
        const sy = 186;
        ctx.fillStyle = '#F4B942';
        ctx.beginPath();
        for (let p = 0; p < 10; p += 1) {
          const a = (p * Math.PI) / 5 - Math.PI / 2;
          const r = p % 2 === 0 ? 19 : 8;
          const px = sx + Math.cos(a) * r;
          const py = sy + Math.sin(a) * r;
          if (p === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
      }
      ctx.fillStyle = 'rgba(226,232,240,0.75)';
      ctx.fillRect(34, 232, 390, 14);
      ctx.fillStyle = 'rgba(148,163,184,0.5)';
      ctx.fillRect(34, 260, 290, 12);
    } else {
      // Mini calendar grid
      const cols = 7;
      const rows = 3;
      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          const cx = 34 + c * 64;
          const cy = 152 + r * 52;
          const active = (r === 0 && (c === 1 || c === 4)) || (r === 1 && (c === 2 || c === 5)) || (r === 2 && c === 3);
          ctx.fillStyle = active ? accentHex : 'rgba(255,255,255,0.08)';
          ctx.fillRect(cx, cy, 52, 40);
        }
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

function createCenterHubTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const cx = size / 2;
    const cy = size / 2;
    const grad = ctx.createRadialGradient(cx, cy, 24, cx, cy, 240);
    grad.addColorStop(0, '#132A3E');
    grad.addColorStop(0.6, '#0B1628');
    grad.addColorStop(1, '#060D19');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    // Subtle concentric circles
    [95, 148, 200].forEach((r, idx) => {
      ctx.strokeStyle = idx === 1 ? 'rgba(22,184,166,0.55)' : 'rgba(97,142,255,0.28)';
      ctx.lineWidth = idx === 1 ? 4 : 2;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    });

    ctx.fillStyle = '#2DD4BF';
    ctx.font = '800 58px Manrope, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('CRM', cx, cy - 2);
    ctx.fillStyle = '#E2E8F0';
    ctx.font = '700 32px "JetBrains Mono", monospace';
    ctx.fillText('25 TOOLS', cx, cy + 44);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

function createBaseRingTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const cx = size / 2;
    const cy = size / 2;
    const bg = ctx.createRadialGradient(cx, cy, 40, cx, cy, size * 0.48);
    bg.addColorStop(0, 'rgba(22,184,166,0.22)');
    bg.addColorStop(0.55, 'rgba(15,29,54,0.65)');
    bg.addColorStop(1, 'rgba(5,10,20,0)');
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.arc(cx, cy, size * 0.48, 0, Math.PI * 2);
    ctx.fill();

    [0.18, 0.3, 0.41].forEach((frac, i) => {
      ctx.strokeStyle = i === 1 ? 'rgba(97,142,255,0.45)' : 'rgba(45,212,191,0.5)';
      ctx.lineWidth = i === 1 ? 2.5 : 3;
      ctx.setLineDash(i === 2 ? [10, 14] : []);
      ctx.beginPath();
      ctx.arc(cx, cy, size * frac, 0, Math.PI * 2);
      ctx.stroke();
    });
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

export function CrmEcosystem3D({
  className = '',
  ariaLabel = 'Interactive 3D LocalBoost CRM ecosystem',
}: CrmEcosystem3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = Math.max(container.clientWidth, 300);
    const height = Math.max(container.clientHeight, 300);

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

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 100);
    camera.position.set(0, 2.25, 9.4);
    camera.lookAt(0, 0.1, 0);

    const hemi = new THREE.HemisphereLight(0x93c5fd, 0x0b1629, 0.95);
    scene.add(hemi);

    const key = new THREE.DirectionalLight(0xfff4e0, 2.1);
    key.position.set(5, 7, 6);
    scene.add(key);

    const rim = new THREE.DirectionalLight(0x2dd4bf, 1.65);
    rim.position.set(-5, 3, -5);
    scene.add(rim);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];
    const tGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const tMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };
    const tTex = <T extends THREE.Texture>(t: T): T => {
      textures.push(t);
      return t;
    };

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const root = new THREE.Group();
    scene.add(root);

    // Base radar disc
    const baseTex = tTex(createBaseRingTexture(maxAniso));
    const baseGeo = tGeo(new THREE.CircleGeometry(3.75, 64));
    const baseMat = tMat(
      new THREE.MeshBasicMaterial({
        map: baseTex,
        transparent: true,
        depthWrite: false,
      })
    );
    const baseDisc = new THREE.Mesh(baseGeo, baseMat);
    baseDisc.rotation.x = -Math.PI / 2;
    baseDisc.position.y = -1.65;
    root.add(baseDisc);

    // Center hub core assembly
    const hubGroup = new THREE.Group();
    root.add(hubGroup);

    const hubShape = roundedRectShape(1.9, 1.9, 0.36);
    const hubGeo = tGeo(
      new THREE.ExtrudeGeometry(hubShape, {
        depth: 0.42,
        bevelEnabled: true,
        bevelThickness: 0.08,
        bevelSize: 0.06,
        bevelSegments: 4,
      })
    );
    hubGeo.translate(0, 0, -0.21);

    const titaniumMat = tMat(
      new THREE.MeshStandardMaterial({
        color: 0x16243d,
        metalness: 0.78,
        roughness: 0.24,
      })
    );
    const hubBody = new THREE.Mesh(hubGeo, titaniumMat);
    hubGroup.add(hubBody);

    // Glowing teal collar ring framing hub
    const collarGeo = tGeo(new THREE.TorusGeometry(1.32, 0.032, 16, 80));
    const collarMat = tMat(
      new THREE.MeshStandardMaterial({
        color: 0x2dd4bf,
        emissive: 0x16b8a6,
        emissiveIntensity: 0.9,
        metalness: 0.5,
        roughness: 0.2,
      })
    );
    const collar = new THREE.Mesh(collarGeo, collarMat);
    collar.rotation.x = Math.PI * 0.48;
    hubGroup.add(collar);

    // Front & back display faces on center hub
    const hubTex = tTex(createCenterHubTexture(maxAniso));
    const faceGeo = tGeo(new THREE.PlaneGeometry(1.68, 1.68));
    const faceMat = tMat(
      new THREE.MeshStandardMaterial({
        map: hubTex,
        roughness: 0.22,
        metalness: 0.2,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      })
    );
    const frontFace = new THREE.Mesh(faceGeo, faceMat);
    frontFace.position.z = 0.295;
    hubGroup.add(frontFace);

    const backFace = new THREE.Mesh(faceGeo, faceMat);
    backFace.rotation.y = Math.PI;
    backFace.position.z = -0.295;
    hubGroup.add(backFace);

    // Four orbital floating service module cards
    const moduleSpecs: Array<{
      title: string;
      subtitle: string;
      accent: string;
      kind: 'clients' | 'voice' | 'reviews' | 'social';
      pos: [number, number, number];
      rotY: number;
    }> = [
      { title: 'Clients & Maps', subtitle: 'OCR · GPS · Calls', accent: '#16B8A6', kind: 'clients', pos: [-2.65, 0.72, 0.9], rotY: 0.36 },
      { title: 'Voice AI', subtitle: '8 Voices · SMS', accent: '#618EFF', kind: 'voice', pos: [2.75, 0.65, 0.65], rotY: -0.38 },
      { title: 'Reviews 5★', subtitle: 'Cards · Alerts · AI', accent: '#F4B942', kind: 'reviews', pos: [-2.25, -0.78, -1.25], rotY: 0.52 },
      { title: 'Social Planner', subtitle: 'Feed · Story · Calendar', accent: '#A78BFA', kind: 'social', pos: [2.35, -0.72, -1.15], rotY: -0.5 },
    ];

    const orbitGroup = new THREE.Group();
    root.add(orbitGroup);

    const cardBodyGeo = tGeo(
      new THREE.ExtrudeGeometry(roundedRectShape(1.92, 1.28, 0.14), {
        depth: 0.08,
        bevelEnabled: true,
        bevelThickness: 0.025,
        bevelSize: 0.02,
        bevelSegments: 2,
      })
    );
    cardBodyGeo.translate(0, 0, -0.04);

    const cardShellMat = tMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x0f1a2e,
        metalness: 0.62,
        roughness: 0.25,
        clearcoat: 0.85,
        clearcoatRoughness: 0.12,
      })
    );
    const cardFaceGeo = tGeo(new THREE.PlaneGeometry(1.78, 1.16));

    const floatingCards: Array<{ group: THREE.Group; baseY: number; phase: number }> = [];

    moduleSpecs.forEach((spec, idx) => {
      const g = new THREE.Group();
      g.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);
      g.rotation.y = spec.rotY;

      const shell = new THREE.Mesh(cardBodyGeo, cardShellMat);
      g.add(shell);

      const tex = tTex(createModuleCardTexture(spec.title, spec.subtitle, spec.accent, spec.kind, maxAniso));
      const cMat = tMat(
        new THREE.MeshStandardMaterial({
          map: tex,
          roughness: 0.24,
          metalness: 0.12,
          polygonOffset: true,
          polygonOffsetFactor: -1,
          polygonOffsetUnits: -1,
        })
      );
      const fMesh = new THREE.Mesh(cardFaceGeo, cMat);
      fMesh.position.z = 0.068;
      g.add(fMesh);

      // Connective glowing fiber tube from hub to card
      const start = new THREE.Vector3(0, 0, 0);
      const mid = new THREE.Vector3(spec.pos[0] * 0.48, spec.pos[1] * 0.5 + 0.35, spec.pos[2] * 0.48);
      const end = new THREE.Vector3(spec.pos[0], spec.pos[1], spec.pos[2]);
      const curve = new THREE.CatmullRomCurve3([start, mid, end]);
      const tubeGeo = tGeo(new THREE.TubeGeometry(curve, 24, 0.018, 8, false));
      const tubeMat = tMat(
        new THREE.MeshStandardMaterial({
          color: spec.accent,
          emissive: spec.accent,
          emissiveIntensity: 0.65,
          transparent: true,
          opacity: 0.72,
          roughness: 0.3,
        })
      );
      const tube = new THREE.Mesh(tubeGeo, tubeMat);
      orbitGroup.add(tube);

      orbitGroup.add(g);
      floatingCards.push({ group: g, baseY: spec.pos[1], phase: idx * 1.35 });
    });

    // Golden 3D star accent hovering near top center-left
    const starGeo = tGeo(
      new THREE.ExtrudeGeometry(createStarShape(0.24, 0.11), {
        depth: 0.08,
        bevelEnabled: true,
        bevelThickness: 0.03,
        bevelSize: 0.02,
        bevelSegments: 2,
      })
    );
    starGeo.center();
    const goldMat = tMat(
      new THREE.MeshStandardMaterial({
        color: 0xf4b942,
        emissive: 0x7a4e05,
        emissiveIntensity: 0.25,
        metalness: 0.94,
        roughness: 0.18,
      })
    );
    const heroStar = new THREE.Mesh(starGeo, goldMat);
    heroStar.position.set(0, 1.72, 0.45);
    root.add(heroStar);

    // Instanced subtle ambient data nodes
    const nodeCount = 28;
    const nodeGeo = tGeo(new THREE.OctahedronGeometry(0.048, 0));
    const nodeMat = tMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0x16b8a6,
        emissiveIntensity: 0.5,
        roughness: 0.25,
        metalness: 0.5,
      })
    );
    const nodes = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    const dummy = new THREE.Object3D();
    const colors = [
      new THREE.Color(0x2dd4bf),
      new THREE.Color(0x618eff),
      new THREE.Color(0xf4b942),
      new THREE.Color(0xa78bfa),
    ];
    for (let i = 0; i < nodeCount; i += 1) {
      const a = (i / nodeCount) * Math.PI * 2;
      const dist = 3.2 + (i % 4) * 0.35;
      const y = ((i % 5) - 2) * 0.55;
      dummy.position.set(Math.cos(a) * dist, y, Math.sin(a) * dist * 0.72);
      const s = 0.75 + (i % 3) * 0.3;
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      nodes.setMatrixAt(i, dummy.matrix);
      nodes.setColorAt(i, colors[i % colors.length]);
    }
    nodes.instanceMatrix.needsUpdate = true;
    if (nodes.instanceColor) nodes.instanceColor.needsUpdate = true;
    nodes.computeBoundingSphere();
    root.add(nodes);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Drag-to-spin & gentle pointer parallax
    let isDragging = false;
    let lastX = 0;
    let yaw = 0;
    let targetYaw = 0;
    let px = 0;
    let py = 0;
    let curTiltX = 0;
    let curTiltY = 0;

    const onDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
      container.style.cursor = 'grabbing';
    };
    const onMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        px = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        py = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      }
      if (isDragging) {
        targetYaw += (e.clientX - lastX) * 0.008;
        lastX = e.clientX;
      }
    };
    const onUp = () => {
      isDragging = false;
      container.style.cursor = 'grab';
    };
    const onLeave = () => {
      isDragging = false;
      px = 0;
      py = 0;
      container.style.cursor = 'grab';
    };

    container.style.cursor = 'grab';
    container.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp);
    container.addEventListener('pointerleave', onLeave);

    const ro = new ResizeObserver(() => {
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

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
        const st = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (st === gl.UNSIGNALED) frameId = window.setTimeout(poll, 5);
        else {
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

      yaw = THREE.MathUtils.damp(yaw, targetYaw, 5, delta);
      curTiltX = THREE.MathUtils.damp(curTiltX, py * 0.1, 3.8, delta);
      curTiltY = THREE.MathUtils.damp(curTiltY, px * 0.18, 3.8, delta);

      _euler.set(curTiltX, Math.sin(elapsed * 0.32) * 0.24 + yaw + curTiltY, 0);
      _quat.setFromEuler(_euler);
      root.quaternion.copy(_quat);

      hubGroup.position.y = Math.sin(elapsed * 1.15) * 0.08;
      collar.rotation.z = elapsed * 0.35;
      baseDisc.rotation.z = -elapsed * 0.06;

      heroStar.rotation.y = elapsed * 1.1;
      heroStar.position.y = 1.72 + Math.sin(elapsed * 1.8) * 0.09;

      for (let i = 0; i < floatingCards.length; i += 1) {
        const fc = floatingCards[i];
        fc.group.position.y = fc.baseY + Math.sin(elapsed * 1.2 + fc.phase) * 0.1;
      }

      nodes.rotation.y = elapsed * 0.05;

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
      container.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      container.removeEventListener('pointerleave', onLeave);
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
