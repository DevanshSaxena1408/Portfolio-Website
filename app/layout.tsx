import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Devansh Tech Metropolis | AI Software Developer & Cloud Engineer",
  description:
    "Welcome to Devansh Tech Metropolis — an immersive 3D portfolio experience. Explore a futuristic city built by Devansh Om Saxena, AI Software Developer at Nokia, specializing in Cloud Computing, LLM systems, and scalable platforms.",
  keywords: [
    "Devansh Om Saxena",
    "AI Software Developer",
    "Cloud Computing",
    "Portfolio",
    "3D Portfolio",
    "Nokia",
    "React",
    "Next.js",
    "LLM",
    "RAG",
    "Three.js",
    "Interactive Portfolio",
    "Futuristic Portfolio",
    "Software Engineer",
  ],
  authors: [{ name: "Devansh Om Saxena", url: "https://github.com/Devaofficial1408" }],
  creator: "Devansh Om Saxena",
  publisher: "Devansh Om Saxena",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    title: "Devansh Tech Metropolis",
    description:
      "An immersive 3D city portfolio — AI Software Developer, Cloud Engineer, Full Stack Developer. Explore, interact, and discover.",
    type: "website",
    locale: "en_IN",
    siteName: "Devansh Tech Metropolis",
  },
  twitter: {
    card: "summary_large_image",
    title: "Devansh Tech Metropolis",
    description:
      "Explore my 3D portfolio city — AI, Cloud, Full Stack Engineering by Devansh Om Saxena.",
    creator: "@devanshom",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#020408",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@300;400;500&family=Outfit:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </head>
      <body
        style={{
          margin: 0,
          padding: 0,
          overflow: "hidden",
          background: "#020408",
        }}
      >
        {children}
      </body>
    </html>
  );
}
