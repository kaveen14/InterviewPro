import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProfile, getSkills, getExperiences, getProjects, getEducation } from "../api/api";

function StatCard({ icon, value, label, color }) {
  return (
    <div className="stat-card">
      <div className="stat-icon" style={{ background: color }}>
        {icon}
      </div>
      <div className="stat-info">
        <div className="stat-value">{value}</div>
        <div className="stat-label">{label}</div>
      </div>
    </div>
  );
}

function CompletenessBar({ label, done }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 6 }}>
        <span style={{ color: "var(--text-secondary)" }}>{label}</span>
        <span className={done ? "badge badge-success" : "badge"} style={{ background: done ? undefined : "rgba(255,255,255,0.05)", color: done ? undefined : "var(--text-muted)" }}>
          {done ? "✓ Done" : "Pending"}
        </span>
      </div>
      <div className="skill-bar-track" style={{ height: 5 }}>
        <div className="skill-bar-fill" style={{ width: done ? "100%" : "0%", transition: "width 0.8s ease" }} />
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [profile, setProfile] = useState(null);
  const [stats, setStats] = useState({ skills: 0, experience: 0, projects: 0, education: 0 });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function load() {
      try {
        const [p, sk, ex, pr, ed] = await Promise.all([
          getProfile(), getSkills(), getExperiences(), getProjects(), getEducation()
        ]);
        setProfile(p.data);
        setStats({ skills: sk.data.length, experience: ex.data.length, projects: pr.data.length, education: ed.data.length });
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) return <div className="loader-wrap"><div className="loader" /></div>;

  const hasProfile = profile && (profile.full_name || profile.bio);
  const completeness = [
    hasProfile,
    stats.skills > 0,
    stats.experience > 0,
    stats.projects > 0,
    stats.education > 0,
  ];
  const score = Math.round((completeness.filter(Boolean).length / completeness.length) * 100);

  return (
    <div className="animate-fade">
      <div className="page-header">
        <div>
          <h1 className="page-title gradient-text">
            Welcome back{profile?.full_name ? `, ${profile.full_name.split(" ")[0]}` : ""}! 👋
          </h1>
          <p className="page-subtitle">Your interview profile at a glance</p>
        </div>
        <button className="btn btn-primary" id="goto-interview-mode" onClick={() => navigate("/interview")}>
          🎤 Interview Mode
        </button>
      </div>

      {/* Stats Row */}
      <div className="card-grid" style={{ marginBottom: 28 }}>
        <StatCard icon="⚡" value={stats.skills} label="Skills Added" color="rgba(99,102,241,0.2)" />
        <StatCard icon="💼" value={stats.experience} label="Work Experiences" color="rgba(6,182,212,0.2)" />
        <StatCard icon="🚀" value={stats.projects} label="Projects" color="rgba(168,85,247,0.2)" />
        <StatCard icon="🎓" value={stats.education} label="Education" color="rgba(16,185,129,0.2)" />
      </div>

      {/* Content Row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        {/* Completeness Card */}
        <div className="card">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
            <div>
              <h2 style={{ fontSize: 18 }}>Profile Completeness</h2>
              <p style={{ fontSize: 13, color: "var(--text-secondary)", marginTop: 4 }}>Fill out all sections to be interview-ready</p>
            </div>
            <div style={{
              width: 72, height: 72, borderRadius: "50%",
              background: `conic-gradient(var(--accent) ${score * 3.6}deg, rgba(255,255,255,0.06) 0deg)`,
              display: "flex", alignItems: "center", justifyContent: "center",
              flexShrink: 0
            }}>
              <div style={{
                width: 54, height: 54, borderRadius: "50%",
                background: "var(--bg-secondary)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontWeight: 800, fontSize: 16
              }}>
                {score}%
              </div>
            </div>
          </div>

          <CompletenessBar label="Personal Info" done={!!hasProfile} />
          <CompletenessBar label="Skills" done={stats.skills > 0} />
          <CompletenessBar label="Work Experience" done={stats.experience > 0} />
          <CompletenessBar label="Projects" done={stats.projects > 0} />
          <CompletenessBar label="Education" done={stats.education > 0} />
        </div>

        {/* Quick Actions */}
        <div className="card">
          <h2 style={{ fontSize: 18, marginBottom: 20 }}>Quick Actions</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              { icon: "👤", label: "Edit Profile Info", sub: "Name, bio, contacts", to: "/profile", color: "rgba(99,102,241,0.15)" },
              { icon: "⚡", label: "Add Skills", sub: "Languages, frameworks, tools", to: "/skills", color: "rgba(6,182,212,0.15)" },
              { icon: "💼", label: "Add Experience", sub: "Companies you've worked at", to: "/experience", color: "rgba(168,85,247,0.15)" },
              { icon: "🚀", label: "Showcase Projects", sub: "Build your portfolio", to: "/projects", color: "rgba(16,185,129,0.15)" },
            ].map((item) => (
              <button
                key={item.to}
                className="btn btn-secondary"
                style={{ justifyContent: "flex-start", gap: 14, padding: "14px 16px", textAlign: "left" }}
                onClick={() => navigate(item.to)}
                id={`qa-${item.to.replace("/", "")}`}
              >
                <div style={{ width: 40, height: 40, borderRadius: 10, background: item.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>
                  {item.icon}
                </div>
                <div>
                  <div style={{ fontWeight: 600, color: "var(--text-primary)", fontSize: 14 }}>{item.label}</div>
                  <div style={{ fontWeight: 400, color: "var(--text-secondary)", fontSize: 12 }}>{item.sub}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Interview tip */}
      <div className="card" style={{ marginTop: 24, background: "rgba(99,102,241,0.08)", border: "1px solid rgba(99,102,241,0.2)" }}>
        <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
          <span style={{ fontSize: 32 }}>💡</span>
          <div>
            <h3 style={{ fontSize: 16, marginBottom: 4 }}>Interview Tip of the Day</h3>
            <p style={{ fontSize: 14, color: "var(--text-secondary)" }}>
              Use the <strong style={{ color: "var(--accent-light)" }}>STAR method</strong> (Situation, Task, Action, Result) when answering behavioral questions.
              It keeps your answers structured, concise, and memorable for interviewers.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
