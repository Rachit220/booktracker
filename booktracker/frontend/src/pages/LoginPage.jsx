import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authApi } from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data: tokenData } = await authApi.login(form);
      const payload = JSON.parse(atob(tokenData.access_token.split(".")[1]));
      login(tokenData.access_token, { id: payload.sub, username: payload.username || form.email });
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.detail || "Invalid credentials");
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
          <p className="text-ink-500 mt-2 font-body text-sm">Your personal reading companion</p>
        </div>

        <div className="card p-8 shadow-book">
          <h2 className="font-display text-xl font-semibold text-ink-700 mb-6">Sign in</h2>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="block text-sm font-medium text-ink-600 mb-1.5">Email</label>
              <input
                type="email"
                className="input-field"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
                autoFocus
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink-600 mb-1.5">Password</label>
              <input
                type="password"
                className="input-field"
                placeholder="••••••••"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
              />
            </div>
            {error && (
              <p className="text-crimson-500 text-sm bg-crimson-400/10 px-3 py-2 rounded-sm">{error}</p>
            )}
            <button type="submit" disabled={loading} className="btn-primary w-full mt-1">
              {loading ? "Signing in…" : "Sign in"}
            </button>
          </form>
          <p className="text-center text-sm text-ink-500 mt-5">
            Don't have an account?{" "}
            <Link to="/signup" className="text-azure-500 hover:text-azure-600 font-medium transition-colors">
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
