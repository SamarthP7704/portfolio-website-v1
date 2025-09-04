import "./../styles/globals.css";
import type { Metadata } from "next";
import { ThemeProvider } from "./theme-provider";
import Navbar from "@/components/Navbar";
export const metadata: Metadata = {
  title: "Samarth Prajapati — AI/ML & Full-Stack Engineer",
  description: "Projects in GenAI, RAG, cloud-native systems, and full-stack development.",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <Navbar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
