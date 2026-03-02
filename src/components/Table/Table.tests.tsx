import { render } from "@testing-library/react";
import "jest-styled-components";
import Table from "./Table";

test("renders table", () => {
  const { container } = render(
    <Table>
      <tr>
        <td>Test</td>
      </tr>
    </Table>
  );
  expect(container.querySelector("table")).toBeVisible();
});

test("changes background when disabled", () => {
  const { container } = render(
    <Table disabled>
      <tr>
        <td>Test</td>
      </tr>
    </Table>
  );

  expect(container.firstChild).toHaveStyleRule(
    "background-color",
    "#f0f0f0"
  );
});