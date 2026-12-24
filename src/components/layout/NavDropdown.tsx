import { useEffect, useId, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import type { NavItem } from "../../data/navigation";
import styles from "./NavDropdown.module.css";

type NavDropdownProps = {
  item: NavItem;
  onNavigate?: () => void;
  variant?: "desktop" | "mobile";
};

/** Accessible dropdown used by desktop and mobile primary navigation. */
export function NavDropdown({ item, onNavigate, variant = "desktop" }: NavDropdownProps) {
  const { pathname, search, hash } = useLocation();
  const locationKey = `${pathname}${search}${hash}`;
  const [openedFor, setOpenedFor] = useState<string | null>(null);
  const open = openedFor === locationKey;
  const rootRef = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const isActive = pathname === item.to || pathname.startsWith(`${item.to}/`);

  useEffect(() => {
    if (!open) {
      return;
    }

    const onPointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpenedFor(null);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenedFor(null);
      }
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const closeMenu = () => setOpenedFor(null);

  return (
    <div
      ref={rootRef}
      className={[styles.root, styles[variant], open ? styles.open : ""].filter(Boolean).join(" ")}
    >
      <div className={styles.triggerRow}>
        <NavLink
          to={item.to}
          className={[styles.trigger, isActive ? styles.active : ""].filter(Boolean).join(" ")}
          onClick={() => {
            closeMenu();
            onNavigate?.();
          }}
        >
          {item.label}
        </NavLink>
        <button
          type="button"
          className={styles.caret}
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={`${open ? "Hide" : "Show"} ${item.label} submenu`}
          onClick={() => setOpenedFor((current) => (current === locationKey ? null : locationKey))}
        >
          <span aria-hidden="true" />
        </button>
      </div>

      {open ? (
        <div id={menuId} className={styles.menu} role="menu">
          {item.children.map((child) => (
            <Link
              key={`${child.label}-${child.to}`}
              to={child.to}
              role="menuitem"
              className={styles.item}
              onClick={() => {
                closeMenu();
                onNavigate?.();
              }}
            >
              {child.label}
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}
