import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useSeasonTheme } from '../context/ThemeContext';

export const Hero3DCanvas: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const { activeSeason, config } = useSeasonTheme();

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0.5, 5);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: !isMobile,
      powerPreference: 'high-performance'
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Group for mouse parallax
    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // 1. Lighting Setup (Warm editorial café lighting shifted dynamically by season)
    const rimLightHex = activeSeason === 'festive' ? 0xE6A15C : activeSeason === 'summer' ? 0xE59866 : 0xD4A373;
    const goldFillHex = activeSeason === 'festive' ? 0xF39C12 : activeSeason === 'summer' ? 0xF8C471 : 0xF4A261;

    const ambientLight = new THREE.AmbientLight(0xFFF6EE, 1.4);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xFFE4C4, 2.6);
    keyLight.position.set(4, 5, 4);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.bias = -0.001;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(rimLightHex, 1.9);
    rimLight.position.set(-4, -2, -3);
    scene.add(rimLight);

    const softGoldFill = new THREE.PointLight(goldFillHex, 1.25, 10);
    softGoldFill.position.set(0, 2, 2);
    scene.add(softGoldFill);

    // 2. Ceramic Coffee Cup & Saucer Construct
    const cupGroup = new THREE.Group();
    cupGroup.position.set(0, -0.2, 0);

    // Ceramic material (warm porcelain with gentle roughness)
    const ceramicMat = new THREE.MeshPhysicalMaterial({
      color: 0xFAF7F2,
      roughness: 0.28,
      metalness: 0.05,
      clearcoat: 0.3,
      clearcoatRoughness: 0.1
    });

    // Gold rim accent material
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xD4AF37,
      roughness: 0.3,
      metalness: 0.85
    });

    // Cup Body (cylinder with lathed-like taper)
    const cupGeo = new THREE.CylinderGeometry(0.85, 0.58, 1.0, 32, 1, false);
    const cupMesh = new THREE.Mesh(cupGeo, ceramicMat);
    cupMesh.castShadow = true;
    cupMesh.receiveShadow = true;
    cupGroup.add(cupMesh);

    // Gold trim around top of cup
    const goldRimGeo = new THREE.TorusGeometry(0.85, 0.02, 16, 32);
    goldRimGeo.rotateX(Math.PI / 2);
    const goldRimMesh = new THREE.Mesh(goldRimGeo, goldMat);
    goldRimMesh.position.y = 0.5;
    cupGroup.add(goldRimMesh);

    // Cup Handle (Torus)
    const handleGeo = new THREE.TorusGeometry(0.34, 0.08, 16, 32, Math.PI);
    const handleMesh = new THREE.Mesh(handleGeo, ceramicMat);
    handleMesh.rotation.z = -Math.PI / 2;
    handleMesh.position.set(0.82, 0.05, 0);
    cupGroup.add(handleMesh);

    // Coffee Liquid with Latte Art Foam Texture
    const coffeeLiquidGeo = new THREE.CylinderGeometry(0.82, 0.82, 0.05, 32);
    // Procedural latte art canvas
    const canvasArt = document.createElement('canvas');
    canvasArt.width = 512;
    canvasArt.height = 512;
    const ctx = canvasArt.getContext('2d');
    if (ctx) {
      // Coffee gradient
      const grad = ctx.createRadialGradient(256, 256, 20, 256, 256, 250);
      grad.addColorStop(0, '#5C3822');
      grad.addColorStop(0.6, '#3D2012');
      grad.addColorStop(1, '#241208');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 512, 512);

      // Latte art rosetta / tulip cream drawing
      ctx.fillStyle = '#F5E6D3';
      ctx.beginPath();
      ctx.ellipse(256, 220, 75, 45, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(256, 270, 95, 55, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(256, 330, 110, 65, 0, 0, Math.PI * 2);
      ctx.fill();

      // Heart top
      ctx.beginPath();
      ctx.arc(235, 170, 28, 0, Math.PI * 2);
      ctx.arc(277, 170, 28, 0, Math.PI * 2);
      ctx.fill();

      // Foam micro-bubbles
      ctx.fillStyle = 'rgba(255, 245, 230, 0.4)';
      for (let i = 0; i < 60; i++) {
        const x = 150 + Math.random() * 212;
        const y = 150 + Math.random() * 212;
        const r = Math.random() * 3 + 1;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    const latteArtTex = new THREE.CanvasTexture(canvasArt);
    const coffeeMat = new THREE.MeshStandardMaterial({
      map: latteArtTex,
      roughness: 0.15,
      metalness: 0.05
    });
    const coffeeMesh = new THREE.Mesh(coffeeLiquidGeo, coffeeMat);
    coffeeMesh.position.y = 0.42;
    cupGroup.add(coffeeMesh);

    // Saucer
    const saucerGeo = new THREE.CylinderGeometry(1.4, 0.95, 0.12, 32);
    const saucerMesh = new THREE.Mesh(saucerGeo, ceramicMat);
    saucerMesh.position.y = -0.56;
    saucerMesh.receiveShadow = true;
    cupGroup.add(saucerMesh);

    // Saucer Gold Rim
    const saucerRimGeo = new THREE.TorusGeometry(1.4, 0.02, 16, 32);
    saucerRimGeo.rotateX(Math.PI / 2);
    const saucerRimMesh = new THREE.Mesh(saucerRimGeo, goldMat);
    saucerRimMesh.position.y = -0.5;
    cupGroup.add(saucerRimMesh);

    mainGroup.add(cupGroup);

    // 3. Floating Roasted Coffee Beans in 3D space
    const beanMat = new THREE.MeshStandardMaterial({
      color: 0x422415,
      roughness: 0.4,
      metalness: 0.1
    });

    const beanCount = isMobile ? 8 : 16;
    const beans: { mesh: THREE.Mesh; rotSpeed: { x: number; y: number; z: number }; initialPos: THREE.Vector3; floatSpeed: number; phase: number }[] = [];

    // Create realistic coffee bean shape via squashed sphere with slit crease
    const beanGeo = new THREE.SphereGeometry(0.18, 16, 16);
    beanGeo.scale(1.4, 0.85, 0.95);

    for (let i = 0; i < beanCount; i++) {
      const beanMesh = new THREE.Mesh(beanGeo, beanMat);
      // distribute around cup
      const angle = (i / beanCount) * Math.PI * 2 + Math.random() * 0.5;
      const radius = 1.6 + Math.random() * 1.6;
      const height = -1.2 + Math.random() * 2.8;
      const zDepth = -0.8 + Math.random() * 2.0;

      const pos = new THREE.Vector3(
        Math.cos(angle) * radius,
        height,
        Math.sin(angle) * (radius * 0.7) + zDepth
      );
      beanMesh.position.copy(pos);
      beanMesh.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      );
      beanMesh.castShadow = true;
      mainGroup.add(beanMesh);

      beans.push({
        mesh: beanMesh,
        rotSpeed: {
          x: (Math.random() - 0.5) * 0.015,
          y: (Math.random() - 0.5) * 0.015,
          z: (Math.random() - 0.5) * 0.015
        },
        initialPos: pos.clone(),
        floatSpeed: 0.8 + Math.random() * 0.6,
        phase: Math.random() * Math.PI * 2
      });
    }

    // 4. Floating Golden Pastry Dust / Crumb Particles
    const crumbCount = isMobile ? 35 : 75;
    const crumbGeo = new THREE.BufferGeometry();
    const crumbPositions = new Float32Array(crumbCount * 3);
    const crumbScales = new Float32Array(crumbCount);

    for (let i = 0; i < crumbCount; i++) {
      crumbPositions[i * 3] = (Math.random() - 0.5) * 6;
      crumbPositions[i * 3 + 1] = (Math.random() - 0.5) * 4;
      crumbPositions[i * 3 + 2] = (Math.random() - 0.5) * 4;
      crumbScales[i] = Math.random() * 0.05 + 0.02;
    }

    crumbGeo.setAttribute('position', new THREE.BufferAttribute(crumbPositions, 3));
    const crumbColorHex = activeSeason === 'festive' ? 0xF5CBA7 : activeSeason === 'summer' ? 0xFAD7A0 : 0xDEB887;
    const crumbMat = new THREE.PointsMaterial({
      color: crumbColorHex,
      size: 0.08,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending
    });
    const crumbs = new THREE.Points(crumbGeo, crumbMat);
    mainGroup.add(crumbs);

    // 5. Rising Steam Particles above Coffee
    const steamCount = isMobile ? 12 : 25;
    const steamGeo = new THREE.SphereGeometry(0.12, 8, 8);
    const steamMat = new THREE.MeshBasicMaterial({
      color: 0xFFF8F0,
      transparent: true,
      opacity: 0.18
    });
    const steamParticles: { mesh: THREE.Mesh; startY: number; speed: number; driftX: number; maxLife: number; age: number }[] = [];

    for (let i = 0; i < steamCount; i++) {
      const p = new THREE.Mesh(steamGeo, steamMat);
      p.position.set(
        (Math.random() - 0.5) * 0.4,
        0.5 + Math.random() * 1.5,
        (Math.random() - 0.5) * 0.4
      );
      mainGroup.add(p);
      steamParticles.push({
        mesh: p,
        startY: 0.5,
        speed: 0.008 + Math.random() * 0.008,
        driftX: (Math.random() - 0.5) * 0.004,
        maxLife: 2.5 + Math.random() * 1.5,
        age: Math.random() * 2.5
      });
    }

    // 6. Smooth Mouse Follow Parallax
    let mouseX = 0;
    let mouseY = 0;
    let targetRotX = 0.22;
    let targetRotY = -0.35;

    const onMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      mouseX = x * 2;
      mouseY = y * 2;
    };

    window.addEventListener('mousemove', onMouseMove);

    // 7. Render Loop
    let animationFrameId: number;
    const startTime = performance.now();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = (performance.now() - startTime) * 0.001;

      // Gentle cup idle rotation & breathing
      if (!prefersReducedMotion) {
        cupGroup.rotation.y = Math.sin(elapsedTime * 0.4) * 0.2 + (elapsedTime * 0.05);
        cupGroup.position.y = -0.2 + Math.sin(elapsedTime * 1.2) * 0.06;

        // Animate beans
        beans.forEach((b) => {
          b.mesh.rotation.x += b.rotSpeed.x;
          b.mesh.rotation.y += b.rotSpeed.y;
          b.mesh.rotation.z += b.rotSpeed.z;
          b.mesh.position.y = b.initialPos.y + Math.sin(elapsedTime * b.floatSpeed + b.phase) * 0.15;
          b.mesh.position.x = b.initialPos.x + Math.cos(elapsedTime * 0.5 + b.phase) * 0.08;
        });

        // Animate steam
        steamParticles.forEach((sp) => {
          sp.age += 0.016;
          if (sp.age > sp.maxLife) {
            sp.age = 0;
            sp.mesh.position.y = sp.startY;
            sp.mesh.position.x = (Math.random() - 0.5) * 0.4;
            sp.mesh.position.z = (Math.random() - 0.5) * 0.4;
            sp.mesh.scale.set(1, 1, 1);
          } else {
            sp.mesh.position.y += sp.speed;
            sp.mesh.position.x += Math.sin(elapsedTime * 2 + sp.mesh.position.y) * 0.003 + sp.driftX;
            const progress = sp.age / sp.maxLife;
            // scale up and fade out
            const scale = 1 + progress * 2.2;
            sp.mesh.scale.set(scale, scale * 1.2, scale);
            const op = Math.sin(progress * Math.PI) * 0.22;
            (sp.mesh.material as THREE.MeshBasicMaterial).opacity = Math.max(0, op);
          }
        });

        // Rotate subtle crumbs
        crumbs.rotation.y = elapsedTime * 0.03;
        crumbs.rotation.x = Math.sin(elapsedTime * 0.02) * 0.1;

        // Smoothly interpolate group rotation towards mouse
        targetRotY = -0.35 + mouseX * 0.35;
        targetRotX = 0.22 + mouseY * 0.25;

        mainGroup.rotation.y += (targetRotY - mainGroup.rotation.y) * 0.04;
        mainGroup.rotation.x += (targetRotX - mainGroup.rotation.x) * 0.04;
      }

      renderer.render(scene, camera);
    };

    animate();

    // 8. Resize Handler
    const onResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [activeSeason]);

  return (
    <div
      ref={mountRef}
      id="hero-3d-canvas-container"
      className="w-full h-full cursor-grab active:cursor-grabbing relative"
      aria-label="3D Interactive Coffee and Bakery Atmosphere Experience"
    />
  );
};
