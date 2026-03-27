export default function StarRating({ value, onChange, readonly = false }) {
  const stars = [1, 2, 3, 4, 5];

  if (readonly) {
    return (
      <div className="flex gap-0.5">
        {stars.map((s) => (
          <span key={s} className={`text-base ${s <= value ? "text-amber-500" : "text-ink-200"}`}>
            ★
          </span>
        ))}
      </div>
    );
  }

  return (
    <div className="flex gap-1">
      {stars.map((s) => (
        <button
          key={s}
          type="button"
          onClick={() => onChange(s === value ? null : s)}
          className={`text-xl transition-colors ${s <= (value || 0) ? "text-amber-500" : "text-ink-200 hover:text-amber-300"}`}
        >
          ★
        </button>
      ))}
    </div>
  );
}
