import type { Meta, StoryObj } from "@storybook/react-vite";
import { ProductCard } from "./ProductCard";
import {
  BrandProvider,
  projectAConfig,
  projectBConfig,
} from "@repo/brand-config";

const meta: Meta<typeof ProductCard> = {
  title: "ProductCard",
  component: ProductCard,
};

export default meta;

type Story = StoryObj<typeof ProductCard>;

const baseArgs = {
  id: 1,
  title: "Running Shoes",
  price: 120,
  thumbnail: "https://picsum.photos/400/300",
  category: "Shoes",
};

export const Vertical: Story = {
  args: baseArgs,
  decorators: [
    (Story) => (
      <BrandProvider config={projectAConfig}>
        <div className="w-[300px]">
          <Story />
        </div>
      </BrandProvider>
    ),
  ],
};

export const Horizontal: Story = {
  args: baseArgs,
  decorators: [
    (Story) => (
      <BrandProvider config={projectBConfig}>
        <div className="w-[600px]">
          <Story />
        </div>
      </BrandProvider>
    ),
  ],
};
