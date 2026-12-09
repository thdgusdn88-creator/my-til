import type { KeyboardEvent } from "react";
import type { Movie } from "../types";
import { formatRuntime, getAverageRating } from "../utils/movie";

type MovieCardProps = {
  movie: Movie;
  isFavorite: boolean;
  onSelect: (id: number) => void;
  onToggleFavorite: (id: number) => void;
};

function MovieCard({
  movie,
  isFavorite,
  onSelect,
  onToggleFavorite,
}: MovieCardProps) {
  const hasReviews = movie.reviews.length > 0;

  // 키보드(Enter, Space)로도 카드를 열 수 있게 (하트 버튼에서 올라온 키 입력은 무시)
  const handleKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      onSelect(movie.id);
    }
  };

  return (
    <article
      tabIndex={0}
      onClick={() => onSelect(movie.id)}
      onKeyDown={handleKeyDown}
      className="cursor-pointer overflow-hidden rounded-xl bg-slate-800 transition hover:-translate-y-1 hover:shadow-xl focus:outline-2 focus:outline-amber-400"
    >
      {/* 포스터 */}
      <div
        className={`flex h-48 items-end bg-linear-to-br p-4 ${movie.posterColor}`}
      >
        <span className="text-lg font-bold text-white">{movie.title}</span>
      </div>

      {/* 정보 */}
      <div className="p-4">
        <p className="font-bold text-white">{movie.title}</p>
        <p className="mt-1 text-xs text-slate-400">
          {movie.genre} · {formatRuntime(movie.runtime)}
        </p>

        <div className="mt-3 flex items-center justify-between">
          <span className="text-sm font-bold text-amber-400">
            {hasReviews
              ? `★ ${getAverageRating(movie.reviews)}`
              : "리뷰 없음"}
          </span>
          <button
            type="button"
            aria-label={isFavorite ? "찜 해제" : "찜하기"}
            onClick={(e) => {
              e.stopPropagation(); // 카드 클릭(상세 이동)이 같이 실행되지 않게
              onToggleFavorite(movie.id);
            }}
            className={`text-xl ${
              isFavorite
                ? "text-rose-500"
                : "text-slate-500 hover:text-rose-400"
            }`}
          >
            {isFavorite ? "♥" : "♡"}
          </button>
        </div>
      </div>
    </article>
  );
}

export default MovieCard;
