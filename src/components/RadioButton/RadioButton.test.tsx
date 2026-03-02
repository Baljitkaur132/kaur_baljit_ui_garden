import React from "react";
import { render, screen } from "@testing-library/react";
import RadioButton from "./RadioButton";

test("changes color when disabled", () => {
  render(
    <RadioButton
      label="Disabled"
      name="test"
      value="test"
      disabled
    />
  );

  const wrapper = screen.getByText("Disabled").closest("label");

  expect(wrapper).toHaveStyleRule("color", "#999");
});