import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "HopeForward NGO — Justice begins where inequality ends",
  description: "We're building a world where everyone has the power to shape their future.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
