import * as THREE from 'three';

export interface HeroStageController {
  setPhraseMood: (index: number) => void;
  destroy: () => void;
}

export interface RigInspectorController {
  setFocus: (mode: 'all' | 'hands' | 'face') => void;
  destroy: () => void;
}

type Focus = Parameters<RigInspectorController['setFocus']>[0];
type XYZ = [number, number, number];
const JADE = 0x2dd4bf;
const TAU = 2 * Math.PI;
const UP = new THREE.Vector3(0, 1, 0);

// Exact solution for a critically damped spring over one frame, with time in seconds.
function spring(initial: number) {
  let value = initial;
  let velocity = 0;
  return (target: number, dt: number, rate: number, snap: boolean) => {
    if (snap) {
      velocity = 0;
      value = target;
      return value;
    }
    const offset = value - target;
    const slope = velocity + rate * offset;
    const decay = Math.exp(-rate * dt);
    value = target + (offset + slope * dt) * decay;
    velocity = (velocity - rate * slope * dt) * decay;
    return value;
  };
}

function releaseResources(scene: THREE.Scene) {
  // Materials and textures can be shared within a stage.
  const resources = new Set<THREE.BufferGeometry | THREE.Material | THREE.Texture>();
  if (scene.background instanceof THREE.Texture) resources.add(scene.background);
  scene.traverse((object) => {
    if (object instanceof THREE.InstancedMesh) object.dispose();
    if (!(object instanceof THREE.Mesh || object instanceof THREE.Line || object instanceof THREE.Points)) return;
    resources.add(object.geometry);
    const materials = Array.isArray(object.material) ? object.material : [object.material];
    for (const material of materials) {
      resources.add(material);
      if (material.map) resources.add(material.map);
    }
  });
  resources.forEach((resource) => resource.dispose());
}

function studioBackdrop() {
  const surface = document.createElement('canvas');
  surface.width = surface.height = 512;
  const ctx = surface.getContext('2d');
  if (!ctx) return new THREE.Color(0x0c0e11);
  const gradient = ctx.createRadialGradient(244, 210, 0, 244, 210, 340);
  gradient.addColorStop(0, '#222a30');
  gradient.addColorStop(0.65, '#101317');
  gradient.addColorStop(1, '#08090b');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 512, 512);
  const texture = new THREE.CanvasTexture(surface);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createStage(canvas: HTMLCanvasElement, hero: boolean) {
  let renderer: THREE.WebGLRenderer;
  try {
    // Probe before constructing the renderer so unsupported devices fall back quietly.
    const context = canvas.getContext('webgl2', {
      alpha: hero, antialias: true, powerPreference: 'high-performance',
    });
    if (!context || context.isContextLost()) return null;
    renderer = new THREE.WebGLRenderer({ canvas, context, alpha: hero, antialias: true });
  } catch {
    return null;
  }
  renderer.setClearColor(0x090a0d, hero ? 0 : 1);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.025, 20);

  if (!hero) {
    scene.background = studioBackdrop();
    const key = new THREE.DirectionalLight(0xfffaf1, 2.5);
    key.position.set(-3, 5, 4);
    const rim = new THREE.DirectionalLight(0xd9ebff, 3.6);
    rim.position.set(3, 2, -2);
    const edge = new THREE.DirectionalLight(0x78e7d7, 1.4);
    edge.position.set(-3, 0.5, -2);
    scene.add(new THREE.HemisphereLight(0xf2f7ff, 0x81898f, 1.25), key, rim, edge);
  }

  const timer = new THREE.Timer();
  timer.connect(document);
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const events = new AbortController();
  const { signal } = events;
  const container = canvas.parentElement ?? canvas;
  let visible = true;
  let lost = false;
  let width = 0;
  let height = 0;
  let frameId = 0;
  let resume = true;
  let draw: (dt: number, reduced: boolean, resumed: boolean, height: number) => void;
  let layout: ((width: number, height: number) => void) | undefined;

  function pause() {
    cancelAnimationFrame(frameId);
    frameId = 0;
    resume = true;
  }

  function invalidate() {
    if (signal.aborted || lost || !visible || document.hidden || !width || !height) return;
    if (!frameId) frameId = requestAnimationFrame(frame);
  }

  function frame(timestamp: number) {
    frameId = 0;
    if (resume) timer.reset();
    timer.update(timestamp);
    const dt = THREE.MathUtils.clamp(timer.getDelta(), 0, 0.05);
    draw(dt, motion.matches, resume, height);
    resume = false;
    if (signal.aborted || lost) return;
    renderer.render(scene, camera);
    if (!motion.matches) invalidate();
  }

  function resize() {
    if (signal.aborted || lost) return;
    const w = container.clientWidth;
    const h = container.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (w === width && h === height && dpr === renderer.getPixelRatio()) return;
    width = w;
    height = h;
    if (!w || !h) return pause();
    renderer.setDrawingBufferSize(w, h, dpr);
    camera.aspect = w / h;
    layout?.(w, h);
    camera.updateProjectionMatrix();
    invalidate();
  }

  const ro = new ResizeObserver(resize);
  const io = new IntersectionObserver((entries) => {
    visible = entries[entries.length - 1].isIntersecting;
    if (visible) invalidate();
    else pause();
  });
  window.addEventListener('resize', resize, { signal });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pause();
    else invalidate();
  }, { signal });
  motion.addEventListener('change', () => {
    pause();
    invalidate();
  }, { signal });
  canvas.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
    lost = true;
    pause();
    // Detach the old context's disposal callbacks before Three creates new GL handles.
    // Keep the CPU geometry, material definitions and canvas pixels for the next draw.
    releaseResources(scene);
  }, { signal });
  canvas.addEventListener('webglcontextrestored', () => {
    // Three has rebuilt the GL state. Reapply the viewport even if the CSS size is unchanged.
    lost = false;
    renderer.setClearColor(0x090a0d, hero ? 0 : 1);
    if (scene.background instanceof THREE.Texture) scene.background.needsUpdate = true;
    width = 0;
    resize();
  }, { signal });

  return {
    scene, camera, signal, motion, invalidate,
    start(update: typeof draw, onResize?: typeof layout) {
      draw = update;
      layout = onResize;
      ro.observe(container);
      io.observe(canvas);
      resize();
    },
    destroy() {
      if (signal.aborted) return;
      pause();
      events.abort();
      ro.disconnect();
      io.disconnect();
      timer.dispose();
      if (!lost) {
        releaseResources(scene);
        // Reset texture upload flags before another stage reuses this canvas.
        renderer.resetState();
      }
      scene.background = null;
      scene.clear();
      renderer.dispose();
    },
  };
}

