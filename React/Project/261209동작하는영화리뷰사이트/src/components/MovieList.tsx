import type { Movie } from "../types";
import MovieCard from "./MovieCard";

type MovieListProps = {
  movies: Movie[];
  favoriteIds: number[];
  emptyMessage: string;
  onSelect: (id: number) => void;
  onToggleFavorite: (id: number) => void;
};

function MovieList({
  movies,
  favoriteIds,
  emptyMessage,
  onSelect,
  onToggleFavorite,
}: MovieListProps) {
  if (movies.length === 0) {
    return <p className="py-20 text-center text-slate-400">{emptyMessage}</p>;
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          isFavorite={favoriteIds.includes(movie.id)}
          onSelect={onSelect}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}

export default MovieList;
