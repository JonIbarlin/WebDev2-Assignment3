/*
 * Name:        Simon Waites, Jon Ibarlin, Jinglin He
 * Date:        2026-12-03
 * Program:     404 page.
 * Description: This page is shown when a visitor opens a URL that does not
 *              exist. It has no inputs. Processing is handled automatically by
 *              Next.js, which renders this component for unknown routes. The
 *              output is a short message with a link back to the movie list.
 */

import Link from "next/link";

export default function NotFound() {
  return (
    <div className="empty-state">
      <h1 className="page-title">404 - Page not found</h1>
      <Link href="/" className="btn btn--secondary">
        Back to the movie list
      </Link>
    </div>
  );
}
