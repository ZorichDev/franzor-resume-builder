import { create } from "zustand";
import api from "../services/api";

const useAuthStore = create((set, get) => ({
  user: JSON.parse(localStorage.getItem("franzor_user") || "null"),
  loading: false,
  error: null,

  login: async (email, password) => {
    set({ loading: true, error: null });
    try {
      const { data } = await api.post("/auth/login", { email, password });
      localStorage.setItem("franzor_token", data.token);
      localStorage.setItem("franzor_user", JSON.stringify(data.user));
      set({ user: data.user, loading: false });
      return true;
    } catch (err) {
      set({ error: err.response?.data?.message || "Login failed", loading: false });
      return false;
    }
  },

  register: async (name, email, password) => {
    set({ loading: true, error: null });
    try {
      const { data } = await api.post("/auth/register", { name, email, password });
      localStorage.setItem("franzor_token", data.token);
      localStorage.setItem("franzor_user", JSON.stringify(data.user));
      set({ user: data.user, loading: false });
      return true;
    } catch (err) {
      set({ error: err.response?.data?.message || "Registration failed", loading: false });
      return false;
    }
  },

  logout: () => {
    localStorage.removeItem("franzor_token");
    localStorage.removeItem("franzor_user");
    set({ user: null });
  },
}));

export default useAuthStore;
