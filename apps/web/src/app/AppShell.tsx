import { Menu } from "lucide-react";
import { useState } from "react";
import { Outlet } from "react-router-dom";

import { RaisedButton } from "@/components/ui";

import { MobileNavDrawer } from "./MobileNavDrawer";
import { PageHeader } from "./PageHeader";
import { PrimarySidebar } from "./PrimarySidebar";

export function AppShell() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="app-shell">
      <aside className="app-shell__sidebar surface-raised" aria-label="Primary">
        <PrimarySidebar />
      </aside>
      <main className="app-shell__content">
        <div className="mobile-topbar">
          <div className="brand-mark" aria-label="EkJaga AI">
            <span className="brand-dot" aria-hidden="true" />
            <span>EkJaga AI</span>
          </div>
          <RaisedButton
            aria-label="Open navigation"
            icon={<Menu aria-hidden="true" size={18} />}
            onClick={() => setDrawerOpen(true)}
            variant="secondary"
          >
            Menu
          </RaisedButton>
        </div>
        <PageHeader eyebrow="Admin workspace" title="Hosted communication control" />
        <Outlet />
      </main>
      <MobileNavDrawer open={drawerOpen} onOpenChange={setDrawerOpen} />
    </div>
  );
}
