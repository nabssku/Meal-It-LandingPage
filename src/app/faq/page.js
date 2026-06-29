import FAQClient from "./FAQClient";
import siteData from "@/data/siteData.json";

export const metadata = {
  title: "Help & FAQ | MEALIT - Solusi Makan Sehat Hemat",
  description: "Dapatkan jawaban cepat atas pertanyaan Anda tentang AI Meal Planner, Nutri-Wallet, dan kemitraan vendor MEALIT.",
  openGraph: {
    title: "Help & FAQ | MEALIT - Solusi Makan Sehat Hemat",
    description: "Dapatkan jawaban cepat atas pertanyaan Anda tentang AI Meal Planner, Nutri-Wallet, dan kemitraan vendor MEALIT.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Help & FAQ | MEALIT - Solusi Makan Sehat Hemat",
    description: "Dapatkan jawaban cepat atas pertanyaan Anda tentang AI Meal Planner, Nutri-Wallet, dan kemitraan vendor MEALIT.",
  }
};

export default function FAQPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": siteData.faq.faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <FAQClient />
    </>
  );
}
