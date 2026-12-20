import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useRouter } from './RouterContext';
import { EXPORT_CATEGORIES } from '../catalog/products';

function BrandMark() {
  return (
    <span className="relative block h-[52px] w-[88px] shrink-0 overflow-hidden">
      <img
        src="/assets/aistudio/Globe_Meld_Logo_Transparent_ab5b0893.png"
        alt="Globe Meld Enterprises"
        className="pointer-events-none absolute -left-[24.9%] -top-[83%] h-[250%] w-[150.15%] max-w-none"
      />
    </span>
  );
}

export function Header() {
  const { pathname, navigate } = useRouter();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const handleNav = (path: string) => {
    setDropdownOpen(false);
    setMobileOpen(false);
    navigate(path);
  };

  const isActive = (path: string) => {
    if (path === '/') return pathname === '/';
    return pathname === path || pathname.startsWith(`${path}/`);
  };

  const navLinkClass = (active: boolean) =>
    `relative py-1 text-[13px] xl:text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
      active
        ? 'text-[#102B46] after:absolute after:inset-x-0 after:-bottom-1 after:h-[1.5px] after:bg-[#C7A45D]'
        : 'text-[#5A6572] hover:text-[#102B46]'
    }`;

  return (
    <header className="sticky top-0 z-40 h-16 w-full border-b border-[#E3E7EC] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-4 px-5 xl:gap-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('/');
          }}
          className="flex items-center whitespace-nowrap shrink-0"
          aria-label="Globe Meld Enterprises Home"
        >
          <BrandMark />
        </a>

        {/* Zone 2: Desktop Navigation */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-4 xl:gap-6">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/');
            }}
            className={navLinkClass(isActive('/'))}
          >
            Home
          </a>

          <a
            href="/about"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/about');
            }}
            className={navLinkClass(isActive('/about'))}
          >
            About Us
          </a>

          {/* Our Products Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => setDropdownOpen((v) => !v)}
              aria-expanded={dropdownOpen}
              aria-haspopup="menu"
              className={`flex items-center gap-1 ${navLinkClass(
                isActive('/export-products') || isActive('/products')
              )}`}
            >
              <span>Our Products</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${dropdownOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            {dropdownOpen && (
              <div
                role="menu"
                className="absolute left-0 top-full w-[300px] pt-2"
              >
                <div className="border border-[#E3E7EC] bg-white p-2 shadow-lg">
                  <div className="px-3 py-1.5 text-[11px] font-medium tracking-wide text-[#5A6572]">
                    Export Categories
                  </div>
                  {EXPORT_CATEGORIES.map((cat) => (
                    <a
                      key={cat.id}
                      role="menuitem"
                      href={`/export-products/${cat.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNav(`/export-products/${cat.id}`);
                      }}
                      className="block px-3 py-2 text-[13.5px] text-[#252B32] transition-colors hover:bg-[#F5F7F9] hover:text-[#102B46]"
                    >
                      {cat.shortName}
                    </a>
                  ))}
                  <div className="my-1.5 border-t border-[#E3E7EC]" />
                  <a
                    role="menuitem"
                    href="/import-business"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav('/import-business');
                    }}
                    className="block px-3 py-2 text-[13.5px] text-[#252B32] transition-colors hover:bg-[#F5F7F9] hover:text-[#102B46]"
                  >
                    Imported Spices
                  </a>
                  <a
                    role="menuitem"
                    href="/export-products"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav('/export-products');
                    }}
                    className="mt-1 block bg-[#F5F7F9] px-3 py-2 text-[13px] font-medium text-[#102B46] transition-colors hover:bg-[#EAEFF4]"
                  >
                    View Full Export Catalogue
                  </a>
                </div>
              </div>
            )}
          </div>

          <a
            href="/export-products"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/export-products');
            }}
            className={navLinkClass(isActive('/export-products'))}
          >
            Export Business
          </a>

          <a
            href="/import-business"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/import-business');
            }}
            className={navLinkClass(isActive('/import-business'))}
          >
            Import Business
          </a>

          <a
            href="/trade-documentation"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/trade-documentation');
            }}
            className={navLinkClass(isActive('/trade-documentation') || isActive('/trade-intelligence'))}
          >
            Trade &amp; Docs
          </a>

          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/contact');
            }}
            className={navLinkClass(isActive('/contact'))}
          >
            Contact Us
          </a>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('/request-quote')}
            className="hidden sm:inline-flex items-center justify-center bg-[#102B46] px-4 py-2 text-[13px] font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#173D5B]"
          >
            Request a Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#E3E7EC] text-[#102B46] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-b border-[#E3E7EC] bg-white px-5 pb-6 pt-4 shadow-lg lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col divide-y divide-[#E3E7EC]">
            {[
              { label: 'Home', path: '/' },
              { label: 'About Us', path: '/about' },
              { label: 'Services & Business Model', path: '/services' },
              { label: 'Export Business', path: '/export-products' },
              { label: 'Import Business', path: '/import-business' },
              { label: 'Trade & Documentation', path: '/trade-documentation' },
              { label: 'Trade Intelligence Hub', path: '/trade-intelligence' },
              { label: 'Contact Us', path: '/contact' },
            ].map((item) => (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.path);
                }}
                className={`py-3 text-[15px] font-medium ${
                  isActive(item.path) ? 'text-[#102B46]' : 'text-[#5A6572]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 pt-2">
            <div className="mb-2 text-[12px] font-medium text-[#5A6572]">Export Categories</div>
            <div className="grid grid-cols-2 gap-2">
              {EXPORT_CATEGORIES.map((cat) => (
                <a
                  key={cat.id}
                  href={`/export-products/${cat.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(`/export-products/${cat.id}`);
                  }}
                  className="bg-[#F5F7F9] px-3 py-2 text-[13px] text-[#102B46]"
                >
                  {cat.shortName}
                </a>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleNav('/request-quote')}
            className="mt-5 w-full bg-[#102B46] py-3 text-[14px] font-medium text-white"
          >
            Request a Quote
          </button>
        </div>
      )}
    </header>
  );
}
