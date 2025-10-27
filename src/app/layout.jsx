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
  title: "Jassal Brother Salon – Best Men's & Kids Haircut in Bhikhowal",
  description:
    "Jassal Brother Salon offers stylish men's and kids' haircuts in Bhikhowal, Punjab. Expert stylists, modern grooming, and friendly service. Visit today!",
  keywords:
    "Jassal Brother Salon, best salon Bhikhowal, men's haircut Bhikhowal, baby haircut Bhikhowal, hair stylist Bhikhowal, salon near me, grooming Bhikhowal",
  authors: [{ name: "Jassal Brother Salon", url: "https://jassalbrother.xyz" }],
  openGraph: {
    title: "Jassal Brother Salon – Best Hair Salon in Bhikhowal",
    description:
      "Professional men's and kids' haircuts in Bhikhowal. Experience premium grooming at Jassal Brother Salon.",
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
  twitter: {
    card: "summary_large_image",
    title: "Jassal Brother Salon – Best Salon in Bhikhowal",
    description:
      "Get the perfect haircut in Bhikhowal at Jassal Brother Salon. Expert grooming for men & kids.",
    images: ["https://jassalbrother.xyz/images/salon-banner.jpg"],
  },
  alternates: {
    canonical: "https://jassalbrother.xyz",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Bootstrap CSS */}
        <link
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css"
          rel="stylesheet"
        />

        {/* External CSS */}
        <link rel="stylesheet" href="/css/style.css" />

        {/* Favicon */}
        <link
          rel="icon"
          href="https://cdn-icons-png.flaticon.com/128/17365/17365673.png"
        />

        {/* Bootstrap Icons */}
        <link
          href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css"
          rel="stylesheet"
        />

        {/* Preconnect for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />

        {/* Schema.org - Local Business */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "HairSalon",
              "name": "Jassal Brother Salon",
              "url": "https://jassalbrother.xyz",
              "image": "https://jassalbrother.xyz/images/salon-banner.jpg",
              "description":
                "Professional haircuts and styling for men and kids in Bhikhowal, Punjab.",
              "priceRange": "₹₹",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Near Petrol Pump, Bhikhowal",
                "addressLocality": "Bhikhowal",
                "addressRegion": "Punjab",
                "postalCode": "146001",
                "addressCountry": "IN",
              },
              "telephone": "+91XXXXXXXXXX",
              "openingHours": ["Mo-Sa 09:00-20:00"],
              "sameAs": [
                "https://www.facebook.com/yourpage",
                "https://www.instagram.com/yourpage",
                "https://maps.google.com/?q=Jassal+Brother+Salon+Bhikhowal",
              ],
            }),
          }}
        />
      </head>

      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}

        {/* Bootstrap JS */}
        <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
      </body>
    </html>
  );
}
