import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "./page";

describe("Home", () => {
  it("renders the approved editorial extension", () => {
    const { container } = render(<Home />);

    expect(
      screen.getByRole("heading", { name: /Opportunities in focus/i }),
    ).toBeVisible();
    expect(
      screen.getByRole("heading", { name: /How we invest/i }),
    ).toBeVisible();
    expect(
      screen.getByRole("heading", { name: /Perspective across markets/i }),
    ).toBeVisible();

    expect(
      screen.getByAltText(
        "Coastal mixed-use district with contemporary architecture",
      ),
    ).toBeVisible();
    expect(
      screen.getByAltText(
        "Operators collaborating inside an advanced manufacturing facility",
      ),
    ).toBeVisible();
    expect(
      screen.getByAltText("Investment researchers reviewing market information"),
    ).toBeVisible();
    expect(
      screen.getByAltText(
        "Modern energy and water infrastructure in a coastal landscape",
      ),
    ).toBeVisible();

    expect(container.querySelectorAll("#approach")).toHaveLength(1);
    expect(container.querySelectorAll("#insights")).toHaveLength(1);
  });
});
