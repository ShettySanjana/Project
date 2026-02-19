import { useRef } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import MovieCard from '../MovieCard/MovieCard';
import { filterKidsContent } from '../../utils/filterKidsContent';
import './Row.css';

/**
 * Row - Horizontal scroll + Netflix hover
 * Uses TMDB poster_path with w500
 */
export default function Row({ title, items = [], hideTitle, isKids }) {
  const scrollRef = useRef(null);
  const displayItems = isKids ? filterKidsContent(items) : items || [];
  const validItems = displayItems.filter((i) => i && (i.id || i.imdbID));

  const scroll = (dir) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  return (
    <section className="row">
      {!hideTitle && title && <h2 className="row__title">{title}</h2>}
      <div className="row__container">
        <button className="row__nav row__nav--left" onClick={() => scroll(-1)} aria-label="Scroll left">
          <FiChevronLeft size={32} />
        </button>
        <div className="row__scroll" ref={scrollRef}>
          {validItems.map((item) => (
            <MovieCard key={item.id || item.imdbID} item={item} />
          ))}
        </div>
        <button className="row__nav row__nav--right" onClick={() => scroll(1)} aria-label="Scroll right">
          <FiChevronRight size={32} />
        </button>
      </div>
    </section>
  );
}
