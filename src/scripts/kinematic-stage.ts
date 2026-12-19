import * as THREE from 'three';

type BoneRef = {
  pivot: THREE.Group;
  mesh: THREE.Mesh;
  joint: THREE.Mesh;
  group: 'torso' | 'hands' | 'face';
};

interface KinematicRig {
  root: THREE.Group;
  torso: THREE.Group;
  neck: THREE.Group;
  head: THREE.Group;
  lWrist: THREE.Group;
  rWrist: THREE.Group;
  lIndexTip: THREE.Group;
  rIndexTip: THREE.Group;
  bones: BoneRef[];
  lTipWorld: THREE.Vector3;
  rTipWorld: THREE.Vector3;
  setHighlight: (mode: 'all' | 'hands' | 'face') => void;
  updatePose: (t: number, cadence: number, intensity: number) => void;
}

const JADE = 0x2dd4bf;
const WHITE = 0xf4f4f2;
const SLATE = 0x64748b;
const DIM = 0x222630;

function makeGlowSpriteTexture(hexColor: string): THREE.CanvasTexture {
  const size = 64;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(size / 2, size / 2, 1, size / 2, size / 2, size / 2);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.28, hexColor);
    g.addColorStop(0.65, 'rgba(45,212,191,0.12)');
    g.addColorStop(1, 'rgba(45,212,191,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

function buildAnatomical55Rig(scale = 1, ambientMode = false): KinematicRig {
  const root = new THREE.Group();
  root.scale.setScalar(scale);

  const bones: BoneRef[] = [];

  const matTorsoBase = new THREE.MeshStandardMaterial({
    color: ambientMode ? 0x94a3b8 : 0xd4d8e0,
    roughness: 0.28,
    metalness: 0.65,
    transparent: ambientMode,
    opacity: ambientMode ? 0.34 : 0.9,
  });

  const matHandBase = new THREE.MeshStandardMaterial({
    color: ambientMode ? JADE : 0xe8fffb,
    roughness: 0.22,
    metalness: 0.5,
    emissive: new THREE.Color(JADE),
    emissiveIntensity: ambientMode ? 0.48 : 0.28,
    transparent: ambientMode,
    opacity: ambientMode ? 0.78 : 0.96,
  });

  const matJointTorso = new THREE.MeshStandardMaterial({
    color: WHITE,
    roughness: 0.2,
    metalness: 0.7,
    emissive: new THREE.Color(JADE),
    emissiveIntensity: ambientMode ? 0.35 : 0.16,
    transparent: ambientMode,
    opacity: ambientMode ? 0.62 : 1,
  });

  const matJointHand = new THREE.MeshStandardMaterial({
    color: JADE,
    roughness: 0.18,
    metalness: 0.45,
    emissive: new THREE.Color(JADE),
    emissiveIntensity: ambientMode ? 0.75 : 0.55,
    transparent: ambientMode,
    opacity: ambientMode ? 0.9 : 1,
  });

  const addTaperedBone = (
    parent: THREE.Group,
    origin: [number, number, number],
    dir: [number, number, number],
    rStart: number,
    rEnd: number,
    jointR: number,
    group: 'torso' | 'hands' | 'face'
  ): { pivot: THREE.Group; tip: THREE.Group } => {
    const pivot = new THREE.Group();
    pivot.position.set(origin[0], origin[1], origin[2]);
    parent.add(pivot);

    const vec = new THREE.Vector3(dir[0], dir[1], dir[2]);
    const len = vec.length();
    const geom = new THREE.CylinderGeometry(rEnd, rStart, Math.max(0.008, len), 10, 1);
    const mat = (group === 'hands' ? matHandBase : matTorsoBase).clone();
    const mesh = new THREE.Mesh(geom, mat);

    mesh.position.copy(vec.clone().multiplyScalar(0.5));
    if (len > 0.0001) {
      mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), vec.clone().normalize());
    }
    pivot.add(mesh);

    const jGeom = new THREE.SphereGeometry(jointR, 12, 12);
    const jMat = (group === 'hands' ? matJointHand : matJointTorso).clone();
    const joint = new THREE.Mesh(jGeom, jMat);
    pivot.add(joint);

    const tip = new THREE.Group();
    tip.position.copy(vec);
    pivot.add(tip);

    bones.push({ pivot, mesh, joint, group });
    return { pivot, tip };
  };

  // Sculpted Spine + Anatomical Ribcage Contour Splines
  const torso = new THREE.Group();
  torso.position.set(0, -0.58, 0);
  root.add(torso);

  const lumbar = addTaperedBone(torso, [0, 0, 0], [0, 0.24, 0], 0.017, 0.019, 0.026, 'torso');
  const midSpine = addTaperedBone(lumbar.tip, [0, 0, 0], [0, 0.24, 0.01], 0.019, 0.02, 0.026, 'torso');
  const upperSpine = addTaperedBone(midSpine.tip, [0, 0, 0], [0, 0.19, 0], 0.02, 0.018, 0.025, 'torso');
  const chest = upperSpine.tip;

  // Sculpted ribcage architectural wire rings (3 anatomical levels)
  const ribLineMat = new THREE.LineBasicMaterial({
    color: ambientMode ? 0x64748b : 0x71717a,
    transparent: true,
    opacity: ambientMode ? 0.22 : 0.36,
  });
  const ribSpecs: Array<[number, number, number]> = [
    [-0.06, 0.24, 0.13],
    [-0.21, 0.21, 0.12],
    [-0.36, 0.17, 0.1],
  ];
  ribSpecs.forEach(([yOff, rx, rz]) => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 40; i++) {
      const a = (i / 40) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * rx, yOff, Math.sin(a) * rz));
    }
    const ring = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), ribLineMat);
    chest.add(ring);
  });

  // Sternum vertical architectural strut
  const sternumGeo = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(0, -0.02, 0.13),
    new THREE.Vector3(0, -0.34, 0.105),
  ]);
  chest.add(new THREE.Line(sternumGeo, ribLineMat));

  // Sloped anatomical clavicles (natural resting shoulder drop, slight forward curvature)
  const lClav = addTaperedBone(chest, [0, -0.01, 0], [-0.28, -0.055, -0.01], 0.015, 0.014, 0.024, 'torso');
  const rClav = addTaperedBone(chest, [0, -0.01, 0], [0.28, -0.055, -0.01], 0.015, 0.014, 0.024, 'torso');

  // Neck + Sculpted Head + ARKit-52 Facial Landmarks
  const neckLimb = addTaperedBone(chest, [0, 0.01, 0], [0, 0.16, 0.01], 0.015, 0.014, 0.022, 'face');
  const neck = neckLimb.pivot;
  const head = new THREE.Group();
  head.position.set(0, 0.19, 0.015);
  neckLimb.tip.add(head);

  // Clean subtle cranial contour rings (latitude/longitude aerospace wireframe, cleaner than icosahedron)
  const headMeshMat = new THREE.LineBasicMaterial({
    color: ambientMode ? 0x64748b : 0x71717a,
    transparent: true,
    opacity: ambientMode ? 0.18 : 0.25,
  });
  for (let m = 0; m < 6; m++) {
    const angle = (m / 6) * Math.PI;
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 32; i++) {
      const phi = (i / 32) * Math.PI * 2;
      const x = Math.sin(phi) * Math.cos(angle) * 0.145;
      const y = Math.cos(phi) * 0.185;
      const z = Math.sin(phi) * Math.sin(angle) * 0.158;
      pts.push(new THREE.Vector3(x, y, z));
    }
    head.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), headMeshMat));
  }

  // 52 ARKit Facial Landmarks (jaw, eyes, brows, nose bridge, expressive lips)
  const faceCoords: number[] = [];
  for (let i = 0; i < 13; i++) {
    const a = -Math.PI * 0.85 + (i / 12) * Math.PI * 0.7;
    faceCoords.push(Math.cos(a) * 0.132, Math.sin(a) * 0.165 - 0.015, 0.115 + Math.sin(i * 0.26) * 0.026);
  }
  const eyeLeftPts: THREE.Vector3[] = [];
  const eyeRightPts: THREE.Vector3[] = [];
  for (const side of [-1, 1]) {
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const ex = side * 0.052 + Math.cos(a) * 0.023;
      const ey = 0.026 + Math.sin(a) * 0.011;
      const ez = 0.148;
      faceCoords.push(ex, ey, ez);
      (side < 0 ? eyeLeftPts : eyeRightPts).push(new THREE.Vector3(ex, ey, ez));
    }
  }
  const browLeftPts: THREE.Vector3[] = [];
  const browRightPts: THREE.Vector3[] = [];
  for (let i = 0; i < 5; i++) {
    const t = i / 4;
    const lx = -0.082 + t * 0.056;
    const ly = 0.064 + Math.sin(t * Math.PI) * 0.013;
    const lz = 0.146 - Math.abs(t - 0.5) * 0.012;
    faceCoords.push(lx, ly, lz);
    browLeftPts.push(new THREE.Vector3(lx, ly, lz));

    const rx = 0.026 + t * 0.056;
    const ry = 0.064 + Math.sin(t * Math.PI) * 0.013;
    const rz = 0.146 - Math.abs(t - 0.5) * 0.012;
    faceCoords.push(rx, ry, rz);
    browRightPts.push(new THREE.Vector3(rx, ry, rz));
  }
  const mouthPts: THREE.Vector3[] = [];
  for (let i = 0; i < 3; i++) {
    faceCoords.push(0, 0.024 - i * 0.022, 0.168 + i * 0.003);
  }
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const mx = Math.cos(a) * 0.036;
    const my = -0.064 + Math.sin(a) * 0.013;
    const mz = 0.152 - Math.abs(Math.cos(a)) * 0.01;
    faceCoords.push(mx, my, mz);
    mouthPts.push(new THREE.Vector3(mx, my, mz));
  }

  const facePtGeo = new THREE.BufferGeometry();
  facePtGeo.setAttribute('position', new THREE.Float32BufferAttribute(faceCoords, 3));
  const facePtMat = new THREE.PointsMaterial({
    color: JADE,
    size: ambientMode ? 0.015 : 0.02,
    transparent: true,
    opacity: ambientMode ? 0.65 : 0.94,
  });
  head.add(new THREE.Points(facePtGeo, facePtMat));

  const eyeMat = new THREE.LineBasicMaterial({ color: JADE, transparent: true, opacity: ambientMode ? 0.35 : 0.7 });
  const browMat = new THREE.LineBasicMaterial({ color: WHITE, transparent: true, opacity: ambientMode ? 0.55 : 0.95 });
  const mouthMat = new THREE.LineBasicMaterial({ color: JADE, transparent: true, opacity: ambientMode ? 0.55 : 0.95 });

  const eyeLeft = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(eyeLeftPts), eyeMat);
  const eyeRight = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(eyeRightPts), eyeMat);
  const browLeft = new THREE.Line(new THREE.BufferGeometry().setFromPoints(browLeftPts), browMat);
  const browRight = new THREE.Line(new THREE.BufferGeometry().setFromPoints(browRightPts), browMat);
  const mouthLine = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(mouthPts), mouthMat);
  head.add(eyeLeft, eyeRight, browLeft, browRight, mouthLine);

  // Natural Anatomical Arms + 5-Finger Articulated Hands
  // Upper arm hangs naturally downward & slightly outward; forearm angles forward & inward into chest signing space!
  const glowTex = makeGlowSpriteTexture('rgba(45,212,191,0.85)');

  const buildArm = (side: -1 | 1, anchor: THREE.Group) => {
    // Upper arm pointing down & slightly outward
    const upper = addTaperedBone(anchor, [0, 0, 0], [side * 0.075, -0.38, 0.04], 0.019, 0.015, 0.028, 'torso');
    // Forearm pointing forward & slightly inward + slightly up into HKSL chest signing zone
    const lower = addTaperedBone(upper.tip, [0, 0, 0], [-side * 0.14, 0.08, 0.3], 0.015, 0.012, 0.024, 'torso');
    // Wrist base
    const wrist = addTaperedBone(lower.tip, [0, 0, 0], [-side * 0.02, 0.07, 0.06], 0.011, 0.01, 0.018, 'hands');

    // Metacarpal fan lines (architectural palm skeleton)
    const palmMat = new THREE.LineBasicMaterial({
      color: JADE,
      transparent: true,
      opacity: ambientMode ? 0.45 : 0.72,
    });

    const fingers: THREE.Group[][] = [];
    const fingerSpecs: Array<[number, number, number, number]> = [
      // [x, y, z, lengthScale] oriented upward/forward from wrist in natural signing posture
      [-side * 0.044, 0.035, 0.028, 0.72], // Thumb
      [-side * 0.026, 0.085, 0.042, 1.0], // Index
      [-side * 0.006, 0.092, 0.046, 1.08], // Middle
      [side * 0.014, 0.087, 0.042, 0.98], // Ring
      [side * 0.032, 0.078, 0.036, 0.82], // Pinky
    ];

    let indexTipGroup = wrist.tip;

    fingerSpecs.forEach(([ox, oy, oz, lenScale], fIdx) => {
      // Metacarpal bone line from wrist origin to knuckle
      const metaGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(ox, oy, oz),
      ]);
      wrist.pivot.add(new THREE.Line(metaGeo, palmMat));

      const chain: THREE.Group[] = [];
      let parentNode = wrist.pivot;
      let startPos: [number, number, number] = [ox, oy, oz];
      const segLens = [0.044 * lenScale, 0.035 * lenScale, 0.028 * lenScale];

      segLens.forEach((segLen, sIdx) => {
        const dir: [number, number, number] =
          fIdx === 0 && sIdx === 0
            ? [-side * segLen * 0.65, segLen * 0.6, segLen * 0.45]
            : [0, segLen * 0.88, segLen * 0.42];
        const seg = addTaperedBone(
          parentNode,
          startPos,
          dir,
          0.0068 - sIdx * 0.0012,
          0.0052 - sIdx * 0.001,
          0.009 - sIdx * 0.0012,
          'hands'
        );
        chain.push(seg.pivot);
        parentNode = seg.tip;
        startPos = [0, 0, 0];
      });

      if (fIdx === 1) {
        indexTipGroup = parentNode;
        // Subtle luminous fingertip telemetry halo on index fingertip
        const spriteMat = new THREE.SpriteMaterial({
          map: glowTex,
          color: JADE,
          transparent: true,
          opacity: ambientMode ? 0.65 : 0.78,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });
        const halo = new THREE.Sprite(spriteMat);
        halo.scale.setScalar(ambientMode ? 0.14 : 0.09);
        parentNode.add(halo);
      }

      fingers.push(chain);
    });

    return {
      shoulder: upper.pivot,
      elbow: lower.pivot,
      wrist: wrist.pivot,
      fingers,
      indexTip: indexTipGroup,
    };
  };

  const leftArm = buildArm(-1, lClav.tip);
  const rightArm = buildArm(1, rClav.tip);

  const lTipWorld = new THREE.Vector3();
  const rTipWorld = new THREE.Vector3();

  const setHighlight = (mode: 'all' | 'hands' | 'face') => {
    bones.forEach((b) => {
      const m = b.mesh.material as THREE.MeshStandardMaterial;
      const jm = b.joint.material as THREE.MeshStandardMaterial;
      const active =
        mode === 'all' ||
        (mode === 'hands' && b.group === 'hands') ||
        (mode === 'face' && b.group === 'face');

      if (active) {
        const isAccent =
          (mode === 'hands' && b.group === 'hands') ||
          (mode === 'face' && b.group === 'face') ||
          (mode === 'all' && b.group === 'hands');
        m.color.setHex(isAccent ? JADE : 0xd4d8e0);
        m.emissiveIntensity = isAccent ? 0.36 : 0.07;
        m.opacity = ambientMode ? (isAccent ? 0.78 : 0.34) : 0.94;
        m.transparent = ambientMode;
        jm.color.setHex(isAccent ? JADE : WHITE);
        jm.emissiveIntensity = isAccent ? 0.65 : 0.16;
        jm.opacity = 1;
        jm.transparent = false;
      } else {
        m.color.setHex(DIM);
        m.emissiveIntensity = 0.02;
        m.opacity = 0.24;
        m.transparent = true;
        jm.color.setHex(SLATE);
        jm.emissiveIntensity = 0.03;
        jm.opacity = 0.3;
        jm.transparent = true;
      }
    });

    const faceActive = mode === 'all' || mode === 'face';
    facePtMat.opacity = faceActive ? (mode === 'face' ? 1 : 0.9) : 0.16;
    facePtMat.size = mode === 'face' ? 0.03 : ambientMode ? 0.015 : 0.02;
    eyeMat.opacity = faceActive ? (mode === 'face' ? 0.95 : 0.65) : 0.12;
    browMat.opacity = faceActive ? 0.95 : 0.14;
    mouthMat.opacity = faceActive ? 0.95 : 0.14;
  };

  const updatePose = (t: number, cadence: number, intensity: number) => {
    const w = t * cadence;

    // Expressive upper-body micro-posture & head-tilt grammar
    torso.rotation.y = Math.sin(w * 0.45) * 0.07 * intensity;
    torso.rotation.x = Math.sin(w * 0.6) * 0.025 * intensity;
    neck.rotation.y = Math.sin(w * 0.52 + 0.4) * 0.12 * intensity;
    neck.rotation.x = Math.sin(w * 0.78) * 0.065 * intensity;
    neck.rotation.z = Math.cos(w * 0.48) * 0.05 * intensity;

    // Live ARKit-52 facial non-manual expression modulation
    const browShift = Math.sin(w * 1.15) * 0.009 * intensity;
    browLeft.position.y = browShift;
    browRight.position.y = browShift;
    mouthLine.scale.y = 0.8 + Math.abs(Math.sin(w * 1.4)) * 0.55;

    // Natural chest-space HKSL signing kinematics (elbows stay relaxed down, hands sweep cleanly across front torso space!)
    rightArm.shoulder.rotation.x = -0.22 + Math.sin(w * 0.88) * 0.22 * intensity;
    rightArm.shoulder.rotation.z = -0.06 + Math.cos(w * 0.62) * 0.1 * intensity;
    rightArm.shoulder.rotation.y = 0.1 + Math.sin(w * 0.58) * 0.16 * intensity;

    rightArm.elbow.rotation.x = -0.18 + Math.cos(w * 1.12) * 0.28 * intensity;
    rightArm.elbow.rotation.y = 0.12 + Math.sin(w * 0.9) * 0.2 * intensity;

    rightArm.wrist.rotation.x = Math.sin(w * 1.55) * 0.26 * intensity;
    rightArm.wrist.rotation.y = Math.cos(w * 1.1) * 0.35 * intensity;
    rightArm.wrist.rotation.z = Math.sin(w * 1.25) * 0.22 * intensity;

    leftArm.shoulder.rotation.x = -0.16 + Math.cos(w * 0.74 + 0.7) * 0.18 * intensity;
    leftArm.shoulder.rotation.z = 0.06 + Math.sin(w * 0.56) * 0.09 * intensity;
    leftArm.shoulder.rotation.y = -0.08 + Math.cos(w * 0.5) * 0.14 * intensity;

    leftArm.elbow.rotation.x = -0.14 + Math.sin(w * 0.96 + 1.0) * 0.22 * intensity;
    leftArm.elbow.rotation.y = -0.1 + Math.cos(w * 0.76) * 0.18 * intensity;

    leftArm.wrist.rotation.x = Math.cos(w * 1.32) * 0.22 * intensity;
    leftArm.wrist.rotation.y = -Math.sin(w * 1.02) * 0.3 * intensity;
    leftArm.wrist.rotation.z = -Math.cos(w * 1.15) * 0.18 * intensity;

    // Distinct multi-finger handshape articulation waves
    rightArm.fingers.forEach((chain, fIdx) => {
      const phase = w * 1.55 + fIdx * 0.72;
      const curl = fIdx === 0 ? 0.2 : 0.16 + Math.max(0, Math.sin(phase)) * 0.68 * intensity;
      chain.forEach((seg, sIdx) => {
        seg.rotation.x = curl * (0.62 + sIdx * 0.32);
      });
    });

    leftArm.fingers.forEach((chain, fIdx) => {
      const phase = w * 1.25 + fIdx * 0.68 + 1.8;
      const curl = fIdx === 0 ? 0.18 : 0.14 + Math.max(0, Math.sin(phase)) * 0.54 * intensity;
      chain.forEach((seg, sIdx) => {
        seg.rotation.x = curl * (0.58 + sIdx * 0.3);
      });
    });

    leftArm.indexTip.getWorldPosition(lTipWorld);
    rightArm.indexTip.getWorldPosition(rTipWorld);
  };

  return {
    root,
    torso,
    neck,
    head,
    lWrist: leftArm.wrist,
    rWrist: rightArm.wrist,
    lIndexTip: leftArm.indexTip,
    rIndexTip: rightArm.indexTip,
    bones,
    lTipWorld,
    rTipWorld,
    setHighlight,
    updatePose,
  };
}

