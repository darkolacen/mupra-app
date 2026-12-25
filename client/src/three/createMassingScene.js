import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const BLUEPRINT_BG = 0x07141f;
const BLUEPRINT_LINE = 0x7ec8e3;

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function sunState(t) {
  const clamped = Math.min(1, Math.max(0, t));
  let elevation;
  let azimuth;
  let color;
  let intensity;
  let sky;
  let ground;
  let exposure;
  let label;

  if (clamped < 0.5) {
    const u = clamped / 0.5;
    elevation = lerp(16, 68, u);
    azimuth = lerp(-78, -8, u);
    color = new THREE.Color().setHSL(lerp(0.08, 0.12, u), lerp(0.55, 0.18, u), lerp(0.62, 0.92, u));
    intensity = lerp(2.05, 3.15, u);
    sky = new THREE.Color().lerpColors(new THREE.Color(0x8eb4d8), new THREE.Color(0xd7e6f2), u);
    ground = new THREE.Color().lerpColors(new THREE.Color(0x3a2c1c), new THREE.Color(0x4a4034), u);
    exposure = lerp(1.08, 1.18, u);
    label = u < 0.45 ? "Jutro" : "Dopoldne";
  } else {
    const u = (clamped - 0.5) / 0.5;
    elevation = lerp(68, 11, u);
    azimuth = lerp(-8, 72, u);
    color = new THREE.Color().setHSL(lerp(0.12, 0.06, u), lerp(0.18, 0.72, u), lerp(0.92, 0.58, u));
    intensity = lerp(3.15, 2.15, u);
    sky = new THREE.Color().lerpColors(new THREE.Color(0xd7e6f2), new THREE.Color(0xf0b27a), u);
    ground = new THREE.Color().lerpColors(new THREE.Color(0x4a4034), new THREE.Color(0x3a2414), u);
    exposure = lerp(1.18, 1.12, u);
    label = u < 0.4 ? "Poldne" : "Zlata ura";
  }

  return { elevation, azimuth, color, intensity, sky, ground, exposure, label, t: clamped };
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
      color: 0x243848,
      roughness: 0.94,
      metalness: 0.0,
    }),
    site: new THREE.MeshStandardMaterial({
      color: 0x2c4658,
      roughness: 0.9,
      metalness: 0.02,
    }),
    water: new THREE.MeshStandardMaterial({
      color: 0x1d4d66,
      roughness: 0.12,
      metalness: 0.35,
      transparent: true,
      opacity: 0.72,
    }),
    foliage: new THREE.MeshStandardMaterial({
      color: 0x2f5a3a,
      roughness: 0.8,
      metalness: 0.0,
    }),
    trunk: new THREE.MeshStandardMaterial({
      color: 0x4a3424,
      roughness: 0.86,
      metalness: 0.0,
    }),
  };
}

function box(w, h, d, material, x, y, z, cast = true, receive = true) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  mesh.position.set(x, y, z);
  mesh.castShadow = cast;
  mesh.receiveShadow = receive;
  return mesh;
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

