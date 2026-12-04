/*
 * Name:        Simon Waites, Jon Ibarlin, Jinglin He
 * Date:        2026-12-03
 * Program:     Static footer component for the IMR movie portal.
 * Description: This component renders the site-wide footer displayed at the
 *              bottom of every page. It takes no props or external inputs.
 *              Processing structures the Internet Movies Rental Company name,
 *              contact details, and copyright year into semantic HTML. Output is
 *              the styled footer bar anchored beneath the main page content.
 */

// Major Section: Footer Component Definition
const Footer = () => {
  const currentYear = 2026;

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <p className="footer__brand">
            <strong>Internet Movies Rental Company (IMR)</strong>
          </p>
          <p className="footer__copy">
            &copy; {currentYear} IMR. All rights reserved.
          </p>
        </div>

        <div className="footer__contact">
          <p>1301 16 Ave NW, Calgary, AB T2M 0L4</p>
          <p>Phone: (403) 555-0148 &middot; Email: support@imrmovies.ca</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;