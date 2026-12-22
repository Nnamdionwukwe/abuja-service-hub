import { useState, useMemo } from "react";
import SEO from "../components/SEO.jsx";
import ServiceCard from "../components/ServiceCard";
import { SERVICES } from "../data/services";
import styles from "./Services.module.css";

export default function Services() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SERVICES;
    return SERVICES.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.short.toLowerCase().includes(q) ||
        s.hotspots.some((h) => h.toLowerCase().includes(q)),
    );
  }, [query]);

  return (
    <>
      <SEO
        title="All Services in Abuja"
        description="Browse housing, solar, cleaning, logistics, education, healthcare and security services in Abuja. Filter by keyword or area."
        canonical="https://abuja-service-hub.vercel.app/services"
      />
      <section className="section">
        <div className="container">
          <span className="eyebrow">Services</span>
          <h1>Every high-demand service we cover in Abuja</h1>
          <p className="lead">
            Search by service or area. Each category page includes demand data,
            hotspots and a direct callback form.
          </p>

          <div className={styles.searchWrap}>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search services or areas — e.g. 'Apo', 'solar', 'cleaning'"
              className={styles.search}
              aria-label="Search services"
            />
          </div>

          {filtered.length === 0 ? (
            <p className={styles.empty}>
              No services match "{query}". Try another keyword.
            </p>
          ) : (
            <div className={styles.grid}>
              {filtered.map((s) => (
                <ServiceCard key={s.slug} service={s} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
