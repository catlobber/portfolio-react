"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Awards", href: "/awards" },
  { label: "Skills", href: "/skills" },
  { label: "Contact", href: "/contact" },
  { label: "Interests", href: "/interests" },
];

function subscribeToTheme(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener("portfolio-theme-change", onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener("portfolio-theme-change", onStoreChange);
  };
}

function getThemeSnapshot() {
  return localStorage.getItem("portfolio-theme") === "dark";
}

function getServerThemeSnapshot() {
  return false;
}

export default function SiteHeader() {
  const pathname = usePathname();
  const isDark = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("dark-mode", isDark);
  }, [isDark]);

  function toggleTheme() {
    const nextTheme = !isDark;
    localStorage.setItem("portfolio-theme", nextTheme ? "dark" : "light");
    window.dispatchEvent(new Event("portfolio-theme-change"));
  }

  return (
    <header className="site-header">
      <div className="container nav-wrapper">
        <Link className="brand" href="/" aria-label="Darryl Eason home">
          <span className="brand-mark">DE</span>
          <span>darryl_eason</span>
        </Link>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
        >
          <span className="sr-only">Toggle navigation</span>
          <span />
          <span />
          <span />
        </button>

        <button
          className="theme-toggle"
          type="button"
          aria-pressed={isDark}
          onClick={toggleTheme}
        >
          <span aria-hidden="true">{isDark ? "☀" : "☾"}</span>{" "}
          {isDark ? "Light mode" : "Dark mode"}
        </button>

        <nav
          id="primary-navigation"
          className={`primary-navigation${isMenuOpen ? " is-open" : ""}`}
          aria-label="Primary navigation"
        >
          {navigation.map(({ label, href }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                className={isActive ? "active" : undefined}
                href={href}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setIsMenuOpen(false)}
              >
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
