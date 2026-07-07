import { useState } from "react";
import { Link2, Copy, Check } from "lucide-react";
import api from "../services/api";

export default function SharePanel({ resume, onUpdate }) {
  const [visibility, setVisibility] = useState(resume.visibility || "private");
  const [password, setPassword] = useState(resume.sharePassword || "");
  const [copied, setCopied] = useState(false);
  const [saving, setSaving] = useState(false);

  const shareUrl = `${window.location.origin}/r/${resume.shareSlug}`;

  const save = async () => {
    setSaving(true);
    try {
      const { data } = await api.put(`/resumes/${resume._id}/share`, { visibility, sharePassword: password });
      onUpdate(data.resume);
    } finally {
      setSaving(false);
    }
  };

  const copy = async () => {
    await navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="card space-y-4 p-5">
      <div className="flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 dark:bg-slate-800">
        <Link2 size={16} className="shrink-0 text-slate-400" />
        <span className="flex-1 truncate text-sm">{shareUrl}</span>
        <button onClick={copy} className="btn-ghost !px-2 text-xs">
          {copied ? <Check size={14} /> : <Copy size={14} />}
        </button>
      </div>

      <div>
        <label className="label">Privacy</label>
        <select className="input" value={visibility} onChange={(e) => setVisibility(e.target.value)}>
          <option value="private">Private (only you)</option>
          <option value="public">Public (anyone with the link)</option>
          <option value="password">Password protected</option>
        </select>
      </div>

      {visibility === "password" && (
        <div>
          <label className="label">Share Password</label>
          <input className="input" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Set a password" />
        </div>
      )}

      <button onClick={save} disabled={saving} className="btn-primary w-full sm:w-auto">
        {saving ? "Saving..." : "Save Sharing Settings"}
      </button>
    </div>
  );
}
