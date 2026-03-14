export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer id="contact" className="bg-[#1a1a2e] text-gray-300 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-10 pb-10 border-b border-gray-700">
          {/* Col 1: About */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/assets/generated/gp-logo-transparent.dim_120x120.png"
                alt="Logo"
                className="w-12 h-12 object-contain"
              />
              <div>
                <h3 className="font-display font-bold text-white text-lg leading-tight">
                  Adarsh Gram Panchayat
                </h3>
                <p className="text-saffron text-xs">Smart Digital Portal</p>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <p className="flex items-start gap-2">
                <i className="fas fa-map-marker-alt text-saffron mt-1" />
                Adarshwadi Gram Panchayat Office,
                <br />
                Nagpur District, Maharashtra — 441XXX
              </p>
              <p className="flex items-center gap-2">
                <i className="fas fa-envelope text-saffron" />
                <a
                  href="mailto:info@adarshgram.in"
                  className="hover:text-saffron transition-colors"
                >
                  info@adarshgram.in
                </a>
              </p>
              <p className="flex items-center gap-2">
                <i className="fas fa-phone text-saffron" />
                07122-234567
              </p>
            </div>
            {/* Social icons */}
            <div className="flex gap-3 mt-5">
              {[
                { icon: "fa-brands fa-facebook-f", href: "#" },
                { icon: "fa-brands fa-x-twitter", href: "#" },
                { icon: "fa-brands fa-youtube", href: "#" },
                { icon: "fa-brands fa-whatsapp", href: "#" },
              ].map((s) => (
                <a
                  key={s.icon}
                  href={s.href}
                  className="w-9 h-9 bg-gray-700 hover:bg-saffron rounded-full flex items-center justify-center transition-colors duration-200"
                >
                  <i className={`${s.icon} text-white text-sm`} />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="font-bold text-white text-lg mb-4 font-display">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {[
                ["Home", "#home"],
                ["About Village", "#about"],
                ["Citizen Services", "#services"],
                ["Government Schemes", "#schemes"],
                ["Gallery", "#gallery"],
                ["Contact Us", "#contact"],
              ].map(([label, href]) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-sm hover:text-saffron transition-colors flex items-center gap-2"
                  >
                    <i className="fas fa-chevron-right text-saffron text-xs" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Government Portals */}
          <div>
            <h4 className="font-bold text-white text-lg mb-4 font-display">
              Government Portals
            </h4>
            <ul className="space-y-2">
              {[
                ["India.gov.in", "https://india.gov.in"],
                ["MyGov.in", "https://mygov.in"],
                ["Digital India", "https://digitalindia.gov.in"],
                ["Maharashtra Government", "https://maharashtra.gov.in"],
                ["PMGSY — Rural Roads", "https://pmgsy.nic.in"],
                ["e-Gram Swaraj", "https://egramswaraj.gov.in"],
              ].map(([label, href]) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm hover:text-saffron transition-colors flex items-center gap-2"
                  >
                    <i className="fas fa-external-link-alt text-saffron text-xs" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <p>
            © {year} Adarsh Gram Panchayat. All Rights Reserved | Designed under
            Digital India Initiative
          </p>
          <p>
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-saffron hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
