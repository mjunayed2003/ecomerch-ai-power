import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Ghorer Bazar — Pure Bangladeshi Organic Foods',
  description:
    'Ghorer Bazar is an e-commerce platform dedicated to providing safe and reliable organic food to every home in Bangladesh.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className="h-full antialiased scroll-smooth"
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Open+Sans:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#fbf9f5] text-[#222831]">
        {children}
      </body>
    </html>
  );
}
