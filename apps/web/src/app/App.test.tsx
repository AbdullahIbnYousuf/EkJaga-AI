import { render, screen } from "@testing-library/react";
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
});
