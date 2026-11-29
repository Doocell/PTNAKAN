"use client";

import { useEffect, useRef, useState } from "react";
import { NakanIcon } from "@/components/Icons";

const NAV_ITEMS = [
  { href: "#tentang-kami", label: "Tentang Kami" },
  { href: "#solusi", label: "Solusi" },
  { href: "#cara-kerja", label: "Cara Kerja" },
  { href: "#visi-misi", label: "Visi & Misi" }
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("");
  const menuBtnRef = useRef(null);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.querySelector(item.href)
    ).filter(Boolean);

    if (!("IntersectionObserver" in window) || sections.length === 0) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 160) {
          setActiveHash("");
          return;
        }
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveHash(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-28% 0px -58% 0px" }
    );

    function onScrollTopCheck() {
      if (window.scrollY < 160) {
        setActiveHash("");
      }
    }

    window.addEventListener("scroll", onScrollTopCheck, { passive: true });
    for (const section of sections) {
      observer.observe(section);
    }

    return () => {
      window.removeEventListener("scroll", onScrollTopCheck);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    function onKeyDown(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  function openPortal(event) {
    setMenuOpen(false);
    window.dispatchEvent(
      new CustomEvent("nakan:open-dialog", {
        detail: {
          dialogId: "dialog-portal",
          trigger: event.currentTarget
        }
      })
    );
  }

  return (
    <header className="site-header" id="top">
      <div className="container header-inner">
        <a
          href="#hero"
          className="brand-mark"
          aria-label="PT NAKAN Agriteknologi Nusantara, kembali ke bagian atas"
        >
          <span className="brand-name">NAKAN</span>
          <span className="brand-sub">Agriteknologi</span>
        </a>

        <nav className="desktop-nav" aria-label="Navigasi utama">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={
                activeHash === item.href ? "nav-link is-active" : "nav-link"
              }
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a href="#konsultasi" className="btn btn-header-cta">
            Konsultasi Gratis
          </a>

          <button
            type="button"
            className="account-trigger"
            aria-label="Buka Portal Mitra Peternak"
            onClick={openPortal}
          >
            <span className="account-avatar" aria-hidden="true">
              <NakanIcon name="person" size={18} />
            </span>
          </button>

          <button
            ref={menuBtnRef}
            type="button"
            className="mobile-menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-panel"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <NakanIcon name={menuOpen ? "close" : "menu"} size={20} />
            <span>Menu</span>
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          className="mobile-nav-panel"
          id="mobile-nav-panel"
          aria-label="Navigasi seluler"
        >
          <div className="container mobile-nav-inner">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="mobile-nav-link"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#konsultasi"
              className="btn btn-green mobile-nav-cta"
              onClick={() => setMenuOpen(false)}
            >
              Konsultasi Gratis
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
