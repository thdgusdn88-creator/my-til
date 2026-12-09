type SynopsisProps = {
  synopsis: string;
};

function Synopsis({ synopsis }: SynopsisProps) {
  return (
    <section>
      <h3 className="text-xl font-bold text-white">줄거리</h3>
      <p className="mt-3 leading-relaxed text-slate-300">{synopsis}</p>
    </section>
  );
}

export default Synopsis;
