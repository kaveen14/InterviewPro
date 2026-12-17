import { useEffect, useState } from "react";
import { getExperiences, createExperience, updateExperience, deleteExperience } from "../api/api";
import { useToast } from "../components/ToastProvider";
import ExperienceCard from "../components/ExperienceCard";

const EMPTY = { company: "", role: "", location: "", start_date: "", end_date: "Present", is_current: 0, description: "", technologies: "" };

function ExperienceModal({ initial, onClose, onSave }) {
  const [form, setForm] = useState(initial || EMPTY);
  const handleChange = (e) => {
    const val = e.target.type === "checkbox" ? (e.target.checked ? 1 : 0) : e.target.value;
    setForm((f) => ({ ...f, [e.target.name]: val }));
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">{initial ? "Edit Experience" : "Add Experience"}</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Company *</label>
            <input id="exp-company" name="company" className="form-input" placeholder="Google" value={form.company} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label">Role / Title *</label>
            <input id="exp-role" name="role" className="form-input" placeholder="Senior Developer" value={form.role} onChange={handleChange} />
          </div>
        </div>

        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Location</label>
            <input id="exp-location" name="location" className="form-input" placeholder="San Francisco, CA" value={form.location} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label">Start Date *</label>
            <input id="exp-start" name="start_date" className="form-input" placeholder="Jan 2022" value={form.start_date} onChange={handleChange} />
          </div>
        </div>

        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">End Date</label>
            <input id="exp-end" name="end_date" className="form-input" placeholder="Dec 2023 or Present" value={form.end_date} onChange={handleChange} disabled={form.is_current === 1} />
          </div>
          <div className="form-group" style={{ justifyContent: "flex-end" }}>
            <label style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", fontSize: 14, color: "var(--text-secondary)", marginTop: 8 }}>
              <input id="exp-current" type="checkbox" name="is_current" checked={form.is_current === 1} onChange={handleChange} />
              Currently working here
            </label>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Description / Responsibilities</label>
          <textarea id="exp-desc" name="description" className="form-textarea" rows={4} placeholder="Describe your role, achievements, impact..." value={form.description} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label className="form-label">Technologies Used (comma-separated)</label>
          <input id="exp-tech" name="technologies" className="form-input" placeholder="React, Node.js, PostgreSQL, AWS" value={form.technologies} onChange={handleChange} />
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button id="exp-save-btn" className="btn btn-primary" onClick={() => (form.company && form.role && form.start_date) && onSave(form)}>
            {initial ? "Update" : "Add Experience"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ExperiencePage() {
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null);
  const toast = useToast();

  const load = () => getExperiences().then((r) => { setExperiences(r.data); setLoading(false); });
  useEffect(() => { load(); }, []);

  const handleSave = async (form) => {
    try {
      if (modal.id) await updateExperience(modal.id, form);
      else await createExperience(form);
      toast(modal.id ? "Experience updated!" : "Experience added!", "success");
      setModal(null); load();
    } catch { toast("Failed to save.", "error"); }
  };

  const handleDelete = async (id) => {
    try { await deleteExperience(id); toast("Removed.", "success"); load(); }
    catch { toast("Failed to delete.", "error"); }
  };

  if (loading) return <div className="loader-wrap"><div className="loader" /></div>;

  return (
    <div className="animate-fade">
      <div className="page-header">
        <div>
          <h1 className="page-title">Work Experience</h1>
          <p className="page-subtitle">{experiences.length} entries · Your professional journey</p>
        </div>
        <button id="add-exp-btn" className="btn btn-primary" onClick={() => setModal(EMPTY)}>+ Add Experience</button>
      </div>

      {experiences.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">💼</div>
          <h3>No experience added yet</h3>
          <p>Add your work history to show your professional background</p>
          <button className="btn btn-primary" onClick={() => setModal(EMPTY)}>Add First Experience</button>
        </div>
      ) : (
        <div className="timeline">
          {experiences.map((exp) => (
            <div key={exp.id} className="timeline-item">
              <div className="timeline-dot" />
              <ExperienceCard exp={exp} onEdit={setModal} onDelete={handleDelete} />
            </div>
          ))}
        </div>
      )}

      {modal !== null && (
        <ExperienceModal
          initial={modal.id ? modal : null}
          onClose={() => setModal(null)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
