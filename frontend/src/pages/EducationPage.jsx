import { useEffect, useState } from "react";
import { getEducation, createEducation, updateEducation, deleteEducation } from "../api/api";
import { useToast } from "../components/ToastProvider";

const EMPTY = { institution: "", degree: "", field: "", start_year: "", end_year: "", grade: "", description: "" };

function EducationModal({ initial, onClose, onSave }) {
  const [form, setForm] = useState(initial || EMPTY);
  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">{initial ? "Edit Education" : "Add Education"}</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="form-group">
          <label className="form-label">Institution *</label>
          <input id="edu-institution" name="institution" className="form-input" placeholder="MIT, IIT Bombay, Stanford..." value={form.institution} onChange={handleChange} />
        </div>

        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Degree *</label>
            <input id="edu-degree" name="degree" className="form-input" placeholder="B.Tech, M.Sc, MBA..." value={form.degree} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label">Field of Study</label>
            <input id="edu-field" name="field" className="form-input" placeholder="Computer Science" value={form.field} onChange={handleChange} />
          </div>
        </div>

        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Start Year</label>
            <input id="edu-start" name="start_year" className="form-input" placeholder="2018" value={form.start_year} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label">End Year</label>
            <input id="edu-end" name="end_year" className="form-input" placeholder="2022 or Present" value={form.end_year} onChange={handleChange} />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Grade / GPA</label>
          <input id="edu-grade" name="grade" className="form-input" placeholder="8.5 CGPA or 3.8 GPA" value={form.grade} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label className="form-label">Additional Details</label>
          <textarea id="edu-desc" name="description" className="form-textarea" rows={3} placeholder="Relevant coursework, achievements, thesis..." value={form.description} onChange={handleChange} />
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button id="edu-save-btn" className="btn btn-primary" onClick={() => (form.institution && form.degree) && onSave(form)}>
            {initial ? "Update" : "Add Education"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function EducationPage() {
  const [education, setEducation] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null);
  const toast = useToast();

  const load = () => getEducation().then((r) => { setEducation(r.data); setLoading(false); });
  useEffect(() => { load(); }, []);

  const handleSave = async (form) => {
    try {
      if (modal.id) await updateEducation(modal.id, form);
      else await createEducation(form);
      toast(modal.id ? "Education updated!" : "Education added!", "success");
      setModal(null); load();
    } catch { toast("Failed to save.", "error"); }
  };

  const handleDelete = async (id) => {
    try { await deleteEducation(id); toast("Removed.", "success"); load(); }
    catch { toast("Failed to delete.", "error"); }
  };

  if (loading) return <div className="loader-wrap"><div className="loader" /></div>;

  return (
    <div className="animate-fade">
      <div className="page-header">
        <div>
          <h1 className="page-title">Education</h1>
          <p className="page-subtitle">Your academic background</p>
        </div>
        <button id="add-edu-btn" className="btn btn-primary" onClick={() => setModal(EMPTY)}>+ Add Education</button>
      </div>

      {education.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🎓</div>
          <h3>No education added yet</h3>
          <p>Add your degrees, certifications, and academic background</p>
          <button className="btn btn-primary" onClick={() => setModal(EMPTY)}>Add Education</button>
        </div>
      ) : (
        <div className="timeline">
          {education.map((edu) => (
            <div key={edu.id} className="timeline-item">
              <div className="timeline-dot" />
              <div className="card animate-fade">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                      <div style={{
                        width: 44, height: 44, borderRadius: 10,
                        background: "linear-gradient(135deg, #06b6d4, #6366f1)",
                        display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20
                      }}>🎓</div>
                      <div>
                        <h3 style={{ fontSize: 16, fontWeight: 700 }}>{edu.degree}{edu.field ? ` in ${edu.field}` : ""}</h3>
                        <p style={{ fontSize: 14, color: "var(--accent-2)", fontWeight: 500 }}>{edu.institution}</p>
                      </div>
                    </div>

                    <div style={{ display: "flex", gap: 16, fontSize: 13, color: "var(--text-secondary)", marginBottom: 8 }}>
                      {(edu.start_year || edu.end_year) && (
                        <span>📅 {edu.start_year} – {edu.end_year || "Present"}</span>
                      )}
                      {edu.grade && <span className="badge badge-success">🏆 {edu.grade}</span>}
                    </div>

                    {edu.description && (
                      <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.7 }}>{edu.description}</p>
                    )}
                  </div>

                  <div style={{ display: "flex", gap: 8 }}>
                    <button className="btn btn-secondary btn-sm btn-icon" onClick={() => setModal(edu)} id={`edit-edu-${edu.id}`}>✏️</button>
                    <button className="btn btn-danger btn-sm btn-icon" onClick={() => handleDelete(edu.id)} id={`del-edu-${edu.id}`}>🗑️</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {modal !== null && (
        <EducationModal
          initial={modal.id ? modal : null}
          onClose={() => setModal(null)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
