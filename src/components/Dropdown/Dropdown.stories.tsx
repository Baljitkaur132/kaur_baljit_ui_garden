import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import Dropdown from './Dropdown';

const meta: Meta<typeof Dropdown> = {
  title: 'Components/Dropdown',
  component: Dropdown,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof Dropdown>;

const DropdownTemplate: React.FC = () => {
  const [value, setValue] = useState('');

  return (
    <Dropdown
      options={[
        { label: 'One', value: 'one' },
        { label: 'Two', value: 'two' },
        { label: 'Three', value: 'three' },
      ]}
      value={value}
      onChange={(val) => setValue(val)}
    />
  );
};

export const Default: Story = {
  render: () => <DropdownTemplate />,
};
