import { useEffect, useState } from "react";
import { getProjects, createProject, updateProject, deleteProject } from "../api/api";
import { useToast } from "../components/ToastProvider";
import ProjectCard from "../components/ProjectCard";

const EMPTY = { title: "", description: "", tech_stack: "", live_url: "", github_url: "", image_url: "", featured: 0 };

function ProjectModal({ initial, onClose, onSave }) {
  const [form, setForm] = useState(initial || EMPTY);
  const handleChange = (e) => {
    const val = e.target.type === "checkbox" ? (e.target.checked ? 1 : 0) : e.target.value;
    setForm((f) => ({ ...f, [e.target.name]: val }));
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">{initial ? "Edit Project" : "Add Project"}</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="form-group">
          <label className="form-label">Project Title *</label>
          <input id="proj-title" name="title" className="form-input" placeholder="Awesome Project" value={form.title} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label className="form-label">Description</label>
          <textarea id="proj-desc" name="description" className="form-textarea" rows={3} placeholder="What does this project do? What problem does it solve?" value={form.description} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label className="form-label">Tech Stack (comma-separated)</label>
          <input id="proj-stack" name="tech_stack" className="form-input" placeholder="React, FastAPI, PostgreSQL, Docker" value={form.tech_stack} onChange={handleChange} />
        </div>

        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Live URL</label>
            <input id="proj-live" name="live_url" className="form-input" placeholder="https://..." value={form.live_url} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label">GitHub URL</label>
            <input id="proj-github" name="github_url" className="form-input" placeholder="https://github.com/..." value={form.github_url} onChange={handleChange} />
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 4 }}>
          <input id="proj-featured" type="checkbox" name="featured" checked={form.featured === 1} onChange={handleChange} />
          <label htmlFor="proj-featured" style={{ fontSize: 14, color: "var(--text-secondary)", cursor: "pointer" }}>
            ⭐ Mark as Featured Project
          </label>
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button id="proj-save-btn" className="btn btn-primary" onClick={() => form.title.trim() && onSave(form)}>
            {initial ? "Update Project" : "Add Project"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null);
  const toast = useToast();

  const load = () => getProjects().then((r) => { setProjects(r.data); setLoading(false); });
  useEffect(() => { load(); }, []);

  const handleSave = async (form) => {
    try {
      if (modal.id) await updateProject(modal.id, form);
      else await createProject(form);
      toast(modal.id ? "Project updated!" : "Project added!", "success");
      setModal(null); load();
    } catch { toast("Failed to save.", "error"); }
  };

  const handleDelete = async (id) => {
    try { await deleteProject(id); toast("Project removed.", "success"); load(); }
    catch { toast("Failed to delete.", "error"); }
  };

  if (loading) return <div className="loader-wrap"><div className="loader" /></div>;

  const featured = projects.filter((p) => p.featured === 1);
  const regular = projects.filter((p) => p.featured !== 1);

  return (
    <div className="animate-fade">
      <div className="page-header">
        <div>
          <h1 className="page-title">Projects</h1>
          <p className="page-subtitle">{projects.length} projects · {featured.length} featured</p>
        </div>
        <button id="add-proj-btn" className="btn btn-primary" onClick={() => setModal(EMPTY)}>+ Add Project</button>
      </div>

      {projects.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🚀</div>
          <h3>No projects yet</h3>
          <p>Showcase your work and impress interviewers with your portfolio</p>
          <button className="btn btn-primary" onClick={() => setModal(EMPTY)}>Add First Project</button>
        </div>
      ) : (
        <>
          {featured.length > 0 && (
            <>
              <h2 style={{ fontSize: 14, fontWeight: 600, color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 16 }}>
                ⭐ Featured
              </h2>
              <div className="card-grid" style={{ marginBottom: 28 }}>
                {featured.map((p) => <ProjectCard key={p.id} project={p} onEdit={setModal} onDelete={handleDelete} />)}
              </div>
            </>
          )}
          {regular.length > 0 && (
            <>
              <h2 style={{ fontSize: 14, fontWeight: 600, color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 16 }}>
                All Projects
              </h2>
              <div className="card-grid">
                {regular.map((p) => <ProjectCard key={p.id} project={p} onEdit={setModal} onDelete={handleDelete} />)}
              </div>
            </>
          )}
        </>
      )}

      {modal !== null && (
        <ProjectModal
          initial={modal.id ? modal : null}
          onClose={() => setModal(null)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
