import { Link } from "react-router-dom";
import SEO from "../components/SEO.jsx";

export default function NotFound() {
  return (
    <>
      <SEO
        title="Page not found"
        description="The page you're looking for doesn't exist. Browse Abuja Service Hub services instead."
      />
      <section
        className="section"
        style={{ textAlign: "center", padding: "120px 0" }}
      >
        <div className="container">
          <span className="eyebrow">404</span>
          <h1>Page not found</h1>
          <p className="lead" style={{ margin: "16px auto 28px" }}>
            The page you're looking for doesn't exist. Try one of our service
            categories.
          </p>
          <div
            style={{
              display: "flex",
              gap: 12,
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Link to="/" className="btn btn-primary">
              Back to home
            </Link>
            <Link to="/services" className="btn btn-outline">
              Browse services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
