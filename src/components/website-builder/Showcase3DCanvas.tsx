import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Sun, Moon, RotateCcw, Pause, Play, SlidersHorizontal, ChevronDown } from 'lucide-react';
import type { Wb3dPreset } from '../../types/websiteBuilder';

export interface Showcase3DCanvasProps {
  preset: Wb3dPreset;
  accentHex?: string;
  initialMood?: 'dark' | 'light';
  heightClass?: string;
  showControls?: boolean;
  label?: string;
}

interface FinishOption {
  id: string;
  label: string;
  primary: string;
  accent: string;
}

const FINISH_OPTIONS: Record<Wb3dPreset, FinishOption[]> = {
  masterplan: [
    { id: 'teal', label: 'Teal Glass', primary: '#1E3A5F', accent: '#16B8A6' },
    { id: 'bronze', label: 'Bronze', primary: '#3A322C', accent: '#D4A359' },
    { id: 'slate', label: 'Nordic Slate', primary: '#334155', accent: '#38BDF8' },
  ],
  'saas-glass': [
    { id: 'cyan', label: 'Quantum Teal', primary: '#0F172A', accent: '#16B8A6' },
    { id: 'indigo', label: 'Electric Cobalt', primary: '#1E1B4B', accent: '#6366F1' },
    { id: 'amber', label: 'Solar Amber', primary: '#1C1917', accent: '#F59E0B' },
  ],
  'luxury-product': [
    { id: 'gold', label: 'Brushed Brass', primary: '#1E2430', accent: '#C8A252' },
    { id: 'titanium', label: 'Titanium', primary: '#14213D', accent: '#94A3B8' },
    { id: 'emerald', label: 'Emerald Dial', primary: '#0F3D3E', accent: '#16B8A6' },
  ],
  'automotive-studio': [
    { id: 'silver', label: 'Aero Teal', primary: '#0F172A', accent: '#16B8A6' },
    { id: 'cobalt', label: 'Racing Blue', primary: '#172554', accent: '#3B82F6' },
    { id: 'crimson', label: 'Carbon Red', primary: '#1C1917', accent: '#DC2626' },
  ],
  hospitality: [
    { id: 'cedar', label: 'Warm Cedar', primary: '#6B4423', accent: '#16B8A6' },
    { id: 'sand', label: 'Limestone', primary: '#9A8468', accent: '#D97706' },
    { id: 'olive', label: 'Mediterranean', primary: '#3F4F3E', accent: '#34D399' },
  ],
  'creative-kinetic': [
    { id: 'obsidian', label: 'Obsidian Teal', primary: '#111827', accent: '#16B8A6' },
    { id: 'brass', label: 'Gallery Brass', primary: '#1F1B18', accent: '#D4A359' },
    { id: 'cobalt', label: 'Cobalt Chrome', primary: '#0F172A', accent: '#38BDF8' },
  ],
};

