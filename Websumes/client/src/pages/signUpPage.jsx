import React, { useState } from "react";
import { Lock, Mail, User } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import {
  AuthBrandLink,
  AuthInput,
  AuthPageFrame,
  passwordStrength,
} from "../components/common/AuthExperience";
import Seo from "../components/common/Seo";

export default function SignUpPage() {
  const location = useLocation();
  const [formData, setFormData] = useState({
    username: "",
    first_name: "",
    last_name: "",
    email: location.state?.email || "",
    password: "",
    repeat_password: "",
  });
  const [hasAcceptedPolicies, setHasAcceptedPolicies] = useState(false);
  const [error, setError] = useState("");
  const strength = passwordStrength(formData.password);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (formData.password !== formData.repeat_password) {
      setError("Passwords do not match");
      return;
    }

    if (!hasAcceptedPolicies) {
      setError("Please review and accept the Terms of Service and Privacy Policy.");
      return;
    }

    setError("Signup failed because you entered invalid information.");
  };

  return (
    <AuthPageFrame variant="signup">
      <Seo path="/signup" />
      <div className="mx-auto w-full max-w-[520px] rounded-xl border border-white/10 bg-[#111111] p-8 shadow-[0_24px_80px_rgba(0,0,0,.35)] sm:p-10">
        <div className="mb-8">
          <AuthBrandLink />
          <h1 className="mt-8 text-3xl font-bold text-white">Create your account</h1>
          <p className="mt-2 text-sm text-slate-400">Start building clearer career materials with Websumes.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5" data-testid="signup-form">
          <AuthInput
            id="signup-username"
            name="username"
            label="Username"
            icon={User}
            type="text"
            autoComplete="username"
            value={formData.username}
            onChange={handleInputChange}
            required
            data-testid="signup-username"
          />

          <div className="grid gap-5 sm:grid-cols-2">
            <AuthInput
              id="signup-first-name"
              name="first_name"
              label="First name"
              icon={User}
              type="text"
              autoComplete="given-name"
              value={formData.first_name}
              onChange={handleInputChange}
              required
              data-testid="signup-first-name"
            />
            <AuthInput
              id="signup-last-name"
              name="last_name"
              label="Last name"
              icon={User}
              type="text"
              autoComplete="family-name"
              value={formData.last_name}
              onChange={handleInputChange}
              required
              data-testid="signup-last-name"
            />
          </div>

          <AuthInput
            id="signup-email"
            name="email"
            label="Email"
            icon={Mail}
            type="email"
            autoComplete="email"
            value={formData.email}
            onChange={handleInputChange}
            required
            data-testid="signup-email"
          />
          <AuthInput
            id="signup-password"
            name="password"
            label="Password"
            icon={Lock}
            type="password"
            autoComplete="new-password"
            value={formData.password}
            onChange={handleInputChange}
            minLength={6}
            required
            data-testid="signup-password"
          />

          {formData.password && (
            <div className="space-y-2">
              <div className="grid grid-cols-4 gap-1">
                {[0, 1, 2, 3].map((index) => (
                  <span
                    key={index}
                    className={`h-1 rounded-full ${index < strength.segments ? strength.color : "bg-white/10"}`}
                  />
                ))}
              </div>
              <p className="text-xs text-slate-400">{strength.label}</p>
            </div>
          )}

          <AuthInput
            id="signup-repeat-password"
            name="repeat_password"
            label="Confirm password"
            icon={Lock}
            type="password"
            autoComplete="new-password"
            value={formData.repeat_password}
            onChange={handleInputChange}
            minLength={6}
            required
            data-testid="signup-repeat-password"
          />

          <label className="flex items-start gap-3 rounded-lg border border-white/10 bg-white/[0.03] p-4 text-sm leading-6 text-slate-300">
            <input
              type="checkbox"
              checked={hasAcceptedPolicies}
              onChange={(event) => {
                setHasAcceptedPolicies(event.target.checked);
                setError("");
              }}
              className="mt-1 h-4 w-4 rounded border-white/20 bg-[#191919] text-sky-500 focus:ring-sky-500"
              data-testid="signup-accept-policies"
            />
            <span>
              I have read and agree to the{" "}
              <Link to="/terms" className="font-semibold text-sky-400 hover:text-sky-300">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link to="/privacy" className="font-semibold text-sky-400 hover:text-sky-300">
                Privacy Policy
              </Link>
              .
            </span>
          </label>

          {error && (
            <div
              className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200"
              data-testid="signup-error"
              role="alert"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            className="h-[52px] w-full rounded-lg bg-[#087cc0] text-sm font-bold text-white transition hover:bg-[#0b8bd6] focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111111]"
            data-testid="signup-submit"
          >
            Create account
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-400">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-sky-400 hover:text-sky-300">
            Sign in
          </Link>
        </p>
      </div>
    </AuthPageFrame>
  );
}
