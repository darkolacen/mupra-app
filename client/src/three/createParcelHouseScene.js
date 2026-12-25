import * as THREE from "three";

const PAPER = 0xf4efe4;
const IVORY = 0xf7f3ea;
const PLASTER = 0xf3eee4;
const TIMBER = 0xb08958;
const TIMBER_DARK = 0x8a6840;
const STONE = 0xcfc4b0;
const OLIVE = 0x5d6b4a;
const GLASS = 0xb7cdd4;
const LAWN = 0xd7d3b8;
const SETBACK = 0x7d8a62;

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function box(w, h, d, material, x, y, z, cast = true, receive = true) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  mesh.position.set(x, y, z);
  mesh.castShadow = cast;
  mesh.receiveShadow = receive;
  return mesh;
}

function addRectFrame(group, width, depth, thickness, height, material, y) {
  const hw = width / 2;
  const hd = depth / 2;
  group.add(box(width, height, thickness, material, 0, y, -hd, false, true));
  group.add(box(width, height, thickness, material, 0, y, hd, false, true));
  group.add(box(thickness, height, depth, material, -hw, y, 0, false, true));
  group.add(box(thickness, height, depth, material, hw, y, 0, false, true));
}

function addDashedFrame(group, width, depth, material) {
  const hw = width / 2;
  const hd = depth / 2;
  const dash = 0.42;
  const gap = 0.22;
  const step = dash + gap;
  for (let x = -hw; x < hw; x += step) {
    const len = Math.min(dash, hw - x);
    group.add(box(len, 0.035, 0.07, material, x + len / 2, 0.08, -hd, false, true));
    group.add(box(len, 0.035, 0.07, material, x + len / 2, 0.08, hd, false, true));
  }
  for (let z = -hd; z < hd; z += step) {
    const len = Math.min(dash, hd - z);
    group.add(box(0.07, 0.035, len, material, -hw, 0.08, z + len / 2, false, true));
    group.add(box(0.07, 0.035, len, material, hw, 0.08, z + len / 2, false, true));
  }
}

function makeMaterials() {
  return {
    plaster: new THREE.MeshStandardMaterial({ color: PLASTER, roughness: 0.78, metalness: 0.02 }),
    plasterWarm: new THREE.MeshStandardMaterial({ color: 0xe8e0d0, roughness: 0.8, metalness: 0.02 }),
    timber: new THREE.MeshStandardMaterial({ color: TIMBER, roughness: 0.62, metalness: 0.03 }),
    timberDark: new THREE.MeshStandardMaterial({ color: TIMBER_DARK, roughness: 0.66, metalness: 0.03 }),
    roof: new THREE.MeshStandardMaterial({ color: 0x8d7a5c, roughness: 0.7, metalness: 0.04 }),
    stone: new THREE.MeshStandardMaterial({ color: STONE, roughness: 0.88, metalness: 0.02 }),
    glass: new THREE.MeshStandardMaterial({
      color: GLASS,
      roughness: 0.12,
      metalness: 0.18,
      transparent: true,
      opacity: 0.55,
    }),
    lawn: new THREE.MeshStandardMaterial({ color: LAWN, roughness: 0.94, metalness: 0 }),
    boundary: new THREE.MeshStandardMaterial({ color: OLIVE, roughness: 0.7, metalness: 0.02 }),
    setback: new THREE.MeshStandardMaterial({ color: SETBACK, roughness: 0.72, metalness: 0.02 }),
    path: new THREE.MeshStandardMaterial({ color: 0xe4dccb, roughness: 0.9, metalness: 0 }),
    foliage: new THREE.MeshStandardMaterial({ color: 0x6f7f52, roughness: 0.86, metalness: 0 }),
    trunk: new THREE.MeshStandardMaterial({ color: 0x7a5a3a, roughness: 0.9, metalness: 0 }),
    neighbor: new THREE.MeshStandardMaterial({
      color: 0xe7e1d4,
      roughness: 0.92,
      metalness: 0,
      transparent: true,
      opacity: 0.55,
    }),
  };
}

function addHouse(group, mats) {
  group.add(box(7.4, 0.22, 5.6, mats.stone, 0, 0.18, 0));
  group.add(box(6.6, 2.35, 4.7, mats.plaster, -0.15, 1.46, 0.05));
  group.add(box(3.15, 2.15, 3.55, mats.timber, 1.85, 3.62, -0.15));
  group.add(box(7.15, 0.14, 5.15, mats.roof, 0.05, 2.72, 0.02));
  group.add(box(3.45, 0.12, 3.85, mats.roof, 1.82, 4.76, -0.12));
  group.add(box(2.6, 0.1, 1.7, mats.timberDark, -2.15, 2.78, 2.55));
  group.add(box(0.12, 2.15, 0.12, mats.timberDark, -3.25, 1.4, 3.25));
  group.add(box(0.12, 2.15, 0.12, mats.timberDark, -1.05, 1.4, 3.25));
  group.add(box(3.4, 0.08, 1.55, mats.path, 2.35, 0.3, 3.15, false, true));

  const windows = [
    [1.35, 1.15, 0.08, -1.85, 1.55, 2.42],
    [1.35, 1.15, 0.08, -0.25, 1.55, 2.42],
    [0.95, 1.85, 0.08, 1.55, 1.28, 2.42],
    [0.08, 1.05, 1.25, 3.18, 1.6, 0.35],
    [0.08, 1.05, 1.25, 3.18, 1.6, -1.25],
    [1.15, 0.9, 0.08, 1.25, 3.7, 1.64],
    [1.15, 0.9, 0.08, 2.55, 3.7, 1.64],
    [0.08, 0.9, 1.15, 3.44, 3.7, -0.15],
  ];
  windows.forEach(([w, h, d, x, y, z]) => {
    group.add(box(w, h, d, mats.glass, x, y, z, false, false));
  });

  const tree = (x, z, scale) => {
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.07 * scale, 0.11 * scale, 0.85 * scale, 8),
      mats.trunk
    );
    trunk.position.set(x, 0.42 * scale, z);
    trunk.castShadow = true;
    const crown = new THREE.Mesh(new THREE.IcosahedronGeometry(0.52 * scale, 0), mats.foliage);
    crown.position.set(x, 1.12 * scale, z);
    crown.castShadow = true;
    crown.receiveShadow = true;
    group.add(trunk, crown);
  };
  tree(-5.1, 3.6, 1.05);
  tree(-4.4, -3.5, 0.9);
  tree(5.3, -3.1, 1.15);
}

