const PROFICIENCY_MAP = {
  Beginner: 25,
  Intermediate: 55,
  Advanced: 78,
  Expert: 95,
};

const PROFICIENCY_COLORS = {
  Beginner: "linear-gradient(90deg, #f59e0b, #fbbf24)",
  Intermediate: "linear-gradient(90deg, #06b6d4, #22d3ee)",
  Advanced: "linear-gradient(90deg, #6366f1, #818cf8)",
  Expert: "linear-gradient(90deg, #a855f7, #d946ef)",
};

export default function SkillBar({ skill, compact = false }) {
  const pct = PROFICIENCY_MAP[skill.proficiency] ?? 50;
  const color = PROFICIENCY_COLORS[skill.proficiency] ?? "var(--gradient)";

  if (compact) {
    return (
      <div className="skill-bar-wrap" style={{ marginBottom: 10 }}>
        <div className="skill-bar-header">
          <span className="skill-bar-name" style={{ fontSize: 13 }}>{skill.name}</span>
          <span className="skill-bar-level">{skill.years}y</span>
        </div>
        <div className="skill-bar-track" style={{ height: 6 }}>
          <div className="skill-bar-fill" style={{ width: `${pct}%`, background: color }} />
        </div>
      </div>
    );
  }

  return (
    <div className="skill-bar-wrap">
      <div className="skill-bar-header">
        <span className="skill-bar-name">{skill.name}</span>
        <span className="skill-bar-level">{skill.proficiency} {skill.years > 0 && `· ${skill.years}yr`}</span>
      </div>
      <div className="skill-bar-track">
        <div className="skill-bar-fill" style={{ width: `${pct}%`, background: color }} />
      </div>
    </div>
  );
}
