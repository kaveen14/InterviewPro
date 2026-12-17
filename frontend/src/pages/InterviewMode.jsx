import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProfile, getSkills, getExperiences, getProjects, getEducation } from "../api/api";
import SkillBar from "../components/SkillBar";

const PROFICIENCY_MAP = { Beginner: 25, Intermediate: 55, Advanced: 78, Expert: 95 };

export default function InterviewMode() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function load() {
      const [p, sk, ex, pr, ed] = await Promise.all([
        getProfile(), getSkills(), getExperiences(), getProjects(), getEducation()
      ]);
      setData({ profile: p.data, skills: sk.data, experiences: ex.data, projects: pr.data, education: ed.data });
      setLoading(false);
    }
    load();
  }, []);

  if (loading) return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh" }}>
      <div className="loader" />
    </div>
  );

  const { profile, skills, experiences, projects, education } = data;

  // Group skills by category
  const skillGroups = skills.reduce((acc, s) => {
    (acc[s.category] = acc[s.category] || []).push(s);
    return acc;
  }, {});

  const initials = profile.full_name
    ? profile.full_name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "?";

  return (
    <div style={{ background: "var(--bg-primary)", minHeight: "100vh", padding: "24px" }}>
      {/* Action bar (hidden in print) */}
      <div className="interview-actions" style={{
        display: "flex", gap: 12, justifyContent: "flex-end",
        marginBottom: 24, maxWidth: 860, margin: "0 auto 24px"
      }}>
        <button className="btn btn-secondary" id="interview-back-btn" onClick={() => navigate("/")}>← Back</button>
        <button className="btn btn-primary" id="interview-print-btn" onClick={() => window.print()}>🖨️ Print / PDF</button>
      </div>

      <div className="interview-wrap animate-fade">
        {/* Hero Header */}
        <div className="interview-header-section">
          {profile.avatar_url ? (
            <img src={profile.avatar_url} alt="avatar" className="interview-avatar" />
          ) : (
            <div className="interview-avatar-placeholder">{initials}</div>
          )}
          <div className="interview-header-info" style={{ flex: 1 }}>
            <h1>{profile.full_name || "Your Name"}</h1>
            <div className="interview-title">{profile.title || "Professional Title"}</div>
            <div className="interview-contacts">
              {profile.email && <span className="interview-contact">✉️ {profile.email}</span>}
              {profile.phone && <span className="interview-contact">📞 {profile.phone}</span>}
              {profile.location && <span className="interview-contact">📍 {profile.location}</span>}
              {profile.website && (
                <a href={profile.website} target="_blank" rel="noreferrer" className="interview-contact" style={{ color: "rgba(255,255,255,0.8)", textDecoration: "none" }}>
                  🌐 {profile.website.replace("https://", "")}
                </a>
              )}
              {profile.linkedin && (
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="interview-contact" style={{ color: "rgba(255,255,255,0.8)", textDecoration: "none" }}>
                  💼 LinkedIn
                </a>
              )}
              {profile.github && (
                <a href={profile.github} target="_blank" rel="noreferrer" className="interview-contact" style={{ color: "rgba(255,255,255,0.8)", textDecoration: "none" }}>
                  🐙 GitHub
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Bio */}
        {profile.bio && (
          <div className="card interview-section" style={{ marginBottom: 20 }}>
            <div className="interview-section-title">About Me</div>
            <p style={{ fontSize: 15, color: "var(--text-secondary)", lineHeight: 1.8 }}>{profile.bio}</p>
          </div>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <div className="card interview-section" style={{ marginBottom: 20 }}>
            <div className="interview-section-title">Technical Skills</div>
            {Object.entries(skillGroups).map(([cat, catSkills]) => (
              <div key={cat} style={{ marginBottom: 20 }}>
                <h4 style={{ fontSize: 13, color: "var(--text-secondary)", fontWeight: 600, marginBottom: 10, textTransform: "uppercase", letterSpacing: 0.5 }}>
                  {cat}
                </h4>
                <div className="interview-skill-grid">
                  {catSkills.map((s) => <SkillBar key={s.id} skill={s} compact />)}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Experience */}
        {experiences.length > 0 && (
          <div className="card interview-section" style={{ marginBottom: 20 }}>
            <div className="interview-section-title">Work Experience</div>
            {experiences.map((exp, i) => {
              const techs = exp.technologies ? exp.technologies.split(",").map((t) => t.trim()).filter(Boolean) : [];
              return (
                <div key={exp.id} style={{ marginBottom: i < experiences.length - 1 ? 24 : 0, paddingBottom: i < experiences.length - 1 ? 24 : 0, borderBottom: i < experiences.length - 1 ? "1px solid var(--border)" : "none" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
                    <div>
                      <h3 style={{ fontSize: 16, fontWeight: 700 }}>{exp.role}</h3>
                      <p style={{ fontSize: 14, color: "var(--accent-light)", fontWeight: 500 }}>{exp.company}{exp.location ? ` · ${exp.location}` : ""}</p>
                    </div>
                    <span className="badge badge-accent" style={{ flexShrink: 0 }}>{exp.start_date} – {exp.is_current ? "Present" : exp.end_date}</span>
                  </div>
                  {exp.description && (
                    <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.7, margin: "10px 0" }}>{exp.description}</p>
                  )}
                  {techs.length > 0 && (
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                      {techs.map((t) => <span key={t} className="tag" style={{ fontSize: 11 }}>{t}</span>)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <div className="card interview-section" style={{ marginBottom: 20 }}>
            <div className="interview-section-title">Projects</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {projects.map((p) => {
                const stack = p.tech_stack ? p.tech_stack.split(",").map((t) => t.trim()).filter(Boolean) : [];
                return (
                  <div key={p.id} style={{ background: "var(--bg-card)", borderRadius: 10, padding: 16, border: "1px solid var(--border)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                      <h4 style={{ fontSize: 15, fontWeight: 700 }}>{p.title}</h4>
                      {p.featured === 1 && <span style={{ fontSize: 14 }}>⭐</span>}
                    </div>
                    {p.description && <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.6, marginBottom: 10 }}>{p.description}</p>}
                    {stack.length > 0 && (
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginBottom: 10 }}>
                        {stack.map((t) => <span key={t} className="tag" style={{ fontSize: 11 }}>{t}</span>)}
                      </div>
                    )}
                    <div style={{ display: "flex", gap: 10 }}>
                      {p.live_url && <a href={p.live_url} target="_blank" rel="noreferrer" style={{ fontSize: 12, color: "var(--accent-light)" }}>🌐 Live</a>}
                      {p.github_url && <a href={p.github_url} target="_blank" rel="noreferrer" style={{ fontSize: 12, color: "var(--accent-light)" }}>🐙 GitHub</a>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Education */}
        {education.length > 0 && (
          <div className="card interview-section">
            <div className="interview-section-title">Education</div>
            {education.map((edu, i) => (
              <div key={edu.id} style={{ marginBottom: i < education.length - 1 ? 20 : 0, paddingBottom: i < education.length - 1 ? 20 : 0, borderBottom: i < education.length - 1 ? "1px solid var(--border)" : "none" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <h3 style={{ fontSize: 16, fontWeight: 700 }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ""}</h3>
                    <p style={{ fontSize: 14, color: "var(--accent-2)", fontWeight: 500 }}>{edu.institution}</p>
                    {edu.description && <p style={{ fontSize: 13, color: "var(--text-secondary)", marginTop: 6 }}>{edu.description}</p>}
                  </div>
                  <div style={{ textAlign: "right", flexShrink: 0 }}>
                    {(edu.start_year || edu.end_year) && (
                      <span className="badge badge-cyan" style={{ marginBottom: 6, display: "block" }}>{edu.start_year} – {edu.end_year || "Present"}</span>
                    )}
                    {edu.grade && <span className="badge badge-success">{edu.grade}</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
