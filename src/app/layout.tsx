import type { Metadata } from "next";
import "./globals.css";
import { HospitalProvider } from "@/components/HospitalProvider";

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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Noto+Sans+Devanagari:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased bg-slate-50 text-slate-900">
        <HospitalProvider>{children}</HospitalProvider>
      </body>
    </html>
  );
}
