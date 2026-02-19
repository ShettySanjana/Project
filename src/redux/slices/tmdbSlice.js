/**
 * TMDB API Slice - Movies, Search, Details
 */
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
  getTrending,
  getPopular,
  getByGenre,
  searchMovies,
  getMovieDetails,
  getTvDetails,
} from '../../utils/tmdbApi';
import { filterKidsContent } from '../../utils/filterKidsContent';

const normalizeMovie = (m) => {
  if (!m || !m.id) return null;
  const title = m.title || m.name;
  const year = m.release_date || m.first_air_date || '';
  return {
    id: m.id,
    imdbID: String(m.id),
    title,
    name: title,
    year: year ? year.slice(0, 4) : '',
    poster_path: m.poster_path,
    backdrop_path: m.backdrop_path,
    overview: m.overview,
    genre_ids: m.genre_ids || [],
    media_type: m.media_type || (m.first_air_date ? 'tv' : 'movie'),
  };
};

export const fetchSearch = createAsyncThunk(
  'tmdb/fetchSearch',
  async ({ query }, { rejectWithValue }) => {
    if (!query?.trim()) return { items: [], totalResults: 0 };
    const data = await searchMovies(query);
    const results = (data.results || []).filter(
      (r) => r.media_type === 'movie' || r.media_type === 'tv'
    );
    const items = results.map(normalizeMovie).filter(Boolean);
    return { items, totalResults: data.total_results || items.length };
  }
);

export const fetchDetails = createAsyncThunk(
  'tmdb/fetchDetails',
  async ({ id, mediaType = 'movie' }, { rejectWithValue }) => {
    const fetcher = mediaType === 'tv' ? getTvDetails : getMovieDetails;
    const data = await fetcher(id);
    if (data?.status_code) return rejectWithValue('Not found');
    return {
      ...normalizeMovie(data),
      ...data,
      id: data.id,
      imdbID: String(data.id),
      title: data.title || data.name,
      name: data.title || data.name,
      year: (data.release_date || data.first_air_date || '').slice(0, 4),
      overview: data.overview,
      backdrop_path: data.backdrop_path,
    };
  }
);

export const fetchTrending = createAsyncThunk(
  'tmdb/fetchTrending',
  async () => {
    const data = await getTrending();
    return (data.results || []).map(normalizeMovie).filter(Boolean);
  }
);

export const fetchAllRows = createAsyncThunk(
  'tmdb/fetchAllRows',
  async (isKids = false) => {
    const rows = [];
    const configs = [
      { title: 'Trending', fn: getTrending, key: 'results' },
      { title: 'Popular', fn: getPopular, key: 'results' },
      { title: 'Action', fn: () => getByGenre(28), key: 'results' },
      { title: 'Comedy', fn: () => getByGenre(35), key: 'results' },
      { title: 'Horror', fn: () => getByGenre(27), key: 'results' },
      { title: 'Animation', fn: () => getByGenre(16), key: 'results' },
    ];
    for (const { title, fn, key } of configs) {
      try {
        const data = await fn();
        const raw = (data[key] || []).map(normalizeMovie).filter(Boolean);
        const items = isKids ? filterKidsContent(raw) : raw;
        if (items.length) rows.push({ title, items });
      } catch {
        // Skip failed rows
      }
    }
    return rows;
  }
);

const tmdbSlice = createSlice({
  name: 'tmdb',
  initialState: {
    rows: [],
    hero: null,
    trending: [],
    searchResults: [],
    searchTotal: 0,
    details: null,
    loading: false,
    searchLoading: false,
    detailsLoading: false,
    error: null,
  },
  reducers: {
    clearSearch: (state) => {
      state.searchResults = [];
      state.searchTotal = 0;
    },
    clearDetails: (state) => {
      state.details = null;
    },
    setHero: (state, action) => {
      state.hero = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllRows.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllRows.fulfilled, (state, action) => {
        state.loading = false;
        state.rows = action.payload;
        state.trending =
          action.payload.find((r) => r.title === 'Trending')?.items || [];
      })
      .addCase(fetchAllRows.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error?.message;
      })
      .addCase(fetchTrending.pending, () => {})
      .addCase(fetchTrending.fulfilled, (state, action) => {
        state.trending = action.payload;
      })
      .addCase(fetchSearch.pending, (state) => {
        state.searchLoading = true;
        state.error = null;
      })
      .addCase(fetchSearch.fulfilled, (state, action) => {
        state.searchLoading = false;
        state.searchResults = action.payload.items;
        state.searchTotal = action.payload.totalResults;
      })
      .addCase(fetchSearch.rejected, (state, action) => {
        state.searchLoading = false;
        state.searchResults = [];
        state.error = action.payload || action.error?.message || 'Search failed';
      })
      .addCase(fetchDetails.pending, (state) => {
        state.detailsLoading = true;
        state.details = null;
      })
      .addCase(fetchDetails.fulfilled, (state, action) => {
        state.detailsLoading = false;
        state.details = action.payload;
      })
      .addCase(fetchDetails.rejected, (state) => {
        state.detailsLoading = false;
        state.details = null;
      });
  },
});

export const { clearSearch, clearDetails, setHero } = tmdbSlice.actions;
export default tmdbSlice.reducer;
