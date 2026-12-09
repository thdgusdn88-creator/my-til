import type { GenreFilterValue } from "../types";

const GENRE_OPTIONS: GenreFilterValue[] = [
  "전체",
  "SF",
  "드라마",
  "액션",
  "애니메이션",
];

type GenreFilterProps = {
  selected: GenreFilterValue;
  onSelect: (genre: GenreFilterValue) => void;
};

function GenreFilter({ selected, onSelect }: GenreFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {GENRE_OPTIONS.map((genre) => (
        <button
          key={genre}
          type="button"
          onClick={() => onSelect(genre)}
          className={`rounded-full px-4 py-1.5 text-sm font-bold ${
            selected === genre
              ? "bg-amber-400 text-slate-900"
              : "border border-slate-700 bg-slate-800 text-slate-300 hover:border-amber-400"
          }`}
        >
          {genre}
        </button>
      ))}
    </div>
  );
}

export default GenreFilter;
