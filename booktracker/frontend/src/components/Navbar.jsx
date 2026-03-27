import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-50 bg-parchment-50/90 backdrop-blur-sm border-b border-parchment-300">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-2xl">📚</span>
          <span className="font-display text-xl font-semibold text-ink-800 tracking-tight">
            Book<em>Tracker</em>
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-ink-500 font-body">
            Hello, <span className="font-medium text-ink-700">{user?.username}</span>
          </span>
          <button onClick={handleLogout} className="btn-secondary text-sm py-1.5 px-4">
            Sign out
          </button>
        </div>
      </div>
    </header>
  );
}
