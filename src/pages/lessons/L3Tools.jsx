import { useEffect, useRef, useState } from 'react';
import Icon from '../../components/Icon.jsx';
import ToolDemo from '../../components/ToolDemo.jsx';
import Presenter from '../../components/Presenter.jsx';
import { Artboard, LessonHero, Section, Prose, Callout, Takeaways, LessonEnd, Tabs } from '../../components/LessonKit.jsx';
import { PAGE_BY_ID } from '../../data/pages.js';
import { TOOLS, TOOL_CATEGORIES, toolSlug } from '../../data/tools.js';

const page = PAGE_BY_ID.tools;

function ToolGallery({ initial }) {
  const start = TOOLS.find((t) => `tool-${toolSlug(t.name)}` === initial) || TOOLS[0];
  const [cat, setCat] = useState('all');
  const [sel, setSel] = useState(start.name);
  const detailRef = useRef(null);
  const tool = TOOLS.find((t) => t.name === sel);
  const list = TOOLS.filter((t) => cat === 'all' || t.category === cat);

  useEffect(() => {
    if (initial && initial.startsWith('tool-')) {
      const t = TOOLS.find((x) => `tool-${toolSlug(x.name)}` === initial);
      if (t) { setSel(t.name); setCat('all'); }
    }
  }, [initial]);

  const pick = (name) => {
    setSel(name);
    if (window.matchMedia('(max-width: 900px)').matches) detailRef.current?.scrollIntoView({ block: 'start', behavior: 'smooth' });
  };

  return (
    <div className="tg">
      <Tabs
        label="Tool categories"
        value={cat}
        onChange={setCat}
        tabs={[{ id: 'all', label: 'All tools' }, ...TOOL_CATEGORIES.map((c) => ({ id: c.id, label: c.label }))]}
      />
      <div className="tg__body">
        <div className="tg__bar" role="listbox" aria-label="Photoshop tools" aria-orientation="vertical">
          {list.map((t) => (
            <button
              key={t.name}
              data-tool={toolSlug(t.name)}
              role="option"
              aria-selected={sel === t.name}
              className={`tg__tool ${sel === t.name ? 'is-active' : ''}`}
              onClick={() => pick(t.name)}
            >
              <span className="tg__icon"><Icon name={t.icon} size={18} /></span>
              <span className="tg__name">{t.name}</span>
              <kbd className="tg__key">{t.shortcut.split(' ')[0]}</kbd>
            </button>
          ))}
        </div>
        <article className="tg__detail" id={`tool-${toolSlug(tool.name)}`} ref={detailRef} aria-live="polite" key={tool.name}>
          <div className="tg__head">
            <span className="tg__bigicon"><Icon name={tool.icon} size={26} /></span>
            <div>
              <h3 className="tg__title">{tool.name}</h3>
              <p className="tg__short">Shortcut: <kbd>{tool.shortcut}</kbd> · {TOOL_CATEGORIES.find((c) => c.id === tool.category).label}</p>
            </div>
          </div>
          <ToolDemo kind={tool.demo} />
          <dl className="tg__facts">
            <div><dt><Icon name="Target" size={15} /> Primary function</dt><dd>{tool.function}</dd></div>
            <div><dt><Icon name="Cog" size={15} /> How it works</dt><dd>{tool.how}</dd></div>
            <div><dt><Icon name="LayoutTemplate" size={15} /> Why it matters for UI design</dt><dd>{tool.ui}</dd></div>
            <div className="tg__example"><dt><Icon name="FlaskConical" size={15} /> Practical example</dt><dd>{tool.example}</dd></div>
          </dl>
        </article>
      </div>
    </div>
  );
}

export default function L3Tools({ section }) {
  return (
    <Artboard name="Artboard — 03 Essential Photoshop Tools">
      <LessonHero page={page} bubble="Try exploring the tools yourself!" />
      <div className="lbody">
        <Section id="tool-gallery" title="Interactive tool gallery" lead="Choose a tool to see what it does, how to use it, and how it helps when designing interfaces. Shortcuts are the Windows defaults — on a Mac use Cmd for Ctrl and Option for Alt.">
          <ToolGallery initial={section} />
        </Section>

        <Section id="choosing" title="Choosing the right tool">
          <Prose>
            <p>
              Beginners often try to do everything with the Brush and the Marquee. For interface work, a simple rule saves a lot of
              trouble: <strong>if an element is part of the interface, build it with shapes and type; if it is part of an image,
              use selections, brushes and masks.</strong>
            </p>
          </Prose>
          <div className="choose">
            <div className="choose__row choose__row--head"><span>You want to…</span><span>Reach for</span><span>Why</span></div>
            {[
              ['Make a button, card or input', 'Shape Tools + Properties', 'Vector, exact size, editable radius and fill'],
              ['Add a heading or label', 'Type Tool', 'Text stays editable and sharp'],
              ['Draw a custom icon', 'Pen Tool', 'Precise vector curves at any size'],
              ['Cut a person out of a photo', 'Quick Selection → Select and Mask', 'Fast, then refined edges'],
              ['Match a brand color', 'Eyedropper → Swatches', 'Exact values, reused consistently'],
              ['Line up a row of icons', 'Move Tool (Align / Distribute)', 'Pixel-perfect, equal spacing'],
              ['Fit a photo into a 16:9 slot', 'Crop Tool with a ratio', 'Correct proportions every time'],
            ].map(([a, b, c]) => (
              <div key={a} className="choose__row"><span>{a}</span><strong>{b}</strong><span>{c}</span></div>
            ))}
          </div>
          <div className="aside-presenter">
            <Callout type="warn" title="Avoid painting interface elements">
              A button painted with the Brush tool is made of pixels: it cannot be resized cleanly, its corners cannot be adjusted
              and its color cannot be changed in one click. Build it as a shape layer instead.
            </Callout>
            <Presenter className="aside-presenter__fig" pose="point" size="sm" decorative />
          </div>
        </Section>

        <Section id="takeaways" title="Key takeaways">
          <Takeaways
            presenterBubble="Now let’s apply what we’ve learned."
            items={[
              'Move, Hand, Zoom and Crop arrange and frame your work; Selection tools isolate parts of images.',
              'Shape, Type and Pen tools create vector elements — the building blocks of interfaces.',
              'Brush and Eyedropper support imagery and color consistency rather than drawing UI components.',
              'The Layers and Properties panels, artboards and guides turn a canvas into an organized, measurable layout.',
              'Learning each tool’s single-key shortcut is the quickest way to speed up your workflow.',
            ]}
          />
        </Section>
        <LessonEnd pageId={page.id} />
      </div>
    </Artboard>
  );
}
