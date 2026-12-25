import * as THREE from "three";

export function detectWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl") || canvas.getContext("experimental-webgl"));
  } catch {
    return false;
  }
}

function rectLine(width, depth, color, y = 0.06) {
  const points = [
    new THREE.Vector3(-width / 2, y, -depth / 2),
    new THREE.Vector3(width / 2, y, -depth / 2),
    new THREE.Vector3(width / 2, y, depth / 2),
    new THREE.Vector3(-width / 2, y, depth / 2),
    new THREE.Vector3(-width / 2, y, -depth / 2),
  ];
  const geometry = new THREE.BufferGeometry().setFromPoints(points);
  const material = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 1 });
  return new THREE.Line(geometry, material);
}

function parcelPlane(width, depth, color, x, z, y = 0.02) {
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(width, depth),
    new THREE.MeshStandardMaterial({ color, roughness: 0.92, metalness: 0 })
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(x, y, z);
  mesh.receiveShadow = true;
  return mesh;
}

export function createJourneyScene(canvas, { reducedMotion = false } = {}) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(0xf3eee3, 1);

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0xf3eee3, 16, 34);

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 80);
  camera.position.set(6.1, 4.9, 6.8);
  camera.lookAt(0, 0.55, 0);

  scene.add(new THREE.HemisphereLight(0xfff7ea, 0xc5d2c4, 1.05));
  scene.add(new THREE.AmbientLight(0xfff8ee, 0.28));

  const sun = new THREE.DirectionalLight(0xfff1d2, 1.45);
  sun.position.set(-6.4, 8.8, 4.2);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 28;
  sun.shadow.camera.left = -10;
  sun.shadow.camera.right = 10;
  sun.shadow.camera.top = 10;
  sun.shadow.camera.bottom = -10;
  sun.shadow.bias = -0.0007;
  sun.shadow.radius = 2.4;
  scene.add(sun);

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(42, 42),
    new THREE.MeshStandardMaterial({ color: 0xe6eee2, roughness: 0.96 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const grid = new THREE.GridHelper(26, 26, 0xb7c4b2, 0xd4ddd0);
  grid.position.y = 0.012;
  scene.add(grid);

  scene.add(parcelPlane(4.4, 3.5, 0xd9e4d3, -5.3, 0.35));
  scene.add(parcelPlane(3.7, 4.1, 0xd2dfcc, 5.15, -0.55));
  scene.add(parcelPlane(5.6, 2.7, 0xe0e8da, 0.15, -4.7));
  scene.add(parcelPlane(6.4, 5.2, 0xb7d0a8, 0, 0, 0.03));

  const boundary = rectLine(6.4, 5.2, 0x1f6b45, 0.055);
  scene.add(boundary);

  const stakes = new THREE.Group();
  const stakeMaterial = new THREE.MeshStandardMaterial({ color: 0xc4922a, roughness: 0.55 });
  const flagMaterial = new THREE.MeshStandardMaterial({
    color: 0xc46a45,
    roughness: 0.48,
    side: THREE.DoubleSide,
  });
  [
    [-3.2, -2.6],
    [3.2, -2.6],
    [3.2, 2.6],
    [-3.2, 2.6],
  ].forEach(([x, z]) => {
    const stake = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 1.15, 10), stakeMaterial);
    stake.position.set(x, 0.58, z);
    stake.castShadow = true;
    const flag = new THREE.Mesh(new THREE.PlaneGeometry(0.38, 0.2), flagMaterial);
    flag.position.set(x + 0.22, 1.02, z);
    stakes.add(stake, flag);
  });
  scene.add(stakes);

  const setback = rectLine(4.55, 3.45, 0xc46a45, 0.07);
  setback.material.opacity = 0;
  scene.add(setback);

  const envelope = new THREE.Mesh(
    new THREE.BoxGeometry(4.35, 2.55, 3.25),
    new THREE.MeshStandardMaterial({
      color: 0x1f6b45,
      transparent: true,
      opacity: 0,
      roughness: 0.35,
      depthWrite: false,
    })
  );
  envelope.position.y = 1.28;
  scene.add(envelope);

  const envelopeEdges = new THREE.LineSegments(
    new THREE.EdgesGeometry(envelope.geometry),
    new THREE.LineBasicMaterial({ color: 0x1f6b45, transparent: true, opacity: 0 })
  );
  envelope.add(envelopeEdges);

  const building = new THREE.Group();
  const wall = new THREE.MeshStandardMaterial({ color: 0xf7f4ee, roughness: 0.52 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x2b5640, roughness: 0.48 });
  const accent = new THREE.MeshStandardMaterial({ color: 0xc46a45, roughness: 0.5 });
  const glass = new THREE.MeshStandardMaterial({ color: 0xb7d0dc, roughness: 0.18, metalness: 0.08 });

  const body = new THREE.Mesh(new THREE.BoxGeometry(2.55, 1.68, 1.95), wall);
  body.position.y = 0.84;
  body.castShadow = true;
  body.receiveShadow = true;
  const wing = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.15, 1.55), wall);
  wing.position.set(1.55, 0.58, -0.1);
  wing.castShadow = true;
  wing.receiveShadow = true;
  const roof = new THREE.Mesh(new THREE.BoxGeometry(2.82, 0.15, 2.2), roofMat);
  roof.position.y = 1.76;
  roof.castShadow = true;
  const wingRoof = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.12, 1.72), roofMat);
  wingRoof.position.set(1.55, 1.22, -0.1);
  wingRoof.castShadow = true;
  const door = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.68, 0.05), accent);
  door.position.set(0, 0.34, 1.0);
  const windowA = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.4, 0.05), glass);
  windowA.position.set(-0.72, 1.04, 1.0);
  const windowB = windowA.clone();
  windowB.position.x = 0.72;
  const windowC = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.36, 0.42), glass);
  windowC.position.set(2.14, 0.72, 0.2);
  building.add(body, wing, roof, wingRoof, door, windowA, windowB, windowC);
  scene.add(building);

  let progress = 0;
  let frame = 0;
  const clock = new THREE.Clock();

  const resize = () => {
    const parent = canvas.parentElement;
    const width = Math.max(parent?.clientWidth || canvas.clientWidth || 1, 1);
    const height = Math.max(parent?.clientHeight || canvas.clientHeight || 1, 1);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };

  const setProgress = (value) => {
    progress = THREE.MathUtils.clamp(value, 0, 1);
  };

  const tick = () => {
    const time = clock.getElapsedTime();
    const idle = reducedMotion ? 0 : time;

    const stakesT = THREE.MathUtils.smoothstep(progress, 0.0, 0.18);
    const setbackT = THREE.MathUtils.smoothstep(progress, 0.16, 0.4);
    const envelopeT = THREE.MathUtils.smoothstep(progress, 0.32, 0.54);
    const buildingT = THREE.MathUtils.smoothstep(progress, 0.46, 0.74);
    const shadowT = THREE.MathUtils.smoothstep(progress, 0.58, 1);

    const stakeAppear = 0.35 + stakesT * 0.65;
    stakes.scale.setScalar(stakeAppear);
    stakes.position.y = (1 - stakesT) * -0.35;
    stakes.children.forEach((child, index) => {
      if (child.geometry?.type === "PlaneGeometry" && !reducedMotion) {
        child.rotation.y = Math.sin(idle * 1.4 + index) * 0.18;
      }
    });

    setback.material.opacity = setbackT;
    const setbackScale = 0.72 + setbackT * 0.28;
    setback.scale.set(setbackScale, 1, setbackScale);

    envelope.material.opacity = envelopeT * 0.16;
    envelopeEdges.material.opacity = envelopeT;
    envelope.visible = envelopeT > 0.01;

    const settle = 1 - (1 - buildingT) ** 3;
    building.visible = buildingT > 0.01;
    building.position.y = (1 - settle) * 2.35;
    building.scale.setScalar(0.88 + settle * 0.12);

    const sunAngle = THREE.MathUtils.lerp(-0.95, 1.05, shadowT) + Math.sin(idle * 0.22) * 0.05;
    sun.position.set(Math.sin(sunAngle) * 8.2, 7.4 + Math.cos(sunAngle) * 1.1, Math.cos(sunAngle) * 6.1);

    if (!reducedMotion) {
      camera.position.x = 6.1 + Math.sin(idle * 0.16) * 0.22;
      camera.position.y = 4.9 + Math.cos(idle * 0.13) * 0.08;
      camera.lookAt(0, 0.55, 0);
    }

    renderer.render(scene, camera);
    frame = window.requestAnimationFrame(tick);
  };

  const observer = new ResizeObserver(resize);
  if (canvas.parentElement) observer.observe(canvas.parentElement);
  resize();
  tick();

  return {
    setProgress,
    dispose() {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      renderer.dispose();
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
    },
  };
}
