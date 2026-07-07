import { useEffect, useState, useCallback, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  User, Briefcase, GraduationCap, FolderKanban, Sparkles as SkillIcon,
  Languages as LangIcon, Award, Trophy, Heart, Link2, Users, Palette,
  Gauge, ShieldCheck, Mail, Share2, Save, ChevronLeft, Eye, X,
} from "lucide-react";
import useResumeStore from "../store/resumeStore";
import PersonalInfoSection from "../components/sections/PersonalInfoSection";
import ExperienceSection from "../components/sections/ExperienceSection";
import EducationSection from "../components/sections/EducationSection";
import ProjectsSection from "../components/sections/ProjectsSection";
import LeveledListSection from "../components/sections/LeveledListSection";
import TagInput from "../components/sections/TagInput";
import { CertificatesSection, AwardsSection, ReferencesSection, SocialLinksSection } from "../components/sections/MiscSections";
import DesignPanel from "../components/DesignPanel";
import ScorePanel from "../components/ScorePanel";
import AtsPanel from "../components/AtsPanel";
import CoverLetterPanel from "../components/CoverLetterPanel";
import SharePanel from "../components/SharePanel";
import ResumePreview from "../components/ResumePreview";

const TABS = [
  { key: "personalInfo", label: "Personal Info", icon: User, type: "content" },
  { key: "experience", label: "Experience", icon: Briefcase, type: "content" },
  { key: "education", label: "Education", icon: GraduationCap, type: "content" },
  { key: "projects", label: "Projects", icon: FolderKanban, type: "content" },
  { key: "skills", label: "Skills", icon: SkillIcon, type: "content" },
  { key: "languages", label: "Languages", icon: LangIcon, type: "content" },
  { key: "certificates", label: "Certificates", icon: Award, type: "content" },
  { key: "awards", label: "Awards", icon: Trophy, type: "content" },
  { key: "interests", label: "Interests", icon: Heart, type: "content" },
  { key: "socialLinks", label: "Social Links", icon: Link2, type: "content" },
  { key: "references", label: "References", icon: Users, type: "content" },
  { key: "design", label: "Design", icon: Palette, type: "tool" },
  { key: "score", label: "Resume Score", icon: Gauge, type: "tool" },
  { key: "ats", label: "ATS Checker", icon: ShieldCheck, type: "tool" },
  { key: "coverLetter", label: "Cover Letter", icon: Mail, type: "tool" },
  { key: "share", label: "Share", icon: Share2, type: "tool" },
];

export default function Builder() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { current, fetchResume, updateLocal, saveResume, saving } = useResumeStore();
  const [activeTab, setActiveTab] = useState("personalInfo");
  const [mobilePreview, setMobilePreview] = useState(false);
  const saveTimeout = useRef(null);

  useEffect(() => {
    fetchResume(id);
  }, [id]);

  const scheduleSave = useCallback(() => {
    if (saveTimeout.current) clearTimeout(saveTimeout.current);
    saveTimeout.current = setTimeout(() => saveResume(), 900);
  }, [saveResume]);

  const patch = (field, value) => {
    updateLocal({ [field]: value });
    scheduleSave();
  };

  const patchMultiple = (obj) => {
    updateLocal(obj);
    scheduleSave();
  };

  if (!current) {
    return <div className="mx-auto max-w-6xl px-4 py-12 text-center text-slate-500">Loading resume...</div>;
  }

  const activeMeta = TABS.find((t) => t.key === activeTab);

  const renderContent = () => {
    switch (activeTab) {
      case "personalInfo":
        return <PersonalInfoSection data={current.personalInfo} onChange={(v) => patch("personalInfo", v)} />;
      case "experience":
        return <ExperienceSection items={current.experience} onChange={(v) => patch("experience", v)} />;
      case "education":
        return <EducationSection items={current.education} onChange={(v) => patch("education", v)} />;
      case "projects":
        return <ProjectsSection items={current.projects} onChange={(v) => patch("projects", v)} />;
      case "skills":
        return (
          <LeveledListSection
            items={current.skills}
            onChange={(v) => patch("skills", v)}
            levels={["Beginner", "Intermediate", "Advanced", "Expert"]}
            placeholder="e.g. React, Node.js"
            addLabel="Add Skill"
          />
        );
      case "languages":
        return (
          <LeveledListSection
            items={current.languages}
            onChange={(v) => patch("languages", v)}
            levels={["Basic", "Conversational", "Fluent", "Native"]}
            placeholder="e.g. English"
            addLabel="Add Language"
          />
        );
      case "certificates":
        return <CertificatesSection items={current.certificates} onChange={(v) => patch("certificates", v)} />;
      case "awards":
        return <AwardsSection items={current.awards} onChange={(v) => patch("awards", v)} />;
      case "interests":
        return <TagInput items={current.interests} onChange={(v) => patch("interests", v)} placeholder="e.g. Open source, chess, photography" />;
      case "socialLinks":
        return <SocialLinksSection items={current.socialLinks} onChange={(v) => patch("socialLinks", v)} />;
      case "references":
        return <ReferencesSection items={current.references} onChange={(v) => patch("references", v)} />;
      case "design":
        return <DesignPanel resume={current} onChange={patchMultiple} />;
      case "score":
        return <ScorePanel resumeId={current._id} />;
      case "ats":
        return <AtsPanel resumeId={current._id} />;
      case "coverLetter":
        return <CoverLetterPanel resumeId={current._id} />;
      case "share":
        return <SharePanel resume={current} onUpdate={(r) => updateLocal(r)} />;
      default:
        return null;
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <button onClick={() => navigate("/dashboard")} className="btn-ghost">
          <ChevronLeft size={16} /> Dashboard
        </button>
        <div className="flex items-center gap-3">
          <input
            className="input max-w-[200px] font-semibold sm:max-w-xs"
            value={current.title}
            onChange={(e) => patch("title", e.target.value)}
          />
          <span className="hidden text-xs text-slate-400 sm:inline">{saving ? "Saving..." : "Saved"}</span>
          <button onClick={saveResume} className="btn-secondary">
            <Save size={16} /> Save
          </button>
          <button onClick={() => setMobilePreview(true)} className="btn-primary lg:hidden">
            <Eye size={16} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[220px_1fr_1fr]">
        {/* Sidebar tabs */}
        <nav className="card flex gap-1 overflow-x-auto p-2 lg:flex-col lg:overflow-visible">
          {TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => setActiveTab(t.key)}
              className={`flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium transition lg:w-full ${
                activeTab === t.key
                  ? "bg-brand-600 text-white"
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              }`}
            >
              <t.icon size={15} /> <span className="whitespace-nowrap">{t.label}</span>
            </button>
          ))}
        </nav>

        {/* Form panel */}
        <div className="card p-5">
          <h2 className="mb-4 font-display text-lg font-semibold">{activeMeta.label}</h2>
          {renderContent()}
        </div>

        {/* Live preview - desktop */}
        <div className="hidden lg:block">
          <div className="sticky top-20">
            <ResumePreview resume={current} resumeId={current._id} />
          </div>
        </div>
      </div>

      {/* Mobile preview modal */}
      {mobilePreview && (
        <div className="fixed inset-0 z-50 overflow-auto bg-black/50 p-4 lg:hidden">
          <div className="mx-auto max-w-lg">
            <button onClick={() => setMobilePreview(false)} className="btn-secondary mb-3 w-full">
              <X size={16} /> Close Preview
            </button>
            <ResumePreview resume={current} resumeId={current._id} />
          </div>
        </div>
      )}
    </div>
  );
}
