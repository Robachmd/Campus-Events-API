import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Campus Fair | Discover Campus Events",
  description: "Discover, explore, and create events happening around your campus.",
};

function Header() {
  return (
    <header className="site-header">
      <div className="container header-content">
        <Link href="/" className="brand">
          <span className="brand-icon">C</span>
          <span>Campus<span className="brand-highlight">Fair</span></span>
        </Link>

        <nav className="main-nav">
          <Link href="/" className="nav-link">Home</Link>
          <Link href="/events" className="nav-link">Events</Link>
          <Link href="/events/create" className="nav-link">Create Event</Link>
        </nav>

        <div className="header-actions">
          <Link href="/login" className="login-link">Log in</Link>
          <Link href="/register" className="button button-primary header-button">
            Get Started
          </Link>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-content">
        <div className="footer-brand">
          <Link href="/" className="brand footer-logo">
            <span className="brand-icon">C</span>
            <span>Campus<span className="brand-highlight">Fair</span></span>
          </Link>
          <p>Bringing campus communities together, one event at a time.</p>
        </div>

        <div className="footer-links">
          <div>
            <h3>Explore</h3>
            <Link href="/">Home</Link>
            <Link href="/events">Browse Events</Link>
          </div>

          <div>
            <h3>Participate</h3>
            <Link href="/events/create">Create Event</Link>
            <Link href="/register">Join Campus Fair</Link>
            <Link href="/login">Log in</Link>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
      <p>© 2026 Campus Fair. All rights reserved.</p>        <p>Made for campus communities.</p>
      </div>
    </footer>
  );
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}