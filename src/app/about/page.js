// Dynamic data loaded from siteData.json
import RippleButton from "@/components/RippleButton";
import siteData from "@/data/siteData.json";

export const metadata = {
  title: "Tentang Kami | MEALIT - Makan Sehat, Budget Tetap Irit",
  description: "Temui tim di balik MEALIT, pelajari nilai-nilai utama kami, kisah perjalanan kami, dan dampak positif yang kami bawa untuk membantu Anda makan sehat dengan budget irit.",
  openGraph: {
    title: "Tentang Kami | MEALIT - Makan Sehat, Budget Tetap Irit",
    description: "Temui tim di balik MEALIT, pelajari nilai-nilai utama kami, kisah perjalanan kami, dan dampak positif yang kami bawa untuk membantu Anda makan sehat dengan budget irit.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tentang Kami | MEALIT - Makan Sehat, Budget Tetap Irit",
    description: "Temui tim di balik MEALIT, pelajari nilai-nilai utama kami, kisah perjalanan kami, dan dampak positif yang kami bawa untuk membantu Anda makan sehat dengan budget irit.",
  }
};

export default function About() {
  const { hero, story, values, impact, team, cta } = siteData.about;

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden px-6 md:px-12 bg-surface">
        <div className="absolute inset-0 z-0">
          <img
            className="w-full h-full object-cover opacity-15 scale-105"
            alt="Sayuran hijau segar"
            src={hero.image}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface to-surface"></div>
        </div>
        <div className="relative z-10 max-w-[1280px] mx-auto w-full py-16">
          <div className="max-w-2xl text-left space-y-6">
            <span className="inline-block px-4 py-1 bg-primary-container/10 text-primary rounded-full text-xs font-bold uppercase tracking-wider">
              {hero.badge}
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-on-surface font-plus-jakarta">
              {hero.title}<span className="text-primary">{hero.accentTitle}</span>.
            </h1>
            <p className="text-base md:text-lg text-on-surface-variant leading-relaxed">
              {hero.description}
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <RippleButton className="bg-primary text-white px-8 py-4 rounded-xl text-sm font-bold shadow-lg shadow-primary/20 hover:brightness-110">
                {hero.ctaText}
              </RippleButton>
              <RippleButton className="bg-surface-container-low text-primary px-8 py-4 rounded-xl text-sm font-bold border border-primary/10 hover:bg-surface-container transition-colors">
                {hero.secondaryCtaText}
              </RippleButton>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid: Our Story */}
      <section className="py-16 md:py-24 px-6 md:px-12 max-w-[1280px] mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Text block */}
          <div className="md:col-span-7 bg-white p-8 md:p-12 rounded-[32px] shadow-sm relative overflow-hidden flex flex-col justify-center border border-surface-container-low">
            <div className="absolute top-0 right-0 p-8 opacity-[0.03]">
              <span className="material-symbols-outlined text-[150px] text-primary">
                history_edu
              </span>
            </div>
            <h2 className="text-3xl font-bold text-on-surface mb-6 font-plus-jakarta">{story.title}</h2>
            <div className="space-y-4 text-sm md:text-base text-on-surface-variant leading-relaxed font-plus-jakarta">
              {story.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
          {/* Image Block */}
          <div className="md:col-span-5 rounded-[32px] overflow-hidden min-h-[300px] shadow-sm border border-surface-container-low">
            <img
              className="w-full h-full object-cover"
              alt="Dua orang menyiapkan makanan sehat"
              src={story.image}
            />
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-24 bg-surface-container-low/50 w-full">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 w-full">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl font-bold text-on-surface font-plus-jakarta">{values.title}</h2>
            <p className="text-sm md:text-base text-on-surface-variant max-w-xl mx-auto">
              {values.subtitle}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.list.map((val, idx) => {
              // Map colors for background containers
              let iconColorClass = "text-primary";
              let iconBgClass = "bg-primary-container/10";
              if (val.color === "secondary") {
                iconColorClass = "text-secondary";
                iconBgClass = "bg-secondary-fixed/35";
              } else if (val.color === "tertiary") {
                iconColorClass = "text-tertiary";
                iconBgClass = "bg-tertiary-fixed/35";
              } else if (val.color === "primary-fixed") {
                iconColorClass = "text-primary";
                iconBgClass = "bg-primary-fixed/35";
              }

              return (
                <div
                  key={idx}
                  className="bg-white p-8 rounded-[24px] text-center shadow-sm hover:shadow-md transition-all duration-300 group border border-surface-container-high"
                >
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 ${iconBgClass}`}>
                    <span className={`material-symbols-outlined text-[32px] ${iconColorClass}`}>{val.icon}</span>
                  </div>
                  <h3 className="text-lg font-bold text-on-surface mb-2 font-plus-jakarta">{val.title}</h3>
                  <p className="text-xs text-on-surface-variant">{val.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-16 md:py-24 px-6 md:px-12 max-w-[1280px] mx-auto w-full">
        <div className="relative bg-primary rounded-[40px] p-8 md:p-16 flex flex-col lg:flex-row items-center gap-12 overflow-hidden shadow-2xl">
          <div className="w-full lg:w-1/2 text-white space-y-6">
            <h2 className="text-3xl md:text-4xl font-extrabold font-plus-jakarta">{impact.title}</h2>
            <p className="text-base text-white/80 leading-relaxed">
              {impact.description}
            </p>
            <div className="grid grid-cols-2 gap-8 pt-4">
              {impact.stats.map((stat, idx) => (
                <div key={idx}>
                  <div className="text-3xl md:text-4xl font-extrabold text-primary-fixed">{stat.value}</div>
                  <div className="text-xs font-semibold text-white/80 uppercase tracking-widest mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
            <div className="aspect-[4/3] w-full max-w-[450px] rounded-[32px] overflow-hidden shadow-2xl rotate-3 border-4 border-white/10">
              <img
                className="w-full h-full object-cover"
                alt="Wadah persiapan makanan berwarna-warni"
                src={impact.image}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 md:py-24 max-w-[1280px] mx-auto px-6 md:px-12 w-full">
        <div className="mb-16 text-center space-y-4">
          <h2 className="text-3xl font-bold text-on-surface font-plus-jakarta">
            {team.title}
          </h2>
          <p className="text-sm md:text-base text-on-surface-variant max-w-xl mx-auto">
            {team.subtitle}
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.members.map((member, idx) => (
            <div key={idx} className="group space-y-4">
              <div className="aspect-[4/5] rounded-[24px] overflow-hidden relative shadow-md">
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  alt={`Potret ${member.name}`}
                  src={member.image}
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                  <p className="text-white font-bold text-base font-plus-jakarta">{member.name}</p>
                  <p className="text-primary-container text-xs font-semibold mt-1">{member.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 px-6 md:px-12 max-w-[1024px] mx-auto text-center w-full">
        <div className="bg-surface-container-high rounded-[40px] p-8 md:p-16 border-2 border-dashed border-primary/20">
          <h2 className="text-3xl font-bold text-on-surface mb-4 font-plus-jakarta">{cta.title}</h2>
          <p className="text-base text-on-surface-variant mb-8 max-w-xl mx-auto font-plus-jakarta">
            {cta.description}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <RippleButton className="bg-primary text-white px-8 py-4 rounded-2xl text-sm font-bold shadow-lg shadow-primary/30 hover:scale-105 duration-200">
              {cta.ctaText}
            </RippleButton>
            <RippleButton className="bg-white text-primary border border-primary/10 px-8 py-4 rounded-2xl text-sm font-bold hover:bg-surface-container-low duration-200">
              {cta.secondaryCtaText}
            </RippleButton>
          </div>
          <p className="mt-6 text-xs text-on-surface-variant opacity-70">
            {cta.disclaimer}
          </p>
        </div>
      </section>
    </div>
  );
}
