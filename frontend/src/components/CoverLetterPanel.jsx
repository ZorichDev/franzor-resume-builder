import { useState } from "react";
import { Wand2, Copy, Check } from "lucide-react";
import api from "../services/api";

export default function CoverLetterPanel({ resumeId }) {
  const [jobDescription, setJobDescription] = useState("");
  const [letter, setLetter] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const generate = async () => {
    if (!jobDescription.trim()) return;
    setLoading(true);
    try {
      const { data } = await api.post(`/resumes/${resumeId}/cover-letter`, { jobDescription });
      setLetter(data.letter);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const copy = async () => {
    await navigator.clipboard.writeText(letter);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="label">Job description</label>
        <textarea
          className="input min-h-[120px]"
          placeholder="Paste the job description to tailor your cover letter..."
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
        />
      </div>
      <button onClick={generate} disabled={loading || !jobDescription.trim()} className="btn-primary w-full sm:w-auto">
        <Wand2 size={16} /> {loading ? "Writing..." : "Generate Cover Letter"}
      </button>

      {letter && (
        <div className="card p-5">
          <div className="mb-2 flex items-center justify-between">
            <p className="font-semibold">Your Cover Letter</p>
            <button onClick={copy} className="btn-ghost text-xs">
              {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <textarea
            className="input min-h-[280px] font-body"
            value={letter}
            onChange={(e) => setLetter(e.target.value)}
          />
        </div>
      )}
    </div>
  );
}
