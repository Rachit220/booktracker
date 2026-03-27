import { useState, useCallback } from "react";
import { booksApi } from "../services/api";

export function useBooks() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchBooks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await booksApi.list();
      setBooks(data);
    } catch (e) {
      setError(e.response?.data?.detail || "Failed to load books");
    } finally {
      setLoading(false);
    }
  }, []);

  const search = useCallback(async (q) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await booksApi.search(q);
      setBooks(data);
    } catch (e) {
      setError(e.response?.data?.detail || "Search failed");
    } finally {
      setLoading(false);
    }
  }, []);

  const filterByStatus = useCallback(async (status) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await booksApi.filter(status);
      setBooks(data);
    } catch (e) {
      setError(e.response?.data?.detail || "Filter failed");
    } finally {
      setLoading(false);
    }
  }, []);

  const addBook = useCallback(async (bookData) => {
    const { data } = await booksApi.create(bookData);
    setBooks((prev) => [data, ...prev]);
    return data;
  }, []);

  const updateBook = useCallback(async (id, bookData) => {
    const { data } = await booksApi.update(id, bookData);
    setBooks((prev) => prev.map((b) => (b.id === id ? data : b)));
    return data;
  }, []);

  const deleteBook = useCallback(async (id) => {
    await booksApi.delete(id);
    setBooks((prev) => prev.filter((b) => b.id !== id));
  }, []);

  return { books, loading, error, fetchBooks, search, filterByStatus, addBook, updateBook, deleteBook };
}