function detectSoftwareGl(gl: WebGLRenderingContext | WebGL2RenderingContext): boolean {
  try {
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    if (!ext) return false;
    const rendererStr = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '');
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererStr);
  } catch {
    return false;
  }
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(size / 2, size / 2, 10, size / 2, size / 2, size / 2);
    g.addColorStop(0, 'rgba(5, 10, 20, 0.55)');
    g.addColorStop(0.5, 'rgba(5, 10, 20, 0.22)');
    g.addColorStop(1, 'rgba(5, 10, 20, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createWatchDialTexture(primaryHex: string, accentHex: string): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const cx = size / 2;
    const cy = size / 2;
    const r = size / 2;

    const grad = ctx.createRadialGradient(cx, cy - 30, 12, cx, cy, r);
    grad.addColorStop(0, primaryHex);
    grad.addColorStop(1, '#090D16');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    // Subtle concentric guilloche rings
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1.5;
    for (let rad = 52; rad <= 200; rad += 18) {
      ctx.beginPath();
      ctx.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Minute ticks & hour indices
    for (let i = 0; i < 60; i++) {
      const angle = (i / 60) * Math.PI * 2 - Math.PI / 2;
      const isHour = i % 5 === 0;
      const inner = isHour ? 176 : 204;
      const outer = 224;
      ctx.strokeStyle = isHour ? accentHex : 'rgba(255,255,255,0.45)';
      ctx.lineWidth = isHour ? 6 : 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(angle) * inner, cy + Math.sin(angle) * inner);
      ctx.lineTo(cx + Math.cos(angle) * outer, cy + Math.sin(angle) * outer);
      ctx.stroke();
    }

    // Brand mark line
    ctx.fillStyle = '#E2E8F0';
    ctx.font = 'bold 26px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('CHRONOS', cx, cy - 72);
    ctx.fillStyle = accentHex;
    ctx.font = '600 14px sans-serif';
    ctx.fillText('AUTOMATIC · 3D', cx, cy + 88);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function disposeGroup(group: THREE.Group) {
  group.traverse((obj) => {
    const mesh = obj as THREE.Mesh | THREE.LineSegments | THREE.Points;
    if (mesh.geometry) {
      mesh.geometry.dispose();
    }
    if (mesh.material) {
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      mats.forEach((m) => {
        const std = m as THREE.MeshStandardMaterial;
        if (std.map) std.map.dispose();
        if (std.roughnessMap) std.roughnessMap.dispose();
        if (std.normalMap) std.normalMap.dispose();
        m.dispose();
      });
    }
  });
  group.clear();
}

interface BuildResult {
  group: THREE.Group;
  cameraPos: [number, number, number];
  target: [number, number, number];
  animate?: (elapsed: number, dt: number) => void;
}

function buildPresetScene(
  preset: Wb3dPreset,
  primaryHex: string,
  accentHex: string,
  isDark: boolean,
  isSoftwareGl: boolean
): BuildResult {
  const group = new THREE.Group();
  const primaryCol = new THREE.Color(primaryHex);
  const accentCol = new THREE.Color(accentHex);

  const shadowMat = (color: THREE.Color | string, roughness: number, metalness: number) =>
    new THREE.MeshStandardMaterial({ color, roughness, metalness });

  const enableShadow = (mesh: THREE.Object3D, cast = true, receive = true) => {
    if (isSoftwareGl) return;
    mesh.castShadow = cast;
    mesh.receiveShadow = receive;
  };

  // Contact shadow disc common to all presets
  const shadowTex = createContactShadowTexture();
  const shadowPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(7.2, 7.2),
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: isDark ? 0.85 : 0.45, depthWrite: false })
  );
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = 0.004;
  group.add(shadowPlane);

  if (preset === 'masterplan') {
    // 1. Travertine/concrete site podium
    const podiumMat = shadowMat(isDark ? '#1E293B' : '#CBD5E1', 0.88, 0.04);
    const podium = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.22, 4.4), podiumMat);
    podium.position.y = 0.11;
    enableShadow(podium, false, true);
    group.add(podium);

    const plazaMat = shadowMat(isDark ? '#0F172A' : '#E2E8F0', 0.65, 0.1);
    const plaza = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.06, 3.6), plazaMat);
    plaza.position.y = 0.25;
    enableShadow(plaza, false, true);
    group.add(plaza);

    // Reflective water feature in courtyard
    const pool = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 0.03, 0.9),
      new THREE.MeshPhysicalMaterial({
        color: accentCol,
        roughness: 0.08,
        metalness: 0.25,
        clearcoat: 0.9,
      })
    );
    pool.position.set(-1.35, 0.29, 0.95);
    group.add(pool);

    // Main stepped glass tower (9 beveled floor plates + lit atrium core)
    const coreMat = new THREE.MeshStandardMaterial({
      color: isDark ? '#0E2433' : '#94A3B8',
      emissive: accentCol,
      emissiveIntensity: isDark ? 0.55 : 0.14,
      roughness: 0.18,
      metalness: 0.65,
    });
    const slabMat = shadowMat(primaryCol, 0.72, 0.15);
    const accentTrimMat = new THREE.MeshStandardMaterial({
      color: accentCol,
      emissive: accentCol,
      emissiveIntensity: isDark ? 0.7 : 0.18,
      roughness: 0.3,
      metalness: 0.5,
    });

    const core = new THREE.Mesh(new THREE.BoxGeometry(1.38, 3.15, 1.18), coreMat);
    core.position.set(0.55, 1.85, -0.2);
    enableShadow(core);
    group.add(core);

    const floorCount = 10;
    for (let i = 0; i < floorCount; i++) {
      const shrink = i > 6 ? (i - 6) * 0.14 : 0;
      const slab = new THREE.Mesh(new THREE.BoxGeometry(1.86 - shrink, 0.09, 1.56 - shrink * 0.7), slabMat);
      slab.position.set(0.55 - shrink * 0.12, 0.42 + i * 0.31, -0.2);
      enableShadow(slab);
      group.add(slab);

      if (i === 3 || i === 7 || i === 9) {
        const trim = new THREE.Mesh(new THREE.BoxGeometry(1.89 - shrink, 0.025, 1.59 - shrink * 0.7), accentTrimMat);
        trim.position.set(slab.position.x, slab.position.y + 0.055, slab.position.z);
        group.add(trim);
      }
    }

    // Secondary pavilion wing
    const wing = new THREE.Mesh(new THREE.BoxGeometry(1.65, 1.15, 1.25), shadowMat(isDark ? '#243044' : '#E2E8F0', 0.82, 0.08));
    wing.position.set(-1.15, 0.85, -0.55);
    enableShadow(wing);
    group.add(wing);

    const wingGlass = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.58, 1.29), coreMat);
    wingGlass.position.set(-1.15, 0.92, -0.55);
    group.add(wingGlass);

    // Rooftop canopy spire
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.05, 0.7, 12), shadowMat('#E2E8F0', 0.25, 0.88));
    mast.position.set(0.55, 3.72, -0.2);
    group.add(mast);

    // Instanced low-rise trees for architectural scale
    const trunkGeo = new THREE.CylinderGeometry(0.035, 0.05, 0.28, 8);
    const crownGeo = new THREE.IcosahedronGeometry(0.19, 1);
    const treePositions: Array<[number, number]> = [
      [-2.1, 1.2], [-2.1, 0.45], [-0.45, 1.3], [1.95, 1.1], [2.05, 0.2], [1.85, -1.2], [-2.0, -1.35],
    ];
    const trunks = new THREE.InstancedMesh(trunkGeo, shadowMat('#4B3A2F', 0.9, 0.0), treePositions.length);
    const crowns = new THREE.InstancedMesh(crownGeo, shadowMat(isDark ? '#1B5E4F' : '#2D6A4F', 0.85, 0.0), treePositions.length);
    const dummy = new THREE.Object3D();
    treePositions.forEach(([x, z], idx) => {
      const s = 0.85 + (idx % 3) * 0.16;
      dummy.position.set(x, 0.28 + 0.14 * s, z);
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      trunks.setMatrixAt(idx, dummy.matrix);

      dummy.position.set(x, 0.28 + 0.36 * s, z);
      dummy.scale.set(s, s * 1.15, s);
      dummy.updateMatrix();
      crowns.setMatrixAt(idx, dummy.matrix);
    });
    enableShadow(trunks);
    enableShadow(crowns);
    group.add(trunks, crowns);

    return {
      group,
      cameraPos: [5.4, 3.6, 5.8],
      target: [0.0, 1.3, -0.1],
      animate: (elapsed) => {
        coreMat.emissiveIntensity = (isDark ? 0.52 : 0.14) + Math.sin(elapsed * 1.2) * 0.08;
      },
    };
  }

  if (preset === 'saas-glass') {
    const pedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(1.5, 1.8, 0.22, 48),
      shadowMat(isDark ? '#0F172A' : '#CBD5E1', 0.65, 0.25)
    );
    pedestal.position.y = 0.11;
    enableShadow(pedestal, false, true);
    group.add(pedestal);

    const floatRoot = new THREE.Group();
    floatRoot.position.y = 2.05;
    group.add(floatRoot);

    // Central faceted spatial crystal
    const crystalGeo = new THREE.OctahedronGeometry(0.95, 1);
    const crystalMat = new THREE.MeshPhysicalMaterial({
      color: primaryCol,
      emissive: accentCol,
      emissiveIntensity: isDark ? 0.35 : 0.12,
      roughness: 0.08,
      metalness: 0.72,
      clearcoat: 1,
      clearcoatRoughness: 0.06,
      flatShading: true,
    });
    const crystal = new THREE.Mesh(crystalGeo, crystalMat);
    enableShadow(crystal);
    floatRoot.add(crystal);

    // Inner bright core wire shell
    const wire = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.26, 0)),
      new THREE.LineBasicMaterial({ color: accentCol, transparent: true, opacity: 0.65 })
    );
    floatRoot.add(wire);

    // Interlocking brushed orbital rings
    const ringMat = new THREE.MeshStandardMaterial({ color: '#E2E8F0', metalness: 0.92, roughness: 0.18 });
    const ringA = new THREE.Mesh(new THREE.TorusGeometry(1.78, 0.038, 16, 80), ringMat);
    ringA.rotation.x = Math.PI * 0.38;
    const ringB = new THREE.Mesh(
      new THREE.TorusGeometry(2.12, 0.028, 16, 80),
      new THREE.MeshStandardMaterial({ color: accentCol, metalness: 0.8, roughness: 0.22, emissive: accentCol, emissiveIntensity: 0.35 })
    );
    ringB.rotation.y = Math.PI * 0.25;
    ringB.rotation.x = -Math.PI * 0.22;
    floatRoot.add(ringA, ringB);

    // 6 orbiting metallic satellite data nodes
    const nodeGeo = new THREE.SphereGeometry(0.11, 20, 20);
    const nodeMat = new THREE.MeshStandardMaterial({ color: accentCol, metalness: 0.6, roughness: 0.2, emissive: accentCol, emissiveIntensity: 0.55 });
    const nodes: THREE.Mesh[] = [];
    for (let i = 0; i < 6; i++) {
      const n = new THREE.Mesh(nodeGeo, nodeMat);
      nodes.push(n);
      floatRoot.add(n);
    }

    // Instanced subtle particle constellation
    const pCount = 72;
    const pGeo = new THREE.SphereGeometry(0.025, 6, 6);
    const pMat = new THREE.MeshBasicMaterial({ color: accentCol, transparent: true, opacity: 0.72 });
    const particles = new THREE.InstancedMesh(pGeo, pMat, pCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < pCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / pCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 2.45 + (i % 5) * 0.22;
      dummy.position.set(r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi) * 0.7, r * Math.sin(phi) * Math.sin(theta));
      dummy.scale.setScalar(0.6 + (i % 3) * 0.45);
      dummy.updateMatrix();
      particles.setMatrixAt(i, dummy.matrix);
    }
    floatRoot.add(particles);

    return {
      group,
      cameraPos: [0.0, 2.5, 6.2],
      target: [0, 1.9, 0],
      animate: (elapsed) => {
        floatRoot.position.y = 2.05 + Math.sin(elapsed * 0.9) * 0.12;
        crystal.rotation.y = elapsed * 0.32;
        wire.rotation.y = -elapsed * 0.18;
        wire.rotation.z = elapsed * 0.12;
        ringA.rotation.z = elapsed * 0.28;
        ringB.rotation.z = -elapsed * 0.2;
        particles.rotation.y = elapsed * 0.06;
        nodes.forEach((n, i) => {
          const a = elapsed * 0.65 + (i / nodes.length) * Math.PI * 2;
          const radius = i % 2 === 0 ? 1.78 : 2.12;
          n.position.set(Math.cos(a) * radius, Math.sin(a * 1.4) * 0.45, Math.sin(a) * radius);
        });
      },
    };
  }

  if (preset === 'luxury-product') {
    // Watch / flagship hardware display plinth
    const plinth = new THREE.Mesh(
      new THREE.CylinderGeometry(1.45, 1.68, 0.42, 64),
      shadowMat(isDark ? '#181C24' : '#E2E8F0', 0.78, 0.08)
    );
    plinth.position.y = 0.21;
    enableShadow(plinth, false, true);
    group.add(plinth);

    const rim = new THREE.Mesh(
      new THREE.TorusGeometry(1.44, 0.025, 16, 64),
      new THREE.MeshStandardMaterial({ color: accentCol, metalness: 0.9, roughness: 0.2 })
    );
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.42;
    group.add(rim);

    // Watch body group tilted gracefully toward viewer
    const watch = new THREE.Group();
    watch.position.set(0, 1.78, 0);
    watch.rotation.x = -0.35;
    group.add(watch);

    const caseMetal = new THREE.MeshStandardMaterial({ color: '#D7DCE4', metalness: 0.94, roughness: 0.2 });
    const accentMetal = new THREE.MeshStandardMaterial({ color: accentCol, metalness: 0.92, roughness: 0.18 });
    const strapMat = shadowMat(primaryCol, 0.85, 0.05);

    // Machined case barrel
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(1.06, 1.02, 0.36, 64), caseMetal);
    barrel.rotation.x = Math.PI / 2;
    enableShadow(barrel);
    watch.add(barrel);

    // Bezel ring
    const bezel = new THREE.Mesh(new THREE.TorusGeometry(1.01, 0.09, 24, 64), accentMetal);
    bezel.position.z = 0.16;
    enableShadow(bezel);
    watch.add(bezel);

    // Procedural dial texture
    const dialTex = createWatchDialTexture(primaryHex, accentHex);
    const dial = new THREE.Mesh(
      new THREE.CircleGeometry(0.95, 64),
      new THREE.MeshStandardMaterial({ map: dialTex, roughness: 0.32, metalness: 0.45 })
    );
    dial.position.z = 0.19;
    watch.add(dial);

    // Hands group
    const hourHand = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.5, 0.02), accentMetal);
    hourHand.geometry.translate(0, 0.2, 0);
    hourHand.position.z = 0.22;
    hourHand.rotation.z = -0.9;
    const minHand = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.72, 0.02), caseMetal);
    minHand.geometry.translate(0, 0.29, 0);
    minHand.position.z = 0.24;
    minHand.rotation.z = 0.72;
    const secHand = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.78, 0.015), new THREE.MeshStandardMaterial({ color: accentCol, emissive: accentCol, emissiveIntensity: 0.4 }));
    secHand.geometry.translate(0, 0.28, 0);
    secHand.position.z = 0.26;
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.06, 16), accentMetal);
    pin.rotation.x = Math.PI / 2;
    pin.position.z = 0.25;
    watch.add(hourHand, minHand, secHand, pin);

    // Crown & lugs
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.22, 16), accentMetal);
    crown.rotation.z = Math.PI / 2;
    crown.position.set(1.13, 0, 0);
    watch.add(crown);

    [[-0.62, 1.1], [0.62, 1.1], [-0.62, -1.1], [0.62, -1.1]].forEach(([x, y]) => {
      const lug = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.48, 0.24), caseMetal);
      lug.position.set(x, y, -0.02);
      enableShadow(lug);
      watch.add(lug);
    });

    // Leather strap segments above & below
    const strapTop = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.92, 0.14), strapMat);
    strapTop.position.set(0, 1.28, -0.24);
    strapTop.rotation.x = -0.32;
    const strapBot = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.92, 0.14), strapMat);
    strapBot.position.set(0, -1.28, -0.24);
    strapBot.rotation.x = 0.32;
    enableShadow(strapTop);
    enableShadow(strapBot);
    watch.add(strapTop, strapBot);

    return {
      group,
      cameraPos: [2.4, 2.2, 4.9],
      target: [0, 1.55, 0],
      animate: (elapsed) => {
        secHand.rotation.z = -elapsed * 0.65;
        watch.position.y = 1.78 + Math.sin(elapsed * 0.8) * 0.05;
      },
    };
  }

  if (preset === 'automotive-studio') {
    // Showroom turntable
    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(2.35, 2.55, 0.24, 64),
      shadowMat(isDark ? '#111827' : '#CBD5E1', 0.52, 0.35)
    );
    base.position.y = 0.12;
    enableShadow(base, false, true);
    group.add(base);

    const glowRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.32, 0.03, 16, 80),
      new THREE.MeshStandardMaterial({ color: accentCol, emissive: accentCol, emissiveIntensity: isDark ? 0.95 : 0.4, roughness: 0.2, metalness: 0.6 })
    );
    glowRing.rotation.x = Math.PI / 2;
    glowRing.position.y = 0.25;
    group.add(glowRing);

    // Sleek sculpted aerodynamic nacelle / precision turbine assembly
    const assembly = new THREE.Group();
    assembly.position.set(0, 1.72, 0);
    group.add(assembly);

    const paintMat = new THREE.MeshPhysicalMaterial({
      color: accentCol,
      metalness: 0.55,
      roughness: 0.14,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
    });
    const darkCarbon = shadowMat(primaryCol, 0.62, 0.28);
    const chrome = new THREE.MeshStandardMaterial({ color: '#E2E8F0', metalness: 0.95, roughness: 0.14 });

    // Support pylon connecting turbine to turntable
    const pylon = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.05, 1.25), darkCarbon);
    pylon.position.set(0, -1.0, 0);
    enableShadow(pylon);
    assembly.add(pylon);

    // Lathe-turned outer shroud duct
    const ductPts = [
      new THREE.Vector2(1.06, -0.95),
      new THREE.Vector2(1.26, -0.5),
      new THREE.Vector2(1.3, 0.1),
      new THREE.Vector2(1.22, 0.85),
      new THREE.Vector2(1.08, 1.0),
      new THREE.Vector2(0.98, 0.85),
      new THREE.Vector2(0.96, -0.82),
      new THREE.Vector2(1.06, -0.95),
    ];
    const duct = new THREE.Mesh(new THREE.LatheGeometry(ductPts, 56), paintMat);
    duct.rotation.x = Math.PI / 2;
    enableShadow(duct);
    assembly.add(duct);

    // Polished intake lip ring
    const lip = new THREE.Mesh(new THREE.TorusGeometry(1.04, 0.055, 20, 64), chrome);
    lip.position.z = 0.98;
    assembly.add(lip);

    // Rotating turbine rotor group
    const rotor = new THREE.Group();
    rotor.position.z = 0.35;
    assembly.add(rotor);

    const spinner = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.78, 32), chrome);
    spinner.rotation.x = Math.PI / 2;
    spinner.position.z = 0.32;
    rotor.add(spinner);

    const bladeGeo = new THREE.BoxGeometry(0.06, 0.72, 0.28);
    const bladeCount = 14;
    for (let i = 0; i < bladeCount; i++) {
      const holder = new THREE.Group();
      holder.rotation.z = (i / bladeCount) * Math.PI * 2;
      const blade = new THREE.Mesh(bladeGeo, darkCarbon);
      blade.position.y = 0.56;
      blade.rotation.y = 0.42;
      enableShadow(blade);
      holder.add(blade);
      rotor.add(holder);
    }

    return {
      group,
      cameraPos: [3.6, 2.3, 4.9],
      target: [0, 1.45, 0],
      animate: (elapsed) => {
        rotor.rotation.z = elapsed * 2.2;
        assembly.rotation.y = Math.sin(elapsed * 0.35) * 0.22;
      },
    };
  }

  if (preset === 'hospitality') {
    // Minimalist resort pavilion with infinity pool & timber pergola
    const stone = shadowMat(isDark ? '#282E3A' : '#E7E0D6', 0.9, 0.02);
    const wood = shadowMat(primaryCol, 0.78, 0.04);
    const waterMat = new THREE.MeshPhysicalMaterial({
      color: accentCol,
      roughness: 0.06,
      metalness: 0.25,
      clearcoat: 1,
    });

    const terrace = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.28, 4.2), stone);
    terrace.position.y = 0.14;
    enableShadow(terrace, false, true);
    group.add(terrace);

    // Infinity reflecting pool
    const poolBasin = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.06, 1.45), waterMat);
    poolBasin.position.set(0, 0.3, 1.15);
    group.add(poolBasin);

    // Back sculptural lounge wall with arched opening
    const wall = new THREE.Mesh(new THREE.BoxGeometry(4.4, 2.0, 0.32), shadowMat(isDark ? '#1E2430' : '#F3EEE6', 0.88, 0.02));
    wall.position.set(0, 1.28, -1.25);
    enableShadow(wall);
    group.add(wall);

    // Illuminated recessed doorway
    const doorGlow = new THREE.Mesh(
      new THREE.BoxGeometry(1.15, 1.55, 0.08),
      new THREE.MeshStandardMaterial({
        color: '#FDE68A',
        emissive: '#F59E0B',
        emissiveIntensity: isDark ? 0.75 : 0.25,
        roughness: 0.4,
      })
    );
    doorGlow.position.set(0, 1.05, -1.07);
    group.add(doorGlow);

    // 4 architectural pillars
    const pillarPositions: Array<[number, number]> = [
      [-1.95, 0.15],
      [1.95, 0.15],
      [-1.95, -1.05],
      [1.95, -1.05],
    ];
    pillarPositions.forEach(([x, z]) => {
      const col = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.15, 0.18), wood);
      col.position.set(x, 1.35, z);
      enableShadow(col);
      group.add(col);
    });

    // Main beams + pergola cedar louvers
    [-1.05, 0.15].forEach((z) => {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(4.5, 0.18, 0.22), wood);
      beam.position.set(0, 2.48, z);
      enableShadow(beam);
      group.add(beam);
    });

    for (let i = -5; i <= 5; i++) {
      const louver = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.08, 1.9), wood);
      louver.position.set(i * 0.38, 2.6, -0.45);
      enableShadow(louver);
      group.add(louver);
    }

    // Minimalist lounge bench & lantern bollards
    const bench = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.32, 0.65), shadowMat(isDark ? '#334155' : '#D6CFC4', 0.85, 0.0));
    bench.position.set(-1.1, 0.44, -0.35);
    enableShadow(bench);
    group.add(bench);

    const lanternMat = new THREE.MeshStandardMaterial({
      color: '#FEF3C7',
      emissive: '#F59E0B',
      emissiveIntensity: isDark ? 1.0 : 0.3,
    });
    [[-2.25, 1.6], [2.25, 1.6]].forEach(([x, z]) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.46, 12), shadowMat('#1E293B', 0.5, 0.6));
      post.position.set(x, 0.5, z);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 12), lanternMat);
      cap.position.set(x, 0.78, z);
      group.add(post, cap);
    });

    return {
      group,
      cameraPos: [4.8, 2.8, 5.4],
      target: [0, 1.15, -0.1],
      animate: (elapsed) => {
        doorGlow.material.emissiveIntensity = (isDark ? 0.72 : 0.25) + Math.sin(elapsed * 1.1) * 0.06;
      },
    };
  }

  // creative-kinetic (default)
  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry(2.6, 0.24, 2.6),
    shadowMat(isDark ? '#111827' : '#CBD5E1', 0.78, 0.15)
  );
  plinth.position.y = 0.12;
  enableShadow(plinth, false, true);
  group.add(plinth);

  const stage = new THREE.Group();
  stage.position.y = 2.05;
  group.add(stage);

  // Structural obsidian gallery frame
  const frameMat = shadowMat(primaryCol, 0.45, 0.65);
  const frameThickness = 0.14;
  const fTop = new THREE.Mesh(new THREE.BoxGeometry(2.9, frameThickness, frameThickness), frameMat);
  fTop.position.y = 1.45;
  const fBot = new THREE.Mesh(new THREE.BoxGeometry(2.9, frameThickness, frameThickness), frameMat);
  fBot.position.y = -1.45;
  const fLeft = new THREE.Mesh(new THREE.BoxGeometry(frameThickness, 2.9, frameThickness), frameMat);
  fLeft.position.x = -1.45;
  const fRight = new THREE.Mesh(new THREE.BoxGeometry(frameThickness, 2.9, frameThickness), frameMat);
  fRight.position.x = 1.45;
  enableShadow(fTop);
  enableShadow(fLeft);
  enableShadow(fRight);
  stage.add(fTop, fBot, fLeft, fRight);

  // Sculptural torus knot centerpiece
  const knot = new THREE.Mesh(
    new THREE.TorusKnotGeometry(0.68, 0.2, 120, 20, 2, 3),
    new THREE.MeshPhysicalMaterial({
      color: accentCol,
      metalness: 0.78,
      roughness: 0.15,
      clearcoat: 1,
      clearcoatRoughness: 0.06,
      emissive: accentCol,
      emissiveIntensity: isDark ? 0.2 : 0.05,
    })
  );
  enableShadow(knot);
  stage.add(knot);

  // Counter-rotating gyroscopic halo rings
  const gRing1 = new THREE.Mesh(
    new THREE.TorusGeometry(1.18, 0.025, 16, 72),
    new THREE.MeshStandardMaterial({ color: '#E2E8F0', metalness: 0.94, roughness: 0.18 })
  );
  const gRing2 = new THREE.Mesh(
    new THREE.TorusGeometry(1.36, 0.018, 16, 72),
    new THREE.MeshStandardMaterial({ color: accentCol, metalness: 0.85, roughness: 0.2 })
  );
  stage.add(gRing1, gRing2);

  return {
    group,
    cameraPos: [3.2, 2.2, 5.4],
    target: [0, 1.85, 0],
    animate: (elapsed) => {
      knot.rotation.y = elapsed * 0.42;
      knot.rotation.x = elapsed * 0.18;
      gRing1.rotation.x = elapsed * 0.35;
      gRing1.rotation.y = elapsed * 0.22;
      gRing2.rotation.y = -elapsed * 0.28;
      gRing2.rotation.z = elapsed * 0.16;
      stage.position.y = 2.05 + Math.sin(elapsed * 0.9) * 0.08;
    },
  };
}

