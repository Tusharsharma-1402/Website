/**
 * Luma Studio — Bright Daylight 3D Engine (Three.js)
 * Tasteful sunlit ceramic, soft pastel, and frosted glass 3D accents for:
 *   1. mountHomeScene          (Home Hero)
 *   2. mountServiceOrbScene    (Services Showcase)
 *   3. mountPackageBlocksScene (Packages Stack Preview)
 *   4. mountProgressRingScene  (Client Dashboard 3D Progress Ring)
 */

import * as THREE from './vendor/three.module.js';

function createDaylightEnv(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0xfbf8f2);

  const skyPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(18, 18),
    new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide })
  );
  skyPanel.position.set(0, 12, 0);
  skyPanel.rotation.x = Math.PI / 2;
  envScene.add(skyPanel);

  const peachBounce = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 10),
    new THREE.MeshBasicMaterial({ color: 0xffe4cc, side: THREE.DoubleSide })
  );
  peachBounce.position.set(12, 2, 6);
  peachBounce.lookAt(0, 0, 0);
  envScene.add(peachBounce);

  const skyBounce = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 10),
    new THREE.MeshBasicMaterial({ color: 0xdceeff, side: THREE.DoubleSide })
  );
  skyBounce.position.set(-12, 2, -6);
  skyBounce.lookAt(0, 0, 0);
  envScene.add(skyBounce);

  const rt = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  return rt.texture;
}

function createStage(container, { cameraPos = [0, 0.35, 5.5], fov = 36 } = {}) {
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
  renderer.toneMappingExposure = 1.08;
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

  scene.add(new THREE.HemisphereLight(0xffffff, 0xf2e6d8, 1.3));
  const sun = new THREE.DirectionalLight(0xfff6ea, 1.9);
  sun.position.set(5, 8, 6);
  scene.add(sun);

  const fill = new THREE.DirectionalLight(0xdbeeff, 0.85);
  fill.position.set(-5, 3, -4);
  scene.add(fill);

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
    orbit.targetPitch = Math.max(-0.6, Math.min(0.6, orbit.targetPitch + (e.clientY - orbit.prevY) * 0.006));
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
   1. HOME HERO — Floating Daylight Ceramic & Pastel Sculpture
   ========================================================================== */
export function mountHomeScene(container, initialIndustry) {
  const stage = createStage(container, { cameraPos: [0, 0.2, 5.5] });
  if (!stage) return { setIndustry() {} };

  const { scene, camera, renderer, orbit } = stage;
  const root = new THREE.Group();
  scene.add(root);

  const ceramic = new THREE.MeshPhysicalMaterial({ color: 0xfbf8f3, roughness: 0.22, metalness: 0.05, clearcoat: 0.85 });
  const accent = new THREE.MeshPhysicalMaterial({ color: initialIndustry.accentHex, roughness: 0.26, metalness: 0.16, clearcoat: 0.65 });
  const pastel = new THREE.MeshPhysicalMaterial({ color: initialIndustry.pastelHex, roughness: 0.34, metalness: 0.04, clearcoat: 0.5 });
  const glass = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.08, transmission: 0.72, transparent: true, opacity: 0.88 });

  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.72, 0.045, 24, 96), accent);
  ring.rotation.x = Math.PI * 0.36;
  root.add(ring);

  const orbs = new THREE.Group();
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const s = new THREE.Mesh(new THREE.SphereGeometry(i % 2 === 0 ? 0.16 : 0.11, 24, 24), i % 2 === 0 ? pastel : accent);
    s.position.set(Math.cos(a) * 1.72, Math.sin(a) * 0.42, Math.sin(a) * 1.72);
    orbs.add(s);
  }
  root.add(orbs);

  const core = new THREE.Group();
  root.add(core);

  function buildCore(shape) {
    while (core.children.length) core.remove(core.children[0]);
    if (shape === 'campus') {
      core.add(
        new THREE.Mesh(new THREE.TorusKnotGeometry(0.75, 0.24, 140, 28, 2, 3), ceramic),
        new THREE.Mesh(new THREE.SphereGeometry(0.44, 36, 36), accent)
      );
    } else if (shape === 'resort') {
      const arch = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.19, 28, 84, Math.PI * 1.35), ceramic);
      arch.rotation.z = 0.5;
      const sun = new THREE.Mesh(new THREE.SphereGeometry(0.46, 36, 36), accent);
      sun.position.y = 0.14;
      const deck = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 0.1, 48), pastel);
      deck.position.y = -0.45;
      core.add(arch, sun, deck);
    } else if (shape === 'cafe') {
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.56, 1.2, 36), ceramic);
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.14, 24, 72), accent);
      band.rotation.x = Math.PI / 2;
      band.position.y = 0.14;
      const top = new THREE.Mesh(new THREE.SphereGeometry(0.42, 32, 32), pastel);
      top.position.y = 0.68;
      core.add(cup, band, top);
    } else if (shape === 'wellness') {
      const s1 = new THREE.Mesh(new THREE.SphereGeometry(0.62, 36, 36), ceramic);
      s1.position.set(-0.34, -0.1, 0);
      const s2 = new THREE.Mesh(new THREE.SphereGeometry(0.52, 36, 36), accent);
      s2.position.set(0.4, 0.24, 0.15);
      const s3 = new THREE.Mesh(new THREE.SphereGeometry(0.42, 36, 36), glass);
      s3.position.set(0.04, 0.52, -0.22);
      core.add(s1, s2, s3);
    } else if (shape === 'boutique') {
      const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.95, 0), glass);
      const inner = new THREE.Mesh(new THREE.OctahedronGeometry(0.55, 0), accent);
      const halo = new THREE.Mesh(new THREE.TorusGeometry(1.02, 0.08, 20, 72), ceramic);
      halo.rotation.y = Math.PI / 3;
      core.add(gem, inner, halo);
    } else {
      const b1 = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.3, 1.12), ceramic);
      b1.position.y = -0.5;
      const b2 = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.34, 0.9), pastel);
      b2.position.set(0.14, -0.12, 0.1);
      const b3 = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.36, 0.7), accent);
      b3.position.set(-0.12, 0.28, -0.08);
      core.add(b1, b2, b3);
    }
  }

  buildCore(initialIndustry.sceneShape);
  let targetAccent = new THREE.Color(initialIndustry.accentHex);
  let targetPastel = new THREE.Color(initialIndustry.pastelHex);
  let pop = 1;
  const clock = new THREE.Clock();
  let raf = 0;

  function animate() {
    raf = requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    orbit.yaw += (orbit.targetYaw - orbit.yaw) * 0.07;
    orbit.pitch += (orbit.targetPitch - orbit.pitch) * 0.07;
    accent.color.lerp(targetAccent, 0.07);
    pastel.color.lerp(targetPastel, 0.07);
    pop += (1 - pop) * 0.09;
    core.scale.setScalar(pop);

    root.rotation.y = orbit.yaw + t * 0.22;
    root.rotation.x = orbit.pitch + Math.sin(t * 0.6) * 0.08;
    root.position.y = Math.sin(t * 1.1) * 0.1;
    ring.rotation.z = t * 0.22;
    orbs.rotation.y = -t * 0.28;

    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
  }
  animate();

  return {
    setIndustry(ind) {
      targetAccent = new THREE.Color(ind.accentHex);
      targetPastel = new THREE.Color(ind.pastelHex);
      pop = 0.78;
      buildCore(ind.sceneShape);
    },
    destroy() {
      cancelAnimationFrame(raf);
      stage.dispose();
    }
  };
}

