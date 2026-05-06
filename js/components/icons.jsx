function createIcon(symbol) {
  return function Icon({ size = 18, className = "" }) {
    return (
      <span
        className={`inline-flex items-center justify-center leading-none ${className}`}
        style={{ fontSize: `${size}px`, width: `${size}px`, height: `${size}px` }}
        aria-hidden="true"
      >
        {symbol}
      </span>
    );
  };
}

window.AppIcons = {
  Layout: createIcon("▦"),
  Calendar: createIcon("🗓"),
  FileText: createIcon("📄"),
  StickyNote: createIcon("📝"),
  Search: createIcon("⌕"),
  Trash2: createIcon("🗑"),
  CheckCircle: createIcon("✓"),
  Clock: createIcon("⏰"),
  X: createIcon("✕"),
  Stethoscope: createIcon("⚕"),
  Heart: createIcon("♥"),
  Brain: createIcon("◉"),
  Microscope: createIcon("🔬"),
  Edit3: createIcon("✎"),
  User: createIcon("👤"),
  Camera: createIcon("📷")
};
