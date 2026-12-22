import { Link } from "react-router-dom";
import { SERVICES, AREAS } from "../data/services";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.brand}>
            <div className={styles.logo}>
              <span className={styles.logoMark}>
                <img
                  className={styles.logoMarkImg}
                  src="/abujaserviceslogo.JPG"
                  alt="Abuja Service Hub"
                />
              </span>
              <span>Abuja Service Hub</span>
            </div>
            <p>
              Connecting Abuja residents and businesses with trusted providers
              in the city's highest-demand service categories.
            </p>
          </div>

          <div>
            <h4>Services</h4>
            <ul>
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`}>{s.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Popular Areas</h4>
            <ul>
              {AREAS.slice(0, 8).map((a) => (
                <li key={a}>
                  <Link to={`/areas#${a.toLowerCase().replace(/\s+/g, "-")}`}>
                    {a}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Company</h4>
            <ul>
              <li>
                <Link to="/list-your-service">List Your Service</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
              <li>
                <Link to="/areas">All Areas</Link>
              </li>
            </ul>
            <div className={styles.contact}>
              <a href="tel:+2347038689373">📞 +234 703 868 9373</a>
              <a
                href="https://wa.me/2347038689373"
                target="_blank"
                rel="noopener noreferrer"
              >
                💬 WhatsApp Us
              </a>
              <a href="mailto:hello@hello@gestechcom.com">
                ✉️ hello@gestechcom.com
              </a>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>
            © {new Date().getFullYear()} Abuja Service Hub. All rights reserved.
          </p>
          <p>Built for Abuja. Data-informed.</p>
        </div>
      </div>
    </footer>
  );
}
