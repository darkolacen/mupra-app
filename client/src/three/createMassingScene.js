import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const SKY = 0xe7eef2;
const LINE = 0x2f5f78;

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

  if (clamped < 0.5) {
    const u = clamped / 0.5;
    elevation = lerp(28, 62, u);
    azimuth = lerp(-52, -10, u);
    color = new THREE.Color().setHSL(lerp(0.11, 0.13, u), lerp(0.22, 0.08, u), lerp(0.86, 0.96, u));
    intensity = lerp(1.7, 2.2, u);
    sky = new THREE.Color().lerpColors(new THREE.Color(0xd5e4ef), new THREE.Color(0xf4f8fb), u);
    ground = new THREE.Color().lerpColors(new THREE.Color(0xd8d2c4), new THREE.Color(0xe4ddd0), u);
    exposure = lerp(1.12, 1.18, u);
  } else {
    const u = (clamped - 0.5) / 0.5;
    elevation = lerp(62, 26, u);
    azimuth = lerp(-10, 48, u);
    color = new THREE.Color().setHSL(lerp(0.13, 0.09, u), lerp(0.08, 0.28, u), lerp(0.96, 0.86, u));
    intensity = lerp(2.2, 1.75, u);
    sky = new THREE.Color().lerpColors(new THREE.Color(0xf4f8fb), new THREE.Color(0xf0d7b4), u);
    ground = new THREE.Color().lerpColors(new THREE.Color(0xe4ddd0), new THREE.Color(0xe8d0b0), u);
    exposure = lerp(1.18, 1.14, u);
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
      opacity: 0.26,
    }),
    footprint: new THREE.MeshStandardMaterial({ color: 0xfffdf8, roughness: 0.62, metalness: 0.02 }),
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

function addParcelField(group, mats) {
  const parcels = [
    [-7.4, -4.6, 3.4, 3.2, mats.parcel, "136/2"],
    [-3.7, -4.6, 3.6, 3.2, mats.parcelAlt, "136/1"],
    [0.2, -4.6, 3.6, 3.2, mats.parcel, "137/1"],
    [4.1, -4.6, 3.6, 3.2, mats.parcelAlt, "138"],
    [-7.4, 4.7, 3.4, 3.3, mats.parcelAlt, "142/2"],
    [-3.7, 4.7, 3.6, 3.3, mats.parcel, "142/1"],
    [0.2, 4.7, 3.6, 3.3, mats.parcelAlt, "141"],
    [4.1, 4.7, 3.6, 3.3, mats.parcel, "143/3"],
    [-7.4, 0.05, 3.4, 5.4, mats.parcel, "134/4"],
    [4.15, 0.05, 3.5, 5.4, mats.parcelAlt, "135/2"],
  ];

  parcels.forEach(([x, z, w, d, material, label]) => {
    group.add(box(w, 0.06, d, material, x, 0.03, z, false, true));
    const outline = rectLoop(w, d, 0.07, mats.line);
    outline.position.set(x, 0, z);
    group.add(outline);
    const tag = makeLabel(label, { w: 192, h: 56 });
    tag.position.set(x, 0.28, z);
    tag.scale.set(1.5, 0.42, 1);
    group.add(tag);
  });

  group.add(box(16.8, 0.04, 1.15, mats.road, -1.4, 0.02, -2.55, false, true));
  group.add(box(16.8, 0.04, 1.15, mats.road, -1.4, 0.02, 2.7, false, true));

  group.add(box(5.5, 0.08, 5.3, mats.subject, 0.15, 0.05, 0.08, false, true));
  const parcelEdge = rectLoop(5.5, 5.3, 0.1, mats.line);
  parcelEdge.position.set(0.15, 0, 0.08);
  group.add(parcelEdge);

  const setback = rectLoop(4.15, 3.95, 0.12, mats.setback);
  setback.position.set(0.15, 0, 0.08);
  group.add(setback);

  const envelope = box(4.15, 2.05, 3.95, mats.envelope, 0.15, 1.12, 0.08, true, false);
  group.add(envelope);
  const envelopeEdges = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(4.15, 2.05, 3.95)),
    mats.line
  );
  envelopeEdges.position.copy(envelope.position);
  group.add(envelopeEdges);

  group.add(box(2.35, 0.08, 1.85, mats.footprint, 0.15, 0.12, 0.08, true, true));

  const subjectLabel = makeLabel("140/1", { fill: "#6a4b12", w: 192, h: 56 });
  subjectLabel.position.set(-1.55, 0.42, 2.35);
  subjectLabel.scale.set(1.55, 0.44, 1);
  group.add(subjectLabel);

  const setbackLabel = makeLabel("ODMIKI", { fill: "#8a5a16", w: 220, h: 56 });
  setbackLabel.position.set(0.15, 0.46, 2.28);
  setbackLabel.scale.set(1.7, 0.42, 1);
  group.add(setbackLabel);

  const envelopeLabel = makeLabel("PROSTORSKI OKVIR", { fill: "#1d4f66", w: 420, h: 64 });
  envelopeLabel.position.set(2.95, 2.38, 0.08);
  envelopeLabel.scale.set(3.1, 0.48, 1);
  group.add(envelopeLabel);

  const layers = ["IZP", "DGD", "PZI", "PID"];
  layers.forEach((code, index) => {
    const x = 6.35;
    const z = -1.55 + index * 1.15;
    const sheet = box(2.35, 0.05, 0.95, mats.sheet[index], x, 0.16, z, true, true);
    group.add(sheet);
    const tag = makeLabel(code, { fill: "#1d4f66", w: 160, h: 56 });
    tag.position.set(x, 0.48, z);
    tag.scale.set(1.2, 0.4, 1);
    group.add(tag);
  });
}

