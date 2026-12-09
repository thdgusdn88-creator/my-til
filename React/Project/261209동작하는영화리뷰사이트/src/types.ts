// ===== Union 타입 =====
export type Genre = "SF" | "드라마" | "액션" | "애니메이션" | "코미디";
export type AgeRating = "전체" | "12세" | "15세" | "19세";
export type ShowStatus = "상영중" | "상영예정" | "상영종료";

// 2차 추가
export type LoadStatus = "loading" | "success" | "error"; // 불러오기 상태
export type ViewMode = "list" | "detail"; // 현재 보이는 화면
export type ListTab = "all" | "favorites"; // 헤더 탭 (목록 / 찜)
export type GenreFilterValue = Genre | "전체"; // 장르 필터 선택값

// ===== 객체 타입 =====
export type CastMember = {
  name: string;
  role: string;
};

export type Review = {
  id: number;
  nickname: string;
  rating: number; // 1~5
  comment: string;
};

// 리뷰 작성 폼용: Review에서 id(코드가 만드는 값)만 뺀 타입
export type ReviewInput = Omit<Review, "id">;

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
