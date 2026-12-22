import { Link } from "react-router-dom";
import SEO from "../components/SEO.jsx";
import { AREAS, SERVICES } from "../data/services";
import styles from "./Areas.module.css";

const AREA_DATA = {
  Apo: { note: "Tightest rental market in Abuja — 25.9 searches per listing." },
  Lugbe: {
    note: "24.3 searches per listing. Strong demand for cleaning and logistics.",
  },
  Lokogoma: {
    note: "21.3 searches per listing. High demand for cleaning and property management.",
  },
  Wuse: { note: "Premium demand for security, healthcare and solar." },
  Kubwa: { note: "Under-served satellite town for logistics and education." },
  Karu: { note: "Growing residential demand for housing and cleaning." },
  Garki: { note: "Corporate and healthcare demand." },
  Gudu: { note: "Emerging residential demand." },
  Galadimawa: { note: "High rental search intensity." },
  Kado: { note: "Premium residential demand." },
  Nyanya: { note: "Under-served for logistics." },
  "Central Business District": {
    note: "31.9% of rental searches return zero results.",
  },
};

export default function Areas() {
  return (
    <>
      <SEO
        title="Abuja Areas We Cover"
        description="Service coverage by Abuja area — Apo, Lugbe, Lokogoma, Wuse, Kubwa, Karu, Garki, Gudu, Galadimawa, Kado, Nyanya and Central Business District."
        canonical="https://abuja-service-hub.vercel.app/areas"
      />
      <section className="section">
        <div className="container">
          <span className="eyebrow">Coverage</span>
          <h1>Abuja areas with the strongest demand signals</h1>
          <p className="lead">
            Each area has a different service gap. Here's what we see in the
            data.
          </p>

          <div className={styles.grid}>
            {AREAS.map((a) => {
              const id = a.toLowerCase().replace(/\s+/g, "-");
              return (
                <div key={a} id={id} className={styles.card}>
                  <h3>{a}</h3>
                  <p>
                    {AREA_DATA[a]?.note ||
                      "Active demand across multiple service categories."}
                  </p>
                  <div className={styles.links}>
                    {SERVICES.slice(0, 6).map((s) => {
                      const Icon = s.icon;
                      return (
                        <Link
                          key={s.slug}
                          to={`/services/${s.slug}`}
                          className={styles.link}
                        >
                          <Icon size={14} style={{ marginRight: 6 }} />
                          {s.title}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