export function detectWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl2") || canvas.getContext("webgl") || canvas.getContext("experimental-webgl")
    );
  } catch {
    return false;
  }
}

export function createParcelHouseScene(canvas, { reducedMotion = false } = {}) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    preserveDrawingBuffer: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(PAPER, 0);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(IVORY);
  scene.fog = new THREE.Fog(IVORY, 30, 58);

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 80);
  camera.position.set(10.2, 6.8, 12.4);

  const hemi = new THREE.HemisphereLight(0xfff6e8, 0xcfc3aa, 0.92);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight(0xfff1d2, 1.85);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 0.5;
  sun.shadow.camera.far = 40;
  sun.shadow.camera.left = -14;
  sun.shadow.camera.right = 14;
  sun.shadow.camera.top = 14;
  sun.shadow.camera.bottom = -14;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.035;
  sun.shadow.radius = 4.5;
  scene.add(sun);
  scene.add(sun.target);
  sun.target.position.set(0, 1.1, 0);

  const fill = new THREE.DirectionalLight(0xe8eef0, 0.38);
  fill.position.set(-8, 6, -5);
  scene.add(fill);

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(48, 48),
    new THREE.MeshStandardMaterial({ color: 0xece6d8, roughness: 0.96, metalness: 0 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const grid = new THREE.GridHelper(36, 36, 0xc9bea8, 0xddd4c4);
  grid.position.y = 0.012;
  scene.add(grid);

  const mats = makeMaterials();
  const parcel = new THREE.Group();

  const lawn = new THREE.Mesh(new THREE.BoxGeometry(13.6, 0.06, 11.4), mats.lawn);
  lawn.position.y = 0.03;
  lawn.receiveShadow = true;
  parcel.add(lawn);

  addRectFrame(parcel, 13.7, 11.5, 0.09, 0.05, mats.boundary, 0.08);
  addDashedFrame(parcel, 10.4, 8.4, mats.setback);

  const neighborA = box(3.4, 1.6, 2.6, mats.neighbor, -10.2, 0.86, -2.4, false, true);
  const neighborB = box(2.8, 1.35, 3.1, mats.neighbor, 10.1, 0.74, 1.6, false, true);
  parcel.add(neighborA, neighborB);

  const house = new THREE.Group();
  addHouse(house, mats);
  parcel.add(house);
  scene.add(parcel);

  let scrollT = 0;
  let frame = 0;
  let running = true;
  let width = 1;
  let height = 1;
  const clock = new THREE.Clock();

  function applyScroll(t) {
    scrollT = Math.min(1, Math.max(0, t));
  }

  function resize() {
    const parent = canvas.parentElement || canvas;
    width = parent.clientWidth || window.innerWidth;
    height = parent.clientHeight || window.innerHeight;
    renderer.setSize(width, height, false);
    camera.aspect = width / Math.max(height, 1);
    camera.fov = width < 720 ? 40 : 34;
    camera.updateProjectionMatrix();
  }

  window.addEventListener("resize", resize);
  resize();

  function tick() {
    if (!running) return;
    frame = requestAnimationFrame(tick);
    const elapsed = clock.getElapsedTime();
    const ambient = reducedMotion ? 0 : Math.sin(elapsed * 0.35) * 0.045;
    const bob = reducedMotion ? 0 : Math.sin(elapsed * 0.55) * 0.08;

    const narrow = width < 720;
    const azimuth = lerp(narrow ? 0.64 : 0.88, narrow ? 1.0 : 1.16, scrollT) + ambient;
    const radius = lerp(narrow ? 19.2 : 16.6, narrow ? 17.2 : 14.6, scrollT);
    const elevation = lerp(narrow ? 8.2 : 7.4, narrow ? 7.0 : 6.2, scrollT) + bob;
    camera.position.set(Math.sin(azimuth) * radius, elevation, Math.cos(azimuth) * radius);
    camera.lookAt(narrow ? 0.08 : -4.15, narrow ? 3.95 : 1.52, 0.1);

    const sunAzimuth = lerp(-0.85, 0.55, scrollT);
    const sunElev = lerp(0.92, 0.62, scrollT);
    sun.position.set(Math.sin(sunAzimuth) * 14, 8 + sunElev * 6, Math.cos(sunAzimuth) * 14);
    sun.intensity = lerp(1.9, 1.55, scrollT);

    renderer.render(scene, camera);
  }
  tick();

  return {
    setScroll: applyScroll,
    resize,
    dispose() {
      running = false;
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      renderer.dispose();
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
    },
  };
}
