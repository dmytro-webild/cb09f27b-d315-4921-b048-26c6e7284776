import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export default function VinanzaEmblemHeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    // Scene & Camera setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0, 10);

    // Environment map with PMREMGenerator & RoomEnvironment
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    pmremGenerator.compileEquirectangularShader();
    const room = new RoomEnvironment();
    const envTexture = pmremGenerator.fromScene(room).texture;
    scene.environment = envTexture;
    room.dispose();
    pmremGenerator.dispose();

    // Material setup: Glossy Metallic Gold MeshPhysicalMaterial
    const goldMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#e8c35a"),
      metalness: 1,
      roughness: 0.12,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
      envMapIntensity: 1.6,
    });

    // Extrude settings with crisp bevel
    const extrudeSettings: THREE.ExtrudeGeometryOptions = {
      depth: 6,
      bevelEnabled: true,
      bevelThickness: 0.6,
      bevelSize: 0.5,
      bevelSegments: 6,
    };

    // Polygons from exact specification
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

    const group = new THREE.Group();

    const geometries = polygons.map((pts) => {
      const shape = new THREE.Shape();
      pts.forEach(([x, y], i) => {
        // Flip y so tip points up, center around origin (width 100, height 93.64)
        const xCent = x - 50;
        const yCent = 93.64 - y - 46.82;
        if (i === 0) shape.moveTo(xCent, yCent);
        else shape.lineTo(xCent, yCent);
      });
      shape.closePath();
      const geo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
      // Center depth offset so z rotates around center
      geo.center();
      const mesh = new THREE.Mesh(geo, goldMaterial);
      group.add(mesh);
      return geo;
    });

    scene.add(group);

    // Lighting setup
    // 1. Warm Key Light
    const keyLight = new THREE.DirectionalLight(0xfffaed, 3.2);
    keyLight.position.set(6, 8, 10);
    scene.add(keyLight);

    // 2. Cool Rim Light (behind-left)
    const rimLight = new THREE.DirectionalLight(0xd0e0ff, 2.8);
    rimLight.position.set(-8, 6, -6);
    scene.add(rimLight);

    // 3. Moving Point Light for specular glint sweep
    const glintLight = new THREE.PointLight(0xffffff, 5.0, 30);
    scene.add(glintLight);

    // 4. Soft Ambient Fill
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    // Layout positioning based on viewport aspect ratio
    const updateLayout = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      if (width === 0 || height === 0) return;

      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      // Adjust scale and position based on screen width
      if (width >= 1024) {
        group.scale.setScalar(0.045);
        group.position.set(2.4, 0.1, 0);
      } else if (width >= 768) {
        group.scale.setScalar(0.038);
        group.position.set(1.6, 0.1, 0);
      } else {
        group.scale.setScalar(0.032);
        group.position.set(0, 1.2, 0);
      }
    };

    const resizeObserver = new ResizeObserver(updateLayout);
    resizeObserver.observe(container);
    updateLayout();

    // Animation Loop
    let animId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Constant slow Y rotation
      group.rotation.y = elapsed * 0.45;

      // Subtle float motion
      const width = container.clientWidth;
      const baseY = width >= 768 ? 0.1 : 1.2;
      group.position.y = baseY + Math.sin(elapsed * 1.2) * 0.12;

      // Orbiting glint light sweeping across gold surfaces
      glintLight.position.x = Math.sin(elapsed * 1.8) * 8 + 2;
      glintLight.position.y = Math.cos(elapsed * 1.2) * 4 + 2;
      glintLight.position.z = Math.cos(elapsed * 1.8) * 6 + 5;

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      geometries.forEach((g) => g.dispose());
      goldMaterial.dispose();
      envTexture.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none z-0 overflow-hidden"
    >
      <canvas
        ref={canvasRef}
        className="block size-full"
        style={{ filter: "drop-shadow(0 0 35px rgba(212, 175, 55, 0.22))" }}
      />
    </div>
  );
}
