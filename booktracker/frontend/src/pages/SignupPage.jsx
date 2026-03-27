import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authApi } from "../services/api";

export default function SignupPage() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await authApi.signup(form);
      navigate("/login", { state: { message: "Account created! Please sign in." } });
    } catch (err) {
      setError(err.response?.data?.detail || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-parchment-100 bg-paper-texture flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">📚</div>
          <h1 className="font-display text-3xl font-bold text-ink-800">
            Book<em>Tracker</em>
          </h1>
          <p className="text-ink-500 mt-2 font-body text-sm">Start your reading journey</p>
        </div>

        <div className="card p-8 shadow-book">
          <h2 className="font-display text-xl font-semibold text-ink-700 mb-6">Create account</h2>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="block text-sm font-medium text-ink-600 mb-1.5">Username</label>
              <input
                type="text"
                className="input-field"
                placeholder="booklover42"
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                required
                minLength={3}
                autoFocus
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink-600 mb-1.5">Email</label>
              <input
                type="email"
                className="input-field"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink-600 mb-1.5">Password</label>
              <input
                type="password"
                className="input-field"
                placeholder="At least 6 characters"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
                minLength={6}
              />
            </div>
            {error && (
              <p className="text-crimson-500 text-sm bg-crimson-400/10 px-3 py-2 rounded-sm">{error}</p>
            )}
            <button type="submit" disabled={loading} className="btn-primary w-full mt-1">
              {loading ? "Creating account…" : "Create account"}
            </button>
          </form>
          <p className="text-center text-sm text-ink-500 mt-5">
            Already have an account?{" "}
            <Link to="/login" className="text-azure-500 hover:text-azure-600 font-medium transition-colors">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
