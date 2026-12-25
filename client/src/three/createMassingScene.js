import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const SKY = 0xe7eef2;
const LINE = 0x2f5f78;

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function clamp01(value) {
  return Math.min(1, Math.max(0, value));
}

function sunState(t) {
  const clamped = clamp01(t);
  let elevation;
  let azimuth;
  let color;
  let intensity;
  let sky;
  let ground;
  let exposure;

  if (clamped < 0.5) {
    const u = clamped / 0.5;
    elevation = lerp(28, 62, u);
    azimuth = lerp(-52, -10, u);
    color = new THREE.Color().setHSL(lerp(0.11, 0.13, u), lerp(0.22, 0.08, u), lerp(0.86, 0.96, u));
    intensity = lerp(1.85, 2.35, u);
    sky = new THREE.Color().lerpColors(new THREE.Color(0xd5e4ef), new THREE.Color(0xf4f8fb), u);
    ground = new THREE.Color().lerpColors(new THREE.Color(0xd8d2c4), new THREE.Color(0xe4ddd0), u);
    exposure = lerp(1.1, 1.16, u);
  } else {
    const u = (clamped - 0.5) / 0.5;
    elevation = lerp(62, 26, u);
    azimuth = lerp(-10, 48, u);
    color = new THREE.Color().setHSL(lerp(0.13, 0.09, u), lerp(0.08, 0.28, u), lerp(0.96, 0.86, u));
    intensity = lerp(2.35, 1.9, u);
    sky = new THREE.Color().lerpColors(new THREE.Color(0xf4f8fb), new THREE.Color(0xf0d7b4), u);
    ground = new THREE.Color().lerpColors(new THREE.Color(0xe4ddd0), new THREE.Color(0xe8d0b0), u);
    exposure = lerp(1.16, 1.12, u);
  }

  return { elevation, azimuth, color, intensity, sky, ground, exposure, t: clamped };
}

function makeLabel(text, { fill = "#163544", w = 256, h = 64 } = {}) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "rgba(255,255,255,0.88)";
  ctx.fillRect(8, 10, w - 16, h - 20);
  ctx.fillStyle = fill;
  ctx.font = "700 30px 'IBM Plex Mono', monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, w / 2, h / 2);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const material = new THREE.SpriteMaterial({ map: texture, transparent: true, depthWrite: false });
  const sprite = new THREE.Sprite(material);
  sprite.scale.set(w / 90, h / 90, 1);
  sprite.userData.texture = texture;
  return sprite;
}

function makeMaterials() {
  return {
    concrete: new THREE.MeshStandardMaterial({
      color: 0xb0aaa0,
      roughness: 0.84,
      metalness: 0.04,
    }),
    concreteDark: new THREE.MeshStandardMaterial({
      color: 0x847e74,
      roughness: 0.88,
      metalness: 0.05,
    }),
    timber: new THREE.MeshStandardMaterial({
      color: 0x7a4a28,
      roughness: 0.6,
      metalness: 0.03,
    }),
    timberLight: new THREE.MeshStandardMaterial({
      color: 0x9a6234,
      roughness: 0.54,
      metalness: 0.02,
    }),
    glass: new THREE.MeshStandardMaterial({
      color: 0x6ea4be,
      roughness: 0.05,
      metalness: 0.28,
      transparent: true,
      opacity: 0.32,
    }),
    stone: new THREE.MeshStandardMaterial({
      color: 0x5a554c,
      roughness: 0.93,
      metalness: 0.06,
    }),
    ground: new THREE.MeshStandardMaterial({
      color: 0xf3efe4,
      roughness: 0.94,
      metalness: 0.0,
    }),
    site: new THREE.MeshStandardMaterial({
      color: 0xe7efe4,
      roughness: 0.9,
      metalness: 0.02,
    }),
    water: new THREE.MeshStandardMaterial({
      color: 0x7eb6cc,
      roughness: 0.12,
      metalness: 0.28,
      transparent: true,
      opacity: 0.72,
    }),
    foliage: new THREE.MeshStandardMaterial({
      color: 0x4f7a52,
      roughness: 0.8,
      metalness: 0.0,
    }),
    trunk: new THREE.MeshStandardMaterial({
      color: 0x4a3424,
      roughness: 0.86,
      metalness: 0.0,
    }),
    paper: new THREE.MeshStandardMaterial({ color: 0xf3efe4, roughness: 0.92, metalness: 0.0 }),
    parcel: new THREE.MeshStandardMaterial({ color: 0xd7e6d4, roughness: 0.86, metalness: 0.0 }),
    parcelAlt: new THREE.MeshStandardMaterial({ color: 0xd0ddd8, roughness: 0.88, metalness: 0.0 }),
    subject: new THREE.MeshStandardMaterial({ color: 0xefd48a, roughness: 0.74, metalness: 0.02 }),
    road: new THREE.MeshStandardMaterial({ color: 0xc5ced4, roughness: 0.84, metalness: 0.02 }),
    envelope: new THREE.MeshStandardMaterial({
      color: 0x7eb6cc,
      roughness: 0.28,
      metalness: 0.02,
      transparent: true,
      opacity: 0.05,
      depthWrite: false,
    }),
    sheet: [
      new THREE.MeshStandardMaterial({ color: 0xf7fbfe, roughness: 0.55, metalness: 0.02, transparent: true, opacity: 0.92 }),
      new THREE.MeshStandardMaterial({ color: 0xeef6fb, roughness: 0.55, metalness: 0.02, transparent: true, opacity: 0.92 }),
      new THREE.MeshStandardMaterial({ color: 0xe7f1f7, roughness: 0.55, metalness: 0.02, transparent: true, opacity: 0.92 }),
      new THREE.MeshStandardMaterial({ color: 0xe1edf4, roughness: 0.55, metalness: 0.02, transparent: true, opacity: 0.92 }),
    ],
    line: new THREE.LineBasicMaterial({ color: 0x1f4d63 }),
    setback: new THREE.LineDashedMaterial({ color: 0xb56d12, dashSize: 0.28, gapSize: 0.16 }),
  };
}

