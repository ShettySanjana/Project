import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiPlay, FiPlus, FiCheck, FiInfo } from 'react-icons/fi';
import { useDispatch, useSelector } from 'react-redux';
import { add, remove } from '../../redux/slices/myListSlice';
import { posterUrl } from '../../utils/tmdbApi';
import './MovieCard.css';

/**
 * MovieCard - TMDB Poster + Title + Year
 * Netflix hover: scale(1.08) + box-shadow
 */
export default function MovieCard({ item }) {
  const [hover, setHover] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const id = item?.id ?? item?.imdbID;
  if (!item || !id) return null;

  const poster = item.poster_path ? posterUrl(item.poster_path) : item.poster || item.poster_path;
  const title = item.title || item.name;
  const mediaType = item.media_type || (item.type === 'series' ? 'tv' : 'movie');
  const items = useSelector((state) => state.myList);
  const safeItems = Array.isArray(items) ? items : [];
  const hasInList = safeItems.some(
    (i) =>
      i &&
      (String(i.id) === String(id) || String(i.imdbID) === String(id)) &&
      (i.media_type === mediaType || !i.media_type)
  );

  const addToList = (e) => {
    e.stopPropagation();
    if (hasInList) {
      dispatch(remove({ id, mediaType }));
    } else {
      dispatch(add({ ...item, id, imdbID: String(id), media_type: mediaType }));
    }
  };

  const goTo = (path) => (e) => {
    e?.stopPropagation?.();
    navigate(path);
  };

  return (
    <div
      className={`movie-card ${hover ? 'movie-card--hover' : ''}`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div
        className="movie-card__poster"
        onClick={goTo(`/title/${mediaType}/${id}`)}
      >
        <img
          src={poster || 'https://via.placeholder.com/300x450/333/666?text=No+Poster'}
          alt={title}
          loading="lazy"
        />
        <div className={`movie-card__overlay ${hover ? 'movie-card__overlay--visible' : ''}`}>
          <button className="movie-card__play" onClick={goTo(`/watch/${mediaType}/${id}`)} aria-label="Play">
            <FiPlay size={36} />
          </button>
          <div className="movie-card__actions">
            <button className="movie-card__btn" onClick={addToList} aria-label={hasInList ? 'Remove' : 'Add'}>
              {hasInList ? <FiCheck size={20} /> : <FiPlus size={20} />}
            </button>
            <button className="movie-card__btn" onClick={goTo(`/title/${mediaType}/${id}`)} aria-label="Info">
              <FiInfo size={20} />
            </button>
          </div>
          <p className="movie-card__desc">{item.overview || item.plot || ''}</p>
        </div>
      </div>
      <div className="movie-card__meta">
        <h3>{title}</h3>
        {item.year && <span>{item.year}</span>}
      </div>
    </div>
  );
}
