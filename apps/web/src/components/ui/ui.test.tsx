import { Mail } from "lucide-react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import {
  ChannelBadge,
  EmptyState,
  ErrorPanel,
  InsetField,
  LoadingState,
  RaisedButton,
  StatusPill
} from "./index";

describe("UI primitives", () => {
  it("renders button loading and disabled states accessibly", () => {
    render(
      <RaisedButton isLoading disabled>
        Sending
      </RaisedButton>,
    );

    const button = screen.getByRole("button", { name: /sending/i });
    expect(button).toBeDisabled();
  });

  it("connects field labels, help text, and errors", () => {
    render(
      <InsetField
        error="Message is required"
        helpText="Use simple customer-facing wording."
        label="Reply"
      />,
    );

    const field = screen.getByRole("textbox", { name: /reply/i });
    expect(field).toHaveAccessibleDescription(
      "Use simple customer-facing wording. Message is required",
    );
    expect(field).toHaveAttribute("aria-invalid", "true");
  });

  it("renders status and channel labels with text cues", () => {
    render(
      <>
        <StatusPill tone="success" icon={<Mail aria-hidden="true" size={14} />}>
          Connected
        </StatusPill>
        <ChannelBadge channel="telegram" />
      </>,
    );

    expect(screen.getByText("Connected")).toBeInTheDocument();
    expect(screen.getByText("Telegram")).toBeInTheDocument();
  });

  it("renders non-blank operational states", () => {
    render(
      <>
        <EmptyState
          title="No conversations yet"
          description="Send a simulator message to start."
        />
        <ErrorPanel message="AI reply could not be generated." />
        <LoadingState label="Loading inbox" />
      </>,
    );

    expect(screen.getByText("No conversations yet")).toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent(
      "AI reply could not be generated.",
    );
    expect(screen.getByRole("status")).toHaveTextContent("Loading inbox");
  });
});
