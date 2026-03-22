import { render, screen } from '@testing-library/react';
import TableFooter from './TableFooter';

test('renders table footer', () => {
  render(
    <table>
      <tfoot>
        <tr>
          <TableFooter>Footer</TableFooter>
        </tr>
      </tfoot>
    </table>,
  );

  expect(screen.getByText('Footer')).toBeInTheDocument();
});
