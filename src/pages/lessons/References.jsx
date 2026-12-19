import Icon from '../../components/Icon.jsx';
import { Artboard, Section, Prose, LessonEnd } from '../../components/LessonKit.jsx';
import { REFERENCES } from '../../data/references.js';

function RefList({ items }) {
  return (
    <ol className="refs">
      {items.map((r) => (
        <li key={r.title}>
          <div className="refs__main">
            {r.url ? (
              <a href={r.url} target="_blank" rel="noopener noreferrer">{r.title} <Icon name="ExternalLink" size={13} /></a>
            ) : (
              <cite>{r.title}</cite>
            )}
            <span className="refs__org">{r.org}</span>
          </div>
          <span className="refs__used">{r.used}</span>
        </li>
      ))}
    </ol>
  );
}

export default function References() {
  return (
    <Artboard name="Artboard — 08 References">
      <header className="lhero lhero--plain">
        <div className="lhero__text">
          <h1 className="lhero__title">References</h1>
          <p className="lhero__summary">The sources behind the lessons. Links open the original pages in a new tab.</p>
        </div>
      </header>
      <div className="lbody">
        <Section id="documentation" title="Official documentation"><RefList items={REFERENCES.documentation} /></Section>
        <Section id="ux-research" title="UX research and standards"><RefList items={REFERENCES.uxResearch} /></Section>
        <Section id="books" title="Books"><RefList items={REFERENCES.books} /></Section>
        <Section id="attribution" title="Attribution notes">
          <Prose>
            <ul>
              <li><strong>Adobe</strong> and <strong>Photoshop</strong> are trademarks of Adobe Inc. This website is an independent student project and is not affiliated with or endorsed by Adobe.</li>
              <li>The <em>Adobo PutoShop</em> name, logo and app icon are original works made for this project, inspired by — not copied from — Photoshop’s visual identity.</li>
              <li>Interface diagrams, mockups and animations in the lessons are illustrations drawn for this site, labeled as such. They are not screenshots of Adobe software.</li>
              <li>Keyboard shortcuts follow Adobe’s default Windows shortcuts; on macOS use Cmd for Ctrl and Option for Alt.</li>
              <li>Icons: <a href="https://lucide.dev" target="_blank" rel="noopener noreferrer">Lucide</a> (ISC license). Body typeface: Figtree by Erik Kennedy (SIL Open Font License).</li>
            </ul>
          </Prose>
        </Section>
        <LessonEnd pageId="references" />
      </div>
    </Artboard>
  );
}
