import React, { useState } from "react";
import { Lock, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import {
  AuthBrandLink,
  AuthInput,
  AuthPageFrame,
} from "../components/common/AuthExperience";
import Seo from "../components/common/Seo";

export default function LoginPage() {
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [error, setError] = useState("");

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("Login failed because you entered the wrong information.");
  };

  return (
    <AuthPageFrame variant="login">
      <Seo path="/login" />
      <div className="mx-auto w-full max-w-[460px] rounded-xl border border-white/10 bg-[#111111] p-8 shadow-[0_24px_80px_rgba(0,0,0,.35)] sm:p-10">
        <div className="mb-8">
          <AuthBrandLink />
          <h1 className="mt-8 text-3xl font-bold text-white">Welcome back</h1>
          <p className="mt-2 text-sm text-slate-400">Sign in with your Websumes account.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5" data-testid="login-form">
          <AuthInput
            id="login-username"
            name="username"
            label="Email or username"
            icon={Mail}
            type="text"
            autoComplete="username"
            value={formData.username}
            onChange={handleInputChange}
            required
            data-testid="login-username"
          />
          <AuthInput
            id="login-password"
            name="password"
            label="Password"
            icon={Lock}
            type="password"
            autoComplete="current-password"
            value={formData.password}
            onChange={handleInputChange}
            required
            data-testid="login-password"
          />

          {error && (
            <div
              className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200"
              data-testid="login-error"
              role="alert"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            className="h-[52px] w-full rounded-lg bg-[#087cc0] text-sm font-bold text-white transition hover:bg-[#0b8bd6] focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111111]"
            data-testid="login-submit"
          >
            Sign in
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-400">
          Need an account?{" "}
          <Link to="/signup" className="font-semibold text-sky-400 hover:text-sky-300">
            Create one
          </Link>
        </p>
      </div>
    </AuthPageFrame>
  );
}
