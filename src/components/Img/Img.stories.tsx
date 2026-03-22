import type { Meta, StoryObj } from '@storybook/react';
import Img from './Img';

const meta: Meta<typeof Img> = {
  title: 'Components/Img',
  component: Img,
};

export default meta;

type Story = StoryObj<typeof Img>;

export const Default: Story = {
  args: {
    src: 'https://via.placeholder.com/300',
    alt: 'Placeholder Image',
  },
};

export const Disabled: Story = {
  args: {
    src: 'https://via.placeholder.com/300',
    alt: 'Disabled Image',
    disabled: true,
  },
};
