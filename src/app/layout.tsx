import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ganesh Universe | Portfolio",
  description: "The interactive digital world of Kumili Ganesh, Frontend Engineer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${playfair.variable} antialiased bg-background text-primary font-sans`}
      >
        {children}

        {/* 🛡️ Global Security Script to block DevTools and Right-Click everywhere */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              document.addEventListener('contextmenu', event => event.preventDefault());
              document.addEventListener('keydown', event => {
                if (
                  event.key === "F12" ||
                  (event.ctrlKey && event.shiftKey && (event.key === "I" || event.key === "J" || event.key === "i" || event.key === "j")) ||
                  (event.ctrlKey && (event.key === "U" || event.key === "u"))
                ) {
                  event.preventDefault();
                }
              });
              // Prevent drag universally
              document.addEventListener('dragstart', event => event.preventDefault());
            `
          }}
        />
      </body>
    </html>
  );
}
