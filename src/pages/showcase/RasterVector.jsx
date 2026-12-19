import { useEffect, useRef, useState } from 'react';
import Icon from '../../components/Icon.jsx';
import { Artboard, LessonHero, Section, Prose, LessonEnd } from '../../components/LessonKit.jsx';
import WorkSlot from '../../components/WorkSlot.jsx';
import { PAGE_BY_ID } from '../../data/pages.js';
import { RASTER_VECTOR_WORKS } from '../../data/showcase.js';

const page = PAGE_BY_ID['raster-vector'];

/* The same badge drawn twice: once into a 48×48 pixel canvas (raster),
   once as SVG paths (vector). Both are then magnified by the same amount. */
function drawBadge(ctx, s) {
  ctx.clearRect(0, 0, s, s);
  ctx.fillStyle = '#4352CF';
  ctx.beginPath(); ctx.arc(s / 2, s / 2, s * 0.44, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#F2C6DA';
  ctx.beginPath(); ctx.moveTo(s * 0.5, s * 0.2);
  for (let i = 1; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5; const r = i % 2 ? s * 0.13 : s * 0.3;
    ctx.lineTo(s / 2 + Math.cos(a) * r, s / 2 + Math.sin(a) * r);
  }
  ctx.closePath(); ctx.fill();
}
const starPts = () => Array.from({ length: 10 }, (_, i) => {
  const a = -Math.PI / 2 + (i * Math.PI) / 5; const r = i % 2 ? 13 : 30;
  return `${50 + Math.cos(a) * r},${50 + Math.sin(a) * r}`;
}).join(' ');

function ZoomCompare() {
  const [zoom, setZoom] = useState(1);
  const canvas = useRef(null);
  useEffect(() => { drawBadge(canvas.current.getContext('2d'), 48); }, []);
  const px = 96 * zoom;
  return (
    <div className="zc">
      <div className="zc__panes">
        <figure className="zc__pane">
          <div className="zc__view"><canvas ref={canvas} width="48" height="48" style={{ width: px, height: px }} aria-label="Raster badge" /></div>
          <figcaption><strong>Raster</strong> 48 × 48 pixels {zoom > 2 && <span className="zc__verdict zc__verdict--bad">pixels visible</span>}</figcaption>
        </figure>
        <figure className="zc__pane">
          <div className="zc__view">
            <svg viewBox="0 0 100 100" style={{ width: px, height: px }} aria-label="Vector badge"><circle cx="50" cy="50" r="44" fill="#4352CF" /><polygon points={starPts()} fill="#F2C6DA" /></svg>
          </div>
          <figcaption><strong>Vector</strong> 2 shapes {zoom > 2 && <span className="zc__verdict zc__verdict--good">still sharp</span>}</figcaption>
        </figure>
      </div>
      <label className="zc__ctl">
        <Icon name="ZoomOut" size={18} />
        <input type="range" min="1" max="8" step="0.25" value={zoom} onChange={(e) => setZoom(+e.target.value)} aria-label="Zoom" />
        <Icon name="ZoomIn" size={18} />
        <span className="zc__pct">{Math.round(zoom * 200)}%</span>
      </label>
    </div>
  );
}

const FORMATS = [
  ['JPG / JPEG', 'Raster', 'Lossy compression, no transparency', 'Photographs, hero images'],
  ['PNG', 'Raster', 'Lossless, supports transparency', 'Screenshots, UI assets with transparency, the presenter cut-out'],
  ['GIF', 'Raster', '256 colors, simple animation', 'Small animations, legacy graphics'],
  ['WebP / AVIF', 'Raster', 'Modern compression, transparency, smaller files', 'Web photos and graphics where supported'],
  ['PSD', 'Raster (layered)', 'Photoshop’s native format; keeps layers, masks, type', 'Working files — not for the web'],
  ['SVG', 'Vector', 'XML-based paths; scales infinitely; can be styled with CSS', 'Icons, logos, illustrations, this site’s app icon'],
  ['AI / EPS / PDF', 'Vector', 'Illustrator and print-oriented vector formats', 'Logos and print artwork'],
];

export default function RasterVector() {
  return (
    <Artboard name="Artboard — Showcase · Raster vs. Vector">
      <LessonHero page={page} bubble="Drag the zoom slider and watch closely." />
      <div className="lbody">
        <Section id="zoom" title="Zoom comparison">
          <Prose>
            <p>
              A <strong>raster</strong> image stores a fixed grid of colored pixels. Enlarge it and each pixel simply becomes a bigger
              square. A <strong>vector</strong> image stores mathematical shapes — “a circle of this radius, this color” — so the
              computer redraws it perfectly at any size. Below, the same badge is drawn both ways.
            </p>
          </Prose>
          <ZoomCompare />
        </Section>

        <Section id="formats" title="Common file formats">
          <div className="table-wrap">
            <table className="compare">
              <thead><tr><th scope="col">Format</th><th scope="col">Type</th><th scope="col">Key traits</th><th scope="col">Typical use</th></tr></thead>
              <tbody>{FORMATS.map(([f, t, k, u]) => <tr key={f}><th scope="row">{f}</th><td><span className={`chip ${t.startsWith('Vector') ? 'chip--aqua' : 'chip--blue'}`}>{t}</span></td><td>{k}</td><td>{u}</td></tr>)}</tbody>
            </table>
          </div>
        </Section>

        <Section id="uses" title="When to use which">
          <div className="procon">
            <div className="procon__col procon__col--pro">
              <h3><Icon name="Grid2x2" size={18} /> Choose raster for</h3>
              <ul><li>Photographs and anything with complex color and texture.</li><li>Photo editing, retouching and compositing in Photoshop.</li><li>Screenshots and painted artwork.</li></ul>
            </div>
            <div className="procon__col" style={{ background: 'var(--tint-blue)' }}>
              <h3 style={{ color: 'var(--accent-ink)' }}><Icon name="PenTool" size={18} /> Choose vector for</h3>
              <ul><li>Logos, icons and UI shapes that must stay sharp at every size.</li><li>Illustrations with flat colors and clean edges.</li><li>Anything printed both very small and very large.</li></ul>
            </div>
          </div>
          <Prose><p>Photoshop handles both: pixel layers for images, and shape and type layers (plus paths from the Pen tool) for crisp vector elements.</p></Prose>
        </Section>

        <Section id="student-assets" title="Our raster and vector work">
          <div className="works">{RASTER_VECTOR_WORKS.map((w, i) => <WorkSlot key={i} work={w} folder={w.kind === 'Raster' ? 'raster-graphics' : 'vector-graphics'} badge={w.kind} />)}</div>
        </Section>
        <LessonEnd pageId={page.id} />
      </div>
    </Artboard>
  );
}