/* ==========================================================================
   2. SERVICES PAGE — Interactive 3D Service Visual (Changes per Service)
   ========================================================================== */
export function mountServiceOrbScene(container, initialIndustry) {
  const stage = createStage(container, { cameraPos: [0, 0.15, 5.2] });
  if (!stage) return { setIndustry() {}, setService() {} };

  const { scene, camera, renderer, orbit } = stage;
  const group = new THREE.Group();
  scene.add(group);

  const ceramic = new THREE.MeshPhysicalMaterial({ color: 0xfbf8f3, roughness: 0.22, metalness: 0.05, clearcoat: 0.85 });
  const accent = new THREE.MeshPhysicalMaterial({ color: initialIndustry.accentHex, roughness: 0.25, metalness: 0.18, clearcoat: 0.7 });
  const glass = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.1, transmission: 0.65, transparent: true, opacity: 0.88 });

  let activeObj = null;
  let pop = 1;

  function setService(serviceId) {
    if (activeObj) group.remove(activeObj);
    const sub = new THREE.Group();
    if (serviceId === 'website') {
      const frame = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.18, 0.16), ceramic);
      const pill = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.24, 0.22), accent);
      pill.position.set(-0.28, 0.2, 0.08);
      const card = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.65, 0.2), glass);
      card.position.set(0.42, -0.05, 0.12);
      sub.add(frame, pill, card);
    } else if (serviceId === 'booking') {
      const slab = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 0.22, 48), ceramic);
      slab.rotation.x = Math.PI / 2;
      const ring = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.07, 20, 72), accent);
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.32, 32, 32), accent);
      dot.position.set(0, 0, 0.24);
      sub.add(slab, ring, dot);
    } else if (serviceId === 'branding') {
      const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(0.76, 0.26, 150, 28, 2, 3), accent);
      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.35, 32, 32), ceramic);
      orb.position.set(0.95, 0.55, 0.2);
      sub.add(knot, orb);
    } else if (serviceId === 'automation') {
      const r1 = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.045, 18, 84), ceramic);
      const r2 = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.055, 18, 72), accent);
      r2.rotation.x = Math.PI / 3;
      const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.55, 1), glass);
      sub.add(r1, r2, core);
    } else {
      const p1 = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.65, 0.36), ceramic);
      p1.position.set(-0.62, -0.35, 0);
      const p2 = new THREE.Mesh(new THREE.BoxGeometry(0.36, 1.05, 0.36), ceramic);
      p2.position.set(0, -0.15, 0);
      const p3 = new THREE.Mesh(new THREE.BoxGeometry(0.36, 1.5, 0.36), accent);
      p3.position.set(0.62, 0.08, 0);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.26, 28, 28), glass);
      cap.position.set(0.62, 1.05, 0);
      sub.add(p1, p2, p3, cap);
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
    accent.color.lerp(targetAccent, 0.07);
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
   3. PACKAGES PAGE — Floating Ceramic & Pastel Package Tier Stack
   ========================================================================== */
