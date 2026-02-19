import { useEffect, useRef, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiPlay, FiPause, FiVolume2, FiVolumeX, FiMaximize } from 'react-icons/fi';
import { useDispatch, useSelector } from 'react-redux';
import { fetchDetails } from '../../redux/slices/tmdbSlice';
import { setProgress } from '../../redux/slices/watchProgressSlice';

const DEMO_VIDEO = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';

/**
 * Watch - HTML5 player (demo video)
 */
export default function Watch() {
  const { mediaType, id } = useParams();
  const navigate = useNavigate();
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const { details } = useSelector((state) => state.tmdb);
  const dispatch = useDispatch();

  useEffect(() => {
    if (id && mediaType) dispatch(fetchDetails({ id, mediaType }));
  }, [id, mediaType, dispatch]);

  const title = details?.title || details?.name || 'Playing...';

  const saveProgress = () => {
    const v = videoRef.current;
    if (v && v.duration)
      dispatch(
        setProgress({
          contentId: id,
          mediaType,
          time: v.currentTime,
          duration: v.duration,
          item: { id, imdbID: id, title, poster_path: details?.poster_path },
        })
      );
  };

  useEffect(() => {
    const iv = setInterval(saveProgress, 5000);
    return () => clearInterval(iv);
  }, [id, mediaType, title, details]);

  const handleMouseMove = () => {
    setShowControls(true);
    clearTimeout(handleMouseMove.timer);
    handleMouseMove.timer = setTimeout(() => setShowControls(false), 3000);
  };

  return (
    <div className="watch" ref={containerRef} onMouseMove={handleMouseMove} onMouseLeave={() => setShowControls(false)}>
      <div className={`watch__controls ${showControls ? 'visible' : ''}`}>
        <button className="watch__back" onClick={() => navigate(-1)}>← Back</button>
        <h2 className="watch__title">{title}</h2>
        <div className="watch__video-wrap" onClick={() => videoRef.current?.paused ? videoRef.current?.play() : videoRef.current?.pause()}>
          <video
            ref={videoRef}
            src={DEMO_VIDEO}
            muted={muted}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={saveProgress}
          />
          {!playing && (
            <button className="watch__play-btn" onClick={(e) => { e.stopPropagation(); videoRef.current?.play(); }}>
              <FiPlay size={64} />
            </button>
          )}
        </div>
        <div className="watch__toolbar">
          <button onClick={() => videoRef.current?.paused ? videoRef.current?.play() : videoRef.current?.pause()}>
            {playing ? <FiPause size={24} /> : <FiPlay size={24} />}
          </button>
          <button onClick={() => setMuted((m) => !m)}>
            {muted ? <FiVolumeX size={24} /> : <FiVolume2 size={24} />}
          </button>
          <button onClick={() => containerRef.current?.requestFullscreen?.()}>
            <FiMaximize size={24} />
          </button>
        </div>
      </div>
    </div>
  );
}