export function Showcase3DCanvas({
  preset,
  accentHex,
  initialMood = 'dark',
  heightClass = 'h-[360px] sm:h-[420px]',
  showControls = true,
  label,
}: Showcase3DCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const finishes = FINISH_OPTIONS[preset] || FINISH_OPTIONS['saas-glass'];

  const [finishId, setFinishId] = useState<string>(finishes[0].id);
  const [mood, setMood] = useState<'dark' | 'light'>(initialMood);
  const [autoRotate, setAutoRotate] = useState(true);
  const [controlsOpen, setControlsOpen] = useState(false);

  // Sync default finish when preset changes
  useEffect(() => {
    setFinishId((FINISH_OPTIONS[preset] || FINISH_OPTIONS['saas-glass'])[0].id);
  }, [preset]);

  const activeFinish = finishes.find((f) => f.id === finishId) || finishes[0];
  const resolvedAccent = finishId === finishes[0].id && accentHex ? accentHex : activeFinish.accent;

  // Refs holding mutable scene controls for clean updates without recreating WebGLRenderer
  const rebuildRef = useRef<((p: Wb3dPreset, prim: string, acc: string, isDark: boolean) => void) | null>(null);
  const resetCameraRef = useRef<(() => void) | null>(null);
  const autoRotateRef = useRef(autoRotate);
  autoRotateRef.current = autoRotate;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
      alpha: false,
    });
    const isSoftwareGl = detectSoftwareGl(renderer.getContext());

    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);
    renderer.setSize(width, height);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 80);

    // Mandatory procedural PBR environment
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmrem.dispose();

    // Lights
    const hemi = new THREE.HemisphereLight('#DBEAFE', '#1E293B', 0.9);
    const keyLight = new THREE.DirectionalLight('#FFF3E0', 2.4);
    keyLight.position.set(5, 8, 5);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 24;
      keyLight.shadow.camera.left = -4.5;
      keyLight.shadow.camera.right = 4.5;
      keyLight.shadow.camera.top = 4.5;
      keyLight.shadow.camera.bottom = -4.5;
      keyLight.shadow.bias = -0.0005;
    }
    const rimLight = new THREE.DirectionalLight('#7DD3FC', 0.95);
    rimLight.position.set(-5, 3, -5);
    scene.add(hemi, keyLight, rimLight);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 3.2;
    controls.maxDistance = 12;
    controls.maxPolarAngle = Math.PI * 0.485;

    let heroGroup: THREE.Group | null = null;
    let currentAnimate: ((elapsed: number, dt: number) => void) | undefined;
    let defaultCamPos: [number, number, number] = [4.5, 3.0, 5.5];
    let defaultTarget: [number, number, number] = [0, 1.3, 0];

    const applyScene = (p: Wb3dPreset, prim: string, acc: string, isDark: boolean) => {
      if (heroGroup) {
        scene.remove(heroGroup);
        disposeGroup(heroGroup);
        heroGroup = null;
      }

      const bgHex = isDark ? '#0B1426' : '#EEF2F7';
      scene.background = new THREE.Color(bgHex);
      scene.fog = new THREE.Fog(bgHex, 11, 24);
      hemi.color.set(isDark ? '#BFDBFE' : '#F8FAFC');
      hemi.groundColor.set(isDark ? '#0F172A' : '#CBD5E1');
      hemi.intensity = isDark ? 0.85 : 1.15;
      keyLight.intensity = isDark ? 2.5 : 2.2;
      rimLight.intensity = isDark ? 1.0 : 0.6;

      const built = buildPresetScene(p, prim, acc, isDark, isSoftwareGl);
      heroGroup = built.group;
      currentAnimate = built.animate;
      defaultCamPos = built.cameraPos;
      defaultTarget = built.target;
      scene.add(heroGroup);

      camera.position.set(...defaultCamPos);
      controls.target.set(...defaultTarget);
      controls.update();
    };

    rebuildRef.current = applyScene;
    resetCameraRef.current = () => {
      camera.position.set(...defaultCamPos);
      controls.target.set(...defaultTarget);
      controls.update();
    };

    applyScene(preset, activeFinish.primary, resolvedAccent, mood === 'dark');

    // Handle resize smoothly
    const resizeObs = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(entry.contentRect.width, 1);
        const h = Math.max(entry.contentRect.height, 1);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObs.observe(container);

    // Paced animation loop honoring software WebGL fence sync
    let rafId = 0;
    let disposed = false;
    let timerId = 0;
    const clock = new THREE.Clock();

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const gl = renderer.getContext();

    const afterDraw = (cb: () => void) => {
      if (isSoftwareGl && typeof (gl as WebGL2RenderingContext).fenceSync === 'function') {
        const gl2 = gl as WebGL2RenderingContext;
        const sync = gl2.fenceSync(gl2.SYNC_GPU_COMMANDS_COMPLETE, 0);
        if (sync) {
          gl2.flush();
          const poll = () => {
            if (disposed) {
              gl2.deleteSync(sync);
              return;
            }
            const status = gl2.getSyncParameter(sync, gl2.SYNC_STATUS);
            if (status === gl2.SIGNALED || status === gl2.WAIT_FAILED) {
              gl2.deleteSync(sync);
              cb();
            } else {
              timerId = window.setTimeout(poll, 16);
            }
          };
          timerId = window.setTimeout(poll, 16);
          return;
        }
      }
      cb();
    };

    const tick = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;
      if (!prefersReduced && autoRotateRef.current) {
        controls.autoRotate = true;
        controls.autoRotateSpeed = 0.7;
        currentAnimate?.(elapsed, dt);
      } else {
        controls.autoRotate = false;
      }
      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(() => {
          if (!disposed) {
            timerId = window.setTimeout(tick, 120);
          }
        });
      } else {
        rafId = requestAnimationFrame(tick);
      }
    };
    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.clearTimeout(timerId);
      resizeObs.disconnect();
      controls.dispose();
      if (heroGroup) disposeGroup(heroGroup);
      envTarget.dispose();
      renderer.dispose();
      container.innerHTML = '';
      rebuildRef.current = null;
      resetCameraRef.current = null;
    };
    // Intentionally initialize renderer once per mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Swap procedural 3D model when preset, finish, or mood updates
  useEffect(() => {
    rebuildRef.current?.(preset, activeFinish.primary, resolvedAccent, mood === 'dark');
  }, [preset, activeFinish.primary, resolvedAccent, mood]);

  return (
    <div className={`relative w-full overflow-hidden rounded-xl bg-[#0B1426] ${heightClass}`}>
      {/* Dedicated empty mount div for WebGL canvas */}
      <div
        ref={mountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        aria-label={label || `Interactive 3D preview (${preset})`}
      />

      {/* Minimal top-left instruction hint (no backdrop-blur over WebGL) */}
      <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-2 rounded-md bg-[#0B1426]/90 border border-white/10 px-2.5 py-1 text-[11px] font-medium text-slate-200">
        <span>{label || '3D WebGL'}</span>
        <span aria-hidden="true" className="text-slate-500">·</span>
        <span className="text-[#16B8A6]">Glisser pour pivoter</span>
      </div>

      {/* Collapsible bottom control dock (opaque dark bg, zero backdrop-blur) */}
      {showControls && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5">
          {controlsOpen && (
            <div className="flex flex-wrap items-center justify-center gap-2 rounded-lg bg-[#0B1426]/95 border border-white/15 px-3 py-2 text-[11px] text-white shadow-lg">
              <div className="flex items-center gap-1.5 pr-2 border-r border-white/15">
                {finishes.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFinishId(opt.id)}
                    className={`h-5 w-5 rounded-full border transition-transform ${
                      opt.id === activeFinish.id ? 'border-white scale-110' : 'border-white/30'
                    }`}
                    style={{ backgroundColor: opt.accent }}
                    title={opt.label}
                    aria-label={opt.label}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => setMood((m) => (m === 'dark' ? 'light' : 'dark'))}
                className="inline-flex items-center gap-1 rounded px-2 py-1 text-slate-200 hover:bg-white/10"
                title="Toggle day/night lighting"
              >
                {mood === 'dark' ? <Sun className="h-3.5 w-3.5 text-amber-300" /> : <Moon className="h-3.5 w-3.5 text-sky-300" />}
                <span>{mood === 'dark' ? 'Jour' : 'Nuit'}</span>
              </button>

              <button
                type="button"
                onClick={() => setAutoRotate((v) => !v)}
                className="inline-flex items-center gap-1 rounded px-2 py-1 text-slate-200 hover:bg-white/10"
                title="Pause or resume rotation"
              >
                {autoRotate ? <Pause className="h-3.5 w-3.5 text-[#16B8A6]" /> : <Play className="h-3.5 w-3.5 text-[#16B8A6]" />}
                <span>{autoRotate ? 'Pause' : 'Auto'}</span>
              </button>

              <button
                type="button"
                onClick={() => resetCameraRef.current?.()}
                className="inline-flex items-center gap-1 rounded px-2 py-1 text-slate-200 hover:bg-white/10"
                title="Reset camera view"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => setControlsOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0B1426]/95 border border-white/15 px-3 py-1 text-[11px] font-semibold text-white hover:border-[#16B8A6] transition-colors"
          >
            {controlsOpen ? <ChevronDown className="h-3 w-3 text-[#16B8A6]" /> : <SlidersHorizontal className="h-3 w-3 text-[#16B8A6]" />}
            <span>{controlsOpen ? 'Masquer' : 'Contrôles 3D'}</span>
          </button>
        </div>
      )}
    </div>
  );
}
