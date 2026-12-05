'use client';

import { useEffect, useRef } from 'react';
import { hasFinePointer, prefersReducedMotion } from '@/hooks/media';

const COLOURS = ['#34f5a6', '#38d9ff', '#8b7bff'];
const LINK = 110; // particles closer than this are joined by a line
const REACH = 180; // how far the cursor's influence extends
const pickColour = () => COLOURS[Math.floor(Math.random() * COLOURS.length)];

/**
 * Mouse-driven effects: a particle network that reacts to the cursor, a trailing ring,
 * click bursts, tilting cards and depth movement on elements marked with `.depth`.
 * Does nothing on touch screens or when the visitor prefers reduced motion.
 */
export default function CursorFX() {
  const canvasRef = useRef(null);
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const trailRef = useRef(null);

  useEffect(() => {
    if (!hasFinePointer() || prefersReducedMotion()) return undefined;
    const canvas = canvasRef.current;
    const ring = ringRef.current;
    const dot = dotRef.current;
    const page = canvas.parentElement;
    const wake = trailRef.current;
    const pen = wake.getContext('2d');
    const context = canvas.getContext('2d');
    if (!context) return undefined;

    const mouse = { x: -999, y: -999, seen: false };
    const trail = { x: -999, y: -999 };
    const depth = { x: 0, y: 0 };
    let particles = [];
    let sparks = [];
    let tilted = null;
    let scrolled = false;
    let lastScroll = 0;
    let lastDraw = 0;
    let scope = null; // the one element whose depth effect follows the mouse
    let frame;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * ratio;
      canvas.height = window.innerHeight * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      wake.width = window.innerWidth * ratio;
      wake.height = window.innerHeight * ratio;
      pen.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.min(46, Math.round((window.innerWidth * window.innerHeight) / 30000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.6,
        colour: pickColour(),
      }));
    };

    const line = (a, b, colour, alpha) => {
      context.globalAlpha = alpha;
      context.strokeStyle = colour;
      context.beginPath();
      context.moveTo(a.x, a.y);
      context.lineTo(b.x, b.y);
      context.stroke();
    };
    const circle = (x, y, r, colour, alpha) => {
      context.globalAlpha = alpha;
      context.fillStyle = colour;
      context.beginPath();
      context.arc(x, y, r, 0, Math.PI * 2);
      context.fill();
    };

    const draw = (now = performance.now()) => {
      // The particles are drawn at about 30 frames a second, and not at all while the page is scrolling,
      // so the browser keeps its time for scrolling itself.
      const busy = now - lastScroll < 140;
      if (!busy && now - lastDraw >= 32) {
        lastDraw = now;
        paint();
      }
      if (scrolled && !busy && mouse.seen) {
        scrolled = false;
        hover(document.elementFromPoint(mouse.x, mouse.y));
      }
      follow();
      frame = requestAnimationFrame(draw);
    };

    const paint = () => {
      const { innerWidth: width, innerHeight: height } = window;
      const strength = document.documentElement.dataset.theme === 'light' ? 0.65 : 1;
      context.clearRect(0, 0, width, height);
      context.lineWidth = 1;

      particles.forEach((p, i) => {
        // Drift, wrap round the edges and step aside from the cursor.
        p.x = (p.x + p.vx + width) % width;
        p.y = (p.y + p.vy + height) % height;
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const distance = Math.hypot(dx, dy);
        if (distance < REACH && distance > 0) {
          if (distance < 90) {
            p.x += (dx / distance) * 1.4;
            p.y += (dy / distance) * 1.4;
          }
          line(p, mouse, p.colour, (1 - distance / REACH) * 0.7 * strength);
        }
        for (let j = i + 1; j < particles.length; j += 1) {
          const gx = p.x - particles[j].x;
          const gy = p.y - particles[j].y;
          if (gx * gx + gy * gy < LINK * LINK) {
            const gap = Math.hypot(gx, gy);
            line(p, particles[j], p.colour, (1 - gap / LINK) * 0.22 * strength);
          }
        }
        circle(p.x, p.y, p.r, p.colour, 0.7 * strength);
      });

      sparks = sparks.filter((s) => s.life > 0);
      sparks.forEach((s) => {
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.95;
        s.vy = s.vy * 0.95 + 0.06;
        s.life -= 0.02;
        circle(s.x, s.y, Math.max(s.life * 3.2, 0), s.colour, Math.max(s.life, 0));
      });
      context.globalAlpha = 1;

    };

    // Ring and depth movement follow the mouse smoothly, and only write to the page while they are still moving.
    const follow = () => {
      if (!mouse.seen) return;
      trail.x += (mouse.x - trail.x) * 0.16;
      trail.y += (mouse.y - trail.y) * 0.16;
      ring.style.transform = `translate(${trail.x}px, ${trail.y}px)`;
      if (!scope) return;
      const box = scope.getBoundingClientRect();
      const goalX = (mouse.x - box.left) / box.width - 0.5;
      const goalY = (mouse.y - box.top) / box.height - 0.5;
      if (Math.abs(goalX - depth.x) > 0.0008 || Math.abs(goalY - depth.y) > 0.0008) {
        depth.x += (goalX - depth.x) * 0.1;
        depth.y += (goalY - depth.y) * 0.1;
        scope.style.setProperty('--px', depth.x.toFixed(4));
        scope.style.setProperty('--py', depth.y.toFixed(4));
      }
    };

    // ----- Comet trail behind the pointer: a tapered glowing tail plus little stars -----
    const LIFE = 460; // how long a point of the tail stays visible (ms)
    let tail = [];
    let stars = [];
    let tailFrame = 0;
    let tints = [COLOURS[0], COLOURS[1], COLOURS[2]];
    let tintsAt = 0;

    const star = (x, y, size, colour, alpha) => {
      pen.globalAlpha = alpha;
      pen.fillStyle = colour;
      pen.beginPath();
      pen.moveTo(x, y - size);
      pen.quadraticCurveTo(x, y, x + size, y);
      pen.quadraticCurveTo(x, y, x, y + size);
      pen.quadraticCurveTo(x, y, x - size, y);
      pen.quadraticCurveTo(x, y, x, y - size);
      pen.fill();
    };

    const drawTrail = (now) => {
      // Follow the page's own accent colours, checked twice a second.
      if (now - tintsAt > 500) {
        tintsAt = now;
        const look = getComputedStyle(page);
        tints = ['--accent', '--accent-2', '--accent-3'].map((name, i) => look.getPropertyValue(name).trim() || COLOURS[i]);
      }
      pen.clearRect(0, 0, window.innerWidth, window.innerHeight);
      tail = tail.filter((point) => now - point.t < LIFE);
      pen.lineCap = 'round';
      pen.lineJoin = 'round';
      for (let i = 1; i < tail.length; i += 1) {
        const a = tail[i - 1];
        const b = tail[i];
        const age = (now - b.t) / LIFE;
        const fade = 1 - age;
        pen.strokeStyle = tints[age < 0.35 ? 0 : age < 0.7 ? 1 : 2];
        pen.beginPath();
        pen.moveTo(a.x, a.y);
        pen.lineTo(b.x, b.y);
        pen.globalAlpha = fade * 0.16;
        pen.lineWidth = 3 + 15 * fade;
        pen.stroke();
        pen.globalAlpha = fade * 0.85;
        pen.lineWidth = 1 + 4.5 * fade;
        pen.stroke();
      }
      stars = stars.filter((s) => s.life > 0);
      stars.forEach((s) => {
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.02;
        s.life -= 0.022;
        star(s.x, s.y, s.size * (0.4 + s.life * 0.6), tints[s.tint], Math.max(s.life, 0));
      });
      pen.globalAlpha = 1;
      if (tail.length || stars.length) tailFrame = requestAnimationFrame(drawTrail);
      else {
        tailFrame = 0;
        pen.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    };
    const leaveTrail = (x, y) => {
      tail.push({ x, y, t: performance.now() });
      if (tail.length > 60) tail.shift();
      if (Math.random() < 0.28) {
        stars.push({ x: x + (Math.random() - 0.5) * 10, y: y + (Math.random() - 0.5) * 10, vx: (Math.random() - 0.5) * 1.2, vy: Math.random() * 0.8 - 0.2, size: 3 + Math.random() * 4, life: 1, tint: Math.floor(Math.random() * 3) });
        if (stars.length > 40) stars.shift();
      }
      if (!tailFrame) tailFrame = requestAnimationFrame(drawTrail);
    };

    const untilt = () => {
      tilted?.style.removeProperty('--tx');
      tilted?.style.removeProperty('--ty');
      tilted = null;
    };

    // Updates the ring and card tilt for whatever is under the cursor.
    const hover = (element) => {
      const target = element instanceof Element ? element : null;
      // Depth movement only runs inside the phone previews, so the rest of the page is never restyled.
      const inside = target?.closest('.hero-visual, .visual') || null;
      if (inside !== scope) {
        scope?.style.removeProperty('--px');
        scope?.style.removeProperty('--py');
        scope = inside;
        depth.x = 0;
        depth.y = 0;
      }
      const labelled = target?.closest('[data-cursor]');
      ring.dataset.label = labelled?.dataset.cursor || '';
      ring.classList.toggle('on-label', Boolean(labelled));
      ring.classList.toggle('on-link', !labelled && Boolean(target?.closest('a, button, summary, input, textarea')));
      dot.classList.toggle('hide', Boolean(labelled));

      const card = target?.closest('.card:not(.case):not(.banner)');
      if (card !== tilted) untilt();
      if (card) {
        const box = card.getBoundingClientRect();
        // Wide cards tilt less so their edges do not swing too far.
        const amount = Math.min(10, 2600 / box.width);
        card.style.setProperty('--ty', `${((mouse.x - box.left) / box.width - 0.5) * amount}deg`);
        card.style.setProperty('--tx', `${(0.5 - (mouse.y - box.top) / box.height) * amount}deg`);
        tilted = card;
      }
    };
    // Scrolling moves content under a still mouse.
    // Checked once per frame in draw(), because scroll events can arrive far more often.
    const scroll = () => { scrolled = true; lastScroll = performance.now(); };

    const move = (event) => {
      if (!mouse.seen) {
        mouse.seen = true;
        trail.x = event.clientX;
        trail.y = event.clientY;
        page.classList.add('cursor-on');
      }
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      dot.style.transform = `translate(${mouse.x}px, ${mouse.y}px)`;
      leaveTrail(mouse.x, mouse.y);

      hover(event.target);
    };

    const burst = (event) => {
      for (let i = 0; i < 18; i += 1) {
        const angle = (Math.PI * 2 * i) / 18;
        const speed = 2 + Math.random() * 3.5;
        sparks.push({ x: event.clientX, y: event.clientY, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: 1, colour: pickColour() });
      }
      ring.classList.add('pressed');
    };
    const release = () => ring.classList.remove('pressed');
    const leave = () => {
      mouse.x = -999;
      mouse.y = -999;
      mouse.seen = false;
      page.classList.remove('cursor-on');
      scope?.style.removeProperty('--px');
      scope?.style.removeProperty('--py');
      scope = null;
      untilt();
    };

    resize();
    paint();
    frame = requestAnimationFrame(draw);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('scroll', scroll, { passive: true });
    window.addEventListener('pointerdown', burst);
    window.addEventListener('pointerup', release);
    document.documentElement.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(tailFrame);
      leave();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('scroll', scroll);
      window.removeEventListener('pointerdown', burst);
      window.removeEventListener('pointerup', release);
      document.documentElement.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="particles" aria-hidden="true" />
      <canvas ref={trailRef} className="mouse-trail" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  );
}
