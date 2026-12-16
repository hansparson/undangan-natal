"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface ChristmasSceneProps {
  isOpened: boolean;
  storyPulse?: number;
}

function createGlowTexture(innerColor: string, midColor: string): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const gradient = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2
    );
    gradient.addColorStop(0, innerColor);
    gradient.addColorStop(0.35, midColor);
    gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function createStarBurstTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const cx = size / 2;
    const cy = size / 2;

    // Soft golden radial halo
    const halo = ctx.createRadialGradient(cx, cy, 0, cx, cy, cx);
    halo.addColorStop(0, "rgba(255, 250, 224, 1)");
    halo.addColorStop(0.25, "rgba(242, 202, 80, 0.75)");
    halo.addColorStop(0.6, "rgba(212, 175, 55, 0.18)");
    halo.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, size, size);

    // Subtle 4-point star flare
    ctx.save();
    ctx.translate(cx, cy);
    for (let i = 0; i < 2; i++) {
      ctx.rotate((Math.PI / 2) * i);
      const flare = ctx.createLinearGradient(-cx, 0, cx, 0);
      flare.addColorStop(0, "rgba(255, 248, 220, 0)");
      flare.addColorStop(0.42, "rgba(242, 202, 80, 0.35)");
      flare.addColorStop(0.5, "rgba(255, 255, 240, 0.95)");
      flare.addColorStop(0.58, "rgba(242, 202, 80, 0.35)");
      flare.addColorStop(1, "rgba(255, 248, 220, 0)");
      ctx.fillStyle = flare;
      ctx.fillRect(-cx, -2.5, size, 5);
    }
    ctx.restore();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export default function ChristmasScene({
  isOpened,
  storyPulse = 0,
}: ChristmasSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isOpenedRef = useRef(isOpened);
  const pulseTriggerRef = useRef(0);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    isOpenedRef.current = isOpened;
  }, [isOpened]);

  useEffect(() => {
    if (storyPulse > 0) {
      pulseTriggerRef.current = storyPulse;
    }
  }, [storyPulse]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x24050a, 0.042);

    const camera = new THREE.PerspectiveCamera(
      52,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0.6, 11.5);

    const glowTex = createGlowTexture(
      "rgba(255, 248, 225, 1)",
      "rgba(212, 175, 55, 0.55)"
    );
    const bokehTex = createGlowTexture(
      "rgba(255, 224, 136, 0.55)",
      "rgba(212, 175, 55, 0.16)"
    );
    const starTex = createStarBurstTexture();

    // =========================================================================
    // 1. GOLDEN PARTICLE CHRISTMAS TREE (Morphs & disperses on scroll!)
    // =========================================================================
    const treeCount = window.innerWidth < 640 ? 750 : 1000;
    const treeBasePos = new Float32Array(treeCount * 3);
    const treeScatterPos = new Float32Array(treeCount * 3);
    const treeCurrentPos = new Float32Array(treeCount * 3);
    const treeColors = new Float32Array(treeCount * 3);

    const goldPalette = [
      new THREE.Color("#f2ca50"), // bright champagne gold
      new THREE.Color("#d4af37"), // classic gold
      new THREE.Color("#fff4d2"), // warm candlelight ivory
      new THREE.Color("#ff8a8a"), // soft ruby shimmer
      new THREE.Color("#ffe088"), // festive starlight gold
    ];

    const treeHeight = 6.2;
    const treeBaseY = -2.8;

    for (let i = 0; i < treeCount; i++) {
      const t = i / treeCount; // 0 (bottom) -> 1 (top)
      const y = treeBaseY + t * treeHeight;
      const maxRadius = (1 - t) * 2.15 + 0.06;

      // Double-helix spiral + gentle volumetric jitter
      const turns = 7.5;
      const helixOffset = i % 2 === 0 ? 0 : Math.PI;
      const angle = t * Math.PI * 2 * turns + helixOffset + (Math.random() - 0.5) * 0.45;
      const radius = maxRadius * (0.78 + Math.random() * 0.28);

      const bx = Math.cos(angle) * radius;
      const by = y + (Math.random() - 0.5) * 0.14;
      const bz = Math.sin(angle) * radius;

      treeBasePos[i * 3] = bx;
      treeBasePos[i * 3 + 1] = by;
      treeBasePos[i * 3 + 2] = bz;

      treeCurrentPos[i * 3] = bx;
      treeCurrentPos[i * 3 + 1] = by;
      treeCurrentPos[i * 3 + 2] = bz;

      // Scattered galaxy / perimeter framing positions when scrolled
      const scatterAngle = angle + (Math.random() - 0.5) * 2.4;
      const scatterRadius = 3.2 + Math.random() * 5.8;
      treeScatterPos[i * 3] = Math.cos(scatterAngle) * scatterRadius;
      treeScatterPos[i * 3 + 1] = (Math.random() - 0.5) * 11;
      treeScatterPos[i * 3 + 2] = Math.sin(scatterAngle) * scatterRadius - 1.5;

      const color = goldPalette[Math.floor(Math.random() * goldPalette.length)];
      treeColors[i * 3] = color.r;
      treeColors[i * 3 + 1] = color.g;
      treeColors[i * 3 + 2] = color.b;
    }

    const treeGeo = new THREE.BufferGeometry();
    treeGeo.setAttribute("position", new THREE.BufferAttribute(treeCurrentPos, 3));
    treeGeo.setAttribute("color", new THREE.BufferAttribute(treeColors, 3));

    const treeMat = new THREE.PointsMaterial({
      size: window.innerWidth < 640 ? 0.18 : 0.16,
      map: glowTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const treePoints = new THREE.Points(treeGeo, treeMat);
    const treeGroup = new THREE.Group();
    treeGroup.add(treePoints);

    // =========================================================================
    // 1B. TWINKLING CHRISTMAS TREE LIGHTS (Warm Gold, Ruby, Emerald, Ivory)
    // =========================================================================
    const ornamentCount = 48;
    const ornamentBasePos = new Float32Array(ornamentCount * 3);
    const ornamentScatterPos = new Float32Array(ornamentCount * 3);
    const ornamentCurrentPos = new Float32Array(ornamentCount * 3);
    const ornamentColors = new Float32Array(ornamentCount * 3);
    const ornamentPalette = [
      new THREE.Color("#ff5e6c"), // festive ruby red
      new THREE.Color("#34d399"), // warm emerald green
      new THREE.Color("#ffe088"), // bright warm gold
      new THREE.Color("#fff7e0"), // warm candlelight white
    ];

    for (let i = 0; i < ornamentCount; i++) {
      const t = 0.08 + (i / ornamentCount) * 0.84;
      const y = treeBaseY + t * treeHeight;
      const r = (1 - t) * 2.18 + 0.14;
      const angle = t * Math.PI * 2 * 5.2 + i * 0.6;

      const ox = Math.cos(angle) * r;
      const oy = y;
      const oz = Math.sin(angle) * r;

      ornamentBasePos[i * 3] = ox;
      ornamentBasePos[i * 3 + 1] = oy;
      ornamentBasePos[i * 3 + 2] = oz;

      ornamentCurrentPos[i * 3] = ox;
      ornamentCurrentPos[i * 3 + 1] = oy;
      ornamentCurrentPos[i * 3 + 2] = oz;

      const sRadius = 3.5 + Math.random() * 4.5;
      ornamentScatterPos[i * 3] = Math.cos(angle + 1.2) * sRadius;
      ornamentScatterPos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      ornamentScatterPos[i * 3 + 2] = Math.sin(angle + 1.2) * sRadius - 1.5;

      const c = ornamentPalette[i % ornamentPalette.length];
      ornamentColors[i * 3] = c.r;
      ornamentColors[i * 3 + 1] = c.g;
      ornamentColors[i * 3 + 2] = c.b;
    }

    const ornamentGeo = new THREE.BufferGeometry();
    ornamentGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(ornamentCurrentPos, 3)
    );
    ornamentGeo.setAttribute(
      "color",
      new THREE.BufferAttribute(ornamentColors, 3)
    );

    const ornamentMat = new THREE.PointsMaterial({
      size: window.innerWidth < 640 ? 0.38 : 0.34,
      map: glowTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const ornamentPoints = new THREE.Points(ornamentGeo, ornamentMat);
    treeGroup.add(ornamentPoints);

    // =========================================================================
    // 2. STAR OF BETHLEHEM (3D glowing crown at tree apex)
    // =========================================================================
    const starGroup = new THREE.Group();
    starGroup.position.set(0, treeBaseY + treeHeight + 0.35, 0);

    const starCoreGeo = new THREE.OctahedronGeometry(0.24, 0);
    const starCoreMat = new THREE.MeshBasicMaterial({
      color: 0xfff5d6,
      transparent: true,
      opacity: 0.95,
    });
    const starCore = new THREE.Mesh(starCoreGeo, starCoreMat);
    starGroup.add(starCore);

    const starHaloMat = new THREE.SpriteMaterial({
      map: starTex,
      color: 0xf2ca50,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const starHalo = new THREE.Sprite(starHaloMat);
    starHalo.scale.set(2.3, 2.3, 1);
    starGroup.add(starHalo);

    treeGroup.add(starGroup);
    scene.add(treeGroup);

    // =========================================================================
    // 3. DRIFTING SNOWFALL & STARDUST FIELD
    // =========================================================================
    const snowCount = window.innerWidth < 640 ? 220 : 340;
    const snowPos = new Float32Array(snowCount * 3);
    const snowSpeeds = new Float32Array(snowCount);

    for (let i = 0; i < snowCount; i++) {
      snowPos[i * 3] = (Math.random() - 0.5) * 18;
      snowPos[i * 3 + 1] = (Math.random() - 0.5) * 16;
      snowPos[i * 3 + 2] = (Math.random() - 0.5) * 12 - 2;
      snowSpeeds[i] = 0.004 + Math.random() * 0.009;
    }

    const snowGeo = new THREE.BufferGeometry();
    snowGeo.setAttribute("position", new THREE.BufferAttribute(snowPos, 3));

    const snowMat = new THREE.PointsMaterial({
      size: 0.14,
      map: glowTex,
      color: 0xf8f4ec,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const snowPoints = new THREE.Points(snowGeo, snowMat);
    scene.add(snowPoints);

    // =========================================================================
    // 4. WARM CANDLELIGHT BOKEH ORBS (Emphasized around Pastor & Theme sections)
    // =========================================================================
    const bokehCount = 26;
    const bokehPos = new Float32Array(bokehCount * 3);
    const bokehPhases = new Float32Array(bokehCount);

    for (let i = 0; i < bokehCount; i++) {
      // Keep bokeh gently toward the left & right edges so center text stays crystal clear
      const side = i % 2 === 0 ? 1 : -1;
      bokehPos[i * 3] = side * (2.2 + Math.random() * 4.5);
      bokehPos[i * 3 + 1] = (Math.random() - 0.5) * 12;
      bokehPos[i * 3 + 2] = -3 - Math.random() * 4;
      bokehPhases[i] = Math.random() * Math.PI * 2;
    }

    const bokehGeo = new THREE.BufferGeometry();
    bokehGeo.setAttribute("position", new THREE.BufferAttribute(bokehPos, 3));

    const bokehMat = new THREE.PointsMaterial({
      size: 1.5,
      map: bokehTex,
      color: 0xf2ca50,
      transparent: true,
      opacity: 0.25,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const bokehPoints = new THREE.Points(bokehGeo, bokehMat);
    scene.add(bokehPoints);

    // =========================================================================
    // 5. STORYBOOK PAGE-TURN GOLDEN STARDUST BURST
    // =========================================================================
    const burstCount = 90;
    const burstPos = new Float32Array(burstCount * 3);
    const burstVel = new Float32Array(burstCount * 3);

    for (let i = 0; i < burstCount; i++) {
      burstPos[i * 3] = 0;
      burstPos[i * 3 + 1] = 0;
      burstPos[i * 3 + 2] = 0;
      const a = Math.random() * Math.PI * 2;
      const elev = (Math.random() - 0.5) * Math.PI * 0.7;
      const spd = 0.04 + Math.random() * 0.09;
      burstVel[i * 3] = Math.cos(a) * Math.cos(elev) * spd;
      burstVel[i * 3 + 1] = Math.sin(elev) * spd + 0.015;
      burstVel[i * 3 + 2] = Math.sin(a) * Math.cos(elev) * spd;
    }

    const burstGeo = new THREE.BufferGeometry();
    burstGeo.setAttribute("position", new THREE.BufferAttribute(burstPos, 3));

    const burstMat = new THREE.PointsMaterial({
      size: 0.28,
      map: starTex,
      color: 0xffe088,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const burstPoints = new THREE.Points(burstGeo, burstMat);
    scene.add(burstPoints);

    let lastSeenPulse = 0;
    let burstLife = 0;

    // =========================================================================
    // INTERACTIVE SCROLL + TOUCH/POINTER PARALLAX STATE
    // =========================================================================
    let targetScroll = 0;
    let smoothScroll = 0;
    let openBlend = isOpenedRef.current ? 1 : 0;
    let pointerX = 0;
    let pointerY = 0;
    let smoothPointerX = 0;
    let smoothPointerY = 0;

    const updateScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      targetScroll = docHeight > 0 ? Math.min(Math.max(window.scrollY / docHeight, 0), 1) : 0;
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("resize", handleResize);
    updateScroll();

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      const motionScale = prefersReducedMotion ? 0.15 : 1;

      // Smooth interpolation for scroll, open transition, and pointer parallax
      smoothScroll += (targetScroll - smoothScroll) * 0.06;
      const targetOpen = isOpenedRef.current ? 1 : 0;
      openBlend += (targetOpen - openBlend) * 0.045;
      smoothPointerX += (pointerX - smoothPointerX) * 0.05;
      smoothPointerY += (pointerY - smoothPointerY) * 0.05;

      // Scroll-driven scatter curve:
      // 0.00 - 0.22: intact golden Christmas tree
      // 0.22 - 0.65: expands gracefully into celestial golden stardust
      // 0.65 - 1.00: settles softly as a peaceful starry canopy
      const scatter = Math.min(Math.max((smoothScroll - 0.12) / 0.45, 0), 1);
      const easedScatter = scatter * scatter * (3 - 2 * scatter);

      // Update tree particle positions based on scroll scatter
      const posAttr = treeGeo.attributes.position as THREE.BufferAttribute;
      const posArr = posAttr.array as Float32Array;
      for (let i = 0; i < treeCount; i++) {
        const idx = i * 3;
        const bx = treeBasePos[idx];
        const by = treeBasePos[idx + 1];
        const bz = treeBasePos[idx + 2];

        const sx = treeScatterPos[idx];
        const sy = treeScatterPos[idx + 1];
        const sz = treeScatterPos[idx + 2];

        const twinkleWave =
          Math.sin(elapsed * 1.4 + i * 0.13) * 0.03 * motionScale;

        posArr[idx] = bx + (sx - bx) * easedScatter + twinkleWave;
        posArr[idx + 1] = by + (sy - by) * easedScatter + twinkleWave;
        posArr[idx + 2] = bz + (sz - bz) * easedScatter;
      }
      posAttr.needsUpdate = true;

      const midPageFocus = Math.sin(smoothScroll * Math.PI);

      // Update ornament lights positions + gentle twinkle
      const ornAttr = ornamentGeo.attributes.position as THREE.BufferAttribute;
      const ornArr = ornAttr.array as Float32Array;
      for (let i = 0; i < ornamentCount; i++) {
        const idx = i * 3;
        ornArr[idx] =
          ornamentBasePos[idx] +
          (ornamentScatterPos[idx] - ornamentBasePos[idx]) * easedScatter;
        ornArr[idx + 1] =
          ornamentBasePos[idx + 1] +
          (ornamentScatterPos[idx + 1] - ornamentBasePos[idx + 1]) * easedScatter;
        ornArr[idx + 2] =
          ornamentBasePos[idx + 2] +
          (ornamentScatterPos[idx + 2] - ornamentBasePos[idx + 2]) * easedScatter;
      }
      ornAttr.needsUpdate = true;
      ornamentMat.opacity =
        (0.75 + Math.sin(elapsed * 3.2) * 0.22 * motionScale) *
        (1 - midPageFocus * 0.35);

      // Tree rotation accelerates subtly as you scroll
      treeGroup.rotation.y =
        elapsed * 0.18 * motionScale + smoothScroll * Math.PI * 1.6;
      treeGroup.position.y = -0.35 + smoothScroll * 1.4;

      // Dim particles slightly in mid-page so Pastor photo & text stay crystal clear
      treeMat.opacity = 0.9 - midPageFocus * 0.35;

      // Star of Bethlehem gentle pulse & spin
      starCore.rotation.y = elapsed * 0.7 * motionScale;
      starCore.rotation.z = Math.sin(elapsed * 0.9) * 0.2;
      const starPulse = 2.15 + Math.sin(elapsed * 2.4) * 0.28 * motionScale;
      starHalo.scale.set(starPulse, starPulse, 1);
      starGroup.position.y =
        treeBaseY + treeHeight + 0.35 + easedScatter * 1.2;

      // Snowfall drift
      const snowAttr = snowGeo.attributes.position as THREE.BufferAttribute;
      const snowArr = snowAttr.array as Float32Array;
      for (let i = 0; i < snowCount; i++) {
        const idx = i * 3;
        snowArr[idx + 1] -= snowSpeeds[i] * (1 + smoothScroll * 0.8) * motionScale;
        snowArr[idx] += Math.sin(elapsed * 0.5 + i) * 0.002 * motionScale;
        if (snowArr[idx + 1] < -8) {
          snowArr[idx + 1] = 8;
        }
      }
      snowAttr.needsUpdate = true;

      // Warm candlelight bokeh intensifies around Pastor & Map sections
      bokehMat.opacity = 0.22 + midPageFocus * 0.32;
      const bokehAttr = bokehGeo.attributes.position as THREE.BufferAttribute;
      const bokehArr = bokehAttr.array as Float32Array;
      for (let i = 0; i < bokehCount; i++) {
        const idx = i * 3;
        bokehArr[idx + 1] += Math.sin(elapsed * 0.4 + bokehPhases[i]) * 0.003 * motionScale;
      }
      bokehAttr.needsUpdate = true;

      // Trigger golden stardust burst whenever user flips a Bible story page
      if (pulseTriggerRef.current !== lastSeenPulse) {
        lastSeenPulse = pulseTriggerRef.current;
        burstLife = 1.0;
        const bAttr = burstGeo.attributes.position as THREE.BufferAttribute;
        const bArr = bAttr.array as Float32Array;
        for (let i = 0; i < burstCount; i++) {
          const idx = i * 3;
          bArr[idx] = (Math.random() - 0.5) * 0.5;
          bArr[idx + 1] = (Math.random() - 0.5) * 0.5;
          bArr[idx + 2] = 1.5;
        }
        bAttr.needsUpdate = true;
      }

      if (burstLife > 0.01) {
        burstLife *= 0.962;
        const bAttr = burstGeo.attributes.position as THREE.BufferAttribute;
        const bArr = bAttr.array as Float32Array;
        for (let i = 0; i < burstCount; i++) {
          const idx = i * 3;
          bArr[idx] += burstVel[idx] * motionScale;
          bArr[idx + 1] += burstVel[idx + 1] * motionScale;
          bArr[idx + 2] += burstVel[idx + 2] * motionScale;
        }
        bAttr.needsUpdate = true;
        burstMat.opacity = Math.min(burstLife * 1.15, 0.95);
      } else {
        burstMat.opacity = 0;
      }

      // Camera scrollytelling + fly-in on opening
      const baseZ = 11.2 - openBlend * 2.2 - smoothScroll * 1.8;
      const targetCamX =
        Math.sin(smoothScroll * Math.PI * 0.85) * 1.1 + smoothPointerX * 0.45;
      const targetCamY =
        0.55 - smoothScroll * 1.1 - smoothPointerY * 0.3;

      camera.position.x = targetCamX;
      camera.position.y = targetCamY;
      camera.position.z = baseZ;
      camera.lookAt(0, -0.2 + smoothScroll * 0.6, 0);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);

      treeGeo.dispose();
      treeMat.dispose();
      ornamentGeo.dispose();
      ornamentMat.dispose();
      starCoreGeo.dispose();
      starCoreMat.dispose();
      starHaloMat.dispose();
      snowGeo.dispose();
      snowMat.dispose();
      bokehGeo.dispose();
      bokehMat.dispose();
      burstGeo.dispose();
      burstMat.dispose();
      glowTex.dispose();
      bokehTex.dispose();
      starTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at 50% 18%, rgba(122, 18, 34, 0.94) 0%, #3E0711 52%, #1C0307 100%)",
      }}
    >
      {!webglFailed && <div ref={containerRef} className="w-full h-full" />}
      {/* Soft top/bottom vignette to guarantee crisp text contrast on mobile */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(28,3,7,0.38) 0%, rgba(62,7,17,0.12) 40%, rgba(20,2,5,0.58) 100%)",
        }}
      />
    </div>
  );
}
