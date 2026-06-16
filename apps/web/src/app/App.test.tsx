import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { App } from "./App";

describe("App", () => {
  it("renders the public home route", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", { name: "EkJaga AI" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /start chat/i })).toHaveAttribute(
      "href",
      "/chat",
    );
  });

  it("renders admin shell navigation and active route state", () => {
    window.history.pushState(null, "", "/admin/dashboard");

    render(<App />);

    expect(
      screen.getByRole("navigation", { name: /admin navigation/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /dashboard/i })).toHaveClass(
      "is-active",
    );
    expect(
      screen.getByRole("heading", { name: /hosted communication control/i }),
    ).toBeInTheDocument();
  });

  it("opens and closes the mobile navigation drawer", async () => {
    const user = userEvent.setup();
    window.history.pushState(null, "", "/admin/dashboard");

    render(<App />);

    await user.click(screen.getByRole("button", { name: /open navigation/i }));

    expect(
      screen.getByRole("button", { name: /close navigation/i }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /close navigation/i }));

    expect(
      screen.queryByRole("button", { name: /close navigation/i }),
    ).not.toBeInTheDocument();
  });
});
