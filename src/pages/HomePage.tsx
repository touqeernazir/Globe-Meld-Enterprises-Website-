import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { COMPANY } from '../catalog/company';
import { CATEGORY_IMAGES, EXPORT_CATEGORIES, IMPORT_PRODUCTS } from '../catalog/products';
import { useRouter } from '../components/RouterContext';
import { SafeImage } from '../components/SafeImage';
import { SpiceArtwork } from '../components/SpiceArtwork';
import { WorldTradeMap } from '../components/WorldTradeMap';

export function HomePage() {
  const { navigate, setPageMeta } = useRouter();

  useEffect(() => {
    setPageMeta(
      'Globe Meld Enterprises – Pakistan Import & Export Company',
      "Connecting Pakistan's finest agricultural commodities to the world. Exporter of Himalayan pink salt, Basmati rice, sesame seeds, dehydrated onions, and moringa products."
    );
  }, [setPageMeta]);

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-[#102B46] text-white">
        <div className="relative mx-auto min-h-[540px] max-w-[1280px] lg:min-h-[600px] flex items-center">
          {/* Background image with measured contrast scrim */}
          <div className="absolute inset-0">
            <SafeImage
              src={CATEGORY_IMAGES.hero}
              alt="Pakistani Basmati rice, Khewra Himalayan pink salt crystals, and white sesame seeds presented for international trade"
              loading="eager"
              className="h-full w-full object-cover object-center"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#102B46]/95 via-[#102B46]/80 to-[#102B46]/25"
              aria-hidden="true"
            />
          </div>

          <div className="relative z-10 max-w-2xl px-5 py-20 lg:px-8 lg:py-28">
            <div className="mb-5 h-[2px] w-12 bg-[#C7A45D]" aria-hidden="true" />
            <h1 className="font-[Poppins] text-[clamp(2rem,4vw,3.35rem)] font-semibold leading-[1.12] tracking-tight text-white">
              {COMPANY.tagline}
            </h1>
            <p className="mt-5 font-[Poppins] text-[17px] font-medium text-[#E8D5A8] sm:text-[18px]">
              {COMPANY.subTagline}
            </p>
            <p className="mt-3 max-w-xl text-[15.5px] leading-relaxed text-white/85">
              {COMPANY.heroDescription}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => navigate('/export-products')}
                className="inline-flex items-center gap-2 bg-[#C7A45D] px-6 py-3 text-[14px] font-semibold text-[#102B46] transition-colors hover:bg-[#B5924C] whitespace-nowrap shrink-0"
              >
                <span>Explore Our Products</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="inline-flex items-center justify-center border border-white/50 bg-transparent px-6 py-3 text-[14px] font-medium text-white transition-colors hover:border-white hover:bg-white/10 whitespace-nowrap shrink-0"
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Who We Are */}
      <section className="border-b border-[#E3E7EC] bg-white py-20 lg:py-24">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10 px-5 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-4">
            <p className="text-[12.5px] font-medium text-[#C7A45D]">Rahim Yar Khan, Punjab, Pakistan</p>
            <h2 className="mt-2 font-[Poppins] text-[28px] font-semibold tracking-tight text-[#102B46] sm:text-[32px]">
              Who We Are
            </h2>
          </div>
          <div className="lg:col-span-8">
            <p className="max-w-3xl text-[16.5px] leading-[1.7] text-[#252B32]">
              Globe Meld Enterprises is an international trading company based in Pakistan, specializing in
              agricultural commodities, food products, and value-added products. We focus on quality sourcing,
              competitive supply solutions, and reliable international trade coordination.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => navigate('/about')}
                className="inline-flex items-center gap-2 border border-[#102B46] px-5 py-2.5 text-[13.5px] font-medium text-[#102B46] transition-colors hover:bg-[#102B46] hover:text-white"
              >
                <span>Discover Our Company</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href="/services"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/services');
                }}
                className="text-[13.5px] font-medium text-[#5A6572] underline-offset-4 hover:text-[#102B46] hover:underline"
              >
                Our Business Model &amp; Services
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Our Export Products */}
      <section className="bg-[#F5F7F9] py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[12.5px] font-medium text-[#C7A45D]">Pakistani Origin Portfolio</p>
              <h2 className="mt-1.5 font-[Poppins] text-[28px] font-semibold tracking-tight text-[#102B46] sm:text-[32px]">
                Our Export Products
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/export-products')}
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#102B46] hover:text-[#173D5B]"
            >
              <span>View Complete Catalogue</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {EXPORT_CATEGORIES.map((category, idx) => (
              <article
                key={category.id}
                className={`group flex flex-col border border-[#E3E7EC] bg-white transition-colors hover:border-[#102B46]/40 ${
                  idx === 0 ? 'lg:col-span-2 lg:grid lg:grid-cols-2' : ''
                }`}
              >
                <div className={`overflow-hidden bg-[#EAEFF4] ${idx === 0 ? 'aspect-[4/3] lg:aspect-auto lg:h-full' : 'aspect-[4/3]'}`}>
                  <SafeImage
                    src={category.image}
                    alt={category.imageAlt}
                    fallbackLabel={category.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-[12px] text-[#5A6572]">{category.origin}</p>
                    <h3 className="mt-1.5 font-[Poppins] text-[19px] font-semibold leading-snug text-[#102B46]">
                      {category.name}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-relaxed text-[#5A6572]">
                      {category.summary}
                    </p>
                  </div>
                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => navigate(`/export-products/${category.id}`)}
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#102B46] transition-colors hover:text-[#C7A45D]"
                    >
                      <span>Explore Products</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. International Commodities We Import */}
      <section className="border-y border-[#E3E7EC] bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[12.5px] font-medium text-[#C7A45D]">Import Business</p>
              <h2 className="mt-1.5 font-[Poppins] text-[28px] font-semibold tracking-tight text-[#102B46] sm:text-[32px]">
                International Commodities We Import
              </h2>
              <p className="mt-2 max-w-2xl text-[15px] text-[#5A6572]">
                Selected international whole spices sourced to serve Pakistan’s food, wholesale, and commodity markets.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/import-business')}
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#102B46] hover:text-[#173D5B]"
            >
              <span>Explore Import Division</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {IMPORT_PRODUCTS.map((spice) => (
              <article
                key={spice.slug}
                className="flex flex-col border border-[#E3E7EC] bg-white transition-colors hover:border-[#102B46]/40"
              >
                <SpiceArtwork slug={spice.slug} title={spice.name} />
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-[Poppins] text-[19px] font-semibold text-[#102B46]">
                      {spice.name}
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-[#5A6572]">
                      {spice.shortDescription}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-[#E3E7EC] pt-4">
                    <button
                      type="button"
                      onClick={() => navigate(`/products/${spice.slug}`)}
                      className="text-[13.5px] font-medium text-[#102B46] hover:text-[#C7A45D]"
                    >
                      View Details
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        navigate('/request-quote', {
                          quotePrefill: {
                            product: spice.name,
                            varietyOrGrade: spice.availableOptions?.[0] || '',
                            inquiryContext: 'Import',
                          },
                        })
                      }
                      className="inline-flex items-center gap-1 text-[13px] font-medium text-[#5A6572] hover:text-[#102B46]"
                    >
                      <span>Inquire</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why Globe Meld Enterprises? */}
      <section className="bg-[#F5F7F9] py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <div className="max-w-xl">
            <p className="text-[12.5px] font-medium text-[#C7A45D]">Trade Capabilities</p>
            <h2 className="mt-1.5 font-[Poppins] text-[28px] font-semibold tracking-tight text-[#102B46] sm:text-[32px]">
              Why Globe Meld Enterprises?
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-px border border-[#E3E7EC] bg-[#E3E7EC] sm:grid-cols-2 lg:grid-cols-3">
            {COMPANY.whyUs.map((item) => (
              <div key={item.index} className="bg-white p-7">
                <span className="font-[IBM_Plex_Mono] text-[12px] font-medium text-[#C7A45D]">
                  {item.index}
                </span>
                <h3 className="mt-3 font-[Poppins] text-[17px] font-semibold text-[#102B46]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#5A6572]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Our Business Process */}
      <section className="border-b border-[#E3E7EC] bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <div className="max-w-xl">
            <p className="text-[12.5px] font-medium text-[#C7A45D]">How We Work</p>
            <h2 className="mt-1.5 font-[Poppins] text-[28px] font-semibold tracking-tight text-[#102B46] sm:text-[32px]">
              Our Business Process
            </h2>
          </div>

          <ol className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-5 md:gap-6">
            {COMPANY.businessProcess.map((stage) => (
              <li key={stage.step} className="relative border-t border-[#102B46]/20 pt-5">
                <span className="font-[IBM_Plex_Mono] text-[12.5px] font-medium text-[#C7A45D]">
                  Step {stage.step}
                </span>
                <h3 className="mt-2 font-[Poppins] text-[15.5px] font-semibold leading-snug text-[#102B46]">
                  {stage.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#5A6572]">
                  {stage.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 7. Global Trade Section */}
      <section className="bg-[#F5F7F9] py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="text-[12.5px] font-medium text-[#C7A45D]">International Reach</p>
            <h2 className="mt-1.5 font-[Poppins] text-[28px] font-semibold tracking-tight text-[#102B46] sm:text-[32px]">
              Bringing Global Markets Together.
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[#5A6572]">
              From our sourcing and trading base in Rahim Yar Khan, Punjab, Pakistan, we aim to serve international
              buyers across Asia, the Middle East, Africa, Europe, North America, and other global markets.
            </p>
          </div>

          <WorldTradeMap />
        </div>
      </section>

      {/* 8. Final CTA */}
      <section className="bg-[#102B46] py-20 text-white">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-8 px-5 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-[Poppins] text-[28px] font-semibold tracking-tight text-white sm:text-[34px]">
              Let&apos;s Build a Global Trade Partnership.
            </h2>
            <p className="mt-3 text-[15.5px] text-white/80">
              Looking for quality Pakistani products or international commodity supplies? Get in touch with our team.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => navigate('/request-quote')}
              className="bg-[#C7A45D] px-6 py-3 text-[14px] font-semibold text-[#102B46] transition-colors hover:bg-[#B5924C] whitespace-nowrap"
            >
              Request a Quote
            </button>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="border border-white/50 px-6 py-3 text-[14px] font-medium text-white transition-colors hover:border-white hover:bg-white/10 whitespace-nowrap"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
