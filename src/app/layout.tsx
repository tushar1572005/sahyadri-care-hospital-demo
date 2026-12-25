import type { Metadata } from "next";
import { Inter, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { HospitalProvider } from "@/components/HospitalProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sahyadri Care Hospital — Demo Multi-Specialty Hospital Website",
  description:
    "Interactive demo hospital website with trilingual rate card (Marathi, Hindi, English), 1-click printable notice board, doctor directory, 11-point Patients' Rights Charter, safe WhatsApp enquiry, and role-based admin panel.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${devanagari.variable}`}>
      <body className="min-h-screen antialiased bg-slate-50 text-slate-900">
        <HospitalProvider>{children}</HospitalProvider>
      </body>
    </html>
  );
}
