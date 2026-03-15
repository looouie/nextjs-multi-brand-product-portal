import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./Button";
import {
  BrandProvider,
  projectAConfig,
  projectBConfig,
} from "@repo/brand-config";

const meta: Meta<typeof Button> = {
  title: "Button",
  component: Button,
};

export default meta;

type Story = StoryObj<typeof Button>;

const baseArgs = {
  children: "Add to Cart",
};

export const ProjectAPrimary: Story = {
  args: {
    ...baseArgs,
    variant: "primary",
  },
  decorators: [
    (Story) => (
      <BrandProvider config={projectAConfig}>
        <Story />
      </BrandProvider>
    ),
  ],
};

export const ProjectBSecondary: Story = {
  args: {
    ...baseArgs,
    variant: "secondary",
  },
  decorators: [
    (Story) => (
      <BrandProvider config={projectBConfig}>
        <Story />
      </BrandProvider>
    ),
  ],
};
