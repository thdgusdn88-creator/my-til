import { useState } from "react";
import type { FormEvent } from "react";
import type { ReviewInput } from "../types";

type ReviewFormProps = {
  onSubmit: (input: ReviewInput) => void;
};

function ReviewForm({ onSubmit }: ReviewFormProps) {
  const [nickname, setNickname] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // 새로고침 방지

    const trimmedNickname = nickname.trim();
    const trimmedComment = comment.trim();

    // 검증: 비어 있으면 등록하지 않고 안내 문구 표시
    if (trimmedNickname === "" || trimmedComment === "") {
      setError("닉네임과 리뷰 내용을 모두 입력해 주세요.");
      return;
    }

    onSubmit({
      nickname: trimmedNickname,
      rating,
      comment: trimmedComment,
    });

    // 폼 초기화
    setNickname("");
    setRating(5);
    setComment("");
    setError("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-dashed border-slate-600 bg-slate-800/50 p-4"
    >
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
          placeholder="닉네임"
          className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
        />
        <select
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
          className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 focus:border-amber-400 focus:outline-none"
        >
          <option value={5}>별점 5</option>
          <option value={4}>별점 4</option>
          <option value={3}>별점 3</option>
          <option value={2}>별점 2</option>
          <option value={1}>별점 1</option>
        </select>
      </div>

      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="리뷰 내용을 입력하세요"
        rows={3}
        className="mt-3 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
      />

      {error !== "" && <p className="mt-2 text-sm text-rose-400">{error}</p>}

      <button
        type="submit"
        className="mt-3 rounded-lg bg-amber-400 px-4 py-2 text-sm font-bold text-slate-900 hover:bg-amber-300"
      >
        리뷰 등록
      </button>
    </form>
  );
}

export default ReviewForm;
