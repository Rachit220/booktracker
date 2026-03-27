import { useEffect, useState, useCallback, useRef } from "react";
import Navbar from "../components/Navbar";
import BookCard from "../components/BookCard";
import BookModal from "../components/BookModal";
import ConfirmDialog from "../components/ConfirmDialog";
import EmptyState from "../components/EmptyState";
import { useBooks } from "../hooks/useBooks";

const FILTERS = [
  { label: "All", value: "" },
  { label: "📖 Reading", value: "reading" },
  { label: "✓ Completed", value: "completed" },
  { label: "★ Wishlist", value: "wishlist" },
];

export default function DashboardPage() {
  const { books, loading, error, fetchBooks, search, filterByStatus, addBook, updateBook, deleteBook } = useBooks();

  const [activeFilter, setActiveFilter] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [modalBook, setModalBook] = useState(undefined); // undefined = closed, null = new, obj = edit
  const [deleteTarget, setDeleteTarget] = useState(null);
  const searchTimer = useRef(null);

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  const handleSearchChange = useCallback(
    (e) => {
      const q = e.target.value;
      setSearchQuery(q);
      setActiveFilter("");
      clearTimeout(searchTimer.current);
      if (q.trim()) {
        searchTimer.current = setTimeout(() => search(q.trim()), 350);
      } else {
        fetchBooks();
      }
    },
    [search, fetchBooks]
  );

  const handleFilterChange = useCallback(
    (value) => {
      setActiveFilter(value);
      setSearchQuery("");
      if (value) {
        filterByStatus(value);
      } else {
        fetchBooks();
      }
    },
    [filterByStatus, fetchBooks]
  );

  const handleSave = useCallback(
    async (data) => {
      if (modalBook?.id) {
        await updateBook(modalBook.id, data);
      } else {
        await addBook(data);
      }
    },
    [modalBook, addBook, updateBook]
  );

  const handleDeleteConfirm = useCallback(async () => {
    if (deleteTarget) {
      await deleteBook(deleteTarget.id);
      setDeleteTarget(null);
    }
  }, [deleteTarget, deleteBook]);

  const stats = {
    total: books.length,
    reading: books.filter((b) => b.status === "reading").length,
    completed: books.filter((b) => b.status === "completed").length,
    wishlist: books.filter((b) => b.status === "wishlist").length,
  };

  const isFiltered = !!searchQuery || !!activeFilter;

  return (
    <div className="min-h-screen bg-parchment-50">
      <Navbar />

      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          {[
            { label: "Total", value: stats.total, icon: "📚" },
            { label: "Reading", value: stats.reading, icon: "📖" },
            { label: "Completed", value: stats.completed, icon: "✓" },
            { label: "Wishlist", value: stats.wishlist, icon: "★" },
          ].map((s) => (
            <div key={s.label} className="card px-4 py-3 flex items-center gap-3">
              <span className="text-2xl">{s.icon}</span>
              <div>
                <div className="font-display text-2xl font-bold text-ink-800 leading-none">{s.value}</div>
                <div className="text-xs text-ink-400 font-body mt-0.5">{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400 text-sm">🔍</span>
            <input
              className="input-field pl-9"
              placeholder="Search by title or author…"
              value={searchQuery}
              onChange={handleSearchChange}
            />
          </div>
          <div className="flex gap-2 flex-wrap sm:flex-nowrap">
            {FILTERS.map((f) => (
              <button
                key={f.value}
                onClick={() => handleFilterChange(f.value)}
                className={`px-4 py-2.5 rounded-sm text-sm font-medium font-body transition-all border ${
                  activeFilter === f.value
                    ? "bg-ink-800 text-parchment-50 border-ink-800"
                    : "bg-white text-ink-600 border-ink-200 hover:border-ink-400"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <button onClick={() => setModalBook(null)} className="btn-primary whitespace-nowrap">
            + Add Book
          </button>
        </div>

        {/* Content */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="card p-5 h-40 animate-pulse bg-parchment-100" />
            ))}
          </div>
        )}

        {!loading && error && (
          <div className="text-center py-16">
            <p className="text-crimson-500 text-sm">{error}</p>
            <button onClick={fetchBooks} className="btn-secondary mt-4 text-sm">
              Retry
            </button>
          </div>
        )}

        {!loading && !error && books.length === 0 && (
          <EmptyState filtered={isFiltered} onAdd={() => setModalBook(null)} />
        )}

        {!loading && !error && books.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {books.map((book, i) => (
              <div key={book.id} style={{ animationDelay: `${i * 40}ms` }}>
                <BookCard book={book} onEdit={setModalBook} onDelete={setDeleteTarget} />
              </div>
            ))}
          </div>
        )}
      </main>

      {modalBook !== undefined && (
        <BookModal book={modalBook} onSave={handleSave} onClose={() => setModalBook(undefined)} />
      )}

      {deleteTarget && (
        <ConfirmDialog
          title="Delete book?"
          message={`"${deleteTarget.title}" will be permanently removed from your shelf.`}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </div>
  );
}
