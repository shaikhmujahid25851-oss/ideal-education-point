import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ideal Education Point | Quality Education & Coaching",
  description: "Professional coaching institute offering CBSE tuition, NIOS education, and computer courses. Build your future with quality education.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
