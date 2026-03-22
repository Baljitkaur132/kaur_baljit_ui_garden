import type { Meta, StoryObj } from '@storybook/react';
import HeroImage from './HeroImage';

const meta: Meta<typeof HeroImage> = {
  title: 'Components/HeroImage',
  component: HeroImage,
};

export default meta;

type Story = StoryObj<typeof HeroImage>;

export const Default: Story = {
  args: {
    backgroundImage: 'https://via.placeholder.com/1200x400',
    title: 'Welcome to UI Garden',
    subtitle: 'Beautiful reusable components',
  },
};

export const Disabled: Story = {
  args: {
    backgroundImage: 'https://via.placeholder.com/1200x400',
    title: 'Disabled Hero',
    subtitle: 'This is disabled',
    disabled: true,
  },
};
