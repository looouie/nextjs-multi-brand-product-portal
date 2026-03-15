import config from "@repo/tailwind-config";

export default {
  ...config,
  content: ["./src/**/*.{ts,tsx}", "../../apps/**/*.{ts,tsx}"],
};