function box(w, h, d, material, x, y, z, cast = true, receive = true) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  mesh.position.set(x, y, z);
  mesh.castShadow = cast;
  mesh.receiveShadow = receive;
  return mesh;
}

function rectLoop(w, d, y, material) {
  const hw = w / 2;
  const hd = d / 2;
  const points = [
    new THREE.Vector3(-hw, y, -hd),
    new THREE.Vector3(hw, y, -hd),
    new THREE.Vector3(hw, y, hd),
    new THREE.Vector3(-hw, y, hd),
    new THREE.Vector3(-hw, y, -hd),
  ];
  const geometry = new THREE.BufferGeometry().setFromPoints(points);
  const line = new THREE.Line(geometry, material);
  line.computeLineDistances();
  return line;
}

function addVilla(group, mats) {
  group.add(box(14.5, 0.08, 12.2, mats.site, 0, 0.04, 0, false, true));
  group.add(box(8.6, 0.34, 6.4, mats.stone, 0, 0.25, 0));
  group.add(box(7.3, 2.55, 5.05, mats.concrete, -0.15, 1.695, 0));
  group.add(box(2.1, 2.55, 0.18, mats.concreteDark, -2.55, 1.695, 2.58));
  group.add(box(5.55, 2.28, 4.15, mats.timber, 0.72, 4.11, -0.18));
  group.add(box(8.15, 0.16, 5.55, mats.concreteDark, 0.18, 5.33, -0.08));
  group.add(box(3.4, 0.12, 2.35, mats.timberLight, 2.55, 2.98, 2.55));
  group.add(box(0.18, 2.7, 0.18, mats.timber, 1.05, 1.78, 2.62));
  group.add(box(0.18, 2.7, 0.18, mats.timber, 3.85, 1.78, 2.62));
  group.add(box(1.15, 3.4, 1.15, mats.concrete, -3.15, 2.12, -1.55));
  group.add(box(3.6, 0.08, 1.7, mats.stone, 2.4, 0.46, 3.55, false, true));
  group.add(box(2.8, 0.04, 1.35, mats.water, 2.4, 0.52, 3.55, false, true));

  const windows = [
    [1.55, 1.05, 0.08, -1.7, 1.85, 2.54],
    [1.55, 1.05, 0.08, 0.35, 1.85, 2.54],
    [1.15, 1.85, 0.08, 2.15, 1.55, 2.54],
    [0.08, 1.15, 1.45, 3.52, 1.9, 0.4],
    [0.08, 1.15, 1.45, 3.52, 1.9, -1.35],
    [1.35, 0.95, 0.08, 0.15, 4.15, 1.92],
    [1.35, 0.95, 0.08, 1.85, 4.15, 1.92],
    [0.08, 0.95, 1.25, 3.52, 4.15, -0.2],
    [1.8, 0.85, 0.08, -1.55, 4.05, -2.28],
  ];
  windows.forEach(([w, h, d, x, y, z]) => {
    group.add(box(w, h, d, mats.glass, x, y, z, false, false));
  });

  for (let i = 0; i < 7; i += 1) {
    group.add(box(0.08, 2.15, 0.08, mats.timberLight, 0.05 + i * 0.42, 4.12, 1.98, true, false));
  }

  const tree = (x, z, scale) => {
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.08 * scale, 0.12 * scale, 0.9 * scale, 8), mats.trunk);
    trunk.position.set(x, 0.45 * scale, z);
    trunk.castShadow = true;
    const crown = new THREE.Mesh(new THREE.IcosahedronGeometry(0.55 * scale, 0), mats.foliage);
    crown.position.set(x, 1.15 * scale, z);
    crown.castShadow = true;
    crown.receiveShadow = true;
    group.add(trunk, crown);
  };
  tree(-5.4, 3.4, 1.15);
  tree(-4.6, -3.8, 0.95);
  tree(5.6, -3.2, 1.25);
}

