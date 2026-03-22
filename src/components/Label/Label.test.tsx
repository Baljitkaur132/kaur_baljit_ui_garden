import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Label from './Label';

test('Label is visible', () => {
  render(<Label text="Test Label" />);
  expect(screen.getByText('Test Label')).toBeInTheDocument();
});

test('Label changes color when disabled', () => {
  render(<Label text="Disabled Label" disabled />);
  const label = screen.getByText('Disabled Label');
  expect(label).toHaveStyle('color: gray');
});
