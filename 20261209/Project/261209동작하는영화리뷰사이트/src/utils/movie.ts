import type { AgeRating, Review } from "../types";

// 128 → "2시간 8분"
export function formatRuntime(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;

  if (hours === 0) return `${rest}분`;
  if (rest === 0) return `${hours}시간`;
  return `${hours}시간 ${rest}분`;
}

// 리뷰 평점 평균 (소수 첫째 자리까지, 리뷰가 없으면 0)
export function getAverageRating(reviews: Review[]): number {
  if (reviews.length === 0) return 0;

  const sum = reviews.reduce((acc, review) => acc + review.rating, 0);
  return Math.round((sum / reviews.length) * 10) / 10;
}

// 관람 등급별 배지 색상 클래스
export function getAgeBadgeClass(rating: AgeRating): string {
  switch (rating) {
    case "전체":
      return "bg-green-500 text-white";
    case "12세":
      return "bg-sky-600 text-white";
    case "15세":
      return "bg-orange-500 text-white";
    case "19세":
      return "bg-red-600 text-white";
  }
}
