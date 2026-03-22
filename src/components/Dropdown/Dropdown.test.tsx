import { render, screen } from '@testing-library/react';
import 'jest-styled-components';
import Dropdown from './Dropdown';

const options = [
  { label: 'One', value: '1' },
  { label: 'Two', value: '2' },
];

test('renders dropdown', () => {
  render(<Dropdown options={options} />);
  expect(screen.getByRole('combobox')).toBeVisible();
});

test('changes background when disabled', () => {
  render(<Dropdown options={options} disabled />);
  const select = screen.getByRole('combobox');
  expect(select).toHaveStyleRule('background-color', '#e0e0e0');
});
