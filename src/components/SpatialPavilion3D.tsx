import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';

export type CameraPresetKey = 'perspective' | 'courtyard' | 'axonometric' | 'elevation';

interface SpatialPavilion3DProps {
  featured?: React.ReactNode;
  wallHex: string;
  floorHex: string;
  millworkHex: string;
  accentHex: string;
  reducedMotion: boolean;
}

const CAMERA_PRESETS: Record<
  CameraPresetKey,
  { label: string; pos: [number, number, number]; target: [number, number, number] }
> = {
  perspective: {
    label: 'Perspective',
    pos: [10.5, 6.2, 11.4],
    target: [0, 1.4, 0],
  },
  courtyard: {
    label: 'Courtyard',
    pos: [-9.4, 5.4, 13.8],
    target: [0.4, 1.1, -0.4],
  },
  axonometric: {
    label: 'Axonometric',
    pos: [12.5, 11.5, 12.5],
    target: [0, 1.0, 0],
  },
  elevation: {
    label: 'Elevation',
    pos: [0.2, 2.8, 13.8],
    target: [0, 1.6, 0],
  },
};

// Reusable pre-allocated vectors to keep render loop allocation-free
const _targetCamPos = new THREE.Vector3();
const _targetLookAt = new THREE.Vector3();

function detectSoftwareWebGL(): { supported: boolean; isSoftwareGl: boolean } {
  if (typeof document === 'undefined') {
    return { supported: false, isSoftwareGl: true };
  }
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) {
      return { supported: false, isSoftwareGl: true };
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return { supported: true, isSoftwareGl };
  } catch {
    return { supported: false, isSoftwareGl: true };
  }
}

function createProceduralSurfaceTexture(
  baseHex: string,
  kind: 'stone' | 'wood' | 'plaster',
  maxAnisotropy: number,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 256, 256);

    if (kind === 'stone') {
      // Subtle horizontal travertine mineral strata
      for (let i = 0; i < 36; i += 1) {
        const y = (i * 256) / 36;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(37, 37, 34, 0.055)' : 'rgba(255, 252, 245, 0.08)';
        ctx.fillRect(0, y, 256, 2 + (i % 3));
      }
      ctx.strokeStyle = 'rgba(37, 37, 34, 0.12)';
      ctx.lineWidth = 1;
      ctx.strokeRect(0.5, 0.5, 255, 127);
      ctx.strokeRect(0.5, 128.5, 255, 127);
    } else if (kind === 'wood') {
      for (let i = 0; i < 42; i += 1) {
        const y = (i * 256) / 42;
        ctx.fillStyle = i % 3 === 0 ? 'rgba(37, 25, 14, 0.09)' : 'rgba(255, 244, 224, 0.05)';
        ctx.fillRect(0, y, 256, 1.8);
      }
      for (let p = 0; p < 8; p += 1) {
        ctx.strokeStyle = 'rgba(37, 25, 14, 0.16)';
        ctx.beginPath();
        ctx.moveTo(0, p * 32);
        ctx.lineTo(256, p * 32);
        ctx.stroke();
      }
    } else {
      for (let i = 0; i < 120; i += 1) {
        const x = (i * 53) % 256;
        const y = (i * 97) % 256;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(37, 37, 34, 0.03)' : 'rgba(255, 255, 255, 0.04)';
        ctx.fillRect(x, y, 22, 6);
      }
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 2);
  texture.anisotropy = Math.max(1, Math.min(maxAnisotropy, 8));
  texture.needsUpdate = true;
  return texture;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 22, 128, 128, 124);
    grad.addColorStop(0, 'rgba(37, 37, 34, 0.34)');
    grad.addColorStop(0.65, 'rgba(37, 37, 34, 0.12)');
    grad.addColorStop(1, 'rgba(37, 37, 34, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function AxonometricFallbackSVG({
  explodeLevel,
  wallHex,
  floorHex,
  millworkHex,
  accentHex,
}: {
  explodeLevel: number;
  wallHex: string;
  floorHex: string;
  millworkHex: string;
  accentHex: string;
}) {
  const lift = explodeLevel * 48;
  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-[#EFECE5] p-6">
      <svg
        viewBox="0 0 640 400"
        className="h-auto max-h-[360px] w-full max-w-[600px]"
        role="img"
        aria-label="2D architectural exploded axonometric pavilion study"
      >
        {/* Ground shadow */}
        <polygon points="320,355 540,275 320,195 100,275" fill="#252522" fillOpacity="0.09" />
        {/* Layer 1: Site Plinth */}
        <g transform="translate(0, 0)">
          <polygon points="320,338 522,262 320,188 118,262" fill="#D5CCB9" stroke="#252522" strokeWidth="1.2" />
          <polygon points="118,262 320,338 320,352 118,276" fill="#BDB29F" stroke="#252522" strokeWidth="1" />
          <polygon points="522,262 320,338 320,352 522,276" fill="#A69A86" stroke="#252522" strokeWidth="1" />
          {/* Courtyard water inset */}
          <polygon points="245,274 345,238 408,261 308,298" fill="#5D6D72" fillOpacity="0.65" stroke="#252522" strokeWidth="0.9" />
        </g>

        {/* Layer 2: Floor & Structural Walls */}
        <g transform={`translate(0, ${-lift * 0.65})`}>
          <polygon points="320,274 474,218 320,162 166,218" fill={floorHex} stroke="#252522" strokeWidth="1.1" />
          {/* Primary wall */}
          <polygon points="178,214 316,164 316,104 178,154" fill={wallHex} stroke="#252522" strokeWidth="1.2" />
          {/* Millwork core */}
          <polygon points="316,164 416,200 416,142 316,106" fill={millworkHex} stroke="#252522" strokeWidth="1.2" />
          {/* Bronze glazing frame */}
          <polygon points="248,244 378,196 378,144 248,192" fill="#F9F7F2" fillOpacity="0.4" stroke={accentHex} strokeWidth="2" />
        </g>

        {/* Layer 3: Cantilevered Roof Canopy */}
        <g transform={`translate(0, ${-lift * 1.35})`}>
          <polygon points="320,192 508,122 320,56 132,122" fill={wallHex} stroke="#252522" strokeWidth="1.3" />
          <polygon points="132,122 320,192 320,204 132,134" fill={accentHex} stroke="#252522" strokeWidth="1" />
          <polygon points="508,122 320,192 320,204 508,134" fill="#7D6851" stroke="#252522" strokeWidth="1" />
        </g>
      </svg>
      <p className="mt-2 text-xs text-[#57534B]">
        2D Architectural Axonometric Mode · Adjust Exploded Structure slider below
      </p>
    </div>
  );
}

