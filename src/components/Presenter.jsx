import { useEffect, useState } from 'react';
import { PRESENTER } from '../config/assets.js';
import { useApp } from '../hooks/AppContext.jsx';

/* The presenter: Denver Reyes as a transparent PNG cut-out guiding the lesson.
   - Never cropped into a box: the image keeps its natural aspect ratio
     (height is set, width is auto) and its transparency.
   - Grounded with a soft floor shadow and a pastel back-light so it sits in
     the scene instead of looking pasted on.
   - `pose` picks a file from PRESENTER.poses and falls back to the default.
   - `bubble` adds a short speech bubble; `bubbleSide` says which side of the
     figure the bubble sits on (the side the content is on). */
export default function Presenter({
  pose = 'default',
  size = 'md',          // sm | md | lg
  bubble,
  bubbleSide = 'left',  // left | right | top
  className = '',
  decorative = false,
}) {
  const { settings } = useApp();
  const who = (pose !== 'default' && PRESENTER.poseNames?.[pose]) || PRESENTER.name;
  const preferred = (pose !== 'default' && PRESENTER.poses[pose]) || PRESENTER.default;
  const [src, setSrc] = useState(preferred);
  const [failed, setFailed] = useState(false);
  // A new pose on the same mounted presenter must load its own image
  useEffect(() => { setSrc(preferred); setFailed(false); }, [preferred]);

  if (!settings.showPresenter) return null;

  const onError = () => {
    if (src !== PRESENTER.default) setSrc(PRESENTER.default);
    else setFailed(true);
  };

  return (
    <figure
      className={`presenter presenter--${size} presenter--bubble-${bubbleSide} ${className}`}
      aria-hidden={decorative || undefined}
    >
      {bubble && (
        <figcaption className="presenter__bubble">
          <span className="presenter__who">{who.split(' ')[0]}</span>
          {bubble}
        </figcaption>
      )}
      <div className="presenter__stage">
        <span className="presenter__light" aria-hidden="true" />
        {!failed ? (
          <img
            className="presenter__img"
            src={src}
            alt={decorative ? '' : `${who}, presenter`}
            onError={onError}
            draggable="false"
            style={PRESENTER.mirror ? { transform: 'scaleX(-1)' } : undefined}
          />
        ) : (
          <div className="presenter__missing">Presenter image missing<br /><code>assets/presenter/denver-reyes.png</code></div>
        )}
        <span className="presenter__floor" aria-hidden="true" />
        {!PRESENTER.isFinal && <span className="presenter__ph">Placeholder</span>}
      </div>
    </figure>
  );
}
