import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function Background3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    const container = containerRef.current;
    const canvas = canvasRef.current;

    // 1. Setup Scene, Camera, and Renderer
    const scene = new THREE.Scene();
    
    // Add dark, tech atmospheric fog
    scene.fog = new THREE.FogExp2(0x030014, 0.015);

    const camera = new THREE.PerspectiveCamera(
      60,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 15;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);

    // 2. Add Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
    scene.add(ambientLight);

    const pointLightCyan = new THREE.PointLight(0x06b6d4, 2, 40);
    pointLightCyan.position.set(10, 10, 10);
    scene.add(pointLightCyan);

    const pointLightViolet = new THREE.PointLight(0x8b5cf6, 2, 40);
    pointLightViolet.position.set(-10, -10, 10);
    scene.add(pointLightViolet);

    // 3. Create Particle Starfield
    const particlesCount = 1500;
    const positions = new Float32Array(particlesCount * 3);
    const colors = new Float32Array(particlesCount * 3);

    const colorCyan = new THREE.Color('#06b6d4');
    const colorViolet = new THREE.Color('#8b5cf6');
    const colorWhite = new THREE.Color('#ffffff');

    for (let i = 0; i < particlesCount; i++) {
      // Create cluster positions (mainly packed near centre but extending outwards)
      const u = Math.random();
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = (u * 40) + 1; // pack particles in a 40 units sphere

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      // Color interpolation for a stunning universe effect
      const mixRatio = Math.random();
      let particleColor;
      if (mixRatio < 0.4) {
        particleColor = colorCyan;
      } else if (mixRatio < 0.8) {
        particleColor = colorViolet;
      } else {
        particleColor = colorWhite;
      }

      colors[i * 3] = particleColor.r;
      colors[i * 3 + 1] = particleColor.g;
      colors[i * 3 + 2] = particleColor.b;
    }

    const particlesGeometry = new THREE.BufferGeometry();
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Custom glowing particle texture (circular soft-faded points)
    const pCanvas = document.createElement('canvas');
    pCanvas.width = 16;
    pCanvas.height = 16;
    const ctx = pCanvas.getContext('2d');
    if (ctx) {
      const gradient = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
      gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
      gradient.addColorStop(0.3, 'rgba(255, 255, 255, 0.8)');
      gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 16, 16);
    }
    const particleTexture = new THREE.CanvasTexture(pCanvas);

    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.12,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      map: particleTexture,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const starfield = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(starfield);

    // 4. Create Main Floating Tech Object (Torus Knot with glowing wireframe)
    const torusGeometry = new THREE.TorusKnotGeometry(2.5, 0.6, 120, 16);
    const torusMaterial = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      wireframe: true,
      transparent: true,
      opacity: 0.2
    });
    const mainMesh = new THREE.Mesh(torusGeometry, torusMaterial);
    scene.add(mainMesh);

    // Add a secondary solid glass mesh inside to capture light reflections
    const innerGeometry = new THREE.IcosahedronGeometry(1.8, 1);
    const innerMaterial = new THREE.MeshPhongMaterial({
      color: 0x06b6d4,
      transparent: true,
      opacity: 0.15,
      shininess: 100,
      flatShading: true,
      wireframe: true
    });
    const innerMesh = new THREE.Mesh(innerGeometry, innerMaterial);
    mainMesh.add(innerMesh);

    // 5. Ambient Orbiting Interactive Rings
    const ringGeometry = new THREE.RingGeometry(4.5, 4.6, 64);
    const ringMaterial = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.3,
      wireframe: true
    });
    const rings: THREE.Mesh[] = [];
    for (let r = 0; r < 2; r++) {
      const ring = new THREE.Mesh(ringGeometry, ringMaterial);
      ring.rotation.x = Math.random() * Math.PI;
      ring.rotation.y = Math.random() * Math.PI;
      scene.add(ring);
      rings.push(ring);
    }

    // Interactive mouse trackers
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    let currentScroll = 0;
    let targetScroll = 0;

    const handleMouseMove = (event: MouseEvent) => {
      // Normalize mouse positions to range [-1, 1]
      targetX = (event.clientX / window.innerWidth) * 2 - 1;
      targetY = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    const handleScroll = () => {
      // Track scroll level
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll > 0) {
        targetScroll = window.scrollY / maxScroll;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Handle container resizing
    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        const { width, height } = entry.contentRect;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
      }
    });
    resizeObserver.observe(container);

    // 6. Animation Loop
    const clock = new THREE.Clock();
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse interpolation (Lerp)
      mouseX += (targetX - mouseX) * 0.05;
      mouseY += (targetY - mouseY) * 0.05;

      // Smooth scroll interpolation (Lerp)
      currentScroll += (targetScroll - currentScroll) * 0.08;

      // Base rotations
      starfield.rotation.y = elapsedTime * 0.04;
      starfield.rotation.x = elapsedTime * 0.02;

      // Float main mesh and rotate
      mainMesh.rotation.y = elapsedTime * 0.15 + mouseX * 0.4;
      mainMesh.rotation.x = elapsedTime * 0.1 + mouseY * 0.4;
      mainMesh.position.y = Math.sin(elapsedTime * 1.5) * 0.4;

      // Scroll reactions: shift mesh and camera
      mainMesh.position.z = currentScroll * -8; // moves away as we scroll down
      mainMesh.position.x = Math.sin(currentScroll * Math.PI) * 4; // drift side to side on scroll
      
      innerMesh.rotation.y = -elapsedTime * 0.3;
      innerMesh.rotation.z = elapsedTime * 0.2;

      // Rotate orbiting rings at different speeds
      rings.forEach((ring, index) => {
        const speed = (index + 1) * 0.05;
        ring.rotation.z += speed * 0.03;
        ring.rotation.x += speed * 0.01;
        
        // Dynamic positioning from scroll
        ring.position.y = Math.sin(elapsedTime * 0.5 + index) * 0.2;
      });

      // Drifting camera base on mouse hover
      camera.position.x += (mouseX * 3 - camera.position.x) * 0.05;
      camera.position.y += (mouseY * 3 - camera.position.y) * 0.05;
      camera.lookAt(new THREE.Vector3(0, 0, 0));

      renderer.render(scene, camera);
    };

    animate();

    // 7. Cleanup on Unmount
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      resizeObserver.disconnect();

      // Recurse and dispose geometry & material webGL bindings
      particlesGeometry.dispose();
      particlesMaterial.dispose();
      torusGeometry.dispose();
      torusMaterial.dispose();
      innerGeometry.dispose();
      innerMaterial.dispose();
      ringGeometry.dispose();
      ringMaterial.dispose();
      particleTexture.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      id="3d-canvas-container"
      className="fixed inset-0 w-full h-full pointer-events-none -z-10 bg-[#030014] overflow-hidden"
    >
      <canvas ref={canvasRef} className="block w-full h-full opacity-60 md:opacity-85" />
    </div>
  );
}
