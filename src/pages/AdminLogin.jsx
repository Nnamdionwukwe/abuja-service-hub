import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import SEO from "../components/SEO";
import styles from "./AdminLogin.module.css";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const { error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    setLoading(false);
    if (authError) {
      setError("Invalid email or password.");
      return;
    }
    navigate("/admin", { replace: true });
  };

  return (
    <>
      <SEO
        title="Admin Login"
        description="Admin login for Abuja Service Hub."
      />
      <section className={styles.wrap}>
        <form className={styles.card} onSubmit={onSubmit}>
          <span className="eyebrow">Admin</span>
          <h1 className={styles.title}>Sign in</h1>
          <p className={styles.sub}>
            Only authorised staff can access the leads dashboard.
          </p>

          {error && <div className={styles.error}>{error}</div>}

          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              placeholder="you@gestechcom.com"
            />
          </label>

          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              placeholder="••••••••"
            />
          </label>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </section>
    </>
  );
}
