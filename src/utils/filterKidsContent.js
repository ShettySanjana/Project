/**
 * Kids profile filter - TMDB genre_ids
 * Only show Animation (16) OR Family (10751)
 */
const KIDS_GENRES = [16, 10751];

export const filterKidsContent = (movies) => {
  if (!Array.isArray(movies)) return [];
  return movies.filter((movie) => {
    const ids = movie.genre_ids || [];
    return ids.some((g) => KIDS_GENRES.includes(g));
  });
};
