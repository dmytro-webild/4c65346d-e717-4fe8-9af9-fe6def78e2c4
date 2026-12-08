import * as THREE from "three";

/**
 * Creates a procedural 3D Magic Frisbee Ball object in Three.js, matching ref-1.jpg:
 * - Blue textured sphere body with panels/seams
 * - Top & bottom yellow suction buttons with bevels
 * - Metallic accents and studio-grade physical materials
 */
export const createMagicFrisbeeBall = (): THREE.Object3D => {
  const group = new THREE.Group();

  // Materials
  const blueMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color("#2563eb"),
    roughness: 0.32,
    metalness: 0.15,
    clearcoat: 0.45,
    clearcoatRoughness: 0.2,
    name: "paint",
  });

  const seamMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color("#1e3a8a"),
    roughness: 0.6,
    metalness: 0.2,
    name: "trim",
  });

  const yellowMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color("#eab308"),
    roughness: 0.35,
    metalness: 0.25,
    clearcoat: 0.3,
    clearcoatRoughness: 0.25,
    name: "button",
  });

  const rimMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#334155"),
    roughness: 0.5,
    metalness: 0.4,
    name: "rim",
  });

  // Base Sphere
  const radius = 1.8;
  const sphereGeom = new THREE.SphereGeometry(radius, 64, 64);
  const sphereMesh = new THREE.Mesh(sphereGeom, blueMat);
  group.add(sphereMesh);

  // Top & Bottom Suction/Transform Buttons
  [1, -1].forEach((dir) => {
    const buttonGroup = new THREE.Group();
    buttonGroup.position.y = dir * (radius * 0.88);
    if (dir === -1) buttonGroup.rotation.x = Math.PI;

    // Rim ring
    const rimGeom = new THREE.CylinderGeometry(0.55, 0.58, 0.15, 32);
    const rimMesh = new THREE.Mesh(rimGeom, rimMat);
    buttonGroup.add(rimMesh);

    // Yellow Button
    const btnGeom = new THREE.CylinderGeometry(0.48, 0.48, 0.18, 32);
    const btnMesh = new THREE.Mesh(btnGeom, yellowMat);
    btnMesh.position.y = 0.08;
    buttonGroup.add(btnMesh);

    // Inner cap bevel
    const capGeom = new THREE.CylinderGeometry(0.44, 0.48, 0.06, 32);
    const capMesh = new THREE.Mesh(capGeom, yellowMat);
    capMesh.position.y = 0.16;
    buttonGroup.add(capMesh);

    group.add(buttonGroup);
  });

  // Curved Seam Ribs wrapping around the sphere (matching soccer/frisbee panels)
  const seamCount = 6;
  for (let i = 0; i < seamCount; i++) {
    const angle = (i * Math.PI) / (seamCount / 2);
    const torusGeom = new THREE.TorusGeometry(radius * 0.99, 0.028, 16, 64);
    const torusMesh = new THREE.Mesh(torusGeom, seamMat);
    torusMesh.rotation.y = angle;
    torusMesh.rotation.x = Math.PI / 4;
    group.add(torusMesh);
  }

  // Horizontal equator groove
  const equatorGeom = new THREE.TorusGeometry(radius * 0.995, 0.03, 16, 64);
  const equatorMesh = new THREE.Mesh(equatorGeom, seamMat);
  equatorMesh.rotation.x = Math.PI / 2;
  group.add(equatorMesh);

  return group;
};
