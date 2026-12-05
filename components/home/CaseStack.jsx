'use client';

import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '@/hooks/media';

const clamp = (value) => Math.min(Math.max(value, 0), 1);
const easeOut = (value) => 1 - (1 - value) ** 3;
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
 *   --enter  0 to 1 as the card arrives on screen
 *   --depth  how many later cards are lying on top of it
 */
export default function CaseStack({ children }) {
  const ref = useRef(null);

  useEffect(() => {
    const list = ref.current;
    const cards = [...list.children];
    if (prefersReducedMotion()) return undefined;

    const state = cards.map(() => ({ enter: 0, depth: 0 }));
    let frame = 0;
    let last = 0;

    const targets = () => {
      const height = window.innerHeight;
      const boxes = cards.map((card) => card.getBoundingClientRect());
      const styles = cards.map((card) => getComputedStyle(card));
      const stacked = styles[0].position === 'sticky';

      // How far each card has slid over the one before it.
      const cover = cards.map((card, i) => {
        if (!stacked || i === 0) return 0;
        const edge = parseFloat(styles[i - 1].top) + cards[i - 1].offsetHeight;
        return clamp((edge - boxes[i].top) / (cards[i - 1].offsetHeight - 14));
      });

      return cards.map((card, i) => ({
        enter: easeOut(clamp((height - boxes[i].top) / (height * 0.6))),
        // Only the first few layers shrink, so a long pile stays a neat deck.
        depth: Math.min(cover.slice(i + 1).reduce((sum, value) => sum + value, 0), DEPTH_LIMIT),
        offScreen: boxes[i].bottom < 0 || boxes[i].top > height,
      }));
    };

    const paint = (i, offScreen) => {
      const card = cards[i];
      card.style.setProperty('--enter', state[i].enter.toFixed(4));
      card.style.setProperty('--depth', state[i].depth.toFixed(4));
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
        ['enter', 'depth'].forEach((key) => {
          const gap = target[key] - state[i][key];
          if (Math.abs(gap) < 0.001) state[i][key] = target[key];
          else {
            state[i][key] += gap * ease;
            moving = true;
          }
        });
        paint(i, target.offScreen);
      });

      frame = moving ? requestAnimationFrame(tick) : 0;
      if (!moving) last = 0;
    };
    const wake = () => { if (!frame) frame = requestAnimationFrame(tick); };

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
      wake();
    };

    fit();
    // Start in the right place instead of animating in on page load.
    targets().forEach((target, i) => {
      state[i] = { enter: target.enter, depth: target.depth };
      paint(i, target.offScreen);
    });

    const observer = 'ResizeObserver' in window ? new ResizeObserver(fit) : null;
    observer?.observe(list);
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', fit);
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener('scroll', wake);
      window.removeEventListener('resize', fit);
    };
  }, []);

  return <div ref={ref} className="cases" onPointerMove={spotlight}>{children}</div>;
}
