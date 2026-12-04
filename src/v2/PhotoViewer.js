import React, { useEffect, useRef } from 'react';

const Icon = ({ d }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

/* Full-screen slider on a native <dialog>, which already traps focus, closes on
   Escape and hands focus back to the photo that opened it.
   photos: [{ src, thumb, alt }]; index is null while closed. */
export default function PhotoViewer({ photos, index, onIndex, label }) {
  const dialog = useRef(null);
  const swipeFrom = useRef(null);
  const open = index !== null;

  useEffect(() => {
    const el = dialog.current;
    if (!open) {
      if (el.open) el.close();
      return undefined;
    }
    if (!el.open) el.showModal();
    const root = document.documentElement;
    const before = root.style.overflow;
    root.style.overflow = 'hidden';
    return () => { root.style.overflow = before; };
  }, [open]);

  const step = (by) => onIndex((index + by + photos.length) % photos.length);

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
  };

  const onPointerUp = (e) => {
    if (swipeFrom.current === null) return;
    const moved = e.clientX - swipeFrom.current;
    swipeFrom.current = null;
    if (Math.abs(moved) > 50) step(moved < 0 ? 1 : -1);
  };

  return (
    <dialog ref={dialog} className="v2-viewer" aria-label={label} onClose={() => onIndex(null)} onKeyDown={onKeyDown}>
      {open && (
        <>
          <div className="v2-viewer__top">
            <p aria-live="polite">{index + 1} of {photos.length}</p>
            <button type="button" className="v2-viewer__btn" aria-label="Close" onClick={() => onIndex(null)}><Icon d="M6 6l12 12M18 6L6 18" /></button>
          </div>
          <div
            className="v2-viewer__stage"
            onPointerDown={(e) => { swipeFrom.current = e.clientX; }}
            onPointerUp={onPointerUp}
            onPointerCancel={() => { swipeFrom.current = null; }}
          >
            <img key={photos[index].src} src={photos[index].src} alt={photos[index].alt} draggable="false" />
            <button type="button" className="v2-viewer__btn v2-viewer__prev" aria-label="Previous photo" onClick={() => step(-1)}><Icon d="M15 5l-7 7 7 7" /></button>
            <button type="button" className="v2-viewer__btn v2-viewer__next" aria-label="Next photo" onClick={() => step(1)}><Icon d="M9 5l7 7-7 7" /></button>
          </div>
          <p className="v2-viewer__caption">{photos[index].alt}</p>
          <div className="v2-viewer__thumbs" role="group" aria-label="Choose a photo">
            {photos.map((p, i) => (
              <button key={p.src} type="button" aria-label={`Photo ${i + 1}`} aria-current={i === index ? 'true' : undefined} onClick={() => onIndex(i)}>
                <img src={p.thumb} alt="" />
              </button>
            ))}
          </div>
        </>
      )}
    </dialog>
  );
}
