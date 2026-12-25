import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

const HOTSPOT_ANCHORS = {
  zemljisce: new THREE.Vector3(-5.15, 0.7, 4.25),
  projektiranje: new THREE.Vector3(0.1, 2.55, 0.05),
  dovoljenje: new THREE.Vector3(4.55, 0.85, 3.55),
  digitalno: new THREE.Vector3(3.35, 1.05, 2.55),
};

function canvasTexture(draw, size = 256) {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  draw(ctx, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function seamRoofTexture() {
  return canvasTexture((ctx, size) => {
    ctx.fillStyle = "#6d756c";
    ctx.fillRect(0, 0, size, size);
    for (let x = 0; x < size; x += 22) {
      ctx.fillStyle = "#7d867c";
      ctx.fillRect(x, 0, 18, size);
      ctx.fillStyle = "#4f564e";
      ctx.fillRect(x + 18, 0, 4, size);
      ctx.fillStyle = "rgba(255,255,255,0.08)";
      ctx.fillRect(x + 2, 0, 2, size);
    }
  }, 256);
}

function grassTexture() {
  return canvasTexture((ctx, size) => {
    ctx.fillStyle = "#8eae6c";
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 1400; i += 1) {
      ctx.fillStyle = i % 3 === 0 ? "#7a9a5c" : "#9bbb78";
      ctx.fillRect(Math.random() * size, Math.random() * size, 2, 3);
    }
  }, 512);
}

function limestoneTexture() {
  return canvasTexture((ctx, size) => {
    ctx.fillStyle = "#e4d7c3";
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 80; i += 1) {
      ctx.fillStyle = `rgba(168, 148, 118, ${0.08 + Math.random() * 0.12})`;
      ctx.beginPath();
      ctx.ellipse(
        Math.random() * size,
        Math.random() * size,
        8 + Math.random() * 22,
        4 + Math.random() * 10,
        Math.random(),
        0,
        Math.PI * 2
      );
      ctx.fill();
    }
  });
}

function enableShadows(object) {
  object.traverse((child) => {
    if (child.isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });
}

function makePine(x, z, scale = 1) {
  const group = new THREE.Group();
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.07 * scale, 0.1 * scale, 0.55 * scale, 8),
    new THREE.MeshStandardMaterial({ color: 0x6b4a2b, roughness: 0.9 })
  );
  trunk.position.y = 0.28 * scale;
  group.add(trunk);
  const greens = [0x2f4a34, 0x3a5a3d, 0x456848];
  [1.15, 0.9, 0.62].forEach((radius, i) => {
    const cone = new THREE.Mesh(
      new THREE.ConeGeometry(radius * scale, 0.85 * scale, 8),
      new THREE.MeshStandardMaterial({ color: greens[i], roughness: 0.85 })
    );
    cone.position.y = (0.85 + i * 0.48) * scale;
    group.add(cone);
  });
  group.position.set(x, 0, z);
  enableShadows(group);
  return group;
}

function makeCypress(x, z, scale = 1) {
  const group = new THREE.Group();
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05 * scale, 0.07 * scale, 0.35 * scale, 8),
    new THREE.MeshStandardMaterial({ color: 0x5c3d24, roughness: 0.9 })
  );
  trunk.position.y = 0.18 * scale;
  const crown = new THREE.Mesh(
    new THREE.ConeGeometry(0.28 * scale, 2.15 * scale, 8),
    new THREE.MeshStandardMaterial({ color: 0x2c4632, roughness: 0.8 })
  );
  crown.position.y = 1.3 * scale;
  group.add(trunk, crown);
  group.position.set(x, 0, z);
  enableShadows(group);
  return group;
}

function makeElevationMarker(x, z, label) {
  const group = new THREE.Group();
  const post = new THREE.Mesh(
    new THREE.CylinderGeometry(0.035, 0.035, 0.55, 8),
    new THREE.MeshStandardMaterial({ color: 0xf4efe6, roughness: 0.6 })
  );
  post.position.y = 0.28;
  const cap = new THREE.Mesh(
    new THREE.SphereGeometry(0.06, 10, 10),
    new THREE.MeshStandardMaterial({ color: 0xc4654a, roughness: 0.45 })
  );
  cap.position.y = 0.58;
  const spriteCanvas = document.createElement("canvas");
  spriteCanvas.width = 128;
  spriteCanvas.height = 64;
  const ctx = spriteCanvas.getContext("2d");
  ctx.fillStyle = "rgba(42, 36, 28, 0.78)";
  ctx.fillRect(8, 12, 112, 40);
  ctx.fillStyle = "#f7f1e6";
  ctx.font = "600 22px Outfit, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(label, 64, 40);
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: new THREE.CanvasTexture(spriteCanvas),
      transparent: true,
    })
  );
  sprite.scale.set(0.7, 0.35, 1);
  sprite.position.y = 0.92;
  group.add(post, cap, sprite);
  group.position.set(x, 0, z);
  enableShadows(group);
  return group;
}

