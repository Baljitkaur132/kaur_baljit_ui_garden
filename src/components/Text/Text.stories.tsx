import type { Meta, StoryObj } from "@storybook/react";
import Text from "./Text";

const meta: Meta<typeof Text> = {
  title: "Components/Text",
  component: Text,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Text>;

export const Default: Story = {
  args: {
    content: "Hello World",
    disabled: false,
  },
};

export const Disabled: Story = {
  args: {
    content: "Disabled Text",
    disabled: true,
  },
};