function addParcelClearance(group, mats) {
  const parcels = [
    [-11.6, -8.4, 5.2, 4.6, mats.parcel, "136/2"],
    [-5.8, -8.4, 5.4, 4.6, mats.parcelAlt, "136/1"],
    [0.2, -8.4, 5.4, 4.6, mats.parcel, "137/1"],
    [6.2, -8.4, 5.4, 4.6, mats.parcelAlt, "138"],
    [-11.6, 8.6, 5.2, 4.8, mats.parcelAlt, "142/2"],
    [-5.8, 8.6, 5.4, 4.8, mats.parcel, "142/1"],
    [0.2, 8.6, 5.4, 4.8, mats.parcelAlt, "141"],
    [6.2, 8.6, 5.4, 4.8, mats.parcel, "143/3"],
    [-11.6, 0.1, 5.2, 8.4, mats.parcel, "134/4"],
    [6.3, 0.1, 5.3, 8.4, mats.parcelAlt, "135/2"],
  ];

  parcels.forEach(([x, z, w, d, material, label]) => {
    group.add(box(w, 0.05, d, material, x, 0.025, z, false, true));
    const outline = rectLoop(w, d, 0.06, mats.line);
    outline.position.set(x, 0, z);
    group.add(outline);
    const tag = makeLabel(label, { w: 192, h: 56 });
    tag.position.set(x, 0.32, z);
    tag.scale.set(1.45, 0.4, 1);
    group.add(tag);
  });

  group.add(box(24.6, 0.035, 1.35, mats.road, -2.4, 0.018, -4.55, false, true));
  group.add(box(24.6, 0.035, 1.35, mats.road, -2.4, 0.018, 4.75, false, true));

  group.add(box(16.4, 0.04, 14.2, mats.subject, 0, 0.02, 0.05, false, true));
  const parcelEdge = rectLoop(16.4, 14.2, 0.08, mats.line);
  parcelEdge.position.set(0, 0, 0.05);
  group.add(parcelEdge);

  const setback = rectLoop(14.7, 12.5, 0.1, mats.setback);
  setback.position.set(0, 0, 0.05);
  group.add(setback);

  const envelopeEdges = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(12.6, 5.55, 10.4)),
    mats.line
  );
  envelopeEdges.position.set(0.1, 2.82, -0.05);
  group.add(envelopeEdges);

  const subjectLabel = makeLabel("140/1", { fill: "#6a4b12", w: 192, h: 56 });
  subjectLabel.position.set(-5.4, 0.46, 6.35);
  subjectLabel.scale.set(1.55, 0.44, 1);
  group.add(subjectLabel);

  const setbackLabel = makeLabel("ODMIKI", { fill: "#8a5a16", w: 220, h: 56 });
  setbackLabel.position.set(0.1, 0.5, 6.55);
  setbackLabel.scale.set(1.7, 0.42, 1);
  group.add(setbackLabel);

  const envelopeLabel = makeLabel("PROSTORSKI OKVIR", { fill: "#1d4f66", w: 420, h: 64 });
  envelopeLabel.position.set(7.4, 5.85, -0.05);
  envelopeLabel.scale.set(3.1, 0.48, 1);
  group.add(envelopeLabel);

  const layers = ["IZP", "DGD", "PZI", "PID"];
  layers.forEach((code, index) => {
    const x = 10.55;
    const z = -2.35 + index * 1.35;
    group.add(box(2.55, 0.05, 1.05, mats.sheet[index], x, 0.18, z, true, true));
    const tag = makeLabel(code, { fill: "#1d4f66", w: 160, h: 56 });
    tag.position.set(x, 0.52, z);
    tag.scale.set(1.2, 0.4, 1);
    group.add(tag);
  });
}

export function detectWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl") || canvas.getContext("experimental-webgl"));
  } catch {
    return false;
  }
}

