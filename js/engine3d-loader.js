/**
 * LUMA STUDIO — Performance-First Lazy Loader for Three.js 3D Scenes
 * - Defers loading Three.js (~2.1 MB vendor bundle) until a 3D viewport approaches the screen.
 * - Respects `prefers-reduced-motion: reduce` by rendering a crisp static visual fallback instead.
 * - Handles WebGL unavailability gracefully without throwing console errors.
 */

let enginePromise = null;

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function renderStaticFallback(container, label = 'Interactive 3D preview paused (reduced motion or WebGL unavailable)') {
  if (!container || container.querySelector('.stage-static-fallback')) return;
  const fallback = document.createElement('div');
  fallback.className = 'stage-static-fallback';
  fallback.setAttribute('aria-hidden', 'true');
  fallback.innerHTML = `
    <div class="stage-static-orb"></div>
    <div class="stage-static-ring"></div>
  `;
  container.prepend(fallback);
  const hint = container.querySelector('.canvas-hint');
  if (hint) hint.textContent = label;
}

function loadEngine() {
  if (!enginePromise) {
    enginePromise = import('./engine3d.js');
  }
  return enginePromise;
}

/**
 * Lazily mounts a named 3D scene function once `container` is near the viewport.
 * Returns a proxy controller whose methods queue cleanly until the scene mounts.
 */
export function lazyMount3D(container, mountFnName, getInitialArgs) {
  let controller = null;
  let queuedCalls = [];
  let mounted = false;

  const proxy = new Proxy(
    {},
    {
      get(_target, prop) {
        return (...args) => {
          if (controller && typeof controller[prop] === 'function') {
            return controller[prop](...args);
          }
          queuedCalls.push({ prop, args });
        };
      }
    }
  );

  if (!container) return proxy;

  if (prefersReducedMotion()) {
    renderStaticFallback(container, 'Static visual shown (Reduced Motion enabled)');
    return proxy;
  }

  const startMount = async () => {
    if (mounted) return;
    mounted = true;
    try {
      const mod = await loadEngine();
      const fn = mod[mountFnName];
      if (typeof fn !== 'function') return;
      const initArgs = typeof getInitialArgs === 'function' ? getInitialArgs() : [];
      controller = fn(container, ...initArgs);
      if (!controller || !container.querySelector('canvas')) {
        renderStaticFallback(container, 'Interactive 3D fallback active');
      } else {
        queuedCalls.forEach(({ prop, args }) => {
          if (typeof controller[prop] === 'function') controller[prop](...args);
        });
      }
      queuedCalls = [];
    } catch (err) {
      console.warn('3D scene fallback:', err);
      renderStaticFallback(container, 'Interactive 3D fallback active');
    }
  };

  if (typeof IntersectionObserver !== 'undefined') {
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          obs.disconnect();
          startMount();
        }
      },
      { rootMargin: '180px 0px' }
    );
    obs.observe(container);
  } else {
    startMount();
  }

  return proxy;
}