function makeWireMaterials() {
  return new THREE.MeshBasicMaterial({
    color: LINE,
    wireframe: true,
    transparent: true,
    opacity: 0.9,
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
  scene.fog = new THREE.Fog(SKY, 28, 58);

  const isNarrow = (canvas.parentElement?.clientWidth || window.innerWidth) < 720;
  const camera = new THREE.PerspectiveCamera(isNarrow ? 42 : 34, 1, 0.1, 90);
  camera.position.set(isNarrow ? 12.8 : 11.8, isNarrow ? 8.6 : 8.0, isNarrow ? 16.8 : 15.4);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTexture;
  scene.environmentIntensity = 0.58;
  pmrem.dispose();

  const hemi = new THREE.HemisphereLight(0xf4f8fb, 0xe4ddd0, 0.62);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight(0xfff6ea, 1.95);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 0.5;
  sun.shadow.camera.far = 48;
  sun.shadow.camera.left = -16;
  sun.shadow.camera.right = 16;
  sun.shadow.camera.top = 16;
  sun.shadow.camera.bottom = -16;
  sun.shadow.bias = -0.00025;
  sun.shadow.normalBias = 0.03;
  sun.shadow.radius = 4.5;
  scene.add(sun);
  scene.add(sun.target);
  sun.target.position.set(0, 0.4, 0);

  const fill = new THREE.DirectionalLight(0xf7fbff, 0.35);
  fill.position.set(-8, 7, -5);
  scene.add(fill);

  const mats = makeMaterials();
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(70, 70), mats.paper);
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const grid = new THREE.GridHelper(36, 36, 0xb7c6ce, 0xd5dee3);
  grid.position.y = 0.008;
  scene.add(grid);

  const field = new THREE.Group();
  addParcelField(field, mats);
  field.position.set(4.35, 0, -0.2);
  scene.add(field);

  const fieldMeshes = [];
  field.traverse((obj) => {
    if (obj.isMesh) fieldMeshes.push(obj);
  });
  fieldMeshes.forEach((mesh) => {
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry), mats.line);
    edges.position.copy(mesh.position);
    edges.rotation.copy(mesh.rotation);
    edges.visible = false;
    mesh.userData.edges = edges;
    field.add(edges);
  });

  const solidEntries = fieldMeshes.map((mesh) => ({ mesh, material: mesh.material }));
  const groundSolid = ground.material;
  const wireMat = makeWireMaterials();
  const wireGround = new THREE.MeshBasicMaterial({ color: 0xf7f5ef });

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = !reducedMotion;
  controls.dampingFactor = 0.06;
  controls.enablePan = false;
  controls.minDistance = 9;
  controls.maxDistance = 24;
  controls.minPolarAngle = 0.48;
  controls.maxPolarAngle = 1.28;
  controls.target.set(4.55, 0.48, -0.05);
  controls.autoRotate = !reducedMotion;
  controls.autoRotateSpeed = 0.38;
  controls.update();

  const pointer = { x: 0, y: 0 };
  const parallax = { x: 0, y: 0 };
  let sunT = 0.22;
  let frame = 0;
  let running = true;

  function applySun(t) {
    sunT = t;
    const state = sunState(t);
    const phi = THREE.MathUtils.degToRad(90 - state.elevation);
    const theta = THREE.MathUtils.degToRad(state.azimuth);
    sun.position.setFromSphericalCoords(18, phi, theta);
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

  function applyWireframe(enabled) {
    solidEntries.forEach(({ mesh, material }) => {
      mesh.material = material;
      mesh.visible = !enabled;
      mesh.castShadow = !enabled;
      if (mesh.userData.edges) mesh.userData.edges.visible = enabled;
    });
    ground.material = enabled ? wireGround : groundSolid;
    if (Array.isArray(grid.material)) {
      grid.material.forEach((m) => {
        m.transparent = true;
        m.opacity = enabled ? 0.95 : 0.45;
      });
    } else {
      grid.material.transparent = true;
      grid.material.opacity = enabled ? 0.95 : 0.45;
    }
    sun.castShadow = !enabled;
    renderer.shadowMap.enabled = !enabled;
  }

  function resize() {
    const parent = canvas.parentElement || canvas;
    const width = parent.clientWidth || window.innerWidth;
    const height = parent.clientHeight || window.innerHeight;
    renderer.setSize(width, height, false);
    camera.aspect = width / Math.max(height, 1);
    camera.fov = width < 720 ? 42 : 34;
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
      parallax.x += (pointer.x * 0.28 - parallax.x) * 0.04;
      parallax.y += (pointer.y * 0.14 - parallax.y) * 0.04;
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
      wireMat.dispose();
      wireGround.dispose();
      envTexture.dispose();
      renderer.dispose();
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.userData?.texture) obj.userData.texture.dispose();
        if (obj.material && obj.material !== wireMat && obj.material !== wireGround) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
    },
  };
}
