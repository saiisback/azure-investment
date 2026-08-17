import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import InvestmentExplorer from "./investment-explorer";

describe("InvestmentExplorer", () => {
  it("shows Real Estate by default", () => {
    render(<InvestmentExplorer />);

    expect(
      screen.getByRole("button", { name: "Real Estate" }),
    ).toHaveAttribute("aria-pressed", "true");
    expect(
      screen.getByRole("heading", { name: "Places built to endure" }),
    ).toBeVisible();
  });

  it("switches the visible investment strategy", async () => {
    const user = userEvent.setup();
    render(<InvestmentExplorer />);

    await user.click(screen.getByRole("button", { name: "Public Markets" }));

    expect(
      screen.getByRole("button", { name: "Public Markets" }),
    ).toHaveAttribute("aria-pressed", "true");
    expect(
      screen.getByRole("heading", { name: "Opportunity with liquidity" }),
    ).toBeVisible();
    expect(screen.getByText("03")).toBeVisible();
  });
});
