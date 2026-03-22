import { render, screen } from '@testing-library/react';
import RadioButton from './RadioButton';

test('renders radio button', () => {
  render(<RadioButton label="Option" name="test" value="1" />);

  expect(screen.getByText('Option')).toBeInTheDocument();
});

test('renders disabled radio button', () => {
  render(<RadioButton label="Disabled" name="test" value="1" disabled />);

  expect(screen.getByText('Disabled')).toBeInTheDocument();
});
