import { Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY } from '../catalog/company';
import { useRouter } from './RouterContext';

export function Footer() {
  const { navigate } = useRouter();

  const handleLink = (path: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    navigate(path);
  };

  return (
    <footer className="bg-[#102B46] text-white">
      <div className="mx-auto max-w-[1280px] px-5 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="/"
              onClick={handleLink('/')}
              aria-label="Globe Meld Enterprises Home"
              className="inline-block transition-opacity hover:opacity-85"
            >
              <span className="relative block h-[76px] w-[126px] overflow-hidden">
                <img
                  src="/assets/aistudio/Globe_Meld_Logo_Transparent_ab5b0893.png"
                  alt="Globe Meld Enterprises"
                  className="pointer-events-none absolute -left-[24.9%] -top-[83%] h-[250%] w-[150.15%] max-w-none brightness-0 invert"
                />
              </span>
            </a>
            <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-white/75">
              {COMPANY.tagline}
            </p>
            <div className="mt-6 h-[1px] w-12 bg-[#C7A45D]" aria-hidden="true" />
            <p className="mt-4 text-[13px] text-white/65">
              International Import, Export &amp; Commodity Trading
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-[Poppins] text-[13px] font-semibold tracking-wide text-[#C7A45D]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-white/80">
              {[
                { label: 'Home', path: '/' },
                { label: 'About Us', path: '/about' },
                { label: 'Export Products', path: '/export-products' },
                { label: 'Import Products', path: '/import-business' },
                { label: 'Trade & Documentation', path: '/trade-documentation' },
                { label: 'Contact Us', path: '/contact' },
              ].map((link) => (
                <li key={link.path}>
                  <a
                    href={link.path}
                    onClick={handleLink(link.path)}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Categories */}
          <div className="lg:col-span-3">
            <h3 className="font-[Poppins] text-[13px] font-semibold tracking-wide text-[#C7A45D]">
              Product Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-white/80">
              {[
                { label: 'Himalayan Pink Salt', path: '/export-products/himalayan-pink-salt' },
                { label: 'Rice', path: '/export-products/pakistani-rice' },
                { label: 'Sesame Seeds', path: '/export-products/sesame-seeds' },
                { label: 'Dehydrated Onions', path: '/export-products/dehydrated-onion' },
                { label: 'Moringa', path: '/export-products/moringa-products' },
                { label: 'Imported Spices', path: '/import-business' },
              ].map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={handleLink(item.path)}
                    className="transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3">
            <h3 className="font-[Poppins] text-[13px] font-semibold tracking-wide text-[#C7A45D]">
              Contact Information
            </h3>
            <ul className="mt-4 space-y-3.5 text-[14px] text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C7A45D]" aria-hidden="true" />
                <span>{COMPANY.location}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C7A45D]" aria-hidden="true" />
                <a
                  href={`mailto:${COMPANY.emailPrimary}`}
                  className="break-all transition-colors hover:text-white"
                >
                  {COMPANY.emailPrimary}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C7A45D]" aria-hidden="true" />
                <a
                  href={COMPANY.phoneHref}
                  className="tabular-nums transition-colors hover:text-white"
                >
                  +923166239144
                </a>
              </li>
            </ul>
            <a
              href="/request-quote"
              onClick={handleLink('/request-quote')}
              className="mt-6 inline-flex items-center border border-[#C7A45D] px-4 py-2 text-[13px] font-medium text-[#C7A45D] transition-colors hover:bg-[#C7A45D] hover:text-[#102B46]"
            >
              Request a Quote
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 text-[13px] text-white/60 sm:flex-row sm:items-center">
          <p>© 2026 {COMPANY.name}. All Rights Reserved.</p>
          <div className="flex items-center gap-5">
            <a href="/services" onClick={handleLink('/services')} className="hover:text-white">
              Services
            </a>
            <a
              href="/trade-intelligence"
              onClick={handleLink('/trade-intelligence')}
              className="hover:text-white"
            >
              Trade Intelligence
            </a>
            <a href={COMPANY.whatsappHref} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
