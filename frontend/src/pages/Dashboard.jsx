import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Plus, FileText, Trash2, Copy, Download, Eye, TrendingUp } from "lucide-react";
import useResumeStore from "../store/resumeStore";
import api from "../services/api";

export default function Dashboard() {
  const { resumes, fetchResumes, createResume, deleteResume, duplicateResume } = useResumeStore();
  const [stats, setStats] = useState(null);
  const [creating, setCreating] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchResumes();
    api.get("/dashboard").then(({ data }) => setStats(data)).catch(() => {});
  }, []);

  const handleCreate = async () => {
    setCreating(true);
    try {
      const resume = await createResume({ title: "New Resume" });
      navigate(`/builder/${resume._id}`);
    } catch (err) {
      alert(err.response?.data?.message || "Could not create resume");
    } finally {
      setCreating(false);
    }
  };

  const cards = [
    { label: "Total Resumes", value: stats?.totalResumes ?? "—", icon: FileText },
    { label: "Avg. Score", value: stats ? `${stats.avgScore}%` : "—", icon: TrendingUp },
    { label: "Downloads", value: stats?.totalDownloads ?? "—", icon: Download },
    { label: "Views", value: stats?.totalViews ?? "—", icon: Eye },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold">Dashboard</h1>
          <p className="text-sm text-slate-500">Manage your resumes and track your progress.</p>
        </div>
        <button onClick={handleCreate} disabled={creating} className="btn-primary">
          <Plus size={16} /> {creating ? "Creating..." : "New Resume"}
        </button>
      </div>

      <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {cards.map((c) => (
          <div key={c.label} className="card p-4">
            <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-900/40">
              <c.icon size={16} />
            </div>
            <p className="text-xl font-bold">{c.value}</p>
            <p className="text-xs text-slate-500">{c.label}</p>
          </div>
        ))}
      </div>

      <h2 className="mb-3 font-display text-lg font-semibold">Your Resumes</h2>
      {resumes.length === 0 ? (
        <div className="card flex flex-col items-center gap-3 p-12 text-center">
          <FileText size={40} className="text-slate-300" />
          <p className="text-slate-500">You haven't created any resumes yet.</p>
          <button onClick={handleCreate} className="btn-primary">
            <Plus size={16} /> Create your first resume
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {resumes.map((r) => (
            <div key={r._id} className="card flex flex-col p-5">
              <div className="mb-3 flex items-start justify-between">
                <div>
                  <h3 className="font-semibold">{r.title}</h3>
                  <p className="text-xs capitalize text-slate-500">{r.template} template</p>
                </div>
                <span className="rounded-full bg-brand-50 px-2 py-1 text-xs font-semibold text-brand-700 dark:bg-brand-900/40 dark:text-brand-300">
                  {r.score || 0}%
                </span>
              </div>
              <div className="mt-auto flex flex-wrap gap-2 pt-3">
                <Link to={`/builder/${r._id}`} className="btn-secondary flex-1 justify-center text-xs">Edit</Link>
                <button onClick={() => duplicateResume(r._id)} className="btn-ghost !px-2" aria-label="Duplicate">
                  <Copy size={15} />
                </button>
                <button
                  onClick={() => window.confirm("Delete this resume?") && deleteResume(r._id)}
                  className="btn-ghost !px-2 text-red-500"
                  aria-label="Delete"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
