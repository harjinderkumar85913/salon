import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title:
    "Jassal Brother Salon | Best Salon in Bhikhowal for Haircut, Rebonding, Smoothing & Facial",
  description:
    "Jassal Brother Salon is Bhikhowal’s top salon for men’s and kids’ haircuts, hair rebonding, smoothing, facial, and beard grooming. Visit our salon near Hoshiarpur for premium styling and modern looks.",
  keywords:
    "best salon Bhikhowal, Jassal Brother Salon, hair salon Bhikhowal, rebonding Bhikhowal, smoothing Bhikhowal, facial Bhikhowal, men's haircut Bhikhowal, kids haircut Bhikhowal, beard styling Bhikhowal, beauty salon Bhikhowal, salon near me Bhikhowal, grooming Bhikhowal, Hoshiarpur salons, unisex salon Bhikhowal, barbershop Bhikhowal",
  authors: [{ name: "Jassal Brother Salon", url: "https://jassalbrother.xyz" }],
  openGraph: {
    title: "Jassal Brother Salon – Best Salon in Bhikhowal, Punjab",
    description:
      "Get stylish haircuts, hair rebonding, smoothing, facials, and grooming services at Jassal Brother Salon in Bhikhowal, Hoshiarpur.",
    url: "https://jassalbrother.xyz",
    siteName: "Jassal Brother Salon",
    images: [
      {
        url: "https://jassalbrother.xyz/images/salon-banner.jpg",
        width: 1200,
        height: 630,
        alt: "Jassal Brother Salon Bhikhowal Punjab",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jassal Brother Salon – Best Salon for Haircut, Rebonding & Facial in Bhikhowal",
    description:
      "Top-rated salon in Bhikhowal for men’s haircut, hair rebonding, smoothing, facial, and beard grooming. Visit Jassal Brother Salon today!",
    images: ["https://cdn-icons-png.flaticon.com/128/17365/17365673.png"],
  },
  alternates: {
    canonical: "https://jassalbrother.xyz",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* ✅ Preconnect & Performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />

        {/* ✅ Favicon */}
        <link
          rel="icon"
          href="https://cdn-icons-png.flaticon.com/128/17365/17365673.png"
        />

        {/* ✅ Bootstrap & External CSS */}
        <link
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css"
          rel="stylesheet"
        />
        <link rel="stylesheet" href="/css/style.css" />

        {/* ✅ Bootstrap Icons */}
        <link
          href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css"
          rel="stylesheet"
        />

        {/* ✅ Local SEO JSON-LD Schema with Rebonding, Smoothing, Facial */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "HairSalon",
              "name": "Jassal Brother Salon",
              "image": "https://jassalbrother.xyz/images/salon-banner.jpg",
              "url": "https://jassalbrother.xyz",
              "description":
                "Professional salon in Bhikhowal offering men's and kids' haircuts, hair rebonding, smoothing, facial, and grooming services.",
              "priceRange": "₹₹",
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": "31.5133",
                "longitude": "75.9116",
              },
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Near Petrol Pump, Bhikhowal",
                "addressLocality": "Hoshiarpur",
                "addressRegion": "Punjab",
                "postalCode": "146001",
                "addressCountry": "IN",
              },
              "telephone": "+91XXXXXXXXXX",
              "openingHours": ["Mo-Su 09:00-20:00"],
              "sameAs": [
                "https://www.facebook.com/yourpage",
                "https://www.instagram.com/yourpage",
                "https://maps.google.com/?q=Jassal+Brother+Salon+Bhikhowal",
              ],
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Salon Services",
                "itemListElement": [
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Men's Haircut",
                      "description": "Trendy and professional haircuts for men with styling.",
                    },
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Kids Haircut",
                      "description": "Comfortable haircut experience for kids and toddlers.",
                    },
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Hair Rebonding",
                      "description": "Smooth, straight, and shiny hair with expert rebonding treatment.",
                    },
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Hair Smoothing",
                      "description": "Advanced smoothing treatment for silky and frizz-free hair.",
                    },
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Facial Treatment",
                      "description": "Professional facial and skincare treatment for glowing, fresh skin.",
                    },
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Beard Styling",
                      "description": "Modern beard trimming and shaping for a clean, stylish look.",
                    },
                  },
                ],
              },
            }),
          }}
        />

        {/* ✅ Location Metadata */}
        <meta name="geo.region" content="IN-PB" />
        <meta name="geo.placename" content="Bhikhowal, Hoshiarpur" />
        <meta name="geo.position" content="31.5133;75.9116" />
        <meta name="ICBM" content="31.5133, 75.9116" />

        {/* ✅ Optional Google Site Verification */}
        {/* <meta name="google-site-verification" content="YOUR_VERIFICATION_CODE" /> */}
      </head>

      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}

        {/* ✅ Bootstrap JS */}
        <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
      </body>
    </html>
  );
}
