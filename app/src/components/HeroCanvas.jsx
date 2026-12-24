import { useEffect, useRef } from 'react';

/**
 * The 3D scene behind the hero: two nested wireframe icosahedrons
 * surrounded by orbiting nodes, all rotating gently toward the cursor.
 *
 * Performance notes:
 *  - three.js is imported dynamically, so it lands in its own chunk
 *    and never blocks first paint. It is not even requested until the page
 *    has finished loading and the browser is idle, so it never competes with
 *    hydration or the hero's entrance.
 *  - The scene is skipped entirely on small screens, when the user prefers
 *    reduced motion, and when WebGL is software-rendered (see below).
 *  - The 150 nodes are two InstancedMeshes: 4 draw calls a frame, not 152.
 *  - A frame-time watchdog freezes the scene on a still frame if the device
 *    cannot keep up.
 *  - Rendering pauses when the canvas scrolls out of view.
 *
 * Why the software check: a machine with no usable GPU (many VMs, blocked
 * drivers, and every Lighthouse test server) renders WebGL on the CPU. There
 * each frame of this scene took well over 50 ms, forever, and Lighthouse's
 * desktop run measured 9-17 s of Total Blocking Time and a 42 s Time to
 * Interactive. A visitor on such a machine was getting a page that stuttered
 * and a fan that spun up, for a decorative background. Now they get the
 * static hero, which is designed to stand on its own.
 */

const SOFTWARE_GL = /swiftshader|llvmpipe|softpipe|software|basic render/i;

/** True when WebGL would run on the CPU rather than a GPU (or not at all). */
function isSoftwareWebGL() {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl', { failIfMajorPerformanceCaveat: true });
    // failIfMajorPerformanceCaveat makes the browser refuse a context it
    // would have to emulate in software.
    if (!gl) return true;
    const info = gl.getExtension('WEBGL_debug_renderer_info');
    const name = info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return SOFTWARE_GL.test(String(name));
  } catch {
    return true;
  }
}

