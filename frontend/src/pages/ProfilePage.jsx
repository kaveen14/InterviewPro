import { useEffect, useState } from "react";
import { getProfile, updateProfile } from "../api/api";
import { useToast } from "../components/ToastProvider";

const FIELDS = [
  { key: "full_name", label: "Full Name", placeholder: "John Doe", col: 1 },
  { key: "title", label: "Professional Title", placeholder: "Full Stack Developer", col: 1 },
  { key: "email", label: "Email", placeholder: "john@example.com", type: "email", col: 2 },
  { key: "phone", label: "Phone", placeholder: "+1 234 567 8900", col: 2 },
  { key: "location", label: "Location", placeholder: "New York, USA", col: 2 },
  { key: "website", label: "Website / Portfolio", placeholder: "https://johndoe.dev", col: 2 },
  { key: "linkedin", label: "LinkedIn URL", placeholder: "https://linkedin.com/in/johndoe", col: 2 },
  { key: "github", label: "GitHub URL", placeholder: "https://github.com/johndoe", col: 2 },
  { key: "avatar_url", label: "Avatar URL (photo link)", placeholder: "https://...", col: 1 },
];

export default function ProfilePage() {
  const [form, setForm] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const toast = useToast();

  useEffect(() => {
    getProfile().then((r) => { setForm(r.data); setLoading(false); });
  }, []);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateProfile(form);
      toast("Profile saved successfully!", "success");
    } catch {
      toast("Failed to save profile.", "error");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="loader-wrap"><div className="loader" /></div>;

  return (
    <div className="animate-fade">
      <div className="page-header">
        <div>
          <h1 className="page-title">My Profile</h1>
          <p className="page-subtitle">Your personal and professional information</p>
        </div>
        <button className="btn btn-primary" id="save-profile-btn" onClick={handleSave} disabled={saving}>
          {saving ? "Saving..." : "💾 Save Changes"}
        </button>
      </div>

      {/* Avatar Preview */}
      <div className="card" style={{ marginBottom: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{
            width: 90, height: 90, borderRadius: "50%",
            border: "3px solid var(--accent)",
            overflow: "hidden",
            background: "var(--bg-card-hover)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 32, flexShrink: 0
          }}>
            {form.avatar_url
              ? <img src={form.avatar_url} alt="avatar" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              : (form.full_name ? form.full_name.charAt(0).toUpperCase() : "👤")
            }
          </div>
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 700 }}>{form.full_name || "Your Name"}</h2>
            <p style={{ color: "var(--accent-light)", fontSize: 15, marginTop: 2 }}>{form.title || "Your Title"}</p>
            <p style={{ color: "var(--text-muted)", fontSize: 13, marginTop: 4 }}>{form.location || ""}</p>
          </div>
        </div>
      </div>

      <div className="card">
        <h2 style={{ fontSize: 16, marginBottom: 20, color: "var(--text-secondary)", fontWeight: 600, textTransform: "uppercase", letterSpacing: 1, fontSize: 12 }}>
          PERSONAL INFORMATION
        </h2>

        <div className="form-grid" style={{ marginBottom: 18 }}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input id="inp-full_name" name="full_name" className="form-input" placeholder="John Doe" value={form.full_name || ""} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label">Professional Title</label>
            <input id="inp-title" name="title" className="form-input" placeholder="Full Stack Developer" value={form.title || ""} onChange={handleChange} />
          </div>
        </div>

        <div className="form-grid" style={{ marginBottom: 18 }}>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input id="inp-email" name="email" type="email" className="form-input" placeholder="john@example.com" value={form.email || ""} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label">Phone</label>
            <input id="inp-phone" name="phone" className="form-input" placeholder="+1 234 567 8900" value={form.phone || ""} onChange={handleChange} />
          </div>
        </div>

        <div className="form-grid" style={{ marginBottom: 18 }}>
          <div className="form-group">
            <label className="form-label">Location</label>
            <input id="inp-location" name="location" className="form-input" placeholder="New York, USA" value={form.location || ""} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label">Website / Portfolio</label>
            <input id="inp-website" name="website" className="form-input" placeholder="https://johndoe.dev" value={form.website || ""} onChange={handleChange} />
          </div>
        </div>

        <div className="form-grid" style={{ marginBottom: 18 }}>
          <div className="form-group">
            <label className="form-label">LinkedIn URL</label>
            <input id="inp-linkedin" name="linkedin" className="form-input" placeholder="https://linkedin.com/in/johndoe" value={form.linkedin || ""} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label">GitHub URL</label>
            <input id="inp-github" name="github" className="form-input" placeholder="https://github.com/johndoe" value={form.github || ""} onChange={handleChange} />
          </div>
        </div>

        <div className="form-group" style={{ marginBottom: 18 }}>
          <label className="form-label">Avatar URL (paste a photo link)</label>
          <input id="inp-avatar_url" name="avatar_url" className="form-input" placeholder="https://..." value={form.avatar_url || ""} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label className="form-label">Professional Bio</label>
          <textarea id="inp-bio" name="bio" className="form-textarea" placeholder="Write a short compelling summary about yourself..." rows={5} value={form.bio || ""} onChange={handleChange} />
        </div>
      </div>
    </div>
  );
}
