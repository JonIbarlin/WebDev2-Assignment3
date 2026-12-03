/*
 * Name:        Simon Waites, Jon Ibarlin, Jinglin He
 * Date:        2026-12-03
 * Program:     Root layout for the IMR movie portal.
 * Description: This file wraps every page in the same page frame. It receives
 *              the current page as `children` from Next.js. Processing places
 *              the page between the navbar and footer and wraps it in the
 *              MovieProvider so all pages share one movie list. The output is
 *              the full HTML document, including the page title and
 *              description used by browsers and search engines.
 */

import type { Metadata } from "next";
import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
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
        <MovieProvider>
          <Navbar />
          <main className="container main">{children}</main>
          <Footer />
        </MovieProvider>
      </body>
    </html>
  );
}
