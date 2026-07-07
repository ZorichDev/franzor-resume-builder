import { useState } from "react";
import { Gauge, CheckCircle2 } from "lucide-react";
import api from "../services/api";

export default function ScorePanel({ resumeId }) {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const check = async () => {
    setLoading(true);
    try {
      const { data } = await api.get(`/resumes/${resumeId}/score`);
      setResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <button onClick={check} disabled={loading} className="btn-primary w-full sm:w-auto">
        <Gauge size={16} /> {loading ? "Analyzing..." : "Check Resume Score"}
      </button>

      {result && (
        <div className="card p-5">
          <div className="mb-4 flex items-center gap-4">
            <div
              className="flex h-16 w-16 items-center justify-center rounded-full text-lg font-bold text-white"
              style={{ backgroundColor: result.score >= 80 ? "#16a34a" : result.score >= 50 ? "#d97706" : "#dc2626" }}
            >
              {result.score}%
            </div>
            <div>
              <p className="font-semibold">Resume Score</p>
              <p className="text-sm text-slate-500">Based on length, keywords, formatting & more</p>
            </div>
          </div>
          <ul className="space-y-2">
            {result.suggestions.map((s, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
                <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-brand-600" /> {s}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
