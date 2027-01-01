/**
 * Luma Studio — Vivid Sculptural Daylight 3D Engine (Three.js)
 * Rich glazed ceramics, brushed champagne gold, crystal glass, and soft grounded shadows
 * so every 3D object pops crisply against bright warm-porcelain backdrops.
 */

import * as THREE from './vendor/three.module.js';

function createDaylightEnv(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0xf6f0e6);

  const top = new THREE.Mesh(
    new THREE.PlaneGeometry(20, 20),
    new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide })
  );
  top.position.set(0, 12, 0);
  top.rotation.x = Math.PI / 2;
  envScene.add(top);

  const warmSide = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 10),
    new THREE.MeshBasicMaterial({ color: 0xffd7a8, side: THREE.DoubleSide })
  );
  warmSide.position.set(12, 3, 6);
  warmSide.lookAt(0, 0, 0);
  envScene.add(warmSide);

  const coolSide = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 10),
    new THREE.MeshBasicMaterial({ color: 0xb8d9ff, side: THREE.DoubleSide })
  );
  coolSide.position.set(-12, 2, -6);
  coolSide.lookAt(0, 0, 0);
  envScene.add(coolSide);

  const rt = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  return rt.texture;
}

/**
 * Generates a soft radial ground shadow texture so floating 3D objects feel grounded & tangible.
 */
