import Overview from './Overview.jsx';
import IntroUiUx from './lessons/L1IntroUiUx.jsx';
import PhotoshopIntro from './lessons/L2Photoshop.jsx';
import Tools from './lessons/L3Tools.jsx';
import Workflow from './lessons/L4Workflow.jsx';
import Principles from './lessons/L5Principles.jsx';
import Tips from './lessons/L6Tips.jsx';
import VideoLesson from './lessons/L7Video.jsx';
import Conclusion from './lessons/L8Conclusion.jsx';
import References from './lessons/References.jsx';
import Multimedia from './showcase/Multimedia.jsx';
import DesignElements from './showcase/DesignElements.jsx';
import DesignPrinciples from './showcase/DesignPrinciples.jsx';
import RasterVector from './showcase/RasterVector.jsx';
import PhotoEditing from './showcase/PhotoEditing.jsx';
import ComputerGraphics from './showcase/ComputerGraphics.jsx';
import VideoEditing from './showcase/VideoEditing.jsx';
import About from './About.jsx';

const MAP = {
  overview: Overview,
  'intro-uiux': IntroUiUx,
  photoshop: PhotoshopIntro,
  tools: Tools,
  workflow: Workflow,
  principles: Principles,
  tips: Tips,
  video: VideoLesson,
  conclusion: Conclusion,
  references: References,
  multimedia: Multimedia,
  'design-elements': DesignElements,
  'design-principles': DesignPrinciples,
  'raster-vector': RasterVector,
  'photo-editing': PhotoEditing,
  'computer-graphics': ComputerGraphics,
  'video-editing': VideoEditing,
  about: About,
};

export default function PageView({ pageId, section }) {
  const C = MAP[pageId] || Overview;
  return <C section={section} />;
}
