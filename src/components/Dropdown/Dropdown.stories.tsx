import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import Dropdown from "./Dropdown";

const meta: Meta<typeof Dropdown> = {
  title: "Components/Dropdown",
  component: Dropdown,
};

export default meta;

type Story = StoryObj<typeof Dropdown>;

const options = [
  { label: "Option 1", value: "1" },
  { label: "Option 2", value: "2" },
  { label: "Option 3", value: "3" },
];

export const Default: Story = {
  render: () => {
    const [value, setValue] = useState("1");

    return (
      <Dropdown
        options={options}
        value={value}
        onChange={setValue}
      />
    );
  },
};

export const Disabled: Story = {
  args: {
    options,
    value: "1",
    disabled: true,
  },
};