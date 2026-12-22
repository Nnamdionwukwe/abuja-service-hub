import { useState } from "react";
import { supabase } from "../lib/supabase";
import styles from "./LeadForm.module.css";

export default function LeadForm({
  service = "",
  heading = "Request a callback",
  compact = false,
  source = "website",
}) {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const form = e.target;
    const payload = {
      name: form.name.value.trim(),
      phone: form.phone.value.trim(),
      email: form.email.value.trim() || null,
      area: form.area.value.trim() || null,
      service: service || form.service?.value || "General",
      message: form.message.value.trim(),
      source,
    };

    const { error: dbError } = await supabase.from("leads").insert([payload]);

    setLoading(false);

    if (dbError) {
      console.error("Supabase insert error:", dbError);
      setError("Could not send request. Please try again or WhatsApp us.");
      return;
    }

    setSent(true);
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

      {error && <div className={styles.error}>{error}</div>}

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
