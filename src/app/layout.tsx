import "./globals.css"; // Ensure this line is at the VERY top
export const metadata = {
  manifest: "/manifest.json",
  // ... your other metadata
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-background antialiased">
        {children}
      </body>
    </html>
  );
}