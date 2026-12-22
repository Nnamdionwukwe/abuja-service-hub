import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import SEO from "../components/SEO";
import styles from "./AdminDashboard.module.css";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => setUser(user));
    fetchLeads();

    const channel = supabase
      .channel("leads-realtime")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "leads" },
        () => fetchLeads(),
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const fetchLeads = async () => {
    const { data, error } = await supabase
      .from("leads")
      .select("*")
      .order("created_at", { ascending: false });
    if (!error) setLeads(data || []);
    setLoading(false);
  };

  const updateStatus = async (id, status) => {
    await supabase.from("leads").update({ status }).eq("id", id);
    fetchLeads();
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/admin/login", { replace: true });
  };

  const filtered = leads.filter((l) =>
    filter === "all" ? true : l.status === filter,
  );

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
                Signed in as {user?.email || "admin"} · {leads.length} total
                leads
              </p>
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className={styles.filter}
              >
                <option value="all">All statuses</option>
                <option value="new">New</option>
                <option value="contacted">Contacted</option>
                <option value="closed">Closed</option>
              </select>
              <button className="btn btn-ghost" onClick={handleLogout}>
                Sign out
              </button>
            </div>
          </div>

          {loading ? (
            <p className={styles.placeholder}>Loading leads…</p>
          ) : filtered.length === 0 ? (
            <p className={styles.placeholder}>No leads yet.</p>
          ) : (
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Name</th>
                    <th>Phone</th>
                    <th>Service</th>
                    <th>Area</th>
                    <th>Message</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((l) => (
                    <tr key={l.id}>
                      <td>{new Date(l.created_at).toLocaleString("en-NG")}</td>
                      <td>
                        <strong>{l.name}</strong>
                        {l.email && (
                          <div className={styles.small}>{l.email}</div>
                        )}
                      </td>
                      <td>
                        <a href={`tel:${l.phone}`}>{l.phone}</a>
                        <div>
                          <a
                            href={`https://wa.me/${l.phone.replace(/\D/g, "")}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.small}
                          >
                            WhatsApp
                          </a>
                        </div>
                      </td>
                      <td>{l.service || "-"}</td>
                      <td>{l.area || "-"}</td>
                      <td className={styles.msg}>{l.message}</td>
                      <td>
                        <select
                          value={l.status}
                          onChange={(e) => updateStatus(l.id, e.target.value)}
                          className={styles.status}
                        >
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="closed">Closed</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
