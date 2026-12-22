import { Link } from "react-router-dom";
import SEO from "../components/SEO.jsx";
import ServiceCard from "../components/ServiceCard";
import LeadForm from "../components/LeadForm";
import { SERVICES, AREAS } from "../data/services";
import styles from "./Home.module.css";

export default function Home() {
  return (
    <>
      <SEO
        title="Find Trusted Services in Abuja"
        description="Housing, solar, cleaning, logistics, education, healthcare and security services in Abuja. Compare providers by area — Apo, Lugbe, Lokogoma, Wuse, Kubwa."
        canonical="https://abuja-service-hub.vercel.app/"
        schema={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Abuja Service Hub",
          url: "https://abuja-service-hub.vercel.app/",
          areaServed: "Abuja, FCT, Nigeria",
        }}
      />

      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroInner}>
            <span className="eyebrow">
              Abuja's demand-led service directory
            </span>
            <h1>
              Find trusted services in the Abuja areas where demand is highest.
            </h1>
            <p className="lead">
              We connect residents and businesses with vetted providers across
              housing, solar, cleaning, logistics, education, healthcare and
              security — with area-level data on where supply is tightest.
            </p>
            <div className={styles.heroActions}>
              <Link to="/services" className="btn btn-primary">
                Browse services
              </Link>
              <Link to="/contact" className="btn btn-outline">
                Get a callback
              </Link>
            </div>
            <div className={styles.heroStats}>
              <div>
                <strong>25.9</strong>
                <span>searches per listing in Apo</span>
              </div>
              <div>
                <strong>7</strong>
                <span>high-demand categories</span>
              </div>
              <div>
                <strong>12</strong>
                <span>Abuja areas covered</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.sectionHead}>
            <span className="eyebrow">Where demand is tightest</span>
            <h2>Services with more demand than supply in Abuja</h2>
            <p className="lead">
              Based on property search data, market reports and local coverage
              from late 2025–2026.
            </p>
          </div>
          <div className={styles.grid}>
            {SERVICES.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </div>
      </section>

      <section className={`section ${styles.hotspots}`}>
        <div className="container">
          <div className={styles.sectionHead}>
            <span className="eyebrow">Hotspots</span>
            <h2>Abuja areas with the strongest demand signals</h2>
          </div>
          <div className={styles.areaGrid}>
            {AREAS.map((a) => (
              <Link
                key={a}
                to={`/areas#${a.toLowerCase().replace(/\s+/g, "-")}`}
                className={styles.areaChip}
              >
                {a}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.twoCol}>
            <div>
              <span className="eyebrow">How it works</span>
              <h2>Three steps to the right provider</h2>
              <ol className={styles.steps}>
                <li>
                  <strong>Tell us what you need</strong>
                  <p>
                    Pick a service and share your area in Abuja. Takes under a
                    minute.
                  </p>
                </li>
                <li>
                  <strong>We match you</strong>
                  <p>
                    We route your request to vetted providers covering your
                    area.
                  </p>
                </li>
                <li>
                  <strong>Compare and choose</strong>
                  <p>Get quotes, compare, and hire with confidence.</p>
                </li>
              </ol>
            </div>
            <LeadForm heading="Get matched with a provider" compact />
          </div>
        </div>
      </section>
    </>
  );
}
