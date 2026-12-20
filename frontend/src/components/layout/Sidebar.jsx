import {
  LayoutDashboard,
  Package,
  Warehouse,
  ShoppingCart,
  Receipt,
  BarChart3,
  Bell,
  Settings,
  Bot,
  Store,
  X,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { useAppSettings } from "../../context/AppSettingsContext";

const menuItems = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Products", path: "/products", icon: Package },
  { name: "Inventory", path: "/inventory", icon: Warehouse },
  { name: "Purchases", path: "/purchases", icon: ShoppingCart },
  { name: "Sales", path: "/sales", icon: Receipt },
  { name: "Reports", path: "/reports", icon: BarChart3 },
  { name: "Notifications", path: "/notifications", icon: Bell },
  { name: "AI Assistant", path: "/ai-assistant", icon: Bot },
  { name: "Settings", path: "/settings", icon: Settings },
];

function Sidebar({ isOpen = false, onClose = () => {} }) {
  const { t } = useAppSettings();

  return (
    <aside className={`sidebar ${isOpen ? "open" : ""}`}>
      <div className="logo">
        <Store size={28} />
        <h2>SmartBiz</h2>
        <button
          type="button"
          className="sidebar-close"
          onClick={onClose}
          aria-label="Close menu"
        >
          <X size={22} />
        </button>
      </div>

      <p className="menu-heading">{t("MAIN MENU")}</p>

      <nav>
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              to={item.path}
              key={item.name}
              end={item.path === "/"}
              onClick={onClose}
              className={({ isActive }) =>
                `menu-item ${isActive ? "active" : ""}`
              }
            >
              <Icon size={19} />
              <span>{t(item.name)}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <p>SmartBiz</p>
        <span>{t("Business Management System")}</span>
      </div>
    </aside>
  );
}

export default Sidebar;
