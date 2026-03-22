import type { Meta, StoryObj } from '@storybook/react';
import Table from './Table';

const meta: Meta<typeof Table> = {
  title: 'Components/Table',
  component: Table,
};

export default meta;

type Story = StoryObj<typeof Table>;

export const Default: Story = {
  args: {
    disabled: false,
    children: (
      <tr>
        <td>Row 1</td>
        <td>Row 2</td>
      </tr>
    ),
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    children: (
      <tr>
        <td>Disabled Row</td>
        <td>Disabled Row</td>
      </tr>
    ),
  },
};
