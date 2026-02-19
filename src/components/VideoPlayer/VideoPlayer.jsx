import { useEffect, useRef } from 'react';
import { FiPlay, FiPause } from 'react-icons/fi';
import './VideoPlayer.css';

/**
 * VideoPlayer - YouTube trailer + HTML5 fallback
 * Fetches /movie/{id}/videos → YouTube trailer
 */
export default function VideoPlayer({ trailerUrl, fallbackSrc, onProgress, onEnded }) {
  const iframeRef = useRef(null);

  if (trailerUrl) {
    return (
      <div className="video-player-iframe-wrap">
        <iframe
          ref={iframeRef}
          src={trailerUrl}
          title="Trailer"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full border-0"
        />
      </div>
    );
  }

  return (
    <div className="video-player-html5">
      <video
        src={fallbackSrc}
        controls
        onTimeUpdate={onProgress}
        onEnded={onEnded}
        className="w-full h-full object-contain"
      />
    </div>
  );
}
