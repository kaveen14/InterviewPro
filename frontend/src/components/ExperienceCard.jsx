export default function ExperienceCard({ exp, onEdit, onDelete }) {
  const techs = exp.technologies ? exp.technologies.split(",").map((t) => t.trim()).filter(Boolean) : [];

  return (
    <div className="card animate-fade" style={{ marginBottom: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
            <div style={{
              width: 44, height: 44, borderRadius: 10,
              background: "linear-gradient(135deg, #6366f1, #a855f7)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 18, flexShrink: 0
            }}>🏢</div>
            <div>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: "var(--text-primary)" }}>{exp.role}</h3>
              <p style={{ fontSize: 14, color: "var(--accent-light)", fontWeight: 500 }}>{exp.company}</p>
            </div>
          </div>

          <div style={{ display: "flex", gap: 16, marginBottom: 12, fontSize: 13, color: "var(--text-secondary)" }}>
            {exp.location && <span>📍 {exp.location}</span>}
            <span>📅 {exp.start_date} → {exp.is_current ? "Present" : exp.end_date}</span>
            {exp.is_current === 1 && <span className="badge badge-success">Current</span>}
          </div>

          {exp.description && (
            <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 12, lineHeight: 1.7 }}>
              {exp.description}
            </p>
          )}

          {techs.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {techs.map((t) => <span key={t} className="tag">{t}</span>)}
            </div>
          )}
        </div>

        <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
          <button className="btn btn-secondary btn-sm btn-icon" onClick={() => onEdit(exp)} title="Edit" id={`edit-exp-${exp.id}`}>✏️</button>
          <button className="btn btn-danger btn-sm btn-icon" onClick={() => onDelete(exp.id)} title="Delete" id={`del-exp-${exp.id}`}>🗑️</button>
        </div>
      </div>
    </div>
  );
}
