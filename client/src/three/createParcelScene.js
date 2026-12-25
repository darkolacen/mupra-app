import * as THREE from "three";

function heightAt(x, z) {
  return (
    Math.sin(x * 0.34) * 0.42 +
    Math.cos(z * 0.29) * 0.36 +
    Math.sin((x + z) * 0.17) * 0.2 +
    Math.cos(x * 0.11 - z * 0.15) * 0.16
  );
}

function makeTerrainTexture() {
  const size = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#d7e4c8";
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 1800; i += 1) {
    ctx.fillStyle = `rgba(${150 + Math.random() * 40}, ${176 + Math.random() * 30}, ${120 + Math.random() * 24}, 0.08)`;
    ctx.fillRect(Math.random() * size, Math.random() * size, 2, 2);
  }

  ctx.strokeStyle = "rgba(92, 112, 78, 0.28)";
  ctx.lineWidth = 1.2;
  for (let level = 0; level < 14; level += 1) {
    ctx.beginPath();
    const radius = 70 + level * 32;
    for (let a = 0; a <= Math.PI * 2 + 0.05; a += 0.08) {
      const wobble = Math.sin(a * 3 + level) * 18 + Math.cos(a * 5 - level) * 10;
      const x = size / 2 + Math.cos(a) * (radius + wobble);
      const y = size / 2 + Math.sin(a) * (radius * 0.82 + wobble * 0.6);
      if (a === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function parcelPoints() {
  return [
    [-3.4, -2.5],
    [3.5, -2.15],
    [3.9, 2.15],
    [-2.7, 2.75],
  ];
}

function insetPolygon(points, amount) {
  const cx = points.reduce((sum, p) => sum + p[0], 0) / points.length;
  const cz = points.reduce((sum, p) => sum + p[1], 0) / points.length;
  return points.map(([x, z]) => {
    const dx = x - cx;
    const dz = z - cz;
    const len = Math.hypot(dx, dz) || 1;
    return [x - (dx / len) * amount, z - (dz / len) * amount];
  });
}

function lineFromPolygon(points, yLift, material) {
  const positions = [];
  points.forEach(([x, z], index) => {
    const next = points[(index + 1) % points.length];
    positions.push(x, heightAt(x, z) + yLift, z);
    positions.push(next[0], heightAt(next[0], next[1]) + yLift, next[1]);
  });
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  return new THREE.LineSegments(geometry, material);
}

function makePin(color) {
  const group = new THREE.Group();
  const stem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.035, 0.035, 0.55, 10),
    new THREE.MeshStandardMaterial({ color: 0x4b5563, roughness: 0.5, metalness: 0.1 })
  );
  stem.position.y = 0.28;
  stem.castShadow = true;
  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.13, 16, 16),
    new THREE.MeshStandardMaterial({ color, roughness: 0.38, metalness: 0.08 })
  );
  head.position.y = 0.6;
  head.castShadow = true;
  group.add(stem, head);
  group.userData.head = head;
  return group;
}

export function detectWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

