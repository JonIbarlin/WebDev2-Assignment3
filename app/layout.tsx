/*
 * Name:        Simon Waites, Jon Ibarlin, Jinglin He
 * Date:        2026-12-03
 * Program:     Root layout for the IMR movie portal.
 * Description: This file wraps every page in the same page frame. It receives
 *              the current page as `children` from Next.js. Processing wraps
 *              the app in AuthProvider and MovieProvider so authentication state
 *              and Supabase movie records are available site-wide. Output is
 *              the complete HTML document with Navbar and Footer.
 */

import type { Metadata } from "next";
import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { AuthProvider } from "@/context/AuthContext";
import { MovieProvider } from "@/context/MovieContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "IMR Movies",
  description: "Internet Movies Rental Company movie management portal",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <MovieProvider>
            <Navbar />
            <main className="container main">{children}</main>
            <Footer />
          </MovieProvider>
        </AuthProvider>
      </body>
    </html>
  );
}