import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LenisProvider from "@/components/LenisProvider";
import siteData from "@/data/siteData.json";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const { metadata: siteMeta } = siteData.global;

export const metadata = {
  title: siteMeta.title,
  description: siteMeta.description,
  keywords: siteMeta.keywords,
  authors: [{ name: siteMeta.author }],
  metadataBase: new URL(siteMeta.siteUrl),
  openGraph: {
    title: siteMeta.title,
    description: siteMeta.description,
    url: siteMeta.siteUrl,
    siteName: "MEALIT",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCrOTXC1Wqpulzu51mTQYYtL7pOC7cpNsjZiCDdV8jNJMnPBVzCp-0oAxrRDnw01rG5Y7L6wmvzgR2SJGKUWUGgPno_kbqTS0f3kq1hz5wrRS4PLOnsEL0Sn1I4-8a5qfA_nt-xDBbLo7dc00NvXku155MxrQ-UNeNyO0Q4Et9sRT0u3M7MRQa3Jff1zU-89KFmJfFz_2uaB_zfkSyuhhKFRQWiVwY5-xDL7MAdtVJnj32v2sIXPvkhK8p5rn551C1wVcseo9LIQeI",
        width: 1200,
        height: 630,
        alt: siteMeta.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteMeta.title,
    description: siteMeta.description,
    images: ["https://lh3.googleusercontent.com/aida-public/AB6AXuCrOTXC1Wqpulzu51mTQYYtL7pOC7cpNsjZiCDdV8jNJMnPBVzCp-0oAxrRDnw01rG5Y7L6wmvzgR2SJGKUWUGgPno_kbqTS0f3kq1hz5wrRS4PLOnsEL0Sn1I4-8a5qfA_nt-xDBbLo7dc00NvXku155MxrQ-UNeNyO0Q4Et9sRT0u3M7MRQa3Jff1zU-89KFmJfFz_2uaB_zfkSyuhhKFRQWiVwY5-xDL7MAdtVJnj32v2sIXPvkhK8p5rn551C1wVcseo9LIQeI"],
  },
};


export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${plusJakartaSans.variable} h-full antialiased`}
    >
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-surface text-on-surface">
        <LenisProvider>
          <Header />
          <main className="flex-grow pt-16">{children}</main>
        </LenisProvider>
      </body>
    </html>
  );
}

