import type { Meta, StoryObj } from "@storybook/react-vite";
import { CardSkeleton } from "./CardSkeleton";

const meta: Meta<typeof CardSkeleton> = {
  title: "CardSkeleton",
  component: CardSkeleton,
};

export default meta;

type Story = StoryObj<typeof CardSkeleton>;

export const Default: Story = {
  args: {
    showImage: true,
    lines: 2,
  },
};

export const NoImage: Story = {
  args: {
    showImage: false,
    lines: 2,
  },
};

export const ManyLines: Story = {
  args: {
    showImage: true,
    lines: 4,
  },
};
