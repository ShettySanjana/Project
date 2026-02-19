import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiPlay, FiPlus, FiCheck, FiArrowLeft } from 'react-icons/fi';
import { useDispatch, useSelector } from 'react-redux';
import { fetchDetails } from '../../redux/slices/tmdbSlice';
import { add, remove } from '../../redux/slices/myListSlice';
import { backdropUrl, posterUrl } from '../../utils/tmdbApi';
import Row from '../../components/Row/Row';
import './Details.css';

/**
 * Details - TMDB movie/TV modal style
 */
export default function Details() {
  const { mediaType, id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { details, detailsLoading } = useSelector((state) => state.tmdb);
  const items = useSelector((state) => state.myList);
  const safeItems = Array.isArray(items) ? items : [];
  const hasInList = safeItems.some(
    (i) => i && (String(i.id) === String(id) || String(i.imdbID) === String(id))
  );

  useEffect(() => {
    if (id && mediaType) {
      dispatch(fetchDetails({ id, mediaType }));
    }
  }, [id, mediaType, dispatch]);

  const addToList = () => {
    if (!details) return;
    const item = {
      ...details,
      id: details.id || id,
      imdbID: String(details.id || id),
      media_type: mediaType,
    };
    if (hasInList) {
      dispatch(remove({ id, mediaType }));
    } else {
      dispatch(add(item));
    }
  };

  if (detailsLoading && !details) {
    return (
      <div className="details-loading">
        <div className="spinner" />
      </div>
    );
  }

  if (!details && !detailsLoading) {
    return (
      <div className="details-error">
        <p>Not found</p>
        <button onClick={() => navigate('/browse')}>Go back</button>
      </div>
    );
  }

  const bgImage = details.backdrop_path
    ? backdropUrl(details.backdrop_path)
    : details.poster_path
    ? posterUrl(details.poster_path, 'original')
    : null;
  const title = details.title || details.name;

  return (
    <div className="details">
      <div
        className="details__hero"
        style={{
          backgroundImage: bgImage ? `url(${bgImage})` : undefined,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="details__gradient" />
        <button className="details__back" onClick={() => navigate(-1)}>
          <FiArrowLeft /> Back
        </button>
        <div className="details__content">
          <h1>{title}</h1>
          {details.year && <span>{details.year}</span>}
          <p>{details.overview}</p>
          <div className="details__actions">
            <button
              className="details__btn details__btn--play"
              onClick={() => navigate(`/watch/${mediaType}/${id}`)}
            >
              <FiPlay size={24} /> Play
            </button>
            <button
              className={`details__btn details__btn--list ${hasInList ? 'in-list' : ''}`}
              onClick={addToList}
            >
              {hasInList ? <FiCheck size={20} /> : <FiPlus size={20} />}
              {hasInList ? 'In My List' : 'My List'}
            </button>
          </div>
        </div>
      </div>

      <div className="details__body">
        {details.genres?.length > 0 && (
          <section>
            <h2>Genres</h2>
            <p>{details.genres.map((g) => g.name).join(', ')}</p>
          </section>
        )}
      </div>
    </div>
  );
}