function makeHouse() {
  const house = new THREE.Group();
  const roofMap = seamRoofTexture();
  roofMap.repeat.set(3, 2);

  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry(3.7, 0.18, 2.8),
    new THREE.MeshStandardMaterial({
      map: limestoneTexture(),
      color: 0xefe4d2,
      roughness: 0.9,
    })
  );
  plinth.position.y = 0.16;
  house.add(plinth);

  const walls = new THREE.Mesh(
    new THREE.BoxGeometry(3.45, 1.7, 2.55),
    new THREE.MeshStandardMaterial({
      color: 0xf3eadc,
      roughness: 0.82,
    })
  );
  walls.position.y = 1.1;
  house.add(walls);

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x9ec4d4,
    metalness: 0.15,
    roughness: 0.08,
    transmission: 0.35,
    transparent: true,
    opacity: 0.72,
    thickness: 0.2,
  });
  const frameMat = new THREE.MeshStandardMaterial({
    color: 0x3b332b,
    roughness: 0.55,
  });

  const addWindow = (w, h, x, y, z, rotY = 0) => {
    const frame = new THREE.Mesh(new THREE.BoxGeometry(w + 0.08, h + 0.08, 0.06), frameMat);
    const glass = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.04), glassMat);
    frame.position.set(x, y, z);
    glass.position.set(x, y, z + (rotY === 0 ? 0.02 : 0));
    frame.rotation.y = rotY;
    glass.rotation.y = rotY;
    if (rotY !== 0) {
      glass.position.set(x + Math.sin(rotY) * 0.02, y, z + Math.cos(rotY) * 0.02);
    }
    house.add(frame, glass);
  };

  addWindow(1.05, 0.85, -0.7, 1.15, 1.3);
  addWindow(0.7, 0.55, 0.85, 1.2, 1.3);
  addWindow(0.85, 0.8, 1.74, 1.15, 0.1, Math.PI / 2);

  const door = new THREE.Mesh(
    new THREE.BoxGeometry(0.58, 1.1, 0.06),
    new THREE.MeshStandardMaterial({ color: 0x6a5644, roughness: 0.7 })
  );
  door.position.set(0.18, 0.78, 1.3);
  house.add(door);

  const roofShape = new THREE.Shape();
  roofShape.moveTo(-1.95, 0);
  roofShape.lineTo(0, 0.95);
  roofShape.lineTo(1.95, 0);
  roofShape.closePath();
  const roofGeom = new THREE.ExtrudeGeometry(roofShape, {
    depth: 2.9,
    bevelEnabled: false,
  });
  roofGeom.translate(0, 0, -1.45);
  const roof = new THREE.Mesh(
    roofGeom,
    new THREE.MeshStandardMaterial({
      map: roofMap,
      color: 0xb7beb4,
      roughness: 0.55,
      metalness: 0.18,
    })
  );
  roof.position.y = 1.95;
  house.add(roof);

  const ridge = new THREE.Mesh(
    new THREE.BoxGeometry(0.06, 0.06, 2.95),
    new THREE.MeshStandardMaterial({ color: 0x6d756c, roughness: 0.5 })
  );
  ridge.position.set(0, 2.92, 0);
  house.add(ridge);

  enableShadows(house);
  return house;
}

