import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { ReactNode } from "react";

import { RaisedButton } from "./RaisedButton";

type ModalProps = {
  children: ReactNode;
  description?: string;
  onOpenChange?: (open: boolean) => void;
  open: boolean;
  title: string;
};

export function Modal({
  children,
  description,
  onOpenChange,
  open,
  title
}: ModalProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="modal-overlay" />
        <Dialog.Content className="modal-content surface-raised-lg">
          <Dialog.Title className="modal-title">{title}</Dialog.Title>
          {description ? (
            <Dialog.Description className="modal-description">
              {description}
            </Dialog.Description>
          ) : null}
          {children}
          <Dialog.Close asChild>
            <RaisedButton
              aria-label="Close dialog"
              className="modal-close"
              icon={<X aria-hidden="true" size={18} />}
              variant="tertiary"
            >
              Close
            </RaisedButton>
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
