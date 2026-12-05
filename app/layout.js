import "./globals.css";

export const metadata = {
  title: "Benova Structure — Built with precision.",
  description: "Benova Structure designs, fabricates and installs premium aluminium windows, doors, curtain walls, glazing and architectural structures.",
  applicationName: "Benova Structure",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#111714" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