function createGroundShadowMesh(radius = 1.6, yPos = -1.45) {
  const size = 128;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const grad = ctx.createRadialGradient(size / 2, size / 2, 4, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(38, 28, 18, 0.24)');
  grad.addColorStop(0.55, 'rgba(38, 28, 18, 0.08)');
  grad.addColorStop(1, 'rgba(38, 28, 18, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(c);
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(radius * 2, radius * 2),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = yPos;
  return mesh;
}

function createStage(container, { cameraPos = [0, 0.35, 5.4], fov = 36 } = {}) {
  const width = container.clientWidth || 520;
  const height = container.clientHeight || 420;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (err) {
    console.warn('WebGL unavailable:', err);
    return null;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.domElement.style.position = 'absolute';
  renderer.domElement.style.inset = '0';
  renderer.domElement.style.zIndex = '1';
  renderer.domElement.setAttribute('data-luma-canvas', 'true');
  container.querySelector('canvas[data-luma-canvas]')?.remove();
  container.prepend(renderer.domElement);

  const scene = new THREE.Scene();
  scene.environment = createDaylightEnv(renderer);

  const camera = new THREE.PerspectiveCamera(fov, width / height, 0.1, 100);
  camera.position.set(...cameraPos);

  scene.add(new THREE.HemisphereLight(0xffffff, 0xe8d9c5, 1.15));
  const key = new THREE.DirectionalLight(0xfff5e6, 2.25);
  key.position.set(5, 9, 6);
  scene.add(key);

  const rim = new THREE.DirectionalLight(0xbfdfff, 1.1);
  rim.position.set(-6, 4, -5);
  scene.add(rim);

  const orbit = { isDragging: false, prevX: 0, prevY: 0, targetYaw: 0, targetPitch: 0, yaw: 0, pitch: 0 };
  const dom = renderer.domElement;

  dom.addEventListener('pointerdown', (e) => {
    orbit.isDragging = true;
    orbit.prevX = e.clientX;
    orbit.prevY = e.clientY;
    dom.setPointerCapture?.(e.pointerId);
  });

  window.addEventListener('pointermove', (e) => {
    if (!orbit.isDragging) return;
    orbit.targetYaw += (e.clientX - orbit.prevX) * 0.008;
    orbit.targetPitch = Math.max(-0.55, Math.min(0.55, orbit.targetPitch + (e.clientY - orbit.prevY) * 0.006));
    orbit.prevX = e.clientX;
    orbit.prevY = e.clientY;
  });

  window.addEventListener('pointerup', () => {
    orbit.isDragging = false;
  });

  const ro = new ResizeObserver(() => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });
  ro.observe(container);

  return {
    scene,
    camera,
    renderer,
    orbit,
    dispose() {
      ro.disconnect();
      renderer.dispose();
    }
  };
}

/* ==========================================================================
   1. HOME HERO — Vivid Glazed Ceramic, Brushed Gold & Deep Slate 3D Sculpture
   ========================================================================== */
export function mountHomeScene(container, initialIndustry) {
  const stage = createStage(container, { cameraPos: [0, 0.35, 5.4] });
  if (!stage) return { setIndustry() {} };

  const { scene, camera, renderer, orbit } = stage;
  scene.add(createGroundShadowMesh(1.75, -1.52));

  const root = new THREE.Group();
  scene.add(root);

  const primaryMat = new THREE.MeshPhysicalMaterial({
    color: initialIndustry.accentHex,
    roughness: 0.18,
    metalness: 0.15,
    clearcoat: 0.9,
    clearcoatRoughness: 0.12
  });

  const secondaryMat = new THREE.MeshPhysicalMaterial({
    color: initialIndustry.secondaryHex || 0xf59e0b,
    roughness: 0.22,
    metalness: 0.45,
    clearcoat: 0.7
  });

  const goldMat = new THREE.MeshPhysicalMaterial({
    color: 0xdca55a,
    roughness: 0.18,
    metalness: 0.92,
    clearcoat: 0.6
  });

  const slateMat = new THREE.MeshPhysicalMaterial({
    color: 0x222630,
    roughness: 0.28,
    metalness: 0.65,
    clearcoat: 0.5
  });

  // Machined brushed-gold outer ring & orbiting ceramic spheres
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.72, 0.048, 24, 100), goldMat);
  ring.rotation.x = Math.PI * 0.36;
  root.add(ring);

  const ringFine = new THREE.Mesh(new THREE.TorusGeometry(1.42, 0.022, 18, 90), slateMat);
  ringFine.rotation.y = Math.PI * 0.28;
  root.add(ringFine);

  const orbs = new THREE.Group();
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const s = new THREE.Mesh(
      new THREE.SphereGeometry(i % 2 === 0 ? 0.17 : 0.12, 24, 24),
      i % 2 === 0 ? primaryMat : secondaryMat
    );
    s.position.set(Math.cos(a) * 1.72, Math.sin(a) * 0.45, Math.sin(a) * 1.72);
    orbs.add(s);
  }
  root.add(orbs);

  const core = new THREE.Group();
  root.add(core);

  function buildCore(shape) {
    while (core.children.length) core.remove(core.children[0]);
    if (shape === 'campus') {
      core.add(
        new THREE.Mesh(new THREE.TorusKnotGeometry(0.76, 0.24, 150, 30, 2, 3), primaryMat),
        new THREE.Mesh(new THREE.IcosahedronGeometry(0.45, 1), goldMat)
      );
    } else if (shape === 'resort') {
      const arch = new THREE.Mesh(new THREE.TorusGeometry(0.96, 0.2, 28, 84, Math.PI * 1.38), primaryMat);
      arch.rotation.z = 0.5;
      const sun = new THREE.Mesh(new THREE.SphereGeometry(0.48, 36, 36), goldMat);
      sun.position.y = 0.16;
      const deck = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 0.12, 48), slateMat);
      deck.position.y = -0.46;
      core.add(arch, sun, deck);
    } else if (shape === 'cafe') {
      const vessel = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.58, 1.24, 32), primaryMat);
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.14, 24, 72), goldMat);
      band.rotation.x = Math.PI / 2;
      band.position.y = 0.15;
      const crown = new THREE.Mesh(new THREE.SphereGeometry(0.42, 32, 32), slateMat);
      crown.position.y = 0.72;
      core.add(vessel, band, crown);
    } else if (shape === 'wellness') {
      const s1 = new THREE.Mesh(new THREE.SphereGeometry(0.64, 36, 36), primaryMat);
      s1.position.set(-0.34, -0.1, 0);
      const s2 = new THREE.Mesh(new THREE.SphereGeometry(0.54, 36, 36), secondaryMat);
      s2.position.set(0.42, 0.24, 0.16);
      const s3 = new THREE.Mesh(new THREE.SphereGeometry(0.4, 36, 36), goldMat);
      s3.position.set(0.02, 0.54, -0.22);
      core.add(s1, s2, s3);
    } else if (shape === 'boutique') {
      const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.98, 0), primaryMat);
      const halo = new THREE.Mesh(new THREE.TorusGeometry(1.08, 0.09, 20, 72), goldMat);
      halo.rotation.y = Math.PI / 3;
      const base = new THREE.Mesh(new THREE.OctahedronGeometry(0.52, 0), slateMat);
      base.position.y = -0.58;
      core.add(gem, halo, base);
    } else {
      const b1 = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.3, 1.18), slateMat);
      b1.position.y = -0.52;
      const b2 = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.36, 0.92), primaryMat);
      b2.position.set(0.16, -0.1, 0.1);
      const b3 = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.42, 0.7), goldMat);
      b3.position.set(-0.14, 0.36, -0.08);
      core.add(b1, b2, b3);
    }
  }

  buildCore(initialIndustry.sceneShape);
  let targetPrimary = new THREE.Color(initialIndustry.accentHex);
  let targetSecondary = new THREE.Color(initialIndustry.secondaryHex || 0xf59e0b);
  let pop = 1;
  const clock = new THREE.Clock();
  let raf = 0;

  function animate() {
    raf = requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    orbit.yaw += (orbit.targetYaw - orbit.yaw) * 0.07;
    orbit.pitch += (orbit.targetPitch - orbit.pitch) * 0.07;
    primaryMat.color.lerp(targetPrimary, 0.08);
    secondaryMat.color.lerp(targetSecondary, 0.08);
    pop += (1 - pop) * 0.09;
    core.scale.setScalar(pop);

    root.rotation.y = orbit.yaw + t * 0.24;
    root.rotation.x = orbit.pitch + Math.sin(t * 0.55) * 0.08;
    root.position.y = Math.sin(t * 1.1) * 0.09;
    ring.rotation.z = t * 0.22;
    ringFine.rotation.x = -t * 0.18;
    orbs.rotation.y = -t * 0.28;

    camera.lookAt(0, -0.05, 0);
    renderer.render(scene, camera);
  }
  animate();

  return {
    setIndustry(ind) {
      targetPrimary = new THREE.Color(ind.accentHex);
      targetSecondary = new THREE.Color(ind.secondaryHex || 0xf59e0b);
      pop = 0.76;
      buildCore(ind.sceneShape);
    },
    destroy() {
      cancelAnimationFrame(raf);
      stage.dispose();
    }
  };
}

