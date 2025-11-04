import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title:
    "Jassal Brother Salon – Best Haircut, Rebonding, Smoothing & Facial in Bhikhowal",
  description:
    "Jassal Brother Salon in Bhikhowal offers stylish men's & kids' haircuts, beard trims, rebonding, smoothing, and facial treatments. Visit today for expert grooming at affordable prices!",
  keywords:
    "Jassal Brother Salon, best salon Bhikhowal, men's haircut Bhikhowal, rebonding Bhikhowal, smoothing Bhikhowal, facial Bhikhowal, beard trim Bhikhowal, baby haircut Bhikhowal, salon near me Bhikhowal, hair stylist Bhikhowal",
  openGraph: {
    title:
      "Jassal Brother Salon – Best Haircut, Rebonding, Smoothing & Facial in Bhikhowal",
    description:
      "Professional salon in Bhikhowal offering men's & kids' haircuts, beard trims, rebonding, smoothing & facial treatments. Look sharp with Jassal Brother Salon!",
    url: "https://jassalbrother.xyz",
    siteName: "Jassal Brother Salon",
    images: [
      {
        url: "https://jassalbrother.xyz/images/salon-banner.jpg",
        width: 1200,
        height: 630,
        alt: "Jassal Brother Salon Bhikhowal",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  alternates: {
    canonical: "https://jassalbrother.xyz",
  },
};

export default function Home() {
  return (
    <>
      {/* ========================= NAVBAR ========================= */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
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

      {/* ========================= HERO SECTION ========================= */}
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
              alt="Professional men's haircut at Jassal Brother Salon Bhikhowal"
              width={1200}
              height={600}
              priority
            />
            <div className="carousel-caption d-flex flex-column justify-content-center h-100">
              <h1 className="display-5 fw-bold">
                Transform Your Look with Style
              </h1>
              <p className="lead">
                Expert haircuts, rebonding, smoothing & facial treatments in
                Bhikhowal.
              </p>
            </div>
          </div>

          <div className="carousel-item">
            <Image
              src="/images/saloon2.jpg"
              className="d-block w-100"
              alt="Hair smoothing and styling at Jassal Brother Salon"
              width={1200}
              height={600}
            />
            <div className="carousel-caption d-flex flex-column justify-content-center h-100">
              <h2 className="display-6 fw-bold">
                Classic Cuts & Modern Styling
              </h2>
              <p className="lead">
                Get the perfect style with professional rebonding and smoothing.
              </p>
            </div>
          </div>

          <div className="carousel-item">
            <Image
              src="/images/saloon3.jpg"
              className="d-block w-100"
              alt="Facial treatment at Jassal Brother Salon Bhikhowal"
              width={1200}
              height={600}
            />
            <div className="carousel-caption d-flex flex-column justify-content-center h-100">
              <h2 className="display-6 fw-bold">Look Sharp, Feel Confident</h2>
              <p className="lead">
                Experience the best salon services in Bhikhowal for all ages.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================= SERVICES SECTION ========================= */}
      <section id="services" className="py-5 bg-light text-center">
        <div className="container">
          <h2 className="fw-bold mb-4">Our Salon Services &amp; Prices</h2>
          <p className="mb-5 text-muted">
            From stylish haircuts to advanced treatments like rebonding,
            smoothing, and facial care — we ensure every customer leaves
            confident and satisfied.
          </p>

          <div className="row g-4 justify-content-center">
            {/* Men’s Haircut */}
            <div className="col-10 col-sm-6 col-md-4 col-lg-3">
              <article className="card h-100 shadow-lg">
                <Image
                  src="/images/haircut1.jpg"
                  className="card-img-top"
                  alt="Men's haircut at Jassal Brother Salon Bhikhowal"
                  width={400}
                  height={300}
                />
                <div className="card-body">
                  <h3 className="card-title fw-bold">Men’s Haircut</h3>
                  <p className="card-text text-muted">
                    Sharp and stylish haircuts for all face shapes and hair
                    types.
                  </p>
                  <h6 className="fw-bold text-success">Starting from ₹ 50</h6>
                </div>
              </article>
            </div>

            {/* Beard Trim */}
            <div className="col-10 col-sm-6 col-md-4 col-lg-3">
              <article className="card h-100 shadow-lg">
                <Image
                  src="/images/beared.jpg"
                  className="card-img-top"
                  alt="Beard trimming at Jassal Brother Salon Bhikhowal"
                  width={400}
                  height={300}
                />
                <div className="card-body">
                  <h3 className="card-title fw-bold">Beard Trim</h3>
                  <p className="card-text text-muted">
                    Perfectly shaped beard trims for a clean and confident look.
                  </p>
                  <h6 className="fw-bold text-success">Starting from ₹ 40</h6>
                </div>
              </article>
            </div>

            {/* Baby Haircut */}
            <div className="col-10 col-sm-6 col-md-4 col-lg-3">
              <article className="card h-100 shadow-lg">
                <Image
                  src="/images/babyhaircut.jpg"
                  className="card-img-top"
                  alt="Baby haircut at Jassal Brother Salon Bhikhowal"
                  width={400}
                  height={300}
                />
                <div className="card-body">
                  <h3 className="card-title fw-bold">Baby Haircut</h3>
                  <p className="card-text text-muted">
                    Gentle and caring baby haircuts in a friendly environment.
                  </p>
                  <h6 className="fw-bold text-success">Starting from ₹ 40</h6>
                </div>
              </article>
            </div>

            {/* Hair Rebonding */}
            <div className="col-10 col-sm-6 col-md-4 col-lg-3">
              <article className="card h-100 shadow-lg">
                <Image
                  src="/images/rebonding.jpg"
                  className="card-img-top"
                  alt="Hair rebonding service in Bhikhowal"
                  width={400}
                  height={300}
                />
                <div className="card-body">
                  <h3 className="card-title fw-bold">Hair Rebonding</h3>
                  <p className="card-text text-muted">
                    Get silky, straight, and shiny hair with our professional
                    rebonding treatment.
                  </p>
                  <h6 className="fw-bold text-success">Starting from ₹ 800</h6>
                </div>
              </article>
            </div>

            {/* Hair Smoothing */}
            <div className="col-10 col-sm-6 col-md-4 col-lg-3">
              <article className="card h-100 shadow-lg">
                <Image
                  src="/images/smoothing.jpg"
                  className="card-img-top"
                  alt="Hair smoothing service at Jassal Brother Salon"
                  width={400}
                  height={300}
                />
                <div className="card-body">
                  <h3 className="card-title fw-bold">Hair Smoothing</h3>
                  <p className="card-text text-muted">
                    Transform frizzy hair into smooth, soft, and shiny locks.
                  </p>
                  <h6 className="fw-bold text-success">Starting from ₹ 800</h6>
                </div>
              </article>
            </div>

            {/* Facial Treatment */}
            <div className="col-10 col-sm-6 col-md-4 col-lg-3">
              <article className="card h-100 shadow-lg">
                <Image
                  src="/images/facial.jpg"
                  className="card-img-top"
                  alt="Facial treatment in Bhikhowal"
                  width={400}
                  height={300}
                />
                <div className="card-body">
                  <h3 className="card-title fw-bold">Facial Treatment</h3>
                  <p className="card-text text-muted">
                    Rejuvenate your skin with deep cleansing and glow facials.
                  </p>
                  <h6 className="fw-bold text-success">Starting from ₹ 499</h6>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* ========================= MAP SECTION ========================= */}
      <section id="location" className="py-5 text-center bg-white">
        <div className="container">
          <h2 className="fw-bold mb-4">Find Us on Google Maps</h2>
          <p className="text-muted mb-4">
            Visit Jassal Brother Salon near Petrol Pump, Bhikhowal, Punjab.{" "}
            <br />
            Click below to get directions instantly!
          </p>

          <div className="ratio ratio-16x9 shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d27184.839220466067!2d75.83193898234296!3d31.603585193827858!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391b03022c22d047%3A0x7e3427be0b716c7f!2sHariana%20Fuel%20Centre!5e0!3m2!1sen!2sin!4v1762243477989!5m2!1sen!2sin"
              width="600"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Jassal Brother Salon Bhikhowal Map"
            ></iframe>
          </div>
        </div>
      </section>

      {/* ========================= FOOTER ========================= */}
      <footer className="bg-dark text-light py-4 text-center">
        <div className="container">
          <p className="mb-1">
            © {new Date().getFullYear()} Jassal Brother Salon | Best Haircut,
            Rebonding & Facial in Bhikhowal
          </p>
        
        </div>
      </footer>
    </>
  );
}
