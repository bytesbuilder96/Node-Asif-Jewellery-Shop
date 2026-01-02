import { Instagram, Facebook, Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-charcoal text-ivory">
      {/* Main Footer */}
      <div className="container mx-auto px-4 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h2 className="font-serif text-2xl font-semibold tracking-wide mb-6">
              LUXE<span className="text-gold">.</span>
            </h2>
            <p className="font-sans text-sm font-light text-ivory/70 leading-relaxed mb-6">
              Crafting timeless pieces that celebrate life's most precious moments since 1985.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-ivory/30 flex items-center justify-center text-ivory/60 hover:text-gold hover:border-gold transition-colors duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-ivory/30 flex items-center justify-center text-ivory/60 hover:text-gold hover:border-gold transition-colors duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-sans text-xs font-medium tracking-luxury uppercase mb-6">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {['Wedding Rings', 'Engagement Rings', 'Diamonds', 'Fine Jewellery', 'Gift Guide'].map(
                (link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="font-sans text-sm font-light text-ivory/60 hover:text-gold transition-colors duration-300"
                    >
                      {link}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="font-sans text-xs font-medium tracking-luxury uppercase mb-6">
              Customer Care
            </h3>
            <ul className="space-y-3">
              {['Shipping Information', 'Returns & Exchanges', 'Ring Size Guide', 'Care Instructions', 'FAQs'].map(
                (link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="font-sans text-sm font-light text-ivory/60 hover:text-gold transition-colors duration-300"
                    >
                      {link}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-sans text-xs font-medium tracking-luxury uppercase mb-6">
              Visit Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span className="font-sans text-sm font-light text-ivory/60">
                  123 Luxury Avenue<br />New York, NY 10001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <a
                  href="tel:+1234567890"
                  className="font-sans text-sm font-light text-ivory/60 hover:text-gold transition-colors duration-300"
                >
                  +1 (234) 567-890
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <a
                  href="mailto:hello@luxe.com"
                  className="font-sans text-sm font-light text-ivory/60 hover:text-gold transition-colors duration-300"
                >
                  hello@luxe.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-ivory/10">
        <div className="container mx-auto px-4 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-sans text-xs font-light text-ivory/50">
              © 2024 LUXE. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a
                href="#"
                className="font-sans text-xs font-light text-ivory/50 hover:text-gold transition-colors duration-300"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="font-sans text-xs font-light text-ivory/50 hover:text-gold transition-colors duration-300"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
