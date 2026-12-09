import type { ListTab } from "../types";

type HeaderProps = {
  tab: ListTab;
  favoriteCount: number;
  onSelectTab: (tab: ListTab) => void;
};

function Header({ tab, favoriteCount, onSelectTab }: HeaderProps) {
  const base = "rounded-full px-3 py-1 text-sm font-bold";
  const active = "bg-amber-400 text-slate-900";
  const inactive = "text-slate-300 hover:text-amber-400";

  return (
    <header className="border-b border-slate-800 bg-slate-950">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <h1 className="text-xl font-extrabold tracking-wider text-amber-400">
          MOVIE PICK
        </h1>
        <nav className="flex gap-2">
          <button
            type="button"
            onClick={() => onSelectTab("all")}
            className={`${base} ${tab === "all" ? active : inactive}`}
          >
            목록
          </button>
          <button
            type="button"
            onClick={() => onSelectTab("favorites")}
            className={`${base} ${tab === "favorites" ? active : inactive}`}
          >
            찜 ({favoriteCount})
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Header;
