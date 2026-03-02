import { render, screen } from "@testing-library/react";
import "jest-styled-components";
import HeroImage from "./HeroImage";

test("renders hero image text", () => {
  render(
    <HeroImage
      backgroundImage="https://via.placeholder.com/1200x400"
      title="Test Title"
    />
  );

  expect(screen.getByText("Test Title")).toBeVisible();
});

test("changes overlay color when disabled", () => {
  const { container } = render(
    <HeroImage
      backgroundImage="https://via.placeholder.com/1200x400"
      title="Disabled"
      disabled
    />
  );

  expect(container.firstChild).toHaveStyleRule(
    "background-color",
    "rgba(128,128,128,0.6)",
    {
      modifier: "::after",
    }
  );
});