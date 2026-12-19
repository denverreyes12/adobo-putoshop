import Icon from '../components/Icon.jsx';
import { useApp } from '../hooks/AppContext.jsx';

/* The document tab strip above the canvas — like an open file in a creative app. */
const slug = (t) => t.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export default function DocTab({ page, kind }) {
  const { navigate } = useApp();
  const file = kind === 'lesson' ? `lesson-0${page.number}.ap` : `${slug(page.short)}.ap`;
  return (
    <div className="doctabs">
      <div className="doctab" role="presentation">
        <Icon name={kind === 'lesson' ? 'FileText' : kind === 'showcase' ? 'Image' : 'File'} size={14} />
        <span className="doctab__name">{file}</span>
        <span className="doctab__zoom">@ 100% (RGB/8#)</span>
        <button className="doctab__close" onClick={() => navigate('#/home')} aria-label="Close document and return to the home screen">
          <Icon name="X" size={13} />
        </button>
      </div>
    </div>
  );
}
