import Link from "next/link";
import siteData from "@/data/siteData.json";

export default function Footer() {
  const { logoText } = siteData.global.header;
  const { description, productLinks, companyLinks, socials, legalLinks } = siteData.global.footer;

  return (
    <footer className="bg-surface-container-lowest py-12 md:py-16 border-t border-surface-container-high w-full mt-auto">
      <div className="max-w-[1280px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Logo & Description */}
          <div className="col-span-1 md:col-span-1">
            <span className="font-plus-jakarta text-2xl font-bold text-primary block mb-4">
              {logoText}
            </span>
            <p className="text-sm leading-relaxed text-on-surface-variant">
              {description}
            </p>
          </div>

          {/* Product Links */}
          <div>
            <h5 className="text-sm font-bold text-on-surface mb-4 uppercase tracking-wider">
              Produk
            </h5>
            <ul className="space-y-2">
              {productLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-on-surface-variant hover:text-primary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h5 className="text-sm font-bold text-on-surface mb-4 uppercase tracking-wider">
              Perusahaan
            </h5>
            <ul className="space-y-2">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-on-surface-variant hover:text-primary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Icons */}
          <div>
            <h5 className="text-sm font-bold text-on-surface mb-4 uppercase tracking-wider">
              Media Sosial
            </h5>
            <div className="flex gap-3">
              {socials.map((soc, idx) => (
                <Link
                  key={idx}
                  href={soc.href}
                  className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface-variant hover:bg-primary-container/20 hover:text-primary transition-all duration-200"
                >
                  <span className="material-symbols-outlined">{soc.icon}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 border-t border-surface-container-high flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-on-surface-variant opacity-70">
            © {new Date().getFullYear()} {logoText}. Hak cipta dilindungi undang-undang.
          </p>
          <div className="flex gap-6">
            {legalLinks.map((link) => (
              <Link key={link.name} href={link.href} className="text-xs text-on-surface-variant hover:underline">
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
