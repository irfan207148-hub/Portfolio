import { useEffect, useRef } from "react";
import * as THREE from "three";

// glow wali tasveer banata hai
function makeGlow(color, size) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext("2d");
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, color);
  g.addColorStop(0.25, color + "aa");
  g.addColorStop(1, color + "00");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);

  const glow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: new THREE.CanvasTexture(canvas),
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  glow.scale.set(size, size, 1);
  return glow;
}

// taare banata hai
function makeStars(count, size, color) {
  const points = new Float32Array(count * 3);
  for (let i = 0; i < count * 3; i += 3) {
    points[i] = (Math.random() - 0.5) * 80;
    points[i + 1] = (Math.random() - 0.5) * 80;
    points[i + 2] = -Math.random() * 80;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(points, 3));
  return new THREE.Points(geometry, new THREE.PointsMaterial({ color, size }));
}

export default function App() {
  const box = useRef(null);

  useEffect(() => {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 6;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    box.current.appendChild(renderer.domElement);

    const stars = [makeStars(2500, 0.08, 0xffffff), makeStars(400, 0.18, 0x93c5fd)];
    scene.add(...stars);

    const atom = new THREE.Group();
    atom.position.z = -1;
    scene.add(atom);

    const nucleus = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.45, 1),
      new THREE.MeshBasicMaterial({ color: 0xc4b5fd, wireframe: true })
    );
    atom.add(nucleus, makeGlow("#8b5cf6", 2));

    const tilts = [
      [1.2, 0, 0],
      [1.2, 1.05, 0.5],
      [1.2, -1.05, -0.5],
    ];

    const electrons = tilts.map(([x, y, z]) => {
      const orbit = new THREE.Group();
      orbit.rotation.set(x, y, z);

      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(2.3, 0.012, 8, 120),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.5 })
      );
      const electron = new THREE.Mesh(
        new THREE.SphereGeometry(0.09, 24, 24),
        new THREE.MeshBasicMaterial({ color: 0xe0f2fe })
      );
      electron.add(makeGlow("#38bdf8", 0.8));

      orbit.add(ring, electron);
      atom.add(orbit);
      return electron;
    });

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

    renderer.setAnimationLoop((time) => {
      // taare aap ki taraf aate hain
      stars.forEach((layer) => {
        const p = layer.geometry.attributes.position;
        for (let i = 0; i < p.count; i++) {
          let z = p.getZ(i) + 0.05;
          if (z > 6) z = -80;
          p.setZ(i, z);
        }
        p.needsUpdate = true;
      });

      nucleus.rotation.y += 0.01;
      electrons.forEach((electron, i) => {
        const angle = time * 0.002 + i * 2;
        electron.position.set(Math.cos(angle) * 2.3, Math.sin(angle) * 2.3, 0);
      });
      atom.rotation.y = time * 0.0003 + mouse.x * 2;
      atom.rotation.x = mouse.y * 2;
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
      <p>Welcome to my 3D portfolio</p>
    </main>
  );
}