function makeBlueprintMaterials() {
  return new THREE.MeshBasicMaterial({
    color: BLUEPRINT_LINE,
    wireframe: true,
    transparent: true,
    opacity: 0.92,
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
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(BLUEPRINT_BG);
  scene.fog = new THREE.Fog(BLUEPRINT_BG, 22, 48);

  const isNarrow = (canvas.parentElement?.clientWidth || window.innerWidth) < 720;
  const camera = new THREE.PerspectiveCamera(isNarrow ? 42 : 36, 1, 0.1, 80);
  camera.position.set(isNarrow ? 13.8 : 11.6, isNarrow ? 6.6 : 5.8, isNarrow ? 16.2 : 13.4);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTexture;
  scene.environmentIntensity = 0.42;
  pmrem.dispose();

  const hemi = new THREE.HemisphereLight(0xb9d4ff, 0x3a2a1a, 0.3);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight(0xfff1d6, 2.7);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 0.5;
  sun.shadow.camera.far = 42;
  sun.shadow.camera.left = -14;
  sun.shadow.camera.right = 14;
  sun.shadow.camera.top = 14;
  sun.shadow.camera.bottom = -14;
  sun.shadow.bias = -0.00035;
  sun.shadow.normalBias = 0.03;
  sun.shadow.radius = 3.2;
  scene.add(sun);
  scene.add(sun.target);
  sun.target.position.set(0, 1.2, 0);

  const fill = new THREE.DirectionalLight(0x9ec4e0, 0.1);
  fill.position.set(-8, 6, -4);
  scene.add(fill);

  const ground = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), makeMaterials().ground);
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const grid = new THREE.GridHelper(40, 40, 0x3d7ea6, 0x1b3d55);
  grid.position.y = 0.012;
  scene.add(grid);

  const axes = new THREE.AxesHelper(2.4);
  axes.position.set(-8.6, 0.03, 6.4);
  scene.add(axes);

  const mats = makeMaterials();
  const villa = new THREE.Group();
  addVilla(villa, mats);
  villa.position.set(1.7, 0, -0.4);
  scene.add(villa);

  const solidEntries = [];
  villa.traverse((obj) => {
    if (obj.isMesh) solidEntries.push({ mesh: obj, material: obj.material });
  });
  const groundSolid = ground.material;
  const blueprintMat = makeBlueprintMaterials();
  const blueprintGround = new THREE.MeshBasicMaterial({
    color: 0x0b2233,
    wireframe: false,
  });

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = !reducedMotion;
  controls.dampingFactor = 0.06;
  controls.enablePan = false;
  controls.minDistance = 8;
  controls.maxDistance = 22;
  controls.minPolarAngle = 0.55;
  controls.maxPolarAngle = 1.38;
  controls.target.set(1.8, 1.9, -0.2);
  controls.autoRotate = !reducedMotion;
  controls.autoRotateSpeed = 0.45;
  controls.update();

  const pointer = { x: 0, y: 0 };
  const parallax = { x: 0, y: 0 };
  let wireframe = false;
  let sunT = 0.22;
  let frame = 0;
  let running = true;
  let width = 1;
  let height = 1;

  function applySun(t) {
    sunT = t;
    const state = sunState(t);
    const phi = THREE.MathUtils.degToRad(90 - state.elevation);
    const theta = THREE.MathUtils.degToRad(state.azimuth);
    const radius = 16;
    sun.position.setFromSphericalCoords(radius, phi, theta);
    sun.color.copy(state.color);
    sun.intensity = state.intensity;
    hemi.color.copy(state.sky);
    hemi.groundColor.copy(state.ground);
    renderer.toneMappingExposure = state.exposure;
    fill.color.copy(state.sky);
    const bg = new THREE.Color(BLUEPRINT_BG).lerp(state.sky, state.t > 0.7 ? 0.22 : 0.08);
    scene.background.copy(bg);
    scene.fog.color.copy(bg);
    return state;
  }

  function applyWireframe(enabled) {
    wireframe = enabled;
    solidEntries.forEach(({ mesh, material }) => {
      mesh.material = enabled ? blueprintMat : material;
      mesh.castShadow = !enabled;
    });
    ground.material = enabled ? blueprintGround : groundSolid;
    grid.material.opacity = enabled ? 1 : 0.55;
    if (Array.isArray(grid.material)) {
      grid.material.forEach((m) => {
        m.transparent = true;
        m.opacity = enabled ? 1 : 0.5;
      });
    } else {
      grid.material.transparent = true;
      grid.material.opacity = enabled ? 1 : 0.5;
    }
    sun.castShadow = !enabled;
    renderer.shadowMap.enabled = !enabled;
  }

  function resize() {
    const parent = canvas.parentElement || canvas;
    width = parent.clientWidth || window.innerWidth;
    height = parent.clientHeight || window.innerHeight;
    renderer.setSize(width, height, false);
    camera.aspect = width / Math.max(height, 1);
    camera.fov = width < 720 ? 42 : 36;
    camera.updateProjectionMatrix();
  }

  function onPointerMove(event) {
    const rect = canvas.getBoundingClientRect();
    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
  }

  canvas.addEventListener("pointermove", onPointerMove);
  window.addEventListener("resize", resize);
  resize();
  applySun(sunT);
  applyWireframe(false);

  function tick() {
    if (!running) return;
    frame = requestAnimationFrame(tick);
    if (!reducedMotion) {
      parallax.x += (pointer.x * 0.35 - parallax.x) * 0.04;
      parallax.y += (pointer.y * 0.18 - parallax.y) * 0.04;
      camera.position.x += parallax.x * 0.01;
      camera.position.y += -parallax.y * 0.008;
    }
    controls.update();
    renderer.render(scene, camera);
  }
  tick();

  return {
    setSun: applySun,
    setWireframe: applyWireframe,
    getSunLabel: () => sunState(sunT).label,
    resize,
    dispose() {
      running = false;
      cancelAnimationFrame(frame);
      canvas.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", resize);
      controls.dispose();
      blueprintMat.dispose();
      blueprintGround.dispose();
      envTexture.dispose();
      renderer.dispose();
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material && obj.material !== blueprintMat && obj.material !== blueprintGround) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
    },
  };
}
