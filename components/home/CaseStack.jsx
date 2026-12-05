'use client';

import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '@/hooks/media';

const clamp = (value) => Math.min(Math.max(value, 0), 1);
const DEPTH_LIMIT = 3; // layers beyond this look the same
const SMOOTHING = 0.13; // share of the remaining distance covered each frame (lower = softer)

/** Moves the card highlight to follow the mouse. */
function spotlight(event) {
  const card = event.target.closest('.case');
  if (!card) return;
  const rect = card.getBoundingClientRect();
  card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
  card.style.setProperty('--my', `${event.clientY - rect.top}px`);
}

/**
 * Drives the stacked project cards from the scroll position. Each card gets two CSS variables,
 * eased towards their targets so mouse-wheel steps look continuous:
 *   .in      added once when the card arrives (CSS then eases its contents in)
 *   depth    how many later cards lie on top; written as a transform and a dimming layer
 */
export default function CaseStack({ children }) {
  const ref = useRef(null);

  useEffect(() => {
    const list = ref.current;
    const cards = [...list.children];
    if (prefersReducedMotion()) return undefined;

    const state = cards.map(() => ({ depth: 0 }));
    const shades = cards.map((card) => card.querySelector('.shade'));
    let frame = 0;
    let last = 0;

    // Layout facts that only change on resize, measured once instead of on every scroll frame.
    let layout = { stacked: false, edges: [], heights: [] };
    const measure = () => {
      const styles = cards.map((card) => getComputedStyle(card));
      layout = {
        stacked: styles[0].position === 'sticky',
        heights: cards.map((card) => card.offsetHeight),
        edges: cards.map((card, i) => parseFloat(styles[i].top) + card.offsetHeight),
      };
    };

    const targets = () => {
      const height = window.innerHeight;
      const boxes = cards.map((card) => card.getBoundingClientRect());
      const { stacked, edges, heights } = layout;

      // How far each card has slid over the one before it.
      const cover = cards.map((card, i) => {
        if (!stacked || i === 0) return 0;
        return clamp((edges[i - 1] - boxes[i].top) / (heights[i - 1] - 14));
      });

      return cards.map((card, i) => ({
        arrived: boxes[i].top < height * 0.9,
        // Only the first few layers shrink, so a long pile stays a neat deck.
        depth: Math.min(cover.slice(i + 1).reduce((sum, value) => sum + value, 0), DEPTH_LIMIT),
        offScreen: boxes[i].bottom < 0 || boxes[i].top > height,
      }));
    };

    const paint = (i, offScreen, arrived) => {
      const card = cards[i];
      const depth = state[i].depth;
      // Only the card itself changes each frame (transform and opacity), so the browser does not restyle its contents.
      card.style.transform = depth > 0.001 ? `scale(${(1 - depth * 0.04).toFixed(4)})` : '';
      if (shades[i]) shades[i].style.opacity = Math.min(0.8, depth * 0.42).toFixed(3);
      if (!card.classList.contains('in') && arrived) card.classList.add('in');
      // Pause the little screen animations on cards nobody can see.
      card.classList.toggle('asleep', offScreen || state[i].depth > 0.97);
    };

    const tick = (time) => {
      // Same speed on 60 Hz and 120 Hz screens.
      const elapsed = last ? Math.min(time - last, 64) : 16.7;
      const ease = 1 - (1 - SMOOTHING) ** (elapsed / 16.7);
      last = time;
      let moving = false;

      targets().forEach((target, i) => {
        ['depth'].forEach((key) => {
          const gap = target[key] - state[i][key];
          if (Math.abs(gap) < 0.001) state[i][key] = target[key];
          else {
            state[i][key] += gap * ease;
            moving = true;
          }
        });
        paint(i, target.offScreen, target.arrived);
      });

      frame = moving ? requestAnimationFrame(tick) : 0;
      if (!moving) last = 0;
    };
    let resting = 0;
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
      list.classList.add('scrolling');
      clearTimeout(resting);
      resting = setTimeout(() => list.classList.remove('scrolling'), 160);
    };

    // Stack only if every card fits on screen below its resting position.
    const fit = () => {
      list.classList.remove('flat');
      // Give every card the height of the tallest, so their edges line up in the pile.
      list.style.removeProperty('--case-h');
      const tallest = Math.max(...cards.map((card) => card.offsetHeight));
      if (getComputedStyle(cards[0]).position === 'sticky') list.style.setProperty('--case-h', `${tallest}px`);
      const tooTall = cards.some((card) => {
        const style = getComputedStyle(card);
        return style.position === 'sticky' && parseFloat(style.top) + card.offsetHeight > window.innerHeight - 8;
      });
      list.classList.toggle('flat', tooTall);
      measure();
      wake();
    };

    list.classList.add('armed');
    fit();
    // Start in the right place instead of animating in on page load.
    targets().forEach((target, i) => {
      state[i] = { depth: target.depth };
      paint(i, target.offScreen, target.arrived);
    });

    const observer = 'ResizeObserver' in window ? new ResizeObserver(fit) : null;
    observer?.observe(list);
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', fit);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(resting);
      observer?.disconnect();
      window.removeEventListener('scroll', wake);
      window.removeEventListener('resize', fit);
    };
  }, []);

  return <div ref={ref} className="cases" onPointerMove={spotlight}>{children}</div>;
}
