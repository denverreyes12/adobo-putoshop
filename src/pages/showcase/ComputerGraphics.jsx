import { useState } from 'react';
import WorkSlot from '../../components/WorkSlot.jsx';
import { Artboard, LessonHero, Section, Prose, LessonEnd } from '../../components/LessonKit.jsx';
import { PAGE_BY_ID } from '../../data/pages.js';
import { GRAPHICS } from '../../data/showcase.js';

const page = PAGE_BY_ID['computer-graphics'];

export default function ComputerGraphics() {
  const cats = ['All', ...new Set(GRAPHICS.map((g) => g.category))];
  const [cat, setCat] = useState('All');
  const list = GRAPHICS.filter((g) => cat === 'All' || g.category === cat);
  return (
    <Artboard name="Artboard — Showcase · Computer Graphics">
      <LessonHero page={page} bubble="Our digital compositions live here." pose="present" />
      <div className="lbody">
        <Section id="gallery" title="Gallery">
          <Prose><p>Computer graphics are images created or composed with software. Each slot below is reserved for one of our works — click a finished piece to view it full size.</p></Prose>
          <div className="sc__chips" role="group" aria-label="Filter by category">
            {cats.map((c) => <button key={c} className="chip" aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}
          </div>
          <div className="works">{list.map((g, i) => <WorkSlot key={g.title + i} work={g} folder="computer-graphics" gallery={GRAPHICS} />)}</div>
        </Section>
        <LessonEnd pageId={page.id} />
      </div>
    </Artboard>
  );
}
