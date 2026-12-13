import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function App() {
  const box = useRef(null);

  useEffect(() => {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    box.current.appendChild(renderer.domElement);

    const shape = new THREE.Mesh(
      new THREE.TorusKnotGeometry(1.3, 0.4, 120, 16),
      new THREE.MeshBasicMaterial({ color: 0x8b5cf6, wireframe: true })
    );
    scene.add(shape);

    renderer.setAnimationLoop(() => {
      shape.rotation.x += 0.005;
      shape.rotation.y += 0.008;
      renderer.render(scene, camera);
    });

    return () => {
      renderer.setAnimationLoop(null);
      renderer.domElement.remove();
      renderer.dispose();
    };
  }, []);

  return (
    <main>
      <div ref={box} style={{ position: "fixed", inset: 0, zIndex: -1 }} />
      <h1>Hi, I'm Irfan</h1>
      <p>Welcome to my 3D portfolio</p>
    </main>
  );
}