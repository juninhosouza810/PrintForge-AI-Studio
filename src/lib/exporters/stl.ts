import * as THREE from "three";

export function exportObjectToBinarySTL(root: THREE.Object3D): ArrayBuffer {
  const triangles: { a: THREE.Vector3; b: THREE.Vector3; c: THREE.Vector3; n: THREE.Vector3 }[] = [];
  root.updateMatrixWorld(true);

  root.traverse((child) => {
    if (!(child instanceof THREE.Mesh) || !child.geometry) return;
    const geom = child.geometry.clone();
    geom.applyMatrix4(child.matrixWorld);
    const pos = geom.attributes.position;
    if (!pos) return;

    const index = geom.index;
    const vA = new THREE.Vector3();
    const vB = new THREE.Vector3();
    const vC = new THREE.Vector3();
    const cb = new THREE.Vector3();
    const ab = new THREE.Vector3();

    const triCount = index ? index.count / 3 : pos.count / 3;
    for (let i = 0; i < triCount; i++) {
      const i0 = index ? index.getX(i * 3) : i * 3;
      const i1 = index ? index.getX(i * 3 + 1) : i * 3 + 1;
      const i2 = index ? index.getX(i * 3 + 2) : i * 3 + 2;

      vA.fromBufferAttribute(pos, i0);
      vB.fromBufferAttribute(pos, i1);
      vC.fromBufferAttribute(pos, i2);

      cb.subVectors(vC, vB);
      ab.subVectors(vA, vB);
      cb.cross(ab).normalize();

      triangles.push({ a: vA.clone(), b: vB.clone(), c: vC.clone(), n: cb.clone() });
    }
  });

  const bufferLength = 84 + triangles.length * 50;
  const arrayBuffer = new ArrayBuffer(bufferLength);
  const view = new DataView(arrayBuffer);

  view.setUint32(80, triangles.length, true);
  let offset = 84;
  for (const t of triangles) {
    view.setFloat32(offset, t.n.x, true); offset += 4;
    view.setFloat32(offset, t.n.y, true); offset += 4;
    view.setFloat32(offset, t.n.z, true); offset += 4;

    view.setFloat32(offset, t.a.x, true); offset += 4;
    view.setFloat32(offset, t.a.y, true); offset += 4;
    view.setFloat32(offset, t.a.z, true); offset += 4;

    view.setFloat32(offset, t.b.x, true); offset += 4;
    view.setFloat32(offset, t.b.y, true); offset += 4;
    view.setFloat32(offset, t.b.z, true); offset += 4;

    view.setFloat32(offset, t.c.x, true); offset += 4;
    view.setFloat32(offset, t.c.y, true); offset += 4;
    view.setFloat32(offset, t.c.z, true); offset += 4;

    view.setUint16(offset, 0, true); offset += 2;
  }

  return arrayBuffer;
}