function mesh(parent: THREE.Object3D, geometry: THREE.BufferGeometry, material: THREE.Material) {
  const part = new THREE.Mesh(geometry, material);
  parent.add(part);
  return part;
}

function profile(points: [number, number][], sides = 48) {
  return new THREE.LatheGeometry(points.map(([radius, y]) => new THREE.Vector2(radius, y)), sides);
}

function lineMaterial(color: number, opacity: number) {
  return new THREE.LineBasicMaterial({ color, transparent: true, opacity, depthWrite: false });
}

function outline(parent: THREE.Object3D, points: THREE.Vector3[], material: THREE.LineBasicMaterial) {
  const geometry = new THREE.BufferGeometry().setFromPoints(points);
  const line = new THREE.Line(geometry, material);
  parent.add(line);
  return line;
}

// A partial instrument dial behind the signing space. Keep all graduation marks in one draw.
function addDial(scene: THREE.Scene) {
  const radius = 0.71;
  const dial = new THREE.Group();
  dial.position.set(0, -0.055, -0.48);
  scene.add(dial);
  const metal = lineMaterial(0xb3c6ce, 0.16);
  const ticks: THREE.Vector3[] = [];
  const point = (angle: number, r: number) => new THREE.Vector3(Math.sin(angle) * r, Math.cos(angle) * r, 0);
  const sweep = (radius: number, from: number, length: number, material: THREE.LineBasicMaterial) => {
    const points = Array.from({ length: 161 }, (_, i) => point(from + length * i / 160, radius));
    return outline(dial, points, material);
  };
  sweep(radius, -2.42, 4.84, metal);
  for (let i = -45; i <= 45; i++) {
    const angle = i * TAU / 120;
    ticks.push(point(angle, radius + 0.012), point(angle, radius + (i % 5 ? 0.024 : 0.047)));
  }
  dial.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(ticks), metal));
  const indicator = sweep(radius, -0.085, 0.17, lineMaterial(JADE, 0.48));
  indicator.position.z = 0.002;
}

type Region = 'body' | 'hands' | 'face';

function finishes() {
  const colors: { region: Region; base: THREE.Color; color: THREE.Color }[] = [];
  function track<T extends { color: THREE.Color }>(region: Region, material: T) {
    colors.push({ region, base: material.color.clone(), color: material.color });
    return material;
  }
  function satin(region: Region, color: number, roughness = 0.48) {
    return track(region, new THREE.MeshStandardMaterial({ color, roughness, metalness: 0.32 }));
  }
  function enamel(region: Region, color: number) {
    return track(region, new THREE.MeshBasicMaterial({ color }));
  }
  return {
    shell: satin('body', 0x353c43),
    underlay: satin('body', 0x14191f),
    bearing: satin('body', 0x828f97, 0.35),
    trim: enamel('body', JADE),
    mask: satin('face', 0x2e353b, 0.56),
    temple: satin('face', 0x718089),
    marker: enamel('face', 0x78eedb),
    contour: track('face', lineMaterial(0xa5babf, 0.46)),
    features: track('face', lineMaterial(JADE, 0.9)),
    palm: satin('hands', 0x45535a),
    joint: satin('hands', 0x202830, 0.34),
    ceramic: satin('hands', 0xc0d1d1, 0.39),
    sensor: enamel('hands', JADE),
    focus(hands: number, face: number) {
      for (const { region, base, color } of colors) {
        const dim = region === 'body' ? hands + face : region === 'hands' ? face : hands;
        color.copy(base).multiplyScalar(1 - 0.88 * dim);
      }
    },
  };
}

type Finishes = ReturnType<typeof finishes>;

