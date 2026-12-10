import type { Metadata } from "next";
import "@fontsource/archivo/600.css";
import "@fontsource/archivo/700.css";
import "@fontsource/archivo/800.css";
import "@fontsource/archivo/900.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { CursorPreviewProvider } from "@/components/CursorPreview";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { StoreDrawers } from "@/components/StoreDrawers";

export const metadata: Metadata = {
  title: "VOYAGER — City Uniform | Drop 01",
  description:
    "Quiet layers for changing streets. Architectural monochrome outerwear, boiled merino layers, and wide tailoring by VOYAGER.",
  icons: {
    icon: "/images/voyager-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-[#EBEAE8] text-[#0A0A0A] antialiased">
        <StoreProvider>
          <CursorPreviewProvider>
            <Navbar />
            <StoreDrawers />
            <main className="flex-1">{children}</main>
            <Footer />
          </CursorPreviewProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
