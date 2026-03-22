import { render, screen } from '@testing-library/react';
import TableHeader from './TableHeader';

test('renders table header', () => {
  render(
    <table>
      <thead>
        <tr>
          <TableHeader>Header</TableHeader>
        </tr>
      </thead>
    </table>,
  );

  expect(screen.getByText('Header')).toBeInTheDocument();
});

test('renders disabled header', () => {
  render(
    <table>
      <thead>
        <tr>
          <TableHeader disabled>Disabled</TableHeader>
        </tr>
      </thead>
    </table>,
  );

  expect(screen.getByText('Disabled')).toBeInTheDocument();
});