export function mountPackageBlocksScene(container, initialCount = 4, initialColor = 0xe38b54) {
  const stage = createStage(container, { cameraPos: [0, 1.25, 5.6] });
  if (!stage) return { setTier() {} };

  const { scene, camera, renderer, orbit } = stage;
  const stack = new THREE.Group();
  scene.add(stack);

  const colors = [0x6b9ce6, 0xe39962, 0x54b59c, 0xd97d94, 0xd6ad60];
  const layers = colors.map((col, i) => {
    const g = new THREE.Group();
    const pearl = new THREE.MeshPhysicalMaterial({ color: 0xfbf8f3, roughness: 0.24, metalness: 0.04, clearcoat: 0.78 });
    const band = new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.28, metalness: 0.12, clearcoat: 0.6 });
    const size = 2.15 - i * 0.16;
    const block = new THREE.Mesh(new THREE.BoxGeometry(size, 0.25, size), pearl);
    const trim = new THREE.Mesh(new THREE.BoxGeometry(size + 0.05, 0.07, size + 0.05), band);
    trim.position.y = 0.08;
    g.add(block, trim);
    stack.add(g);
    return { group: g, targetY: 0, targetScale: 1, active: i < initialCount };
  });

  function setTier(count) {
    layers.forEach((l, i) => {
      l.active = i < count;
      if (l.active) {
        l.targetY = (i - (count - 1) / 2) * 0.46;
        l.targetScale = 1;
      } else {
        l.targetY = -2.2;
        l.targetScale = 0.001;
      }
    });
  }
  setTier(initialCount, initialColor);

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
      const bob = l.active ? Math.sin(t * 1.4 + i * 0.7) * 0.032 : 0;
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
   4. CLIENT DASHBOARD — Clean 3D Live Progress Ring & Gem
   ========================================================================== */
export function mountProgressRingScene(container, initialColor, initialPercent = 50) {
  const stage = createStage(container, { cameraPos: [0, 0.1, 4.4], fov: 36 });
  if (!stage) return { update() {} };

  const { scene, camera, renderer, orbit } = stage;
  const rig = new THREE.Group();
  scene.add(rig);

  const trackMat = new THREE.MeshPhysicalMaterial({ color: 0xefe9df, roughness: 0.35, metalness: 0.05 });
  const accentMat = new THREE.MeshPhysicalMaterial({ color: initialColor, roughness: 0.22, metalness: 0.18, clearcoat: 0.75 });
  const glassMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.1, transmission: 0.65, transparent: true, opacity: 0.9 });

  const trackRing = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.09, 20, 96), trackMat);
  rig.add(trackRing);

  let progressArc = null;
  function buildArc(pct) {
    if (progressArc) rig.remove(progressArc);
    const ratio = Math.max(0.08, Math.min(1, pct / 100));
    progressArc = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.12, 24, 96, Math.PI * 2 * ratio), accentMat);
    progressArc.rotation.z = Math.PI / 2;
    rig.add(progressArc);
  }
  buildArc(initialPercent);

  const centerGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.56, 0), glassMat);
  const innerDot = new THREE.Mesh(new THREE.SphereGeometry(0.26, 28, 28), accentMat);
  rig.add(centerGem, innerDot);

  let targetColor = new THREE.Color(initialColor);
  const clock = new THREE.Clock();
  let raf = 0;

  function animate() {
    raf = requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    orbit.yaw += (orbit.targetYaw - orbit.yaw) * 0.06;
    orbit.pitch += (orbit.targetPitch - orbit.pitch) * 0.06;
    accentMat.color.lerp(targetColor, 0.08);

    rig.rotation.y = orbit.yaw + Math.sin(t * 0.5) * 0.22;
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
