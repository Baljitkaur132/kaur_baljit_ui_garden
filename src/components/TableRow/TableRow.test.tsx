import { render, screen } from '@testing-library/react';
import TableRow from './TableRow';

test('renders row', () => {
  render(
    <table>
      <tbody>
        <TableRow />
      </tbody>
    </table>,
  );

  const row = screen.getByRole('row');
  expect(row).toBeInTheDocument();
});
