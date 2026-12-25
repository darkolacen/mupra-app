import * as THREE from "three";

function makeConcreteTexture() {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#4a463f";
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 2200; i += 1) {
    const shade = 58 + Math.random() * 42;
    ctx.fillStyle = `rgba(${shade}, ${shade - 4}, ${shade - 10}, ${0.1 + Math.random() * 0.16})`;
    ctx.fillRect(Math.random() * size, Math.random() * size, 1 + Math.random() * 3, 1 + Math.random() * 2);
  }
  for (let y = 0; y < size; y += 16) {
    ctx.fillStyle = "rgba(18, 16, 14, 0.22)";
    ctx.fillRect(0, y, size, 1);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3, 2);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function addShadowed(mesh) {
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function makeVolumeCone(color, opacity) {
  return new THREE.Mesh(
    new THREE.ConeGeometry(2.8, 11, 36, 1, true),
    new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    })
  );
}

export function detectWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

export function createPavilionScene(canvas, { reducedMotion = false } = {}) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    preserveDrawingBuffer: true,
    powerPreference: "high-performance",
  });

  if (!renderer.getContext()) {
    throw new Error("WebGL unavailable");
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.92;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(0x07080a, 1);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x07080a);
  scene.fog = new THREE.FogExp2(0x07080a, 0.034);

  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 80);
  camera.position.set(9.6, 3.9, 11.6);
  camera.lookAt(0, 1.85, 0);

  const concreteMap = makeConcreteTexture();
  const concrete = new THREE.MeshStandardMaterial({
    color: 0x6d675c,
    map: concreteMap,
    roughness: 0.92,
    metalness: 0.05,
  });
  const darkConcrete = new THREE.MeshStandardMaterial({
    color: 0x24272d,
    roughness: 0.84,
    metalness: 0.1,
  });
  const brass = new THREE.MeshStandardMaterial({
    color: 0xc4a46a,
    roughness: 0.28,
    metalness: 0.88,
    emissive: 0x3a2a12,
    emissiveIntensity: 0.22,
  });
  const glass = new THREE.MeshPhysicalMaterial({
    color: 0x7f93a6,
    metalness: 0.18,
    roughness: 0.08,
    transmission: 0.42,
    thickness: 0.28,
    transparent: true,
    opacity: 0.55,
    ior: 1.4,
    envMapIntensity: 0.35,
  });
  const interior = new THREE.MeshStandardMaterial({
    color: 0x3a2716,
    emissive: 0xe0a85c,
    emissiveIntensity: 1.15,
    roughness: 0.55,
  });

  const ground = new THREE.Mesh(
    new THREE.CircleGeometry(22, 64),
    new THREE.MeshStandardMaterial({
      color: 0x0c0e12,
      roughness: 0.96,
      metalness: 0.08,
    })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const podium = addShadowed(new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.38, 6.6), darkConcrete));
  podium.position.y = 0.19;
  scene.add(podium);

  const floor = addShadowed(new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.12, 5.6), concrete));
  floor.position.y = 0.44;
  scene.add(floor);

  const glow = new THREE.Mesh(new THREE.BoxGeometry(7.4, 0.05, 4.8), interior);
  glow.position.y = 0.53;
  scene.add(glow);

  const backWall = addShadowed(new THREE.Mesh(new THREE.BoxGeometry(7.5, 2.9, 0.16), concrete));
  backWall.position.set(0, 2.0, -2.42);
  scene.add(backWall);

  const columnGeo = new THREE.BoxGeometry(0.22, 3.15, 0.22);
  const columnPositions = [
    [-3.7, 2.05, -2.4],
    [-3.7, 2.05, 2.4],
    [3.7, 2.05, -2.4],
    [3.7, 2.05, 2.4],
    [0, 2.05, -2.4],
    [0, 2.05, 2.4],
  ];
  columnPositions.forEach(([x, y, z]) => {
    const column = addShadowed(new THREE.Mesh(columnGeo, concrete));
    column.position.set(x, y, z);
    scene.add(column);
  });

  const roof = addShadowed(new THREE.Mesh(new THREE.BoxGeometry(9.4, 0.28, 7.1), darkConcrete));
  roof.position.y = 3.78;
  scene.add(roof);

  const roofLip = addShadowed(new THREE.Mesh(new THREE.BoxGeometry(9.55, 0.06, 7.25), brass));
  roofLip.position.y = 3.94;
  scene.add(roofLip);

  const glassFront = new THREE.Mesh(new THREE.BoxGeometry(7.6, 2.95, 0.05), glass);
  glassFront.position.set(0, 2.02, 2.48);
  scene.add(glassFront);

  const glassLeft = new THREE.Mesh(new THREE.BoxGeometry(0.05, 2.95, 4.9), glass);
  glassLeft.position.set(-3.78, 2.02, 0);
  scene.add(glassLeft);

  const glassRight = new THREE.Mesh(new THREE.BoxGeometry(0.05, 2.95, 4.9), glass);
  glassRight.position.set(3.78, 2.02, 0);
  scene.add(glassRight);

  const core = addShadowed(new THREE.Mesh(new THREE.BoxGeometry(1.6, 2.4, 1.4), concrete));
  core.position.set(-1.6, 1.72, -0.4);
  scene.add(core);

  const furniture = addShadowed(new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.42, 0.7), darkConcrete));
  furniture.position.set(1.5, 0.78, 0.4);
  scene.add(furniture);

  for (let i = 0; i < 5; i += 1) {
    const step = addShadowed(new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.12, 0.38), darkConcrete));
    step.position.set(2.4, 0.12 + i * 0.08, 3.55 - i * 0.28);
    scene.add(step);
  }

  const wireTargets = [podium, floor, roof, core, glassFront];
  wireTargets.forEach((mesh) => {
    const edges = new THREE.EdgesGeometry(mesh.geometry);
    const line = new THREE.LineSegments(
      edges,
      new THREE.LineBasicMaterial({ color: 0xe0b56a, transparent: true, opacity: 0.7 })
    );
    line.position.copy(mesh.position);
    line.rotation.copy(mesh.rotation);
    scene.add(line);
  });

  scene.add(new THREE.AmbientLight(0x6d7686, 0.12));
  scene.add(new THREE.HemisphereLight(0x6f8198, 0x120e0a, 0.28));

  const key = new THREE.DirectionalLight(0xfff1d6, 2.8);
  key.position.set(-6.5, 10.5, 6.2);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.near = 1;
  key.shadow.camera.far = 36;
  key.shadow.camera.left = -14;
  key.shadow.camera.right = 14;
  key.shadow.camera.top = 14;
  key.shadow.camera.bottom = -14;
  key.shadow.bias = -0.00035;
  key.shadow.radius = 4;
  scene.add(key);

  const rim = new THREE.DirectionalLight(0xe0a85c, 1.55);
  rim.position.set(8, 4.5, -6);
  scene.add(rim);

  const fill = new THREE.PointLight(0x7f93b0, 4.5, 28, 2);
  fill.position.set(-4, 3.2, 6);
  scene.add(fill);

  const interiorLight = new THREE.PointLight(0xffc27a, 14, 10, 2);
  interiorLight.position.set(0.4, 1.8, 0.2);
  scene.add(interiorLight);

  const cursorLight = new THREE.PointLight(0xffc27a, 26, 24, 2);
  cursorLight.position.set(2.4, 4.2, 4.5);
  cursorLight.castShadow = true;
  cursorLight.shadow.mapSize.set(1024, 1024);
  cursorLight.shadow.bias = -0.0004;
  scene.add(cursorLight);

  const spot = new THREE.SpotLight(0xffe2b0, 42, 34, Math.PI / 6.4, 0.42, 1.3);
  spot.position.set(-2, 11, 4);
  spot.castShadow = true;
  spot.shadow.mapSize.set(1024, 1024);
  spot.target.position.set(0, 1.2, 0);
  scene.add(spot);
  scene.add(spot.target);

  const volumeCone = makeVolumeCone(0xe8b86d, 0.11);
  volumeCone.position.set(-1.2, 6.4, 2.2);
  volumeCone.rotation.x = Math.PI;
  scene.add(volumeCone);

  const rimCone = makeVolumeCone(0xc4a46a, 0.07);
  rimCone.position.set(3.4, 5.6, -1.4);
  rimCone.rotation.x = Math.PI * 0.92;
  scene.add(rimCone);

  const pointer = { x: 0.62, y: 0.38 };
  const target = { x: 0.62, y: 0.38 };
  let frame = 0;
  let running = true;
  const clock = new THREE.Clock();

  const resize = () => {
    const parent = canvas.parentElement;
    const width = parent ? parent.clientWidth : canvas.clientWidth;
    const height = parent ? parent.clientHeight : canvas.clientHeight;
    if (!width || !height) return;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  };

  const setPointer = (nx, ny) => {
    target.x = nx;
    target.y = ny;
  };

  const renderFrame = () => {
    if (!running) return;
    frame = requestAnimationFrame(renderFrame);
    const t = clock.getElapsedTime();
    pointer.x += (target.x - pointer.x) * 0.06;
    pointer.y += (target.y - pointer.y) * 0.06;

    const px = (pointer.x - 0.5) * 2;
    const py = (pointer.y - 0.5) * 2;

    key.position.x = -6.2 + px * 5.4;
    key.position.z = 6.4 - py * 3.2;
    rim.position.x = 7.4 - px * 3.5;
    cursorLight.position.set(px * 5.2, 3.6 + (1 - pointer.y) * 2.2, 3.8 - py * 2.4);
    spot.position.set(px * 4.2, 10.4, 3.2 - py * 2.5);
    spot.target.position.set(px * 1.4, 1.1, -py * 0.8);
    volumeCone.position.set(px * 2.4, 6.2, 1.8 - py * 1.4);
    volumeCone.rotation.z = px * 0.18;
    volumeCone.rotation.x = Math.PI + py * 0.12;
    rimCone.position.set(3.2 - px * 1.4, 5.4, -1.2 + py * 0.8);

    if (!reducedMotion) {
      camera.position.x = 9.6 + Math.sin(t * 0.12) * 0.28 + px * 0.45;
      camera.position.y = 3.9 + Math.cos(t * 0.1) * 0.1 - py * 0.18;
      camera.lookAt(px * 0.25, 1.85, 0);
    } else {
      camera.position.set(9.6, 3.9, 11.6);
      camera.lookAt(0, 1.85, 0);
    }

    renderer.render(scene, camera);
  };

  resize();
  renderFrame();

  const onResize = () => resize();
  window.addEventListener("resize", onResize);

  return {
    setPointer,
    resize,
    dispose() {
      running = false;
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      concreteMap.dispose();
      renderer.dispose();
    },
  };
}
