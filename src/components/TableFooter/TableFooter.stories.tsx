import type { Meta, StoryObj } from '@storybook/react';
import TableFooter from './TableFooter';

const meta: Meta<typeof TableFooter> = {
  title: 'Components/TableFooter',
  component: TableFooter,
};

export default meta;

type Story = StoryObj<typeof TableFooter>;

export const Default: Story = {
  args: {
    children: (
      <tr>
        <td>Footer Content</td>
      </tr>
    ),
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    children: (
      <tr>
        <td>Disabled Footer</td>
      </tr>
    ),
  },
};
