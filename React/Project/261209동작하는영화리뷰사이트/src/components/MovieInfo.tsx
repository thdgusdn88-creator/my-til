import type { Movie } from "../types";
import {
  formatRuntime,
  getAgeBadgeClass,
  getAverageRating,
} from "../utils/movie";

type MovieInfoProps = {
  movie: Movie;
  isFavorite: boolean;
  onToggleFavorite: () => void;
};

function MovieInfo({ movie, isFavorite, onToggleFavorite }: MovieInfoProps) {
  const hasReviews = movie.reviews.length > 0;
  const statusClass =
    movie.status === "상영중"
      ? "bg-amber-400 text-slate-900"
      : "bg-slate-600 text-slate-100";

  return (
    <section className="flex flex-col items-center gap-8 md:flex-row md:items-center">
      {/* 포스터 */}
      <div
        className={`flex h-90 w-60 shrink-0 items-end rounded-2xl bg-linear-to-br p-5 shadow-xl ${movie.posterColor}`}
      >
        <span className="text-xl font-bold text-white">{movie.title}</span>
      </div>

      {/* 기본 정보 */}
      <div className="w-full">
        <div className="flex gap-2">
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold ${getAgeBadgeClass(movie.ageRating)}`}
          >
            {movie.ageRating}
          </span>
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold ${statusClass}`}
          >
            {movie.status}
          </span>
        </div>

        <h2 className="mt-3 text-4xl font-bold text-white">{movie.title}</h2>
        <p className="mt-4 text-slate-300">
          {movie.year} · {movie.genre} · {formatRuntime(movie.runtime)}
        </p>
        <p className="mt-3 text-slate-400">감독 {movie.director}</p>

        <p className="mt-4 flex items-baseline gap-2">
          {hasReviews ? (
            <>
              <span className="text-2xl text-amber-400">★</span>
              <span className="text-2xl font-bold text-amber-400">
                {getAverageRating(movie.reviews)}
              </span>
              <span className="text-sm text-slate-400">
                / 5 (리뷰 {movie.reviews.length}개)
              </span>
            </>
          ) : (
            <span className="text-slate-400">아직 리뷰가 없습니다</span>
          )}
        </p>

        <button
          type="button"
          onClick={onToggleFavorite}
          className={`mt-5 rounded-lg px-4 py-2 text-sm font-bold ${
            isFavorite
              ? "bg-rose-500 text-white hover:bg-rose-400"
              : "bg-slate-700 text-slate-100 hover:bg-slate-600"
          }`}
        >
          {isFavorite ? "♥ 찜 해제" : "♡ 찜하기"}
        </button>
      </div>
    </section>
  );
}

export default MovieInfo;
