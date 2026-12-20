import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { COMPANY } from '../catalog/company';
import { useRouter } from '../components/RouterContext';
import { CeoPortraitPlaceholder, AgriculturalRootsVisual } from '../components/SpiceArtwork';

export function AboutPage() {
  const { navigate, setPageMeta } = useRouter();

  useEffect(() => {
    setPageMeta(
      'About Us & CEO Profile – Globe Meld Enterprises',
      'Learn about Globe Meld Enterprises and CEO Touqeer Nazir — combining engineering discipline with ancestral Punjab agricultural heritage in international trade.'
    );
  }, [setPageMeta]);

  return (
    <div>
      {/* Page Header */}
      <section className="border-b border-[#E3E7EC] bg-[#F5F7F9] py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <p className="text-[12.5px] font-medium text-[#C7A45D]">About Globe Meld Enterprises</p>
          <h1 className="mt-2 max-w-3xl font-[Poppins] text-[clamp(2rem,3.4vw,2.85rem)] font-semibold leading-tight tracking-tight text-[#102B46]">
            {COMPANY.tagline}
          </h1>
          <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-[#5A6572]">
            Based in {COMPANY.location}, Globe Meld Enterprises is a Pakistan-based import-export and international
            trading company focused on agricultural commodities, food products, wholesale supply, customized
            packaging, and long-term buyer partnerships.
          </p>
        </div>
      </section>

      {/* CEO Profile Section */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-start gap-12 px-5 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-4">
            <CeoPortraitPlaceholder />
          </div>

          <div className="lg:col-span-8">
            <p className="text-[12.5px] font-medium text-[#C7A45D]">
              Leadership · CEO Profile
            </p>
            <h2 className="mt-2 font-[Poppins] text-[26px] font-semibold leading-snug tracking-tight text-[#102B46] sm:text-[32px]">
              {COMPANY.ceo.heading}
            </h2>
            <p className="mt-2 text-[15px] font-medium text-[#5A6572]">
              {COMPANY.ceo.name} — {COMPANY.ceo.title}
            </p>

            <div className="mt-6 space-y-4 text-[15.5px] leading-[1.75] text-[#252B32]">
              {COMPANY.ceo.bio.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 border-t border-[#E3E7EC] pt-8 sm:grid-cols-3">
              {COMPANY.ceo.highlights.map((item) => (
                <div key={item.title} className="border border-[#E3E7EC] bg-[#F5F7F9] p-5">
                  <h3 className="font-[Poppins] text-[15px] font-semibold text-[#102B46]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#5A6572]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Agricultural Roots */}
      <section className="border-y border-[#E3E7EC] bg-[#F5F7F9] py-20 lg:py-24">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10 px-5 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <AgriculturalRootsVisual />
          </div>
          <div className="lg:col-span-6">
            <p className="text-[12.5px] font-medium text-[#C7A45D]">Sourcing Advantage</p>
            <h2 className="mt-2 font-[Poppins] text-[28px] font-semibold tracking-tight text-[#102B46]">
              Our Agricultural Roots
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.75] text-[#252B32]">
              Pakistan’s agricultural landscape — from Punjab’s rice-growing plains and fertile farmlands to Khewra’s
              rock salt deposits — underpins our export sourcing network. Family farming heritage provides practical
              crop knowledge and trusted regional connections across producers, mills, and processors.
            </p>
            <p className="mt-3 text-[13.5px] leading-relaxed text-[#5A6572]">
              Note: Farming heritage reflects our leadership’s family background and sourcing insight. Globe Meld
              Enterprises coordinates product supply across independent farms, processors, and partner suppliers rather
              than claiming direct ownership of all agricultural land.
            </p>
          </div>
        </div>
      </section>

      {/* Core Business Activities */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[12.5px] font-medium text-[#C7A45D]">Company Scope</p>
              <h2 className="mt-1.5 font-[Poppins] text-[28px] font-semibold tracking-tight text-[#102B46]">
                Our Core Business Activities
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/services')}
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#102B46] hover:text-[#C7A45D]"
            >
              <span>Explore Our Business Model</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-px border border-[#E3E7EC] bg-[#E3E7EC] sm:grid-cols-2 lg:grid-cols-4">
            {COMPANY.coreActivities.map((activity, idx) => (
              <div key={activity} className="bg-white p-6">
                <span className="font-[IBM_Plex_Mono] text-[12px] text-[#C7A45D]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <p className="mt-2 font-[Poppins] text-[15.5px] font-medium text-[#102B46]">
                  {activity}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border border-[#E3E7EC] bg-[#F5F7F9] p-8">
            <div>
              <h3 className="font-[Poppins] text-[20px] font-semibold text-[#102B46]">
                Start a sourcing or supply conversation
              </h3>
              <p className="mt-1 text-[14.5px] text-[#5A6572]">
                Connect directly with our team in Rahim Yar Khan for bulk product requirements.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="bg-[#102B46] px-6 py-3 text-[14px] font-medium text-white transition-colors hover:bg-[#173D5B]"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