/* ==========================================================================
   2. BUDGET-TO-LEADS 3D GROWTH PILLARS (Reacts Live to Slider & Industry)
   ========================================================================== */
export function mountLeadBarsScene(container, initialIndustry) {
  const stage = createStage(container, { cameraPos: [0, 1.35, 4.7], fov: 34 });
  if (!stage) return { update() {} };

  const { scene, camera, renderer, orbit } = stage;
  scene.add(createGroundShadowMesh(2.0, -0.92));

  const group = new THREE.Group();
  scene.add(group);

  const plinthMat = new THREE.MeshPhysicalMaterial({ color: 0x242832, roughness: 0.3, metalness: 0.5 });
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.14, 1.05), plinthMat);
  plinth.position.y = -0.82;
  group.add(plinth);

  const barColors = [initialIndustry.accentHex, 0xf59e0b, 0x0f766e, 0xdca55a, 0x3b82f6];
  const bars = [];

  for (let i = 0; i < 5; i++) {
    const mat = new THREE.MeshPhysicalMaterial({
      color: barColors[i],
      roughness: 0.2,
      metalness: i === 3 ? 0.85 : 0.2,
      clearcoat: 0.85
    });
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1, 0.42), mat);
    mesh.position.x = (i - 2) * 0.62;
    mesh.position.y = -0.25;
    group.add(mesh);
    bars.push({ mesh, mat, targetH: 0.6 + i * 0.2, currentH: 0.5 });
  }

  let targetAccent = new THREE.Color(initialIndustry.accentHex);
  const clock = new THREE.Clock();
  let raf = 0;

  function animate() {
    raf = requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    orbit.yaw += (orbit.targetYaw - orbit.yaw) * 0.07;
    orbit.pitch += (orbit.targetPitch - orbit.pitch) * 0.07;
    bars[0].mat.color.lerp(targetAccent, 0.08);

    group.rotation.y = orbit.yaw + Math.sin(t * 0.45) * 0.22;
    group.rotation.x = orbit.pitch * 0.35;

    bars.forEach((b, idx) => {
      const pulse = Math.sin(t * 1.5 + idx * 0.6) * 0.03;
      b.currentH += (b.targetH - b.currentH) * 0.1;
      const h = Math.max(0.2, b.currentH + pulse);
      b.mesh.scale.y = h;
      b.mesh.position.y = -0.75 + h * 0.5;
    });

    camera.lookAt(0, -0.05, 0);
    renderer.render(scene, camera);
  }
  animate();

  return {
    update(accentHex, ratio0to1, mix = { google: 42, meta: 35, website: 23 }) {
      targetAccent = new THREE.Color(accentHex);
      const baseScale = 0.55 + ratio0to1 * 1.15;
      bars[0].targetH = Math.min(2.05, baseScale * (mix.google / 34));
      bars[1].targetH = Math.min(2.05, baseScale * (mix.meta / 34));
      bars[2].targetH = Math.min(2.05, baseScale * (mix.website / 24));
      bars[3].targetH = Math.min(2.05, baseScale * 0.92);
      bars[4].targetH = Math.min(2.05, baseScale * 1.18);
    },
    destroy() {
      cancelAnimationFrame(raf);
      stage.dispose();
    }
  };
}

