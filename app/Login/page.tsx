"use client";

/*
 * Name:        Jon Ibarlin
 * Date:        2026-12-03
 * Program:     Sign-in and account registration page for IMR portal.
 * Description: This page allows staff and customers to sign in or create an
 *              account using Supabase email/password authentication. Inputs are
 *              email, password, and mode toggle (Sign In vs Sign Up). Processing
 *              calls AuthContext methods and validates errors. Output is
 *              authenticated session creation and redirect to the home catalogue.
 */

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const { signIn, signUp } = useAuth();
  const router = useRouter();

  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Major Section: Form Submission Handler
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    const err = isSignUp
      ? await signUp(email.trim(), password)
      : await signIn(email.trim(), password);

    setSubmitting(false);

    if (err) {
      setErrorMsg(err);
      return;
    }

    router.push("/");
  };

  return (
    <div style={{ maxWidth: "420px", margin: "2rem auto" }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">
            {isSignUp ? "Create an account" : "Sign in to IMR"}
          </h1>
          <p className="page-subtitle">
            {isSignUp
              ? "Register as a standard user to browse the catalogue"
              : "Admins can add, edit, and remove movies"}
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="movie-card"
        style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
      >
        {errorMsg && (
          <p style={{ color: "#dc2626", fontSize: "0.9rem", margin: 0 }}>
            {errorMsg}
          </p>
        )}

        <label style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
          <span>Email</span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            style={{
              padding: "0.6rem",
              borderRadius: "6px",
              border: "1px solid #cbd5e1",
            }}
          />
        </label>

        <label style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
          <span>Password</span>
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Minimum 6 characters"
            style={{
              padding: "0.6rem",
              borderRadius: "6px",
              border: "1px solid #cbd5e1",
            }}
          />
        </label>

        <button
          type="submit"
          disabled={submitting}
          className="btn btn--primary"
          style={{ width: "100%", marginTop: "0.5rem" }}
        >
          {submitting
            ? "Please wait..."
            : isSignUp
              ? "Sign Up"
              : "Sign In"}
        </button>

        <button
          type="button"
          onClick={() => {
            setIsSignUp(!isSignUp);
            setErrorMsg(null);
          }}
          className="btn btn--secondary"
          style={{ width: "100%" }}
        >
          {isSignUp
            ? "Already have an account? Sign In"
            : "Need an account? Sign Up"}
        </button>
      </form>
    </div>
  );
}