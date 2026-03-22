import { render, screen } from '@testing-library/react';
import TableCell from './TableCell';

test('renders table cell', () => {
  render(
    <table>
      <tbody>
        <tr>
          <TableCell>Cell Content</TableCell>
        </tr>
      </tbody>
    </table>,
  );

  expect(screen.getByText('Cell Content')).toBeInTheDocument();
});

test('renders disabled cell', () => {
  render(
    <table>
      <tbody>
        <tr>
          <TableCell disabled>Disabled Cell</TableCell>
        </tr>
      </tbody>
    </table>,
  );

  expect(screen.getByText('Disabled Cell')).toBeInTheDocument();
});
