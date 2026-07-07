import { TEMPLATES } from "../templates";

const COLORS = ["#4f46e5", "#0f172a", "#ec4899", "#16a34a", "#d97706", "#0891b2", "#dc2626", "#7c3aed"];

export default function DesignPanel({ resume, onChange }) {
  return (
    <div className="space-y-6">
      <div>
        <label className="label mb-2">Template</label>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {Object.entries(TEMPLATES).map(([key, t]) => (
            <button
              key={key}
              onClick={() => onChange({ template: key, accentColor: t.defaultColor })}
              className={`rounded-xl border-2 p-3 text-left transition ${
                resume.template === key ? "border-brand-600 bg-brand-50 dark:bg-brand-900/30" : "border-slate-200 dark:border-slate-800"
              }`}
            >
              <div className="mb-2 h-16 w-full rounded-md" style={{ backgroundColor: t.defaultColor, opacity: 0.85 }} />
              <p className="text-sm font-semibold">{t.name}</p>
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="label mb-2">Accent Color</label>
        <div className="flex flex-wrap gap-2">
          {COLORS.map((c) => (
            <button
              key={c}
              onClick={() => onChange({ accentColor: c })}
              className={`h-8 w-8 rounded-full border-2 ${resume.accentColor === c ? "border-slate-900 dark:border-white" : "border-transparent"}`}
              style={{ backgroundColor: c }}
              aria-label={c}
            />
          ))}
          <input
            type="color"
            value={resume.accentColor}
            onChange={(e) => onChange({ accentColor: e.target.value })}
            className="h-8 w-8 cursor-pointer rounded-full border-0 bg-transparent"
          />
        </div>
      </div>
    </div>
  );
}