/* ==========================================================================
   3. SERVICES PAGE — Vivid 3D Service Showcase
   ========================================================================== */
export function mountServiceOrbScene(container, initialIndustry) {
  const stage = createStage(container, { cameraPos: [0, 0.25, 5.2] });
  if (!stage) return { setIndustry() {}, setService() {} };

  const { scene, camera, renderer, orbit } = stage;
  scene.add(createGroundShadowMesh(1.6, -1.42));

  const group = new THREE.Group();
  scene.add(group);

  const primary = new THREE.MeshPhysicalMaterial({ color: initialIndustry.accentHex, roughness: 0.2, metalness: 0.16, clearcoat: 0.88 });
  const gold = new THREE.MeshPhysicalMaterial({ color: 0xdca55a, roughness: 0.18, metalness: 0.92, clearcoat: 0.6 });
  const slate = new THREE.MeshPhysicalMaterial({ color: 0x222630, roughness: 0.26, metalness: 0.65, clearcoat: 0.5 });

  let activeObj = null;
  let pop = 1;

  function setService(serviceId) {
    if (activeObj) group.remove(activeObj);
    const sub = new THREE.Group();
    if (serviceId === 'website') {
      const frame = new THREE.Mesh(new THREE.BoxGeometry(1.82, 1.22, 0.16), slate);
      const header = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.24, 0.22), primary);
      header.position.set(0, 0.34, 0.06);
      const card = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.58, 0.22), gold);
      card.position.set(0.42, -0.18, 0.1);
      const left = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.58, 0.18), primary);
      left.position.set(-0.38, -0.18, 0.06);
      sub.add(frame, header, card, left);
    } else if (serviceId === 'booking') {
      const slab = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 0.24, 48), slate);
      slab.rotation.x = Math.PI / 2;
      const ring = new THREE.Mesh(new THREE.TorusGeometry(1.22, 0.08, 22, 72), gold);
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.36, 32, 32), primary);
      dot.position.set(0, 0, 0.26);
      sub.add(slab, ring, dot);
    } else if (serviceId === 'branding') {
      const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(0.78, 0.26, 150, 28, 2, 3), primary);
      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.36, 32, 32), gold);
      orb.position.set(0.95, 0.55, 0.2);
      sub.add(knot, orb);
    } else if (serviceId === 'automation') {
      const r1 = new THREE.Mesh(new THREE.TorusGeometry(1.26, 0.05, 18, 84), slate);
      const r2 = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.06, 18, 72), gold);
      r2.rotation.x = Math.PI / 3;
      const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.56, 1), primary);
      sub.add(r1, r2, core);
    } else {
      const p1 = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.65, 0.38), slate);
      p1.position.set(-0.64, -0.35, 0);
      const p2 = new THREE.Mesh(new THREE.BoxGeometry(0.38, 1.08, 0.38), primary);
      p2.position.set(0, -0.14, 0);
      const p3 = new THREE.Mesh(new THREE.BoxGeometry(0.38, 1.56, 0.38), gold);
      p3.position.set(0.64, 0.1, 0);
      sub.add(p1, p2, p3);
    }
    activeObj = sub;
    group.add(activeObj);
    pop = 0.78;
  }

  setService('website');
  let targetAccent = new THREE.Color(initialIndustry.accentHex);
  const clock = new THREE.Clock();
  let raf = 0;

  function animate() {
    raf = requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    orbit.yaw += (orbit.targetYaw - orbit.yaw) * 0.07;
    orbit.pitch += (orbit.targetPitch - orbit.pitch) * 0.07;
    primary.color.lerp(targetAccent, 0.08);
    pop += (1 - pop) * 0.09;
    group.scale.setScalar(pop);
    group.rotation.y = orbit.yaw + t * 0.28;
    group.rotation.x = orbit.pitch + Math.sin(t * 0.5) * 0.1;
    group.position.y = Math.sin(t * 1.0) * 0.08;
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
  }
  animate();

  return {
    setIndustry(ind) {
      targetAccent = new THREE.Color(ind.accentHex);
    },
    setService,
    destroy() {
      cancelAnimationFrame(raf);
      stage.dispose();
    }
  };
}

