import ModernTemplate from "./ModernTemplate";
import ProfessionalTemplate from "./ProfessionalTemplate";
import CreativeTemplate from "./CreativeTemplate";
import MinimalTemplate from "./MinimalTemplate";

export const TEMPLATES = {
  modern: { name: "Modern", component: ModernTemplate, defaultColor: "#4f46e5" },
  professional: { name: "Professional", component: ProfessionalTemplate, defaultColor: "#1e293b" },
  creative: { name: "Creative", component: CreativeTemplate, defaultColor: "#ec4899" },
  minimal: { name: "Minimal", component: MinimalTemplate, defaultColor: "#0f172a" },
};

export const getTemplate = (key) => TEMPLATES[key] || TEMPLATES.modern;
