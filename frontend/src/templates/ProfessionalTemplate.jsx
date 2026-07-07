import { dateRange } from "./helpers";

export default function ProfessionalTemplate({ resume }) {
  const { personalInfo = {}, experience = [], education = [], skills = [], projects = [], certificates = [], awards = [] } = resume;
  const accent = resume.accentColor || "#1e293b";

  return (
    <div className="resume-page p-8 text-[13px] leading-snug">
      <header className="border-b-2 pb-4 text-center" style={{ borderColor: accent }}>
        <h1 className="font-display text-2xl font-bold tracking-wide" style={{ color: accent }}>
          {(personalInfo.fullName || "YOUR NAME").toUpperCase()}
        </h1>
        <p className="text-sm text-slate-600">{personalInfo.jobTitle}</p>
        <p className="mt-1 text-xs text-slate-500">
          {[personalInfo.email, personalInfo.phone, personalInfo.location, personalInfo.website].filter(Boolean).join("  |  ")}
        </p>
      </header>

      {personalInfo.summary && (
        <section className="mt-4">
          <h2 className="mb-1 border-b border-slate-300 pb-1 text-sm font-bold uppercase tracking-widest">Summary</h2>
          <p className="text-slate-700">{personalInfo.summary}</p>
        </section>
      )}

      {experience.length > 0 && (
        <section className="mt-4">
          <h2 className="mb-2 border-b border-slate-300 pb-1 text-sm font-bold uppercase tracking-widest">Experience</h2>
          <div className="space-y-3">
            {experience.map((e, i) => (
              <div key={i}>
                <div className="flex flex-wrap items-baseline justify-between font-semibold">
                  <span>{e.role}, {e.company}</span>
                  <span className="text-xs font-normal text-slate-500">{dateRange(e.startDate, e.endDate, e.current)}</span>
                </div>
                <p className="text-slate-700">{e.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {education.length > 0 && (
        <section className="mt-4">
          <h2 className="mb-2 border-b border-slate-300 pb-1 text-sm font-bold uppercase tracking-widest">Education</h2>
          {education.map((e, i) => (
            <div key={i} className="flex flex-wrap items-baseline justify-between">
              <span className="font-semibold">{e.degree}{e.field ? `, ${e.field}` : ""} — {e.school}</span>
              <span className="text-xs text-slate-500">{dateRange(e.startDate, e.endDate)}</span>
            </div>
          ))}
        </section>
      )}

      {projects.length > 0 && (
        <section className="mt-4">
          <h2 className="mb-2 border-b border-slate-300 pb-1 text-sm font-bold uppercase tracking-widest">Projects</h2>
          {projects.map((p, i) => (
            <div key={i} className="mb-1">
              <span className="font-semibold">{p.name}</span> — <span className="text-slate-700">{p.description}</span>
            </div>
          ))}
        </section>
      )}

      {skills.length > 0 && (
        <section className="mt-4">
          <h2 className="mb-2 border-b border-slate-300 pb-1 text-sm font-bold uppercase tracking-widest">Skills</h2>
          <p className="text-slate-700">{skills.map((s) => s.name).join(" · ")}</p>
        </section>
      )}

      {(certificates.length > 0 || awards.length > 0) && (
        <section className="mt-4">
          <h2 className="mb-2 border-b border-slate-300 pb-1 text-sm font-bold uppercase tracking-widest">Certificates & Awards</h2>
          <ul className="list-inside list-disc text-slate-700">
            {certificates.map((c, i) => <li key={`c${i}`}>{c.name} — {c.issuer}</li>)}
            {awards.map((a, i) => <li key={`a${i}`}>{a.name} — {a.issuer}</li>)}
          </ul>
        </section>
      )}
    </div>
  );
}
