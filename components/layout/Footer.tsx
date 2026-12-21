import Link from "next/link";
import Logo from "@/components/ui/Logo";
import NewsletterForm from "./NewsletterForm";
import { company, solutionsNav } from "@/data/site";

const companyLinks = [
  { href: "/about", label: "About Us" },
  { href: "/how-we-work", label: "How We Work" },
  { href: "/work", label: "Our Work" },
  { href: "/industries", label: "Industries" },
  { href: "/insights", label: "Insights" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-950">
      <div className="container-site py-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-12">
          <div className="col-span-2 lg:col-span-4">
            <Logo />
            <p className="mt-5 max-w-sm leading-relaxed text-navy-200">
              An AI-powered business transformation and growth studio. We help businesses build digital products, adopt AI, automate operations and acquire customers.
            </p>
          </div>

          <nav aria-label="Solutions" className="lg:col-span-2">
            <h2 className="font-sans text-sm font-semibold text-white">Solutions</h2>
            <ul className="mt-3 text-sm">
              {solutionsNav.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="block py-1.5 text-navy-200 transition hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company" className="lg:col-span-2">
            <h2 className="font-sans text-sm font-semibold text-white">Company</h2>
            <ul className="mt-3 text-sm">
              {companyLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="block py-1.5 text-navy-200 transition hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 lg:col-span-4">
            <h2 className="font-sans text-sm font-semibold text-white">Contact</h2>
            <address className="mt-3 space-y-0 text-sm not-italic text-navy-200">
              <p>
                <a href={`mailto:${company.email}`} className="inline-block py-1.5 transition hover:text-white">
                  {company.email}
                </a>
              </p>
              <p>
                <a href={`tel:${company.phone.replace(/[^+\d]/g, "")}`} className="inline-block py-1.5 transition hover:text-white">
                  {company.phone}
                </a>
              </p>
              <p className="py-1.5">
                {company.city}, {company.country}
              </p>
            </address>
            <h2 className="mt-8 font-sans text-sm font-semibold text-white">Insights by email</h2>
            <p className="mt-2 text-sm text-navy-200">Occasional, practical notes on AI, product and growth.</p>
            <div className="mt-4">
              <NewsletterForm id="footer-newsletter" />
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-8 text-sm text-navy-300 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {company.legalName}. All rights reserved.
          </p>
          <p>{company.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
