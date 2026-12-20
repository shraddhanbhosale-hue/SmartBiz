import "./Navbar.css";
import { useState } from "react";
import {
  Bell,
  Search,
  ChevronDown,
  LogOut,
  Mail,
  Menu,
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAppSettings } from "../../context/AppSettingsContext";

function Navbar({ onMenuClick = () => {} }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useAppSettings();

  const [profileOpen, setProfileOpen] = useState(false);

  let user = {};

  try {
    user = JSON.parse(localStorage.getItem("smartbiz_user")) || {};
  } catch {
    user = {};
  }

  const userName =
    [user.first_name, user.last_name].filter(Boolean).join(" ") ||
    user.username ||
    user.email ||
    "User";

  const pageTitles = {
    "/": "Dashboard",
    "/products": "Products",
    "/inventory": "Inventory",
    "/purchases": "Purchases",
    "/sales": "Sales",
    "/reports": "Reports",
    "/notifications": "Notifications",
    "/ai-assistant": "AI Assistant",
    "/settings": "Settings",
  };

  const currentPage = pageTitles[location.pathname] || "SmartBiz";

  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    localStorage.removeItem("smartbiz_user");

    window.location.replace("/login");
  };

  return (
    <header className="navbar">
      <div className="navbar-left">
        <button
          type="button"
          className="icon-button menu-toggle"
          onClick={onMenuClick}
          aria-label="Open menu"
        >
          <Menu size={22} />
        </button>

        <div>
          <h2>{t(currentPage)}</h2>
          <p>{t("Welcome back! Here's your business overview.")}</p>
        </div>
      </div>

      <div className="navbar-actions">
        <div className="search-box">
          <Search size={18} />
          <input type="text" placeholder={t("Search...")} />
        </div>

        <button
          type="button"
          className="icon-button"
          onClick={() => navigate("/notifications")}
          aria-label={t("Notifications")}
          title={t("Notifications")}
        >
          <Bell size={20} />
        </button>

        <div className="profile-container">
          <button
            type="button"
            className="profile"
            onClick={() => setProfileOpen(!profileOpen)}
            aria-expanded={profileOpen}
          >
            <span className="profile-avatar">
              {(user.email || user.first_name || "U").charAt(0).toUpperCase()}
            </span>
            <ChevronDown size={16} />
          </button>

          {profileOpen && (
            <div className="profile-dropdown">
              <div className="profile-info">
                <span className="profile-avatar large">
                  {(user.email || user.first_name || "U").charAt(0).toUpperCase()}
                </span>
                <div>
                  <strong>{userName}</strong>
                  <p>{user.email || "Google Account"}</p>
                </div>
              </div>

              <div className="dropdown-divider" />

              <button
                type="button"
                className="dropdown-item"
                onClick={() => {
                  setProfileOpen(false);
                  navigate("/settings");
                }}
              >
                <Mail size={17} />
                {t("Account Settings")}
              </button>

              <button
                type="button"
                className="dropdown-item logout-item"
                onClick={handleLogout}
              >
                <LogOut size={17} />
                {t("Logout")}
              </button>
            </div>
          )}
        </div>
      </div>
    </header> 
  );
}

export default Navbar;
