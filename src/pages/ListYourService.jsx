import { useState } from "react";
import SEO from "../components/SEO.jsx";
import { SERVICES } from "../data/services";
import styles from "./ListYourService.module.css";

export default function ListYourService() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      <SEO
        title="List Your Service in Abuja"
        description="Are you a service provider in Abuja? Join Abuja Service Hub and receive leads from residents and businesses in your area."
        canonical="https://abujaservicehub.ng/list-your-service"
      />
      <section className="section">
        <div className="container">
          <div className={styles.twoCol}>
            <div>
              <span className="eyebrow">For providers</span>
              <h1>List your service on Abuja Service Hub</h1>
              <p className="lead">
                Get discovered by residents and businesses actively searching
                for services in your area. No listing fee to start.
              </p>
              <ul className={styles.benefits}>
                <li>
                  <strong>Qualified leads</strong> — requests come with area and
                  service details.
                </li>
                <li>
                  <strong>Area targeting</strong> — show up for the districts
                  you actually cover.
                </li>
                <li>
                  <strong>No long contracts</strong> — start free, upgrade only
                  if it works.
                </li>
              </ul>
            </div>

            <div>
              {sent ? (
                <div className={styles.success}>
                  <div className={styles.successIcon}>✓</div>
                  <h3>Application received</h3>
                  <p>
                    Our team will review your details and reach out within 48
                    hours.
                  </p>
                </div>
              ) : (
                <form className={styles.form} onSubmit={onSubmit}>
                  <h3>Provider application</h3>
                  <label>
                    Business name
                    <input
                      type="text"
                      required
                      placeholder="e.g. ClearHome Cleaning"
                    />
                  </label>
                  <label>
                    Your name
                    <input type="text" required placeholder="Full name" />
                  </label>
                  <div className={styles.row}>
                    <label>
                      Phone / WhatsApp
                      <input type="tel" required placeholder="0803 000 0000" />
                    </label>
                    <label>
                      Email
                      <input
                        type="email"
                        required
                        placeholder="you@business.com"
                      />
                    </label>
                  </div>
                  <label>
                    Service category
                    <select required>
                      <option value="">Select a category</option>
                      {SERVICES.map((s) => (
                        <option key={s.slug} value={s.slug}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    Areas you cover
                    <input
                      type="text"
                      placeholder="e.g. Apo, Lugbe, Lokogoma"
                    />
                  </label>
                  <label>
                    Tell us about your business
                    <textarea
                      rows={4}
                      placeholder="What do you offer, how long have you been operating?"
                    />
                  </label>
                  <button type="submit" className="btn btn-primary">
                    Submit application
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
