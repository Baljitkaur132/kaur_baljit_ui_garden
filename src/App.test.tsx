import { render, screen } from '@testing-library/react';
import App from './App';

test('renders component library title', () => {
  render(<App />);
  const element = screen.getByText(/UI Component Library Demo/i);
  expect(element).toBeInTheDocument();
});