function makeParcel() {
  const parcel = new THREE.Group();
  const grass = grassTexture();
  grass.repeat.set(6, 6);
  const limestone = limestoneTexture();
  limestone.repeat.set(4, 4);

  const table = new THREE.Mesh(
    new THREE.BoxGeometry(16.8, 0.42, 14.6),
    new THREE.MeshStandardMaterial({
      map: limestone,
      color: 0xeadcc6,
      roughness: 0.88,
    })
  );
  table.position.y = -0.22;
  table.receiveShadow = true;
  table.castShadow = true;
  parcel.add(table);

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(16.4, 14.2),
    new THREE.MeshStandardMaterial({ map: grass, color: 0x93b572, roughness: 1 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = 0.01;
  ground.receiveShadow = true;
  parcel.add(ground);

  const plot = new THREE.Mesh(
    new THREE.BoxGeometry(10.4, 0.1, 8.6),
    new THREE.MeshStandardMaterial({
      map: limestoneTexture(),
      color: 0xe4d5bc,
      roughness: 0.9,
    })
  );
  plot.position.y = 0.06;
  plot.receiveShadow = true;
  plot.castShadow = true;
  parcel.add(plot);

  const lawn = new THREE.Mesh(
    new THREE.BoxGeometry(9.6, 0.03, 7.8),
    new THREE.MeshStandardMaterial({ map: grass, color: 0x9bbb78, roughness: 1 })
  );
  lawn.position.y = 0.09;
  lawn.receiveShadow = true;
  parcel.add(lawn);

  const y = 0.14;
  addBoundaryLoop(parcel, 5.2, 4.3, y, 0xf7f1e6, 0.1);
  addBoundaryLoop(parcel, 4.35, 3.5, y + 0.01, 0xc4654a, 0.06);
  addBoundaryLoop(parcel, 3.55, 2.75, y + 0.015, 0x3d5344, 0.045);

  const envelope = new THREE.Mesh(
    new THREE.BoxGeometry(7.1, 0.02, 5.5),
    new THREE.MeshStandardMaterial({
      color: 0xd7e4c8,
      roughness: 1,
      transparent: true,
      opacity: 0.55,
    })
  );
  envelope.position.y = 0.12;
  envelope.receiveShadow = true;
  parcel.add(envelope);

  parcel.add(makeElevationMarker(-5.2, -4.3, "+0.00"));
  parcel.add(makeElevationMarker(5.2, -4.3, "+0.12"));
  parcel.add(makeElevationMarker(5.2, 4.3, "+0.08"));
  parcel.add(makeElevationMarker(-5.2, 4.3, "+0.04"));
  parcel.add(makePermitMarker(4.55, 3.55));

  return parcel;
}

function addBoundaryLoop(group, halfW, halfD, y, color, thickness) {
  const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.55 });
  const edges = [
    [0, -halfD, halfW * 2, thickness],
    [0, halfD, halfW * 2, thickness],
    [-halfW, 0, thickness, halfD * 2],
    [halfW, 0, thickness, halfD * 2],
  ];
  edges.forEach(([x, z, w, d]) => {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(w, 0.035, d), mat);
    strip.position.set(x, y, z);
    strip.receiveShadow = true;
    group.add(strip);
  });
}

function makePermitMarker(x, z) {
  const group = new THREE.Group();
  const post = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.04, 0.7, 8),
    new THREE.MeshStandardMaterial({ color: 0x3d5344, roughness: 0.6 })
  );
  post.position.y = 0.4;
  const board = new THREE.Mesh(
    new THREE.BoxGeometry(0.72, 0.42, 0.04),
    new THREE.MeshStandardMaterial({ color: 0xf7f1e6, roughness: 0.7 })
  );
  board.position.set(0, 0.82, 0);
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#3d5344";
  ctx.fillRect(0, 0, 128, 64);
  ctx.fillStyle = "#f7f1e6";
  ctx.font = "700 28px Outfit, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("GD", 64, 42);
  const label = new THREE.Mesh(
    new THREE.PlaneGeometry(0.66, 0.34),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(canvas) })
  );
  label.position.set(0, 0.82, 0.03);
  group.add(post, board, label);
  group.position.set(x, 0.1, z);
  enableShadows(group);
  return group;
}

function makeDigitalKiosk() {
  const group = new THREE.Group();
  const stand = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05, 0.07, 0.7, 10),
    new THREE.MeshStandardMaterial({ color: 0x3d5344, roughness: 0.5 })
  );
  stand.position.y = 0.4;
  const screen = new THREE.Mesh(
    new THREE.BoxGeometry(0.55, 0.38, 0.04),
    new THREE.MeshStandardMaterial({
      color: 0x1d2a24,
      emissive: 0x3d6b58,
      emissiveIntensity: 0.35,
      roughness: 0.3,
    })
  );
  screen.position.set(0, 0.82, 0);
  screen.rotation.x = -0.25;
  group.add(stand, screen);
  group.position.set(3.35, 0.1, 2.55);
  enableShadows(group);
  return group;
}

