import { NavLink } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import UserBadge from "../UserBadge";
import ThemeToggle from "../../ThemeToggle/ThemeToggle";
import { NavIcon, LogoutIcon } from "../icons/NavbarIcons";
import { NAV_ITEMS } from "../../../constants/navigation";
import "./Sidebar.scss";

function Sidebar() {
  const { user, logout } = useAuth();

  return (
    <aside className="sidebar">
      <div className="sidebar__user">
        <UserBadge user={user} />
      </div>

      <nav className="sidebar__nav" aria-label="Main navigation">
        <ul>
          {NAV_ITEMS.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end={item.path === "/dashboard"}
                className={({ isActive }) =>
                  isActive ? "sidebar__link sidebar__link--active" : "sidebar__link"
                }
              >
                <NavIcon name={item.icon} className="sidebar__link-icon" />
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="sidebar__footer">
        <ThemeToggle />
        <button type="button" className="sidebar__logout" onClick={logout}>
          <LogoutIcon />
          Log out
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;