/* ==========================================================================
   4. PACKAGES PAGE — Sculptural Layered Tier Blocks
   ========================================================================== */
export function mountPackageBlocksScene(container, initialCount = 4) {
  const stage = createStage(container, { cameraPos: [0, 1.25, 5.6] });
  if (!stage) return { setTier() {} };

  const { scene, camera, renderer, orbit } = stage;
  scene.add(createGroundShadowMesh(1.9, -1.35));

  const stack = new THREE.Group();
  scene.add(stack);

  const colors = [0x2563eb, 0xd96b27, 0x0f766e, 0xdca55a, 0xbe185d];
  const layers = colors.map((col, i) => {
    const g = new THREE.Group();
    const body = new THREE.MeshPhysicalMaterial({ color: 0x222630, roughness: 0.26, metalness: 0.55, clearcoat: 0.6 });
    const band = new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.2, metalness: 0.22, clearcoat: 0.85 });
    const size = 2.15 - i * 0.16;
    const block = new THREE.Mesh(new THREE.BoxGeometry(size, 0.24, size), body);
    const trim = new THREE.Mesh(new THREE.BoxGeometry(size + 0.06, 0.08, size + 0.06), band);
    trim.position.y = 0.09;
    g.add(block, trim);
    stack.add(g);
    return { group: g, targetY: 0, targetScale: 1, active: i < initialCount };
  });

  function setTier(count) {
    layers.forEach((l, i) => {
      l.active = i < count;
      if (l.active) {
        l.targetY = (i - (count - 1) / 2) * 0.45;
        l.targetScale = 1;
      } else {
        l.targetY = -2.2;
        l.targetScale = 0.001;
      }
    });
  }
  setTier(initialCount);

  const clock = new THREE.Clock();
  let raf = 0;

  function animate() {
    raf = requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    orbit.yaw += (orbit.targetYaw - orbit.yaw) * 0.06;
    orbit.pitch += (orbit.targetPitch - orbit.pitch) * 0.06;
    stack.rotation.y = orbit.yaw + t * 0.22 + 0.5;
    stack.rotation.x = orbit.pitch * 0.45;

    layers.forEach((l, i) => {
      const bob = l.active ? Math.sin(t * 1.4 + i * 0.7) * 0.03 : 0;
      l.group.position.y += (l.targetY + bob - l.group.position.y) * 0.09;
      const next = l.group.scale.x + (l.targetScale - l.group.scale.x) * 0.1;
      l.group.scale.setScalar(Math.max(0.001, next));
      l.group.visible = next > 0.02;
    });

    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
  }
  animate();

  return {
    setTier,
    destroy() {
      cancelAnimationFrame(raf);
      stage.dispose();
    }
  };
}

