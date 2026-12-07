import { useMemo } from "react";
import * as THREE from "three";

export default function VinanzaEmblemModel() {
  const { geometries, goldMaterial } = useMemo(() => {
    const goldMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#d4af37"),
      metalness: 0.98,
      roughness: 0.2,
    });

    const extrudeSettings: THREE.ExtrudeGeometryOptions = {
      depth: 0.3,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.03,
      bevelSegments: 3,
    };

    const polygons: [number, number][][] = [
      // CENTER BAR: [50,0], [57.25,9.33], [57.25,93.64], [42.75,93.64], [42.75,9.33]
      [[50, 0], [57.25, 9.33], [57.25, 93.64], [42.75, 93.64], [42.75, 9.33]],
      // LEFT BAR: [39.44,13.37], [39.44,93.64], [26.46,93.64], [26.46,29.84]
      [[39.44, 13.37], [39.44, 93.64], [26.46, 93.64], [26.46, 29.84]],
      // RIGHT BAR: [60.31,13.44], [73.54,30.13], [73.54,93.64], [60.31,93.64]
      [[60.31, 13.44], [73.54, 30.13], [73.54, 93.64], [60.31, 93.64]],
      // LEFT OUTLINE: [23.41,33.52], [0,63.74], [22.65,93.64], [50,93.64], [50,89.82], [24.04,89.82], [4.29,63.80], [23.41,39.12]
      [[23.41, 33.52], [0, 63.74], [22.65, 93.64], [50, 93.64], [50, 89.82], [24.04, 89.82], [4.29, 63.80], [23.41, 39.12]],
      // RIGHT OUTLINE: [76.59,33.52], [100,63.74], [77.35,93.64], [50,93.64], [50,89.82], [75.96,89.82], [95.71,63.80], [76.59,39.12]
      [[76.59, 33.52], [100, 63.74], [77.35, 93.64], [50, 93.64], [50, 89.82], [75.96, 89.82], [95.71, 63.80], [76.59, 39.12]],
    ];

    const geometries = polygons.map((pts) => {
      const shape = new THREE.Shape();
      pts.forEach(([x, y], i) => {
        // Flip y (y' = 93.64 - y) so tip points up, and center around origin
        const xCent = (x - 50) * 0.05;
        const yCent = (93.64 - y - 46.82) * 0.05;
        if (i === 0) shape.moveTo(xCent, yCent);
        else shape.lineTo(xCent, yCent);
      });
      shape.closePath();
      return new THREE.ExtrudeGeometry(shape, extrudeSettings);
    });

    return { geometries, goldMaterial };
  }, []);

  return (
    <group name="vinanza-emblem" position={[0, 0, -0.15]}>
      {geometries.map((geo, i) => (
        <mesh key={i} geometry={geo} material={goldMaterial} />
      ))}
    </group>
  );
}
