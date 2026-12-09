import { useEffect, useState } from "react";
import type {
  GenreFilterValue,
  ListTab,
  LoadStatus,
  Movie,
  ReviewInput,
  ViewMode,
} from "./types";
import { loadFavorites, saveFavorites } from "./utils/storage";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ErrorMessage from "./components/ErrorMessage";
import SearchBar from "./components/SearchBar";
import GenreFilter from "./components/GenreFilter";
import MovieList from "./components/MovieList";
import DetailView from "./components/DetailView";

function App() {
  // ===== 상태 =====
  // 서버 데이터
  const [movies, setMovies] = useState<Movie[]>([]);
  const [status, setStatus] = useState<LoadStatus>("loading");
  const [reloadKey, setReloadKey] = useState(0); // 값이 바뀌면 다시 불러오기

  // 검색 · 필터 · 탭 · 선택 (App에 두어서 상세 화면에 다녀와도 유지됨)
  const [keyword, setKeyword] = useState("");
  const [genre, setGenre] = useState<GenreFilterValue>("전체");
  const [tab, setTab] = useState<ListTab>("all");
  const [selectedId, setSelectedId] = useState<number | null>(null);

  // 찜 (시작할 때 localStorage에서 읽음)
  const [favoriteIds, setFavoriteIds] = useState<number[]>(loadFavorites);

  // 방금 등록한 리뷰 id들 (노란 테두리 표시용)
  const [newReviewIds, setNewReviewIds] = useState<number[]>([]);

  // ===== 서버에서 영화 불러오기 =====
  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const res = await fetch("/api/movies.json");
        if (!res.ok) {
          throw new Error(`서버 응답 오류: ${res.status}`);
        }
        const data: Movie[] = await res.json();
        if (!Array.isArray(data)) {
          throw new Error("영화 데이터 형식이 올바르지 않습니다.");
        }
        if (cancelled) return;
        setMovies(data);
        setStatus("success");
      } catch (error) {
        console.error(error);
        if (!cancelled) setStatus("error");
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  // ===== 찜 목록이 바뀔 때마다 저장 =====
  useEffect(() => {
    saveFavorites(favoriteIds);
  }, [favoriteIds]);

  // ===== 이벤트 처리 함수 =====
  const handleRetry = () => {
    setStatus("loading");
    setReloadKey((key) => key + 1);
  };

  const handleSelectTab = (nextTab: ListTab) => {
    setTab(nextTab);
    setSelectedId(null); // 탭을 누르면 목록 화면으로
  };

  const handleToggleFavorite = (id: number) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  // 중첩 배열은 원본을 고치지 않고 새 객체로 교체
  const handleAddReview = (movieId: number, input: ReviewInput) => {
    const newReview = { id: Date.now(), ...input };
    setMovies((prev) =>
      prev.map((movie) =>
        movie.id === movieId
          ? { ...movie, reviews: [...movie.reviews, newReview] }
          : movie,
      ),
    );
    setNewReviewIds((prev) => [...prev, newReview.id]);
  };

  // ===== 렌더링 중에 계산하는 값 (상태로 따로 저장하지 않음) =====
  const normalizedKeyword = keyword.trim().toLowerCase();
  const visibleMovies = movies.filter((movie) => {
    const matchKeyword = movie.title.toLowerCase().includes(normalizedKeyword);
    const matchGenre = genre === "전체" || movie.genre === genre;
    const matchTab = tab === "all" || favoriteIds.includes(movie.id);
    return matchKeyword && matchGenre && matchTab;
  });

  const emptyMessage =
    tab === "favorites" && favoriteIds.length === 0
      ? "찜한 영화가 없습니다"
      : "검색 결과가 없습니다";

  const viewMode: ViewMode = selectedId === null ? "list" : "detail";
  const selectedMovie =
    selectedId === null
      ? undefined
      : movies.find((movie) => movie.id === selectedId);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      <Header
        tab={tab}
        favoriteCount={favoriteIds.length}
        onSelectTab={handleSelectTab}
      />

      <main className="mx-auto max-w-6xl px-6 py-8">
        {status === "loading" && (
          <p className="py-20 text-center text-slate-400">불러오는 중...</p>
        )}

        {status === "error" && <ErrorMessage onRetry={handleRetry} />}

        {status === "success" && viewMode === "list" && (
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <SearchBar keyword={keyword} onChange={setKeyword} />
              <GenreFilter selected={genre} onSelect={setGenre} />
            </div>
            <MovieList
              movies={visibleMovies}
              favoriteIds={favoriteIds}
              emptyMessage={emptyMessage}
              onSelect={setSelectedId}
              onToggleFavorite={handleToggleFavorite}
            />
          </div>
        )}

        {status === "success" && viewMode === "detail" && (
          <>
            {selectedMovie ? (
              <DetailView
                movie={selectedMovie}
                isFavorite={favoriteIds.includes(selectedMovie.id)}
                newReviewIds={newReviewIds}
                onBack={() => setSelectedId(null)}
                onToggleFavorite={handleToggleFavorite}
                onAddReview={handleAddReview}
              />
            ) : (
              <div className="flex flex-col items-center gap-4 py-20">
                <p className="text-slate-300">영화를 찾을 수 없습니다.</p>
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  className="rounded-lg bg-amber-400 px-5 py-2 font-bold text-slate-900"
                >
                  ← 목록으로
                </button>
              </div>
            )}
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;
