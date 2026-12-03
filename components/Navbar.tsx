"use client";

/*
 * Name:        Simon Waites, Jon Ibarlin, Jinglin He
 * Date:        2026-12-03
 * Program:     Static navigation bar for the IMR movie portal.
 * Description: This component is the site-wide navigation bar shown at the top
 *              of every page. It takes no inputs apart from the current URL,
 *              which it reads from the Next.js router. Processing compares the
 *              URL with each link so the current page can be highlighted. The
 *              output is a sticky header with the company name and links to
 *              the movie list and the Add Movie page.
 */

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { href: "/", label: "Movies" },
  { href: "/Add", label: "Add Movie" },
];

const Navbar = () => {
  const pathname = usePathname();

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link href="/" className="navbar__brand">
          <span aria-hidden="true">🎬</span> IMR
        </Link>

        <nav aria-label="Main navigation">
          <ul className="navbar__links">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={pathname === link.href ? "is-active" : undefined}
                  aria-current={pathname === link.href ? "page" : undefined}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
