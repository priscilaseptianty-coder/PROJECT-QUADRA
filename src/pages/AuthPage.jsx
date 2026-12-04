import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAtelier } from "../context/AtelierContext.jsx";

export default function AuthPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const isAdminLogin = searchParams.get("role") === "admin";
  const { loginUser } = useAtelier();
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: isAdminLogin ? "admin" : "customer",
  });

  useEffect(() => {
    if (isAdminLogin) {
      setMode("login");
      setForm((prev) => ({ ...prev, role: "admin" }));
    }
  }, [isAdminLogin]);

  function handleSubmit(e) {
    e.preventDefault();
    loginUser({
      email: form.email,
      name: form.name || form.email.split("@")[0],
      role: isAdminLogin ? "admin" : form.role,
    });
    navigate("/dashboard");
  }

  return (
    <main className="paper-texture min-h-[80vh] flex items-center justify-center px-6 py-16">
      <div className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-8 max-w-md w-full space-y-6">
        <div className="text-center">
          <span className="text-xs uppercase tracking-[0.2em] text-[#B85E40] font-semibold">
            {isAdminLogin ? "ATELIER PROPERTY · ADMIN" : "ATELIER PROPERTY"}
          </span>
          <h1 className="font-serif text-4xl text-[#2B2623] mt-1">
            {isAdminLogin
              ? "Admin Login"
              : mode === "login"
                ? "Welcome Back"
                : "Create Account"}
          </h1>
          {isAdminLogin && (
            <p className="text-sm text-[#77736F] mt-2">
              Sign in with your admin email and password.
            </p>
          )}
        </div>

        {!isAdminLogin && (
          <div className="grid grid-cols-2 p-1 rounded-full bg-[#F3F0E7] border border-[#D6C7B0]">
            <button
              type="button"
              onClick={() => setMode("login")}
              className={`py-2 rounded-full text-xs font-semibold cursor-pointer ${
                mode === "login"
                  ? "bg-[#33394C] text-[#F3F0E7]"
                  : "text-[#77736F]"
              }`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => setMode("register")}
              className={`py-2 rounded-full text-xs font-semibold cursor-pointer ${
                mode === "register"
                  ? "bg-[#33394C] text-[#F3F0E7]"
                  : "text-[#77736F]"
              }`}
            >
              Register
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isAdminLogin && mode === "register" && (
            <input
              type="text"
              required
              placeholder="Full Name"
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              className="w-full px-4 py-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
            />
          )}
          <input
            type="email"
            required
            placeholder="Email Address"
            value={form.email}
            onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
            className="w-full px-4 py-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
          />
          <input
            type="password"
            required
            placeholder="Password"
            value={form.password}
            onChange={(e) =>
              setForm((p) => ({ ...p, password: e.target.value }))
            }
            className="w-full px-4 py-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
          />
          {!isAdminLogin && (
            <select
              value={form.role}
              onChange={(e) => setForm((p) => ({ ...p, role: e.target.value }))}
              className="w-full px-4 py-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
            >
              <option value="customer">Customer</option>
              <option value="owner">Property Owner</option>
              <option value="contractor">Contractor / Worker</option>
              <option value="admin">Admin</option>
            </select>
          )}
          <button
            type="submit"
            className="w-full py-3.5 rounded-full bg-[#33394C] text-[#F3F0E7] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#B85E40] transition cursor-pointer"
          >
            {isAdminLogin
              ? "Sign In as Admin"
              : mode === "login"
                ? "Sign In"
                : "Register & Continue"}
          </button>
        </form>
      </div>
    </main>
  );
}
