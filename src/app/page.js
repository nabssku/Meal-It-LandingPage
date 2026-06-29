"use client";

// Dynamic data loaded from siteData.json
import RippleButton from "@/components/RippleButton";
import siteData from "@/data/siteData.json";

export default function Home() {
  const { hero, stats, features, vendorCta } = siteData.home;

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="hero-gradient min-h-[calc(100vh-4rem)] flex items-center py-12 md:py-24">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-12 items-center w-full">
          {/* Left Column: Text Content */}
          <div className="space-y-6 text-center lg:text-left">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary-container/10 text-primary font-semibold text-xs border border-primary/20 tracking-wide uppercase">
              {hero.badge}
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-on-surface leading-tight font-plus-jakarta">
              {hero.title}<span className="text-primary block sm:inline">{hero.accentTitle}</span>
            </h1>
            <p className="text-base md:text-lg text-on-surface-variant max-w-xl mx-auto lg:mx-0 font-plus-jakarta">
              {hero.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <RippleButton
                onClick={() => window.location.href = hero.ctaHref}
                className="bg-primary text-white px-8 py-4 rounded-full text-sm font-bold soft-shadow hover:brightness-110"
              >
                {hero.ctaText}
              </RippleButton>
              <RippleButton className="bg-surface-container-lowest border border-outline-variant text-on-surface px-8 py-4 rounded-full text-sm font-bold hover:bg-surface-container-low">
                {hero.secondaryCtaText}
              </RippleButton>
            </div>
          </div>

          {/* Right Column: Hero Preview Card */}
          <div className="relative mt-8 lg:mt-0 flex justify-center lg:justify-end">
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-primary/5 rounded-full blur-3xl"></div>
            <div className="bg-surface-container-lowest p-4 rounded-2xl soft-shadow border border-surface-container-high transform lg:rotate-2 max-w-[500px] w-full animate-float">
              <img
                alt="Pratinjau Dasbor MEALIT"
                className="rounded-xl w-full h-auto object-cover aspect-[4/3]"
                src={hero.image}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-surface-container-low py-12 md:py-16">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="p-6 bg-surface-container-lowest rounded-2xl border border-surface-container-high shadow-sm hover:shadow-md transition-shadow"
              >
                <h3
                  className={`text-3xl md:text-4xl font-extrabold font-plus-jakarta ${
                    stat.highlight ? "text-secondary" : "text-primary"
                  }`}
                >
                  {stat.number}
                </h3>
                <p className="text-sm font-semibold text-on-surface-variant mt-2">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-surface">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-on-surface font-plus-jakarta">
              {features.title}
            </h2>
            <p className="text-base text-on-surface-variant max-w-2xl mx-auto font-plus-jakarta">
              {features.subtitle}
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.list.map((feat) => {
              // Map dynamic colors
              let iconBgColor = "bg-primary-container/20 text-primary";
              if (feat.color === "secondary") {
                iconBgColor = "bg-secondary-container/20 text-secondary";
              } else if (feat.color === "tertiary") {
                iconBgColor = "bg-tertiary-container/20 text-tertiary";
              }

              return (
                <div
                  key={feat.id}
                  className="bg-surface-container-lowest p-8 rounded-2xl soft-shadow border border-surface-container-low group hover:-translate-y-2 transition-transform duration-300"
                >
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${iconBgColor}`}>
                    <span className="material-symbols-outlined text-[32px]">{feat.icon}</span>
                  </div>
                  <h4 className="text-xl font-bold text-on-surface mb-3 font-plus-jakarta">{feat.title}</h4>
                  <p className="text-sm leading-relaxed text-on-surface-variant">
                    {feat.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Vendor Section */}
      <section className="py-16 md:py-24 bg-surface-container-low/35">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12">
          <div className="bg-inverse-surface rounded-[40px] p-8 md:p-16 text-white overflow-hidden relative shadow-2xl">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/10 blur-[100px] pointer-events-none"></div>
            <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
              <div className="space-y-6 text-left">
                <h2 className="text-3xl md:text-4xl font-bold font-plus-jakarta leading-tight">
                  {vendorCta.title}
                </h2>
                <p className="text-base md:text-lg text-white/80 leading-relaxed font-plus-jakarta">
                  {vendorCta.description}
                </p>
                <div className="pt-4">
                  <RippleButton
                    onClick={() => window.location.href = vendorCta.ctaHref}
                    className="bg-primary text-white hover:bg-primary/95 px-8 py-4 rounded-full text-sm font-bold soft-shadow"
                  >
                    {vendorCta.ctaText}
                  </RippleButton>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {vendorCta.images.map((imgUrl, idx) => (
                  <img
                    key={idx}
                    alt={`Mitra Vendor ${idx + 1}`}
                    className={`rounded-2xl w-full h-48 object-cover shadow-md ${
                      idx === 1 ? "mt-8" : ""
                    }`}
                    src={imgUrl}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
