import { render } from "@testing-library/react";
import "jest-styled-components";
import TableRow from "./TableRow";

test("renders table row", () => {
  const { container } = render(
    <table>
      <tbody>
        <TableRow>
          <td>Test</td>
        </TableRow>
      </tbody>
    </table>
  );

  expect(container.querySelector("tr")).toBeVisible();
});

test("changes background when disabled", () => {
  const { container } = render(
    <table>
      <tbody>
        <TableRow disabled>
          <td>Test</td>
        </TableRow>
      </tbody>
    </table>
  );

  expect(container.querySelector("tr")).toHaveStyleRule(
    "background-color",
    "#e0e0e0"
  );
});