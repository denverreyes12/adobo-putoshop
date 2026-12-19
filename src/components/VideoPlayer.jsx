import { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';

const fmt = (s) => {
  if (!isFinite(s)) return '0:00';
  const m = Math.floor(s / 60);
  const ss = Math.floor(s % 60).toString().padStart(2, '0');
  return `${m}:${ss}`;
};

/* HTML5 video with custom Soft Club controls: play/pause, timeline, time,
   volume/mute, speed, captions (if provided) and fullscreen.
   If the file is missing it says so — it never pretends a placeholder is the video. */
export default function VideoPlayer({ src, srcWebm, poster, captions, title, missingPath, missingTitle = 'Tutorial video not added yet' }) {
  const wrap = useRef(null);
  const v = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [t, setT] = useState(0);
  const [dur, setDur] = useState(0);
  const [vol, setVol] = useState(0.8);
  const [muted, setMuted] = useState(false);
  const [rate, setRate] = useState(1);
  const [cc, setCc] = useState(true);
  const [missing, setMissing] = useState(!src);
  const [fs, setFs] = useState(false);

  useEffect(() => {
    const on = () => setFs(document.fullscreenElement === wrap.current);
    document.addEventListener('fullscreenchange', on);
    return () => document.removeEventListener('fullscreenchange', on);
  }, []);
  useEffect(() => { if (v.current) { v.current.volume = vol; v.current.muted = muted; } }, [vol, muted]);
  useEffect(() => { if (v.current) v.current.playbackRate = rate; }, [rate]);
  useEffect(() => {
    const track = v.current?.textTracks?.[0];
    if (track) track.mode = cc ? 'showing' : 'hidden';
  }, [cc, missing]);

  const toggle = () => {
    if (missing || !v.current) return;
    if (v.current.paused) v.current.play().catch(() => setMissing(true));
    else v.current.pause();
  };
  const seek = (val) => { if (v.current) { v.current.currentTime = val; setT(val); } };
  const fullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else wrap.current?.requestFullscreen?.();
  };
  const onKey = (e) => {
    if (missing) return;
    if (e.target.tagName === 'INPUT' && e.target.type === 'range' && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) return;
    if (e.key === ' ' || e.key === 'k') { e.preventDefault(); toggle(); }
    if (e.key === 'ArrowRight') seek(Math.min(dur, t + 5));
    if (e.key === 'ArrowLeft') seek(Math.max(0, t - 5));
    if (e.key === 'm') setMuted((m) => !m);
    if (e.key === 'f') fullscreen();
  };

  return (
    <div className={`vp ${playing ? 'is-playing' : ''} ${fs ? 'is-fs' : ''}`} ref={wrap} onKeyDown={onKey}>
      <div className="vp__screen">
        {!missing ? (
          <video
            ref={v}
            poster={poster || undefined}
            preload="metadata"
            playsInline
            onClick={toggle}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onTimeUpdate={(e) => setT(e.currentTarget.currentTime)}
            onLoadedMetadata={(e) => setDur(e.currentTarget.duration)}
            onError={() => setMissing(true)}
            aria-label={title}
          >
            {srcWebm && <source src={srcWebm} type="video/webm" />}
            {src && <source src={src} type="video/mp4" onError={() => setMissing(true)} />}
            {captions && <track kind="captions" src={captions} srcLang="en" label="English" default />}
          </video>
        ) : (
          <div className="vp__missing" style={poster ? { backgroundImage: `url("${poster}")` } : undefined}>
            <div className="vp__missing-card">
              <Icon name="Clapperboard" size={28} />
              <strong>{missingTitle}</strong>
              <span>This player is ready. Place the creators’ exported video at</span>
              <code>public/assets/{missingPath}</code>
              <span>and it will appear here automatically.</span>
            </div>
          </div>
        )}
        {!missing && !playing && (
          <button className="vp__big" onClick={toggle} aria-label="Play video"><Icon name="Play" size={30} /></button>
        )}
      </div>

      <div className="vp__controls">
        <button className="vp__btn" onClick={toggle} disabled={missing} aria-label={playing ? 'Pause' : 'Play'}>
          <Icon name={playing ? 'Pause' : 'Play'} size={18} />
        </button>
        <span className="vp__time" aria-live="off">{fmt(t)} / {fmt(dur)}</span>
        <input
          className="vp__range vp__timeline"
          type="range" min="0" max={dur || 0} step="0.1" value={t}
          onChange={(e) => seek(+e.target.value)}
          disabled={missing}
          aria-label="Seek"
          aria-valuetext={`${fmt(t)} of ${fmt(dur)}`}
          style={{ '--p': `${dur ? (t / dur) * 100 : 0}%` }}
        />
        <button className="vp__btn" onClick={() => setMuted((m) => !m)} disabled={missing} aria-label={muted ? 'Unmute' : 'Mute'}>
          <Icon name={muted || vol === 0 ? 'VolumeX' : vol < 0.5 ? 'Volume1' : 'Volume2'} size={18} />
        </button>
        <input
          className="vp__range vp__vol"
          type="range" min="0" max="1" step="0.05" value={muted ? 0 : vol}
          onChange={(e) => { setVol(+e.target.value); setMuted(+e.target.value === 0); }}
          disabled={missing}
          aria-label="Volume"
          style={{ '--p': `${(muted ? 0 : vol) * 100}%` }}
        />
        <select className="vp__rate" value={rate} onChange={(e) => setRate(+e.target.value)} disabled={missing} aria-label="Playback speed">
          {[0.5, 0.75, 1, 1.25, 1.5, 2].map((r) => <option key={r} value={r}>{r}×</option>)}
        </select>
        {captions && (
          <button className="vp__btn" onClick={() => setCc((c) => !c)} disabled={missing} aria-pressed={cc} aria-label="Captions">
            <Icon name="Captions" size={18} />
          </button>
        )}
        <button className="vp__btn" onClick={fullscreen} disabled={missing} aria-label={fs ? 'Exit fullscreen' : 'Fullscreen'}>
          <Icon name={fs ? 'Minimize' : 'Maximize'} size={18} />
        </button>
      </div>
    </div>
  );
}
