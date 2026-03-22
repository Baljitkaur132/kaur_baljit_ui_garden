import { render, screen } from '@testing-library/react';
import HeroImage from './HeroImage';

test('renders hero image text', () => {
  render(
    <HeroImage
      backgroundImage="https://via.placeholder.com/1200x400"
      title="Test Title"
    />,
  );

  expect(screen.getByText('Test Title')).toBeInTheDocument();
});

test('renders disabled hero image', () => {
  render(
    <HeroImage
      backgroundImage="https://via.placeholder.com/1200x400"
      title="Disabled"
      disabled
    />,
  );

  expect(screen.getByText('Disabled')).toBeInTheDocument();
});
