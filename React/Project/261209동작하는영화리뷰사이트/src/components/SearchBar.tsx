type SearchBarProps = {
  keyword: string;
  onChange: (keyword: string) => void;
};

function SearchBar({ keyword, onChange }: SearchBarProps) {
  return (
    <input
      type="search"
      value={keyword}
      onChange={(e) => onChange(e.target.value)}
      placeholder="영화 제목 검색"
      className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-amber-400 focus:outline-none sm:w-72"
    />
  );
}

export default SearchBar;
