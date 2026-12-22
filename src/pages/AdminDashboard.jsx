import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import SEO from "../components/SEO";
import styles from "./AdminDashboard.module.css";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => setUser(user));
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/admin/login", { replace: true });
  };

  return (
    <>
      <SEO title="Admin Dashboard" description="Leads dashboard." />
      <section className="section">
        <div className="container">
          <div className={styles.head}>
            <div>
              <span className="eyebrow">Admin</span>
              <h1>Leads dashboard</h1>
              <p className={styles.sub}>
                Signed in as {user?.email || "admin"}.
              </p>
            </div>
            <button className="btn btn-ghost" onClick={handleLogout}>
              Sign out
            </button>
          </div>

          <div className={styles.placeholder}>
            Leads list coming next — wire the forms to Supabase and they will
            appear here in real time.
          </div>
        </div>
      </section>
    </>
  );
}
