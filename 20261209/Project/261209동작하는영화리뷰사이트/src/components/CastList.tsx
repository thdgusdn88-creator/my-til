import type { CastMember } from "../types";

type CastListProps = {
  cast: CastMember[];
};

function CastList({ cast }: CastListProps) {
  return (
    <section>
      <h3 className="text-xl font-bold text-white">출연진</h3>
      {cast.length === 0 ? (
        <p className="mt-3 text-slate-400">출연진 정보가 없습니다.</p>
      ) : (
        <div className="mt-3 grid gap-3 md:grid-cols-3">
          {cast.map((member) => (
            <div key={member.name} className="rounded-xl bg-slate-800 p-4">
              <p className="font-bold text-white">{member.name}</p>
              <p className="text-sm text-slate-400">{member.role}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default CastList;
