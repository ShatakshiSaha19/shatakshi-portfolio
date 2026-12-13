"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { activeSection } from "@/lib/store";

const COUNT = 1400;
const ACCENT_RATIO = 0.045;

/* ── deterministic randomness so layouts are stable between renders ── */
function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function gauss(r: () => number) {
  const u = 1 - r();
  const v = r();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

type Layout = Float32Array;

/**
 * One target arrangement per section — the field "re-retrieves" its neighbours as you scroll.
 * Clusters are biased to the right so they sit behind whitespace rather than body text.
 * ~30% of points stay as ambient stragglers in every layout so the space never feels empty.
 */
function buildLayouts(): Record<string, Layout> {
  const r = rng(42);
  const ambient = new Float32Array(COUNT * 3);
  for (let i = 0; i < COUNT; i++) {
    ambient[i * 3] = (r() - 0.5) * 22;
    ambient[i * 3 + 1] = (r() - 0.5) * 13;
    ambient[i * 3 + 2] = (r() - 0.5) * 8 - 1;
  }

  const make = (fn: (i: number, r: () => number) => [number, number, number]) => {
    const out = new Float32Array(COUNT * 3);
    const rr = rng(7 + Math.floor(r() * 1000));
    for (let i = 0; i < COUNT; i++) {
      if (i % 10 < 3) {
        out.set(ambient.subarray(i * 3, i * 3 + 3), i * 3);
        continue;
      }
      const [x, y, z] = fn(i, rr);
      out[i * 3] = x;
      out[i * 3 + 1] = y;
      out[i * 3 + 2] = z;
    }
    return out;
  };

  const clusters = (centers: [number, number, number][], spread: number) =>
    make((i, rr) => {
      const c = centers[i % centers.length];
      return [c[0] + gauss(rr) * spread, c[1] + gauss(rr) * spread * 0.85, c[2] + gauss(rr) * spread];
    });

  return {
    hero: make((_, rr) => [gauss(rr) * 4.2 + 1.2, gauss(rr) * 2.4, gauss(rr) * 2.2 - 0.5]),
    about: clusters([[4.6, 0.6, 0]], 1.25),
    work: clusters(
      [
        [3.4, 1.9, -0.4],
        [5.8, -1.7, 0.3],
      ],
      0.85,
    ),
    more: clusters(
      [
        [2.2, 2.4, 0],
        [4.2, 0.8, -0.5],
        [6.0, -0.9, 0.2],
        [7.6, -2.6, -0.3],
      ],
      0.55,
    ),
    experience: make((_, rr) => {
      const y = (rr() - 0.5) * 11;
      const node = Math.round(y / 2.2) * 2.2;
      const near = rr() < 0.45;
      return [5.6 + gauss(rr) * (near ? 0.35 : 0.06), near ? node + gauss(rr) * 0.3 : y, gauss(rr) * 0.3];
    }),
    skills: (() => {
      const centers: [number, number, number][] = [];
      for (let k = 0; k < 5; k++) {
        const a = (k / 5) * Math.PI * 2 - Math.PI / 2;
        centers.push([4.4 + Math.cos(a) * 2.7, Math.sin(a) * 2.5, (k % 2) - 0.5]);
      }
      return clusters(centers, 0.5);
    })(),
    certifications: make((i, rr) => {
      const cols = 18;
      const cx = (i % cols) - cols / 2;
      const cy = (Math.floor(i / cols) % 12) - 6;
      return [cx * 0.55 + 4 + gauss(rr) * 0.04, cy * 0.55 + gauss(rr) * 0.04, cx * -0.12 + gauss(rr) * 0.05];
    }),
    // a scatter of small "places" joined loosely, like pins on a map
    travels: clusters(
      [
        [1.8, 2.6, -0.6],
        [4.6, 1.2, 0.2],
        [6.9, 2.9, -0.4],
        [3.2, -1.6, 0.4],
        [6.2, -2.4, -0.2],
        [8.2, 0.2, 0.3],
      ],
      0.32,
    ),
    contact: make((_, rr) => {
      const a = rr() * Math.PI * 2;
      const rad = 3.6 + gauss(rr) * 0.22;
      return [Math.cos(a) * rad * 1.5, Math.sin(a) * rad * 0.7, Math.sin(a * 3) * 0.8 + gauss(rr) * 0.2];
    }),
  };
}

function dotTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, "rgba(255,255,255,1)");
  grd.addColorStop(0.45, "rgba(255,255,255,0.9)");
  grd.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function readColors() {
  const s = getComputedStyle(document.documentElement);
  return {
    base: new THREE.Color(s.getPropertyValue("--particle").trim() || "#ede8df"),
    accent: new THREE.Color(s.getPropertyValue("--particle-accent").trim() || "#c6ff3d"),
    light: document.documentElement.dataset.theme === "light",
  };
}

