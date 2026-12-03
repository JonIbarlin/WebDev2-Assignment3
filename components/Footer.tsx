/*
 * Name:        Simon Waites, Jon Ibarlin, Jinglin He
 * Date:        2026-12-03
 * Program:     Footer for the IMR movie portal.
 * Description: This component is the site-wide footer shown at the bottom of
 *              every page. It has no inputs. Processing only reads the current
 *              year so the copyright line never goes out of date. The output
 *              is a footer with the company description, contact details
 *              (email, phone and address) and quick links.
 *              NOTE: the contact details below are placeholders.
 */

import Link from "next/link";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__grid">
        {/* Company information */}
        <section>
          <h2 className="footer__heading">Internet Movies Rental Company</h2>
          <p>
            Your one-stop shop for renting the movies you love, from timeless
            classics to the latest releases.
          </p>
        </section>

        {/* Contact information */}
        <section>
          <h2 className="footer__heading">Contact us</h2>
          <address>
            <p>123 Cinema Street, Toronto, ON</p>
            <p>
              <a href="mailto:support@imr-movies.example">
                support@imr-movies.example
              </a>
            </p>
            <p>
              <a href="tel:+14165550123">(416) 555-0123</a>
            </p>
          </address>
        </section>

        {/* Quick links */}
        <section>
          <h2 className="footer__heading">Quick links</h2>
          <ul>
            <li>
              <Link href="/">Movie list</Link>
            </li>
            <li>
              <Link href="/Add">Add a movie</Link>
            </li>
          </ul>
        </section>
      </div>

      <p className="footer__legal">
        © {currentYear} Internet Movies Rental Company. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
