import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
  pulseSpeed: number;
  pulsePhase: number;
  depth: number;
}

const PARTICLE_COLORS = [
  '255, 148, 54',  // Kesar / Saffron
  '255, 196, 107', // Warm gold
  '52, 211, 153',  // Vibrant emerald
  '16, 185, 129',  // Army emerald
  '225, 65, 78',   // Soft crimson accent
];

export function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const orbKesarRef = useRef<HTMLDivElement>(null);
  const orbEmeraldRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;
    let isRunning = true;

    const pointer = {
      x: width * 0.55,
      y: height * 0.35,
      targetX: width * 0.55,
      targetY: height * 0.35,
      active: false,
    };

    let scrollY = window.scrollY;
    let smoothScroll = scrollY;
    let time = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const particleCount = width < 640 ? 34 : 68;
    const particles: Particle[] = Array.from({ length: particleCount }, (_, i) => {
      const color = PARTICLE_COLORS[i % PARTICLE_COLORS.length];
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: -0.18 - Math.random() * 0.38,
        radius: 1.4 + Math.random() * 2.6,
        color,
        alpha: 0.35 + Math.random() * 0.45,
        pulseSpeed: 0.015 + Math.random() * 0.025,
        pulsePhase: Math.random() * Math.PI * 2,
        depth: 0.5 + Math.random() * 0.9,
      };
    });

    const handlePointerMove = (e: PointerEvent) => {
      pointer.targetX = e.clientX;
      pointer.targetY = e.clientY;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handleScroll = () => {
      scrollY = window.scrollY;
    };

    const handleVisibility = () => {
      isRunning = !document.hidden;
      if (isRunning && !prefersReduced && !rafId) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    const drawWaves = (t: number, sOffset: number) => {
      const waveConfigs = [
        {
          yBase: height * 0.28 + ((sOffset * -0.06) % 80),
          amp: 46,
          freq: 0.0022,
          speed: 0.55,
          color: 'rgba(255, 136, 38, 0.14)',
          stroke: 'rgba(255, 168, 76, 0.42)',
        },
        {
          yBase: height * 0.56 + ((sOffset * -0.09) % 100),
          amp: 54,
          freq: 0.0019,
          speed: -0.44,
          color: 'rgba(16, 185, 129, 0.14)',
          stroke: 'rgba(52, 211, 153, 0.4)',
        },
        {
          yBase: height * 0.8 + ((sOffset * -0.05) % 60),
          amp: 38,
          freq: 0.0026,
          speed: 0.36,
          color: 'rgba(190, 28, 40, 0.1)',
          stroke: 'rgba(255, 148, 54, 0.26)',
        },
      ];

      waveConfigs.forEach((w, idx) => {
        ctx.beginPath();
        const step = width < 640 ? 28 : 18;
        ctx.moveTo(0, height);
        for (let x = 0; x <= width + step; x += step) {
          const pointerPull = pointer.active
            ? Math.exp(-Math.pow((x - pointer.x) / 240, 2)) *
              ((pointer.y - w.yBase) * 0.16)
            : 0;
          const y =
            w.yBase +
            Math.sin(x * w.freq + t * w.speed + idx * 1.4) * w.amp +
            Math.cos(x * w.freq * 0.5 - t * 0.32) * (w.amp * 0.38) +
            pointerPull;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fillStyle = w.color;
        ctx.fill();

        // Crisp glowing wave crest
        ctx.beginPath();
        for (let x = 0; x <= width + step; x += step) {
          const pointerPull = pointer.active
            ? Math.exp(-Math.pow((x - pointer.x) / 240, 2)) *
              ((pointer.y - w.yBase) * 0.16)
            : 0;
          const y =
            w.yBase +
            Math.sin(x * w.freq + t * w.speed + idx * 1.4) * w.amp +
            Math.cos(x * w.freq * 0.5 - t * 0.32) * (w.amp * 0.38) +
            pointerPull;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = w.stroke;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      });
    };

    const draw = () => {
      if (!isRunning) {
        rafId = 0;
        return;
      }

      time += 0.016;
      pointer.x += (pointer.targetX - pointer.x) * 0.08;
      pointer.y += (pointer.targetY - pointer.y) * 0.08;
      smoothScroll += (scrollY - smoothScroll) * 0.08;

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${pointer.x - 360}px, ${pointer.y - 360}px, 0)`;
      }
      if (orbKesarRef.current) {
        const shiftY = smoothScroll * -0.14;
        orbKesarRef.current.style.transform = `translate3d(${Math.sin(time * 0.38) * 44}px, ${shiftY + Math.cos(time * 0.28) * 32}px, 0)`;
      }
      if (orbEmeraldRef.current) {
        const shiftY = smoothScroll * -0.1;
        orbEmeraldRef.current.style.transform = `translate3d(${Math.cos(time * 0.34) * 52}px, ${shiftY + Math.sin(time * 0.3) * 36}px, 0)`;
      }

      ctx.clearRect(0, 0, width, height);

      // 1. Dynamic flowing tricolor energy waves
      drawWaves(time, smoothScroll);

      // 2. Update & render glowing drifting particles
      const maxConnectDist = width < 640 ? 105 : 150;
      const mouseDist = 195;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx * p.depth;
        p.y += p.vy * p.depth;
        p.pulsePhase += p.pulseSpeed;

        // Gentle magnetic pull/swirl near cursor
        if (pointer.active) {
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < mouseDist && dist > 1) {
            const force = (1 - dist / mouseDist) * 0.055;
            p.x += dx * force * 0.65;
            p.y += dy * force * 0.65;

            // Connect cursor to nearby glowing particles
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(${p.color}, ${(1 - dist / mouseDist) * 0.48})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        // Wrap around viewport seamlessly
        if (p.y < -12) {
          p.y = height + 12;
          p.x = Math.random() * width;
        }
        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;

        // Subtle constellation lines between close particles
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxConnectDist) {
            const lineAlpha = (1 - dist / maxConnectDist) * 0.24;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${p.color}, ${lineAlpha})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }

        const pulse = 0.65 + 0.35 * Math.sin(p.pulsePhase);
        const radius = p.radius * pulse;
        const glowRadius = radius * 4.2;

        // Soft outer glow halo
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glowRadius);
        grad.addColorStop(0, `rgba(${p.color}, ${Math.min(1, p.alpha * 1.25 * pulse)})`);
        grad.addColorStop(0.4, `rgba(${p.color}, ${p.alpha * 0.35 * pulse})`);
        grad.addColorStop(1, `rgba(${p.color}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, glowRadius, 0, Math.PI * 2);
        ctx.fill();

        // Crisp core dot
        ctx.fillStyle = `rgba(${p.color}, ${Math.min(1, p.alpha * 1.35 * pulse)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(draw);
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);

    if (!prefersReduced) {
      rafId = window.requestAnimationFrame(draw);
    } else {
      drawWaves(0, 0);
    }

    return () => {
      isRunning = false;
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-gradient-to-br from-[#160e07] via-[#070d0a] to-[#051d12]"
    >
      {/* Scroll-parallax ambient aurora orbs */}
      <div
        ref={orbKesarRef}
        className="absolute -top-[16%] -left-[10%] w-[66vw] max-w-[860px] aspect-square rounded-full opacity-95 blur-3xl will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(249,115,22,0.5) 0%, rgba(194,65,12,0.25) 40%, transparent 72%)',
        }}
      />
      <div
        ref={orbEmeraldRef}
        className="absolute -bottom-[20%] -right-[8%] w-[70vw] max-w-[900px] aspect-square rounded-full opacity-95 blur-3xl will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(16,185,129,0.46) 0%, rgba(6,95,70,0.28) 42%, transparent 74%)',
        }}
      />

      {/* Interactive animated dot-grid */}
      <div className="absolute inset-0 bg-dot-grid opacity-40" />

      {/* Live 60fps dynamic wave + floating particle canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Mouse-follow luminous aura */}
      <div
        ref={glowRef}
        className="hidden md:block absolute top-0 left-0 w-[720px] h-[720px] rounded-full opacity-85"
        style={{
          background:
            'radial-gradient(circle, rgba(255,148,54,0.24) 0%, rgba(16,185,129,0.18) 40%, transparent 70%)',
          willChange: 'transform',
        }}
      />

      {/* Soft dark vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/30" />
    </div>
  );
}
