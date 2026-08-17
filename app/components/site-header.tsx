"use client";

import Image from "next/image";
import { useState } from "react";
import { navigation } from "../investment-content";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <header className="site-header">
      <a
        className="site-header__brand"
        href="#top"
        aria-label="Azure Waves Investments home"
      >
        <Image
          src="/logo.png"
          alt="Azure Waves Investments LLC"
          width={1920}
          height={819}
          priority
        />
      </a>

      <nav className="desktop-nav" aria-label="Primary navigation">
        {navigation.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>

      <a className="button button--light header-cta" href="#investments">
        Explore Opportunities
      </a>

      <button
        className="menu-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close navigation" : "Open navigation"}
        onClick={() => setOpen((value) => !value)}
      >
        <span />
        <span />
      </button>

      {open ? (
        <nav
          id="mobile-menu"
          className="mobile-nav"
          aria-label="Mobile navigation"
        >
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
          <a className="mobile-nav__cta" href="#investments" onClick={closeMenu}>
            Explore Opportunities
          </a>
        </nav>
      ) : null}
    </header>
  );
}
