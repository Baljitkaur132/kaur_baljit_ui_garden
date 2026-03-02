import { render, screen } from "@testing-library/react";
import "jest-styled-components";
import Card from "./Card";

test("renders card", () => {
  render(
    <Card title="Test Card">
      Card Content
    </Card>
  );

  expect(screen.getByText("Test Card")).toBeVisible();
  expect(screen.getByText("Card Content")).toBeVisible();
});

test("changes background when disabled", () => {
  render(
    <Card title="Disabled" disabled>
      Content
    </Card>
  );

  const card = screen.getByText("Disabled").parentElement;
  expect(card).toHaveStyleRule("background-color", "#f0f0f0");
});