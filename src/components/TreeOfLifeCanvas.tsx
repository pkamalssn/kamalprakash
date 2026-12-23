import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { BRANCH_META, TIMELINE_NODES, type BranchId, type TimelineNode } from '../data/publicProfile';

interface TreeOfLifeCanvasProps {
  activeBranch: BranchId;
  activeNode: TimelineNode | null;
  onSelectNode: (node: TimelineNode) => void;
}

const MOBILE_ANCHOR_IDS = new Set(['kingston', 'kpfx-studio', 'wroom']);

export function TreeOfLifeCanvas({
  activeBranch,
  activeNode,
  onSelectNode,
}: TreeOfLifeCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const labelsRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({ activeBranch, activeNode, onSelectNode });
  stateRef.current = { activeBranch, activeNode, onSelectNode };

  const cameraFlightRef = useRef<{
    flying: boolean;
    camTarget: THREE.Vector3;
    lookTarget: THREE.Vector3;
  }>({
    flying: false,
    camTarget: new THREE.Vector3(...BRANCH_META.all.cam),
    lookTarget: new THREE.Vector3(...BRANCH_META.all.look),
  });

  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    if (activeNode) {
      const p = new THREE.Vector3(...activeNode.pos);
      cameraFlightRef.current.lookTarget.copy(p);
      cameraFlightRef.current.camTarget
        .copy(p)
        .add(new THREE.Vector3(p.x >= 0 ? (isMobile ? 3.2 : 2.8) : (isMobile ? -3.2 : -2.8), 0.9, isMobile ? 6.2 : 4.4));
      cameraFlightRef.current.flying = true;
    } else {
      const meta = BRANCH_META[activeBranch];
      const [cx, cy, cz] = meta.cam;
      cameraFlightRef.current.camTarget.set(cx, cy, isMobile && activeBranch === 'all' ? 24.5 : cz);
      cameraFlightRef.current.lookTarget.set(...meta.look);
      cameraFlightRef.current.flying = true;
    }
  }, [activeBranch, activeNode]);

  useEffect(() => {
    const container = containerRef.current;
    const labelsEl = labelsRef.current;
    if (!container || !labelsEl) return;

    const width = window.innerWidth;
    const height = window.innerHeight;
    const isMobileInit = width < 768;

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.22;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x040507);
    scene.fog = new THREE.FogExp2(0x040507, 0.025);

    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 160);
    camera.position.set(
      BRANCH_META.all.cam[0],
      BRANCH_META.all.cam[1],
      isMobileInit ? 24.5 : BRANCH_META.all.cam[2]
    );

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 4.2;
    controls.maxDistance = 28;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.65;
    controls.target.set(...BRANCH_META.all.look);

    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    const bloom = new UnrealBloomPass(new THREE.Vector2(width, height), 0.98, 0.52, 0.16);
    composer.addPass(bloom);

    const treeGroup = new THREE.Group();
    scene.add(treeGroup);

    const strandMeshes: { mesh: THREE.Mesh; branch: Exclude<BranchId, 'all'>; baseOpacity: number }[] = [];
    const pulseParticles: {
      mesh: THREE.Mesh;
      curve: THREE.CatmullRomCurve3;
      progress: number;
      speed: number;
    }[] = [];

    function createStrand(
      points: THREE.Vector3[],
      branch: Exclude<BranchId, 'all'>,
      opacity: number,
      radius = 0.025,
      pulsesPerStrand = 1
    ) {
      const curve = new THREE.CatmullRomCurve3(points);
      const geo = new THREE.TubeGeometry(curve, 64, radius, 6, false);
      const mat = new THREE.MeshBasicMaterial({
        color: BRANCH_META[branch].hex,
        transparent: true,
        opacity,
      });
      const mesh = new THREE.Mesh(geo, mat);
      treeGroup.add(mesh);
      strandMeshes.push({ mesh, branch, baseOpacity: opacity });

      for (let k = 0; k < pulsesPerStrand; k++) {
        const pulse = new THREE.Mesh(
          new THREE.SphereGeometry(0.072, 8, 8),
          new THREE.MeshBasicMaterial({ color: 0xffffff })
        );
        treeGroup.add(pulse);
        pulseParticles.push({
          mesh: pulse,
          curve,
          progress: Math.random(),
          speed: 0.11 + Math.random() * 0.15,
        });
      }
    }

    // Sacred Trunk (18 braided Yggdrasil strands)
    const branches: Exclude<BranchId, 'all'>[] = ['film', 'kpfx', 'labs'];
    for (let s = 0; s < 18; s++) {
      const a = (s / 18) * Math.PI * 2;
      const r = 0.22 + (s % 3) * 0.14;
      const br = branches[s % 3];
      createStrand(
        [
          new THREE.Vector3(Math.cos(a) * r * 2.5, -6.8, Math.sin(a) * r * 2.5),
          new THREE.Vector3(Math.cos(a + 0.7) * r * 1.1, -3.2, Math.sin(a + 0.7) * r * 1.1),
          new THREE.Vector3(Math.cos(a + 1.4) * r * 0.7, -0.5, Math.sin(a + 1.4) * r * 0.7),
          new THREE.Vector3(Math.cos(a + 2.1) * r * 1.4, 1.8, Math.sin(a + 2.1) * r * 1.4),
        ],
        br,
        0.44,
        0.02,
        1
      );
    }

    // Branch Strands to each Node + Canopy Filaments
    TIMELINE_NODES.forEach((n) => {
      const target = new THREE.Vector3(...n.pos);
      const mid1 = new THREE.Vector3(target.x * 0.34, target.y * 0.3 - 0.9, target.z * 0.34);
      const mid2 = new THREE.Vector3(target.x * 0.72, target.y * 0.74 + 0.35, target.z * 0.72);
      const canopy = new THREE.Vector3(target.x * 1.38, target.y + 2.5, target.z * 1.38);

      createStrand([new THREE.Vector3(0, -1.4, 0), mid1, mid2, target, canopy], n.branch, 0.82, 0.03, 2);

      const offsetMid = mid1.clone().add(new THREE.Vector3(0.38, -0.25, -0.35));
      createStrand([new THREE.Vector3(0, -2.1, 0), offsetMid, target], n.branch, 0.34, 0.016, 1);
    });

    // Interactive 3D Nexus Nodes + Projected Labels
    labelsEl.innerHTML = '';
    const nodeObjects = TIMELINE_NODES.map((n, idx) => {
      const hex = BRANCH_META[n.branch].hex;
      const mesh = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.21, 0),
        new THREE.MeshBasicMaterial({ color: hex })
      );
      mesh.position.set(...n.pos);

      const halo = new THREE.Mesh(
        new THREE.RingGeometry(0.28, 0.34, 24),
        new THREE.MeshBasicMaterial({
          color: 0xffffff,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.6,
        })
      );
      mesh.add(halo);
      treeGroup.add(mesh);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = `node-label-${n.id}`;
      btn.className =
        'pointer-events-auto absolute -translate-x-1/2 -translate-y-[145%] cursor-pointer rounded-full border border-[#F4EFE6]/25 bg-[#06080C]/85 px-3 py-1 font-sans text-[11px] font-semibold tracking-tight text-[#F4EFE6] backdrop-blur-md transition-transform hover:scale-105 hover:border-white whitespace-nowrap';
      btn.innerHTML = `<span style="display:inline-block;width:6px;height:6px;border-radius:50%;background:${BRANCH_META[n.branch].accent};margin-right:6px;vertical-align:middle;"></span>${n.title}`;
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        stateRef.current.onSelectNode(n);
      });
      labelsEl.appendChild(btn);

      return { data: n, idx, mesh, halo, btn };
    });

    // Temporal Dust Field
    const dustGeo = new THREE.BufferGeometry();
    const dustPos = new Float32Array(800 * 3);
    for (let i = 0; i < dustPos.length; i++) dustPos[i] = (Math.random() - 0.5) * 38;
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    const dust = new THREE.Points(
      dustGeo,
      new THREE.PointsMaterial({ color: 0xf59e0b, size: 0.045, transparent: true, opacity: 0.42 })
    );
    scene.add(dust);

    let userInteracting = false;
    const onPointerDown = () => {
      cameraFlightRef.current.flying = false;
      userInteracting = true;
    };
    const onPointerUp = () => {
      userInteracting = false;
    };
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);

    const clock = new THREE.Clock();
    const projVec = new THREE.Vector3();
    let rafId = 0;

    function animate() {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;
      const { activeBranch: curBranch, activeNode: curNode } = stateRef.current;

      for (let i = 0; i < pulseParticles.length; i++) {
        const p = pulseParticles[i];
        p.progress = (p.progress + dt * p.speed) % 1;
        p.curve.getPointAt(p.progress, p.mesh.position);
      }

      for (let i = 0; i < strandMeshes.length; i++) {
        const s = strandMeshes[i];
        const targetOp = curBranch === 'all' || s.branch === curBranch ? s.baseOpacity : s.baseOpacity * 0.2;
        const mat = s.mesh.material as THREE.MeshBasicMaterial;
        mat.opacity += (targetOp - mat.opacity) * 0.08;
      }

      // Continuous organic breathing sway
      treeGroup.rotation.z = Math.sin(t * 0.25) * 0.025;
      dust.rotation.y = t * 0.015;

      // Auto-rotate gently when not locked onto a specific node and not dragging
      controls.autoRotate = !curNode && !userInteracting;
      controls.autoRotateSpeed = curBranch === 'all' ? 0.65 : 0.35;

      if (cameraFlightRef.current.flying) {
        camera.position.lerp(cameraFlightRef.current.camTarget, 0.065);
        controls.target.lerp(cameraFlightRef.current.lookTarget, 0.065);
        if (camera.position.distanceTo(cameraFlightRef.current.camTarget) < 0.08) {
          cameraFlightRef.current.flying = false;
        }
      }
      controls.update();

      const w = window.innerWidth;
      const h = window.innerHeight;
      const isMobile = w < 768;

      for (let i = 0; i < nodeObjects.length; i++) {
        const o = nodeObjects[i];
        o.mesh.rotation.y = t * 1.1;
        o.halo.lookAt(camera.position);

        const isSelected = curNode?.id === o.data.id;
        // Pulsing beacon ring to invite exploration
        const pulseScale = isSelected ? 1.55 : 1 + Math.sin(t * 2.6 + o.idx) * 0.18;
        o.halo.scale.setScalar(pulseScale);
        o.mesh.scale.setScalar(isSelected ? 1.45 : 1.0);

        o.mesh.getWorldPosition(projVec);
        projVec.project(camera);
        const inFront = projVec.z < 1;

        // Smart mobile label culling: avoid overlapping pile-up on small screens
        const showOnMobile =
          !isMobile ||
          isSelected ||
          (curBranch === 'all' ? MOBILE_ANCHOR_IDS.has(o.data.id) : o.data.branch === curBranch);

        const visible = inFront && showOnMobile;
        o.btn.style.display = visible ? 'block' : 'none';
        if (visible) {
          o.btn.style.left = `${(projVec.x * 0.5 + 0.5) * w}px`;
          o.btn.style.top = `${(-projVec.y * 0.5 + 0.5) * h}px`;
          const dim = curBranch === 'all' || o.data.branch === curBranch ? '1' : '0.32';
          o.btn.style.opacity = dim;
          o.btn.style.borderColor = isSelected ? BRANCH_META[o.data.branch].accent : 'rgba(244,239,230,0.24)';
        }
      }

      composer.render();
    }
    animate();

    const onResize = () => {
      const nw = window.innerWidth;
      const nh = window.innerHeight;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
      composer.setSize(nw, nh);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      controls.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      labelsEl.innerHTML = '';
    };
  }, []);

  return (
    <>
      <div ref={containerRef} className="fixed inset-0 z-0 cursor-grab active:cursor-grabbing" />
      <div ref={labelsRef} className="fixed inset-0 z-20 pointer-events-none" />
    </>
  );
}
