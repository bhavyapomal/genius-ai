import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import ModalProvider from "@/components/modal-provider";
import { ToasterProvider } from "@/components/toaster-provider";
import { CrispProvider } from "@/components/crisp-provider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "600"],
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "600"],
});

// const geistSans = localFont({
//   src: "./fonts/GeistVF.woff",
//   variable: "--font-geist-sans",
//   weight: "100 900",
// });
// const geistMono = localFont({
//   src: "./fonts/GeistMonoVF.woff",
//   variable: "--font-geist-mono",
//   weight: "100 900",
// });

export const metadata: Metadata = {
  title: "Genius",
  description: "AI Plateform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <ClerkProvider
        appearance={{
          layout: {
            unsafe_disableDevelopmentModeWarnings: true,
          },
        }}
      >
        <html lang="en">
          <CrispProvider />
          <body className={`${inter.variable} ${inter.variable} antialiased`}>
            <ModalProvider />
            <ToasterProvider />
            {children}
          </body>
        </html>
      </ClerkProvider>
  );
}
function localFont(arg0: { src: string; variable: string; weight: string }) {
  throw new Error("Function not implemented.");
}
