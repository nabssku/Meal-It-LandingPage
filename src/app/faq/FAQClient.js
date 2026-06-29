"use client";

// Dynamic data loaded from siteData.json
import { useState } from "react";
import RippleButton from "@/components/RippleButton";
import siteData from "@/data/siteData.json";

export default function FAQClient() {
  const { hero, categories, faqs, cta } = siteData.faq;

  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [openFaqIds, setOpenFaqIds] = useState({});

  const toggleFaq = (id) => {
    setOpenFaqIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // Filter FAQs based on search query and category
  const filteredFaqs = faqs.filter((faq) => {
    const matchesCategory =
      activeCategory === "all" || faq.category === activeCategory;
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="flex flex-col w-full min-h-[80vh] bg-surface">
      {/* Search Header */}
      <section className="bg-surface-container-low py-16 px-6 md:px-12 border-b border-surface-container-high">
        <div className="max-w-[768px] mx-auto text-center space-y-6">
          <span className="inline-block px-4 py-1 bg-tertiary-container/15 text-tertiary rounded-full text-xs font-bold uppercase tracking-wider">
            {hero.badge}
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-on-surface font-plus-jakarta">
            {hero.title}
          </h1>
          <p className="text-sm md:text-base text-on-surface-variant">
            {hero.description}
          </p>
          <div className="relative mt-6 max-w-xl mx-auto">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/60">
              search
            </span>
            <input
              type="text"
              placeholder={hero.placeholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white text-on-surface border border-outline-variant/60 rounded-full pl-12 pr-6 py-4 outline-none focus:border-primary focus:ring-1 focus:ring-primary shadow-sm text-sm"
            />
          </div>
        </div>
      </section>

      {/* FAQ Categories and List */}
      <section className="py-12 md:py-20 px-6 md:px-12 max-w-[960px] mx-auto w-full flex-grow">
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold tracking-wide transition-all active:scale-95 duration-200 ${
                activeCategory === cat.id
                  ? "bg-primary text-white shadow-md shadow-primary/10"
                  : "bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-low border border-surface-container-high"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* FAQs Accordion */}
        {filteredFaqs.length > 0 ? (
          <div className="space-y-4">
            {filteredFaqs.map((faq) => {
              const isOpen = !!openFaqIds[faq.id];
              return (
                <div
                  key={faq.id}
                  className="bg-white rounded-2xl border border-surface-container-high shadow-sm overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full text-left px-6 py-5 flex justify-between items-center gap-4 hover:bg-surface-container-low/20 transition-colors"
                  >
                    <span className="text-base font-bold text-on-surface font-plus-jakarta">
                      {faq.question}
                    </span>
                    <span
                      className={`material-symbols-outlined text-primary transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    >
                      expand_more
                    </span>
                  </button>

                  <div
                    className={`transition-all duration-300 ease-in-out overflow-hidden ${
                      isOpen ? "max-h-[500px] border-t border-surface-container-low/60" : "max-h-0"
                    }`}
                  >
                    <div className="px-6 py-5 text-sm md:text-base text-on-surface-variant leading-relaxed font-plus-jakarta bg-surface-container-lowest">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-2xl border border-surface-container-high px-6">
            <span className="material-symbols-outlined text-[64px] text-on-surface-variant/40">
              sentiment_dissatisfied
            </span>
            <p className="mt-4 text-base font-bold text-on-surface font-plus-jakarta">
              Pertanyaan tidak ditemukan
            </p>
            <p className="text-sm text-on-surface-variant mt-1">
              Coba gunakan kata kunci lain atau pilih kategori yang berbeda.
            </p>
            <RippleButton
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("all");
              }}
              className="mt-6 bg-primary text-white px-6 py-3 rounded-full text-xs font-bold"
            >
              Reset Pencarian
            </RippleButton>
          </div>
        )}
      </section>

      {/* Support CTA */}
      <section className="py-16 px-6 md:px-12 bg-surface-container-low/40 border-t border-surface-container-high text-center">
        <div className="max-w-[600px] mx-auto space-y-4">
          <h3 className="text-xl md:text-2xl font-bold text-on-surface font-plus-jakarta">
            {cta.title}
          </h3>
          <p className="text-sm text-on-surface-variant">
            {cta.description}
          </p>
          <div className="pt-4">
            <RippleButton className="bg-primary text-white px-8 py-3.5 rounded-full text-sm font-bold shadow-md hover:brightness-110">
              {cta.ctaText}
            </RippleButton>
          </div>
        </div>
      </section>
    </div>
  );
}
