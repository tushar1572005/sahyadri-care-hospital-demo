import type { Metadata } from "next";
import "./globals.css";
import { HospitalProvider } from "@/components/HospitalProvider";

export const metadata: Metadata = {
  title: "Sahyadri Care Hospital — Multi-Specialty Hospital & Transparent Rate Card",
  description:
    "Demo multi-specialty hospital website featuring an editorial medical design, trilingual public rate card (Marathi, Hindi, English), printable notice board, doctor directory, 11-point Patients' Rights Charter, and role-based staff admin portal.",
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
          href="https://fonts.googleapis.com/css2?family=EB+Garamond:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=Noto+Sans+Devanagari:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased bg-white text-[#1A1F2B]">
        <HospitalProvider>{children}</HospitalProvider>
      </body>
    </html>
  );
}
