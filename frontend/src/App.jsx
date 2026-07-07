import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Builder from "./pages/Builder";
import PublicResume from "./pages/PublicResume";

export default function App() {
  const [dark, setDark] = useState(() => localStorage.getItem("franzor_theme") === "dark");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("franzor_theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <div className="min-h-screen">
      <Routes>
        <Route path="/r/:slug" element={<PublicResume />} />
        <Route
          path="*"
          element={
            <>
              <Navbar dark={dark} toggleDark={() => setDark(!dark)} />
              <Routes>
                <Route path="/" element={<Landing />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route
                  path="/dashboard"
                  element={
                    <ProtectedRoute>
                      <Dashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/builder/:id"
                  element={
                    <ProtectedRoute>
                      <Builder />
                    </ProtectedRoute>
                  }
                />
                <Route path="*" element={<Landing />} />
              </Routes>
            </>
          }
        />
      </Routes>
    </div>
  );
}
