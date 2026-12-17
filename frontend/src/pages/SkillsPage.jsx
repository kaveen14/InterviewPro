import { useEffect, useState } from "react";
import { getSkills, createSkill, updateSkill, deleteSkill } from "../api/api";
import { useToast } from "../components/ToastProvider";
import SkillBar from "../components/SkillBar";

const CATEGORIES = ["Frontend", "Backend", "Database", "DevOps", "Cloud", "Mobile", "Design", "Tools", "Languages", "Frameworks", "Soft Skills", "General"];
const PROFICIENCIES = ["Beginner", "Intermediate", "Advanced", "Expert"];

const EMPTY = { name: "", category: "General", proficiency: "Intermediate", years: 0 };

function SkillModal({ initial, onClose, onSave }) {
  const [form, setForm] = useState(initial || EMPTY);
  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">{initial ? "Edit Skill" : "Add New Skill"}</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="form-group">
          <label className="form-label">Skill Name *</label>
          <input id="skill-name-inp" name="name" className="form-input" placeholder="e.g. React, Python, Docker" value={form.name} onChange={handleChange} />
        </div>

        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Category</label>
            <select id="skill-category-inp" name="category" className="form-select" value={form.category} onChange={handleChange}>
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Proficiency</label>
            <select id="skill-proficiency-inp" name="proficiency" className="form-select" value={form.proficiency} onChange={handleChange}>
              {PROFICIENCIES.map((p) => <option key={p}>{p}</option>)}
            </select>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Years of Experience</label>
          <input id="skill-years-inp" name="years" type="number" min="0" max="30" className="form-input" value={form.years} onChange={handleChange} />
        </div>

        <div style={{ marginTop: 16 }}>
          <SkillBar skill={form} />
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button id="skill-save-btn" className="btn btn-primary" onClick={() => form.name.trim() && onSave(form)}>
            {initial ? "Update Skill" : "Add Skill"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function SkillsPage() {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null); // null | 'add' | skill obj
  const toast = useToast();

  const load = () => getSkills().then((r) => { setSkills(r.data); setLoading(false); });
  useEffect(() => { load(); }, []);

  const handleSave = async (form) => {
    try {
      if (modal.id) await updateSkill(modal.id, form);
      else await createSkill(form);
      toast(modal.id ? "Skill updated!" : "Skill added!", "success");
      setModal(null); load();
    } catch { toast("Failed to save skill.", "error"); }
  };

  const handleDelete = async (id) => {
    try {
      await deleteSkill(id);
      toast("Skill removed.", "success"); load();
    } catch { toast("Failed to delete.", "error"); }
  };

  // Group skills by category
  const grouped = skills.reduce((acc, s) => {
    (acc[s.category] = acc[s.category] || []).push(s);
    return acc;
  }, {});

  if (loading) return <div className="loader-wrap"><div className="loader" /></div>;

  return (
    <div className="animate-fade">
      <div className="page-header">
        <div>
          <h1 className="page-title">Skills</h1>
          <p className="page-subtitle">{skills.length} skills · Showcase your technical expertise</p>
        </div>
        <button id="add-skill-btn" className="btn btn-primary" onClick={() => setModal(EMPTY)}>
          + Add Skill
        </button>
      </div>

      {skills.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">⚡</div>
          <h3>No skills yet</h3>
          <p>Add your technical and soft skills to impress interviewers</p>
          <button className="btn btn-primary" onClick={() => setModal(EMPTY)}>Add Your First Skill</button>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 20 }}>
          {Object.entries(grouped).map(([category, catSkills]) => (
            <div key={category} className="card">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
                <h3 style={{ fontSize: 15, fontWeight: 700 }}>{category}</h3>
                <span className="badge badge-accent">{catSkills.length}</span>
              </div>
              {catSkills.map((s) => (
                <div key={s.id} style={{ position: "relative" }}>
                  <SkillBar skill={s} />
                  <div style={{ position: "absolute", top: 0, right: 0, display: "flex", gap: 4 }}>
                    <button className="btn btn-secondary btn-sm btn-icon" style={{ width: 28, height: 28 }} onClick={() => setModal(s)} id={`edit-skill-${s.id}`}>✏️</button>
                    <button className="btn btn-danger btn-sm btn-icon" style={{ width: 28, height: 28 }} onClick={() => handleDelete(s.id)} id={`del-skill-${s.id}`}>✕</button>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}

      {modal !== null && (
        <SkillModal
          initial={modal.id ? modal : null}
          onClose={() => setModal(null)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
