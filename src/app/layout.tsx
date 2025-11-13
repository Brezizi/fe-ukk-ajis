import "@/styles/globals.css";

import { type Metadata } from "next";
import { Geist } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { Suspense } from "react";
import { Footer } from "@/components/navigation/footer";
import { MainNav } from "@/components/navigation/main-nav";
import { AuthProvider } from "@/contexts/AuthContext";
import localFont from "next/font/local";

export const metadata: Metadata = {
  title: "Job Seeker UKK",
  description: "Platform for job seekers for UKK ",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};

const generalSans = localFont({
  src: "../font/GeneralSans-Variable.ttf",
});

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${generalSans.className}`}>
      <body>
        <AuthProvider>
          <Suspense fallback={<div>Loading...</div>}>
            <MainNav />
            {children}
            <Toaster />
            <Footer />
          </Suspense>
        </AuthProvider>
      </body>
    </html>
  );
}
