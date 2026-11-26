import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

const siteUrl = "https://codexhammer.github.io";
const siteTitle =
  "Appan Rakaraddi | AI Researcher — Computer Vision, Graph Neural Networks & Continual Learning";
const siteDescription =
  "Portfolio of Appan Rakaraddi, Postdoctoral Fellow at Indian Institute of Science (IISc), Bengaluru and Ph.D. from NTU Singapore. Research in Computer Vision, Scene Graph Generation, Open-Vocabulary Learning, Graph Neural Networks, Continual Learning, and Few-shot Learning.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | Appan Rakaraddi",
  },
  description: siteDescription,
  keywords: [
    "Appan Rakaraddi",
    "AI Researcher",
    "Postdoctoral Fellow IISc",
    "Indian Institute of Science Bengaluru",
    "Nanyang Technological University PhD",
    "Graph Neural Networks",
    "Continual Learning",
    "Few-shot Learning",
    "Scene Graph Generation",
    "Open-Vocabulary Learning",
    "Computer Vision",
    "Multimodal Learning",
    "Vision-Language Models",
    "Deep Learning",
    "codexhammer",
  ],
  authors: [{ name: "Appan Rakaraddi", url: siteUrl }],
  creator: "Appan Rakaraddi",
  publisher: "Appan Rakaraddi",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Appan Rakaraddi — AI Researcher",
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Appan Rakaraddi — AI Researcher Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/og-image.png"],
  },
  category: "technology",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Appan Rakaraddi — AI Researcher Portfolio",
      description: siteDescription,
      inLanguage: "en-US",
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Appan Rakaraddi",
      url: siteUrl,
      email: "mailto:sprakaraddi@gmail.com",
      jobTitle: "Postdoctoral Fellow",
      worksFor: {
        "@type": "Organization",
        name: "Indian Institute of Science (IISc), Bengaluru",
      },
      alumniOf: [
        {
          "@type": "CollegeOrUniversity",
          name: "Nanyang Technological University, Singapore",
        },
        {
          "@type": "CollegeOrUniversity",
          name: "National Institute of Technology, Surat",
        },
      ],
      knowsAbout: [
        "Graph Neural Networks",
        "Continual Learning",
        "Few-shot Learning",
        "Computer Vision",
        "Scene Graph Generation",
        "Open-Vocabulary Learning",
        "Multimodal Learning",
        "Large Language Models",
      ],
      sameAs: ["https://github.com/codexhammer"],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
