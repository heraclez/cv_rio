import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://rioerixchon.my.id"),
  title: "Reunard Rio E.K — Personal Desktop & Interactive CV (Windows 98)",
  description:
    "Portofolio dan CV interaktif bertema Windows 98 dari Reunard Rio E.K. Web Developer & IT Specialist.",
  keywords: [
    "Reunard Rio",
    "Rio CV",
    "Web Developer",
    "Backend Developer",
    "CodeIgniter",
    "PHP",
    "MySQL",
    "PostgreSQL",
    "Linux Ubuntu CentOS",
    "LSP Telematika",
    "Windows 98 Portfolio",
  ],
  authors: [{ name: "Reunard Rio E.K" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Reunard Rio E.K — Personal Desktop & Interactive CV",
    description:
      "Jelajahi pengalaman kerja, portofolio proyek, keahlian, dan sertifikasi Reunard Rio E.K dalam desktop interaktif Windows 98.",
    type: "website",
    locale: "id_ID",
    url: "/",
    images: [
      {
        url: "/rio-avatar.png",
        width: 260,
        height: 290,
        alt: "Reunard Rio E.K",
      },
    ],
  },
  icons: {
    icon: "/icon.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#008080",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
