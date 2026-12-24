import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { navItems } from "../../data/navigation";
import { siteConfig } from "../../data/site";
import { useLockBodyScroll } from "../../hooks/useLockBodyScroll";
import { Button } from "../ui/Button";
import { Container } from "../ui/Container";
import { Logo } from "../ui/Logo";
import { ThemeToggle } from "../ui/ThemeToggle";
import { NavDropdown } from "./NavDropdown";
import styles from "./Header.module.css";

/** Site header with dropdown navigation, theme toggle, and a mobile menu. */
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
          <Logo />
        </NavLink>

        <nav className={styles.desktopNav} aria-label="Primary">
          {navItems.map((item) => (
            <NavDropdown key={item.label} item={item} />
          ))}
        </nav>

        <div className={styles.actions}>
          <ThemeToggle />
          <Button to="/contact" className={styles.cta}>
            Get Started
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
          {navItems.map((item) => (
            <NavDropdown
              key={item.label}
              item={item}
              variant="mobile"
              onNavigate={closeMenu}
            />
          ))}
        </nav>
      ) : null}
    </header>
  );
}
