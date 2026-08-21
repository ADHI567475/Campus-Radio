import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Radio,
  Lock,
  Mail,
  AlertCircle,
} from "lucide-react";

import * as authService from "../services/authService";

export default function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");

    if (!email || !password) {
      setError(
        "Enter your admin email and password."
      );
      return;
    }

    try {
      setLoading(true);

      await authService.adminLogin(
        email,
        password
      );

      navigate(
        "/admin",
        { replace: true }
      );
    } catch (err) {
      setError(
        err.message ||
          "Admin login failed."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#080B14] px-6">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-2xl">

        <div className="mb-8 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-violet-600 to-cyan-500">
            <Radio
              className="text-white"
              size={30}
            />
          </div>

          <h1 className="mt-6 text-3xl font-bold text-white">
            Admin Portal
          </h1>

          <p className="mt-2 text-zinc-400">
            Campus Radio Management
          </p>
        </div>

        {error && (
          <div className="mb-5 flex items-center gap-3 rounded-xl bg-red-500/10 p-4 text-sm text-red-400">
            <AlertCircle size={18} />
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          <div>
            <label className="mb-2 block text-sm text-zinc-300">
              Admin Email
            </label>

            <div className="relative">
              <Mail
                size={18}
                className="absolute left-4 top-4 text-zinc-500"
              />

              <input
                type="email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                placeholder="admin@campusradio.com"
                className="w-full rounded-xl border border-white/10 bg-[#111827] py-4 pl-11 pr-4 text-white outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm text-zinc-300">
              Password
            </label>

            <div className="relative">
              <Lock
                size={18}
                className="absolute left-4 top-4 text-zinc-500"
              />

              <input
                type="password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                placeholder="Admin password"
                className="w-full rounded-xl border border-white/10 bg-[#111827] py-4 pl-11 pr-4 text-white outline-none focus:border-violet-400"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 py-4 font-semibold text-white transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading
              ? "Authenticating..."
              : "Secure Admin Login"}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-zinc-500">
          Authorized personnel only.
        </p>
      </div>
    </div>
  );
}