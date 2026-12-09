import type { Review } from "../types";
import { getAverageRating } from "../utils/movie";

type ReviewListProps = {
  reviews: Review[];
  newReviewIds: number[]; // 방금 등록한 리뷰 (노란 테두리로 표시)
};

// 4 → "★★★★☆"
function toStars(rating: number): string {
  return "★".repeat(rating) + "☆".repeat(5 - rating);
}

function ReviewList({ reviews, newReviewIds }: ReviewListProps) {
  return (
    <section>
      <h3 className="text-xl font-bold text-white">
        관객 리뷰{" "}
        {reviews.length > 0 && (
          <span className="text-sm font-bold text-amber-400">
            평균 {getAverageRating(reviews)}
          </span>
        )}
      </h3>

      {reviews.length === 0 ? (
        <p className="mt-3 text-slate-400">
          아직 리뷰가 없습니다. 첫 리뷰를 남겨 보세요!
        </p>
      ) : (
        <div className="mt-3 grid gap-3 md:grid-cols-3">
          {reviews.map((review) => (
            <div
              key={review.id}
              className={`rounded-xl bg-slate-800 p-4 ${
                newReviewIds.includes(review.id)
                  ? "border border-amber-400"
                  : "border border-transparent"
              }`}
            >
              <p className="text-amber-400">{toStars(review.rating)}</p>
              <p className="mt-2 text-slate-100">{review.comment}</p>
              <p className="mt-2 text-xs text-slate-500">{review.nickname}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default ReviewList;
