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
      new THREE.MeshBasicMaterial({ color: 0x64748b, wireframe: true, transparent: true, opacity: 0.5 })
    );
    shape.position.z = -2;
    scene.add(shape);

    const mouse = { x: 0, y: 0 };
    const move = (e) => {
      mouse.x = e.clientX / window.innerWidth - 0.5;
      mouse.y = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", move);

    const resize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", resize);

    renderer.setAnimationLoop(() => {
      // shape aaram se pointer ki taraf ghoomti hai
      shape.rotation.y += (mouse.x * 4 - shape.rotation.y) * 0.05;
      shape.rotation.x += (mouse.y * 4 - shape.rotation.x) * 0.05;
      renderer.render(scene, camera);
    });

    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("resize", resize);
      renderer.setAnimationLoop(null);
      renderer.domElement.remove();
      renderer.dispose();
    };
  }, []);

  return (
    <main>
      <div ref={box} style={{ position: "fixed", inset: 0, zIndex: -1 }} />
      <h1>Hi, I'm Irfan</h1>
      <p>Welcome to my website</p>
    </main>
  );
}