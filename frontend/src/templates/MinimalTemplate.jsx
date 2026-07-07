import { dateRange } from "./helpers";

export default function MinimalTemplate({ resume }) {
  const { personalInfo = {}, experience = [], education = [], skills = [], projects = [] } = resume;
  const accent = resume.accentColor || "#0f172a";

  return (
    <div className="resume-page p-10 text-[13px] leading-relaxed">
      <h1 className="font-display text-3xl font-light tracking-tight" style={{ color: accent }}>
        {personalInfo.fullName || "Your Name"}
      </h1>
      <p className="mb-1 text-sm text-slate-500">{personalInfo.jobTitle}</p>
      <p className="mb-8 text-xs tracking-wide text-slate-400">
        {[personalInfo.email, personalInfo.phone, personalInfo.location, personalInfo.website].filter(Boolean).join("   ·   ")}
      </p>

      {personalInfo.summary && <p className="mb-8 max-w-2xl text-slate-600">{personalInfo.summary}</p>}

      {experience.length > 0 && (
        <section className="mb-8">
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Experience</h2>
          <div className="space-y-4">
            {experience.map((e, i) => (
              <div key={i}>
                <div className="flex flex-wrap items-baseline justify-between">
                  <span className="font-medium">{e.role}</span>
                  <span className="text-xs text-slate-400">{dateRange(e.startDate, e.endDate, e.current)}</span>
                </div>
                <div className="text-xs text-slate-500">{e.company}</div>
                <p className="mt-1 text-slate-600">{e.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {education.length > 0 && (
        <section className="mb-8">
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Education</h2>
          {education.map((e, i) => (
            <div key={i} className="flex flex-wrap items-baseline justify-between">
              <span className="font-medium">{e.degree} — {e.school}</span>
              <span className="text-xs text-slate-400">{dateRange(e.startDate, e.endDate)}</span>
            </div>
          ))}
        </section>
      )}

      {projects.length > 0 && (
        <section className="mb-8">
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Projects</h2>
          {projects.map((p, i) => (
            <div key={i} className="mb-2">
              <span className="font-medium">{p.name}</span>
              <p className="text-slate-600">{p.description}</p>
            </div>
          ))}
        </section>
      )}

      {skills.length > 0 && (
        <section>
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Skills</h2>
          <p className="text-slate-600">{skills.map((s) => s.name).join("   ·   ")}</p>
        </section>
      )}
    </div>
  );
}
