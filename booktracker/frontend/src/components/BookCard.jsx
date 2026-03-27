import StatusBadge from "./StatusBadge";
import StarRating from "./StarRating";

export default function BookCard({ book, onEdit, onDelete }) {
  const formattedDate = new Date(book.created_at).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <div className="card p-5 flex flex-col gap-3 hover:shadow-book transition-shadow duration-200 group animate-fade-up">
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <h3 className="font-display text-lg font-semibold text-ink-800 leading-tight line-clamp-2">
            {book.title}
          </h3>
          <p className="text-sm text-ink-500 font-body mt-0.5">{book.author}</p>
        </div>
        <StatusBadge status={book.status} />
      </div>

      {book.rating && (
        <StarRating value={book.rating} readonly />
      )}

      {book.notes && (
        <p className="text-sm text-ink-600 font-body leading-relaxed line-clamp-3 bg-parchment-100 px-3 py-2 rounded-sm border-l-2 border-parchment-400 italic">
          {book.notes}
        </p>
      )}

      <div className="flex items-center justify-between pt-1 border-t border-parchment-200 mt-auto">
        <span className="text-xs text-ink-400 font-mono">{formattedDate}</span>
        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
          <button
            onClick={() => onEdit(book)}
            className="text-xs text-azure-500 hover:text-azure-600 font-medium font-body transition-colors"
          >
            Edit
          </button>
          <span className="text-ink-300">·</span>
          <button
            onClick={() => onDelete(book)}
            className="text-xs text-crimson-500 hover:text-crimson-600 font-medium font-body transition-colors"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