/** Run fn after the load event, once the browser is idle. Returns a cancel function. */
function whenIdleAfterLoad(fn) {
  let idleId;
  let timer;
  const schedule = () => {
    if ('requestIdleCallback' in window) idleId = window.requestIdleCallback(fn, { timeout: 2500 });
    else timer = setTimeout(fn, 1200);
  };
  if (document.readyState === 'complete') schedule();
  else window.addEventListener('load', schedule, { once: true });
  return () => {
    window.removeEventListener('load', schedule);
    if (idleId !== undefined) window.cancelIdleCallback(idleId);
    clearTimeout(timer);
  };
}
export default function HeroCanvas() {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    const smallScreen = window.matchMedia('(max-width: 767px)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (smallScreen || reduced) return undefined;

    let disposed = false;
    let cleanup = () => {};

    const cancelStart = whenIdleAfterLoad(() => {
      if (disposed || isSoftwareWebGL()) return;
      start();
    });

    const start = () => import('three')
      .then((THREE) => {
        if (disposed || !hostRef.current) return;

        const width = host.clientWidth;
        const height = host.clientHeight;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
        camera.position.z = 13;

        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setSize(width, height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        host.appendChild(renderer.domElement);

        const group = new THREE.Group();
        // Sit the shape right of centre so it frames the headline instead of
        // running through it. (The left side also fades out — see the mask
        // on the host element below.)
        group.position.x = 3.2;
        scene.add(group);

        const outerGeo = new THREE.IcosahedronGeometry(3.4, 1);
        const outerMat = new THREE.MeshBasicMaterial({
          color: 0x3d2ef5,
          wireframe: true,
          transparent: true,
          opacity: 0.16,
        });
        const outer = new THREE.Mesh(outerGeo, outerMat);
        group.add(outer);

        const innerGeo = new THREE.IcosahedronGeometry(2.2, 0);
        const innerMat = new THREE.MeshBasicMaterial({
          color: 0x0b0b0d,
          wireframe: true,
          transparent: true,
          opacity: 0.14,
        });
        const inner = new THREE.Mesh(innerGeo, innerMat);
        group.add(inner);

        // Orbiting nodes. One InstancedMesh per colour: each node is a
        // transform in a buffer rather than its own object and draw call.
        const COUNT = 150;
        const nodeGeo = new THREE.SphereGeometry(0.055, 10, 10);
        const nodeMat = new THREE.MeshBasicMaterial({
          color: 0x0b0b0d,
          transparent: true,
          opacity: 0.4,
        });
        const accentMat = new THREE.MeshBasicMaterial({
          color: 0x3d2ef5,
          transparent: true,
          opacity: 0.75,
        });
        const accentCount = Math.ceil(COUNT / 9); // every ninth node, as before
        const plain = new THREE.InstancedMesh(nodeGeo, nodeMat, COUNT - accentCount);
        const accent = new THREE.InstancedMesh(nodeGeo, accentMat, accentCount);
        [plain, accent].forEach((m) => {
          m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
          m.frustumCulled = false; // nodes orbit outside the geometry's bounds
          group.add(m);
        });

        const nodes = [];
        const axis = new THREE.Vector3(0, 1, 0);
        let plainIndex = 0;
        let accentIndex = 0;
        for (let i = 0; i < COUNT; i += 1) {
          const isAccent = i % 9 === 0;
          const r = 4.6 + Math.random() * 5.4;
          const theta = Math.random() * Math.PI * 2;
          const phi = Math.acos(2 * Math.random() - 1);
          nodes.push({
            mesh: isAccent ? accent : plain,
            index: isAccent ? accentIndex++ : plainIndex++,
            position: new THREE.Vector3(
              r * Math.sin(phi) * Math.cos(theta),
              r * Math.sin(phi) * Math.sin(theta) * 0.6,
              r * Math.cos(phi)
            ),
            speed: 0.0006 + Math.random() * 0.0016,
            offset: Math.random() * Math.PI * 2,
          });
        }
        const matrix = new THREE.Matrix4();
        const writeNodes = () => {
          nodes.forEach((n) => {
            matrix.makeTranslation(n.position.x, n.position.y, n.position.z);
            n.mesh.setMatrixAt(n.index, matrix);
          });
          plain.instanceMatrix.needsUpdate = true;
          accent.instanceMatrix.needsUpdate = true;
        };
        writeNodes();

        let pointerX = 0;
        let pointerY = 0;
        const onMove = (e) => {
          pointerX = e.clientX / window.innerWidth - 0.5;
          pointerY = e.clientY / window.innerHeight - 0.5;
        };
        window.addEventListener('mousemove', onMove, { passive: true });

        // Pause the render loop when the hero is off screen.
        let visible = true;
        const visObserver = new IntersectionObserver(
          ([entry]) => {
            visible = entry.isIntersecting;
          },
          { threshold: 0 }
        );
        visObserver.observe(host);

        // Watchdog: time the first frames' JavaScript + render submission.
        // If the median is over half a 60 fps frame, this device cannot run
        // the scene smoothly — keep the frame already on screen and stop.
        const SAMPLE = 24;
        const BUDGET_MS = 8;
        const samples = [];

        let frame;
        let t = 0;
        const tick = () => {
          frame = requestAnimationFrame(tick);
          if (!visible) return;
          const began = performance.now();

          t += 0.008;
          outer.rotation.x += 0.0013;
          outer.rotation.y += 0.0021;
          inner.rotation.x -= 0.0026;
          inner.rotation.y -= 0.0017;

          nodes.forEach((n) => {
            n.position.applyAxisAngle(axis, n.speed);
            n.position.y += Math.sin(t + n.offset) * 0.0016;
          });
          writeNodes();

          group.rotation.y += (pointerX * 0.5 - group.rotation.y) * 0.03;
          group.rotation.x += (pointerY * 0.32 - group.rotation.x) * 0.03;

          renderer.render(scene, camera);

          if (samples.length < SAMPLE) {
            samples.push(performance.now() - began);
            if (samples.length === SAMPLE) {
              const median = [...samples].sort((a, b) => a - b)[SAMPLE >> 1];
              if (median > BUDGET_MS) cancelAnimationFrame(frame);
            }
          }
        };
        tick();

        const onResize = () => {
          if (!hostRef.current) return;
          const w = host.clientWidth;
          const h = host.clientHeight;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
          // Resizing clears the canvas; redraw so a scene the watchdog has
          // frozen does not go blank.
          renderer.render(scene, camera);
        };
        window.addEventListener('resize', onResize);

        cleanup = () => {
          cancelAnimationFrame(frame);
          window.removeEventListener('mousemove', onMove);
          window.removeEventListener('resize', onResize);
          visObserver.disconnect();

          outerGeo.dispose();
          innerGeo.dispose();
          nodeGeo.dispose();
          plain.dispose();
          accent.dispose();
          outerMat.dispose();
          innerMat.dispose();
          nodeMat.dispose();
          accentMat.dispose();
          renderer.dispose();

          if (renderer.domElement.parentNode) {
            renderer.domElement.parentNode.removeChild(renderer.domElement);
          }
        };
      })
      .catch(() => {
        // three.js failed to load — the hero still works without it.
      });

    return () => {
      disposed = true;
      cancelStart();
      cleanup();
    };
  }, []);

  // The mask fades the scene out toward the left, where the headline and
  // intro paragraph sit, so orbiting dots never cross the text people read.
  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="absolute inset-0 z-0 [-webkit-mask-image:linear-gradient(90deg,transparent_0%,rgba(0,0,0,0.25)_32%,#000_62%)] [mask-image:linear-gradient(90deg,transparent_0%,rgba(0,0,0,0.25)_32%,#000_62%)]"
    />
  );
}
