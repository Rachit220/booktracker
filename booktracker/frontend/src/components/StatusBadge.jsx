const STATUS_CONFIG = {
  reading: { label: "Reading", icon: "📖", cls: "status-reading" },
  completed: { label: "Completed", icon: "✓", cls: "status-completed" },
  wishlist: { label: "Wishlist", icon: "★", cls: "status-wishlist" },
};

export default function StatusBadge({ status }) {
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG.wishlist;
  return (
    <span className={`status-badge ${cfg.cls}`}>
      <span>{cfg.icon}</span>
      {cfg.label}
    </span>
  );
}
