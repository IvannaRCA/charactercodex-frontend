import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import UserBadge from "../UserBadge";
import ThemeToggle from "../../ThemeToggle/ThemeToggle";
import { NavIcon, MenuIcon, CloseIcon, LogoutIcon } from "../../Navbar/icons/NavbarIcons";
import { NAV_ITEMS } from "../../../constants/navigation";
import "./MobileNav.scss";

function MobileNav() {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <div className="mobile-nav">
      <header className="mobile-nav__bar">
        <span className="mobile-nav__title">Character Codex</span>
        <button
          type="button"
          className="mobile-nav__toggle"
          onClick={() => setIsOpen(true)}
          aria-label="Open menu"
          aria-expanded={isOpen}
          aria-controls="mobile-nav-drawer"
        >
          <MenuIcon />
        </button>
      </header>

      {isOpen && (
        <div className="mobile-nav__overlay" onClick={closeMenu} aria-hidden="true" />
      )}

      <div
        id="mobile-nav-drawer"
        className={`mobile-nav__drawer ${isOpen ? "mobile-nav__drawer--open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        <div className="mobile-nav__drawer-header">
          <UserBadge user={user} />
          <button
            type="button"
            className="mobile-nav__close"
            onClick={closeMenu}
            aria-label="Close menu"
          >
            <CloseIcon />
          </button>
        </div>

        <nav aria-label="Main navigation">
          <ul>
            {NAV_ITEMS.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === "/dashboard"}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    isActive ? "mobile-nav__link mobile-nav__link--active" : "mobile-nav__link"
                  }
                >
                  <NavIcon name={item.icon} className="mobile-nav__link-icon" />
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mobile-nav__drawer-footer">
          <ThemeToggle />
          <button type="button" className="mobile-nav__logout" onClick={logout}>
            <LogoutIcon />
            Log out
          </button>
        </div>
      </div>
    </div>
  );
}

export default MobileNav;