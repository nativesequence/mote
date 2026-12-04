import * as THREE from 'three';

/**
 * Generates a procedural softbox studio PMREM environment texture so translucent glass,
 * amber moons, and opalescent porcelain reflect authentic warm studio light with zero external HDRIs.
 */
export function createStudioEnvironment(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color('#9a8981');

  // Overhead warm-champagne softbox
  const topBox = new THREE.Mesh(
    new THREE.PlaneGeometry(8, 8),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 2.22, 2.12), side: THREE.DoubleSide })
  );
  topBox.position.set(-1.5, 5.5, 2.0);
  topBox.lookAt(0, 1.2, 0);
  envScene.add(topBox);

  // Left cool-lavender studio fill strip
  const leftStrip = new THREE.Mesh(
    new THREE.PlaneGeometry(3.5, 7.0),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(1.45, 1.38, 1.72), side: THREE.DoubleSide })
  );
  leftStrip.position.set(-6.0, 2.2, 1.8);
  leftStrip.lookAt(0, 1.2, 0);
  envScene.add(leftStrip);

  // Right warm peach-gold rim light card
  const rightCard = new THREE.Mesh(
    new THREE.PlaneGeometry(4.0, 6.5),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(2.1, 1.62, 1.36), side: THREE.DoubleSide })
  );
  rightCard.position.set(5.8, 2.4, -0.5);
  rightCard.lookAt(0, 1.2, 0);
  envScene.add(rightCard);

  // Warm studio floor bounce card
  const floorBounce = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 14),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(0.95, 0.84, 0.78), side: THREE.DoubleSide })
  );
  floorBounce.position.set(0, -3.5, 0);
  floorBounce.rotation.x = -Math.PI * 0.5;
  envScene.add(floorBounce);

  const envRT = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  return envRT.texture;
}
