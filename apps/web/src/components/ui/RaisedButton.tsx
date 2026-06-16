import { Slot, Slottable } from "@radix-ui/react-slot";
import { LoaderCircle } from "lucide-react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { forwardRef } from "react";

export type RaisedButtonVariant = "primary" | "secondary" | "tertiary" | "danger";

type RaisedButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  asChild?: boolean;
  icon?: ReactNode;
  isLoading?: boolean;
  variant?: RaisedButtonVariant;
};

function buttonClassName(
  variant: RaisedButtonVariant = "primary",
  className = "",
) {
  return ["ui-button", `ui-button-${variant}`, "focus-neu", className]
    .filter(Boolean)
    .join(" ");
}

export const RaisedButton = forwardRef<HTMLButtonElement, RaisedButtonProps>(
  (
    {
      asChild = false,
      children,
      className,
      disabled,
      icon,
      isLoading = false,
      type = "button",
      variant = "primary",
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : "button";
    const isDisabled = disabled || isLoading;

    return (
      <Comp
        aria-disabled={asChild ? isDisabled : undefined}
        className={buttonClassName(variant, className)}
        disabled={asChild ? undefined : isDisabled}
        ref={ref}
        type={asChild ? undefined : type}
        {...props}
      >
        {isLoading ? (
          <LoaderCircle aria-hidden="true" className="motion-safe:animate-spin" size={18} />
        ) : (
          icon
        )}
        <Slottable>{children}</Slottable>
      </Comp>
    );
  },
);

RaisedButton.displayName = "RaisedButton";