function makeTrailRibbon(count: number, colorHex: number, opacity: number) {
  const arr = new Float32Array(count * 3);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(arr, 3));
  const mat = new THREE.LineBasicMaterial({
    color: colorHex,
    transparent: true,
    opacity,
  });
  return { line: new THREE.Line(geo, mat), arr, count, geo };
}

function pushTrailPoint(trail: ReturnType<typeof makeTrailRibbon>, pt: THREE.Vector3) {
  const { arr, count, geo } = trail;
  for (let i = count - 1; i > 0; i--) {
    arr[i * 3] = arr[(i - 1) * 3];
    arr[i * 3 + 1] = arr[(i - 1) * 3 + 1];
    arr[i * 3 + 2] = arr[(i - 1) * 3 + 2];
  }
  arr[0] = pt.x;
  arr[1] = pt.y;
  arr[2] = pt.z;
  geo.attributes.position.needsUpdate = true;
}

export interface HeroStageController {
  setPhraseMood: (index: number) => void;
  destroy: () => void;
}

export function initHeroKinematicSpace(canvas: HTMLCanvasElement): HeroStageController | null {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch {
    return null;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x08080a, 0.14);

  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 40);
  camera.position.set(0.0, 0.18, 4.35);

  const ambient = new THREE.AmbientLight(0xffffff, 0.65);
  const key = new THREE.DirectionalLight(0xffffff, 1.3);
  key.position.set(2.8, 3.2, 3.4);
  const rim = new THREE.PointLight(JADE, 3.2, 11);
  rim.position.set(0.8, 0.85, 2.2);
  scene.add(ambient, key, rim);

  // Position spatial architecture cleanly toward center-right so left headline stays crisp & unobstructed
  const stageGroup = new THREE.Group();
  stageGroup.position.set(0.4, -0.04, -0.35);
  scene.add(stageGroup);

  // Architectural calibrated polar signing floor
  const grid = new THREE.PolarGridHelper(3.8, 16, 8, 72, 0x28303d, 0x161922);
  grid.position.y = -1.25;
  stageGroup.add(grid);

  // Sculpted volumetric spatial hemisphere meridian arcs
  const domeMat = new THREE.LineBasicMaterial({
    color: JADE,
    transparent: true,
    opacity: 0.12,
  });
  for (let k = 0; k < 3; k++) {
    const pts: THREE.Vector3[] = [];
    const rot = (k / 3) * Math.PI + 0.35;
    for (let i = 0; i <= 48; i++) {
      const a = -Math.PI * 0.48 + (i / 48) * Math.PI * 0.96;
      const r = 1.95;
      pts.push(new THREE.Vector3(Math.sin(a) * Math.cos(rot) * r, Math.cos(a) * r - 0.95, Math.sin(a) * Math.sin(rot) * r));
    }
    stageGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), domeMat));
  }

  // 7 HKSL Discourse Spatial Loci concentric rings + tick markers
  const lociRings: THREE.Mesh[] = [];
  const ringConfigs: Array<[number, number, number]> = [
    [1.05, -0.42, 0.08],
    [1.58, -0.06, -0.07],
    [2.12, 0.34, 0.05],
  ];
  ringConfigs.forEach(([r, y, tilt], idx) => {
    const geo = new THREE.TorusGeometry(r, 0.0038, 8, 112);
    const mat = new THREE.MeshBasicMaterial({
      color: idx === 0 ? JADE : 0xffffff,
      transparent: true,
      opacity: idx === 0 ? 0.32 : 0.08,
    });
    const ring = new THREE.Mesh(geo, mat);
    ring.rotation.x = Math.PI / 2 + tilt;
    ring.position.y = y;
    stageGroup.add(ring);
    lociRings.push(ring);
  });

  // Sculptural ambient signing velocity field particles
  const pCount = 220;
  const pPos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    const theta = (i / pCount) * Math.PI * 2 * 4;
    const rad = 0.75 + (i % 9) * 0.25 + Math.sin(i * 1.9) * 0.16;
    pPos[i * 3] = Math.cos(theta) * rad;
    pPos[i * 3 + 1] = ((i / pCount) - 0.5) * 2.3;
    pPos[i * 3 + 2] = Math.sin(theta) * rad * 0.72;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  const pMat = new THREE.PointsMaterial({
    color: 0x94a3b8,
    size: 0.017,
    transparent: true,
    opacity: 0.32,
  });
  const cloud = new THREE.Points(pGeo, pMat);
  stageGroup.add(cloud);

  // Sculpted ambient 55-Bone Kinematic Constellation (offset slightly toward center-right)
  const rig = buildAnatomical55Rig(1.24, true);
  rig.root.position.set(-0.22, 0.04, 0.0);
  stageGroup.add(rig.root);

  const lTrail = makeTrailRibbon(72, JADE, 0.62);
  const rTrail = makeTrailRibbon(72, 0x99f6e4, 0.68);
  scene.add(lTrail.line, rTrail.line);

  const moods = [
    { cadence: 1.04, yawOffset: -0.22, activeRing: 0 },
    { cadence: 1.26, yawOffset: 0.14, activeRing: 1 },
    { cadence: 0.92, yawOffset: -0.05, activeRing: 2 },
  ];
  let targetMood = moods[0];
  let currentCadence = targetMood.cadence;
  let currentYawOffset = targetMood.yawOffset;

  let mouseX = 0;
  let mouseY = 0;
  let lerpX = 0;
  let lerpY = 0;

  const onPointerMove = (e: PointerEvent) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  };
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  const resize = () => {
    const parent = canvas.parentElement;
    if (!parent) return;
    const w = parent.clientWidth || window.innerWidth;
    const h = parent.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  const ro = new ResizeObserver(resize);
  if (canvas.parentElement) ro.observe(canvas.parentElement);

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let visible = true;
  const io = new IntersectionObserver(
    (entries) => {
      visible = entries[0]?.isIntersecting ?? true;
    },
    { threshold: 0.02 }
  );
  io.observe(canvas);

  let rafId = 0;
  const clock = new THREE.Clock();
  let simTime = 0;

  const renderFrame = () => {
    rafId = requestAnimationFrame(renderFrame);
    if (!visible) return;

    const dt = Math.min(clock.getDelta(), 0.05);
    if (!reducedMotion) {
      simTime += dt;
    }

    lerpX += (mouseX - lerpX) * 0.04;
    lerpY += (mouseY - lerpY) * 0.04;
    currentCadence += (targetMood.cadence - currentCadence) * 0.04;
    currentYawOffset += (targetMood.yawOffset - currentYawOffset) * 0.04;

    stageGroup.rotation.y = currentYawOffset + lerpX * 0.2 + Math.sin(simTime * 0.14) * 0.08;
    stageGroup.rotation.x = lerpY * 0.07;
    cloud.rotation.y = simTime * 0.03;

    lociRings.forEach((ring, i) => {
      ring.rotation.z = simTime * (0.05 + i * 0.022) * (i % 2 === 0 ? 1 : -1);
      const mat = ring.material as THREE.MeshBasicMaterial;
      const targetOpacity = i === targetMood.activeRing ? 0.34 : 0.07;
      mat.opacity += (targetOpacity - mat.opacity) * 0.06;
      mat.color.setHex(i === targetMood.activeRing ? JADE : 0xffffff);
    });

    rig.updatePose(simTime, currentCadence, reducedMotion ? 0.1 : 1.0);
    stageGroup.updateMatrixWorld(true);
    pushTrailPoint(lTrail, rig.lTipWorld);
    pushTrailPoint(rTrail, rig.rTipWorld);

    renderer.render(scene, camera);
  };

  for (let i = 0; i < 72; i++) {
    rig.updatePose(i * 0.035, currentCadence, 1);
    stageGroup.updateMatrixWorld(true);
    pushTrailPoint(lTrail, rig.lTipWorld);
    pushTrailPoint(rTrail, rig.rTipWorld);
  }
  renderer.render(scene, camera);
  renderFrame();

  return {
    setPhraseMood: (index: number) => {
      targetMood = moods[index % moods.length] || moods[0];
    },
    destroy: () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      ro.disconnect();
      io.disconnect();
      renderer.dispose();
    },
  };
}

