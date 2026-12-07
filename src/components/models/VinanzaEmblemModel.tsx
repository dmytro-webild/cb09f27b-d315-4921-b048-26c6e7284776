import { useMemo } from "react";
import * as THREE from "three";
import { extrudeProfile } from "@/components/kit/codeModel";

export default function VinanzaEmblemModel() {
  const { frameGeo, leftBarGeo, centerBarGeo, rightBarGeo, goldMaterial } = useMemo(() => {
    // Metallic Gold Material
    const goldMaterial = new THREE.MeshPhysicalMaterial({
      name: "paint",
      color: new THREE.Color("#d4af37"),
      metalness: 0.95,
      roughness: 0.22,
      clearcoat: 0.6,
      clearcoatRoughness: 0.1,
      reflectivity: 0.9,
    });

    const depth = 0.45;
    const bevel = 0.05;

    // 1. Open Hexagon Frame Profile
    const frameShape = new THREE.Shape();
    // Outer boundary of open hexagon
    frameShape.moveTo(-1.6, 1.3);
    frameShape.lineTo(-2.6, -0.2);
    frameShape.lineTo(-1.6, -2.5);
    frameShape.lineTo(1.6, -2.5);
    frameShape.lineTo(2.6, -0.2);
    frameShape.lineTo(1.6, 1.3);

    // Inner boundary of open hexagon (thickness = 0.22)
    frameShape.lineTo(1.4, 1.15);
    frameShape.lineTo(2.36, -0.2);
    frameShape.lineTo(1.43, -2.28);
    frameShape.lineTo(-1.43, -2.28);
    frameShape.lineTo(-2.36, -0.2);
    frameShape.lineTo(-1.4, 1.15);
    frameShape.closePath();

    const frameGeo = extrudeProfile(frameShape, depth, bevel);

    // 2. Left Bar Shape
    const leftBarShape = new THREE.Shape();
    leftBarShape.moveTo(-1.45, -2.4);
    leftBarShape.lineTo(-0.55, -2.4);
    leftBarShape.lineTo(-0.55, 1.1);
    leftBarShape.lineTo(-1.45, 0.45);
    leftBarShape.closePath();

    const leftBarGeo = extrudeProfile(leftBarShape, depth, bevel);

    // 3. Center Bar Shape (Tallest with pointed chevron apex)
    const centerBarShape = new THREE.Shape();
    centerBarShape.moveTo(-0.4, -2.4);
    centerBarShape.lineTo(0.4, -2.4);
    centerBarShape.lineTo(0.4, 2.1);
    centerBarShape.lineTo(0, 2.65);
    centerBarShape.lineTo(-0.4, 2.1);
    centerBarShape.closePath();

    const centerBarGeo = extrudeProfile(centerBarShape, depth, bevel);

    // 4. Right Bar Shape
    const rightBarShape = new THREE.Shape();
    rightBarShape.moveTo(0.55, -2.4);
    rightBarShape.lineTo(1.45, -2.4);
    rightBarShape.lineTo(1.45, 0.45);
    rightBarShape.lineTo(0.55, 1.1);
    rightBarShape.closePath();

    const rightBarGeo = extrudeProfile(rightBarShape, depth, bevel);

    return { frameGeo, leftBarGeo, centerBarGeo, rightBarGeo, goldMaterial };
  }, []);

  return (
    <group name="vinanza-emblem">
      <mesh geometry={frameGeo} material={goldMaterial} />
      <mesh geometry={leftBarGeo} material={goldMaterial} />
      <mesh geometry={centerBarGeo} material={goldMaterial} />
      <mesh geometry={rightBarGeo} material={goldMaterial} />
    </group>
  );
}
