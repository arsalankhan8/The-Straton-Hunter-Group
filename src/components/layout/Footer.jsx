import { brand, footerColumns, links } from '../../data/content';
import { Button, Container, Icon, Link } from '../ui';
import '../../styles/footer.css';

export function Footer() {
  return (
    <footer className="site-footer surface-dark">
      <Container>
        <div className="footer-invitation">
          <div>
            <p className="footer-invitation-label">A conversation is a good place to start.</p>
            <h2>Your next move, made clearer.</h2>
          </div>
          <div className="footer-contact-actions">
            <Link href={links.contact} className="footer-inquiry">
              Send an inquiry <Icon name="arrow" />
            </Link>
            <Button href={links.booking} variant="lime" arrow>
              Book a Discovery Call
            </Button>
          </div>
        </div>

        <div className="footer-directory">
          <div className="footer-brand">
            <Link href="/" aria-label={`${brand.name} — home`} className="footer-logo-link">
              <img src={brand.logoLight} alt={brand.name} width="200" height="41" loading="lazy" />
            </Link>
            <p>
              Executive expertise. Intelligent diagnostics. Lasting transformation.
              Franchise growth, food &amp; beverage manufacturing, and M&amp;A advisory.
            </p>
            <div className="footer-location">
              <Icon name="pin" />
              <span>{brand.location}</span>
            </div>
          </div>

          {footerColumns.map((column) => (
            <nav key={column.title} aria-label={`Footer ${column.title}`} className="footer-nav">
              <h2>{column.title}</h2>
              <ul>
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} newTab={link.newTab} className="footer-nav-link">
                      <span>{link.label}</span>
                      <Icon name="arrow" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="footer-signature">
          <p>Listen. Learn. Communicate.</p>
          <Link href={links.linkedin} newTab className="footer-social" aria-label="Follow The StratonHunter Group on LinkedIn">
            <Icon name="linkedin" />
            <span>Follow our thinking</span>
            <Icon name="arrow" />
          </Link>
        </div>

        <div className="footer-legal">
          <p>© 2026 {brand.name}. All rights reserved.</p>
          <div>
            <Link href={links.privacy}>Privacy Policy</Link>
            <Link href="#top" className="footer-back-top">
              Back to top <span aria-hidden="true">↑</span>
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
