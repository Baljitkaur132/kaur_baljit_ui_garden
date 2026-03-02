import { render } from "@testing-library/react";
import "jest-styled-components";
import TableHeader from "./TableHeader";

test("renders header", () => {
  const { container } = render(
    <table>
      <TableHeader>
        <tr>
          <th>Test</th>
        </tr>
      </TableHeader>
    </table>
  );

  expect(container.querySelector("thead")).toBeVisible();
});

test("changes background when disabled", () => {
  const { container } = render(
    <table>
      <TableHeader disabled>
        <tr>
          <th>Test</th>
        </tr>
      </TableHeader>
    </table>
  );

  expect(container.querySelector("thead")).toHaveStyleRule(
    "background-color",
    "#ccc"
  );
});