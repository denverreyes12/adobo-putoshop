import Icon from '../../components/Icon.jsx';
import { Artboard, LessonHero, Section, Prose, Takeaways, LessonEnd } from '../../components/LessonKit.jsx';
import { PAGE_BY_ID, LESSONS } from '../../data/pages.js';
import { useApp } from '../../hooks/AppContext.jsx';

const page = PAGE_BY_ID.conclusion;

export default function L8Conclusion() {
  const { openPage, lessonsDone } = useApp();
  return (
    <Artboard name="Artboard — 08 Conclusion and References">
      <LessonHero page={page} bubble="You made it! Let’s wrap up." pose="wave" />
      <div className="lbody">
        <Section id="summary" title="Summary of UI/UX design">
          <Prose>
            <p>
              We started with two ideas that are easy to confuse. <strong>User interface (UI)</strong> design shapes what people
              see and touch — layout, typography, color, components and their states. <strong>User experience (UX)</strong> design
              looks at the whole journey: whether people can reach their goals, how efficiently, and how they feel along the way.
              A good product needs both: a clear interface built on a well-understood purpose.
            </p>
            <p>
              Design principles connect the two. Visual hierarchy, consistency, alignment, contrast, balance and proximity make an
              interface readable and organized; simplicity, accessibility, feedback and clear navigation make it usable for as many
              people as possible.
            </p>
          </Prose>
        </Section>

        <Section id="photoshop-role" title="The importance of Photoshop in digital interface design">
          <Prose>
            <p>
              Adobe Photoshop gives designers a single environment for both the <em>pixels</em> and the <em>layout</em> of an
              interface. Its image-editing tools prepare the photography that makes a site feel alive, while shape layers, live
              type, artboards, guides and Smart Objects let a designer build complete, precisely measured screens. Non-destructive
              features — layers, masks, adjustment layers — mean ideas can be explored and reversed freely, and Export As turns the
              finished design into assets that developers can use.
            </p>
            <p>
              Newer tools specialize in prototyping and collaboration, but the skills learned in Photoshop — working in layers,
              thinking in grids, building reusable components, and exporting correctly — transfer directly to any design tool.
            </p>
          </Prose>
        </Section>

        <Section id="applications" title="Practical applications of the lessons">
          <div className="apps-grid">
            {[
              ['Globe', 'School & org websites', 'Design a clear home page for a student organization, with an obvious “Join us” action.'],
              ['Smartphone', 'Mobile app screens', 'Mock up a study-planner or event app on a 390 px artboard before anyone writes code.'],
              ['Megaphone', 'Campaign landing pages', 'Combine edited photography and strong hierarchy for an event or fundraiser.'],
              ['Briefcase', 'Portfolio pieces', 'Turn class projects into polished case studies with before-and-after design decisions.'],
              ['Wrench', 'Redesign exercises', 'Pick a confusing website, list its usability problems, and redesign one page.'],
              ['Users', 'Team projects', 'Hand developers an organized PSD and exported assets they can build from accurately.'],
            ].map(([i, t, d]) => (
              <div key={t} className="app-item">
                <span className="app-item__icon"><Icon name={i} size={20} /></span>
                <div><strong>{t}</strong><p>{d}</p></div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="takeaways" title="Key takeaways">
          <Takeaways
            presenterBubble="Design one small interface this week!"
            items={[
              'UI is the interface; UX is the whole experience. Both decide whether a product succeeds.',
              'Photoshop’s layers, shapes, type, artboards, guides and Smart Objects make it a capable UI design environment.',
              'A repeatable workflow — purpose, structure, setup, design, organize, refine, review, export — produces better results than improvising.',
              'Design principles explain why a layout works; accessibility makes it work for more people.',
              'Shortcuts and non-destructive habits make your work faster and easier to change.',
            ]}
          />
        </Section>

        <Section id="next" title="Keep learning">
          <div className="finish">
            <div className="finish__score">
              <span className="finish__num">{lessonsDone}<small>/{LESSONS.length}</small></span>
              <span>lessons completed</span>
            </div>
            <div className="finish__actions">
              <button className="btn btn--primary" onClick={() => openPage('references')}><Icon name="BookMarked" /> View references</button>
              <button className="btn" onClick={() => openPage('multimedia')}><Icon name="GalleryHorizontalEnd" /> Explore the creative showcase</button>
              <button className="btn" onClick={() => openPage('about')}><Icon name="Users" /> Meet the creators</button>
            </div>
          </div>
        </Section>
        <LessonEnd pageId={page.id} />
      </div>
    </Artboard>
  );
}
