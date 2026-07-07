import { useState } from "react";
import { Sparkles, Loader2 } from "lucide-react";
import api from "../services/api";

const MODES = [
  { key: "rewrite", label: "AI Rewrite" },
  { key: "grammar", label: "Fix Grammar" },
  { key: "shorten", label: "Shorten" },
  { key: "expand", label: "Expand" },
  { key: "professional", label: "Make Professional" },
];

export default function AiTextTools({ text, onResult }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const run = async (mode) => {
    if (!text?.trim()) return;
    setLoading(true);
    setOpen(false);
    try {
      const { data } = await api.post("/resumes/ai/rewrite", { text, mode });
      onResult(data.result);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        disabled={loading}
        className="inline-flex items-center gap-1 rounded-lg bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700 hover:bg-brand-100 dark:bg-brand-900/40 dark:text-brand-300"
      >
        {loading ? <Loader2 size={13} className="animate-spin" /> : <Sparkles size={13} />}
        {loading ? "Working..." : "AI Tools"}
      </button>
      {open && (
        <div className="absolute right-0 z-20 mt-1 w-44 overflow-hidden rounded-xl border border-slate-200 bg-white py-1 shadow-lg dark:border-slate-700 dark:bg-slate-900">
          {MODES.map((m) => (
            <button
              key={m.key}
              type="button"
              onClick={() => run(m.key)}
              className="block w-full px-3 py-2 text-left text-sm hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              {m.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
