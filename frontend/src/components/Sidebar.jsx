import { NavLink, useNavigate } from "react-router-dom";

const navItems = [
  { icon: "📊", label: "Dashboard", to: "/" },
  { icon: "👤", label: "Profile", to: "/profile" },
  { icon: "⚡", label: "Skills", to: "/skills" },
  { icon: "💼", label: "Experience", to: "/experience" },
  { icon: "🚀", label: "Projects", to: "/projects" },
  { icon: "🎓", label: "Education", to: "/education" },
];

export default function Sidebar() {
  const navigate = useNavigate();

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">🎯</div>
        <div className="sidebar-logo-text">
          <h3>InterviewPro</h3>
          <span>Profile Manager</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
          >
            <span className="nav-icon">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}

        <div style={{ marginTop: "auto", paddingTop: "20px" }}>
          <button
            className="nav-link nav-interview"
            onClick={() => navigate("/interview")}
            id="interview-mode-btn"
          >
            <span className="nav-icon">🎤</span>
            Interview Mode
          </button>
        </div>
      </nav>

      <div style={{ marginTop: "auto", padding: "16px 8px 0", borderTop: "1px solid var(--border)" }}>
        <p style={{ fontSize: "11px", color: "var(--text-muted)", textAlign: "center" }}>
          Built for Interview Success 🏆
        </p>
      </div>
    </aside>
  );
}
