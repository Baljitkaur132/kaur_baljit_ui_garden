import { render } from "@testing-library/react";
import "jest-styled-components";
import TableCell from "./TableCell";

test("renders table cell", () => {
  const { container } = render(
    <table>
      <tbody>
        <tr>
          <TableCell>Test</TableCell>
        </tr>
      </tbody>
    </table>
  );

  expect(container.querySelector("td")).toBeVisible();
});

test("changes background when disabled", () => {
  const { container } = render(
    <table>
      <tbody>
        <tr>
          <TableCell disabled>Test</TableCell>
        </tr>
      </tbody>
    </table>
  );

  expect(container.querySelector("td")).toHaveStyleRule(
    "background-color",
    "#f5f5f5"
  );
});