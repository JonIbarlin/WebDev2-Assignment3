"use client";

/*
 * Name:        Simon Waites, Jon Ibarlin, Jinglin He
 * Date:        2026-12-03
 * Program:     Navigation bar with role-based auth controls for IMR portal.
 * Description: This component renders the sticky top navigation bar across all
 *              pages. Inputs are the current URL pathname and AuthContext state
 *              (user, role, isAdmin, signOut). Processing conditionally displays
 *              the Add Movie link for admins and Sign In/Out controls. Output is
 *              the responsive header bar with active route highlighting.
 */

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

const Navbar = () => {
  const pathname = usePathname();
  const { user, role, isAdmin, signOut } = useAuth();

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link href="/" className="navbar__brand">
          <span aria-hidden="true">🎬</span> IMR
        </Link>

        <nav aria-label="Main navigation">
          <ul className="navbar__links" style={{ alignItems: "center" }}>
            <li>
              <Link
                href="/"
                className={pathname === "/" ? "is-active" : undefined}
                aria-current={pathname === "/" ? "page" : undefined}
              >
                Movies
              </Link>
            </li>

            {/* Only admins can access Add Movie */}
            {isAdmin && (
              <li>
                <Link
                  href="/Add"
                  className={pathname === "/Add" ? "is-active" : undefined}
                  aria-current={pathname === "/Add" ? "page" : undefined}
                >
                  Add Movie
                </Link>
              </li>
            )}

            {/* Auth status and Sign In / Out button */}
            {user ? (
              <>
                <li>
                  <span className="badge" style={{ textTransform: "uppercase" }}>
                    {user.email} ({role})
                  </span>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={signOut}
                    className="btn btn--secondary"
                    style={{ padding: "0.35rem 0.75rem" }}
                  >
                    Sign Out
                  </button>
                </li>
              </>
            ) : (
              <li>
                <Link
                  href="/Login"
                  className={pathname === "/Login" ? "is-active" : undefined}
                >
                  Sign In
                </Link>
              </li>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;