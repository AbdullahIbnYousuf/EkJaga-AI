import { X } from "lucide-react";

import { MobileSheet, RaisedButton } from "@/components/ui";

import { PrimarySidebar } from "./PrimarySidebar";

type MobileNavDrawerProps = {
  onOpenChange: (open: boolean) => void;
  open: boolean;
};

export function MobileNavDrawer({ onOpenChange, open }: MobileNavDrawerProps) {
  return (
    <MobileSheet open={open} onOpenChange={onOpenChange} title="Admin navigation">
      <div className="drawer-header">
        <div className="brand-mark" aria-label="EkJaga AI">
          <span className="brand-dot" aria-hidden="true" />
          <span>EkJaga AI</span>
        </div>
        <RaisedButton
          aria-label="Close navigation"
          icon={<X aria-hidden="true" size={18} />}
          onClick={() => onOpenChange(false)}
          variant="secondary"
        >
          Close
        </RaisedButton>
      </div>
      <PrimarySidebar onNavigate={() => onOpenChange(false)} />
    </MobileSheet>
  );
}
