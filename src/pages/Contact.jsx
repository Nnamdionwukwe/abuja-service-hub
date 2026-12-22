import SEO from "../components/SEO.jsx";
import LeadForm from "../components/LeadForm";
import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <>
      <SEO
        title="Contact Abuja Service Hub"
        description="Call, WhatsApp or send a message to Abuja Service Hub. We help you find trusted providers across Abuja."
        canonical="https://https://abuja-service-hub.vercel.app/contact"
      />
      <section className="section">
        <div className="container">
          <div className={styles.twoCol}>
            <div>
              <span className="eyebrow">Contact</span>
              <h1>Talk to us</h1>
              <p className="lead">
                Tell us what you need and where in Abuja. We'll match you with a
                vetted provider — usually within a few hours.
              </p>

              <div className={styles.contacts}>
                <a href="tel:+2347038689373" className={styles.contactCard}>
                  <span className={styles.contactIcon}>📞</span>
                  <div>
                    <strong>Call us</strong>
                    <span>+234 703 868 9373</span>
                  </div>
                </a>
                <a
                  href="https://wa.me/2347038689373"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.contactCard}
                >
                  <span className={styles.contactIcon}>💬</span>
                  <div>
                    <strong>WhatsApp</strong>
                    <span>Chat with our team</span>
                  </div>
                </a>
                <a
                  href="mailto:hello@abujaservicehub.ng"
                  className={styles.contactCard}
                >
                  <span className={styles.contactIcon}>✉️</span>
                  <div>
                    <strong>Email</strong>
                    <span>hello@gestechcom.com</span>
                  </div>
                </a>
              </div>

              <div className={styles.hours}>
                <strong>Hours</strong>
                <p>
                  Mon–Sat: 8:00 AM – 7:00 PM WAT
                  <br />
                  Sunday: WhatsApp only
                </p>
              </div>
            </div>

            <LeadForm heading="Send us a message" />
          </div>
        </div>
      </section>
    </>
  );
}
