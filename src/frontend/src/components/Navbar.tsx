import { useState } from "react";

const navLinks = [
  { label: "Home", href: "#home", ocid: "nav.home_link" },
  { label: "About Village", href: "#about", ocid: "nav.about_link" },
  { label: "Members", href: "#members", ocid: "nav.members_link" },
  { label: "Services", href: "#services", ocid: "nav.services_link" },
  { label: "Schemes", href: "#schemes", ocid: "nav.schemes_link" },
  { label: "News", href: "#news", ocid: "nav.news_link" },
  { label: "Development", href: "#development", ocid: "nav.development_link" },
  { label: "Gallery", href: "#gallery", ocid: "nav.gallery_link" },
  { label: "Contact", href: "#contact", ocid: "nav.contact_link" },
];

export default function Navbar({ sticky }: { sticky: boolean }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`bg-white border-b-4 border-saffron z-50 transition-shadow duration-300 ${
        sticky ? "fixed top-0 left-0 right-0 shadow-lg" : "relative"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src="/assets/generated/gp-logo-transparent.dim_120x120.png"
            alt="Gram Panchayat Logo"
            className="w-12 h-12 object-contain"
          />
          <div>
            <h1 className="text-saffron font-display font-bold text-lg leading-tight">
              Adarsh Gram Panchayat
            </h1>
            <p className="text-gov-green text-xs font-semibold">
              Nagpur District, Maharashtra
            </p>
          </div>
        </div>

        <nav className="hidden xl:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.ocid}
              href={link.href}
              data-ocid={link.ocid}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className="text-sm font-medium text-gray-700 hover:text-saffron px-2 py-1 rounded transition-colors duration-200 whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          data-ocid="nav.mobile_toggle"
          className="xl:hidden text-gray-700 hover:text-saffron p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <i className={`fas ${mobileOpen ? "fa-times" : "fa-bars"} text-xl`} />
        </button>
      </div>

      {mobileOpen && (
        <div className="xl:hidden bg-white border-t border-gray-100 shadow-lg">
          {navLinks.map((link) => (
            <a
              key={link.ocid}
              href={link.href}
              data-ocid={link.ocid}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className="block px-6 py-3 text-sm font-medium text-gray-700 hover:bg-orange-50 hover:text-saffron border-b border-gray-50 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
