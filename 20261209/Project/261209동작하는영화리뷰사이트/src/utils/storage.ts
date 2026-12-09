const FAVORITES_KEY = "movie-pick-favorites";

// 저장된 찜 목록 읽기 (없거나 깨져 있으면 빈 배열)
export function loadFavorites(): number[] {
  try {
    const saved = localStorage.getItem(FAVORITES_KEY);
    if (saved === null) return [];

    const parsed: unknown = JSON.parse(saved);
    if (!Array.isArray(parsed)) return [];

    return parsed.filter((item): item is number => typeof item === "number");
  } catch {
    return [];
  }
}

// 찜 목록 저장
export function saveFavorites(ids: number[]): void {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(ids));
  } catch {
    // 저장 공간이 막혀 있어도 앱은 계속 동작하게 둔다
  }
}
