import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-neutral-950 text-neutral-300">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          
          {/* Brand / Description */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-white">
              PH9 (PowerHouse9ja)
            </h2>
            <p className="text-sm leading-relaxed text-neutral-400">
              PH9 is a technology-driven participation platform designed to
              enable transparent, rule-based engagement using a unique lifetime
              identity per participant.
            </p>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase text-white">
              Company
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/#about" className="hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-white">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/terms-and-condition" className="hover:text-white">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-white">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase text-white">
              Contact Us
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="mailto:support@powerhouse9ja.com"
                  className="hover:text-white"
                >
                  support@powerhouse9ja.com
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase text-white">
              Social
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  X (Twitter)
                </a>
              </li>
              <li>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  Facebook
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="my-10 h-px bg-neutral-800" />

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between gap-4 text-sm text-neutral-500 md:flex-row">
          <p>
            © {new Date().getFullYear()} PH9 (PowerHouse9ja). All rights reserved.
          </p>
          <p>Built with transparency and fairness.</p>
        </div>
      </div>
    </footer>
  );
}
