import type { Movie, ReviewInput } from "../types";
import MovieInfo from "./MovieInfo";
import Synopsis from "./Synopsis";
import CastList from "./CastList";
import ReviewList from "./ReviewList";
import ReviewForm from "./ReviewForm";

type DetailViewProps = {
  movie: Movie;
  isFavorite: boolean;
  newReviewIds: number[];
  onBack: () => void;
  onToggleFavorite: (id: number) => void;
  onAddReview: (movieId: number, input: ReviewInput) => void;
};

function DetailView({
  movie,
  isFavorite,
  newReviewIds,
  onBack,
  onToggleFavorite,
  onAddReview,
}: DetailViewProps) {
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-10">
      <div>
        <button
          type="button"
          onClick={onBack}
          className="rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-sm text-slate-200 hover:border-amber-400"
        >
          ← 목록으로
        </button>
      </div>

      <MovieInfo
        movie={movie}
        isFavorite={isFavorite}
        onToggleFavorite={() => onToggleFavorite(movie.id)}
      />
      <Synopsis synopsis={movie.synopsis} />
      <CastList cast={movie.cast} />

      <div className="flex flex-col gap-4">
        <ReviewList reviews={movie.reviews} newReviewIds={newReviewIds} />
        <ReviewForm onSubmit={(input) => onAddReview(movie.id, input)} />
      </div>
    </div>
  );
}

export default DetailView;
