import { useState, useEffect } from "react";
import StarRating from "./StarRating";

const STATUSES = ["wishlist", "reading", "completed"];

const EMPTY = { title: "", author: "", status: "wishlist", rating: null, notes: "" };

export default function BookModal({ book, onSave, onClose }) {
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (book) {
      setForm({
        title: book.title || "",
        author: book.author || "",
        status: book.status || "wishlist",
        rating: book.rating || null,
        notes: book.notes || "",
      });
    } else {
      setForm(EMPTY);
    }
    setErrors({});
  }, [book]);

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = "Title is required";
    if (!form.author.trim()) e.author = "Author is required";
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) return setErrors(errs);
    setSaving(true);
    try {
      const payload = {
        title: form.title.trim(),
        author: form.author.trim(),
        status: form.status,
        rating: form.rating,
        notes: form.notes.trim() || null,
      };
      await onSave(payload);
      onClose();
    } catch (err) {
      setErrors({ submit: err.response?.data?.detail || "Failed to save book" });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-ink-900/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative card w-full max-w-lg p-6 animate-fade-up shadow-book-hover">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-xl font-semibold text-ink-800">
            {book ? "Edit Book" : "Add New Book"}
          </h2>
          <button onClick={onClose} className="text-ink-400 hover:text-ink-600 text-xl leading-none">
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-medium text-ink-600 mb-1.5">Title</label>
            <input
              className="input-field"
              placeholder="The Name of the Wind"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
            {errors.title && <p className="text-crimson-500 text-xs mt-1">{errors.title}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-ink-600 mb-1.5">Author</label>
            <input
              className="input-field"
              placeholder="Patrick Rothfuss"
              value={form.author}
              onChange={(e) => setForm({ ...form, author: e.target.value })}
            />
            {errors.author && <p className="text-crimson-500 text-xs mt-1">{errors.author}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-ink-600 mb-1.5">Status</label>
            <select
              className="input-field"
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-ink-600 mb-1.5">Rating</label>
            <StarRating value={form.rating} onChange={(r) => setForm({ ...form, rating: r })} />
          </div>

          <div>
            <label className="block text-sm font-medium text-ink-600 mb-1.5">Notes</label>
            <textarea
              className="input-field resize-none h-24"
              placeholder="Your thoughts on this book..."
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
            />
          </div>

          {errors.submit && (
            <p className="text-crimson-500 text-sm bg-crimson-400/10 px-3 py-2 rounded-sm">{errors.submit}</p>
          )}

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-secondary flex-1">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="btn-primary flex-1">
              {saving ? "Saving…" : book ? "Update Book" : "Add Book"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
