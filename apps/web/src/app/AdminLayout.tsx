import { NavLink, Outlet } from "react-router-dom";
import {
  Bell,
  BookOpen,
  Gauge,
  Inbox,
  Radio,
  Settings,
  SlidersHorizontal
} from "lucide-react";

const navItems = [
  { to: "/admin/dashboard", label: "Dashboard", icon: Gauge },
  { to: "/admin/inbox", label: "Inbox", icon: Inbox },
  { to: "/admin/knowledge", label: "Knowledge", icon: BookOpen },
  { to: "/admin/channels", label: "Channels", icon: Radio },
  { to: "/admin/simulator", label: "Simulator", icon: SlidersHorizontal },
  { to: "/admin/notifications", label: "Notifications", icon: Bell },
  { to: "/admin/settings", label: "Settings", icon: Settings }
];

export function AdminLayout() {
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar" aria-label="Admin navigation">
        <div className="brand-mark" aria-label="EkJaga AI">
          <span className="brand-dot" aria-hidden="true" />
          <span>EkJaga AI</span>
        </div>
        <nav className="admin-nav">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  isActive ? "admin-nav-link is-active" : "admin-nav-link"
                }
              >
                <Icon aria-hidden="true" size={18} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </aside>
      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
}