export interface RigInspectorController {
  setFocus: (mode: 'all' | 'hands' | 'face') => void;
  destroy: () => void;
}

export function initRigInspector(
  canvas: HTMLCanvasElement,
  onTelemetry?: (info: { rotNorm: string; activeCount: string }) => void
): RigInspectorController | null {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
  } catch {
    return null;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x090a0d, 1);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x090a0d, 0.11);

  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 30);
  camera.position.set(0, 0.16, 2.55);

  const ambient = new THREE.AmbientLight(0xffffff, 0.72);
  const key = new THREE.DirectionalLight(0xffffff, 1.5);
  key.position.set(2.4, 3.0, 3.2);
  const rim = new THREE.DirectionalLight(JADE, 1.35);
  rim.position.set(-2.2, 0.9, -1.8);
  const fill = new THREE.PointLight(0x99f6e4, 0.85, 6);
  fill.position.set(0.0, 0.2, 1.8);
  scene.add(ambient, key, rim, fill);

  const orbitGroup = new THREE.Group();
  scene.add(orbitGroup);

  // Precision studio pedestal & calibrated signing-space envelope
  const pedestal = new THREE.PolarGridHelper(1.15, 12, 5, 48, 0x262b36, 0x151820);
  pedestal.position.y = -0.78;
  orbitGroup.add(pedestal);

  const envRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.68, 0.0032, 8, 72),
    new THREE.MeshBasicMaterial({ color: JADE, transparent: true, opacity: 0.28 })
  );
  envRing.rotation.x = Math.PI / 2;
  envRing.position.y = -0.77;
  orbitGroup.add(envRing);

  // Vertical signing-zone reference arc behind figure
  const arcPts: THREE.Vector3[] = [];
  for (let i = 0; i <= 40; i++) {
    const a = -Math.PI * 0.45 + (i / 40) * Math.PI * 0.9;
    arcPts.push(new THREE.Vector3(Math.sin(a) * 0.68, Math.cos(a) * 0.68 - 0.08, -0.35));
  }
  orbitGroup.add(
    new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(arcPts),
      new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.08 })
    )
  );

  const rig = buildAnatomical55Rig(1.16, false);
  rig.root.position.set(0, -0.06, 0);
  orbitGroup.add(rig.root);

  // Live fingertip flow-matching trajectory ribbons inside the inspector
  const lTrail = makeTrailRibbon(42, JADE, 0.55);
  const rTrail = makeTrailRibbon(42, 0x99f6e4, 0.65);
  scene.add(lTrail.line, rTrail.line);

  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let targetYaw = -0.28;
  let targetPitch = 0.06;
  let currentYaw = targetYaw;
  let currentPitch = targetPitch;

  const camTargets = {
    all: { y: 0.14, z: 2.55, lookY: 0.06, count: '55 BONES · 52 ARKIT' },
    hands: { y: -0.06, z: 1.72, lookY: -0.08, count: '30 HAND BONES · ROT6D' },
    face: { y: 0.48, z: 1.32, lookY: 0.44, count: '52 ARKIT BLENDSHAPES' },
  };
  let focusMode: 'all' | 'hands' | 'face' = 'all';
  let curCamY = camTargets.all.y;
  let curCamZ = camTargets.all.z;
  let curLookY = camTargets.all.lookY;

  const onDown = (e: PointerEvent) => {
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
  };
  const onMove = (e: PointerEvent) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    targetYaw += dx * 0.0085;
    targetPitch = Math.max(-0.5, Math.min(0.6, targetPitch + dy * 0.0065));
  };
  const onUp = (e: PointerEvent) => {
    dragging = false;
    if (canvas.hasPointerCapture(e.pointerId)) {
      canvas.releasePointerCapture(e.pointerId);
    }
  };
  const onDblClick = () => {
    targetYaw = -0.28;
    targetPitch = 0.06;
  };

  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerup', onUp);
  canvas.addEventListener('pointercancel', onUp);
  canvas.addEventListener('dblclick', onDblClick);

  const resize = () => {
    const parent = canvas.parentElement;
    if (!parent) return;
    const w = parent.clientWidth || 560;
    const h = parent.clientHeight || 410;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  const ro = new ResizeObserver(resize);
  if (canvas.parentElement) ro.observe(canvas.parentElement);

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let visible = true;
  const io = new IntersectionObserver(
    (entries) => {
      visible = entries[0]?.isIntersecting ?? true;
    },
    { threshold: 0.05 }
  );
  io.observe(canvas);

  let rafId = 0;
  const clock = new THREE.Clock();
  let simTime = 0;
  let frameTick = 0;

  const renderFrame = () => {
    rafId = requestAnimationFrame(renderFrame);
    if (!visible) return;

    const dt = Math.min(clock.getDelta(), 0.05);
    if (!reducedMotion) {
      simTime += dt;
      if (!dragging) targetYaw += dt * 0.14;
    }

    currentYaw += (targetYaw - currentYaw) * 0.08;
    currentPitch += (targetPitch - currentPitch) * 0.08;
    orbitGroup.rotation.y = currentYaw;
    orbitGroup.rotation.x = currentPitch;

    const cfg = camTargets[focusMode];
    curCamY += (cfg.y - curCamY) * 0.07;
    curCamZ += (cfg.z - curCamZ) * 0.07;
    curLookY += (cfg.lookY - curLookY) * 0.07;
    camera.position.set(0, curCamY, curCamZ);
    camera.lookAt(0, curLookY, 0);

    rig.updatePose(simTime, 1.12, reducedMotion ? 0.15 : 1.0);
    orbitGroup.updateMatrixWorld(true);
    pushTrailPoint(lTrail, rig.lTipWorld);
    pushTrailPoint(rTrail, rig.rTipWorld);

    renderer.render(scene, camera);

    frameTick++;
    if (onTelemetry && frameTick % 10 === 0) {
      const rMag = (0.988 + Math.sin(simTime * 1.4) * 0.009).toFixed(3);
      onTelemetry({ rotNorm: rMag, activeCount: cfg.count });
    }
  };

  rig.setHighlight('all');
  for (let i = 0; i < 42; i++) {
    rig.updatePose(i * 0.032, 1.12, 1.0);
    orbitGroup.updateMatrixWorld(true);
    pushTrailPoint(lTrail, rig.lTipWorld);
    pushTrailPoint(rTrail, rig.rTipWorld);
  }
  renderer.render(scene, camera);
  renderFrame();

  return {
    setFocus: (mode) => {
      focusMode = mode;
      rig.setHighlight(mode);
      if (mode === 'face') {
        targetYaw = 0.05;
        targetPitch = 0.04;
      } else if (mode === 'hands') {
        targetYaw = -0.32;
        targetPitch = 0.1;
      }
      if (onTelemetry) {
        onTelemetry({ rotNorm: '0.994', activeCount: camTargets[mode].count });
      }
    },
    destroy: () => {
      cancelAnimationFrame(rafId);
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointercancel', onUp);
      canvas.removeEventListener('dblclick', onDblClick);
      ro.disconnect();
      io.disconnect();
      renderer.dispose();
    },
  };
}
