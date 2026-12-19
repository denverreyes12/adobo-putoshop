import { useRef, useState } from 'react';
import Icon from './Icon.jsx';

/* Before/after comparison: the edited image is clipped with clip-path inset.
   Drag anywhere on the image, or use the slider with the keyboard. */
export default function BeforeAfter({ before, after, altBefore = 'Original image', altAfter = 'Edited image', onExpand }) {
  const [pos, setPos] = useState(50);
  const box = useRef(null);
  const dragging = useRef(false);

  const fromEvent = (e) => {
    const r = box.current.getBoundingClientRect();
    setPos(Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100)));
  };

  return (
    <div className="ba">
      <div
        className="ba__frame"
        ref={box}
        onPointerDown={(e) => { dragging.current = true; e.currentTarget.setPointerCapture(e.pointerId); fromEvent(e); }}
        onPointerMove={(e) => dragging.current && fromEvent(e)}
        onPointerUp={() => { dragging.current = false; }}
        onPointerCancel={() => { dragging.current = false; }}
      >
        <img src={before} alt={altBefore} draggable="false" />
        <img className="ba__after" src={after} alt={altAfter} draggable="false" style={{ clipPath: `inset(0 0 0 ${pos}%)` }} />
        <span className="ba__line" style={{ left: `${pos}%` }} aria-hidden="true"><span className="ba__knob"><Icon name="ChevronsLeftRight" size={18} /></span></span>
        <span className="ba__tag ba__tag--l">Before</span>
        <span className="ba__tag ba__tag--r">After</span>
        {onExpand && (
          <button className="ba__expand icon-btn" onClick={onExpand} onPointerDown={(e) => e.stopPropagation()} aria-label="View full size"><Icon name="Maximize2" /></button>
        )}
      </div>
      <label className="ba__range">
        <span className="sr-only">Comparison position</span>
        <input type="range" min="0" max="100" value={Math.round(pos)} onChange={(e) => setPos(+e.target.value)} aria-valuetext={`${Math.round(pos)}% original`} />
      </label>
    </div>
  );
}
