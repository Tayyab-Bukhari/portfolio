'use client';

import { useEffect, useRef, useState } from 'react';
import Tilt from '@/components/effects/Tilt';
import Icon from '@/components/common/Icon';
import { hasFinePointer, prefersReducedMotion } from '@/hooks/media';
import { site } from '@/data/site';

// Lines shown while the pretend app "builds".
const steps = ['Compiling your idea', 'Designing the screens', 'Connecting the APIs', 'Testing on Android & IOS', 'Publishing to the stores'];
const STEP_TIME = 520; // milliseconds per line
const SECONDS = 4; // countdown before moving to the contact form

const many = (count) => Array.from({ length: count }, (_, index) => index);

/** Scrolls to the contact form, lights it up and puts the cursor in the first field. */
function openContact() {
  const section = document.getElementById('contact');
  if (!section) return;
  const calm = prefersReducedMotion();
  section.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
  section.classList.remove('arrived');
  setTimeout(() => {
    section.classList.add('arrived');
    // On touch screens this would open the keyboard over the form.
    if (hasFinePointer()) section.querySelector('input[name="name"]')?.focus({ preventScroll: true });
  }, calm ? 0 : 900);
  setTimeout(() => section.classList.remove('arrived'), 3600);
}

/** The hero phone. "Run" plays a build animation, launches, then offers the contact form. */
export default function PhoneDemo() {
  const [stage, setStage] = useState('idle'); // idle | building | live
  const [done, setDone] = useState(0);
  const [count, setCount] = useState(null); // null means no automatic move
  const screen = useRef(null);

  // One build line at a time, then launch.
  useEffect(() => {
    if (stage !== 'building') return undefined;
    const timer = setTimeout(() => {
      if (done < steps.length) setDone(done + 1);
      else {
        setStage('live');
        setCount(prefersReducedMotion() ? null : SECONDS);
      }
    }, STEP_TIME);
    return () => clearTimeout(timer);
  }, [stage, done]);

  useEffect(() => {
    if (count === null) return undefined;
    const timer = setTimeout(() => {
      if (count > 1) setCount(count - 1);
      else {
        setCount(null);
        openContact();
      }
    }, 1000);
    return () => clearTimeout(timer);
  }, [count]);

  // A visitor who starts scrolling has other plans: stop the automatic move.
  useEffect(() => {
    if (stage === 'idle') return undefined;
    const stay = () => setCount(null);
    const watch = new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) stay(); });
    watch.observe(screen.current);
    window.addEventListener('wheel', stay, { passive: true });
    window.addEventListener('touchmove', stay, { passive: true });
    return () => {
      watch.disconnect();
      window.removeEventListener('wheel', stay);
      window.removeEventListener('touchmove', stay);
    };
  }, [stage]);

  const run = () => {
    setDone(0);
    setCount(null);
    setStage(prefersReducedMotion() ? 'live' : 'building');
  };
  const go = () => {
    setCount(null);
    openContact();
  };

  const percent = Math.round((done / steps.length) * 100);

  return (
    <Tilt className={`phone is-${stage}`}>
      <div className="notch" />
      <div ref={screen} className="screen">
        <div className="avatar">
          <span>{site.initials}</span>
          <img src="/images/avatar.jpg" alt={`Portrait of ${site.name}`} width="480" height="480" />
        </div>
        <strong>{site.shortName}</strong>
        <small>Mobile App Developer</small>
        <pre className="code" aria-hidden="true">
          <code>
            <b>class</b>{' Developer {\n  '}
            <b>val</b>{' city = '}<em>"Lahore"</em>{'\n  '}
            <b>val</b>{' stack = listOf(\n    '}
            <em>"React Native"</em>{',\n    '}
            <em>"Flutter"</em>{', '}<em>"Kotlin"</em>{'\n  )\n  '}
            <b>fun</b>{' build() = '}<em>"launch"</em>{'\n}'}
          </code>
        </pre>
        <button type="button" className="run-btn" onClick={run} disabled={stage !== 'idle'}>Run <Icon name="play" /></button>

        {stage === 'building' && (
          <div className="run-view building" role="status">
            <div className="gauge" style={{ '--done': `${percent}%` }}><span>{percent}%</span></div>
            <strong>Building your app…</strong>
            <ul>
              {steps.slice(0, done + 1).map((step, index) => (
                <li key={step} className={index < done ? 'ok' : ''}>{step}</li>
              ))}
            </ul>
          </div>
        )}

        {stage === 'live' && (
          <div className="run-view live">
            <div className="confetti" aria-hidden="true">
              {many(26).map((index) => <i key={index} style={{ '--n': index, '--x': `${((index * 47) % 220) - 110}px`, '--y': `${((index * 83) % 300) - 190}px` }} />)}
            </div>
            <div className="rocket" aria-hidden="true"><Icon name="rocket" size="72px" /></div>
            <strong role="status">Your app is ready to launch!</strong>
            <p>Let’s turn your idea into a real one.</p>
            <button type="button" className="go" onClick={go}>Start my project <Icon name="arrow" /></button>
            {count !== null && (
              <p className="countdown">
                Opening the contact form in {count}s
                <button type="button" onClick={() => setCount(null)}>Stay here</button>
              </p>
            )}
            <button type="button" className="again" onClick={() => { setCount(null); setStage('idle'); }}><Icon name="replay" /> Run again</button>
          </div>
        )}
      </div>
    </Tilt>
  );
}
