import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiSearch, FiChevronDown, FiLogOut } from 'react-icons/fi';
import { useAuth } from '../../hooks/useAuth';
import { useSelector, useDispatch } from 'react-redux';
import { fetchSearch } from '../../redux/slices/tmdbSlice';
import { posterUrl } from '../../utils/tmdbApi';
import './Navbar.css';

/**
 * Navbar - Netflix logo + TMDB search
 * On submit: navigate to /search?q=query
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef(null);
  const { logout } = useAuth();
  const activeProfile = useSelector((state) => state.profile);
  const { searchResults, searchLoading } = useSelector((state) => state.tmdb);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) searchInputRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    if (!searchQuery.trim()) return;
    const timer = setTimeout(() => dispatch(fetchSearch({ query: searchQuery })), 300);
    return () => clearTimeout(timer);
  }, [searchQuery, dispatch]);

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    navigate('/profile');
  };

  const handleSearchSubmit = (e) => {
    e?.preventDefault?.();
    const q = searchQuery.trim();
    if (q) navigate(`/search?q=${encodeURIComponent(q)}`);
    setSearchOpen(false);
  };

  const handleResultClick = (item) => {
    const mediaType = item.media_type || (item.type === 'series' ? 'tv' : 'movie');
    const mid = item.id || item.imdbID;
    navigate(`/title/${mediaType}/${mid}`);
    setSearchOpen(false);
    setSearchQuery('');
  };

  const validResults = (searchResults || []).filter(
    (i) => i && (i.id || i.imdbID) && (i.poster_path || i.poster)
  );

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        <Link to="/browse" className="navbar__logo">Netflix&Chill</Link>
        <nav className="navbar__nav">
          <Link to="/browse">Home</Link>
          <Link to="/browse?category=movies">Movies</Link>
          <Link to="/browse?category=tv">TV Shows</Link>
          <Link to="/browse?category=mylist">My List</Link>
        </nav>
        <div className="navbar__right">
          <form
            className={`navbar__search ${searchOpen ? 'navbar__search--open' : ''}`}
            onSubmit={handleSearchSubmit}
          >
            <button
              type="button"
              onClick={() => setSearchOpen(!searchOpen)}
              className="navbar__search-btn"
              aria-label="Search"
            >
              <FiSearch size={20} />
            </button>
            <div className="navbar__search-input-wrap">
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Titles, people, genres"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="navbar__search-input"
              />
              {searchQuery && (
                <div className="navbar__search-results">
                  {searchLoading ? (
                    <div className="navbar__search-loading">Searching...</div>
                  ) : validResults.length > 0 ? (
                    validResults.slice(0, 12).map((item) => (
                      <button
                        key={item.id || item.imdbID}
                        type="button"
                        onClick={() => handleResultClick(item)}
                        className="navbar__search-item"
                      >
                        <img
                          src={posterUrl(item.poster_path) || item.poster}
                          alt=""
                        />
                        <span>{item.title || item.name}</span>
                      </button>
                    ))
                  ) : (
                    <div className="navbar__search-empty">No results</div>
                  )}
                </div>
              )}
            </div>
          </form>
          <div className="navbar__profile">
            <button onClick={() => setDropdownOpen(!dropdownOpen)} className="navbar__profile-btn">
              <span className="navbar__avatar">
                {activeProfile?.name?.trim()?.charAt(0)?.toUpperCase() || 'U'}
              </span>
              <FiChevronDown className={dropdownOpen ? 'rotate-180' : ''} size={16} />
            </button>
            {dropdownOpen && (
              <>
                <div className="navbar__backdrop" onClick={() => setDropdownOpen(false)} />
                <div className="navbar__dropdown">
                  <Link to="/profile" onClick={() => setDropdownOpen(false)}>Manage Profiles</Link>
                  <button type="button" onClick={handleLogout}><FiLogOut /> Sign out</button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
