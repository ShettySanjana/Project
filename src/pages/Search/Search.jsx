import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FiSearch } from 'react-icons/fi';
import { useDispatch, useSelector } from 'react-redux';
import { fetchSearch } from '../../redux/slices/tmdbSlice';
import MovieCard from '../../components/MovieCard/MovieCard';
import './Search.css';

/**
 * Search - TMDB multi search from ?q= query
 */
export default function Search() {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const queryFromUrl = new URLSearchParams(location.search).get('q') || '';
  const [query, setQuery] = useState(queryFromUrl);
  const { searchResults, searchLoading, searchTotal, error } = useSelector((state) => state.tmdb);

  useEffect(() => {
    setQuery(queryFromUrl);
  }, [queryFromUrl]);

  useEffect(() => {
    if (queryFromUrl.trim()) {
      dispatch(fetchSearch({ query: queryFromUrl }));
    }
  }, [queryFromUrl, dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const q = query.trim();
    if (q) navigate(`/search?q=${encodeURIComponent(q)}`);
  };

  const results = (searchResults || []).filter((i) => i && (i.id || i.imdbID));

  const showLoading = searchLoading;
  const showNoResults = !searchLoading && queryFromUrl && results.length === 0 && !error;
  const showError = error && queryFromUrl;

  return (
    <div className="search-page">
      <form className="search-page__header" onSubmit={handleSubmit}>
        <div className="search-page__input-wrap">
          <FiSearch size={24} />
          <input
            type="text"
            placeholder="Search movies and TV shows..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
        </div>
        <button type="button" onClick={() => navigate('/browse')}>Cancel</button>
      </form>
      <div className="search-page__results">
        {showLoading && (
          <div className="search-page__loading">
            <div className="spinner" />
          </div>
        )}
        {showError && <p className="search-page__error">{error}</p>}
        {showNoResults && !showError && (
          <p className="search-page__empty">No results found for &quot;{queryFromUrl}&quot;</p>
        )}
        {!showLoading && results.length > 0 && (
          <>
            {searchTotal > 0 && <p className="search-page__count">{searchTotal} results</p>}
            <div className="search-page__grid">
              {results.map((item) => (
                <MovieCard key={item.id || item.imdbID} item={item} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
