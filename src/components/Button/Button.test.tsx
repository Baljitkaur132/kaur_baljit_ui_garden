import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Button from './Button';

test('Button is visible', () => {
  render(<Button label="Test Button" />);
  expect(screen.getByText('Test Button')).toBeInTheDocument();
});

test('Button background changes when disabled', () => {
  render(<Button label="Disabled" disabled />);
  const button = screen.getByText('Disabled');
  expect(button).toHaveStyle('background-color: gray');
});