export function createMassingScene(canvas, { reducedMotion = false } = {}) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    preserveDrawingBuffer: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.14;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(SKY);
  scene.fog = new THREE.Fog(SKY, 36, 72);

  const isNarrow = () => (canvas.parentElement?.clientWidth || window.innerWidth) < 720;
  const camera = new THREE.PerspectiveCamera(isNarrow() ? 42 : 36, 1, 0.1, 110);
  camera.position.set(isNarrow() ? 14.8 : 11.2, isNarrow() ? 8.8 : 6.6, isNarrow() ? 20.4 : 18.6);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTexture;
  scene.environmentIntensity = 0.62;
  pmrem.dispose();

  const hemi = new THREE.HemisphereLight(0xf4f8fb, 0xe4ddd0, 0.68);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight(0xfff6ea, 2.15);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 0.5;
  sun.shadow.camera.far = 64;
  sun.shadow.camera.left = -22;
  sun.shadow.camera.right = 22;
  sun.shadow.camera.top = 22;
  sun.shadow.camera.bottom = -22;
  sun.shadow.bias = -0.00025;
  sun.shadow.normalBias = 0.03;
  sun.shadow.radius = 4.2;
  scene.add(sun);
  scene.add(sun.target);
  sun.target.position.set(6.6, 1.4, -0.5);

  const fill = new THREE.DirectionalLight(0xf7fbff, 0.38);
  fill.position.set(-8, 7, -5);
  scene.add(fill);

  const mats = makeMaterials();
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(90, 90), mats.paper);
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const grid = new THREE.GridHelper(48, 48, 0xb7c6ce, 0xd5dee3);
  grid.position.y = 0.008;
  scene.add(grid);

  const parcel = new THREE.Group();
  addParcelClearance(parcel, mats);
  parcel.position.set(6.6, 0, -0.7);
  scene.add(parcel);

  const villa = new THREE.Group();
  addVilla(villa, mats);
  villa.position.set(6.6, 0, -0.7);
  scene.add(villa);

  const lookTarget = new THREE.Vector3(6.9, 1.85, -0.35);
  const desired = new THREE.Vector3();
  const clock = new THREE.Clock();
  let scrollT = 0;
  let frame = 0;
  let running = true;

  function applySun(t) {
    const state = sunState(t);
    const phi = THREE.MathUtils.degToRad(90 - state.elevation);
    const theta = THREE.MathUtils.degToRad(state.azimuth);
    sun.position.setFromSphericalCoords(22, phi, theta);
    sun.color.copy(state.color);
    sun.intensity = state.intensity;
    hemi.color.copy(state.sky);
    hemi.groundColor.copy(state.ground);
    renderer.toneMappingExposure = state.exposure;
    fill.color.copy(state.sky);
    const bg = new THREE.Color(SKY).lerp(state.sky, 0.55);
    scene.background.copy(bg);
    scene.fog.color.copy(bg);
    return state;
  }

  function cameraPose(progress, time) {
    const narrow = isNarrow();
    const p = reducedMotion ? 0 : clamp01(progress);
    const start = {
      x: narrow ? 14.8 : 11.2,
      y: narrow ? 8.8 : 6.6,
      z: narrow ? 20.4 : 18.6,
    };
    const end = {
      x: narrow ? 10.4 : 8.2,
      y: narrow ? 12.4 : 11.2,
      z: narrow ? 18.8 : 16.8,
    };
    const breath = reducedMotion ? 0 : Math.sin(time * 0.22) * 0.18;
    const drift = reducedMotion ? 0 : Math.sin(time * 0.16) * 0.28;
    desired.set(
      lerp(start.x, end.x, p) + drift,
      lerp(start.y, end.y, p) + breath,
      lerp(start.z, end.z, p) + Math.cos(time * 0.14) * (reducedMotion ? 0 : 0.16)
    );
    lookTarget.set(lerp(6.9, 6.2, p), lerp(narrow ? 2.35 : 1.85, 1.2, p), lerp(-0.35, 0.1, p));
  }

  function resize() {
    const parent = canvas.parentElement || canvas;
    const width = parent.clientWidth || window.innerWidth;
    const height = parent.clientHeight || window.innerHeight;
    renderer.setSize(width, height, false);
    camera.aspect = width / Math.max(height, 1);
    camera.fov = width < 720 ? 42 : 36;
    camera.updateProjectionMatrix();
  }

  window.addEventListener("resize", resize);
  resize();
  applySun(0.2);
  cameraPose(0, 0);
  camera.position.copy(desired);
  camera.lookAt(lookTarget);

  function tick() {
    if (!running) return;
    frame = requestAnimationFrame(tick);
    const time = clock.getElapsedTime();
    const sunT = reducedMotion ? 0.28 : lerp(0.18, 0.78, scrollT);
    applySun(sunT);
    cameraPose(scrollT, time);
    camera.position.lerp(desired, reducedMotion ? 1 : 0.06);
    camera.lookAt(lookTarget);
    renderer.render(scene, camera);
  }
  tick();

  return {
    setScroll(progress) {
      scrollT = clamp01(progress);
    },
    resize,
    dispose() {
      running = false;
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      envTexture.dispose();
      renderer.dispose();
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.userData?.texture) obj.userData.texture.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
    },
  };
}
