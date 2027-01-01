"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, remember }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Invalid email or password.");
        setLoading(false);
        return;
      }
      router.push("/admin/dashboard");
      router.refresh();
    } catch {
      setError("Network error while signing in.");
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="authentication-form">
      {error && (
        <div className="alert alert-danger py-2 fs-13" role="alert">
          {error}
        </div>
      )}

      <div className="mb-3">
        <label className="form-label" htmlFor="email">
          Email Address
        </label>
        <div className="input-group">
          <span className="input-group-text">
            <i className="icon-dual" data-feather="mail"></i>
          </span>
          <input
            type="email"
            className="form-control"
            id="email"
            placeholder="admin@themissionhospital.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
          />
        </div>
      </div>

      <div className="mb-3">
        <label className="form-label" htmlFor="password">
          Password
        </label>
        <a
          href="#"
          className="float-end text-muted text-unline-dashed ms-1"
        >
          Forgot your password?
        </a>
        <div className="input-group">
          <span className="input-group-text">
            <i className="icon-dual" data-feather="lock"></i>
          </span>
          <input
            type="password"
            className="form-control"
            id="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="current-password"
          />
        </div>
      </div>

      <div className="mb-3">
        <div className="form-check">
          <input
            type="checkbox"
            className="form-check-input"
            id="checkbox-signin"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
          />
          <label className="form-check-label" htmlFor="checkbox-signin">
            Remember me
          </label>
        </div>
      </div>

      <div className="mb-3 text-center d-grid">
        <button className="btn btn-primary" type="submit" disabled={loading}>
          {loading ? (
            <>
              <span
                className="spinner-border spinner-border-sm me-2"
                role="status"
                aria-hidden="true"
              ></span>
              Signing In...
            </>
          ) : (
            "Log In"
          )}
        </button>
      </div>
    </form>
  );
}
