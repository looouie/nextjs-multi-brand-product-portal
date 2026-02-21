import "./globals.css";
import { BrandProvider, projectBConfig } from "@repo/brand-config";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html>
      <body>
        <BrandProvider config={projectBConfig}>{children}</BrandProvider>
      </body>
    </html>
  );
}
