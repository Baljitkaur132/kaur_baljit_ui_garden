import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import RadioButton from './RadioButton';

const meta: Meta<typeof RadioButton> = {
  title: 'Components/RadioButton',
  component: RadioButton,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof RadioButton>;

const RadioTemplate: React.FC = () => {
  const [value, setValue] = useState('1');

  return (
    <>
      <RadioButton
        label="Option 1"
        name="group"
        value="1"
        checked={value === '1'}
        onChange={(e) => setValue(e.target.value)}
      />
      <RadioButton
        label="Option 2"
        name="group"
        value="2"
        checked={value === '2'}
        onChange={(e) => setValue(e.target.value)}
      />
    </>
  );
};

export const Default: Story = {
  render: () => <RadioTemplate />,
};
