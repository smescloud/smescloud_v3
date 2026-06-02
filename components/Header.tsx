"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<"services" | "solutions" | null>(null);
  const [suppressHover, setSuppressHover] = useState(false);
  const servicesOpen = activeMenu === "services";
  const solutionsOpen = activeMenu === "solutions";

  const toggleMenu = (menu: "services" | "solutions") => {
    setActiveMenu((prev) => (prev === menu ? null : menu));
  };

  const openMenu = (menu: "services" | "solutions") => {
    if (suppressHover) return;
    setActiveMenu(menu);
  };
  const closeMenus = () => setActiveMenu(null);
  const handleNavigate = () => {
    setSuppressHover(true);
    setOpen(false);
    closeMenus();
    setTimeout(() => setSuppressHover(false), 300);
  };

  // Close dropdowns on route change
  useEffect(() => {
    setOpen(false);
    closeMenus();
  }, [pathname]);

  return (
    <header className="header">
      <div className="container">
        <div className="header__content">
          <div className="header__logo">
            <Link href="/" className="header__brand gap-0 items-center" aria-label="SMEsCloud home">
              <dotlottie-wc
                className="header__logo-lottie"
                src="https://lottie.host/9481bb65-f2db-4be7-a57e-32407a4996cd/BFeeRlQXTg.lottie"
                autoplay
                loop
                aria-hidden="true"
                style={{ width: 48, height: 48, transform: 'translateX(-2px)' }}
              />
              <div className="header__brand-text leading-tight items-start" aria-hidden="true" style={{ marginLeft: "-2px", gap: 0 }}>
                <span className="block text-2xl sm:text-3xl font-black text-[#0b2a5b] leading-tight tracking-tight">SMEsCloud</span>
                <span className="block text-[12px] sm:text-xs font-medium text-slate-600 leading-[1.1] mt-0.5">
                  Enterprise Power, SMB Price
                </span>
              </div>
            </Link>
          </div>
          <nav className={`header__nav ${open ? "active" : ""}`}>
            <ul className="nav__list">
              {/* Services with dropdown */}
              <li
                className="nav__item nav__item--has-submenu"
                onMouseEnter={() => openMenu("services")}
                onMouseLeave={closeMenus}
              >
                <Link
                  href="/services"
                  className="nav__link"
                  onClick={handleNavigate}
                >
                  Services
                </Link>
                <button
                  className="nav__submenu-toggle"
                  aria-expanded={servicesOpen}
                  aria-haspopup="true"
                  aria-label="Toggle Services submenu"
                  onClick={() => toggleMenu("services")}
                  type="button"
                >
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M5 7l5 6 5-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <div
                  className={`nav__submenu ${servicesOpen ? "open" : ""}`}
                  onClickCapture={handleNavigate}
                  onMouseLeave={closeMenus}
                >
                  <Link
                    href="/services/Workspace-As-A-Service"
                    className="nav__sublink"
                    onClick={handleNavigate}
                  >
                    Workspace As a Service
                  </Link>
                </div>
              </li>

              {/* Solutions with dropdown */}
              <li
                className="nav__item nav__item--has-submenu"
                onMouseEnter={() => openMenu("solutions")}
                onMouseLeave={closeMenus}
              >
                <Link
                  href="/solutions"
                  className="nav__link"
                  onClick={handleNavigate}
                >
                  Solutions
                </Link>
                <button
                  className="nav__submenu-toggle"
                  aria-expanded={solutionsOpen}
                  aria-haspopup="true"
                  aria-label="Toggle Solutions submenu"
                  onClick={() => toggleMenu("solutions")}
                  type="button"
                >
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M5 7l5 6 5-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <div
                  className={`nav__submenu ${solutionsOpen ? "open" : ""}`}
                  onClickCapture={handleNavigate}
                  onMouseLeave={closeMenus}
                >
                  <Link href="/solutions/ai-crm" className="nav__sublink" onClick={handleNavigate}>
                    AI Powered CRM
                  </Link>
                  <Link href="/solutions/ai-erp" className="nav__sublink" onClick={handleNavigate}>
                    AI Powered ERP
                  </Link>
                </div>
              </li>
              <li className="nav__item">
                <Link className="nav__link" href="/learn" onClick={handleNavigate}>
                  Resources
                </Link>
              </li>
              <li className="nav__item"><Link className="nav__link" href="/about">About</Link></li>
              <li className="nav__item"><Link className="nav__link" href="/contact">Contact Us</Link></li>
              <li className="nav__item" aria-hidden="true" title="divider">|</li>
              <li className="nav__item"><Link className="nav__link" href="/login">Login / Register</Link></li>
            </ul>
          </nav>
          <button
            className={`header__mobile-toggle ${open ? "active" : ""}`}
            aria-label="Toggle navigation"
            onClick={() =>
              setOpen((prev) => {
                const next = !prev;
                if (!next) {
                  closeMenus();
                }
                return next;
              })
            }
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  );
}
