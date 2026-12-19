import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Icon from './Icon.jsx';

/* Full-size image viewer. Esc closes, ←/→ move through a gallery, focus returns on close. */
export default function Lightbox({ items, start = 0, onClose }) {
  const [i, setI] = useState(start);
  const closeRef = useRef(null);
  const item = items[i];

  useEffect(() => {
    const prev = document.activeElement;
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && items.length > 1) setI((n) => (n + 1) % items.length);
      if (e.key === 'ArrowLeft' && items.length > 1) setI((n) => (n - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); prev?.focus?.(); };
  }, [items.length, onClose]);

  return createPortal(
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={item.title || 'Image preview'} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <button ref={closeRef} className="lightbox__close icon-btn" onClick={onClose} aria-label="Close preview"><Icon name="X" /></button>
      {items.length > 1 && (
        <>
          <button className="lightbox__nav lightbox__nav--prev icon-btn" onClick={() => setI((n) => (n - 1 + items.length) % items.length)} aria-label="Previous image"><Icon name="ChevronLeft" /></button>
          <button className="lightbox__nav lightbox__nav--next icon-btn" onClick={() => setI((n) => (n + 1) % items.length)} aria-label="Next image"><Icon name="ChevronRight" /></button>
        </>
      )}
      <figure className="lightbox__fig">
        <img key={item.src} src={item.src} alt={item.title || ''} />
        {(item.title || item.caption) && (
          <figcaption>
            {item.title && <strong>{item.title}</strong>}
            {item.caption && <span>{item.caption}</span>}
            {items.length > 1 && <span className="lightbox__count">{i + 1} / {items.length}</span>}
          </figcaption>
        )}
      </figure>
    </div>,
    document.body,
  );
}
