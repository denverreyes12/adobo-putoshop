import { useState } from 'react';
import Icon from '../../components/Icon.jsx';
import VideoPlayer from '../../components/VideoPlayer.jsx';
import { Artboard, LessonHero, Section, Prose, Callout, LessonEnd } from '../../components/LessonKit.jsx';
import { PAGE_BY_ID } from '../../data/pages.js';
import { TUTORIAL, BRAND, REDESIGN_PARTS } from '../../config/assets.js';

const page = PAGE_BY_ID.video;

/* What the tutorial demonstrates — edit these to match your final recording. */
const COVERS = [
  ['FilePlus2', 'Setting up', 'Creating a web artboard and a column grid with New Guide Layout.'],
  ['PanelTop', 'Navigation bar', 'Building the header with shape layers, type and Align/Distribute.'],
  ['Image', 'Hero section', 'Placing and masking a photo, adding a headline and a call-to-action.'],
  ['Component', 'Components', 'Designing buttons and cards, then reusing them as Smart Objects.'],
  ['Palette', 'Type & color', 'Applying a type scale and a saved swatch palette.'],
  ['Download', 'Exporting', 'Organizing layers and exporting assets with Export As.'],
];

const FOLLOW = [
  'Create a 1440 px web artboard (RGB, 72 ppi).',
  'Add a 12-column guide layout with margins and gutters.',
  'Build a navigation bar: logo, three links, one button.',
  'Add a hero headline, a short paragraph and a primary button.',
  'Create three feature cards with a consistent radius.',
  'Group layers by section and name them.',
  'Export one icon and one image with Export As.',
];

export default function L7Video() {
  const [checked, setChecked] = useState([]);
  return (
    <Artboard name="Artboard — 07 Practical Video Tutorial">
      <LessonHero page={page} bubble="Grab Photoshop and follow along!" pose="present" />
      <div className="lbody">
        <Section id="player" title={TUTORIAL.title}>
          <VideoPlayer
            src={TUTORIAL.src}
            srcWebm={TUTORIAL.srcWebm}
            poster={TUTORIAL.poster}
            captions={TUTORIAL.captions}
            title={TUTORIAL.title}
            missingPath="tutorial/tutorial-video/tutorial.mp4"
          />
          <p className="vp-credit">
            <Icon name="Users" size={15} /> A tutorial created by {BRAND.creators.join(' and ')} for {BRAND.course}.
            <span> Keyboard: <kbd>Space</kbd> play/pause · <kbd>←</kbd> <kbd>→</kbd> seek 5 s · <kbd>M</kbd> mute · <kbd>F</kbd> fullscreen</span>
          </p>
        </Section>

        <Section id="redesign" title="Redesign challenge: the $900 million screen" lead="In 2020, a confusing payment screen helped send nearly $900 million by mistake. In five short parts, we redesign a screen like it in Photoshop so the mistake becomes almost impossible.">
          <div className="vids">
            {REDESIGN_PARTS.map((p) => (
              <article key={p.n} className="vid">
                <VideoPlayer src={p.src} title={`Part ${p.n}: ${p.title}`} missingPath={`tutorial/redesign/part-${p.n}.mp4`} />
                <div className="vid__info"><h3>Part {p.n} · {p.title}</h3><p>{p.desc}</p></div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="covers" title="What the video covers">
          <Prose>
            <p>
              This screen-recorded walkthrough puts Lessons 02–06 into practice. Starting from a blank document, it designs the
              home page of a simple website interface in Adobe Photoshop, explaining each decision along the way.
            </p>
          </Prose>
          <ol className="covers">
            {COVERS.map(([i, t, d], n) => (
              <li key={t}>
                <span className="covers__icon"><Icon name={i} size={18} /></span>
                <div><strong>{n + 1}. {t}</strong><p>{d}</p></div>
              </li>
            ))}
          </ol>
          <Callout type="note" title="Note for viewers">
            The chapter list above describes the planned content of our tutorial. If a step is shown differently in the video,
            the video is the reference.
          </Callout>
        </Section>

        <Section id="follow-along" title="Follow-along checklist" lead="Pause the video after each part and recreate it in your own file. Tick each step when you have done it.">
          <div className="checklist">
            <div className="checklist__head"><strong>Your progress</strong><span>{checked.length}/{FOLLOW.length}</span></div>
            <ul>
              {FOLLOW.map((c) => (
                <li key={c}>
                  <label>
                    <input type="checkbox" checked={checked.includes(c)} onChange={(e) => setChecked((d) => (e.target.checked ? [...d, c] : d.filter((x) => x !== c)))} />
                    <span className="checklist__box" aria-hidden="true"><Icon name="Check" size={13} /></span>
                    <span>{c}</span>
                  </label>
                </li>
              ))}
            </ul>
          </div>
        </Section>
        <LessonEnd pageId={page.id} />
      </div>
    </Artboard>
  );
}
