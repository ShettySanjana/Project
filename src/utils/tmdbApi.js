/**
 * TMDB API - Netflix&Chill
 * API Key: b2f0dde0cffd29b205c13281009cb770
 * Base: https://api.themoviedb.org/3
 * Images: https://image.tmdb.org/t/p/
 */

const TMDB_API_KEY = 'b2f0dde0cffd29b205c13281009cb770';
const TMDB_BASE = 'https://api.themoviedb.org/3';
export const IMAGE_BASE = 'https://image.tmdb.org/t/p';
export const IMAGE_ORIGINAL = 'https://image.tmdb.org/t/p/original';

export const getTrending = async () => {
  const res = await fetch(
    `${TMDB_BASE}/trending/movie/week?api_key=${TMDB_API_KEY}`
  );
  return res.json();
};

export const getPopular = async () => {
  const res = await fetch(
    `${TMDB_BASE}/movie/popular?api_key=${TMDB_API_KEY}`
  );
  return res.json();
};

export const getByGenre = async (genreId) => {
  const res = await fetch(
    `${TMDB_BASE}/discover/movie?api_key=${TMDB_API_KEY}&with_genres=${genreId}`
  );
  return res.json();
};

export const searchMovies = async (query) => {
  const res = await fetch(
    `${TMDB_BASE}/search/multi?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(query)}`
  );
  return res.json();
};

export const getMovieDetails = async (id) => {
  const res = await fetch(
    `${TMDB_BASE}/movie/${id}?api_key=${TMDB_API_KEY}`
  );
  return res.json();
};

export const getTvDetails = async (id) => {
  const res = await fetch(
    `${TMDB_BASE}/tv/${id}?api_key=${TMDB_API_KEY}`
  );
  return res.json();
};

/** Build poster URL - w500 for rows/cards */
export const posterUrl = (path, size = 'w500') =>
  !path ? null : path.startsWith('http') ? path : `${IMAGE_BASE}/${size}${path}`;

/** Build backdrop URL - original for hero */
export const backdropUrl = (path) =>
  path ? `${IMAGE_ORIGINAL}${path}` : null;
