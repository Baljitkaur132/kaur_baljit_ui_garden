import { render, screen } from '@testing-library/react';
import Text from './Text';

test('renders text', () => {
  render(<Text text="Hello" />);
  expect(screen.getByText('Hello')).toBeInTheDocument();
});

test('renders disabled text', () => {
  render(<Text text="Disabled" disabled />);
  expect(screen.getByText('Disabled')).toBeInTheDocument();
});
