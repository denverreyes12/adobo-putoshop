import { useState } from 'react';
import Icon from './Icon.jsx';
import Lightbox from './Lightbox.jsx';

/* A gallery tile for one creative work. Missing files show a labelled empty slot. */
export default function WorkSlot({ work, folder, badge, gallery, index }) {
  const [open, setOpen] = useState(false);
  const img = work.thumbnail || work.full;
  return (
    <figure className={`work ${work.placeholder ? 'work--ph' : ''}`}>
      {img ? (
        <button className="work__img" onClick={() => setOpen(true)} aria-label={`View ${work.title} full size`}>
          <img src={img} alt={work.title} loading="lazy" />
          <span className="slot__zoom"><Icon name="Maximize2" size={16} /></span>
        </button>
      ) : (
        <div className="work__empty" role="img" aria-label="Empty slot for a creative work">
          <Icon name="ImagePlus" size={26} />
          <span>Add file to</span>
          <code>assets/portfolio/{folder}/</code>
        </div>
      )}
      <figcaption className="work__cap">
        <span className="work__meta">
          {badge && <span className="chip chip--blue">{badge}</span>}
          {work.category && <span className="chip">{work.category}</span>}
          {work.placeholder && <span className="chip chip--pink">Placeholder</span>}
        </span>
        <strong>{work.title}</strong>
        <span className="work__by">by {work.creator}</span>
        <span className="work__desc">{work.description}</span>
        {work.tools?.length > 0 && <span className="work__tools"><Icon name="Wrench" size={13} /> {work.tools.join(' · ')}</span>}
        {work.techniques?.length > 0 && <span className="work__tools"><Icon name="Sparkles" size={13} /> {work.techniques.join(' · ')}</span>}
      </figcaption>
      {open && (
        <Lightbox
          items={(gallery || [work]).filter((w) => w.full || w.thumbnail).map((w) => ({ src: w.full || w.thumbnail, title: w.title, caption: w.description }))}
          start={gallery ? gallery.filter((w) => w.full || w.thumbnail).indexOf(work) : 0}
          onClose={() => setOpen(false)}
        />
      )}
    </figure>
  );
}
