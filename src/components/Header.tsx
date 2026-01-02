import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, User, ShoppingBag, Menu, X } from "lucide-react";

const navigationItems = [
  { label: "Wedding Rings", path: "/" },
  { label: "Diamonds & Gemstones", path: "/diamonds-gemstones" },
  { label: "Jewellery", path: "/jewellery" },
  { label: "Timepieces", path: "/timepieces" },
  { label: "Brands", path: "/brands" },
  { label: "About Us", path: "/about-us" },
];

const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-20 lg:h-24">
          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 -ml-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5 text-foreground" />
            ) : (
              <Menu className="w-5 h-5 text-foreground" />
            )}
          </button>

          {/* Logo */}
          <div className="flex-1 lg:flex-none text-center lg:text-left">
            <Link to="/" className="inline-block">
              <h1 className="font-serif text-2xl lg:text-3xl font-semibold tracking-wide text-foreground">
                Asif Jewellery<span className="text-gold">.</span>
              </h1>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center justify-center flex-1 gap-8">
            {navigationItems.map((item) => (
              <Link
                key={item.label}
                to={item.path}
                className="luxury-underline text-xs font-sans font-medium tracking-wide-luxury uppercase text-foreground/80 hover:text-foreground transition-colors duration-300"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Icons */}
          <div className="flex items-center gap-4 lg:gap-6">
            <button
              className="p-2 text-foreground/70 hover:text-foreground transition-colors duration-300"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden absolute top-full left-0 w-full bg-background border-b border-border transition-all duration-300 ${
          mobileMenuOpen
            ? "opacity-100 visible translate-y-0"
            : "opacity-0 invisible -translate-y-2"
        }`}
      >
        <nav className="container mx-auto px-4 py-6">
          <ul className="space-y-4">
            {navigationItems.map((item) => (
              <li key={item.label}>
                <Link
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-sm font-sans font-medium tracking-wide-luxury uppercase text-foreground/80 hover:text-foreground transition-colors duration-300 py-2"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
