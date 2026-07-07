import { Mail, Phone, MapPin, Globe } from "lucide-react";
import { initials, dateRange } from "./helpers";

export default function ModernTemplate({ resume }) {
  const { personalInfo = {}, experience = [], education = [], skills = [], projects = [], languages = [], certificates = [], awards = [], interests = [], socialLinks = [] } = resume;
  const accent = resume.accentColor || "#4f46e5";

  return (
    <div className="resume-page grid grid-cols-3 text-[13px] leading-snug">
      <aside className="col-span-1 p-6 text-white" style={{ backgroundColor: accent }}>
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-white/20 text-2xl font-bold">
          {initials(personalInfo.fullName) || "FR"}
        </div>
        <h1 className="font-display text-xl font-bold leading-tight">{personalInfo.fullName || "Your Name"}</h1>
        <p className="mb-4 text-sm opacity-90">{personalInfo.jobTitle || "Job Title"}</p>

        <div className="space-y-2 text-xs opacity-95">
          {personalInfo.email && <div className="flex items-center gap-2"><Mail size={12} /> {personalInfo.email}</div>}
          {personalInfo.phone && <div className="flex items-center gap-2"><Phone size={12} /> {personalInfo.phone}</div>}
          {personalInfo.location && <div className="flex items-center gap-2"><MapPin size={12} /> {personalInfo.location}</div>}
          {personalInfo.website && <div className="flex items-center gap-2"><Globe size={12} /> {personalInfo.website}</div>}
        </div>

        {skills.length > 0 && (
          <div className="mt-6">
            <h3 className="mb-2 text-xs font-bold uppercase tracking-widest opacity-80">Skills</h3>
            <div className="space-y-1.5">
              {skills.map((s, i) => (
                <div key={i} className="text-xs">{s.name} <span className="opacity-70">· {s.level}</span></div>
              ))}
            </div>
          </div>
        )}

        {languages.length > 0 && (
          <div className="mt-6">
            <h3 className="mb-2 text-xs font-bold uppercase tracking-widest opacity-80">Languages</h3>
            {languages.map((l, i) => <div key={i} className="text-xs">{l.name} · {l.level}</div>)}
          </div>
        )}

        {interests.length > 0 && (
          <div className="mt-6">
            <h3 className="mb-2 text-xs font-bold uppercase tracking-widest opacity-80">Interests</h3>
            <p className="text-xs opacity-95">{interests.join(", ")}</p>
          </div>
        )}

        {socialLinks.length > 0 && (
          <div className="mt-6">
            <h3 className="mb-2 text-xs font-bold uppercase tracking-widest opacity-80">Links</h3>
            {socialLinks.map((l, i) => <div key={i} className="truncate text-xs">{l.platform}: {l.url}</div>)}
          </div>
        )}
      </aside>

      <main className="col-span-2 p-6">
        {personalInfo.summary && (
          <section className="mb-5">
            <h2 className="mb-1 text-sm font-bold uppercase tracking-widest" style={{ color: accent }}>Summary</h2>
            <p className="text-slate-700">{personalInfo.summary}</p>
          </section>
        )}

        {experience.length > 0 && (
          <section className="mb-5">
            <h2 className="mb-2 text-sm font-bold uppercase tracking-widest" style={{ color: accent }}>Experience</h2>
            <div className="space-y-3">
              {experience.map((e, i) => (
                <div key={i}>
                  <div className="flex flex-wrap items-baseline justify-between">
                    <span className="font-semibold">{e.role} · {e.company}</span>
                    <span className="text-xs text-slate-500">{dateRange(e.startDate, e.endDate, e.current)}</span>
                  </div>
                  {e.location && <div className="text-xs text-slate-500">{e.location}</div>}
                  <p className="mt-1 text-slate-700">{e.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {projects.length > 0 && (
          <section className="mb-5">
            <h2 className="mb-2 text-sm font-bold uppercase tracking-widest" style={{ color: accent }}>Projects</h2>
            <div className="space-y-2">
              {projects.map((p, i) => (
                <div key={i}>
                  <div className="font-semibold">{p.name} {p.link && <span className="text-xs font-normal text-slate-500">— {p.link}</span>}</div>
                  <p className="text-slate-700">{p.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {education.length > 0 && (
          <section className="mb-5">
            <h2 className="mb-2 text-sm font-bold uppercase tracking-widest" style={{ color: accent }}>Education</h2>
            <div className="space-y-2">
              {education.map((e, i) => (
                <div key={i} className="flex flex-wrap items-baseline justify-between">
                  <span className="font-semibold">{e.degree}{e.field ? `, ${e.field}` : ""} — {e.school}</span>
                  <span className="text-xs text-slate-500">{dateRange(e.startDate, e.endDate)}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {(certificates.length > 0 || awards.length > 0) && (
          <section>
            <h2 className="mb-2 text-sm font-bold uppercase tracking-widest" style={{ color: accent }}>Certificates & Awards</h2>
            <ul className="list-inside list-disc text-slate-700">
              {certificates.map((c, i) => <li key={`c${i}`}>{c.name} — {c.issuer} ({c.date})</li>)}
              {awards.map((a, i) => <li key={`a${i}`}>{a.name} — {a.issuer} ({a.date})</li>)}
            </ul>
          </section>
        )}
      </main>
    </div>
  );
}
