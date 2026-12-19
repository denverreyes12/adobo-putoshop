import { useRef, useState } from 'react';
import Icon from '../../components/Icon.jsx';
import AppIcon from '../../components/AppIcon.jsx';
import { Artboard, LessonHero, Section, Prose, Callout, LessonEnd } from '../../components/LessonKit.jsx';
import { PAGE_BY_ID } from '../../data/pages.js';
import { AUDIO } from '../../config/assets.js';
import { playTone } from '../../hooks/AppContext.jsx';
import { useApp } from '../../hooks/AppContext.jsx';

const page = PAGE_BY_ID.multimedia;

function TypeSpecimen() {
  const [size, setSize] = useState(18);
  const [lh, setLh] = useState(1.6);
  return (
    <div className="spec">
      <div className="spec__faces">
        <div><span className="spec__tag">Display · Cageroll</span><span className="spec__display">Adobo PutoShop</span></div>
        <div><span className="spec__tag">Labels · Protomo</span><span className="spec__label">Lesson navigation</span></div>
        <div><span className="spec__tag">Reading · Figtree</span><span className="spec__body">Readable body text for long explanations.</span></div>
      </div>
      <div className="spec__try">
        <p style={{ fontSize: size, lineHeight: lh }}>
          Text is the most important multimedia element for learning: it carries definitions, steps and explanations. Size and line
          spacing decide whether it is comfortable to read. Try the sliders.
        </p>
        <div className="spec__ctl">
          <label>Size {size}px <input type="range" min="12" max="28" value={size} onChange={(e) => setSize(+e.target.value)} /></label>
          <label>Line height {lh.toFixed(1)} <input type="range" min="1" max="2.2" step="0.1" value={lh} onChange={(e) => setLh(+e.target.value)} /></label>
        </div>
        <p className="spec__verdict">{size < 15 ? 'Too small for comfortable reading on screens.' : lh < 1.3 ? 'Lines are cramped — the eye loses its place.' : lh > 1.9 ? 'Lines drift apart — paragraphs stop feeling connected.' : 'Comfortable: a good size and line height for body text.'}</p>
      </div>
    </div>
  );
}

function AudioDemo() {
  const { settings, setSetting } = useApp();
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [err, setErr] = useState(!AUDIO.narration);
  return (
    <div className="audio">
      <div className="audio__player">
        <button
          className="audio__play"
          disabled={err}
          onClick={() => { if (!ref.current) return; if (ref.current.paused) ref.current.play().catch(() => setErr(true)); else ref.current.pause(); }}
          aria-label={playing ? 'Pause narration' : 'Play narration'}
        >
          <Icon name={playing ? 'Pause' : 'Play'} size={20} />
        </button>
        <div className="audio__meta">
          <strong>{AUDIO.narrationTitle}</strong>
          {err ? <span>No recording yet — add an MP3 at <code>public/assets/multimedia/audio/</code> and set <code>AUDIO.narration</code> in <code>src/config/assets.js</code>.</span> : <span>Plays only when you press play.</span>}
        </div>
        {AUDIO.narration && (
          <audio ref={ref} src={AUDIO.narration} preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} onError={() => setErr(true)} controls className="audio__native" />
        )}
      </div>
      <div className="audio__ui">
        <strong>Interface sounds</strong>
        <p>These tones are generated live with the Web Audio API — no audio files. Short, quiet sounds like these confirm actions in apps.</p>
        <div className="audio__btns">
          <button className="btn btn--sm" onClick={() => playTone('tap')}><Icon name="MousePointerClick" /> Tap</button>
          <button className="btn btn--sm" onClick={() => playTone('done')}><Icon name="CircleCheck" /> Success</button>
          <button className="btn btn--sm" onClick={() => playTone('launch')}><Icon name="Rocket" /> Launch</button>
        </div>
        <label className="audio__toggle">
          <input type="checkbox" checked={settings.uiSounds} onChange={(e) => setSetting('uiSounds', e.target.checked)} />
          Play interface sounds across the site (off by default)
        </label>
      </div>
    </div>
  );
}

