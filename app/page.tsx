export const metadata = {
  title: "Eagle Sports Recruiting",
  description: "Helping families turn athletic dreams into college opportunities.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
