import { create } from "zustand";
import api from "../services/api";

export const emptyResume = {
  title: "Untitled Resume",
  template: "modern",
  accentColor: "#4f46e5",
  font: "Inter",
  personalInfo: {
    fullName: "",
    jobTitle: "",
    email: "",
    phone: "",
    location: "",
    website: "",
    summary: "",
    photoUrl: "",
  },
  socialLinks: [],
  experience: [],
  education: [],
  projects: [],
  skills: [],
  languages: [],
  certificates: [],
  awards: [],
  interests: [],
  references: [],
};

const useResumeStore = create((set, get) => ({
  resumes: [],
  current: null,
  loading: false,
  error: null,
  saving: false,

  fetchResumes: async () => {
    set({ loading: true });
    try {
      const { data } = await api.get("/resumes");
      set({ resumes: data.resumes, loading: false });
    } catch (err) {
      set({ error: err.response?.data?.message, loading: false });
    }
  },

  fetchResume: async (id) => {
    set({ loading: true });
    try {
      const { data } = await api.get(`/resumes/${id}`);
      set({ current: data.resume, loading: false });
      return data.resume;
    } catch (err) {
      set({ error: err.response?.data?.message, loading: false });
      return null;
    }
  },

  createResume: async (payload = {}) => {
    const { data } = await api.post("/resumes", { ...emptyResume, ...payload });
    set((s) => ({ resumes: [data.resume, ...s.resumes], current: data.resume }));
    return data.resume;
  },

  updateLocal: (patch) => {
    set((s) => ({ current: { ...s.current, ...patch } }));
  },

  saveResume: async () => {
    const { current } = get();
    if (!current?._id) return;
    set({ saving: true });
    try {
      const { data } = await api.put(`/resumes/${current._id}`, current);
      set({ current: data.resume, saving: false });
    } catch (err) {
      set({ error: err.response?.data?.message, saving: false });
    }
  },

  deleteResume: async (id) => {
    await api.delete(`/resumes/${id}`);
    set((s) => ({ resumes: s.resumes.filter((r) => r._id !== id) }));
  },

  duplicateResume: async (id) => {
    const { data } = await api.post(`/resumes/${id}/duplicate`);
    set((s) => ({ resumes: [data.resume, ...s.resumes] }));
    return data.resume;
  },
}));

export default useResumeStore;
