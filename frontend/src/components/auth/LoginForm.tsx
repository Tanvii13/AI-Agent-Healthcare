"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import {
  Flower2,
  UserRound,
  Stethoscope,
  HeartHandshake,
  ShieldCheck,
  Eye,
  EyeOff,
  Mail,
  LockKeyhole,
  ArrowUpRight,
  ArrowRight
} from "lucide-react";
import { motion } from "motion/react";

const roles = [
  { name: "Patient", icon: UserRound },
  { name: "Doctor", icon: Stethoscope },
  { name: "Caregiver", icon: HeartHandshake },
  { name: "Admin", icon: ShieldCheck }
] as const;

export default function LoginForm() {
  const [role, setRole] = useState<string>("Patient");
  const [showPassword, setShowPassword] = useState(false);
  const [mode, setMode] = useState<"login" | "register" | "reset">("login");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Authentication is not connected yet. This is a development preview.");
  }

  return (
    <main className="auth-page">
      <div className="aurora-background" aria-hidden="true">
        <div className="aurora aurora-one" />
        <div className="aurora aurora-two" />
        <div className="aurora aurora-three" />
        <div className="aurora aurora-four" />
        <div className="background-grid" />
      </div>

      <header className="auth-header">
        <div className="brand">
          <Flower2 size={32} strokeWidth={1.5} />
          <span>PHLOX</span>
        </div>

        <span className="prototype-label">
          <span className="status-dot" />
          Research prototype
        </span>
      </header>

      <section className="auth-layout">
        <motion.div
          className="auth-intro"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="intro-tag">
            <span className="status-dot" />
            THE FUTURE OF PERSONAL HEALTH
          </div>

          <h1>
            Your health.
            <br />
            Your story.
            <br />
            <span>Connected.</span>
          </h1>

          <p>
            Understand your medical reports, explore your
            health history and access intelligent,
            evidence-backed healthcare information.
          </p>

          <div className="intro-footer">
            <ShieldCheck size={20} />
            Designed with privacy and safety in mind.
          </div>
        </motion.div>

        <motion.div
          className="glass-card"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
        >
          <div className="card-heading">
            <span className="eyebrow">YOUR HEALTH SPACE</span>
            <h2>
              {mode === "login"
                ? "Welcome back."
                : mode === "register"
                ? "Create an account."
                : "Reset password."}
            </h2>

            <p>
              {mode === "login"
                ? "Sign in to continue your health journey."
                : mode === "register"
                ? "Begin your connected healthcare journey."
                : "Enter your registered email address."}
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            {mode !== "reset" && (
              <div className="role-section">
                <label>Select your role</label>
                <div className="role-grid">
                  {roles
                    .filter((item) =>
                      mode !== "register" || item.name !== "Admin"
                    )
                    .map(({ name, icon: Icon }) => (
                      <button
                        type="button"
                        key={name}
                        aria-pressed={role === name}
                        className={`role-button ${role === name ? "active" : ""}`}
                        onClick={() => {
                          setRole(name);
                          setMessage("");
                        }}
                      >
                        <Icon size={19} strokeWidth={1.7} />
                        <span>{name}</span>
                      </button>
                    ))}
                </div>
              </div>
            )}

            {mode === "register" && (
              <div className="form-field">
                <label htmlFor="fullName">Full name</label>
                <div className="glass-input">
                  <UserRound size={18} />
                  <input
                    id="fullName"
                    placeholder="Enter your full name"
                    autoComplete="name"
                    required
                  />
                </div>
              </div>
            )}

            <div className="form-field">
              <label htmlFor="email">Email address</label>
              <div className="glass-input">
                <Mail size={18} />
                <input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            {mode !== "reset" && (
              <div className="form-field">
                <label htmlFor="password">Password</label>
                <div className="glass-input">
                  <LockKeyhole size={18} />
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    autoComplete={mode === "register"
                      ? "new-password"
                      : "current-password"}
                    minLength={mode === "register" ? 8 : 1}
                    required
                  />
                  <button
                    type="button"
                    className="icon-button"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
            )}

            {mode === "login" && (
              <div className="form-options">
                <label className="remember-me">
                  <input type="checkbox" />
                  Remember me
                </label>

                <button
                  type="button"
                  className="text-button"
                  onClick={() => {
                    setMode("reset");
                    setMessage("");
                  }}
                >
                  Forgot password?
                </button>
              </div>
            )}

            {role === "Doctor" && mode === "register" && (
              <p className="role-notice">
                Doctor accounts require professional verification.
              </p>
            )}

            <button type="submit" className="submit-button">
              <span>
                {mode === "login"
                  ? `Sign in as ${role}`
                  : mode === "register"
                  ? "Create account"
                  : "Send reset link"}
              </span>
              <ArrowRight size={19} />
            </button>

            {message && (
              <p className="form-message" role="status">{message}</p>
            )}
          </form>

          <div className="auth-divider" />

          <div className="auth-switch">
            {mode === "login" ? (
              role === "Admin" ? (
                <p>Authorized administrators only.</p>
              ) : (
                <>
                  <span>New to PHLOX?</span>
                  <button
                    className="text-button"
                    onClick={() => {
                      setMode("register");
                      setMessage("");
                    }}
                  >
                    Create an account <ArrowUpRight size={14} />
                  </button>
                </>
              )
            ) : (
              <button
                className="text-button"
                onClick={() => {
                  setMode("login");
                  setMessage("");
                }}
              >
                Back to sign in
              </button>
            )}
          </div>
        </motion.div>
      </section>

      <footer className="auth-footer">
        <span>2026 PHLOX</span>
        <span>Healthcare, connected.</span>
        <span>AI-assisted healthcare research</span>
      </footer>
    </main>
  );
}
