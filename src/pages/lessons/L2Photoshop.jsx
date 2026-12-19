import { useState } from 'react';
import Icon from '../../components/Icon.jsx';
import { Artboard, LessonHero, Section, Prose, Definition, Callout, Takeaways, LessonEnd, AssetSlot } from '../../components/LessonKit.jsx';
import { PAGE_BY_ID } from '../../data/pages.js';
import { SCREENSHOTS } from '../../config/assets.js';

const page = PAGE_BY_ID.photoshop;

const HISTORY = [
  ['1987', 'Thomas Knoll, a PhD student at the University of Michigan, writes a program to display grayscale images on a monochrome Mac. His brother John, at Industrial Light & Magic, sees its potential for image editing.'],
  ['1988', 'Adobe licenses the program from the Knoll brothers.'],
  ['1990', 'Photoshop 1.0 is released for the Apple Macintosh.'],
  ['1994', 'Photoshop 3.0 introduces Layers — the feature that defines how designers work today.'],
  ['2003', 'Photoshop CS joins the Adobe Creative Suite.'],
  ['2013', 'Photoshop CC moves to Adobe’s subscription service, Creative Cloud, with frequent updates.'],
  ['2015', 'Artboards arrive in Photoshop CC 2015, making multi-screen UI design possible in one document.'],
  ['Today', 'Photoshop runs on Windows, macOS, iPad and the web, and includes AI-assisted features such as Generative Fill.'],
];

/* Hotspots on the illustrative workspace diagram */
const AREAS = [
  { id: 'menu', label: 'Menu bar', d: 'File, Edit, Image, Layer, Type, Select, Filter, View, Window and Help. Almost every command lives here; the Window menu opens any panel you have closed.' },
  { id: 'options', label: 'Options bar', d: 'Changes with the active tool. With the Shape tool selected it shows fill, stroke and radius; with the Type tool it shows font and size.' },
  { id: 'tools', label: 'Toolbar', d: 'The vertical strip of tools. A small triangle on a tool icon means more tools are grouped underneath — click and hold (or right-click) to see them.' },
  { id: 'doc', label: 'Document window', d: 'Your canvas. Each open file gets a tab showing its name, zoom level and color mode, like “home.psd @ 100% (RGB/8)”.' },
  { id: 'panels', label: 'Panels', d: 'Layers, Properties, Character, Swatches and more. They can be docked, grouped, collapsed to icons or opened from the Window menu.' },
  { id: 'status', label: 'Status bar', d: 'At the bottom of the document window: zoom percentage and document information such as dimensions or file size.' },
];

