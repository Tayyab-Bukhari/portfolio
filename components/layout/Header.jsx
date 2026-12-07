'use client';

import Link from 'next/link';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { site } from '@/data/site';
import ThemeToggle from './ThemeToggle';
import Logo from '@/components/common/Logo';
import Icon from '@/components/common/Icon';

// One outline icon per section, so the menu reads like an app's tab bar.
const ICONS = {
  about: 'user', services: 'layers', projects: 'rocket', experience: 'briefcase', contact: 'send',
  moments: 'camera', industries: 'building', ubereats: 'utensils', strategy: 'compass', playbooks: 'list',
};

/**
 * Navigation: a floating "app dock" on large screens and a bottom tab bar on phones.
 * A glowing marker slides to the section you are reading, and a thin bar shows scroll progress.
 */
export default function Header({ links, switchTo, base = '' }) {
  const [active, setActive] = useState('');
  const progress = useRef(null);
  const dock = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      // A scroll can still arrive while the page is being swapped out.
      if (!progress.current) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;

      let current = '';
      document.querySelectorAll('main section[id]').forEach((section) => {
        if (section.getBoundingClientRect().top < window.innerHeight * 0.4) current = section.id;
      });
      setActive(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Slide the marker under the current link.
  useLayoutEffect(() => {
    const place = () => {
      const box = dock.current;
      const link = box?.querySelector('a.active');
      if (!box) return;
      if (!link) {
        box.classList.remove('marked');
        return;
      }
      box.style.setProperty('--x', `${link.offsetLeft}px`);
      box.style.setProperty('--y', `${link.offsetTop}px`);
      box.style.setProperty('--w', `${link.offsetWidth}px`);
      box.style.setProperty('--h', `${link.offsetHeight}px`);
      box.classList.add('marked');
    };
    place();
    window.addEventListener('resize', place);
    document.fonts?.ready.then(place);
    return () => window.removeEventListener('resize', place);
  }, [active]);

  return (
    <>
      <div ref={progress} className="progress" aria-hidden="true" />
      <header className="nav">
        <a className="logo" href={`${base}#home`}><Logo /> {site.shortName}</a>
        <div className="nav-actions">
          <ThemeToggle />
        </div>
      </header>
      <nav id="menu" aria-label="Main">
        <div ref={dock} className="dock">
          <span className="dock-marker" aria-hidden="true" />
          {links.map(({ id, label, href }) => (
            <a key={id} href={href ?? `${base}#${id}`} className={active === id ? 'active' : ''} aria-current={active === id ? 'true' : undefined}>
              <Icon name={ICONS[id] || 'sparkles'} />
              <span>{label}</span>
            </a>
          ))}
          <Link className="nav-switch" href={switchTo.href} prefetch={false}>
            <Icon name="sparkles" />
            <span className="long">{switchTo.label}</span>
            <span className="short">{switchTo.label.split(' ')[0]}</span>
          </Link>
        </div>
      </nav>
    </>
  );
}
