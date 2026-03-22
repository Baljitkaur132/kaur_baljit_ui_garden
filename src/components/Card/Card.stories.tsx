import type { Meta, StoryObj } from '@storybook/react';
import Card from './Card';

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
};

export default meta;

type Story = StoryObj<typeof Card>;

export const Default: Story = {
  args: {
    title: 'Card Title',
    children: 'This is a reusable card component.',
  },
};

export const Disabled: Story = {
  args: {
    title: 'Disabled Card',
    children: 'This card is disabled.',
    disabled: true,
  },
};