function buildHead(root: THREE.Group, finish: Finishes) {
  const head = new THREE.Group();
  head.position.set(0, 0.42, 0.012);
  root.add(head);

  // The skin and the tracks share a tapered jaw and a slightly forward chin.
  const jawWidth = (v: number) => 0.148 * (1 + 0.32 * Math.min(0, v));
  const chin = (v: number) => 0.044 * Math.min(0, v) ** 2;
  const mask = new THREE.SphereGeometry(1, 64, 48);
  const vertices = mask.getAttribute('position');
  for (let i = 0; i < vertices.count; i++) {
    const v = vertices.getY(i);
    vertices.setXYZ(i, vertices.getX(i) * jawWidth(v), v * 0.19, vertices.getZ(i) * 0.16 + chin(v));
  }
  mask.computeVertexNormals();
  mesh(head, mask, finish.mask);

  const hinge = new THREE.CylinderGeometry(0.038, 0.038, 0.017, 32);
  const insert = new THREE.CylinderGeometry(0.03, 0.03, 0.019, 32);
  const seam = new THREE.TorusGeometry(1, 0.005, 5, 80);
  for (const side of [-1, 1]) {
    const ear = new THREE.Group();
    ear.position.set(side * 0.144, 0.001, -0.008);
    ear.rotation.z = Math.PI / 2;
    head.add(ear);
    mesh(ear, hinge, finish.temple);
    mesh(ear, insert, finish.mask);
    const ring = mesh(ear, seam, finish.marker);
    ring.rotation.x = Math.PI / 2;
    ring.scale.setScalar(0.024);
    ring.position.y = -side * 0.01;
  }

  const surfaceZ = (x: number, y: number) => {
    const v = y / 0.19;
    return 0.16 * Math.sqrt(Math.max(0, 1 - v * v - (x / jawWidth(v)) ** 2)) + chin(v) + 0.003;
  };
  // A fine seam defines the perimeter of the face plate.
  const perimeter: THREE.Vector3[] = [];
  for (let i = 0; i <= 96; i++) {
    const a = TAU * i / 96;
    const v = 0.935 * Math.cos(a);
    const x = jawWidth(v) * 0.935 * Math.sin(a);
    perimeter.push(new THREE.Vector3(x, v * 0.19, surfaceZ(x, v)));
  }
  outline(head, perimeter, finish.contour);

  // 13 jaw + 16 eyelid + 10 brow + 3 bridge + 10 lip landmarks.
  // Each sample drives both the path and its marker, even during a blink.
  const markers = new THREE.InstancedMesh(new THREE.SphereGeometry(0.0045, 10, 8), finish.marker, 52);
  markers.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  markers.frustumCulled = false;
  head.add(markers);
  const transform = new THREE.Matrix4();
  let first = 0;
  function track(count: number, closed = false, fine = false) {
    const offset = first;
    first += count;
    const coords = new THREE.BufferAttribute(new Float32Array(count * 3), 3).setUsage(THREE.DynamicDrawUsage);
    const geo = new THREE.BufferGeometry().setAttribute('position', coords);
    const stroke = closed ? new THREE.LineLoop(geo, finish.features)
      : new THREE.Line(geo, fine ? finish.contour : finish.features);
    stroke.frustumCulled = false;
    head.add(stroke);
    return (i: number, x: number, y: number) => {
      const z = surfaceZ(x, y);
      coords.setXYZ(i, x, y, z);
      markers.setMatrixAt(offset + i, transform.makeTranslation(x, y, z));
      if (i === count - 1) coords.needsUpdate = true;
    };
  }

  const jaw = track(13, false, true);
  for (let i = 0; i < 13; i++) {
    const a = Math.PI * i / 12;
    const y = -0.012 - Math.sin(a) * 0.145;
    jaw(i, -Math.cos(a) * jawWidth(y / 0.19) * 0.85, y);
  }
  const bridge = track(3, false, true);
  for (let i = 0; i < 3; i++) bridge(i, 0, 0.026 - i * 0.028);
  const eyes = [-1, 1].map((side) => ({ side, lid: track(8, true), brow: track(5) }));
  const lips = track(10, true);
  return (t: number) => {
    head.rotation.set(0.04 * Math.sin(t * 0.8), 0.095 * Math.sin(t * 0.58 + 0.5), 0.03 * Math.cos(t * 0.61));
    const blink = 1 - 0.82 * Math.pow(Math.max(0, Math.cos(1.55 * t - 2.2)), 140);
    for (const { side, lid, brow } of eyes) {
      for (let i = 0; i < 8; i++) {
        const a = TAU * i / 8;
        lid(i, side * (0.055 + Math.cos(a) * 0.031), 0.023 + Math.sin(a) * 0.012 * blink);
      }
      for (let i = 0; i < 5; i++) {
        const u = i / 4;
        const raise = 0.006 * Math.sin(t * 1.32 + side * 0.26);
        brow(i, side * (0.024 + u * 0.069), 0.062 + 0.012 * Math.sin(u * Math.PI) + raise);
      }
    }
    const opening = 0.008 + 0.004 * Math.sin(t * 1.85);
    for (let i = 0; i < 10; i++) {
      const a = TAU * i / 10;
      lips(i, Math.cos(a) * 0.039, -0.076 + Math.sin(a) * opening + 0.004 * Math.cos(a) ** 2);
    }
    markers.instanceMatrix.needsUpdate = true;
  };
}