/* ==========================================================================
   5. CLIENT DASHBOARD — Vivid 3D Progress Ring & Gem
   ========================================================================== */
export function mountProgressRingScene(container, initialColor, initialPercent = 50) {
  const stage = createStage(container, { cameraPos: [0, 0.1, 4.4], fov: 36 });
  if (!stage) return { update() {} };

  const { scene, camera, renderer, orbit } = stage;
  const rig = new THREE.Group();
  scene.add(rig);

  const trackMat = new THREE.MeshPhysicalMaterial({ color: 0xe3d8c9, roughness: 0.35, metalness: 0.08 });
  const accentMat = new THREE.MeshPhysicalMaterial({ color: initialColor, roughness: 0.18, metalness: 0.2, clearcoat: 0.9 });
  const goldMat = new THREE.MeshPhysicalMaterial({ color: 0xdca55a, roughness: 0.18, metalness: 0.92, clearcoat: 0.65 });

  rig.add(new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.09, 20, 96), trackMat));

  let progressArc = null;
  function buildArc(pct) {
    if (progressArc) rig.remove(progressArc);
    const ratio = Math.max(0.08, Math.min(1, pct / 100));
    progressArc = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.13, 24, 96, Math.PI * 2 * ratio), accentMat);
    progressArc.rotation.z = Math.PI / 2;
    rig.add(progressArc);
  }
  buildArc(initialPercent);

  const centerGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.54, 0), goldMat);
  const innerCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), accentMat);
  rig.add(centerGem, innerCore);

  let targetColor = new THREE.Color(initialColor);
  const clock = new THREE.Clock();
  let raf = 0;

  function animate() {
    raf = requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    orbit.yaw += (orbit.targetYaw - orbit.yaw) * 0.06;
    orbit.pitch += (orbit.targetPitch - orbit.pitch) * 0.06;
    accentMat.color.lerp(targetColor, 0.08);

    rig.rotation.y = orbit.yaw + Math.sin(t * 0.5) * 0.24;
    rig.rotation.x = orbit.pitch + Math.cos(t * 0.4) * 0.08;
    centerGem.rotation.y = t * 0.55;
    centerGem.rotation.x = t * 0.3;

    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
  }
  animate();

  return {
    update(hexColor, pct) {
      targetColor = new THREE.Color(hexColor);
      buildArc(pct);
    },
    destroy() {
      cancelAnimationFrame(raf);
      stage.dispose();
    }
  };
}
