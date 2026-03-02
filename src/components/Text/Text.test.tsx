import { render, screen } from "@testing-library/react";
import "jest-styled-components";
import Text from "./Text";

test("renders text", () => {
  render(<Text content="Test Text" />);
  expect(screen.getByText("Test Text")).toBeVisible();
});

test("changes color when disabled", () => {
  const { container } = render(<Text content="Test" disabled />);
  expect(container.firstChild).toHaveStyle("color: gray");
});