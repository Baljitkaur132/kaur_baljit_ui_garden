import { render } from "@testing-library/react";
import "jest-styled-components";
import TableFooter from "./TableFooter";

test("renders table footer", () => {
  const { container } = render(
    <table>
      <TableFooter>
        <tr>
          <td>Test</td>
        </tr>
      </TableFooter>
    </table>
  );

  expect(container.querySelector("tfoot")).toBeVisible();
});

test("changes background when disabled", () => {
  const { container } = render(
    <table>
      <TableFooter disabled>
        <tr>
          <td>Test</td>
        </tr>
      </TableFooter>
    </table>
  );

  expect(container.querySelector("tfoot")).toHaveStyleRule(
    "background-color",
    "#ddd"
  );
});