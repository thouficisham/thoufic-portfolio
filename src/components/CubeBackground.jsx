import { Component, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const GRID = 16;
const COUNT = GRID * GRID;
const CUBE_SIZE = 0.32;
const SPACING = 1.15;
const OFFSET = ((GRID - 1) * SPACING) / 2;

const THEME_COLORS = {
  dark: {
    facesColor: 'rgb(20, 36, 86)',
    facesOpacity: 0.22,
    edgesColor: 'rgb(56, 189, 248)',
    edgesOpacity: 0.2,
  },
  light: {
    facesColor: 'rgb(200, 210, 240)',
    facesOpacity: 0.35,
    edgesColor: 'rgb(79, 70, 229)',
    edgesOpacity: 0.18,
  },
};

const CUBE_GEOMETRY = new THREE.BoxGeometry(CUBE_SIZE, CUBE_SIZE, CUBE_SIZE);

const BASE_COORDS = Array.from({ length: COUNT }, (_, index) => {
  const row = Math.floor(index / GRID);
  const col = index % GRID;
  return {
    x0: col * SPACING - OFFSET,
    z0: row * SPACING - OFFSET,
  };
});

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined;
    }
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event) => setReduced(event.matches);

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }

    mediaQuery.addListener(handleChange);
    return () => mediaQuery.removeListener(handleChange);
  }, []);

  return reduced;
}

class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

function CubeGrid({ resolvedTheme, reducedMotion }) {
  const facesRef = useRef(null);
  const edgesRef = useRef(null);
  const facesMatRef = useRef(null);
  const edgesMatRef = useRef(null);

  const scrollRef = useRef(0);
  const targetScrollRef = useRef(0);
  const pxRef = useRef(0);
  const pzRef = useRef(0);
  const targetPXRef = useRef(0);
  const targetPZRef = useRef(0);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const { camera } = useThree();

  useEffect(() => {
    camera.lookAt(0, 0, 0);
  }, [camera]);

  useEffect(() => {
    const palette = THEME_COLORS[resolvedTheme] ?? THEME_COLORS.dark;
    if (facesMatRef.current) {
      facesMatRef.current.color.set(palette.facesColor);
      facesMatRef.current.opacity = palette.facesOpacity;
    }
    if (edgesMatRef.current) {
      edgesMatRef.current.color.set(palette.edgesColor);
      edgesMatRef.current.opacity = palette.edgesOpacity;
    }
  }, [resolvedTheme]);

  useEffect(() => {
    const faces = facesRef.current;
    const edges = edgesRef.current;
    if (!faces || !edges) return;

    for (let i = 0; i < COUNT; i += 1) {
      const { x0, z0 } = BASE_COORDS[i];
      dummy.position.set(x0, 0, z0);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      faces.setMatrixAt(i, dummy.matrix);
      edges.setMatrixAt(i, dummy.matrix);
    }

    faces.instanceMatrix.needsUpdate = true;
    edges.instanceMatrix.needsUpdate = true;
  }, [dummy, reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return undefined;

    const handleMouseMove = (event) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      targetPXRef.current = ((event.clientX / w) * 2 - 1) * 10;
      targetPZRef.current = -((event.clientY / h) * 2 - 1) * 6;
    };

    const handleScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      targetScrollRef.current = scrollable > 0 ? window.scrollY / scrollable : 0;
    };

    handleScroll();
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [reducedMotion]);

  useFrame((state) => {
    if (reducedMotion) return;

    const faces = facesRef.current;
    const edges = edgesRef.current;
    if (!faces || !edges) return;

    const t = state.clock.getElapsedTime();

    scrollRef.current += (targetScrollRef.current - scrollRef.current) * 0.06;
    pxRef.current += (targetPXRef.current - pxRef.current) * 0.08;
    pzRef.current += (targetPZRef.current - pzRef.current) * 0.08;

    const scroll = scrollRef.current;
    const px = pxRef.current;
    const pz = pzRef.current;
    const angle = scroll * 0.6 + t * 0.02;
    const cosA = Math.cos(angle);
    const sinA = Math.sin(angle);

    for (let i = 0; i < COUNT; i += 1) {
      const { x0, z0 } = BASE_COORDS[i];
      const wave = Math.sin(x0 * 0.5 + t * 0.4) * 0.45 + Math.cos(z0 * 0.5 + t * 0.3) * 0.45;
      const dist = Math.hypot(x0 - px, z0 - pz);
      const ripple = Math.exp(-dist * dist * 0.08) * Math.sin(t * 1.2 - dist * 1.0) * 0.5;
      const y = wave + ripple - scroll * 1.5;
      const scale = 1 + ripple * 0.3;

      const x = x0 * cosA + z0 * sinA;
      const z = -x0 * sinA + z0 * cosA;

      dummy.position.set(x, y, z);
      dummy.rotation.set(0, angle, 0);
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();

      faces.setMatrixAt(i, dummy.matrix);
      edges.setMatrixAt(i, dummy.matrix);
    }

    faces.instanceMatrix.needsUpdate = true;
    edges.instanceMatrix.needsUpdate = true;
  });

  const [initialPalette] = useState(() => THEME_COLORS[resolvedTheme] ?? THEME_COLORS.dark);

  return (
    <>
      <instancedMesh
        ref={facesRef}
        args={[CUBE_GEOMETRY, undefined, COUNT]}
        dispose={null}
        frustumCulled={false}
      >
        <meshBasicMaterial
          ref={facesMatRef}
          color={initialPalette.facesColor}
          opacity={initialPalette.facesOpacity}
          transparent
          depthWrite={false}
        />
      </instancedMesh>

      <instancedMesh
        ref={edgesRef}
        args={[CUBE_GEOMETRY, undefined, COUNT]}
        dispose={null}
        frustumCulled={false}
      >
        <meshBasicMaterial
          ref={edgesMatRef}
          color={initialPalette.edgesColor}
          opacity={initialPalette.edgesOpacity}
          wireframe
          transparent
          depthWrite={false}
        />
      </instancedMesh>
    </>
  );
}

export default function CubeBackground({ resolvedTheme }) {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed inset-0 w-screen h-screen -z-[1] pointer-events-none"
      >
        <CanvasErrorBoundary>
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 6, 12], fov: 50 }}
            gl={{ alpha: true, antialias: true }}
          >
            <CubeGrid resolvedTheme={resolvedTheme} reducedMotion={reducedMotion} />
          </Canvas>
        </CanvasErrorBoundary>
      </div>

      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 35%, var(--bg) 100%)',
        }}
      />
    </>
  );
}