function hourToSun(hour) {
  const t = THREE.MathUtils.clamp((hour - 6) / 14, 0, 1);
  const azimuth = THREE.MathUtils.lerp(-Math.PI * 0.92, Math.PI * 0.92, t);
  const elevation = Math.sin(t * Math.PI) * 0.95 + 0.08;
  const radius = 16;
  return {
    azimuth,
    elevation,
    position: new THREE.Vector3(
      Math.cos(azimuth) * Math.cos(elevation) * radius,
      Math.sin(elevation) * radius,
      Math.sin(azimuth) * Math.cos(elevation) * radius
    ),
    warmth: t,
  };
}

function skyColor(hour) {
  if (hour < 8) return new THREE.Color("#e7eef1");
  if (hour < 17) return new THREE.Color("#e4eef3");
  return new THREE.Color("#e8ebe4");
}

export function webglAvailable() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl")
    );
  } catch {
    return false;
  }
}

export function createDiorama(container, { reducedMotion = false, onHotspots } = {}) {
  const width = container.clientWidth || 800;
  const height = container.clientHeight || 520;

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: false,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.28;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.setAttribute("data-diorama", "true");
  renderer.domElement.setAttribute("aria-label", "Izometrični 3D prikaz parcele");
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = skyColor(11);
  scene.fog = new THREE.Fog(scene.background, 36, 62);

  const aspect = width / height;
  const frustum = 6.35;
  const camera = new THREE.OrthographicCamera(
    -frustum * aspect,
    frustum * aspect,
    frustum,
    -frustum,
    0.1,
    80
  );
  camera.position.set(10.2, 8.4, 10.2);
  camera.lookAt(0, 0.45, 0);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = !reducedMotion;
  controls.dampingFactor = 0.08;
  controls.enablePan = false;
  controls.minPolarAngle = 0.55;
  controls.maxPolarAngle = 1.25;
  controls.minZoom = 0.75;
  controls.maxZoom = 1.55;
  controls.target.set(0, 0.5, 0);
  controls.update();

  const hemi = new THREE.HemisphereLight(0xfffaf2, 0xb7c7a4, 1.25);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight(0xfff8ee, 1.45);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 40;
  sun.shadow.camera.left = -12;
  sun.shadow.camera.right = 12;
  sun.shadow.camera.top = 12;
  sun.shadow.camera.bottom = -12;
  sun.shadow.bias = -0.0008;
  sun.shadow.normalBias = 0.03;
  scene.add(sun);
  scene.add(sun.target);

  scene.add(makeParcel());
  scene.add(makeHouse());
  scene.add(makeDigitalKiosk());
  scene.add(makePine(-6.3, -5.2, 0.72));
  scene.add(makePine(6.4, -5.1, 0.68));
  scene.add(makeCypress(-6.4, 5.15, 0.7));
  scene.add(makeCypress(6.35, 5.05, 0.66));

  let hour = 11;
  let frame = 0;
  let disposed = false;
  const projected = new THREE.Vector3();

  function applyHour(nextHour) {
    hour = nextHour;
    const sunState = hourToSun(hour);
    sun.position.copy(sunState.position);
    sun.target.position.set(0, 0, 0);
    const warm = sunState.warmth;
    sun.color.setHSL(0.12, 0.12 + warm * 0.08, 0.9);
    sun.intensity = 1.25 + Math.sin(warm * Math.PI) * 0.35;
    hemi.intensity = 1.15 + Math.sin(warm * Math.PI) * 0.12;
    scene.background = skyColor(hour);
    scene.fog.color.copy(scene.background);
  }

  applyHour(11);

  function resize() {
    const w = container.clientWidth || width;
    const h = container.clientHeight || height;
    const nextAspect = w / h;
    camera.left = -frustum * nextAspect;
    camera.right = frustum * nextAspect;
    camera.top = frustum;
    camera.bottom = -frustum;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }

  function emitHotspots() {
    if (!onHotspots) return;
    const w = renderer.domElement.clientWidth;
    const h = renderer.domElement.clientHeight;
    const items = Object.entries(HOTSPOT_ANCHORS).map(([id, anchor]) => {
      projected.copy(anchor).project(camera);
      return {
        id,
        x: (projected.x * 0.5 + 0.5) * w,
        y: (-projected.y * 0.5 + 0.5) * h,
        visible: projected.z < 1,
      };
    });
    onHotspots(items);
  }

  function tick() {
    if (disposed) return;
    frame = requestAnimationFrame(tick);
    controls.update();
    renderer.render(scene, camera);
    emitHotspots();
  }
  tick();

  const onResize = () => resize();
  window.addEventListener("resize", onResize);

  return {
    setHour: applyHour,
    getHour: () => hour,
    resize,
    dispose() {
      disposed = true;
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      controls.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    },
  };
}
