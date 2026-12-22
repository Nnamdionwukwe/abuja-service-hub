import { useState } from "react";
import styles from "./LeadForm.module.css";

export default function LeadForm({
  service = "",
  heading = "Request a callback",
  compact = false,
}) {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Replace with real endpoint (Formspree / Netlify Forms / your API)
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 700);
  };

  if (sent) {
    return (
      <div className={`${styles.success} ${compact ? styles.compact : ""}`}>
        <div className={styles.successIcon}>✓</div>
        <h3>Thanks — we've got your request.</h3>
        <p>
          We'll connect you with a vetted provider shortly. For urgent needs,
          call or WhatsApp us directly.
        </p>
      </div>
    );
  }

  return (
    <form
      className={`${styles.form} ${compact ? styles.compact : ""}`}
      onSubmit={onSubmit}
    >
      <h3 className={styles.heading}>{heading}</h3>

      <div className={styles.row}>
        <label>
          Full name
          <input
            type="text"
            name="name"
            required
            placeholder="e.g. Amina Bello"
          />
        </label>
        <label>
          Phone / WhatsApp
          <input type="tel" name="phone" required placeholder="0803 000 0000" />
        </label>
      </div>

      <div className={styles.row}>
        <label>
          Email
          <input type="email" name="email" placeholder="you@email.com" />
        </label>
        <label>
          Area in Abuja
          <input type="text" name="area" placeholder="e.g. Apo, Lugbe, Wuse" />
        </label>
      </div>

      {service && <input type="hidden" name="service" value={service} />}

      <label>
        What do you need?
        <textarea
          name="message"
          rows={compact ? 3 : 4}
          placeholder="Tell us briefly what you're looking for..."
          required
        />
      </label>

      <button type="submit" className="btn btn-primary" disabled={loading}>
        {loading ? "Sending..." : "Send request"}
      </button>
      <p className={styles.privacy}>
        We only use your details to connect you with a provider. No spam.
      </p>
    </form>
  );
}