export function createParcelScene(canvas, { reducedMotion = false } = {}) {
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
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(0xf4f1ea, 1);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xf4f1ea);

  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 60);
  camera.position.set(7.4, 6.2, 8.6);
  camera.lookAt(0, 0.3, 0);

  const terrainMap = makeTerrainTexture();
  const terrainGeo = new THREE.PlaneGeometry(14, 14, 72, 72);
  terrainGeo.rotateX(-Math.PI / 2);
  const pos = terrainGeo.attributes.position;
  for (let i = 0; i < pos.count; i += 1) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    pos.setY(i, heightAt(x, z));
  }
  terrainGeo.computeVertexNormals();

  const terrain = new THREE.Mesh(
    terrainGeo,
    new THREE.MeshStandardMaterial({
      map: terrainMap,
      color: 0xe7f0dc,
      roughness: 0.92,
      metalness: 0.02,
    })
  );
  terrain.receiveShadow = true;
  scene.add(terrain);

  const parcel = parcelPoints();
  const boundaryPoints = parcel.map(
    ([x, z]) => new THREE.Vector3(x, heightAt(x, z) + 0.07, z)
  );
  boundaryPoints.push(boundaryPoints[0].clone());
  const boundaryCurve = new THREE.CatmullRomCurve3(boundaryPoints, true, "catmullrom", 0.02);
  const boundary = new THREE.Mesh(
    new THREE.TubeGeometry(boundaryCurve, 80, 0.045, 8, true),
    new THREE.MeshStandardMaterial({ color: 0x1f7a4d, roughness: 0.45, metalness: 0.05 })
  );
  boundary.castShadow = true;
  scene.add(boundary);

  const setbackPoints = insetPolygon(parcel, 0.55);
  const setback = lineFromPolygon(
    setbackPoints,
    0.09,
    new THREE.LineDashedMaterial({
      color: 0x2f6a4a,
      dashSize: 0.22,
      gapSize: 0.14,
    })
  );
  setback.computeLineDistances();
  scene.add(setback);

  parcel.forEach(([x, z]) => {
    const stake = new THREE.Mesh(
      new THREE.CylinderGeometry(0.045, 0.045, 0.28, 8),
      new THREE.MeshStandardMaterial({ color: 0xf8faf7, roughness: 0.45 })
    );
    stake.position.set(x, heightAt(x, z) + 0.14, z);
    stake.castShadow = true;
    scene.add(stake);
  });

  const milestones = [
    { label: "IZP", x: -1.6, z: -0.8 },
    { label: "DGD", x: 0.2, z: -1.3 },
    { label: "Mnenja", x: 1.5, z: 0.3 },
    { label: "GD", x: -0.4, z: 1.4 },
  ].map((item, index) => {
    const pin = makePin(0xd4a017);
    pin.position.set(item.x, heightAt(item.x, item.z), item.z);
    pin.userData.delay = index * 1.4;
    scene.add(pin);
    return pin;
  });

  scene.add(new THREE.HemisphereLight(0xf7fbff, 0xc9d4b8, 0.95));
  const sun = new THREE.DirectionalLight(0xfff6e8, 1.15);
  sun.position.set(-5.5, 9.5, 4.2);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 28;
  sun.shadow.camera.left = -10;
  sun.shadow.camera.right = 10;
  sun.shadow.camera.top = 10;
  sun.shadow.camera.bottom = -10;
  sun.shadow.bias = -0.0004;
  sun.shadow.radius = 2.5;
  scene.add(sun);

  const fill = new THREE.DirectionalLight(0xe8eef5, 0.28);
  fill.position.set(6, 4, -3);
  scene.add(fill);

  const pointer = { x: 0.58, y: 0.42 };
  const target = { x: 0.58, y: 0.42 };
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
    pointer.x += (target.x - pointer.x) * 0.05;
    pointer.y += (target.y - pointer.y) * 0.05;
    const px = (pointer.x - 0.5) * 2;
    const py = (pointer.y - 0.5) * 2;

    milestones.forEach((pin) => {
      const cycle = reducedMotion ? 8 : (t + pin.userData.delay) % 8;
      const approved = cycle > 4.2;
      pin.userData.head.material.color.set(approved ? 0x1f7a4d : 0xd4a017);
    });

    if (!reducedMotion) {
      camera.position.x = 7.4 + Math.sin(t * 0.12) * 0.28 + px * 0.55;
      camera.position.y = 6.2 - py * 0.28;
      camera.position.z = 8.6 + Math.cos(t * 0.1) * 0.18;
      camera.lookAt(px * 0.2, 0.25, 0);
    } else {
      camera.position.set(7.4, 6.2, 8.6);
      camera.lookAt(0, 0.3, 0);
    }

    renderer.render(scene, camera);
  };

  resize();
  requestAnimationFrame(resize);
  renderFrame();
  window.addEventListener("resize", resize);
  const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => resize()) : null;
  if (observer && canvas.parentElement) observer.observe(canvas.parentElement);

  return {
    setPointer,
    resize,
    dispose() {
      running = false;
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      if (observer) observer.disconnect();
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      terrainMap.dispose();
      renderer.dispose();
    },
  };
}
