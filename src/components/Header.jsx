import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Heart } from "lucide-react";
import crest from "../assets/images/optimized/crest-96.png";
import ApplyButton from "./ui/ApplyButton";
import Button from "./ui/Button";
import { NAV_ITEMS, ORG } from "../config/site";

const navLinkClass = ({ isActive }) =>
  `whitespace-nowrap rounded-md px-2.5 py-2 text-[15px] font-medium transition-colors ${
    isActive
      ? "text-brand-800 bg-brand-50"
      : "text-gray-700 hover:text-brand-800 hover:bg-gray-50"
  }`;

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  // Close the mobile menu whenever the route changes.
  const [lastPath, setLastPath] = useState(location.pathname);
  if (location.pathname !== lastPath) {
    setLastPath(location.pathname);
    setIsMenuOpen(false);
  }

  // Escape closes the mobile menu.
  useEffect(() => {
    if (!isMenuOpen) return;
    const onKey = (e) => e.key === "Escape" && setIsMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isMenuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-brand-800 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to main content
      </a>
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-20 lg:px-8"
      >
        <Link
          to="/"
          className="flex min-w-0 items-center gap-3"
          aria-label={`${ORG.name} — home`}
        >
          <img
            src={crest}
            alt=""
            width="48"
            height="35"
            className="h-9 w-auto lg:h-11"
          />
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="truncate text-base font-bold tracking-tight text-brand-800 sm:text-lg">
              {ORG.name}
            </span>
            <span className="hidden text-xs font-medium uppercase tracking-wider text-gray-500 sm:block xl:hidden 2xl:block">
              {ORG.tagline}
            </span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-1 xl:flex">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.path}>
                <NavLink to={item.path} end={item.path === "/"} className={navLinkClass}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="ml-3 flex items-center gap-2">
            <ApplyButton size="sm" className="whitespace-nowrap">Apply Now</ApplyButton>
            <Button to="/donate" variant="success" size="sm">
              <Heart className="h-4 w-4" aria-hidden="true" />
              Donate
            </Button>
          </div>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((o) => !o)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-md text-gray-700 hover:bg-gray-100 hover:text-brand-800 xl:hidden"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
        >
          <span className="sr-only">{isMenuOpen ? "Close menu" : "Open menu"}</span>
          {isMenuOpen ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile navigation */}
      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-gray-200 bg-white shadow-lg xl:hidden"
        >
          <ul className="space-y-1 px-4 py-4">
            {NAV_ITEMS.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === "/"}
                  className={({ isActive }) =>
                    `block rounded-md px-3 py-3 text-base font-medium ${
                      isActive
                        ? "bg-brand-50 text-brand-800"
                        : "text-gray-700 hover:bg-gray-50 hover:text-brand-800"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="grid gap-3 border-t border-gray-100 px-4 py-4 sm:grid-cols-2">
            <ApplyButton className="w-full">Apply Now</ApplyButton>
            <Button to="/donate" variant="success" className="w-full">
              <Heart className="h-4 w-4" aria-hidden="true" />
              Donate
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
