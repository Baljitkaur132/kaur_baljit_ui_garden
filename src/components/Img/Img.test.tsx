import { render, screen } from "@testing-library/react";
import "jest-styled-components";
import Img from "./Img";

test("renders image", () => {
  render(
    <Img
      src="https://via.placeholder.com/300"
      alt="Test Image"
    />
  );
  expect(screen.getByAltText("Test Image")).toBeVisible();
});

test("changes opacity when disabled", () => {
  render(
    <Img
      src="https://via.placeholder.com/300"
      alt="Disabled Image"
      disabled
    />
  );
  const image = screen.getByAltText("Disabled Image");
  expect(image).toHaveStyleRule("opacity", "0.5");
});