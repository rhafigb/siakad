import type { Metadata } from "next";
import { Montserrat } from "next/font/google"; // Import font
import "./globals.css";

// Konfigurasi Font: Pastikan variable-nya sama dengan yang di CSS
const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat", // Kunci utama agar terdeteksi di Tailwind v4
  weight: ["300", "400", "500", "600", "700"], // Load semua ketebalan yang dibutuhkan
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sistem Informasi Akademik - Universitas Siliwangi",
  description: "Portal Akademik Terintegrasi Universitas Siliwangi",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      {/* PENTING: 
         1. montserrat.variable -> Menyuntikkan var(--font-montserrat) ke HTML
         2. antialiased -> Membuat font Montserrat terlihat halus dan tajam
      */}
      <body className={`${montserrat.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}