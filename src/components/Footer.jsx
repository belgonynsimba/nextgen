import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import crest from "../assets/images/optimized/crest-96.png";
import { ORG, PARTNER_APPLICATION_URL } from "../config/site";

const footerLinks = {
  programs: [
    { label: "Technical Training", path: "/training" },
    { label: "Career Development", path: "/students" },
    { label: "Mentorship", path: "/students" },
    { label: "Internships", path: "/training" },
    { label: "How to Apply", path: "/apply" },
  ],
  quickLinks: [
    { label: "About Us", path: "/about" },
    { label: "Students", path: "/students" },
    { label: "Partners", path: "/partners" },
    { label: "Become a Partner", href: PARTNER_APPLICATION_URL, path: "/partners#partner-form" },
    { label: "Get Involved", path: "/get-involved" },
    { label: "Donate", path: "/donate" },
  ],
};

const Footer = () => {
  return (
    <footer className="border-t-4 border-gold-400 bg-brand-950 text-blue-100">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <img src={crest} alt="" width="48" height="35" className="h-10 w-auto" loading="lazy" />
              <p className="text-lg font-bold text-white">{ORG.name}</p>
            </div>
            <p className="mt-4 leading-relaxed">
              Empowering the next generation of leaders through education and
              opportunity.
            </p>
          </div>

          <nav aria-labelledby="footer-programs">
            <h2 id="footer-programs" className="mb-4 font-semibold text-white">
              Programs
            </h2>
            <ul className="space-y-2.5">
              {footerLinks.programs.map((link) => (
                <li key={link.label}>
                  <Link to={link.path} className="hover:text-white hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-quick">
            <h2 id="footer-quick" className="mb-4 font-semibold text-white">
              Quick Links
            </h2>
            <ul className="space-y-2.5">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.label}>
                  {link.href ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white hover:underline"
                    >
                      {link.label}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    <Link to={link.path} className="hover:text-white hover:underline">
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="mb-4 font-semibold text-white">Contact Us</h2>
            <address className="space-y-3 not-italic">
              <p className="flex gap-3">
                <MapPin className="mt-0.5 h-5 w-5 flex-shrink-0 text-gold-300" aria-hidden="true" />
                <span>
                  {ORG.address.line1}
                  <br />
                  {ORG.address.line2}
                </span>
              </p>
              <p className="flex gap-3">
                <Phone className="mt-0.5 h-5 w-5 flex-shrink-0 text-gold-300" aria-hidden="true" />
                <a href={ORG.phoneHref} className="hover:text-white hover:underline">
                  {ORG.phone}
                </a>
              </p>
              <p className="flex gap-3">
                <Mail className="mt-0.5 h-5 w-5 flex-shrink-0 text-gold-300" aria-hidden="true" />
                <span className="flex flex-col gap-1">
                  {ORG.emails.map((email) => (
                    <a key={email} href={`mailto:${email}`} className="break-all hover:text-white hover:underline">
                      {email}
                    </a>
                  ))}
                </span>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-blue-200">
          <p>
            &copy; {new Date().getFullYear()} {ORG.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
