import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { navLinks, siteConfig } from "../../data/site";
import { useLockBodyScroll } from "../../hooks/useLockBodyScroll";
import { Button } from "../ui/Button";
import { Container } from "../ui/Container";
import { Wordmark } from "../ui/Wordmark";
import styles from "./Header.module.css";

/** Site header with desktop nav and a mobile menu. */
export function Header() {
  const { pathname } = useLocation();
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const menuOpen = menuPath === pathname;

  useLockBodyScroll(menuOpen);

  const closeMenu = () => setMenuPath(null);
  const toggleMenu = () => setMenuPath((current) => (current === pathname ? null : pathname));

  return (
    <header className={styles.header}>
      <Container className={styles.inner}>
        <NavLink
          className={styles.brand}
          to="/"
          aria-label={`${siteConfig.name} home`}
          onClick={closeMenu}
        >
          <Wordmark />
        </NavLink>

        <nav className={styles.desktopNav} aria-label="Primary">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                [styles.navLink, isActive ? styles.active : ""].filter(Boolean).join(" ")
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className={styles.actions}>
          <Button to="/contact" className={styles.cta}>
            Talk to us
          </Button>
          <button
            className={styles.menuButton}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={toggleMenu}
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </Container>

      {menuOpen ? (
        <nav id="mobile-nav" className={styles.mobileNav} aria-label="Mobile">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={styles.mobileLink}
              onClick={closeMenu}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
