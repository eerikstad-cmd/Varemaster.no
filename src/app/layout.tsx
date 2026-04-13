import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Varemaster",
  description: "Norsk produkthåndteringssystem",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="no">
      <body>{children}</body>
    </html>
  );
}
