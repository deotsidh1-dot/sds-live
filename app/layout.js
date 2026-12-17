
import "./globals.css";

export const metadata = {
  title: "SDS LIVE - Punjab News & Live TV",
  description:
    "SDS LIVE - Punjabi Hindi News, 24x7 Live TV, City News and Live Event Telecast.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pa">
      <body style={{ margin: 0 }}>
        {children}
      </body>
    </html>
  );
}
