import "./globals.css";

export const metadata = {
  title: "Bychan Tea - Trà Sữa Store",
  description: "Website đặt trà sữa trực tuyến",
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>{children}</body>
    </html>
  );
}
