import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { motion } from 'motion/react';
import { Sparkles, Monitor, Terminal, Cpu, RotateCcw, Maximize2, Zap } from 'lucide-react';
import { playClickSound, playHoverSound } from '../utils/sound';

export const ThreeHeroWorkspace: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [activeScreenTab, setActiveScreenTab] = useState<'python' | 'react' | 'terminal'>('python');
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight || 480;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#080808');
    scene.fog = new THREE.FogExp2('#080808', 0.08);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 1.8, 4.2);
    camera.lookAt(0, 0.5, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(renderer.domElement);

    // 2. Lights
    const ambientLight = new THREE.AmbientLight('#ffffff', 0.4);
    scene.add(ambientLight);

    const redSpot = new THREE.SpotLight('#D90429', 4, 10, Math.PI / 4, 0.5, 1);
    redSpot.position.set(-2, 3, 2);
    scene.add(redSpot);

    const blueSpot = new THREE.SpotLight('#0A66C2', 2, 10, Math.PI / 4, 0.5, 1);
    blueSpot.position.set(2, 2.5, 1);
    scene.add(blueSpot);

    const screenLight = new THREE.PointLight('#EF233C', 2, 3);
    screenLight.position.set(0, 1.2, -0.2);
    scene.add(screenLight);

    // 3. Desk Base
    const deskGeo = new THREE.BoxGeometry(3.2, 0.08, 1.6);
    const deskMat = new THREE.MeshStandardMaterial({
      color: 0x111111,
      roughness: 0.2,
      metalness: 0.8
    });
    const desk = new THREE.Mesh(deskGeo, deskMat);
    desk.position.set(0, 0, 0);
    desk.receiveShadow = true;
    scene.add(desk);

    // 4. Ultrawide Curved Screen
    const screenWidth = 2.4;
    const screenHeight = 0.9;
    const monitorGeo = new THREE.BoxGeometry(screenWidth, screenHeight, 0.04);
    const monitorMat = new THREE.MeshStandardMaterial({
      color: 0x080808,
      roughness: 0.1,
      metalness: 0.9
    });
    const monitor = new THREE.Mesh(monitorGeo, monitorMat);
    monitor.position.set(0, 0.9, -0.4);
    scene.add(monitor);

    // Monitor Screen Glowing Face
    const displayGeo = new THREE.PlaneGeometry(screenWidth - 0.08, screenHeight - 0.08);
    const displayMat = new THREE.MeshBasicMaterial({
      color: 0x141414
    });
    const display = new THREE.Mesh(displayGeo, displayMat);
    display.position.set(0, 0.9, -0.37);
    scene.add(display);

    // Monitor Stand
    const standGeo = new THREE.CylinderGeometry(0.04, 0.06, 0.5, 16);
    const standMat = new THREE.MeshStandardMaterial({ color: 0x222222, metalness: 0.9, roughness: 0.1 });
    const stand = new THREE.Mesh(standGeo, standMat);
    stand.position.set(0, 0.25, -0.5);
    scene.add(stand);

    const baseGeo = new THREE.CylinderGeometry(0.25, 0.25, 0.02, 32);
    const base = new THREE.Mesh(baseGeo, standMat);
    base.position.set(0, 0.05, -0.5);
    scene.add(base);

    // 5. Mechanical Keyboard
    const kbGeo = new THREE.BoxGeometry(0.8, 0.03, 0.28);
    const kbMat = new THREE.MeshStandardMaterial({ color: 0x181818, roughness: 0.4 });
    const keyboard = new THREE.Mesh(kbGeo, kbMat);
    keyboard.position.set(0, 0.06, 0.2);
    scene.add(keyboard);

    // Keyboard Keycaps with RGB Underglow
    const keyGroup = new THREE.Group();
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 12; c++) {
        const keyGeo = new THREE.BoxGeometry(0.05, 0.015, 0.05);
        const keyMat = new THREE.MeshStandardMaterial({
          color: (r + c) % 2 === 0 ? 0x222222 : 0xD90429,
          roughness: 0.3
        });
        const keyMesh = new THREE.Mesh(keyGeo, keyMat);
        keyMesh.position.set(-0.32 + c * 0.06, 0.08, 0.1 + r * 0.06);
        keyGroup.add(keyMesh);
      }
    }
    scene.add(keyGroup);

    // 6. Coffee Mug
    const mugGeo = new THREE.CylinderGeometry(0.06, 0.05, 0.14, 24);
    const mugMat = new THREE.MeshStandardMaterial({ color: 0x2C2C2C, roughness: 0.5 });
    const mug = new THREE.Mesh(mugGeo, mugMat);
    mug.position.set(0.7, 0.11, 0.1);
    scene.add(mug);

    // 7. Floating Hologram Nodes & Code Particles
    const particleCount = 120;
    const particleGeo = new THREE.BufferGeometry();
    const posArray = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      posArray[i] = (Math.random() - 0.5) * 5;
      posArray[i + 1] = Math.random() * 3;
      posArray[i + 2] = (Math.random() - 0.5) * 5;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particleMat = new THREE.PointsMaterial({
      size: 0.02,
      color: 0xEF233C,
      transparent: true,
      opacity: 0.8
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Floating Holographic Rings
    const ringGeo = new THREE.TorusGeometry(0.35, 0.005, 16, 64);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xEF233C, wireframe: true });
    const holoRing = new THREE.Mesh(ringGeo, ringMat);
    holoRing.position.set(-0.8, 1.3, -0.2);
    holoRing.rotation.x = Math.PI / 3;
    scene.add(holoRing);

    // 8. Mouse Parallax Orbit
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouseX = ((event.clientX - rect.left) / container.clientWidth) * 2 - 1;
      mouseY = -((event.clientY - rect.top) / container.clientHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Slow particle float
      particles.rotation.y = elapsedTime * 0.05;
      holoRing.rotation.z = elapsedTime * 0.5;
      holoRing.position.y = 1.3 + Math.sin(elapsedTime * 2) * 0.04;

      // Gentle camera sway toward mouse
      camera.position.x += (mouseX * 0.6 - camera.position.x) * 0.05;
      camera.position.y += (1.8 + mouseY * 0.3 - camera.position.y) * 0.05;
      camera.lookAt(0, 0.6, 0);

      renderer.render(scene, camera);
    };

    animate();

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <section className="py-20 relative bg-[#080808] border-y border-[#2C2C2C]/60 overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#D90429]/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#191919] border border-[#2C2C2C] text-xs font-mono text-[#EF233C] mb-4">
            <Cpu className="w-3.5 h-3.5" />
            <span>3D INTERACTIVE WORKSPACE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-heading text-white tracking-tight">
            "I Was Born To Build Software."
          </h2>
          <p className="text-[#B8B8B8] text-base sm:text-lg mt-3 font-outfit">
            An ultra-modern programmer sanctuary crafted for deep focus, Django backend orchestration, and architectural excellence.
          </p>
        </div>

        {/* 3D Scene Wrapper & Code Screen Overlay */}
        <div className="relative rounded-3xl bg-[#111111] border border-[#2C2C2C] overflow-hidden shadow-2xl">
          
          {/* Top Bar Navigation inside Workspace */}
          <div className="flex flex-wrap items-center justify-between p-4 bg-[#191919]/90 border-b border-[#2C2C2C] backdrop-blur-md z-20 relative">
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-[#D90429]" />
              <span className="w-3 h-3 rounded-full bg-[#FFB703]" />
              <span className="w-3 h-3 rounded-full bg-[#2A9D8F]" />
              <span className="text-xs font-mono text-gray-400 ml-3">aliyan-shaikh@dev-studio-3d</span>
            </div>

            {/* Screen Content Tabs */}
            <div className="flex items-center space-x-1 bg-[#080808] p-1 rounded-xl border border-[#2C2C2C]">
              <button
                onClick={() => {
                  playClickSound();
                  setActiveScreenTab('python');
                }}
                onMouseEnter={playHoverSound}
                className={`px-3 py-1 rounded-lg text-xs font-mono transition-all ${
                  activeScreenTab === 'python'
                    ? 'bg-[#D90429] text-white font-bold'
                    : 'text-[#B8B8B8] hover:text-white'
                }`}
              >
                Python / Django
              </button>
              <button
                onClick={() => {
                  playClickSound();
                  setActiveScreenTab('react');
                }}
                onMouseEnter={playHoverSound}
                className={`px-3 py-1 rounded-lg text-xs font-mono transition-all ${
                  activeScreenTab === 'react'
                    ? 'bg-[#D90429] text-white font-bold'
                    : 'text-[#B8B8B8] hover:text-white'
                }`}
              >
                React UI
              </button>
              <button
                onClick={() => {
                  playClickSound();
                  setActiveScreenTab('terminal');
                }}
                onMouseEnter={playHoverSound}
                className={`px-3 py-1 rounded-lg text-xs font-mono transition-all ${
                  activeScreenTab === 'terminal'
                    ? 'bg-[#D90429] text-white font-bold'
                    : 'text-[#B8B8B8] hover:text-white'
                }`}
              >
                Terminal Output
              </button>
            </div>
          </div>

          {/* Canvas Mount Container */}
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[460px] relative">
            
            {/* Interactive 3D Canvas */}
            <div className="lg:col-span-7 h-[400px] lg:h-full relative overflow-hidden" ref={mountRef}>
              <div className="absolute bottom-4 left-4 z-20 pointer-events-none flex items-center space-x-2 text-[11px] font-mono text-gray-400 bg-[#080808]/80 px-3 py-1.5 rounded-lg border border-[#2C2C2C]">
                <Zap className="w-3.5 h-3.5 text-[#EF233C] animate-pulse" />
                <span>Move mouse to tilt camera in 3D</span>
              </div>
            </div>

            {/* Right Monitor HUD Overlay with Code Snippet */}
            <div className="lg:col-span-5 bg-[#080808]/90 border-t lg:border-t-0 lg:border-l border-[#2C2C2C] p-6 flex flex-col justify-between font-mono text-xs">
              
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#2C2C2C]">
                  <span className="text-[#EF233C] font-bold flex items-center gap-2">
                    <Monitor className="w-4 h-4" />
                    {activeScreenTab === 'python' && 'views/api_v1.py'}
                    {activeScreenTab === 'react' && 'Dashboard.tsx'}
                    {activeScreenTab === 'terminal' && 'Server Terminal'}
                  </span>
                  <span className="text-[10px] text-gray-500">UTF-8 • 100% Uptime</span>
                </div>

                {/* Code Window Display */}
                <div className="p-4 rounded-xl bg-[#111111] border border-[#2C2C2C] text-gray-300 overflow-x-auto leading-relaxed">
                  {activeScreenTab === 'python' && (
                    <pre className="text-emerald-400">
                      <code>{`from rest_framework import viewsets, permissions
from rest_framework.response import Response

class OrbitCandidateViewSet(viewsets.ModelViewSet):
    """
    High-Throughput Candidate Pipeline API
    """
    queryset = Candidate.objects.select_related('job')
    serializer_class = CandidateSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)
        # Trigger async workflow hook`}</code>
                    </pre>
                  )}

                  {activeScreenTab === 'react' && (
                    <pre className="text-cyan-300">
                      <code>{`import { useQuery } from '@tanstack/react-query';
import { fetchOrbitJobs } from '@/services/api';

export const CandidateDashboard = () => {
  const { data: jobs, isLoading } = useQuery({
    queryKey: ['orbit-jobs'],
    queryFn: fetchOrbitJobs,
  });

  return (
    <div className="grid grid-cols-3 gap-6">
      {jobs?.map(job => <JobCard key={job.id} {...job} />)}
    </div>
  );
};`}</code>
                    </pre>
                  )}

                  {activeScreenTab === 'terminal' && (
                    <pre className="text-amber-300">
                      <code>{`[SYSTEM OK] Gunicorn server listening on 0.0.0.0:8000
[POSTGRES] Connection pool initialized (size=20)
[SYSTEM] Worker process ready on 127.0.0.1:8000
[INFO] 127.0.0.1 - "GET /api/v1/projects HTTP/1.1" 200 OK - 14ms
[INFO] 127.0.0.1 - "POST /api/v1/auth/token/refresh" 200 OK - 22ms
[SUCCESS] All health checks passed.`}</code>
                    </pre>
                  )}
                </div>
              </div>

              {/* Bottom Quote inside HUD */}
              <div className="pt-6 border-t border-[#2C2C2C]/80 mt-6 flex items-center justify-between text-[#B8B8B8]">
                <span className="italic text-[11px]">"Clean code creates great products."</span>
                <span className="text-white font-bold">Aliyan Shaikh</span>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
