# MOVIE PICK

React + TypeScript + Tailwind CSS 영화 소개 앱 (2차 미션: 서버 데이터 · 검색 · 찜 · 리뷰)

## 실행 방법

1. 서버: `server` 폴더에서 `uv run python -m http.server 8000`
2. 프론트: 프로젝트 폴더에서 `npm run dev` → http://localhost:5173

(터미널 2개가 필요합니다. 서버를 끄면 "영화를 불러오지 못했습니다" 화면이 나옵니다.)

## 기능

- 서버(`server/api/movies.json`)에서 fetch로 영화 목록 불러오기 (로딩 · 에러 · 성공)
- 제목 검색 + 장르 필터, 목록 ↔ 상세 전환 (돌아와도 검색 · 필터 유지)
- 찜하기 (localStorage 저장, 새로고침해도 유지) · 찜 탭
- 리뷰 작성 (평균 평점 · 개수 즉시 갱신, 새로고침하면 초기화)
