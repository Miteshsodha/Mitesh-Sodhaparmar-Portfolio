import type { Metadata } from "next";
import { Outfit,Ovo } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"], weight: ["400","500","600","700"]
});

const ovo = Ovo({
  subsets: ["latin"], weight: ["400"]
});

export const metadata: Metadata = {
  title: "Mitesh Sodhaparmar",
  description: "Full Stack Developer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <link id="site-icon" rel="icon" type="image/svg+xml" href="/icon_light.svg?v=3" />
      </head>
      <Script id="theme-init" strategy="beforeInteractive">
        {`try {
          const savedTheme = localStorage.getItem('theme');
          const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
          if (savedTheme === 'dark' || (savedTheme === null && prefersDark)) {
            document.documentElement.classList.add('dark');
          }
          const updateSiteIcon = () => {
            const icon = document.getElementById('site-icon');
            if (icon) {
              icon.setAttribute('href', document.documentElement.classList.contains('dark') ? '/icon_dark.svg?v=3' : '/icon_light.svg?v=3');
            }
          };
          updateSiteIcon();
          new MutationObserver(updateSiteIcon).observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['class'],
          });
        } catch {}`}
      </Script>
      <body
        className={`${outfit.className} ${ovo.className} antialiased leading-8 overflow-x-hidden dark:bg-bg dark:text-text`}
      >
        {children}
      </body>
    </html>
  );
}
