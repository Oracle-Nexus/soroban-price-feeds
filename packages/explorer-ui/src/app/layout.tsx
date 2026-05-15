import "./globals.css";

export const metadata = { title: "Oracle Nexus | Price Feeds", description: "Decentralized TWAP Oracles on Soroban" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen p-8 max-w-6xl mx-auto font-sans">{children}</body>
    </html>
  );
}