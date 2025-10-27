import Image from "next/image";
import styles from "./page.module.css";
import Link from "next/link";

export const metadata = {
  title: "Jassal Brother Salon – Best Men's & Kids Haircut in Bhikhowal",
  description:
    "Jassal Brother Salon offers professional men's and kids' haircuts, beard trims, and styling in Bhikhowal, Punjab. Experience expert grooming and premium service today!",
  keywords:
    "Jassal Brother Salon, best salon Bhikhowal, men's haircut Bhikhowal, beard trim Bhikhowal, baby haircut Bhikhowal, hair stylist Bhikhowal, grooming Bhikhowal, hair cutting Punjab",
};

export default function Home() {
  return (
    <>
      {/* ========================= NAVBAR ========================= */}
      <nav
        className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm"
        role="navigation"
        aria-label="Main Navigation"
      >
        <div className="container-fluid">
          <Link
            className="navbar-brand fw-bold d-flex align-items-center"
            href="/"
            title="Jassal Brother Salon Home"
          >
            <Image
              src="https://cdn-icons-png.flaticon.com/128/17365/17365673.png"
              alt="Jassal Brother Salon Logo"
              width={35}
              height={35}
              className="me-2"
            />
            Jassal Brother Salon
          </Link>
        </div>
      </nav>

      {/* ========================= HERO / CAROUSEL ========================= */}
      <section
        id="hero"
        aria-label="Jassal Brother Salon Photo Gallery"
        className="carousel slide"
        data-bs-ride="carousel"
      >
        <div className="carousel-inner">
          <div className="carousel-item active">
            <Image
              src="/images/saloon.jpg"
              className="d-block w-100"
              alt="Professional men's haircut at Jassal Brother Salon in Bhikhowal"
              width={1200}
              height={600}
              priority
            />
            <div className="carousel-caption d-flex flex-column justify-content-center h-100">
              <h1 className="display-5 fw-bold">
                Transform Your Look with Style
              </h1>
              <p className="lead">
                Experience expert haircuts and premium grooming services in
                Bhikhowal.
              </p>
            </div>
          </div>

          <div className="carousel-item">
            <Image
              src="/images/saloon2.jpg"
              className="d-block w-100"
              alt="Modern men's haircut and beard trim at Jassal Brother Salon in Bhikhowal"
              width={1200}
              height={600}
            />
            <div className="carousel-caption d-flex flex-column justify-content-center h-100">
              <h2 className="display-6 fw-bold">
                Classic Cuts &amp; Modern Styles
              </h2>
              <p className="lead">
                Combining traditional grooming with today’s trends.
              </p>
            </div>
          </div>

          <div className="carousel-item">
            <Image
              src="/images/saloon3.jpg"
              className="d-block w-100"
              alt="Customer enjoying haircut at Jassal Brother Salon Bhikhowal"
              width={1200}
              height={600}
            />
            <div className="carousel-caption d-flex flex-column justify-content-center h-100">
              <h2 className="display-6 fw-bold">Look Sharp, Feel Confident</h2>
              <p className="lead">
                Step out in style with a professional touch.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================= SERVICES SECTION ========================= */}
      <section
        id="services"
        className="py-5 bg-light text-center"
        aria-labelledby="services-heading"
      >
        <div className="container">
          <h2 id="services-heading" className="fw-bold mb-4">
            Our Salon Services &amp; Prices
          </h2>
          <p className="mb-5 text-muted">
            Discover top-quality grooming services at affordable prices. From
            haircuts to beard trims, we ensure every customer leaves satisfied.
          </p>

          <div className="row g-4 justify-content-center">
            {/* Haircut */}
            <div className="col-10 col-sm-6 col-md-4 col-lg-3">
              <article className="card h-100 shadow-lg">
                <Image
                  src="/images/haircut1.jpg"
                  className="card-img-top"
                  alt="Men's professional haircut in Bhikhowal"
                  width={400}
                  height={300}
                />
                <div className="card-body d-flex flex-column">
                  <h3 className="card-title fw-bold">Men’s Haircut</h3>
                  <p className="card-text text-muted flex-grow-1">
                    Sharp, stylish, and personalized haircuts for all face
                    shapes and styles.
                  </p>
                  <h6 className="fw-bold text-success mb-3">₹50 - ₹100</h6>
                </div>
              </article>
            </div>

            {/* Beard Trim */}
            <div className="col-10 col-sm-6 col-md-4 col-lg-3">
              <article className="card h-100 shadow-lg">
                <Image
                  src="/images/beared.jpg"
                  className="card-img-top"
                  alt="Beard trimming and styling at Jassal Brother Salon"
                  width={400}
                  height={300}
                />
                <div className="card-body d-flex flex-column">
                  <h3 className="card-title fw-bold">Beard Trim</h3>
                  <p className="card-text text-muted flex-grow-1">
                    Expert beard shaping and styling for a clean, confident
                    look.
                  </p>
                  <h6 className="fw-bold text-success mb-3">₹40 - ₹80</h6>
                </div>
              </article>
            </div>

            {/* Baby Haircut */}
            <div className="col-10 col-sm-6 col-md-4 col-lg-3">
              <article className="card h-100 shadow-lg">
                <Image
                  src="/images/babyhaircut.jpg"
                  className="card-img-top"
                  alt="Gentle baby haircut by professionals in Bhikhowal"
                  width={400}
                  height={300}
                />
                <div className="card-body d-flex flex-column">
                  <h3 className="card-title fw-bold">Baby Haircut</h3>
                  <p className="card-text text-muted flex-grow-1">
                    Gentle and caring baby haircuts in a comfortable
                    environment.
                  </p>
                  <h6 className="fw-bold text-success mb-3">₹40 - ₹70</h6>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* ========================= FOOTER ========================= */}
      <footer
        className="bg-dark text-light py-4 text-center"
        role="contentinfo"
      >
        <div className="container">
          <p className="mb-1">
            © {new Date().getFullYear()} Jassal Brother Salon | All Rights
            Reserved
          </p>
        
        </div>
      </footer>
    </>
  );
}