function buildRig(scene: THREE.Scene) {
  const finish = finishes();
  const torso = new THREE.Group();
  scene.add(torso);
  const ball = new THREE.SphereGeometry(1, 20, 14);
  const bezel = new THREE.TorusGeometry(1, 0.045, 8, 40);
  const shaft = profile([
    [0, 0], [0.76, 0], [0.94, 0.035], [1, 0.12], [0.98, 0.35],
    [0.79, 0.92], [0.73, 0.98], [0.62, 1], [0, 1],
  ], 16);

  function sphere(parent: THREE.Object3D, radius: number, material: THREE.Material) {
    const part = mesh(parent, ball, material);
    part.scale.setScalar(radius);
    return part;
  }

  // The bevels stop just short of each pivot, leaving a visible bearing between segments.
  function link(parent: THREE.Group, delta: XYZ, radius: number, material: THREE.Material, inset: number) {
    const tip = new THREE.Group();
    tip.position.set(...delta);
    parent.add(tip);
    const axis = tip.position.clone().normalize();
    const part = mesh(parent, shaft, material);
    part.position.copy(axis).multiplyScalar(inset);
    part.quaternion.setFromUnitVectors(UP, axis);
    part.scale.set(radius, tip.position.length() - 2 * inset, radius);
    return tip;
  }

  function housing(parent: THREE.Group, points: [number, number][], depth: number, material: THREE.Material) {
    const part = mesh(parent, profile(points), material);
    part.scale.z = depth;
    return part;
  }

  // Separate breastplate, lower ribs and waist with recessed graphite seams.
  housing(torso, [
    [0, -0.56], [0.145, -0.56], [0.166, -0.54], [0.153, -0.41],
    [0.18, -0.27], [0.195, -0.16], [0.17, 0.04], [0, 0.06],
  ], 0.6, finish.underlay);
  housing(torso, [
    [0, -0.374], [0.152, -0.374], [0.168, -0.365], [0.196, -0.246],
    [0.201, -0.212], [0.194, -0.206], [0, -0.206],
  ], 0.61, finish.shell);
  housing(torso, [
    [0, -0.189], [0.191, -0.189], [0.208, -0.18], [0.228, -0.105],
    [0.251, -0.023], [0.255, 0.048], [0.236, 0.08], [0.14, 0.121],
    [0.097, 0.134], [0, 0.134],
  ], 0.55, finish.shell);
  housing(torso, [
    [0, 0.132], [0.088, 0.132], [0.088, 0.149], [0.061, 0.159],
    [0.052, 0.203], [0.058, 0.292], [0, 0.294],
  ], 0.9, finish.underlay);
  const collar = mesh(torso, bezel, finish.bearing);
  collar.scale.set(0.087, 0.079, 0.087);
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 0.145;
  const status = mesh(torso, new THREE.CapsuleGeometry(0.003, 0.035, 4, 12), finish.trim);
  status.position.set(0, 0.035, 0.141);
  status.rotation.z = Math.PI / 2;
  const updateFace = buildHead(torso, finish);

  function buildArm(side: -1 | 1) {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * 0.29, 0.033, 0);
    torso.add(shoulder);
    sphere(shoulder, 0.081, finish.underlay);
    const elbow = link(shoulder, [side * 0.093, -0.375, 0.025], 0.064, finish.shell, 0.046);
    sphere(elbow, 0.055, finish.bearing);
    const wrist = link(elbow, [-side * 0.19, side > 0 ? 0.231 : 0.173, 0.264], 0.055, finish.shell, 0.034);
    sphere(wrist, 0.035, finish.joint);

    // Recessed shoulder and elbow encoders sit on the front of the bearing.
    for (const [pivot, r] of [[shoulder, 0.081], [elbow, 0.055]] as const) {
      const cap = sphere(pivot, r * 0.74, finish.underlay);
      cap.scale.z = r * 0.22;
      cap.position.z = r * 0.81;
      const rim = mesh(pivot, bezel, finish.bearing);
      rim.scale.setScalar(r * 0.59);
      rim.position.z = r * 0.95;
      const pin = sphere(pivot, r * 0.14, finish.trim);
      pin.position.z = r;
    }

    housing(wrist, [
      [0, 0.004], [0.035, 0.008], [0.042, 0.037], [0.06, 0.084],
      [0.059, 0.097], [0.042, 0.111], [0, 0.115],
    ], 0.43, finish.palm);
    const cuff = mesh(wrist, bezel, finish.sensor);
    cuff.rotation.x = Math.PI / 2;
    cuff.scale.set(0.037, 0.031, 0.037);
    cuff.position.y = 0.018;

    // Metacarpal origin, length and lateral spread, measured from the wrist.
    const digits: [number, number, number, number][] = [
      [-0.043, 0.045, 0.104, 0.89],
      [-0.047, 0.12, 0.139, 0.16],
      [-0.014, 0.13, 0.15, 0.035],
      [0.019, 0.124, 0.139, -0.085],
      [0.048, 0.11, 0.113, -0.24],
    ];
    let indexTip = wrist;
    const fingers = digits.map(([x, y, length, spread], finger) => {
      const knuckle = new THREE.Group();
      knuckle.position.set(x * side, y, finger === 0 ? 0.016 : 0.009);
      wrist.add(knuckle);
      if (finger > 0) {
        const rail = new THREE.Group();
        rail.position.set(x * side * 0.5, 0.035, 0.024);
        wrist.add(rail);
        link(rail, [x * side * 0.5, y - 0.035, -0.005], 0.011, finish.ceramic, 0.007);
      }
      knuckle.rotation.z = side * spread;
      const chain: THREE.Group[] = [];
      let pivot = knuckle;
      for (const fraction of [0.45, 0.32, 0.23]) {
        const radius = 0.008 + 0.012 * fraction;
        sphere(pivot, radius, finish.joint);
        chain.push(pivot);
        pivot = link(pivot, [0, length * fraction, 0], radius, finish.ceramic, 0.006);
      }
      const index = finger === 1;
      sphere(pivot, index ? 0.012 : 0.008, index ? finish.sensor : finish.ceramic);
      if (index) indexTip = pivot;
      return chain;
    });

    const center = new THREE.Vector3();
    const tip = new THREE.Vector3();
    function pose(t: number) {
      const phase = t * (side > 0 ? 1.06 : 0.91) + (side > 0 ? 0.5 : 2.5);
      shoulder.rotation.set(
        -0.055 + 0.07 * Math.sin(phase),
        0.055 * Math.sin(phase * 0.71),
        side * (-0.035 + 0.125 * Math.sin(phase * 0.82)),
      );
      elbow.rotation.set(0.19 * Math.cos(phase * 1.35), 0.088 * Math.sin(phase), 0);
      wrist.rotation.set(-0.12 + 0.16 * Math.sin(phase * 1.2), -side * 0.25 + 0.24 * Math.cos(phase),
        side * (0.085 + 0.19 * Math.sin(phase * 1.24)));
      fingers.forEach(([base, middle, end], finger) => {
        const fold = 0.5 + 0.5 * Math.sin(phase * 1.47 + finger * 0.49);
        const curl = finger === 0 ? 0.26 : 0.09 + (finger === 1 ? 0.18 : 0.68) * fold * fold;
        base.rotation.x = curl * 0.66;
        middle.rotation.x = curl;
        end.rotation.x = curl * 0.64;
      });
      indexTip.getWorldPosition(tip);
      center.set(0, 0.115, 0).applyMatrix4(wrist.matrixWorld);
    }
    return { center, tip, pose };
  }

  const left = buildArm(-1);
  const right = buildArm(1);
  function pose(t: number) {
    torso.rotation.y = 0.058 * Math.sin(t * 0.54);
    torso.rotation.x = 0.018 * Math.sin(t * 0.67);
    updateFace(t);
    left.pose(t);
    right.pose(t);
  }
  return { left, right, pose, focus: finish.focus };
}

