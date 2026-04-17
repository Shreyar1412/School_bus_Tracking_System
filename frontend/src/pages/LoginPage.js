import React, { useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";
console.log("Login Component RELOADED");
export default function LoginPage() {

  const navigate = useNavigate();

  const [parent, setParent] = useState({ email: "", password: "" });
  const [admin, setAdmin] = useState({ email: "", password: "" });
  const [driver, setDriver] = useState({ email: "", password: "" });

  const [loadingRole, setLoadingRole] = useState(null);
  const [error, setError] = useState("");

  const handleChange = (role, field, value) => {
    setError("");
    if (role === "parent") setParent((p) => ({ ...p, [field]: value }));
    if (role === "admin") setAdmin((p) => ({ ...p, [field]: value }));
    if (role === "driver") setDriver((p) => ({ ...p, [field]: value }));
  };

  const handleLogin = async (role) => {
    setError("");
    setLoadingRole(role);
    try {
      let url;
      let body;

      if (role === "parent") {
        url = "/auth/parent/login";
        body = { email: parent.email, password: parent.password };
      } else if (role === "admin") {
        url = "/auth/admin/login";
        body = { email: admin.email, password: admin.password };
      } else {
        url = "/auth/driver/login";
        body = { email: driver.email, password: driver.password };
      }

      const res = await api.post(url, body);

      if (res.data && res.data.token) {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("role", res.data.role || role);

        if ((res.data.role || role) === "parent") navigate("/parent/dashboard");
        else if ((res.data.role || role) === "driver") navigate("/driver/dashboard");
        else if ((res.data.role || role) === "admin") navigate("/admin/dashboard");
        else navigate("/");
      } else {
        setError("Unexpected server response.");
      }
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        err.message ||
        "Login failed";
      setError(msg);
    } finally {
      setLoadingRole(null);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center relative neon-bg"

    >
      {/* MOVING ANIMATION BACKGROUND LAYER */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/10 animate-pulse"></div>
      <div className="relative z-10 w-[90%] max-w-7xl p-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* ------------ PARENT CARD ------------ */}
          <div className="bg-black/20 backdrop-blur-xl border border-cyan-300/40 rounded-3xl p-10 shadow-[0_0_35px_rgba(0,255,255,0.35)] hover:shadow-[0_0_55px_rgba(0,255,255,0.55)] transition-all">
            <div className="flex justify-center mb-6">
              <svg width="65" height="65" fill="#00F5FF" viewBox="0 0 24 24">
                <path d="M12 4a2 2 0 110-4 2 2 0 010 4zM5 10a3 3 0 100-6 3 3 0 000 6zm14 0a3 3 0 100-6 3 3 0 000 6zM5 10c-2.2 0-4 1.8-4 4v4h4v-4h2v4h4v-4c0-2.2-1.8-4-4-4H5zm14 0c-2.2 0-4 1.8-4 4v4h4v-4h2v4h4v-4c0-2.2-1.8-4-4-4h-2z" />
              </svg>
            </div>

            <h2 className="text-cyan-100 text-2xl font-bold text-center tracking-wider mb-6">
              PARENT LOGIN
            </h2>

            <input
              type="text"
              placeholder="Username"
              value={parent.email}
              onChange={(e) => handleChange("parent", "email", e.target.value)}
              className="w-full p-3 rounded-xl bg-black/30 text-white placeholder-gray-300 border border-cyan-300/20 mb-4"
            />

            <input
              type="password"
              placeholder="Password"
              value={parent.password}
              onChange={(e) => handleChange("parent", "password", e.target.value)}
              className="w-full p-3 rounded-xl bg-black/30 text-white placeholder-gray-300 border border-cyan-300/20 mb-6"
            />

            <button
              onClick={() => handleLogin("parent")}
              disabled={loadingRole === "parent"}
              className="w-full bg-cyan-400 hover:bg-cyan-500 text-black py-3 rounded-full font-bold shadow-[0_0_25px_rgba(0,255,255,0.6)] disabled:opacity-50"
            >
              {loadingRole === "parent" ? "Logging in..." : "LOGIN"}
            </button>
          </div>

          {/* ------------ ADMIN CARD ------------ */}
          <div className="bg-black/20 backdrop-blur-xl border border-cyan-300/40 rounded-3xl p-10 shadow-[0_0_35px_rgba(0,255,255,0.35)] hover:shadow-[0_0_55px_rgba(0,255,255,0.55)] transition-all">
            <div className="flex justify-center mb-6">
              <svg width="65" height="65" fill="#00F5FF" viewBox="0 0 24 24">
                <path d="M12 1a5 5 0 015 5v1h1a5 5 0 110 10h-1v1a5 5 0 11-10 0v-1H6a5 5 0 110-10h1V6a5 5 0 015-5z" />
              </svg>
            </div>

            <h2 className="text-cyan-100 text-2xl font-bold text-center tracking-wider mb-6">
              ADMIN LOGIN
            </h2>

            <input
              type="text"
              placeholder="Username"
              value={admin.email}
              onChange={(e) => handleChange("admin", "email", e.target.value)}
              className="w-full p-3 rounded-xl bg-black/30 text-white placeholder-gray-300 border border-cyan-300/20 mb-4"
            />

            <input
              type="password"
              placeholder="Password"
              value={admin.password}
              onChange={(e) => handleChange("admin", "password", e.target.value)}
              className="w-full p-3 rounded-xl bg-black/30 text-white placeholder-gray-300 border border-cyan-300/20 mb-6"
            />

            <button
              onClick={() => handleLogin("admin")}
              disabled={loadingRole === "admin"}
              className="w-full bg-cyan-400 hover:bg-cyan-500 text-black py-3 rounded-full font-bold shadow-[0_0_25px_rgba(0,255,255,0.6)] disabled:opacity-50"
            >
              {loadingRole === "admin" ? "Logging in..." : "LOGIN"}
            </button>
          </div>

          {/* ------------ DRIVER CARD ------------ */}
          <div className="bg-black/20 backdrop-blur-xl border border-cyan-300/40 rounded-3xl p-10 shadow-[0_0_35px_rgba(0,255,255,0.35)] hover:shadow-[0_0_55px_rgba(0,255,255,0.55)] transition-all">
            <div className="flex justify-center mb-6">
              <svg width="65" height="65" fill="#00F5FF" viewBox="0 0 24 24">
                <path d="M12 2l9 4v6c0 5-4 10-9 10S3 17 3 12V6l9-4zm0 2.2L6 7v5c0 4 3 8 6 8s6-4 6-8V7l-6-2.8z" />
              </svg>
            </div>

            <h2 className="text-cyan-100 text-2xl font-bold text-center tracking-wider mb-6">
              DRIVER LOGIN
            </h2>

            <input
              type="text"
              placeholder="Username"
              value={driver.email}
              onChange={(e) => handleChange("driver", "email", e.target.value)}
              className="w-full p-3 rounded-xl bg-black/30 text-white placeholder-gray-300 border border-cyan-300/20 mb-4"
            />

            <input
              type="password"
              placeholder="Password"
              value={driver.password}
              onChange={(e) => handleChange("driver", "password", e.target.value)}
              className="w-full p-3 rounded-xl bg-black/30 text-white placeholder-gray-300 border border-cyan-300/20 mb-6"
            />

            <button
              onClick={() => handleLogin("driver")}
              disabled={loadingRole === "driver"}
              className="w-full bg-cyan-400 hover:bg-cyan-500 text-black py-3 rounded-full font-bold shadow-[0_0_25px_rgba(0,255,255,0.6)] disabled:opacity-50"
            >
              {loadingRole === "driver" ? "Logging in..." : "LOGIN"}
            </button>
          </div>
        </div>

        {error && (
          <div className="text-center text-red-300 font-semibold mt-8">
            {error}
          </div>
        )}

        <p className="text-center text-cyan-100 mt-12 tracking-[0.3em] text-lg">
          SECURE & RELIABLE TRACKING
        </p>

        <div className="flex justify-center mt-8">
          <div className="flex items-center gap-3 text-cyan-100">
            <svg width="45" height="45" fill="#00F5FF" viewBox="0 0 24 24">
              <path d="M3 7l9-5 9 5v6c0 5-4 10-9 10S3 18 3 13V7z" />
            </svg>
            <h3 className="text-2xl font-bold tracking-widest">
              EDU TRACK
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
}
