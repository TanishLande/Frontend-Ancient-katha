// app/components/Footer.tsx
export default function Footer() {
  const footerLinks = [
    { label: 'Privacy', href: '#' },
    { label: 'Terms', href: '#' },
    { label: 'Contact', href: '#' },
    { label: 'Donate', href: '#' },
  ];

  return (
    <footer className="footer">
      <p className="footer-text">ॐ May these ancient tales illuminate your path</p>
      <div className="footer-links">
        {footerLinks.map((link) => (
          <a key={link.label} href={link.href}>
            {link.label}
          </a>
        ))}
      </div>

      <style jsx>{`
        .footer {
          text-align: center;
          padding: 40px 24px;
          border-top: 1px solid rgba(212, 160, 23, 0.3);
          margin-top: 60px;
          background: #0f0500;
        }

        .footer-text {
          font-size: 13px;
          color: #8b7355;
          font-family: 'Poppins', sans-serif;
          margin-bottom: 16px;
        }

        .footer-links {
          display: flex;
          justify-content: center;
          gap: 24px;
        }

        .footer-links a {
          color: #8b7355;
          text-decoration: none;
          font-size: 13px;
          font-family: 'Poppins', sans-serif;
          transition: color 0.3s;
        }

        .footer-links a:hover {
          color: #d4a017;
        }
      `}</style>
    </footer>
  );
}