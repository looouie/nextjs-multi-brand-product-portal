import "./globals.css";
import { BrandProvider, projectAConfig } from "@repo/brand-config";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html>
      <body>
        <BrandProvider config={projectAConfig}>{children}</BrandProvider>
      </body>
    </html>
  );
}
