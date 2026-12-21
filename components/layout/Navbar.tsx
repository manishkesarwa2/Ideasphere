"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Logo from "@/components/ui/Logo";
import Icon from "@/components/ui/Icon";
import { mainNav, solutionsNav, pillars } from "@/data/site";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLLIElement>(null);

  // Close menus on route change
  useEffect(() => {
    setOpen(false);
    setSolutionsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape closes menus; outside click closes the solutions dropdown
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSolutionsOpen(false);
        setOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setSolutionsOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname?.startsWith(href));

  const desktopLinks = mainNav.filter((l) => l.href !== "/");

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "border-b border-white/10 bg-navy-950/65 backdrop-blur-2xl backdrop-saturate-150" : "border-b border-transparent bg-navy-950/40 backdrop-blur-md"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-navy-900"
      >
        Skip to content
      </a>
      <div className="container-site flex h-[72px] items-center justify-between gap-6">
        <Link href="/" aria-label="Ideasphere home" className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {desktopLinks.map((link) =>
              link.href === "/solutions" ? (
                <li key={link.href} className="relative" ref={menuRef}>
                  <button
                    type="button"
                    aria-expanded={solutionsOpen}
                    aria-controls="solutions-menu"
                    onClick={() => setSolutionsOpen((v) => !v)}
                    className={`inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition ${
                      isActive("/solutions") ? "text-white" : "text-navy-200 hover:text-white"
                    }`}
                  >
                    Solutions
                    <Icon name="chevron-down" className={`h-4 w-4 transition ${solutionsOpen ? "rotate-180" : ""}`} />
                  </button>
                  <div
                    id="solutions-menu"
                    hidden={!solutionsOpen}
                    className="absolute left-1/2 top-full mt-3 w-[620px] -translate-x-1/2 rounded-2xl border border-white/10 bg-navy-900/80 p-3 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)] backdrop-blur-xl"
                  >
                    <ul className="grid grid-cols-2 gap-1">
                      {solutionsNav.map((item, i) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            className="flex gap-3 rounded-xl p-3 transition hover:bg-white/[0.06]"
                          >
                            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-electric-300">
                              <Icon name={pillars[i].icon} className="h-[18px] w-[18px]" />
                            </span>
                            <span>
                              <span className="block text-sm font-semibold text-white">{item.label}</span>
                              <span className="mt-0.5 block text-[13px] leading-snug text-navy-200">{item.description}</span>
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <Link
                      href="/solutions"
                      className="mt-2 flex items-center justify-between rounded-xl border-t border-white/10 px-3 pb-1 pt-3 text-sm font-medium text-electric-300 hover:text-white"
                    >
                      View all solutions
                      <Icon name="arrow-right" className="h-4 w-4" />
                    </Link>
                  </div>
                </li>
              ) : (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={`rounded-full px-3.5 py-2 text-sm font-medium transition ${
                      isActive(link.href) ? "text-white" : "text-navy-200 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              )
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden rounded-lg bg-gradient-to-r from-electric-500 to-violet-500 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_-10px_rgba(59,100,255,0.7)] transition hover:from-electric-600 hover:to-violet-600 sm:inline-flex"
          >
            Let&apos;s Talk
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white lg:hidden"
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <Icon name={open ? "close" : "menu"} className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="h-[calc(100dvh-72px)] overflow-y-auto border-t border-white/10 bg-navy-950 lg:hidden"
      >
        <nav aria-label="Mobile" className="container-site py-6">
          <ul className="space-y-1">
            {mainNav.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className="block rounded-xl px-3 py-3 text-lg font-medium text-white hover:bg-white/[0.06]"
                >
                  {link.label}
                </Link>
                {link.href === "/solutions" && (
                  <ul className="mb-2 ml-3 border-l border-white/10 pl-3">
                    {solutionsNav.map((s) => (
                      <li key={s.href}>
                        <Link href={s.href} className="block rounded-lg px-3 py-2 text-[15px] text-navy-200 hover:text-white">
                          {s.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <Link
            href="/contact"
            className="mt-6 flex w-full items-center justify-center rounded-lg bg-gradient-to-r from-electric-500 to-violet-500 px-5 py-3.5 font-semibold text-white"
          >
            Let&apos;s Talk
          </Link>
        </nav>
      </div>
    </header>
  );
}
