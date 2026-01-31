import type { Metadata } from "next";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import LoadingScreen from "@/components/LoadingScreen";
import Navigation from "@/components/Navigation";

export const metadata: Metadata = {
  title: "Tea Chai | Premium Indian Tea Brand",
  description: "Discover the art of authentic Indian chai. Handcrafted blends from the finest tea gardens of Assam and Darjeeling. Experience tradition brewed to perfection.",
  keywords: ["chai", "tea", "Indian tea", "masala chai", "Darjeeling tea", "Assam tea", "premium tea"],
  authors: [{ name: "Tea Chai" }],
  openGraph: {
    title: "Tea Chai | Premium Indian Tea Brand",
    description: "Discover the art of authentic Indian chai. Handcrafted blends from the finest tea gardens.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        <LoadingScreen />
        <CustomCursor />
        <Navigation />
        <main className="smooth-scroll-container">
          {children}
        </main>
      </body>
    </html>
  );
}
