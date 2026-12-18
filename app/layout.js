
import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://sidhnathdesewadar.com"),

  title: {
    default:
      "SDS LIVE | Sidhnath De Sewadar | Baba Balak Nath & Mata Rani Jagran Live",
    template: "%s | SDS LIVE",
  },

  description:
    "Watch Baba Balak Nath Ji Live Darshan, Baba Balak Nath Bhajan, Mata Rani Jagran Live, Punjabi Bhajan, Hindi Bhajan, New Punjabi Bhajan and Live Chonki on SDS LIVE - Sidhnath De Sewadar.",

  keywords: [
    "SDS LIVE",
    "Sidhnath De Sewadar",
    "Baba Balak Nath Live",
    "Baba Balaknath Bhajan",
    "Baba Balak Nath Ji Darshan",
    "Baba Balak Nath Jagran Live",
    "Baba Ji Di Chonki",
    "Mata Rani Jagran Live",
    "Mata Rani Bhajan",
    "Mata Rani Live",
    "Punjabi Jagran Live",
    "Punjabi Bhajan",
    "New Punjabi Bhajan",
    "Latest Punjabi Bhajan",
    "Hindi Bhajan",
    "New Hindi Bhajan",
    "Live Bhajan",
    "Live Darshan",
    "Live Chonki",
    "माता रानी जागरण लाइव",
    "बाबा बालक नाथ जी लाइव",
    "बाबा बालक नाथ भजन",
    "नए पंजाबी भजन",
    "हिंदी भजन",
    "ਪੰਜਾਬੀ ਭਜਨ",
    "ਬਾਬਾ ਬਾਲਕ ਨਾਥ ਜੀ ਲਾਈਵ",
    "ਮਾਤਾ ਰਾਣੀ ਜਾਗਰਣ",
    "ਲਾਈਵ ਚੌਂਕੀ",
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "SDS LIVE - Sidhnath De Sewadar",
    description:
      "Watch Baba Balak Nath Live, Mata Rani Jagran, Punjabi Bhajan, Hindi Bhajan and Live Chonki.",
    url: "https://sidhnathdesewadar.com",
    siteName: "SDS LIVE",
    locale: "en_IN",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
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
