import { NavLink } from "react-router-dom";

import { adminNavItems } from "./navigation";

type PrimarySidebarProps = {
  onNavigate?: () => void;
};

export function PrimarySidebar({ onNavigate }: PrimarySidebarProps) {
  return (
    <div className="primary-sidebar">
      <div className="brand-mark" aria-label="EkJaga AI">
        <span className="brand-dot" aria-hidden="true" />
        <span>EkJaga AI</span>
      </div>
      <nav className="primary-sidebar__nav" aria-label="Admin navigation">
        {adminNavItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              end={item.to === "/admin/dashboard"}
              key={item.to}
              onClick={onNavigate}
              to={item.to}
              className={({ isActive }) =>
                isActive
                  ? "primary-sidebar__link is-active focus-neu"
                  : "primary-sidebar__link focus-neu"
              }
            >
              <Icon aria-hidden="true" size={18} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}