function WorkspaceDiagram() {
  const [area, setArea] = useState('tools');
  const a = AREAS.find((x) => x.id === area);
  const Hot = ({ id, className, children }) => (
    <button className={`psd-area psd-area--${id} ${className || ''} ${area === id ? 'is-active' : ''}`} onClick={() => setArea(id)} aria-pressed={area === id} aria-label={AREAS.find((x) => x.id === id).label}>
      {children}
    </button>
  );
  return (
    <div className="demo">
      <div className="demo__bar">
        <strong className="demo__heading">Workspace map</strong>
        <span className="demo__note">Illustrative diagram drawn for this lesson — not a screenshot of Photoshop. Click an area.</span>
      </div>
      <div className="psd-wrap">
        <div className="psd" aria-hidden="false">
          <Hot id="menu">
            <span className="psd-menu">{['File', 'Edit', 'Image', 'Layer', 'Type', 'Select', 'Filter', 'View', 'Window', 'Help'].map((m) => <i key={m}>{m}</i>)}</span>
          </Hot>
          <Hot id="options"><span className="psd-opts"><i /><i /><i className="w" /><i /></span></Hot>
          <Hot id="tools">
            <span className="psd-tools">{['Move', 'SquareDashed', 'Lasso', 'WandSparkles', 'Crop', 'Pipette', 'Brush', 'PenTool', 'Type', 'Shapes', 'Hand', 'ZoomIn'].map((t) => <Icon key={t} name={t} size={13} />)}</span>
          </Hot>
          <Hot id="doc">
            <span className="psd-doc">
              <span className="psd-tab">home.psd @ 100% (RGB/8)</span>
              <span className="psd-canvas"><span className="psd-board"><i /><i /><i /></span></span>
            </span>
          </Hot>
          <Hot id="panels">
            <span className="psd-panels">
              <span className="psd-ph">Properties</span><i /><i />
              <span className="psd-ph">Layers</span>
              {['Header', 'Hero', 'Cards', 'Footer'].map((l) => <span key={l} className="psd-layer"><Icon name="Eye" size={10} /> {l}</span>)}
            </span>
          </Hot>
          <Hot id="status"><span className="psd-status">100% &nbsp;·&nbsp; 1440 px × 1024 px (72 ppi)</span></Hot>
        </div>
        <div className="psd-info" aria-live="polite">
          <span className="psd-info__label">{a.label}</span>
          <p>{a.d}</p>
          <div className="psd-info__list">
            {AREAS.map((x) => (
              <button key={x.id} className={`chip ${area === x.id ? '' : 'chip--blue'}`} aria-pressed={area === x.id} onClick={() => setArea(x.id)}>{x.label}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* Interactive Layers panel: visibility + stacking order change the composite */
function LayersDemo() {
  const [layers, setLayers] = useState([
    { id: 'button', name: 'Button', type: 'shape', visible: true },
    { id: 'headline', name: 'Headline', type: 'type', visible: true },
    { id: 'card', name: 'Card', type: 'shape', visible: true },
    { id: 'bg', name: 'Background', type: 'fill', visible: true },
  ]);
  const [sel, setSel] = useState('card');
  const toggle = (id) => setLayers((ls) => ls.map((l) => (l.id === id ? { ...l, visible: !l.visible } : l)));
  const move = (dir) => setLayers((ls) => {
    const i = ls.findIndex((l) => l.id === sel);
    const j = i + dir;
    if (j < 0 || j >= ls.length) return ls;
    const c = [...ls]; [c[i], c[j]] = [c[j], c[i]]; return c;
  });
  const z = (id) => layers.length - layers.findIndex((l) => l.id === id);
  const vis = (id) => layers.find((l) => l.id === id).visible;
  const icon = { shape: 'Square', type: 'Type', fill: 'PaintBucket' };

  return (
    <div className="demo">
      <div className="demo__bar">
        <strong className="demo__heading">Try the Layers panel</strong>
        <span className="demo__note">Toggle the eye icons and move the selected layer up or down.</span>
      </div>
      <div className="layers-demo">
        <div className="ld-canvas" aria-label="Canvas preview" role="img">
          {vis('bg') && <span className="ld ld--bg" style={{ zIndex: z('bg') }} />}
          {vis('card') && <span className="ld ld--card" style={{ zIndex: z('card') }} />}
          {vis('headline') && <span className="ld ld--headline" style={{ zIndex: z('headline') }}>Plan your week</span>}
          {vis('button') && <span className="ld ld--button" style={{ zIndex: z('button') }}>Get started</span>}
          <span className="ld-trans" aria-hidden="true" />
        </div>
        <div className="ld-panel">
          <div className="ld-panel__head"><span className="label">Layers</span></div>
          <ul className="ld-list" role="listbox" aria-label="Layers">
            {layers.map((l) => (
              <li key={l.id} role="option" aria-selected={sel === l.id} className={sel === l.id ? 'is-sel' : ''} onClick={() => setSel(l.id)}>
                <button className="ld-eye" onClick={(e) => { e.stopPropagation(); toggle(l.id); }} aria-label={`${l.visible ? 'Hide' : 'Show'} ${l.name}`} aria-pressed={l.visible}>
                  <Icon name={l.visible ? 'Eye' : 'EyeOff'} size={15} />
                </button>
                <span className="ld-thumb"><Icon name={icon[l.type]} size={13} /></span>
                <span>{l.name}</span>
              </li>
            ))}
          </ul>
          <div className="ld-actions">
            <button className="btn btn--sm" onClick={() => move(-1)}><Icon name="ArrowUp" /> Move up</button>
            <button className="btn btn--sm" onClick={() => move(1)}><Icon name="ArrowDown" /> Move down</button>
          </div>
        </div>
      </div>
      <p className="ld-explain">
        Layers higher in the list sit in front. Move <strong>Card</strong> above <strong>Headline</strong> and the headline disappears
        behind it — nothing was deleted, it is simply covered. Hide the <strong>Background</strong> and you see Photoshop’s
        checkerboard, which means “transparent”.
      </p>
    </div>
  );
}

function GuidesDemo() {
  const [guides, setGuides] = useState(true);
  const [grid, setGrid] = useState(false);
  return (
    <div className="demo">
      <div className="demo__bar">
        <strong className="demo__heading">Artboard with guides</strong>
        <div className="seg" role="group" aria-label="Overlays">
          <button aria-pressed={guides} onClick={() => setGuides((v) => !v)}>Column guides</button>
          <button aria-pressed={grid} onClick={() => setGrid((v) => !v)}>Grid</button>
        </div>
      </div>
      <div className="demo__stage gd-stage">
        <div className="gd-board">
          <span className="gd-name">Desktop — 1440</span>
          <div className="gd-page">
            <span className="gd-nav" /><span className="gd-hero" /><span className="gd-c" /><span className="gd-c" /><span className="gd-c" />
            {guides && <span className="gd-cols" aria-hidden="true">{Array.from({ length: 12 }, (_, i) => <i key={i} />)}</span>}
            {grid && <span className="gd-grid" aria-hidden="true" />}
          </div>
        </div>
        <div className="gd-board gd-board--m">
          <span className="gd-name">Mobile — 390</span>
          <div className="gd-page">
            <span className="gd-nav" /><span className="gd-hero" /><span className="gd-c" /><span className="gd-c" />
            {guides && <span className="gd-cols gd-cols--4" aria-hidden="true">{Array.from({ length: 4 }, (_, i) => <i key={i} />)}</span>}
            {grid && <span className="gd-grid" aria-hidden="true" />}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function L2Photoshop() {
  return (
    <Artboard name="Artboard — 02 Introduction to Adobe Photoshop">
      <LessonHero page={page} bubble="Let’s open the app and look around." />
      <div className="lbody">
        <Section id="what-is-photoshop" title="What is Adobe Photoshop?">
          <Definition term="Adobe Photoshop">
            Adobe Photoshop is a <strong>raster graphics editor</strong> made by Adobe Inc. It edits images made of pixels, and
            also supports vector shapes, editable text and layered compositions — which is why it is used for photo editing,
            digital art and interface mockups alike.
          </Definition>
          <Prose>
            <p>
              A <em>raster</em> image is a grid of tiny colored squares called pixels. Photographs are raster images, and
              Photoshop’s core strength is changing those pixels: retouching, color correction, compositing several photos,
              painting and applying filters. Over the years it also gained vector shape layers, live type and artboards, so a
              designer can lay out a full screen design with crisp shapes and text in the same file as the photography.
            </p>
            <p>
              Its native file format is <strong>PSD</strong> (Photoshop Document), which keeps every layer, mask, text and effect
              editable. For very large files there is <strong>PSB</strong> (Large Document Format).
            </p>
          </Prose>
        </Section>

        <Section id="history" title="History and general purpose">
          <ol className="timeline">
            {HISTORY.map(([y, t]) => (
              <li key={y}><span className="timeline__y">{y}</span><p>{t}</p></li>
            ))}
          </ol>
          <Prose>
            <p>
              Photoshop began as a tool to <em>display</em> images and grew into a general-purpose image editor. Its name has
              become a verb — people say a picture was “photoshopped” — which shows how strongly it shaped digital imaging.
            </p>
          </Prose>
        </Section>

        <Section id="applications" title="Common applications of Photoshop">
          <div className="apps-grid">
            {[
              ['Camera', 'Photo editing & retouching', 'Correcting exposure and color, removing blemishes, restoring old photographs.'],
              ['Layers', 'Compositing', 'Combining several images into one believable scene for posters, ads and film.'],
              ['Megaphone', 'Marketing graphics', 'Social media posts, banners, thumbnails and print advertisements.'],
              ['Brush', 'Digital painting', 'Concept art and illustration with pressure-sensitive brushes.'],
              ['MonitorSmartphone', 'UI & web mockups', 'Designing website and app screens, icons and interface assets.'],
              ['Box', 'Product & packaging', 'Product photo cleanup, packaging mockups and label designs.'],
            ].map(([i, t, d]) => (
              <div key={t} className="app-item">
                <span className="app-item__icon"><Icon name={i} size={20} /></span>
                <div><strong>{t}</strong><p>{d}</p></div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="for-ui" title="Photoshop in digital design and as a UI tool">
          <Prose>
            <p>
              Before dedicated interface tools became popular, most websites and apps were designed in Photoshop, and it remains a
              capable UI tool today. Dedicated tools such as Adobe XD (now in maintenance mode) and Figma later added
              collaboration and clickable prototypes, but Photoshop is still widely used for the image-heavy parts of an interface
              — hero images, banners, product shots, icons and textures — and for complete mockups when a team already works in it.
            </p>
          </Prose>
          <div className="procon">
            <div className="procon__col procon__col--pro">
              <h3><Icon name="ThumbsUp" size={18} /> Strengths for UI work</h3>
              <ul>
                <li>Best-in-class image editing in the same file as your layout.</li>
                <li>Artboards for multiple screens and breakpoints.</li>
                <li>Vector shape layers and editable type stay crisp.</li>
                <li>Smart Objects, layer styles and libraries for reusable elements.</li>
                <li>Export As and Asset Export for PNG, JPG, GIF and SVG assets.</li>
              </ul>
            </div>
            <div className="procon__col procon__col--con">
              <h3><Icon name="TriangleAlert" size={18} /> Limitations to know</h3>
              <ul>
                <li>No built-in clickable prototyping between screens.</li>
                <li>Real-time team collaboration is limited compared with cloud-first tools.</li>
                <li>No auto-layout: resizing components often means adjusting them by hand.</li>
                <li>Files with many high-resolution images can become large and slow.</li>
              </ul>
            </div>
          </div>
        </Section>

        <Section id="workspace" title="Overview of the Photoshop workspace" lead="When you open a document, Photoshop arranges its interface into six main areas. Click each area to learn what it does.">
          <WorkspaceDiagram />
          <AssetSlot
            src={SCREENSHOTS.photoshopWorkspace}
            alt="Photoshop workspace screenshot taken by the creators"
            path="lessons/photoshop/workspace.png"
            label="Your own Photoshop workspace screenshot"
            note="Take a screenshot of your Photoshop with a document open, save it at this path, then set SCREENSHOTS.photoshopWorkspace in src/config/assets.js."
            ratio="16 / 10"
          />
          <Callout type="tip">
            Photoshop ships with preset workspaces under <strong>Window → Workspace</strong> (Essentials, Graphic and Web,
            Photography, Painting…). <em>Graphic and Web</em> brings forward the panels most useful for interface design.
          </Callout>
        </Section>

        <Section id="toolbar-panels" title="Understanding the toolbar and panels">
          <Prose>
            <p>
              The <strong>toolbar</strong> holds the tools you use directly on the canvas. Related tools are grouped: the Rectangle
              tool hides the Ellipse, Triangle, Polygon, Line and Custom Shape tools behind it. Each tool has a single-letter
              shortcut, and pressing <kbd>Shift</kbd> plus that letter cycles through the tools in its group. Lesson 03 explores the
              tools one by one.
            </p>
            <p>
              <strong>Panels</strong> show information and settings. They are not tied to a single tool, so they stay useful while
              you work. The ones you will use most for UI design:
            </p>
          </Prose>
          <dl className="panel-list">
            {[
              ['Layers', 'Every element of your design, its order, visibility and grouping.'],
              ['Properties', 'Exact size, position, corner radius, fill and stroke of the selected layer.'],
              ['Character & Paragraph', 'Font, size, leading, tracking and alignment for type layers.'],
              ['Swatches & Color', 'Your palette — save brand colors here to reuse them precisely.'],
              ['Libraries', 'Share colors, character styles and graphics across documents.'],
              ['History', 'A list of recent steps; click one to go back to that state.'],
            ].map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}
          </dl>
        </Section>

        <Section id="layers" title="Layers and layer groups">
          <Prose>
            <p>
              Think of <strong>layers</strong> as stacked sheets of clear acetate. Each holds one element — a photo, a shape, a line
              of text — and you can change one without touching the others. The order in the Layers panel is the stacking order on
              the canvas: higher layers cover lower ones.
            </p>
            <p>
              <strong>Layer groups</strong> are folders for layers (select layers and press <kbd>Ctrl</kbd> + <kbd>G</kbd>). In UI
              design, groups mirror the structure of the page — Header, Hero, Features, Footer — so a whole section can be moved,
              hidden or duplicated at once.
            </p>
          </Prose>
          <LayersDemo />
        </Section>

        <Section id="artboards" title="Artboards and guides">
          <Prose>
            <p>
              An <strong>artboard</strong> is a canvas inside your document with its own size and name. One Photoshop file can hold
              several: the desktop, tablet and mobile versions of a page, or each screen of an app flow. Choose a Web or Mobile
              preset in <strong>File → New</strong>, or add artboards with the Artboard tool, which is grouped with the Move tool.
            </p>
            <p>
              <strong>Guides</strong> are non-printing lines you drag out of the rulers (<kbd>Ctrl</kbd> + <kbd>R</kbd>) or create with
              <strong> View → Guides → New Guide Layout</strong>, which can generate a full column grid with margins and gutters.
              Elements snap to guides, which keeps edges aligned across the whole layout.
            </p>
          </Prose>
          <GuidesDemo />
        </Section>

        <Section id="takeaways" title="Key takeaways">
          <Takeaways
            presenterBubble="Now let’s meet the tools themselves."
            items={[
              'Photoshop is a raster editor that also handles vector shapes, live type and multi-artboard layouts.',
              'It was created by Thomas and John Knoll, licensed by Adobe in 1988, and released as Photoshop 1.0 in 1990.',
              'The workspace has six areas: menu bar, options bar, toolbar, document window, panels and status bar.',
              'Layers keep every element editable; groups organize layers into the sections of your page.',
              'Artboards hold several screens in one file; guides and column grids keep layouts aligned.',
            ]}
          />
        </Section>
        <LessonEnd pageId={page.id} />
      </div>
    </Artboard>
  );
}
