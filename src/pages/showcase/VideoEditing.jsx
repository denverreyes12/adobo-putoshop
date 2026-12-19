import Icon from '../../components/Icon.jsx';
import VideoPlayer from '../../components/VideoPlayer.jsx';
import { Artboard, LessonHero, Section, Prose, LessonEnd } from '../../components/LessonKit.jsx';
import { PAGE_BY_ID } from '../../data/pages.js';
import { VIDEOS } from '../../data/showcase.js';

const page = PAGE_BY_ID['video-editing'];

export default function VideoEditing() {
  return (
    <Artboard name="Artboard — Showcase · Video Editing">
      <LessonHero page={page} bubble="Press play on our projects." pose="present" />
      <div className="lbody">
        <Section id="videos" title="Video projects">
                    <div className="vids">
            {VIDEOS.map((v, i) => (
              <article key={i} className="vid">
                <VideoPlayer src={v.video} poster={v.poster} title={v.title} missingPath="portfolio/video-editing/your-video.mp4" missingTitle="Video not added yet" />
                <div className="vid__info">
                  <div className="work__meta">{v.placeholder && <span className="chip chip--pink">Placeholder</span>}</div>
                  <h3>{v.title}</h3>
                  <p className="work__by">by {v.creator}</p>
                  <p>{v.description}</p>
                  <p className="work__tools"><Icon name="Wrench" size={13} /> {v.tools.join(' · ')}</p>
                  <p className="work__tools"><Icon name="Sparkles" size={13} /> {v.techniques.join(' · ')}</p>
                </div>
              </article>
            ))}
          </div>
        </Section>
        <LessonEnd pageId={page.id} />
      </div>
    </Artboard>
  );
}
