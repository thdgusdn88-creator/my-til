type ErrorMessageProps = {
  onRetry: () => void;
};

function ErrorMessage({ onRetry }: ErrorMessageProps) {
  return (
    <div className="flex flex-col items-center gap-4 py-20 text-center">
      <p className="text-lg text-slate-200">영화를 불러오지 못했습니다</p>
      <p className="text-sm text-slate-500">
        서버(터미널의 python 서버)가 켜져 있는지 확인해 주세요.
      </p>
      <button
        type="button"
        onClick={onRetry}
        className="rounded-lg bg-amber-400 px-5 py-2 font-bold text-slate-900 hover:bg-amber-300"
      >
        다시 시도
      </button>
    </div>
  );
}

export default ErrorMessage;
