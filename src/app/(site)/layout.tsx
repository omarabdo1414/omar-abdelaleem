import type { Metadata } from "next";
import "@/app/globals.css";
import { ThemeProvider } from "next-themes";

// Header and Footer
import Header from "./_components/Header";
import Footer from "./_components/Footer";
import ThemeSwitch from "./_components/ThemeSwitch";

export const metadata: Metadata = {
  title: "Omar Abd El-Aleem",
  description: "Portfolio of Omar Abd El-Aleem, a front-end developer working on learning platforms and e-commerce applications with React and Next.js.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning style={{scrollBehavior:"smooth"}}>
      <body
        className="antialiased"
        suppressHydrationWarning
      >
        <ThemeProvider attribute="class" enableSystem defaultTheme="system">
          <Header />
          <ThemeSwitch />
          <main>
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
