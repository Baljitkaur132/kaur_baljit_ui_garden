import type { Meta, StoryObj } from '@storybook/react';
import TableRow from './TableRow';

const meta: Meta<typeof TableRow> = {
  title: 'Components/TableRow',
  component: TableRow,
};

export default meta;

type Story = StoryObj<typeof TableRow>;

export const Default: Story = {
  args: {
    children: (
      <>
        <td>Row Cell 1</td>
        <td>Row Cell 2</td>
      </>
    ),
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    children: (
      <>
        <td>Disabled Cell 1</td>
        <td>Disabled Cell 2</td>
      </>
    ),
  },
};
