// Union 타입 3개
export type Genre = "SF" | "드라마" | "액션" | "애니메이션" | "코미디";
export type AgeRating = "전체" | "12세" | "15세" | "19세";
export type ShowStatus = "상영중" | "상영예정" | "상영종료";

// 객체 타입 3개
export type CastMember = {
  name: string;
  role: string;
};

export type Review = {
  id: number;
  author: string;
  rating: number; // 1~5
  comment: string;
};

export type Movie = {
  id: number;
  title: string;
  year: number;
  genre: Genre;
  runtime: number; // 분 단위
  director: string;
  ageRating: AgeRating;
  status: ShowStatus;
  synopsis: string;
  posterColor: string; // 포스터 그라데이션 Tailwind 클래스
  cast: CastMember[];
  reviews: Review[];
};