export function SpatialPavilion3D({
  wallHex,
  floorHex,
  millworkHex,
  accentHex,
  reducedMotion,featured,
}: SpatialPavilion3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasMountRef = useRef<HTMLDivElement | null>(null);

  const [explodeLevel, setExplodeLevel] = useState(featured ? .22 : 0);
  const [magnification,zoom]=useState(1);
  const zoomRef=useRef(1);
  useEffect(()=>{zoomRef.current=magnification;sceneApiRef.current?.requestRender()},[magnification]);
  const [cameraPreset, setCameraPreset] = useState<CameraPresetKey>('perspective');
  const [dockOpen, setDockOpen] = useState(true);
  const [viewMode, setViewMode] = useState<'3d' | '2d'>('3d');
  const [webglStatus, setWebglStatus] = useState<'ready' | 'fallback'>('ready');
  const [isVisible, setIsVisible] = useState(true);
  const [entered, setEntered] = useState(() => typeof IntersectionObserver === "undefined");

  const stateRef = useRef({
    explodeTarget: 0,
    explodeCurrent: 0,
    transitionActive: false,
    reducedMotion,
    isVisible: true,
    wallHex,
    floorHex,
    millworkHex,
    accentHex,
  });

  const sceneApiRef = useRef<{
    requestRender: () => void;
    applyPreset: (key: CameraPresetKey) => void;
    updateMaterials: (wall: string, floor: string, millwork: string, accent: string) => void;
  } | null>(null);

  useEffect(() => {
    stateRef.current.explodeTarget = explodeLevel;
    sceneApiRef.current?.requestRender();
  }, [explodeLevel]);

  useEffect(() => {
    stateRef.current.reducedMotion = reducedMotion;
    sceneApiRef.current?.requestRender();
  }, [reducedMotion]);

  useEffect(() => {
    stateRef.current.wallHex = wallHex;
    stateRef.current.floorHex = floorHex;
    stateRef.current.millworkHex = millworkHex;
    stateRef.current.accentHex = accentHex;
    sceneApiRef.current?.updateMaterials(wallHex, floorHex, millworkHex, accentHex);
  }, [wallHex, floorHex, millworkHex, accentHex]);

  // Keyboard shortcut H to toggle Cinema / Zen bottom dock
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!featured &&
        (e.key === 'h' || e.key === 'H') &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        setDockOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Offscreen suspension via IntersectionObserver
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries[0].isIntersecting && entries[0].intersectionRatio>=0.04;
        setIsVisible(visible);
        stateRef.current.isVisible = visible;
        if (visible) {
          setEntered(true);
          sceneApiRef.current?.requestRender();
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!entered || viewMode !== '3d') return;
    const mount = canvasMountRef.current;
    if (!mount) return;

    const probe = detectSoftwareWebGL();
    if (!probe.supported) {
      setWebglStatus('fallback');
      return;
    }

    const isSoftwareGl = probe.isSoftwareGl;
    stateRef.current.transitionActive=false;
    let disposed = false;
    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    const disposables: Array<{ dispose: () => void }> = [];
    const createdTextures: THREE.Texture[] = [];

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(featured?'#171b1b':'#EFECE5');
    scene.fog = new THREE.Fog(featured?'#171b1b':'#EFECE5', 22, 46);

    const width = Math.max(mount.clientWidth, 300);
    const height = Math.max(mount.clientHeight, 360);

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 120);
    camera.position.set(...CAMERA_PRESETS[cameraPreset].pos);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglStatus('fallback');
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = featured ? .91 : 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    mount.innerHTML = '';
    mount.appendChild(renderer.domElement);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.setAttribute(
      'aria-label',
      'Interactive 3D conceptual architectural pavilion model. Drag to orbit, scroll to zoom, or use preset controls below.',
    );

    if(featured)renderer.domElement.setAttribute('aria-label','Courtyard Pavilion. Drag horizontally to orbit or choose a view below.')
    const onContextLost = (event: Event) => {
      event.preventDefault();
      setWebglStatus('fallback');
    };
    const onContextRestored = () => {
      setWebglStatus('ready');
      requestRender();
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    // Mandatory studio environment reflections (RoomEnvironment)
    if(!isSoftwareGl){
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(room, 0.04);
    room.dispose();
    scene.environment = envTarget.texture;
    disposables.push(envTarget);
    pmremGenerator.dispose();
    }

    // 3-Point Warm/Cool Architectural Lighting Rig
    const hemiLight = new THREE.HemisphereLight('#F7F5EF', '#8C8173', 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#FFF1DC', 1.75);
    keyLight.position.set(11, 14, 9);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -10;
    keyLight.shadow.camera.right = 10;
    keyLight.shadow.camera.top = 10;
    keyLight.shadow.camera.bottom = -10;
    keyLight.shadow.camera.near = 2;
    keyLight.shadow.camera.far = 36;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#D8E2EC', 0.65);
    rimLight.position.set(-10, 7, -9);
    scene.add(rimLight);
    if(featured){
      const glow=new THREE.PointLight('#ffc16d',16,7)
      glow.position.set(1.7,2.3,.6)
      scene.add(glow)
      const bounce=new THREE.DirectionalLight('#ffd7ae',1.25)
      bounce.position.set(-6,2,7)
      scene.add(bounce)
    }

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

    // Materials (PBR with distinct roughness/metalness contrast)
    const wallTex = createProceduralSurfaceTexture(stateRef.current.wallHex, 'stone', maxAnisotropy);
    const floorTex = createProceduralSurfaceTexture(stateRef.current.floorHex, 'wood', maxAnisotropy);
    const millworkTex = createProceduralSurfaceTexture(stateRef.current.millworkHex, 'wood', maxAnisotropy);
    createdTextures.push(wallTex, floorTex, millworkTex);

    const plinthMat = new THREE.MeshStandardMaterial({
      color: '#D4CBBC',
      roughness: 0.88,
      metalness: 0.02,
    });
    const wallMat = new THREE.MeshStandardMaterial({
      color: '#FFFFFF',
      map: wallTex,
      roughness: 0.82,
      metalness: 0.04,
    });
    const floorMat = new THREE.MeshStandardMaterial({
      color: '#FFFFFF',
      map: floorTex,
      roughness: 0.56,
      metalness: 0.04,
    });
    const millworkMat = new THREE.MeshStandardMaterial({
      color: '#FFFFFF',
      map: millworkTex,
      roughness: 0.48,
      metalness: 0.06,
    });
    const bronzeMat = new THREE.MeshPhysicalMaterial({
      color: stateRef.current.accentHex,
      roughness: 0.24,
      metalness: isSoftwareGl ? 0.52 : 0.9,
      anisotropy: 0.7,
    });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: '#E6ECEC',
      roughness: 0.08,
      metalness: 0.05,
      transmission: isSoftwareGl ? 0 : 0.72,
      ior: 1.52,
      thickness: 0.4,
      transparent: true,
      opacity: isSoftwareGl ? 0.34 : 0.86,
      depthWrite: false,
    });
    const waterMat = new THREE.MeshPhysicalMaterial({
      color: '#35656b',
      roughness: 0.1,
      metalness: 0.15,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    });
    const foliageMat = new THREE.MeshStandardMaterial({
      color: '#6E7A61',
      roughness: 0.86,
      metalness: 0.0,
    });
    const trunkMat = new THREE.MeshStandardMaterial({
      color: '#5C4A3B',
      roughness: 0.9,
      metalness: 0.0,
    });
    disposables.push(
      plinthMat,
      wallMat,
      floorMat,
      millworkMat,
      bronzeMat,
      glassMat,
      waterMat,
      foliageMat,
      trunkMat,
    );

    // Ground Contact Shadow Plane
    const shadowTex = createContactShadowTexture();
    createdTextures.push(shadowTex);
    const contactPlaneGeo = new THREE.PlaneGeometry(17, 15);
    const contactPlaneMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.6,
    });
    disposables.push(contactPlaneGeo, contactPlaneMat);
    const contactPlane = new THREE.Mesh(contactPlaneGeo, contactPlaneMat);
    contactPlane.rotation.x = -Math.PI / 2;
    contactPlane.position.y = -0.02;
    scene.add(contactPlane);

    // Subtle architectural drafting floor grid
    const gridHelper = new THREE.GridHelper(24, 24, '#A89A86', '#D5CDC0');
    gridHelper.position.y = -0.03;
    if(featured){gridHelper.material.transparent=true;gridHelper.material.opacity=.105}
    scene.add(gridHelper);
    disposables.push(gridHelper.geometry,gridHelper.material);

    // Composite 12+ Part Procedural Architectural Pavilion (THREE.Group)
    const pavilionRoot = new THREE.Group();
    scene.add(pavilionRoot);

    const addBox = (
      parent: THREE.Object3D,
      w: number,
      h: number,
      d: number,
      mat: THREE.Material,
      x: number,
      y: number,
      z: number,
      cast = true,
      receive = true,
    ) => {
      const geo = new THREE.BoxGeometry(w, h, d);
      disposables.push(geo);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, y, z);
      mesh.castShadow = cast;
      mesh.receiveShadow = receive;
      parent.add(mesh);
      return mesh;
    };

    // Layer 0: Site Plinth & Courtyard Basin (grounded at y = 0)
    const layerPlinth = new THREE.Group();
    addBox(layerPlinth, 10.6, 0.36, 8.2, plinthMat, 0, 0.18, 0, true, true);
    // Step down threshold
    addBox(layerPlinth, 3.8, 0.18, 0.9, plinthMat, 2.2, 0.09, 4.45, true, true);
    // Recessed reflecting pool rim + mirror water plane
    addBox(layerPlinth, 4.4, 0.08, 3.2, waterMat, -2.2, 0.39, 1.8, false, true);
    addBox(layerPlinth, 4.6, 0.1, 0.14, bronzeMat, -2.2, 0.39, 3.45, true, true);
    addBox(layerPlinth, 0.14, 0.1, 3.34, bronzeMat, -4.45, 0.39, 1.8, true, true);
    pavilionRoot.add(layerPlinth);

    // Layer 1: Interior Floor Plane & Courtyard Olive Tree
    const layerFloor = new THREE.Group();
    addBox(layerFloor, 5.4, 0.1, 6.2, floorMat, 1.9, 0.43, -0.4, false, true);
    addBox(layerFloor, 3.6, 0.1, 2.8, floorMat, -2.4, 0.43, -2.1, false, true);

    // Sculptural courtyard olive tree planter + multi-part canopy
    addBox(layerFloor, 1.4, 0.24, 1.4, plinthMat, -3.5, 0.48, -0.4, true, true);
    const trunkGeo = new THREE.CylinderGeometry(0.06, 0.1, 1.45, 10);
    disposables.push(trunkGeo);
    const trunkMesh = new THREE.Mesh(trunkGeo, trunkMat);
    trunkMesh.position.set(-3.5, 1.24, -0.4);
    trunkMesh.rotation.z = 0.08;
    trunkMesh.castShadow = true;
    layerFloor.add(trunkMesh);

    const canopyOffsets: Array<[number, number, number, number]> = [
      [-3.55, 2.05, -0.4, 0.52],
      [-3.18, 1.92, -0.25, 0.38],
      [-3.82, 1.88, -0.58, 0.36],
      [-3.45, 2.25, -0.52, 0.34],
    ];
    canopyOffsets.forEach(([cx, cy, cz, r]) => {
      const geo = new THREE.DodecahedronGeometry(r, 1);
      disposables.push(geo);
      const leaf = new THREE.Mesh(geo, foliageMat);
      leaf.position.set(cx, cy, cz);
      leaf.scale.set(1.15, 0.72, 1.05);
      leaf.castShadow = true;
      layerFloor.add(leaf);
    });
    pavilionRoot.add(layerFloor);

    // Layer 2: Primary Structural Shear Walls & Fluted Walnut Core
    const layerWalls = new THREE.Group();
    // Rear spine shear wall
    addBox(layerWalls, 9.0, 2.75, 0.38, wallMat, 0.3, 1.85, -3.35);
    // Right flank travertine wall
    addBox(layerWalls, 0.38, 2.75, 5.6, wallMat, 4.6, 1.85, -0.7);
    // Left gallery wing shear wall
    addBox(layerWalls, 0.36, 2.75, 2.9, wallMat, -4.15, 1.85, -2.0);
    // Fluted interior walnut acoustic millwork core
    addBox(layerWalls, 2.4, 2.58, 0.55, millworkMat, 1.4, 1.76, -1.6);
    for (let i = -5; i <= 5; i += 1) {
      addBox(layerWalls, 0.06, 2.54, 0.08, bronzeMat, 1.4 + i * 0.2, 1.76, -1.3);
    }
    // Monolithic sculptural hearth plinth inside living zone
    addBox(layerWalls, 1.7, 0.55, 0.8, plinthMat, 2.6, 0.74, 0.6);
    // Timber fins follow the east facade and cast shade across the glazing.
    for(let n=0;n<13;n++){
      addBox(layerWalls,.14,2.68,.08,millworkMat,4.86,1.83,-.61+n*.21)
    }
    addBox(layerWalls, .14, .15, 5.55, bronzeMat, 4.82, .57, -.7)
    pavilionRoot.add(layerWalls);

    // Layer 3: Glazing Enclosures & Brushed Bronze Mullions
    const layerGlazing = new THREE.Group();
    const frontGlass = addBox(layerGlazing, 4.8, 2.62, 0.06, glassMat, 2.0, 1.78, 2.1, false, false);
    frontGlass.renderOrder = 2;
    const courtGlass = addBox(layerGlazing, 0.06, 2.62, 3.4, glassMat, -0.5, 1.78, 0.4, false, false);
    courtGlass.renderOrder = 2;

    // Vertical slender bronze mullions
    for (let m = 0; m <= 4; m += 1) {
      addBox(layerGlazing, 0.06, 2.68, 0.1, bronzeMat, -0.4 + m * 1.2, 1.8, 2.1);
    }
    for (let m = 0; m <= 3; m += 1) {
      addBox(layerGlazing, 0.1, 2.68, 0.06, bronzeMat, -0.5, 1.8, -1.2 + m * 1.1);
    }
    pavilionRoot.add(layerGlazing);

    // Layer 4: Cantilevered Roof Canopy, Natural Oak Soffit & Timber Pergola
    const layerRoof = new THREE.Group();
    // Envelope wraps an open court for the olive tree and exposed pergola.
    function roofBay(w:number,d:number,x:number,z:number){
      addBox(layerRoof,w,.36,d,wallMat,x,3.42,z)
      addBox(layerRoof,w-.04,.08,d-.04,floorMat,x,3.21,z,false,true)
      addBox(layerRoof,w+.01,.055,d+.01,bronzeMat,x,3.62,z,false,false)
      addBox(layerRoof,w-.12,.02,d-.12,wallMat,x,3.66,z,false,false)
    }
    roofBay(6.45,7.6,2.225,-.35)
    roofBay(3.95,2.58,-2.975,-2.86)
    addBox(layerRoof,.16,.32,5.02,millworkMat,-4.87,3.4,.94)
    addBox(layerRoof,3.8,.32,.16,millworkMat,-2.9,3.4,3.37)
    // Slatted timber courtyard shade pergola extending over reflecting edge
    for (let s = 0; s < 9; s += 1) {
      addBox(layerRoof, 0.1, 0.16, 2.6, millworkMat, -4.5 + s * 0.42, 3.32, 2.05);
    }
    addBox(layerRoof,3.86,.16,.12,millworkMat,-2.93,3.32,.75)
    pavilionRoot.add(layerRoof);

    // Orbit Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...CAMERA_PRESETS[cameraPreset].target);
    if(featured){
      controls.enableZoom=false
      renderer.domElement.style.touchAction='pan-y pinch-zoom'
    }
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 7.5;
    controls.maxDistance = 22;
    controls.minPolarAngle = 0.25;
    controls.maxPolarAngle = Math.PI / 2 - 0.06;
    controls.update();

    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) return;
          const status = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
          if (status === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 6);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 6);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    }

    function applyExplodePositions(e: number) {
      layerPlinth.position.y = 0;
      layerFloor.position.y = e * 0.65;
      layerWalls.position.y = e * 1.45;
      layerGlazing.position.y = e * 2.25;
      layerRoof.position.y = e * 3.15;
    }

    function requestRender() {
      if (disposed || !stateRef.current.isVisible) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        if (disposed) return;
        renderDirty = false;
        const dt = Math.min(clock.getDelta(), 0.05);
        const st = stateRef.current;
        let stillAnimating = false;

        // Smooth exponential damping for exploded architectural strata
        if (st.reducedMotion) {
          st.explodeCurrent = st.explodeTarget;
        } else if (Math.abs(st.explodeCurrent - st.explodeTarget) > 0.002) {
          st.explodeCurrent = THREE.MathUtils.damp(st.explodeCurrent, st.explodeTarget, 7, dt);
          stillAnimating = true;
        } else {
          st.explodeCurrent = st.explodeTarget;
        }
        applyExplodePositions(st.explodeCurrent);

        // Smooth scripted camera transition (canceled immediately on manual OrbitControls start)
        if (st.transitionActive) {
          if (st.reducedMotion) {
            camera.position.copy(_targetCamPos);
            controls.target.copy(_targetLookAt);
            st.transitionActive = false;
          } else {
            const alpha = 1 - Math.exp(-6.5 * dt);
            camera.position.lerp(_targetCamPos, alpha);
            controls.target.lerp(_targetLookAt, alpha);
            if (
              camera.position.distanceTo(_targetCamPos) < 0.03 &&
              controls.target.distanceTo(_targetLookAt) < 0.03
            ) {
              camera.position.copy(_targetCamPos);
              controls.target.copy(_targetLookAt);
              st.transitionActive = false;
            } else {
              stillAnimating = true;
            }
          }
        }

        const dampingMoved = controls.update();
        if (dampingMoved && !isSoftwareGl) {
          stillAnimating = true;
        }

        if(featured){
          // Keep the entire plinth framed in portrait and leave room for the raised roof.
          const aspect=camera.aspect
          camera.zoom=zoomRef.current*Math.min(.91,aspect/1.56)*Math.min(1,camera.position.distanceTo(controls.target)/15.6)/(1+.22*st.explodeCurrent)
          camera.updateProjectionMatrix()
          pavilionRoot.position.y=.36-1.25*st.explodeCurrent
          gridHelper.position.y=pavilionRoot.position.y-.03
          contactPlane.position.y=pavilionRoot.position.y-.02
        }
        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (renderDirty || stillAnimating) {
            requestRender();
          }
        };

        if (isSoftwareGl) {
          afterDraw(done);
        } else {
          done();
        }
      });
    }

    controls.addEventListener('start', () => {
      stateRef.current.transitionActive = false;
    });
    controls.addEventListener('change', () => {
      requestRender();
    });

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry || disposed) return;
      const w = Math.max(Math.floor(entry.contentRect.width), 280);
      const h = Math.max(Math.floor(entry.contentRect.height), 340);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    });
    resizeObserver.observe(mount);

    sceneApiRef.current = {
      requestRender,
      applyPreset: (key: CameraPresetKey) => {
        const preset = CAMERA_PRESETS[key];
        _targetCamPos.set(...preset.pos);
        _targetLookAt.set(...preset.target);
        stateRef.current.transitionActive = true;
        requestRender();
      },
      updateMaterials: (wall: string, floor: string, millwork: string, accent: string) => {
        const nextWallTex = createProceduralSurfaceTexture(wall, 'stone', maxAnisotropy);
        const nextFloorTex = createProceduralSurfaceTexture(floor, 'wood', maxAnisotropy);
        const nextMillTex = createProceduralSurfaceTexture(millwork, 'wood', maxAnisotropy);

        wallMat.map?.dispose();
        floorMat.map?.dispose();
        millworkMat.map?.dispose();

        wallMat.map = nextWallTex;
        floorMat.map = nextFloorTex;
        millworkMat.map = nextMillTex;
        wallMat.needsUpdate = true;
        floorMat.needsUpdate = true;
        millworkMat.needsUpdate = true;
        bronzeMat.color.set(accent);
        createdTextures.splice(0,3,nextWallTex,nextFloorTex,nextMillTex);
        requestRender();
      },
    };

    requestRender();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      createdTextures.forEach((t) => t.dispose());
      disposables.forEach((item) => item.dispose());
      renderer.dispose();
      renderer.domElement.remove();
      sceneApiRef.current = null;
    };
  }, [viewMode, entered]);

  const handleSelectPreset = (key: CameraPresetKey) => {
    setCameraPreset(key);
    sceneApiRef.current?.applyPreset(key);
  };

  const handleResetView = () => {
    zoom(1);
    setExplodeLevel(0);
    setCameraPreset('perspective');
    sceneApiRef.current?.applyPreset('perspective');
  };

  const showFallback = viewMode === '2d' || webglStatus === 'fallback';

  if(featured)return <div ref={containerRef} className="pav-grid">
    <div className="pav-title">
      <span className="caps">Interactive study &nbsp; / &nbsp; {showFallback?'2D':'3D'}</span>
      <h2>Courtyard <i>Pavilion</i></h2>
    </div>
    <div className="pav-view">
      <div className="pav-canvas">
       {showFallback ? <AxonometricFallbackSVG {...{explodeLevel,wallHex,floorHex,millworkHex,accentHex}}/> :
        <div ref={canvasMountRef} className="orbit-surface"/>}
       {!showFallback&&<div className="pav-zoom">
         <button aria-label="Zoom in" disabled={magnification>=1.8} onClick={()=>zoom(v=>Math.min(1.8,v+.2))}>+</button>
         <button aria-label="Zoom out" disabled={magnification<=.7} onClick={()=>zoom(v=>Math.max(.7,v-.2))}>−</button>
       </div>}
       <button className="pav-reset" aria-label="Reset model" onClick={handleResetView}><RotateCcw size={16}/></button>
      </div>
      <div className="pav-angles" hidden={webglStatus==="fallback"}>
       {!showFallback&&(Object.keys(CAMERA_PRESETS) as CameraPresetKey[]).map(key=>
         <button key={key} aria-pressed={cameraPreset===key} onClick={()=>handleSelectPreset(key)}>{CAMERA_PRESETS[key].label}</button>)}
       {webglStatus==='ready'&&<button onClick={()=>setViewMode(showFallback?'3d':'2d')}>{showFallback?'Return to 3D':'2D view'}</button>}
      </div>
    </div>
    <div className="pav-settings">
      <p>{showFallback?'Slide to separate the layers of the pavilion.':'Drag to rotate the model. Lift the roof to see how the rooms open onto the courtyard.'}</p>
      <label htmlFor="pav-layers">Separate layers <span>{Math.round(100*explodeLevel)}%</span></label>
      <input id="pav-layers" type="range" min="0" max="100" value={Math.round(explodeLevel*100)} onChange={e=>setExplodeLevel(+e.target.value/100)}/>
      {featured}
    </div>
   </div>
  return (
    <div
      ref={containerRef}
      className="relative h-[500px] w-full overflow-hidden border border-[#252522]/15 bg-[#EFECE5] sm:h-[580px]"
    >
      {/* Minimal Top-Left Spec Label (Zero Occlusion of Center 3D Model) */}
      <div className="pointer-events-none absolute left-4 top-4 z-10 max-w-[260px] bg-[#F9F7F2]/92 px-3.5 py-2.5 border border-[#252522]/12">
        <p className="font-serif text-base text-[#252522]">Courtyard Pavilion Massing</p>
        <p className="text-[11px] text-[#57534B]">
          {showFallback
            ? '2D Axonometric Fallback Active'
            : isVisible
              ? 'Drag to orbit · Scroll to zoom'
              : 'Paused offscreen'}
        </p>
      </div>

      {/* Dedicated Isolated WebGL Canvas Container OR 2D Axonometric Fallback */}
      {showFallback ? (
        <AxonometricFallbackSVG
          explodeLevel={explodeLevel}
          wallHex={wallHex}
          floorHex={floorHex}
          millworkHex={millworkHex}
          accentHex={accentHex}
        />
      ) : (
        <div ref={canvasMountRef} className="h-full w-full cursor-grab active:cursor-grabbing" />
      )}

      {/* Unified Collapsible Bottom Control Dock (Zero backdrop-filter over WebGL) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-4 z-20 flex flex-col items-center px-3">
        <button
          type="button"
          onClick={() => setDockOpen((prev) => !prev)}
          aria-expanded={dockOpen}
          className="pointer-events-auto inline-flex min-h-[34px] items-center gap-1.5 border border-b-0 border-[#252522]/18 bg-[#F9F7F2] px-3.5 py-1 text-[11px] font-medium text-[#252522] transition-colors hover:bg-[#EDE8DF]"
        >
          {dockOpen ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronUp className="h-3.5 w-3.5" />}
          <span>{dockOpen ? 'Hide Controls' : 'Show Controls'}</span>
        </button>

        {dockOpen && (
          <div className="pointer-events-auto flex w-full max-w-[860px] flex-wrap items-center justify-between gap-4 border border-[#252522]/18 bg-[#F9F7F2] px-4 py-3 text-[#252522] shadow-sm">
            {/* Exploded Architectural Layers Slider */}
            <div className="flex min-w-[200px] flex-1 items-center gap-3">
              <label
                htmlFor="pavilion-explode-slider"
                className="whitespace-nowrap text-xs font-medium text-[#252522]"
              >
                Explode Layers
              </label>
              <input
                id="pavilion-explode-slider"
                type="range"
                min={0}
                max={100}
                value={Math.round(explodeLevel * 100)}
                onChange={(e) => setExplodeLevel(Number(e.target.value) / 100)}
                className="h-1.5 flex-1 accent-[#8B7257]"
              />
              <span className="w-9 text-right text-xs text-[#57534B] tabular-nums">
                {Math.round(explodeLevel * 100)}%
              </span>
            </div>

            {/* Camera Angle Presets */}
            {!showFallback && (
              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Camera angle presets">
                {(Object.keys(CAMERA_PRESETS) as CameraPresetKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handleSelectPreset(key)}
                    aria-pressed={cameraPreset === key}
                    className={`min-h-[34px] whitespace-nowrap px-2.5 py-1 text-xs font-medium transition-colors ${
                      cameraPreset === key
                        ? 'bg-[#252522] text-[#F9F7F2]'
                        : 'border border-[#252522]/15 bg-[#EDE8DF]/60 text-[#252522] hover:bg-[#EDE8DF]'
                    }`}
                  >
                    {CAMERA_PRESETS[key].label}
                  </button>
                ))}
              </div>
            )}

            {/* Mode Toggle & Reset */}
            <div className="flex items-center gap-2">
              {webglStatus === 'ready' && (
                <button
                  type="button"
                  onClick={() => setViewMode((m) => (m === '3d' ? '2d' : '3d'))}
                  className="min-h-[34px] whitespace-nowrap border border-[#252522]/15 bg-[#EDE8DF]/60 px-3 py-1 text-xs font-medium text-[#252522] hover:bg-[#EDE8DF]"
                >
                  {viewMode === '3d' ? '2D Fallback' : '3D View'}
                </button>
              )}
              <button
                type="button"
                onClick={handleResetView}
                aria-label="Reset 3D architectural model view"
                className="inline-flex min-h-[34px] items-center gap-1.5 whitespace-nowrap border border-[#252522]/20 bg-[#F9F7F2] px-3 py-1 text-xs font-medium text-[#252522] hover:bg-[#EDE8DF]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset View</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