function Field() {
  const layouts = useMemo(buildLayouts, []);
  const points = useRef<THREE.Points>(null);
  const group = useRef<THREE.Group>(null);
  const material = useRef<THREE.PointsMaterial>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const { viewport } = useThree();

  const { positions, base, speed, phase, colors, texture } = useMemo(() => {
    const r = rng(1234);
    const start = layouts.hero;
    const positions = new Float32Array(start);
    const base = new Float32Array(start);
    const speed = new Float32Array(COUNT);
    const phase = new Float32Array(COUNT);
    for (let i = 0; i < COUNT; i++) {
      speed[i] = 0.55 + r() * 0.9;
      phase[i] = r() * Math.PI * 2;
    }
    return { positions, base, speed, phase, colors: new Float32Array(COUNT * 3), texture: dotTexture() };
  }, [layouts]);

  // colours follow the theme
  useEffect(() => {
    const apply = () => {
      const { base: b, accent, light } = readColors();
      const r = rng(99);
      for (let i = 0; i < COUNT; i++) {
        const c = r() < ACCENT_RATIO ? accent : b;
        colors[i * 3] = c.r;
        colors[i * 3 + 1] = c.g;
        colors[i * 3 + 2] = c.b;
      }
      const geo = points.current?.geometry;
      if (geo) geo.attributes.color.needsUpdate = true;
      if (material.current) material.current.opacity = light ? 0.42 : 0.55;
    };
    apply();
    window.addEventListener("themechange", apply);
    return () => window.removeEventListener("themechange", apply);
  }, [colors]);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  useFrame((state, dt) => {
    const target = layouts[activeSection.get()] ?? layouts.hero;
    const t = state.clock.elapsedTime;
    const k = 1 - Math.exp(-Math.min(dt, 0.05) * 1.6);
    // narrow viewports: pull clusters toward centre so they stay on screen
    const squeeze = Math.min(1, viewport.width / 16);
    for (let i = 0; i < COUNT; i++) {
      const i3 = i * 3;
      const s = k * speed[i];
      base[i3] += (target[i3] * squeeze - base[i3]) * s;
      base[i3 + 1] += (target[i3 + 1] - base[i3 + 1]) * s;
      base[i3 + 2] += (target[i3 + 2] - base[i3 + 2]) * s;
      const p = phase[i];
      positions[i3] = base[i3] + Math.sin(t * 0.25 + p) * 0.09;
      positions[i3 + 1] = base[i3 + 1] + Math.cos(t * 0.21 + p * 1.3) * 0.09;
      positions[i3 + 2] = base[i3 + 2] + Math.sin(t * 0.18 + p * 0.7) * 0.06;
    }
    const geo = points.current?.geometry;
    if (geo) geo.attributes.position.needsUpdate = true;
    if (group.current) {
      group.current.rotation.y += (pointer.current.x * 0.08 - group.current.rotation.y) * 0.03;
      group.current.rotation.x += (pointer.current.y * 0.05 - group.current.rotation.x) * 0.03;
    }
  });

  return (
    <group ref={group}>
      <points ref={points} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          ref={material}
          size={0.055}
          sizeAttenuation
          vertexColors
          transparent
          opacity={0.55}
          depthWrite={false}
          map={texture}
          alphaTest={0.01}
        />
      </points>
    </group>
  );
}

export default function EmbeddingField() {
  const [dpr, setDpr] = useState(1.5);
  const [shown, setShown] = useState(false);
  return (
    <div className="absolute inset-0 transition-opacity duration-[1600ms]" style={{ opacity: shown ? 1 : 0 }}>
      <Canvas
        dpr={[1, dpr]}
        camera={{ position: [0, 0, 10], fov: 50 }}
        gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}
        onCreated={() => requestAnimationFrame(() => setShown(true))}
      >
        <PerformanceMonitor onDecline={() => setDpr(1)} />
        <Field />
      </Canvas>
    </div>
  );
}
