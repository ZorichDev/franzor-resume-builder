import { Link } from "react-router-dom";
import { Sparkles, ShieldCheck, FileDown, Wand2, ArrowRight } from "lucide-react";

const FEATURES = [
  { icon: Wand2, title: "AI Rewrite", desc: "Turn weak bullet points into strong, professional achievements in one click." },
  { icon: ShieldCheck, title: "ATS Checker", desc: "See exactly which keywords from the job description your resume is missing." },
  { icon: Sparkles, title: "Resume Score", desc: "Get a real-time score with concrete suggestions to improve your resume." },
  { icon: FileDown, title: "One-Click PDF", desc: "Export a polished, print-ready PDF in seconds, no formatting headaches." },
];

export default function Landing() {
  return (
    <div>
      <section className="mx-auto max-w-5xl px-4 pb-16 pt-16 text-center sm:pt-24">
        <span className="mb-4 inline-block rounded-full bg-brand-50 px-4 py-1 text-xs font-semibold text-brand-700 dark:bg-brand-900/40 dark:text-brand-300">
          Built by Franzor
        </span>
        <h1 className="font-display text-4xl font-extrabold leading-tight sm:text-6xl">
          Build a resume that
          <span className="text-brand-600"> gets you hired.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 dark:text-slate-400 sm:text-lg">
          FRANZOR Resume Builder combines beautiful templates with AI writing tools and ATS
          keyword checking, so your resume looks great and actually gets past the filters.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link to="/register" className="btn-primary px-6 py-3 text-base">
            Start building for free <ArrowRight size={18} />
          </Link>
          <Link to="/login" className="btn-secondary px-6 py-3 text-base">
            I already have an account
          </Link>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl grid-cols-1 gap-5 px-4 pb-24 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((f) => (
          <div key={f.title} className="card p-6">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white">
              <f.icon size={20} />
            </div>
            <h3 className="mb-1 font-display text-lg font-semibold">{f.title}</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">{f.desc}</p>
          </div>
        ))}
      </section>

      <section className="border-t border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">Free to start, upgrade when you need it</h2>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="card p-6 text-left">
              <h3 className="font-display text-lg font-semibold">Free</h3>
              <p className="mb-3 text-2xl font-bold">$0</p>
              <ul className="space-y-1 text-sm text-slate-600 dark:text-slate-400">
                <li>1 resume</li>
                <li>2 templates</li>
                <li>Basic PDF export</li>
              </ul>
            </div>
            <div className="card border-brand-600 p-6 text-left ring-2 ring-brand-600">
              <h3 className="font-display text-lg font-semibold text-brand-600">Premium</h3>
              <p className="mb-3 text-2xl font-bold">$9/mo</p>
              <ul className="space-y-1 text-sm text-slate-600 dark:text-slate-400">
                <li>Unlimited resumes</li>
                <li>All templates</li>
                <li>AI rewrite & cover letters</li>
                <li>ATS checker & premium exports</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
