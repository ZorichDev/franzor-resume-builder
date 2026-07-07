import { dateRange, initials } from "./helpers";

export default function CreativeTemplate({ resume }) {
  const { personalInfo = {}, experience = [], education = [], skills = [], projects = [], interests = [] } = resume;
  const accent = resume.accentColor || "#ec4899";

  return (
    <div className="resume-page text-[13px] leading-snug">
      <header className="relative overflow-hidden p-8 text-white" style={{ background: `linear-gradient(135deg, ${accent}, #1e293b)` }}>
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 text-xl font-bold">
            {initials(personalInfo.fullName) || "FR"}
          </div>
          <div>
            <h1 className="font-display text-2xl font-extrabold">{personalInfo.fullName || "Your Name"}</h1>
            <p className="text-sm opacity-90">{personalInfo.jobTitle}</p>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-3 text-xs opacity-90">
          {[personalInfo.email, personalInfo.phone, personalInfo.location, personalInfo.website].filter(Boolean).map((v, i) => (
            <span key={i} className="rounded-full bg-white/15 px-2.5 py-1">{v}</span>
          ))}
        </div>
      </header>

      <div className="p-8">
        {personalInfo.summary && <p className="mb-5 italic text-slate-700">{personalInfo.summary}</p>}

        {experience.length > 0 && (
          <section className="mb-5">
            <h2 className="mb-2 inline-block rounded-lg px-2 py-0.5 text-sm font-bold text-white" style={{ backgroundColor: accent }}>Experience</h2>
            <div className="space-y-3">
              {experience.map((e, i) => (
                <div key={i} className="border-l-2 pl-3" style={{ borderColor: accent }}>
                  <div className="flex flex-wrap items-baseline justify-between font-semibold">
                    <span>{e.role} @ {e.company}</span>
                    <span className="text-xs font-normal text-slate-500">{dateRange(e.startDate, e.endDate, e.current)}</span>
                  </div>
                  <p className="text-slate-700">{e.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="grid grid-cols-2 gap-6">
          {education.length > 0 && (
            <section>
              <h2 className="mb-2 inline-block rounded-lg px-2 py-0.5 text-sm font-bold text-white" style={{ backgroundColor: accent }}>Education</h2>
              {education.map((e, i) => (
                <div key={i} className="mb-1">
                  <div className="font-semibold">{e.degree}</div>
                  <div className="text-xs text-slate-500">{e.school} · {dateRange(e.startDate, e.endDate)}</div>
                </div>
              ))}
            </section>
          )}
          {skills.length > 0 && (
            <section>
              <h2 className="mb-2 inline-block rounded-lg px-2 py-0.5 text-sm font-bold text-white" style={{ backgroundColor: accent }}>Skills</h2>
              <div className="flex flex-wrap gap-1.5">
                {skills.map((s, i) => (
                  <span key={i} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs">{s.name}</span>
                ))}
              </div>
            </section>
          )}
        </div>

        {projects.length > 0 && (
          <section className="mt-5">
            <h2 className="mb-2 inline-block rounded-lg px-2 py-0.5 text-sm font-bold text-white" style={{ backgroundColor: accent }}>Projects</h2>
            {projects.map((p, i) => (
              <div key={i} className="mb-1"><span className="font-semibold">{p.name}</span> — {p.description}</div>
            ))}
          </section>
        )}

        {interests.length > 0 && (
          <p className="mt-5 text-xs text-slate-500">Interests: {interests.join(", ")}</p>
        )}
      </div>
    </div>
  );
}