// Store world-space samples so orbiting the camera never draws a false fingertip trail.
function makeRibbon(scene: THREE.Scene) {
  const count = 32;
  const interval = 1 / 60;
  const history = Array.from({ length: count }, () => new THREE.Vector3());
  const positions = new THREE.BufferAttribute(new Float32Array(count * 6), 3).setUsage(THREE.DynamicDrawUsage);
  const colors = new THREE.BufferAttribute(new Float32Array(count * 8), 4);
  const indices: number[] = [];
  for (let i = 0; i < count; i++) {
    const j = i * 2;
    const alpha = (1 - i / (count - 1)) ** 1.65;
    colors.setXYZW(j, 1, 1, 1, alpha);
    colors.setXYZW(j + 1, 1, 1, 1, alpha);
    if (i > 0) indices.push(j - 2, j - 1, j, j, j - 1, j + 1);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', positions);
  geometry.setAttribute('color', colors);
  geometry.setIndex(indices);
  const material = new THREE.MeshBasicMaterial({
    color: JADE, transparent: true, vertexColors: true, side: THREE.DoubleSide, depthWrite: false,
  });
  material.forceSinglePass = true;
  const strip = mesh(scene, geometry, material);
  strip.frustumCulled = false;
  const previous = new THREE.Vector3();
  const normal = new THREE.Vector3();
  const view = new THREE.Vector3();
  let elapsed = 0;
  return (
    tip: THREE.Vector3, camera: THREE.PerspectiveCamera,
    dt: number, reset: boolean, opacity: number, height: number,
  ) => {
    strip.visible = opacity > 0.01;
    if (reset || !strip.visible) {
      history.forEach((point) => point.copy(tip));
      previous.copy(tip);
      elapsed = 0;
      geometry.setDrawRange(0, 0);
      return;
    }
    elapsed += dt;
    // Fixed-time interpolation keeps the same half-second fade at any display refresh rate.
    while (elapsed >= interval) {
      elapsed -= interval;
      for (let i = count - 1; i > 1; i--) history[i].copy(history[i - 1]);
      history[1].lerpVectors(previous, tip, 1 - elapsed / dt);
    }
    previous.copy(tip);
    history[0].copy(tip);
    material.opacity = 0.7 * opacity;
    // Project a 1.8 CSS pixel leading edge at the tip's current depth.
    const halfWidth = 1.8 * camera.position.distanceTo(tip) * Math.tan(camera.fov * Math.PI / 360) / height;
    for (let i = 0; i < count; i++) {
      const p = history[i];
      view.subVectors(camera.position, p);
      normal.subVectors(history[Math.max(i - 1, 0)], history[Math.min(i + 1, count - 1)]);
      normal.cross(view).setLength(halfWidth * (1 - i / (count - 1)));
      positions.setXYZ(2 * i, p.x + normal.x, p.y + normal.y, p.z + normal.z);
      positions.setXYZ(2 * i + 1, p.x - normal.x, p.y - normal.y, p.z - normal.z);
    }
    positions.needsUpdate = true;
    geometry.setDrawRange(0, indices.length);
  };
}

function frameCamera(
  camera: THREE.PerspectiveCamera, center: THREE.Vector3,
  yaw: number, pitch: number, height: number, width: number,
) {
  const distance = Math.max(height, width / camera.aspect) / (2 * Math.tan(camera.fov * Math.PI / 360));
  camera.position.setFromSphericalCoords(distance, Math.PI / 2 - pitch, yaw).add(center);
  camera.lookAt(center);
}

// Azimuth is measured clockwise from the top of the stage, in degrees.
function orbitalPoint(azimuth: number, radius: number, depth = 0) {
  const angle = azimuth * TAU / 360;
  return new THREE.Vector3(Math.sin(angle) * radius, Math.cos(angle) * radius, depth);
}

function addOrbits(field: THREE.Group) {
  const dial = new THREE.Group();
  field.add(dial);
  function arc(radius: number, start: number, end: number, depth: number, material: THREE.LineBasicMaterial) {
    const count = Math.ceil((end - start) / 1.5);
    outline(dial, Array.from({ length: count + 1 }, (_, i) =>
      orbitalPoint(start + (end - start) * i / count, radius, depth)), material);
  }
  const graphite = lineMaterial(0x84999c, 0.42);
  const accent = lineMaterial(JADE, 0.72);
  arc(1, -92, 248, 0, graphite);
  arc(1.09, -68, 225, -0.12, lineMaterial(0x4cbaa7, 0.28));
  arc(1.23, -110, 196, -0.26, lineMaterial(0x688586, 0.26));
  arc(1, -32, -17, 0, accent);
  arc(1, 132, 141, 0, accent);

  const ticks: THREE.Vector3[] = [];
  for (let angle = -90; angle <= 246; angle += 2) {
    const radius = angle % 30 === 0 ? 1.062 : angle % 10 === 0 ? 1.042 : 1.024;
    ticks.push(orbitalPoint(angle, 1.012), orbitalPoint(angle, radius));
  }
  dial.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(ticks), graphite));
  return { dial, accent };
}

