import { useState } from "react";
import { ShieldCheck } from "lucide-react";
import api from "../services/api";

export default function AtsPanel({ resumeId }) {
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const check = async () => {
    if (!jobDescription.trim()) return;
    setLoading(true);
    try {
      const { data } = await api.post(`/resumes/${resumeId}/ats`, { jobDescription });
      setResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="label">Paste the job description</label>
        <textarea
          className="input min-h-[140px]"
          placeholder="Paste the job description here..."
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
        />
      </div>
      <button onClick={check} disabled={loading || !jobDescription.trim()} className="btn-primary w-full sm:w-auto">
        <ShieldCheck size={16} /> {loading ? "Checking..." : "Run ATS Check"}
      </button>

      {result && (
        <div className="card p-5">
          <div className="mb-4 flex items-center gap-4">
            <div
              className="flex h-16 w-16 items-center justify-center rounded-full text-lg font-bold text-white"
              style={{ backgroundColor: result.matchPercent >= 70 ? "#16a34a" : result.matchPercent >= 40 ? "#d97706" : "#dc2626" }}
            >
              {result.matchPercent}%
            </div>
            <div>
              <p className="font-semibold">ATS Match</p>
              <p className="text-sm text-slate-500">Keyword overlap with the job description</p>
            </div>
          </div>

          {result.missingKeywords.length > 0 && (
            <div className="mb-3">
              <p className="mb-1 text-sm font-semibold">Missing Keywords</p>
              <div className="flex flex-wrap gap-1.5">
                {result.missingKeywords.map((k) => (
                  <span key={k} className="rounded-full bg-red-50 px-2.5 py-1 text-xs text-red-600 dark:bg-red-900/30">{k}</span>
                ))}
              </div>
            </div>
          )}

          {result.formattingIssues.length > 0 && (
            <div>
              <p className="mb-1 text-sm font-semibold">Formatting Issues</p>
              <ul className="list-inside list-disc text-sm text-slate-600 dark:text-slate-300">
                {result.formattingIssues.map((f, i) => <li key={i}>{f}</li>)}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
