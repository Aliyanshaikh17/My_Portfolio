import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Zap, Code, Shield, Flame, Terminal, Cpu } from 'lucide-react';
import { SiPython, SiDjango, SiReact, SiPostgresql, SiGit, SiJsonwebtokens } from 'react-icons/si';
import { playClickSound, playHoverSound } from '../utils/sound';

interface FloatingBadge {
  name: string;
  icon: React.ElementType;
  color: string;
  pos: string;
}

const floatingBadges: FloatingBadge[] = [
  { name: 'Python', icon: SiPython, color: '#3776AB', pos: '-top-4 -left-4 sm:-left-8' },
  { name: 'Django', icon: SiDjango, color: '#092E20', pos: 'top-1/4 -right-4 sm:-right-8' },
  { name: 'React', icon: SiReact, color: '#61DAFB', pos: 'bottom-1/3 -left-6 sm:-left-10' },
  { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1', pos: 'bottom-2 right-0' },
  { name: 'REST API', icon: Code, color: '#EF233C', pos: 'top-10 right-8' },
  { name: 'JWT Auth', icon: SiJsonwebtokens, color: '#FFFFFF', pos: 'bottom-10 left-2' },
  { name: 'Git', icon: SiGit, color: '#F05032', pos: '-top-6 right-1/4' },
];

export const HeroLaptop3D: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [clickCount, setClickCount] = useState(0);
  const [activeEffect, setActiveEffect] = useState<'normal' | 'supercharge' | 'matrix' | 'overdrive'>('normal');
  const [effectText, setEffectText] = useState('CLICK LAPTOP FOR HIGH-TECH EFFECTS');
  const [isHovered, setIsHovered] = useState(false);

  // References for drag interaction
  const isDraggingRef = useRef(false);
  const previousMousePositionRef = useRef({ x: 0, y: 0 });
  const rotYRef = useRef(0);
  const rotXRef = useRef(0.12); // Slightly tilted forward so keyboard + screen are both visible

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let width = container.clientWidth;
    let height = container.clientHeight || 480;

    // 1. Scene & Camera Setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2('#080808', 0.035);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    // Camera positioned in front at eye level to see open screen clearly
    camera.position.set(0, 0.7, 4.6);
    camera.lookAt(0, 0.2, 0);

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current || undefined,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // 2. Lighting Setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambientLight);

    const mainSpotLight = new THREE.SpotLight(0xd90429, 7, 14, Math.PI / 3, 0.4, 1);
    mainSpotLight.position.set(-2, 4, 4);
    mainSpotLight.castShadow = true;
    scene.add(mainSpotLight);

    const rimLight = new THREE.SpotLight(0x00f0ff, 5, 12, Math.PI / 4, 0.5, 1);
    rimLight.position.set(3, 3, 2);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0xffffff, 0.6);
    fillLight.position.set(0, 3, 5);
    scene.add(fillLight);

    // Dynamic screen glow casting onto keyboard & surroundings
    const screenGlowLight = new THREE.PointLight(0xd90429, 3.5, 5);
    screenGlowLight.position.set(0, 0.6, 0.3);
    scene.add(screenGlowLight);

    // 3. Dynamic Screen Canvas Texture
    const screenCanvas = document.createElement('canvas');
    screenCanvas.width = 1024;
    screenCanvas.height = 640;
    const screenCtx = screenCanvas.getContext('2d')!;
    const screenTexture = new THREE.CanvasTexture(screenCanvas);

    let screenFrame = 0;
    const drawScreen = (mode: string) => {
      screenFrame++;
      screenCtx.fillStyle = '#09090d';
      screenCtx.fillRect(0, 0, 1024, 640);

      // Cyber Grid background
      screenCtx.strokeStyle = 'rgba(217, 4, 41, 0.18)';
      screenCtx.lineWidth = 1;
      const gridSize = 32;
      for (let x = 0; x < 1024; x += gridSize) {
        screenCtx.beginPath();
        screenCtx.moveTo(x, 0);
        screenCtx.lineTo(x, 640);
        screenCtx.stroke();
      }
      for (let y = 0; y < 640; y += gridSize) {
        screenCtx.beginPath();
        screenCtx.moveTo(0, y);
        screenCtx.lineTo(1024, y);
        screenCtx.stroke();
      }

      // Header Bar
      screenCtx.fillStyle = '#121218';
      screenCtx.fillRect(0, 0, 1024, 52);
      screenCtx.fillStyle = '#EF233C';
      screenCtx.beginPath(); screenCtx.arc(32, 26, 8, 0, Math.PI * 2); screenCtx.fill();
      screenCtx.fillStyle = '#FFB703';
      screenCtx.beginPath(); screenCtx.arc(56, 26, 8, 0, Math.PI * 2); screenCtx.fill();
      screenCtx.fillStyle = '#2A9D8F';
      screenCtx.beginPath(); screenCtx.arc(80, 26, 8, 0, Math.PI * 2); screenCtx.fill();

      screenCtx.fillStyle = '#A0A0B0';
      screenCtx.font = 'bold 20px monospace';
      screenCtx.fillText('aliyan-shaikh@fullstack-python-architect ~ (zsh)', 110, 34);

      if (mode === 'matrix') {
        // Matrix rain effect
        screenCtx.fillStyle = '#00FF66';
        screenCtx.font = '20px monospace';
        for (let i = 0; i < 35; i++) {
          const char = String.fromCharCode(0x30A0 + Math.floor(Math.random() * 96));
          const x = (i * 29) + 20;
          const y = ((screenFrame * 9 + i * 50) % 550) + 75;
          screenCtx.fillText(char, x, y);
        }
        screenCtx.fillStyle = '#FFFFFF';
        screenCtx.font = 'bold 38px monospace';
        screenCtx.fillText('>>> MATRIX CYBER OVERDRIVE <<<', 170, 320);
      } else if (mode === 'overdrive') {
        // High Power Glow
        const grad = screenCtx.createLinearGradient(0, 0, 1024, 640);
        grad.addColorStop(0, '#D90429');
        grad.addColorStop(0.5, '#8E24AA');
        grad.addColorStop(1, '#00F0FF');
        screenCtx.fillStyle = grad;
        screenCtx.font = 'bold 46px sans-serif';
        screenCtx.fillText('⚡ MAXIMUM HIGH-TECH POWER ⚡', 160, 280);

        screenCtx.fillStyle = '#FFFFFF';
        screenCtx.font = 'bold 24px monospace';
        screenCtx.fillText('SYSTEM STATUS: 100% ONLINE | DJANGO + REACT + THREE.JS', 110, 350);
      } else {
        // Standard code terminal
        const lines = [
          { text: 'class FullStackArchitect(Developer):', color: '#D90429' },
          { text: '    def __init__(self):', color: '#61DAFB' },
          { text: '        self.name = "Aliyan Shaikh"', color: '#E5C07B' },
          { text: '        self.role = "Python Full Stack Developer"', color: '#98C379' },
          { text: '        self.stack = ["Django REST", "React", "PostgreSQL"]', color: '#E06C75' },
          { text: '        self.status = "BUILDING SCALABLE DIGITAL APPS"', color: '#C678DD' },
          { text: '    ', color: '#FFFFFF' },
          { text: '    def build_experience(self):', color: '#61DAFB' },
          { text: '        return "High-Throughput APIs & Modern UI"', color: '#98C379' }
        ];

        screenCtx.font = '23px Consolas, monospace';
        lines.forEach((line, idx) => {
          screenCtx.fillStyle = line.color;
          screenCtx.fillText(line.text, 50, 105 + idx * 44);
        });

        // Blinking Cursor
        if (Math.floor(screenFrame / 18) % 2 === 0) {
          screenCtx.fillStyle = '#D90429';
          screenCtx.fillRect(660, 442, 14, 28);
        }
      }

      // Bottom Status Bar
      screenCtx.fillStyle = '#16161F';
      screenCtx.fillRect(0, 588, 1024, 52);
      screenCtx.fillStyle = '#00F0FF';
      screenCtx.font = 'bold 17px monospace';
      screenCtx.fillText('STATUS: ONLINE • SCREEN OPEN & READY • CLICK LAPTOP FOR EFFECTS', 35, 620);

      screenTexture.needsUpdate = true;
    };

    // 4. Build 3D Laptop Model
    const laptopGroup = new THREE.Group();
    scene.add(laptopGroup);

    // Initial orientation: front facing, slightly tilted so keyboard + open screen are fully visible
    laptopGroup.rotation.x = rotXRef.current;
    laptopGroup.rotation.y = rotYRef.current;

    // --- A. LAPTOP BASE (LOWER BODY) ---
    const baseWidth = 2.4;
    const baseHeight = 0.08;
    const baseDepth = 1.6;

    // Base Chassis
    const baseGeo = new THREE.BoxGeometry(baseWidth, baseHeight, baseDepth);
    const baseMat = new THREE.MeshStandardMaterial({
      color: 0x18181c,
      metalness: 0.88,
      roughness: 0.18,
      emissive: 0x050508
    });
    const baseMesh = new THREE.Mesh(baseGeo, baseMat);
    baseMesh.position.set(0, -0.04, 0);
    baseMesh.castShadow = true;
    baseMesh.receiveShadow = true;
    laptopGroup.add(baseMesh);

    // Base Bottom Rim Accent
    const bottomAccentGeo = new THREE.BoxGeometry(baseWidth * 0.97, 0.02, baseDepth * 0.95);
    const bottomAccentMat = new THREE.MeshStandardMaterial({
      color: 0x0c0c0e,
      metalness: 0.9,
      roughness: 0.1
    });
    const bottomAccent = new THREE.Mesh(bottomAccentGeo, bottomAccentMat);
    bottomAccent.position.set(0, -0.085, 0);
    laptopGroup.add(bottomAccent);

    // Trackpad
    const padGeo = new THREE.BoxGeometry(0.72, 0.005, 0.48);
    const padMat = new THREE.MeshStandardMaterial({
      color: 0x22222a,
      metalness: 0.6,
      roughness: 0.25
    });
    const trackpad = new THREE.Mesh(padGeo, padMat);
    trackpad.position.set(0, 0.003, 0.45);
    laptopGroup.add(trackpad);

    // Keyboard Bed
    const keybedGeo = new THREE.BoxGeometry(2.12, 0.01, 0.84);
    const keybedMat = new THREE.MeshStandardMaterial({ color: 0x0d0d10, roughness: 0.8 });
    const keybed = new THREE.Mesh(keybedGeo, keybedMat);
    keybed.position.set(0, 0.002, -0.2);
    laptopGroup.add(keybed);

    // Individual Keycaps with RGB Accent Colors
    const keysGroup = new THREE.Group();
    const rows = 5;
    const cols = 14;
    const keyWidth = 0.13;
    const keyDepth = 0.13;
    const keyGap = 0.015;
    const startX = -((cols * (keyWidth + keyGap)) / 2) + keyWidth / 2;
    const startZ = -0.52;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const keyGeo = new THREE.BoxGeometry(keyWidth, 0.02, keyDepth);
        const isAccentKey = (r === 0 && c === 0) || (r === 2 && c === cols - 1) || (r === 4 && c === 6);
        const keyMat = new THREE.MeshStandardMaterial({
          color: isAccentKey ? 0xd90429 : 0x25252e,
          metalness: 0.3,
          roughness: 0.4,
          emissive: isAccentKey ? 0x660000 : 0x000000
        });
        const keyMesh = new THREE.Mesh(keyGeo, keyMat);
        keyMesh.position.set(
          startX + c * (keyWidth + keyGap),
          0.012,
          startZ + r * (keyDepth + keyGap)
        );
        keysGroup.add(keyMesh);
      }
    }
    laptopGroup.add(keysGroup);

    // RGB Underglow Light Strip
    const kbGlowGeo = new THREE.PlaneGeometry(2.15, 0.88);
    const kbGlowMat = new THREE.MeshBasicMaterial({
      color: 0xd90429,
      transparent: true,
      opacity: 0.4,
      side: THREE.DoubleSide
    });
    const kbGlowPlane = new THREE.Mesh(kbGlowGeo, kbGlowMat);
    kbGlowPlane.rotation.x = Math.PI / 2;
    kbGlowPlane.position.set(0, 0.005, -0.2);
    laptopGroup.add(kbGlowPlane);

    // --- B. LAPTOP LID (SCREEN ASSEMBLY - PIVOTS AT HINGE) ---
    // Hinge positioned at the BACK of the base (z = -0.78, y = 0)
    const lidPivotGroup = new THREE.Group();
    lidPivotGroup.position.set(0, 0, -0.78);
    laptopGroup.add(lidPivotGroup);

    const lidWidth = 2.4;
    const lidHeight = 1.5;
    const lidThickness = 0.04;

    // Lid Back Frame
    const lidGeo = new THREE.BoxGeometry(lidWidth, lidHeight, lidThickness);
    const lidMat = new THREE.MeshStandardMaterial({
      color: 0x18181c,
      metalness: 0.88,
      roughness: 0.18
    });
    const lidMesh = new THREE.Mesh(lidGeo, lidMat);
    // Position mesh upward relative to pivot point
    lidMesh.position.set(0, lidHeight / 2, 0);
    lidMesh.castShadow = true;
    lidPivotGroup.add(lidMesh);

    // Glowing Laser Back Logo
    const logoGeo = new THREE.CircleGeometry(0.12, 32);
    const logoMat = new THREE.MeshBasicMaterial({ color: 0xd90429, side: THREE.DoubleSide });
    const lidLogo = new THREE.Mesh(logoGeo, logoMat);
    lidLogo.position.set(0, lidHeight / 2, -lidThickness / 2 - 0.001);
    lidLogo.rotation.y = Math.PI;
    lidPivotGroup.add(lidLogo);

    // Screen Front Bezel
    const bezelGeo = new THREE.BoxGeometry(lidWidth - 0.04, lidHeight - 0.04, 0.01);
    const bezelMat = new THREE.MeshStandardMaterial({ color: 0x08080c, roughness: 0.9 });
    const bezel = new THREE.Mesh(bezelGeo, bezelMat);
    bezel.position.set(0, lidHeight / 2, lidThickness / 2 + 0.002);
    lidPivotGroup.add(bezel);

    // Web Camera Lens Dot
    const camGeo = new THREE.CircleGeometry(0.015, 16);
    const camMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
    const camMesh = new THREE.Mesh(camGeo, camMat);
    camMesh.position.set(0, lidHeight - 0.05, lidThickness / 2 + 0.008);
    lidPivotGroup.add(camMesh);

    // Display Panel with Dynamic Canvas Texture (FACING FORWARD TOWARD USER)
    const displayGeo = new THREE.PlaneGeometry(lidWidth - 0.16, lidHeight - 0.16);
    const displayMat = new THREE.MeshBasicMaterial({
      map: screenTexture
    });
    const displayMesh = new THREE.Mesh(displayGeo, displayMat);
    displayMesh.position.set(0, lidHeight / 2, lidThickness / 2 + 0.008);
    lidPivotGroup.add(displayMesh);

    // OPEN SCREEN ANGLE:
    // With lid extending +Y from pivot, rotation.x = 0 stands 90° vertical facing front (+Z).
    // Opening screen naturally back to ~105° means tilting slightly backward (-0.26 rad, approx -15° from vertical).
    // This makes the screen WIDE OPEN and fully facing the camera/user by default!
    let targetLidAngle = -0.26;
    let currentLidAngle = targetLidAngle;
    lidPivotGroup.rotation.x = currentLidAngle;

    // --- C. HOLOGRAPHIC PROJECTION BEAM ---
    const holoBeamGeo = new THREE.CylinderGeometry(0.8, 1.4, 2.2, 32, 1, true);
    const holoBeamMat = new THREE.MeshBasicMaterial({
      color: 0xd90429,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      wireframe: true
    });
    const holoBeam = new THREE.Mesh(holoBeamGeo, holoBeamMat);
    holoBeam.position.set(0, 1.1, -0.2);
    scene.add(holoBeam);

    // --- D. SHOCKWAVE RING ---
    const shockwaveGeo = new THREE.RingGeometry(0.1, 0.2, 64);
    const shockwaveMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide
    });
    const shockwaveRing = new THREE.Mesh(shockwaveGeo, shockwaveMat);
    shockwaveRing.rotation.x = Math.PI / 2;
    shockwaveRing.position.set(0, -0.05, 0);
    scene.add(shockwaveRing);

    // --- E. DYNAMIC PARTICLES SYSTEM ---
    const particleCount = 250;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleVelocities: THREE.Vector3[] = [];
    const particleColors = new Float32Array(particleCount * 3);

    const pColor1 = new THREE.Color(0xd90429);
    const pColor2 = new THREE.Color(0x00f0ff);
    const pColor3 = new THREE.Color(0xffffff);

    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 4;
      particlePositions[i * 3 + 1] = Math.random() * 2.5;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 4;

      particleVelocities.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 0.02,
          Math.random() * 0.03 + 0.005,
          (Math.random() - 0.5) * 0.02
        )
      );

      const mixedColor = Math.random() > 0.5 ? pColor1 : (Math.random() > 0.5 ? pColor2 : pColor3);
      particleColors[i * 3] = mixedColor.r;
      particleColors[i * 3 + 1] = mixedColor.g;
      particleColors[i * 3 + 2] = mixedColor.b;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.035,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending
    });

    const particleSystem = new THREE.Points(particleGeo, particleMat);
    scene.add(particleSystem);

    // 5. Mouse Orbit / Drag Controls & Parallax
    let targetMouseRotY = 0;
    let targetMouseRotX = 0;

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      isDraggingRef.current = true;
      const clientX = 'touches' in event ? event.touches[0].clientX : event.clientX;
      const clientY = 'touches' in event ? event.touches[0].clientY : event.clientY;
      previousMousePositionRef.current = { x: clientX, y: clientY };
    };

    const handlePointerMove = (event: MouseEvent | TouchEvent) => {
      const rect = container.getBoundingClientRect();
      const clientX = 'touches' in event ? event.touches[0].clientX : event.clientX;
      const clientY = 'touches' in event ? event.touches[0].clientY : event.clientY;

      if (isDraggingRef.current) {
        const deltaX = clientX - previousMousePositionRef.current.x;
        const deltaY = clientY - previousMousePositionRef.current.y;

        rotYRef.current += deltaX * 0.008;
        rotXRef.current += deltaY * 0.008;

        // Clamp vertical tilt so it stays comfortably upright
        rotXRef.current = Math.max(-0.4, Math.min(0.6, rotXRef.current));

        previousMousePositionRef.current = { x: clientX, y: clientY };
      } else {
        // Gentle hover parallax
        const mouseX = ((clientX - rect.left) / container.clientWidth) * 2 - 1;
        const mouseY = -((clientY - rect.top) / container.clientHeight) * 2 + 1;

        targetMouseRotY = mouseX * 0.3;
        targetMouseRotX = mouseY * 0.15;
      }
    };

    const handlePointerUp = () => {
      isDraggingRef.current = false;
    };

    window.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('mousemove', handlePointerMove);
    window.addEventListener('mouseup', handlePointerUp);
    window.addEventListener('touchstart', handlePointerDown);
    window.addEventListener('touchmove', handlePointerMove);
    window.addEventListener('touchend', handlePointerUp);

    // 6. Click Handler for High Animation Effects
    let shockwaveScale = 0.1;
    let shockwaveOpacity = 0;
    let spinVelocity = 0;

    const triggerClickAnimation = () => {
      playClickSound();

      // Cycle active mode
      setClickCount((prev) => {
        const next = prev + 1;
        const modeIndex = next % 3;
        if (modeIndex === 1) {
          setActiveEffect('supercharge');
          setEffectText('⚡ SUPERCHARGED MATRIX CORE');
        } else if (modeIndex === 2) {
          setActiveEffect('matrix');
          setEffectText('🟢 CYBER MATRIX RAIN OVERDRIVE');
        } else {
          setActiveEffect('overdrive');
          setEffectText('🚀 FULL STACK SYSTEM MAXIMUM');
        }
        return next;
      });

      // 1. 360 Spin Jump
      spinVelocity = Math.PI * 2;

      // 2. Shockwave explosion reset
      shockwaveScale = 0.2;
      shockwaveOpacity = 1.0;
      shockwaveRing.scale.set(shockwaveScale, shockwaveScale, 1);
      shockwaveMat.opacity = 1.0;

      // 3. Particle Burst Velocity Surge
      const posArr = particleGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        posArr[i * 3] = (Math.random() - 0.5) * 0.5;
        posArr[i * 3 + 1] = 0.2 + Math.random() * 0.4;
        posArr[i * 3 + 2] = (Math.random() - 0.5) * 0.5;

        particleVelocities[i] = new THREE.Vector3(
          (Math.random() - 0.5) * 0.08,
          Math.random() * 0.08 + 0.02,
          (Math.random() - 0.5) * 0.08
        );
      }
      particleGeo.attributes.position.needsUpdate = true;

      // 4. Hologram Beam Flash
      holoBeamMat.opacity = 0.65;

      // 5. Lid Nod & Snap Back
      targetLidAngle = 0.05;
      setTimeout(() => {
        targetLidAngle = -0.26;
      }, 160);
    };

    const domElement = renderer.domElement;
    domElement.style.cursor = 'grab';
    domElement.addEventListener('click', (e) => {
      // Trigger click animation if not dragging
      triggerClickAnimation();
    });

    // 7. Animation Loop
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Render Screen Content
      const currentMode = activeEffect;
      drawScreen(currentMode);

      // Smooth Lid Rotation Angle Interpolation
      currentLidAngle += (targetLidAngle - currentLidAngle) * 0.15;
      lidPivotGroup.rotation.x = currentLidAngle;

      // Idle Hover Floating Motion
      const floatY = Math.sin(elapsedTime * 2) * 0.06;
      laptopGroup.position.y = floatY;

      // Smooth Mouse Drag & Hover Tilt
      if (spinVelocity > 0.01) {
        rotYRef.current += spinVelocity * 0.08;
        spinVelocity *= 0.88;
      } else if (!isDraggingRef.current) {
        // Slow return to front facing + hover sway
        rotYRef.current += (targetMouseRotY - rotYRef.current) * 0.05;
        rotXRef.current += (0.12 + targetMouseRotX - rotXRef.current) * 0.05;
      }

      laptopGroup.rotation.y = rotYRef.current;
      laptopGroup.rotation.x = rotXRef.current;

      // Shockwave Expansion
      if (shockwaveOpacity > 0.01) {
        shockwaveScale += 0.18;
        shockwaveOpacity *= 0.92;
        shockwaveRing.scale.set(shockwaveScale, shockwaveScale, 1);
        shockwaveMat.opacity = shockwaveOpacity;
      }

      // Hologram Beam Fade & Rotate
      if (holoBeamMat.opacity > 0.01) {
        holoBeamMat.opacity *= 0.94;
        holoBeam.rotation.y += 0.04;
      }

      // Particle Movement & Respawns
      const pos = particleGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        pos[i * 3] += particleVelocities[i].x;
        pos[i * 3 + 1] += particleVelocities[i].y;
        pos[i * 3 + 2] += particleVelocities[i].z;

        // Reset particles floating out of bounds
        if (pos[i * 3 + 1] > 3.5 || Math.abs(pos[i * 3]) > 3) {
          pos[i * 3] = (Math.random() - 0.5) * 3.5;
          pos[i * 3 + 1] = 0.0;
          pos[i * 3 + 2] = (Math.random() - 0.5) * 3.5;
        }
      }
      particleGeo.attributes.position.needsUpdate = true;

      // Keyboard Underglow Breathing
      kbGlowMat.opacity = 0.3 + Math.sin(elapsedTime * 3) * 0.15;
      screenGlowLight.intensity = 2.5 + Math.sin(elapsedTime * 4) * 1.2;

      renderer.render(scene, camera);
    };

    animate();

    // 8. Resize Handler
    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth;
      height = container.clientHeight || 480;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('mouseup', handlePointerUp);
      window.removeEventListener('touchstart', handlePointerDown);
      window.removeEventListener('touchmove', handlePointerMove);
      window.removeEventListener('touchend', handlePointerUp);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      renderer.dispose();
      screenTexture.dispose();
      baseGeo.dispose();
      lidGeo.dispose();
      particleGeo.dispose();
    };
  }, [activeEffect]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[400px] sm:h-[480px] md:h-[520px] flex items-center justify-center select-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Ambient Background Glows */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(217,4,41,0.22)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute -top-10 -right-10 w-64 h-64 bg-[#00F0FF]/15 rounded-full blur-[100px] pointer-events-none" />

      {/* Pulsing Target Ring */}
      <div className="absolute w-72 h-72 sm:w-96 sm:h-96 border border-[#2C2C2C] rounded-full pointer-events-none flex items-center justify-center">
        <div className="w-[85%] h-[85%] border border-[#D90429]/40 rounded-full animate-ping opacity-25" />
      </div>

      {/* 3D WebGL Canvas */}
      <canvas
        ref={canvasRef}
        className="w-full h-full relative z-10 block transition-transform duration-300 active:cursor-grabbing"
      />



      {/* Floating Tech Badges */}
      {floatingBadges.map((badge, idx) => {
        const IconComponent = badge.icon;
        return (
          <motion.div
            key={badge.name}
            initial={{ y: 0 }}
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 3.5 + idx * 0.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: idx * 0.3
            }}
            className={`absolute ${badge.pos} z-30 glass-card px-3 py-1.5 rounded-xl border border-[#2C2C2C] shadow-2xl flex items-center space-x-2 text-xs font-mono text-white pointer-events-auto hover:border-[#EF233C] hover:shadow-[0_0_20px_rgba(239,35,60,0.4)] transition-all cursor-pointer group`}
            onClick={() => playClickSound()}
            onMouseEnter={playHoverSound}
          >
            <IconComponent style={{ color: badge.color }} className="w-4 h-4 group-hover:scale-110 transition-transform" />
            <span className="font-medium text-[11px] tracking-wide">{badge.name}</span>
          </motion.div>
        );
      })}
    </div>
  );
};
