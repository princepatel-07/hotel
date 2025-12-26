function Footer() {
  return (
    <footer className="bg-dark text-white pt-5 pb-3 mt-auto">
      <div className="container">

        <div className="row text-center text-md-start">

          {/* Brand / About */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold text-warning">🌟 Royal Stay</h5>
            <p className="small text-secondary">
              Experience luxury, comfort, and excellence at Royal Stay Hotel.
              Your perfect destination for unforgettable stays.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4 mb-4">
            <h6 className="fw-semibold">Quick Links</h6>
            <ul className="list-unstyled">
              <li><a href="/" className="text-white text-decoration-none">Home</a></li>
              <li><a href="/about" className="text-white text-decoration-none">About</a></li>
              <li><a href="/services" className="text-white text-decoration-none">Services</a></li>
              <li><a href="/contact" className="text-white text-decoration-none">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-md-4 mb-4">
            <h6 className="fw-semibold">Contact</h6>
            <p className="mb-1 small">📍 New York, USA</p>
            <p className="mb-1 small">📞 +1 234 567 890</p>
            <p className="mb-1 small">✉️ info@royalstay.com</p>
          </div>

        </div>

        <hr className="border-secondary" />

        {/* Bottom */}
        <div className="text-center small text-secondary">
          © 2025 Royal Stay Hotel • Luxury | Comfort | Excellence
        </div>

      </div>
    </footer>
  );
}

export default Footer;
