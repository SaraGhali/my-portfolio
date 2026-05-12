import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ThemeRegistry from "./ThemeRegistry";
import Navbar from "./components/Navbar";
import AppFooter from "./components/AppFooter";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Portfolio | Creative Developer & Designer",
  description:
    "A showcase portfolio built with Next.js, Material UI, and modern rendering strategies including SSR, CSR, ISR, and SSG.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <ThemeRegistry>
          <Navbar />
          <Toolbar />
          <Box
            component="main"
            sx={{
              minHeight: "calc(100vh - 64px - 120px)",
              pt: 4,
              pb: 8,
            }}
          >
            {children}
          </Box>
          <AppFooter />
        </ThemeRegistry>
      </body>
    </html>
  );
}