// Sample the cubic once. A travelling wave offsets each cross-section along its
// normal, keeping the luminous thread and its translucent edges together.
function addFlow(field: THREE.Group, knots: XYZ[], color: number) {
  const curve = new THREE.CatmullRomCurve3(knots.map((p) => new THREE.Vector3(...p)));
  const path = curve.getPoints(144);
  const normals = path.map((_, i) => {
    const before = path[Math.max(0, i - 1)];
    const after = path[Math.min(path.length - 1, i + 1)];
    return new THREE.Vector2(before.y - after.y, after.x - before.x).normalize();
  });
  const offsets = [-0.055, -0.004, 0, 0.004, 0.055];
  const alpha = [0, 0.10, 0.94, 0.10, 0];
  const stride = offsets.length;
  const positions = new THREE.BufferAttribute(new Float32Array(path.length * stride * 3), 3)
    .setUsage(THREE.DynamicDrawUsage);
  const colors = new THREE.BufferAttribute(new Float32Array(path.length * stride * 4), 4);
  const indices: number[] = [];
  for (let i = 0; i < path.length; i++) {
    const fade = Math.sin(Math.PI * i / (path.length - 1));
    for (let j = 0; j < stride; j++) {
      const k = i * stride + j;
      colors.setXYZW(k, 1, 1, 1, alpha[j] * fade);
      if (i && j) indices.push(k - stride - 1, k - stride, k, k, k - 1, k - stride - 1);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', positions);
  geometry.setAttribute('color', colors);
  geometry.setIndex(indices);
  const material = new THREE.MeshBasicMaterial({
    color, transparent: true, vertexColors: true, depthWrite: false, side: THREE.DoubleSide,
  });
  material.forceSinglePass = true;
  mesh(field, geometry, material).frustumCulled = false;
  return (phase: number, glow: number) => {
    material.opacity = glow;
    for (let i = 0; i < path.length; i++) {
      const p = path[i];
      const n = normals[i];
      const wave = 0.043 * Math.sin(phase - TAU * i / (path.length - 1));
      for (let j = 0; j < stride; j++) {
        const d = wave + offsets[j];
        positions.setXYZ(i * stride + j, p.x + n.x * d, p.y + n.y * d, p.z);
      }
    }
    positions.needsUpdate = true;
  };
}

function addConstellation(field: THREE.Group) {
  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = 32;
  const ctx = sprite.getContext('2d');
  if (ctx) {
    const falloff = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
    falloff.addColorStop(0, '#fff');
    falloff.addColorStop(0.2, '#ffffffdd');
    falloff.addColorStop(0.4, '#ffffff30');
    falloff.addColorStop(1, '#ffffff00');
    ctx.fillStyle = falloff;
    ctx.fillRect(0, 0, 32, 32);
  }
  const count = 128;
  const colors = new THREE.BufferAttribute(new Float32Array(count * 4), 4);
  const points = Array.from({ length: count }, (_, i) => {
    // Golden-angle spacing gives the same quiet distribution on every visit.
    const depth = 0.52 * Math.sin(i * 8.73);
    colors.setXYZW(i, 1, 1, 1, 0.58 + depth * 0.75);
    return orbitalPoint(i * 137.508, 1.2 + 0.34 * Math.sin(i * 3.83), depth);
  });
  const geometry = new THREE.BufferGeometry().setFromPoints(points);
  geometry.setAttribute('color', colors);
  const material = new THREE.PointsMaterial({
    color: 0x8cf4d8, map: new THREE.CanvasTexture(sprite), size: 0.23, sizeAttenuation: true,
    transparent: true, vertexColors: true, depthWrite: false,
  });
  const stars = new THREE.Points(geometry, material);
  field.add(stars);
  return stars;
}

export function initHeroKinematicSpace(canvas: HTMLCanvasElement): HeroStageController | null {
  const stage = createStage(canvas, true);
  if (!stage) return null;
  const { camera, scene, signal, motion, invalidate } = stage;
  const field = new THREE.Group();
  scene.add(field);
  const { dial, accent } = addOrbits(field);
  const stars = addConstellation(field);
  const upper = addFlow(field, [
    [-1.45, 0.03, -0.2], [-1, 0.73, 0.08], [-0.42, 1.07, 0.18],
    [0.17, 0.94, 0], [0.82, 0.58, -0.22], [1.26, 0.59, -0.1], [1.63, 0.83, 0.2],
  ], JADE);
  const lower = addFlow(field, [
    [-1.36, -0.82, 0], [-0.83, -0.71, -0.16], [-0.11, -0.99, -0.08],
    [0.58, -1.03, 0.13], [0.98, -0.62, 0.22], [1.21, 0.06, 0.04], [1.55, 0.36, -0.21],
  ], 0x34d399);

  const { opacity, maskImage } = canvas.style;
  signal.addEventListener('abort', () => {
    canvas.style.opacity = opacity;
    canvas.style.maskImage = maskImage;
  });
  function layout(width: number, height: number) {
    const bounds = canvas.getBoundingClientRect();
    const card = canvas.parentElement?.querySelector('.stage-card')?.getBoundingClientRect();
    const copy = canvas.parentElement?.querySelector('.hero-copy')?.getBoundingClientRect();
    // Map the desktop card centre to x = 2.35, including on ultra-wide displays.
    const x = card ? card.left + card.width / 2 - bounds.left - width / 2 : width * 0.24;
    const y = card ? height / 2 - (card.top + card.height / 2 - bounds.top) : 0;
    const narrow = width <= 980 || camera.aspect < 1 || x <= 0;
    const unit = narrow ? 5 / height : 2.35 / x;
    camera.position.z = height * unit / (2 * Math.tan(camera.fov * Math.PI / 360));
    if (narrow) {
      field.position.set(width * 0.12 * unit, 0, 0);
      field.scale.setScalar(0.46 * height * unit);
      // Leave the entire copy and CTA stack clear, even when translations wrap.
      const top = copy ? copy.top - bounds.top : height * 0.10;
      const bottom = copy ? copy.bottom - bounds.top : height * 0.68;
      canvas.style.maskImage = `linear-gradient(#000, transparent ${top}px, transparent ${bottom}px, #000 ${bottom + 96}px)`;
      canvas.style.opacity = '0.38';
    } else {
      field.position.set(2.35, y * unit, 0);
      field.scale.setScalar((card ? card.height * 0.58 : height * 0.37) * unit);
      const edge = copy ? copy.right - bounds.left : width / 2;
      canvas.style.maskImage = `linear-gradient(to right, transparent ${edge}px, #000 ${edge + 96}px)`;
      canvas.style.opacity = opacity;
    }
  }

  const moods = [
    { cadence: 0.30, yaw: 0.06, glow: 0.76 },
    { cadence: 0.43, yaw: -0.09, glow: 0.88 },
    { cadence: 0.24, yaw: 0.14, glow: 0.67 },
  ];
  let mood = moods[0];
  const yaw = spring(mood.yaw);
  const pitch = spring(0.055);
  const cadence = spring(mood.cadence);
  const glow = spring(mood.glow);
  let pointerX = 0;
  let pointerY = 0;
  let phase = 0;

  function recenter() {
    pointerX = pointerY = 0;
  }
  window.addEventListener('pointermove', (event) => {
    if (motion.matches || event.pointerType === 'touch') return;
    pointerX = 2 * event.clientX / window.innerWidth - 1;
    pointerY = 2 * event.clientY / window.innerHeight - 1;
  }, { passive: true, signal });
  window.addEventListener('blur', recenter, { signal });
  document.documentElement.addEventListener('pointerleave', recenter, { signal });
  motion.addEventListener('change', recenter, { signal });

  stage.start((dt, reduced) => {
    const speed = cadence(mood.cadence, dt, 5, reduced);
    if (!reduced) phase += dt * speed;
    const light = glow(mood.glow + pointerX * 0.045, dt, 5, reduced);
    field.rotation.y = yaw(mood.yaw + pointerX * 0.075, dt, 8, reduced);
    field.rotation.x = pitch(0.055 - pointerY * 0.065, dt, 8, reduced);
    dial.rotation.z = 0.052 * Math.sin(phase * 0.42);
    accent.opacity = light;
    stars.rotation.z = phase * 0.043;
    stars.material.opacity = light * (0.92 + 0.08 * Math.sin(phase));
    upper(phase, light);
    lower(phase * 0.82 + 2.4, light);
  }, layout);

  return {
    setPhraseMood(index) {
      mood = moods[index % moods.length] ?? moods[0];
      invalidate();
    },
    destroy: stage.destroy,
  };
}

export function initRigInspector(
  canvas: HTMLCanvasElement,
  onTelemetry?: (info: { rotNorm: string; activeCount: string }) => void
): RigInspectorController | null {
  const stage = createStage(canvas, false);
  if (!stage) return null;
  const { camera, scene, signal, invalidate } = stage;
  addDial(scene);
  const rig = buildRig(scene);
  const leftTrail = makeRibbon(scene);
  const rightTrail = makeRibbon(scene);
  const views = {
    all: { yaw: 0.22, pitch: 0.085, count: '55 BONES · 52 ARKIT' },
    hands: { yaw: 0.09, pitch: 0.025, count: '30 HAND BONES · ROT6D' },
    face: { yaw: -0.035, pitch: 0.01, count: '52 ARKIT BLENDSHAPES' },
  };
  let focus: Focus = 'all';
  let targetYaw = views.all.yaw;
  let targetPitch = views.all.pitch;
  const yaw = spring(targetYaw);
  const pitch = spring(targetPitch);
  const handWeight = spring(0);
  const faceWeight = spring(0);
  const palmX = spring(0);
  const palmY = spring(0);
  const center = new THREE.Vector3();
  let pointerId: number | null = null;
  let lastX = 0;
  let lastY = 0;
  let phase = 0;
  let tick = 0;

  function release() {
    if (pointerId !== null && canvas.hasPointerCapture(pointerId)) canvas.releasePointerCapture(pointerId);
    pointerId = null;
  }

  function resetView() {
    release();
    // Return by the shortest arc, even after multiple full rotations.
    targetYaw += THREE.MathUtils.euclideanModulo(views[focus].yaw - targetYaw + Math.PI, TAU) - Math.PI;
    targetPitch = views[focus].pitch;
    invalidate();
  }

  canvas.addEventListener('pointerdown', (event) => {
    if (pointerId !== null || event.button !== 0 || !event.isPrimary) return;
    canvas.setPointerCapture(event.pointerId);
    pointerId = event.pointerId;
    lastX = event.clientX;
    lastY = event.clientY;
  }, { signal });
  canvas.addEventListener('pointermove', (event) => {
    if (pointerId !== event.pointerId) return;
    targetYaw -= (event.clientX - lastX) * 0.0085;
    targetPitch = THREE.MathUtils.clamp(targetPitch + (event.clientY - lastY) * 0.0065, -0.5, 0.6);
    lastX = event.clientX;
    lastY = event.clientY;
    invalidate();
  }, { signal });
  function endDrag(event: PointerEvent) {
    if (pointerId === event.pointerId) release();
  }
  canvas.addEventListener('pointerup', endDrag, { signal });
  canvas.addEventListener('pointercancel', endDrag, { signal });
  canvas.addEventListener('lostpointercapture', endDrag, { signal });
  canvas.addEventListener('webglcontextlost', release, { signal });
  canvas.addEventListener('dblclick', resetView, { signal });
  window.addEventListener('blur', release, { signal });

  stage.start((dt, reduced, resumed, height) => {
    if (!reduced) phase += dt * 1.12;
    rig.pose(reduced ? 0 : phase);
    const hands = handWeight(focus === 'hands' ? 1 : 0, dt, 11, reduced);
    const face = faceWeight(focus === 'face' ? 1 : 0, dt, 11, reduced);
    const all = 1 - hands - face;
    rig.focus(hands, face);

    // Orbit around the selected anatomy, with a little headroom for the telemetry strip.
    const l = rig.left.center;
    const r = rig.right.center;
    const x = palmX((l.x + r.x) / 2, dt, 12, reduced);
    const y = palmY((l.y + r.y) / 2, dt, 12, reduced);
    center.set(hands * x, all * 0.078 + hands * (y + 0.042) + face * 0.45,
      hands * (l.z + r.z) * 0.5 + face * 0.065);
    frameCamera(camera, center,
      yaw(targetYaw, dt, 14, reduced), pitch(targetPitch, dt, 14, reduced),
      all * 1.49 + hands * 0.61 + face * 0.545,
      all * 1.21 + hands * 0.87 + face * 0.51);
    const opacity = reduced ? 0 : 1 - face;
    leftTrail(rig.left.tip, camera, dt, resumed, opacity, height);
    rightTrail(rig.right.tip, camera, dt, resumed, opacity, height);

    if (onTelemetry && tick++ % 10 === 0) {
      const rotNorm = (0.988 + Math.sin(phase * 1.25) * 0.009).toFixed(3);
      onTelemetry({ rotNorm, activeCount: views[focus].count });
    }
  });

  return {
    setFocus(mode) {
      if (signal.aborted) return;
      focus = mode;
      resetView();
      onTelemetry?.({ rotNorm: '0.994', activeCount: views[mode].count });
    },
    destroy() {
      release();
      stage.destroy();
    },
  };
}
