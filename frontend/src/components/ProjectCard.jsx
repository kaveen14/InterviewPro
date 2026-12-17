export default function ProjectCard({ project, onEdit, onDelete }) {
  const stack = project.tech_stack ? project.tech_stack.split(",").map((t) => t.trim()).filter(Boolean) : [];

  return (
    <div className="card animate-fade" style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      {project.featured === 1 && (
        <div style={{ marginBottom: 12 }}>
          <span className="badge badge-warning">⭐ Featured</span>
        </div>
      )}

      <div style={{
        width: "100%", height: 120,
        borderRadius: 10, marginBottom: 16,
        background: "linear-gradient(135deg, rgba(99,102,241,0.2), rgba(168,85,247,0.2))",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 40, border: "1px solid var(--border)"
      }}>
        🚀
      </div>

      <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 8 }}>{project.title}</h3>

      {project.description && (
        <p style={{
          fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.7,
          marginBottom: 12, flex: 1,
          display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden"
        }}>
          {project.description}
        </p>
      )}

      {stack.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 14 }}>
          {stack.map((t) => <span key={t} className="tag">{t}</span>)}
        </div>
      )}

      <div style={{ display: "flex", gap: 8, marginTop: "auto" }}>
        {project.live_url && (
          <a href={project.live_url} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm" style={{ flex: 1, justifyContent: "center" }}>
            🌐 Live
          </a>
        )}
        {project.github_url && (
          <a href={project.github_url} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm" style={{ flex: 1, justifyContent: "center" }}>
            🐙 GitHub
          </a>
        )}
        <button className="btn btn-secondary btn-sm btn-icon" onClick={() => onEdit(project)} id={`edit-proj-${project.id}`}>✏️</button>
        <button className="btn btn-danger btn-sm btn-icon" onClick={() => onDelete(project.id)} id={`del-proj-${project.id}`}>🗑️</button>
      </div>
    </div>
  );
}
