import { useState } from 'react';
import Icon from '../../components/Icon.jsx';
import BeforeAfter from '../../components/BeforeAfter.jsx';
import Lightbox from '../../components/Lightbox.jsx';
import { Artboard, LessonHero, Section, Callout, LessonEnd } from '../../components/LessonKit.jsx';
import { PAGE_BY_ID } from '../../data/pages.js';
import { PHOTO_EDITS } from '../../data/showcase.js';

const page = PAGE_BY_ID['photo-editing'];

function Edit({ w }) {
  const [open, setOpen] = useState(false);
  return (
    <article className="edit">
      {w.original ? <BeforeAfter before={w.original} after={w.edited} altBefore={`${w.title} — original`} altAfter={`${w.title} — edited`} onExpand={() => setOpen(true)} /> : <img className="edit__single" src={w.edited} alt={w.title} onClick={() => setOpen(true)} />}
      <div className="edit__info">
        <div className="work__meta">{w.placeholder && <span className="chip chip--pink">Placeholder</span>}</div>
        <h3>{w.title}</h3>
        <p className="work__by">by {w.creator}</p>
        <p>{w.description}</p>
        <dl className="edit__dl">
          <div><dt><Icon name="Wrench" size={14} /> Tools used</dt><dd>{w.tools.join(' · ')}</dd></div>
          <div><dt><Icon name="Sparkles" size={14} /> Techniques</dt><dd>{w.techniques.join(' · ')}</dd></div>
        </dl>
        {w.process?.length > 0 && (<><h4 className="tech__h">Editing process</h4><ol className="tech__steps">{w.process.map((s) => <li key={s}>{s}</li>)}</ol></>)}
      </div>
      {open && <Lightbox items={[...(w.original ? [{ src: w.original, title: `${w.title} — original` }] : []), { src: w.edited, title: w.title }]} start={w.original ? 1 : 0} onClose={() => setOpen(false)} />}
    </article>
  );
}

export default function PhotoEditing() {
  return (
    <Artboard name="Artboard — Showcase · Photo Editing">
      <LessonHero page={page} bubble="Drag the handle to compare." pose="present" />
      <div className="lbody">
        <Section id="works" title="Photo edits">
          {PHOTO_EDITS.map((w, i) => <Edit key={i} w={w} />)}
        </Section>
        <LessonEnd pageId={page.id} />
      </div>
    </Artboard>
  );
}
