import { Link } from "react-router-dom";
import styles from "./ServiceCard.module.css";

export default function ServiceCard({ service }) {
  const Icon = service.icon;
  return (
    <Link to={`/services/${service.slug}`} className={styles.card}>
      <div
        className={styles.icon}
        style={{ background: `${service.color}18`, color: service.color }}
      >
        <Icon size={26} />
      </div>
      <h3>{service.title}</h3>
      <p>{service.short}</p>
      <div className={styles.footer}>
        <span className={styles.more}>Explore →</span>
      </div>
    </Link>
  );
}