const EASES = [
  ['linear', 'linear', 'Constant speed — feels mechanical.'],
  ['ease-in', 'cubic-bezier(0.55, 0, 1, 0.45)', 'Starts slow — feels sluggish for UI.'],
  ['ease-out', 'cubic-bezier(0.23, 1, 0.32, 1)', 'Starts fast, settles — best for things entering.'],
  ['ease-in-out', 'cubic-bezier(0.77, 0, 0.175, 1)', 'Smooth both ends — good for moving on screen.'],
];
function AnimationDemo() {
  const [run, setRun] = useState(0);
  const [dur, setDur] = useState(900);
  return (
    <div className="anim">
      <div className="anim__lanes">
        {EASES.map(([n, c, d]) => (
          <div key={n} className="anim__lane">
            <div className="anim__label"><strong>{n}</strong><span>{d}</span></div>
            <div className="anim__track">
              <span key={run} className={`anim__ball ${run ? 'is-run' : ''}`} style={{ transitionTimingFunction: c, animationTimingFunction: c, animationDuration: `${dur}ms` }} />
            </div>
          </div>
        ))}
      </div>
      <div className="anim__ctl">
        <button className="btn btn--primary btn--sm" onClick={() => setRun((r) => r + 1)}><Icon name="Play" /> Play animation</button>
        <label>Duration {dur} ms <input type="range" min="200" max="2000" step="100" value={dur} onChange={(e) => setDur(+e.target.value)} /></label>
      </div>
      <p className="anim__note">Each dot travels the same distance in the same time — only the <em>easing curve</em> differs. If your device has “reduce motion” on, the dots jump straight to the end.</p>
    </div>
  );
}

export default function Multimedia() {
  const { openPage } = useApp();
  return (
    <Artboard name="Artboard — Showcase · Multimedia Elements">
      <LessonHero page={page} bubble="Everything here is a working part of the site." pose="present" />
      <div className="lbody">
        <Prose>
          <p>
            <strong>Multimedia</strong> combines several forms of media — text, images, audio, video and animation — to communicate
            more effectively than any one of them alone. Instead of only defining them, this page shows each element working inside
            Adobo PutoShop, and points to where else on the site you can find it.
          </p>
        </Prose>

        <Section id="text" title="Text">
          <Prose><p>Text conveys precise information. In interfaces, typography creates hierarchy and personality. This site uses three typefaces, each with one job:</p></Prose>
          <TypeSpecimen />
        </Section>

        <Section id="images" title="Images">
          <Prose>
            <p>
              Images explain what words cannot: a diagram of a workspace, a photo before and after editing. Digital images are either
              <strong> raster</strong> (pixels — photos, PNG, JPG) or <strong>vector</strong> (shapes — SVG, logos, icons). The app
              icon below is a vector graphic: it stays sharp at any size.
            </p>
          </Prose>
          <div className="icon-scale" aria-label="The same vector icon at four sizes">
            {[32, 64, 112, 176].map((s) => <div key={s}><AppIcon size={s} /><span>{s}px</span></div>)}
          </div>
          <div className="mm-links">
            <button className="btn" onClick={() => openPage('raster-vector')}><Icon name="ZoomIn" /> Raster vs. vector demo</button>
            <button className="btn" onClick={() => openPage('photo-editing')}><Icon name="SlidersHorizontal" /> Photo editing showcase</button>
            <button className="btn" onClick={() => openPage('computer-graphics')}><Icon name="Image" /> Computer graphics gallery</button>
          </div>
        </Section>

        <Section id="audio" title="Audio">
          <Prose><p>Audio adds narration, feedback and atmosphere. Good practice: <strong>never autoplay sound</strong> and always give users control — which is why every sound on this site starts only when you ask for it.</p></Prose>
          <AudioDemo />
        </Section>

        <Section id="video" title="Video">
          <Prose>
            <p>
              Video combines moving images and sound, making it ideal for demonstrating processes step by step — such as designing an
              interface in Photoshop. Web video is usually delivered as <strong>MP4 (H.264)</strong> or <strong>WebM</strong> and
              played with the HTML5 <code>&lt;video&gt;</code> element, which this site uses with custom controls.
            </p>
          </Prose>
          <div className="mm-links">
            <button className="btn btn--primary" onClick={() => openPage('video')}><Icon name="Clapperboard" /> Watch our tutorial (Lesson 07)</button>
            <button className="btn" onClick={() => openPage('video-editing')}><Icon name="Film" /> Video editing showcase</button>
          </div>
        </Section>

        <Section id="animation" title="Animation">
          <Prose>
            <p>
              Animation is change over time. In interfaces, it explains what happened — a panel slides in from where it came, a
              button presses down when clicked. The same movement can feel completely different depending on its <strong>easing</strong>:
            </p>
          </Prose>
          <AnimationDemo />
          <Callout type="note" title="Animations on this site">
            The launch sequence, the splash screen’s progress bar, the presenter’s entrance and the tool demonstrations in Lesson 03
            are all animations. They respect your device’s reduced-motion setting, and you can switch motion off in the settings menu.
          </Callout>
        </Section>
        <LessonEnd pageId={page.id} />
      </div>
    </Artboard>
  );
}
