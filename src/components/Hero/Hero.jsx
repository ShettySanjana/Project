import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiPlay, FiPlus, FiInfo } from 'react-icons/fi';
import { useSelector, useDispatch } from 'react-redux';
import { add, remove } from '../../redux/slices/myListSlice';
import { getTrending } from '../../utils/tmdbApi';
import { backdropUrl } from '../../utils/tmdbApi';
import './Hero.css';

/**
 * Hero - Cinematic backdrop from TMDB trending
 * Netflix-style hero banner
 */
export default function Hero() {
  const [movie, setMovie] = useState(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const items = useSelector((state) => state.myList);
  const safeItems = Array.isArray(items) ? items : [];
  const mediaType = movie?.media_type || 'movie';
  const hasInList = safeItems.some(
    (i) => i && (String(i.id) === String(movie?.id) || i.imdbID === String(movie?.id))
  );

  useEffect(() => {
    getTrending().then((data) => {
      const results = data.results || [];
      if (results.length) {
        const random = results[Math.floor(Math.random() * Math.min(results.length, 10))];
        if (random?.backdrop_path) {
          setMovie({
            id: random.id,
            title: random.title,
            overview: random.overview,
            backdrop_path: random.backdrop_path,
            poster_path: random.poster_path,
            release_date: random.release_date,
            media_type: 'movie',
          });
        }
      }
    });
  }, []);

  const addToList = () => {
    if (!movie) return;
    const item = {
      id: movie.id,
      imdbID: String(movie.id),
      title: movie.title,
      poster_path: movie.poster_path,
      backdrop_path: movie.backdrop_path,
      overview: movie.overview,
      year: movie.release_date?.slice(0, 4),
      media_type: 'movie',
    };
    if (hasInList) {
      dispatch(remove({ id: movie.id, mediaType }));
    } else {
      dispatch(add(item));
    }
  };

  if (!movie?.backdrop_path) return null;

  const title = movie.title;
  const year = movie.release_date?.slice(0, 4);

  return (
    <div className="hero">
      <div
        className="hero__bg"
        style={{
          backgroundImage: `url(${backdropUrl(movie.backdrop_path)})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />
      <div className="hero__content">
        <h1 className="hero__title">{title}</h1>
        {year && <span className="hero__year">{year}</span>}
        <p className="hero__plot">{movie.overview || ''}</p>
        <div className="hero__actions">
          <button
            className="hero__btn hero__btn--play"
            onClick={() => navigate(`/watch/movie/${movie.id}`)}
          >
            <FiPlay size={24} /> Play
          </button>
          <button className="hero__btn hero__btn--list" onClick={addToList}>
            <FiPlus size={20} /> Add to My List
          </button>
          <button
            className="hero__btn hero__btn--info"
            onClick={() => navigate(`/title/movie/${movie.id}`)}
          >
            <FiInfo size={22} /> More Info
          </button>
        </div>
      </div>
    </div>
  );
}
