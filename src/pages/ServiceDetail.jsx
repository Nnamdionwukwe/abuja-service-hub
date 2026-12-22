import { useParams, Link, Navigate } from "react-router-dom";
import SEO from "../components/SEO";
import LeadForm from "../components/LeadForm";
import { getServiceBySlug, SERVICES } from "../data/services";
import styles from "./ServiceDetail.module.css";

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);

  if (!service) return <Navigate to="/services" replace />;

  const related = SERVICES.filter((s) => s.slug !== slug).slice(0, 3);
  const Icon = service.icon;

  return (
    <>
      <SEO
        title={`${service.title} in Abuja`}
        description={service.short}
        canonical={`https://abuja-service-hub.vercel.app/services/${service.slug}`}
        schema={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.title,
          areaServed: "Abuja, FCT, Nigeria",
          description: service.short,
          provider: { "@type": "Organization", name: "Abuja Service Hub" },
        }}
      />

      <section
        className={styles.hero}
        style={{
          background: `linear-gradient(135deg, ${service.color}12, transparent)`,
        }}
      >
        <div className="container">
          <Link to="/services" className={styles.back}>
            ← All services
          </Link>
          <div className={styles.heroInner}>
            <div
              className={styles.icon}
              style={{
                background: `${service.color}20`,
                color: service.color,
              }}
            >
              <Icon size={32} />
            </div>
            <h1>{service.title}</h1>
            <p className="lead">{service.tagline}</p>
            <div className={styles.heroActions}>
              <a href={`tel:${service.ctaPhone}`} className="btn btn-primary">
                📞 Call now
              </a>
              <a
                href={`https://wa.me/${service.ctaWhatsApp}?text=${encodeURIComponent(
                  `Hello, I need ${service.title} in Abuja.`,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-accent"
              >
                💬 WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.stats}>
            {service.stats.map((st) => (
              <div key={st.label} className={styles.stat}>
                <strong>{st.value}</strong>
                <span>{st.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className={styles.twoCol}>
            <div>
              <h2>Why demand outpaces supply</h2>
              <p className={styles.body}>{service.demandSignal}</p>

              <h3 className={styles.subhead}>What we help with</h3>
              <ul className={styles.list}>
                {service.whatWeHelpWith.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <h3 className={styles.subhead}>Hotspots in Abuja</h3>
              <div className={styles.chips}>
                {service.hotspots.map((h) => (
                  <span key={h} className={styles.chip}>
                    {h}
                  </span>
                ))}
              </div>
            </div>

            <aside className={styles.aside}>
              <LeadForm
                service={service.title}
                heading={`Get ${service.title} quotes`}
              />
            </aside>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Related services</h2>
          <div className={styles.related}>
            {related.map((r) => {
              const RIcon = r.icon;
              return (
                <Link
                  key={r.slug}
                  to={`/services/${r.slug}`}
                  className={styles.relCard}
                >
                  <span
                    className={styles.relIcon}
                    style={{ background: `${r.color}18`, color: r.color }}
                  >
                    <RIcon size={22} />
                  </span>
                  <div>
                    <strong>{r.title}</strong>
                    <p>{r.short}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
