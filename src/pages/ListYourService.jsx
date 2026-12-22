import { useState } from "react";
import SEO from "../components/SEO";
import { SERVICES } from "../data/services";
import { supabase } from "../lib/supabase";
import styles from "./ListYourService.module.css";

const inputStyle = { fontSize: "16px" };

export default function ListYourService() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const f = e.target;
    const businessName = f.businessName.value.trim();
    const yourName = f.yourName.value.trim();
    const phone = f.phone.value.trim();
    const email = f.email.value.trim();
    const category = f.category.value;
    const areas = f.areas.value.trim();
    const about = f.about.value.trim();

    const payload = {
      name: `${businessName} (${yourName})`,
      phone,
      email,
      area: areas || null,
      service: category,
      message: `Provider application.\nBusiness: ${businessName}\nContact: ${yourName}\nAbout: ${about}`,
      source: "provider",
    };

    // 1. Save provider application to Supabase
    const { data, error: dbError } = await supabase
      .from("leads")
      .insert([payload])
      .select()
      .single();

    if (dbError) {
      console.error("Provider insert error:", dbError);
      setLoading(false);
      setError("Could not submit application. Please try again.");
      return;
    }

    // 2. Trigger instant email notification to info@gestechcom.com
    try {
      await supabase.functions.invoke("notify-lead", {
        body: { record: data || payload },
      });
    } catch (fnError) {
      console.warn("Email notify failed (non-fatal):", fnError);
    }

    setLoading(false);
    setSent(true);
  };

  return (
    <>
      <SEO
        title="List Your Service in Abuja"
        description="Are you a service provider in Abuja? Join Abuja Service Hub and receive leads from residents and businesses in your area."
        canonical="https://abuja-service-hub.vercel.app/list-your-service"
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
                  {error && <div className={styles.error}>{error}</div>}

                  <label>
                    Business name
                    <input
                      type="text"
                      name="businessName"
                      required
                      placeholder="e.g. ClearHome Cleaning"
                      style={inputStyle}
                    />
                  </label>
                  <label>
                    Your name
                    <input
                      type="text"
                      name="yourName"
                      required
                      placeholder="Full name"
                      style={inputStyle}
                    />
                  </label>
                  <div className={styles.row}>
                    <label>
                      Phone / WhatsApp
                      <input
                        type="tel"
                        name="phone"
                        required
                        placeholder="0803 000 0000"
                        style={inputStyle}
                      />
                    </label>
                    <label>
                      Email
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="you@business.com"
                        style={inputStyle}
                      />
                    </label>
                  </div>
                  <label>
                    Service category
                    <select
                      name="category"
                      required
                      defaultValue=""
                      style={inputStyle}
                    >
                      <option value="" disabled>
                        Select a category
                      </option>
                      {SERVICES.map((s) => (
                        <option key={s.slug} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    Areas you cover
                    <input
                      type="text"
                      name="areas"
                      placeholder="e.g. Apo, Lugbe, Lokogoma"
                      style={inputStyle}
                    />
                  </label>
                  <label>
                    Tell us about your business
                    <textarea
                      name="about"
                      rows={4}
                      placeholder="What do you offer, how long have you been operating?"
                      style={inputStyle}
                    />
                  </label>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                  >
                    {loading ? "Submitting..." : "Submit application"}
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
