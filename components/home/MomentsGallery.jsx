'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Reveal from '@/components/effects/Reveal';
import Icon from '@/components/common/Icon';

/** A grid of photos. Clicking one opens it large, with arrows, the keyboard and a close button. */
export default function MomentsGallery({ items }) {
  const [open, setOpen] = useState(-1);
  const opener = useRef(null);
  const closeButton = useRef(null);
  const total = items.length;

  const step = useCallback((by) => setOpen((now) => (now < 0 ? now : (now + by + total) % total)), [total]);
  const close = useCallback(() => {
    setOpen(-1);
    opener.current?.focus();
  }, []);

  useEffect(() => {
    if (open < 0) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') close();
      if (event.key === 'ArrowRight') step(1);
      if (event.key === 'ArrowLeft') step(-1);
    };
    const before = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButton.current?.focus();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = before;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, close, step]);

  const current = items[open];

  return (
    <>
      <div className="moments">
        <div className="moments-grid">
          {items.map(({ src, alt, caption, width, height }, index) => (
            <Reveal key={src} className="moment" index={index % 3} style={{ '--r': (width / height).toFixed(4) }}>
              <button
                type="button"
                data-cursor="View"
                aria-label={`Open photo: ${caption}`}
                onClick={(event) => { opener.current = event.currentTarget; setOpen(index); }}
              >
                <img src={src} alt={alt} width={width} height={height} loading="lazy" />
                <span className="moment-cap">{caption}</span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {current && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={current.caption} onClick={close}>
          <button ref={closeButton} type="button" className="lb-btn lb-close" aria-label="Close" onClick={close}><Icon name="close" /></button>
          {total > 1 && (
            <>
              <button type="button" className="lb-btn lb-prev" aria-label="Previous photo" onClick={(event) => { event.stopPropagation(); step(-1); }}><Icon name="arrow" /></button>
              <button type="button" className="lb-btn lb-next" aria-label="Next photo" onClick={(event) => { event.stopPropagation(); step(1); }}><Icon name="arrow" /></button>
            </>
          )}
          <figure onClick={(event) => event.stopPropagation()}>
            <img key={current.src} src={current.src} alt={current.alt} />
            <figcaption>
              <span>{current.caption}</span>
              {current.href && (
                <a className="photo-link" href={current.href} target="_blank" rel="noopener"><span className="in-mark">in</span> {current.linkLabel} <Icon name="external" /></a>
              )}
              <small>{open + 1} / {total}</small>
            </figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
