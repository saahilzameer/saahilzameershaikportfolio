import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SAAHIL ZAMEER SHAIK — Developer & Designer',
  description: 'SAAHIL ZAMEER SHAIK — Developer & Designer. UI/UX, web design, front-end development, and GenAI integration.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#0C0C0C" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Kanit:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <div id="root">{children}</div>
      </body>
    </html>
  );
}
