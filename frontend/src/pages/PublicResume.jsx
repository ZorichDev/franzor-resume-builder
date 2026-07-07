import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import { getTemplate } from "../templates";
import { Lock } from "lucide-react";

export default function PublicResume() {
  const { slug } = useParams();
  const [resume, setResume] = useState(null);
  const [needsPassword, setNeedsPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const load = async (pwd) => {
    try {
      const { data } = await api.get(`/resumes/public/${slug}`, { params: pwd ? { password: pwd } : {} });
      setResume(data.resume);
      setNeedsPassword(false);
    } catch (err) {
      if (err.response?.data?.protected) {
        setNeedsPassword(true);
      } else {
        setError(err.response?.data?.message || "This resume is not available.");
      }
    }
  };

  useEffect(() => {
    load();
  }, [slug]);

  if (needsPassword) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-sm flex-col items-center justify-center gap-4 px-4 text-center">
        <Lock size={28} className="text-slate-400" />
        <p className="font-semibold">This resume is password protected.</p>
        <input className="input" type="password" placeholder="Enter password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button className="btn-primary w-full" onClick={() => load(password)}>Unlock</button>
        {error && <p className="text-sm text-red-500">{error}</p>}
      </div>
    );
  }

  if (error) {
    return <div className="mx-auto max-w-md px-4 py-24 text-center text-slate-500">{error}</div>;
  }

  if (!resume) {
    return <div className="mx-auto max-w-md px-4 py-24 text-center text-slate-500">Loading...</div>;
  }

  const Template = getTemplate(resume.template).component;

  return (
    <div className="bg-slate-100 px-4 py-8 dark:bg-slate-900">
      <div className="mx-auto max-w-3xl shadow-xl">
        <Template resume={resume} />
      </div>
    </div>
  );
}
