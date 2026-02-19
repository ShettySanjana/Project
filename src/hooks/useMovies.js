import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchHomeContent, searchContent } from '../redux/slices/contentSlice';

export function useMovies() {
  const dispatch = useDispatch();
  const { hero, rows, searchResults, loading, error, useFallback } = useSelector(
    (state) => state.content
  );

  useEffect(() => {
    dispatch(fetchHomeContent());
  }, [dispatch]);

  const search = (query) => dispatch(searchContent(query));

  return {
    hero,
    rows,
    searchResults,
    loading,
    error,
    useFallback,
    fetchHomeContent: () => dispatch(fetchHomeContent()),
    search,
  };
}
