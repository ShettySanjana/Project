import { useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import Hero from '../../components/Hero/Hero';
import Row from '../../components/Row/Row';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllRows } from '../../redux/slices/tmdbSlice';
import { selectContinueWatching } from '../../redux/slices/watchProgressSlice';
import { filterKidsContent } from '../../utils/filterKidsContent';
import { posterUrl } from '../../utils/tmdbApi';
import './Browse.css';

export default function Browse() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const category = searchParams.get('category');
  const activeProfile = useSelector((state) => state.profile);
  const isKids = activeProfile?.kidMode || activeProfile?.isKids;
  const { rows, loading, error } = useSelector((state) => state.tmdb);
  const myListItems = useSelector((state) => state.myList);
  const safeMyList = Array.isArray(myListItems) ? myListItems : [];

  useEffect(() => {
    dispatch(fetchAllRows(isKids));
  }, [dispatch, isKids]);

  let displayRows = rows.filter((r) => r.items?.length > 0);

  if (isKids) {
    displayRows = displayRows
      .map((r) => ({
        ...r,
        items: filterKidsContent(r.items),
      }))
      .filter((r) => r.items.length > 0);
  }

  const pool = [...safeMyList, ...displayRows.flatMap((r) => r.items || [])];
  const continueWatching = useSelector((state) => selectContinueWatching(state, pool));

  if (loading && displayRows.length === 0) {
    return (
      <div className="browse-loading">
        <div className="spinner" />
      </div>
    );
  }

  if (error && displayRows.length === 0) {
    return (
      <div className="browse-error">
        <p>Unable to load content. Check your connection and try again.</p>
        <button onClick={() => dispatch(fetchAllRows(isKids))}>Retry</button>
      </div>
    );
  }

  if (category === 'mylist') {
    const myListToShow = isKids ? filterKidsContent(safeMyList) : safeMyList;
    return (
      <div className="browse browse--mylist">
        <h1 className="browse__section-title">My List</h1>
        {myListToShow.length === 0 ? (
          <p className="browse__empty">Your list is empty. Add titles from the home page.</p>
        ) : (
          <div className="browse__grid">
            {myListToShow.map((item) => {
              const mid = item.id || item.imdbID;
              const mtype = item.media_type || (item.type === 'series' ? 'tv' : 'movie');
              const img = item.poster_path
                ? posterUrl(item.poster_path)
                : item.poster_path || item.poster;
              return (
                <div
                  key={mid}
                  className="browse__card"
                  onClick={() => navigate(`/title/${mtype}/${mid}`)}
                >
                  <img
                    src={img || 'https://via.placeholder.com/300x450/333/666?text=No+Poster'}
                    alt={item.title || item.name}
                  />
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  const getType = (i) => i.media_type || (i.type === 'series' ? 'tv' : 'movie');
  const filteredRows =
    category === 'movies'
      ? displayRows
          .map((r) => ({
            ...r,
            items: (r.items || []).filter((i) => getType(i) === 'movie'),
          }))
          .filter((r) => r.items.length > 0)
      : category === 'tv'
      ? displayRows
          .map((r) => ({
            ...r,
            items: (r.items || []).filter((i) => getType(i) === 'tv'),
          }))
          .filter((r) => r.items.length > 0)
      : displayRows;

  return (
    <div className="browse">
      <Hero />
      <div className="browse__rows">
        {continueWatching.length > 0 && (
          <Row title="Continue Watching" items={continueWatching} isKids={isKids} />
        )}
        {safeMyList.length > 0 && (
          <Row
            title="My List"
            items={isKids ? filterKidsContent(safeMyList) : safeMyList}
            isKids={isKids}
          />
        )}
        {filteredRows.map((row) => (
          <Row key={row.title} title={row.title} items={row.items} isKids={isKids} />
        ))}
      </div>
    </div>
  );
}
