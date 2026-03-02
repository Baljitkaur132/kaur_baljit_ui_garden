import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import RadioButton from "./RadioButton";

const meta: Meta<typeof RadioButton> = {
  title: "Components/RadioButton",
  component: RadioButton,
};

export default meta;

type Story = StoryObj<typeof RadioButton>;

export const Default: Story = {
  render: () => {
    const [selected, setSelected] = useState("1");

    return (
      <>
        <RadioButton
          label="Option 1"
          name="group"
          value="1"
          checked={selected === "1"}
          onChange={() => setSelected("1")}
        />
        <RadioButton
          label="Option 2"
          name="group"
          value="2"
          checked={selected === "2"}
          onChange={() => setSelected("2")}
        />
      </>
    );
  },
};

export const Disabled: Story = {
  args: {
    label: "Disabled Option",
    name: "group",
    value: "1",
    disabled: true,
  },
};