export default function EmptyState({ filtered, onAdd }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center animate-fade-in">
      <div className="text-6xl mb-4">{filtered ? "🔍" : "📚"}</div>
      <h3 className="font-display text-xl font-semibold text-ink-700 mb-2">
        {filtered ? "No books found" : "Your shelf is empty"}
      </h3>
      <p className="text-ink-400 text-sm max-w-xs font-body leading-relaxed">
        {filtered
          ? "Try adjusting your search or filter."
          : "Start building your reading list by adding your first book."}
      </p>
      {!filtered && (
        <button onClick={onAdd} className="btn-primary mt-6">
          Add your first book
        </button>
      )}
    </div>
  );
}
