import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "dev.learn.hub - Learn Code. Build Projects. Grow Your Career.",
  description: "Your complete platform to learn programming, practice real projects, read notes & become a top developer.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@400;500;600;700&family=Fira+Code:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <main style={{ flex: 1, paddingBottom: 0 }} className="main-content">{children}</main>
        <Footer />
        <style>{`
          @media (max-width: 768px) {
            .main-content { padding-bottom: 70px !important; }
            footer { margin-bottom: 70px; }
          }
        `}</style>
      </body>
    </html>
  );
}
