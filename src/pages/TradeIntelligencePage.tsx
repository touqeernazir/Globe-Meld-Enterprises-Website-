import { useState, useEffect } from 'react';
import { INTELLIGENCE_CATEGORIES } from '../catalog/tradeKnowledge';
import { useRouter } from '../components/RouterContext';

export function TradeIntelligencePage() {
  const { navigate, setPageMeta } = useRouter();
  const [selected, setSelected] = useState<string>('All Categories');

  useEffect(() => {
    setPageMeta(
      'Global Trade Intelligence Hub – Globe Meld Enterprises',
      'Editorial hub for future verified updates across agricultural commodity markets, trade insights, export regulations, and documentation standards.'
    );
  }, [setPageMeta]);

  const displayedCategories = INTELLIGENCE_CATEGORIES.filter((c) => c !== 'All Categories');

  return (
    <div>
      <section className="border-b border-[#E3E7EC] bg-[#F5F7F9] py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <p className="text-[12.5px] font-medium text-[#C7A45D]">Knowledge Hub</p>
          <h1 className="mt-2 font-[Poppins] text-[clamp(2rem,3.4vw,2.85rem)] font-semibold tracking-tight text-[#102B46]">
            Global Trade Intelligence
          </h1>
          <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-[#5A6572]">
            A structured publication space prepared for verified agricultural market notes, regulatory updates, and
            international trade guidance. We only publish confirmed, attributable insights — no placeholder statistics
            or invented reports.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {INTELLIGENCE_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelected(category)}
                className={`px-3.5 py-2 text-[13px] font-medium whitespace-nowrap transition-colors ${
                  selected === category
                    ? 'bg-[#102B46] text-white'
                    : 'border border-[#E3E7EC] bg-white text-[#5A6572] hover:text-[#102B46]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <div className="border border-[#E3E7EC] bg-[#F5F7F9] px-6 py-14 text-center">
            <p className="text-[12px] font-medium text-[#C7A45D]">
              {selected}
            </p>
            <h2 className="mt-2 font-[Poppins] text-[22px] font-semibold text-[#102B46]">
              No published bulletins in this section yet
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-[14.5px] leading-relaxed text-[#5A6572]">
              This knowledge hub is ready for upcoming verified trade updates, crop notes, and documentation briefings.
              For current commodity availability or indicative terms, please reach out to our trading desk directly.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => navigate('/request-quote')}
                className="bg-[#102B46] px-5 py-2.5 text-[13.5px] font-medium text-white hover:bg-[#173D5B]"
              >
                Request a Quote
              </button>
              <button
                type="button"
                onClick={() => navigate('/trade-documentation')}
                className="border border-[#102B46] bg-white px-5 py-2.5 text-[13.5px] font-medium text-[#102B46] hover:bg-[#EAEFF4]"
              >
                Read Documentation Guide
              </button>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {displayedCategories.map((cat, idx) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelected(cat)}
                className={`border p-5 text-left transition-colors ${
                  selected === cat
                    ? 'border-[#102B46] bg-[#F5F7F9]'
                    : 'border-[#E3E7EC] bg-white hover:border-[#102B46]/40'
                }`}
              >
                <span className="font-[IBM_Plex_Mono] text-[11.5px] text-[#C7A45D]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <p className="mt-2 font-[Poppins] text-[15px] font-semibold text-[#102B46]">
                  {cat}
                </p>
                <p className="mt-1 text-[12.5px] text-[#5A6572]">
                  Ready for upcoming articles
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
