import { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { IMPORT_PRODUCTS } from '../catalog/products';
import { PAKISTAN_IMPORT_PROCESS } from '../catalog/tradeKnowledge';
import { useRouter } from '../components/RouterContext';
import { SpiceArtwork } from '../components/SpiceArtwork';

export function ImportBusinessPage() {
  const { navigate, setPageMeta } = useRouter();
  const [origins, setOrigins] = useState<Record<string, string>>({
    'black-pepper': '',
    'green-cardamom': '',
    cloves: '',
  });

  useEffect(() => {
    setPageMeta(
      'Import Business – International Spices | Globe Meld Enterprises',
      'International whole spices imported into Pakistan: Black Pepper, Green Cardamom, and Cloves sourced across verified global origins subject to availability.'
    );
  }, [setPageMeta]);

  return (
    <div>
      {/* Header */}
      <section className="border-b border-[#E3E7EC] bg-[#F5F7F9] py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <p className="text-[12.5px] font-medium text-[#C7A45D]">Import Business Division</p>
          <h1 className="mt-2 font-[Poppins] text-[clamp(2rem,3.4vw,2.85rem)] font-semibold tracking-tight text-[#102B46]">
            International Spices We Import into Pakistan
          </h1>
          <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-[#5A6572]">
            Globe Meld Enterprises sources selected international spices to serve Pakistan’s food, wholesale, and
            commodity markets. Origins and grades remain flexible and are confirmed against current shipment offers.
          </p>
        </div>
      </section>

      {/* Spice Cards */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {IMPORT_PRODUCTS.map((spice) => {
              const preferredOrigin = origins[spice.slug] || '';
              return (
                <article
                  key={spice.slug}
                  className="flex flex-col border border-[#E3E7EC] bg-white"
                >
                  <SpiceArtwork slug={spice.slug} title={spice.name} />

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h2 className="font-[Poppins] text-[21px] font-semibold text-[#102B46]">
                        {spice.name}
                      </h2>
                      <p className="mt-2 text-[14px] leading-relaxed text-[#5A6572]">
                        {spice.shortDescription}
                      </p>

                      <dl className="mt-5 space-y-3 border-t border-[#E3E7EC] pt-4 text-[13.5px]">
                        <div>
                          <dt className="text-[12px] font-medium text-[#5A6572]">
                            Preferred Country of Origin (editable)
                          </dt>
                          <dd className="mt-1">
                            <input
                              type="text"
                              value={preferredOrigin}
                              onChange={(e) =>
                                setOrigins((prev) => ({ ...prev, [spice.slug]: e.target.value }))
                              }
                              placeholder="Enter preferred origin (optional)"
                              aria-label={`Preferred country of origin for ${spice.name}`}
                              className="w-full border border-[#CBD3DC] bg-white px-3 py-1.5 text-[13px] text-[#102B46] placeholder:text-[#8A95A2] focus:border-[#102B46] focus:outline-none"
                            />
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[12px] font-medium text-[#5A6572]">Available Grades</dt>
                          <dd className="mt-0.5 text-[#252B32]">
                            {spice.availableOptions?.join(' · ')}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[12px] font-medium text-[#5A6572]">Packaging</dt>
                          <dd className="mt-0.5 text-[#252B32]">
                            {spice.packagingOptions?.[0]}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#E3E7EC] pt-5">
                      <button
                        type="button"
                        onClick={() => navigate(`/products/${spice.slug}`)}
                        className="text-[13.5px] font-medium text-[#5A6572] hover:text-[#102B46]"
                      >
                        Full Specifications
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          navigate('/request-quote', {
                            quotePrefill: {
                              product: 'Imported Spices',
                              varietyOrGrade: spice.name,
                              inquiryContext: 'Import',
                              customSpecs: preferredOrigin
                                ? [{ label: 'Preferred Origin', value: preferredOrigin }]
                                : undefined,
                            },
                          })
                        }
                        className="inline-flex items-center gap-1.5 bg-[#102B46] px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-[#173D5B] whitespace-nowrap"
                      >
                        <span>Request an Inquiry</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="mt-6 text-[13px] text-[#5A6572]">
            Country of origin, grade availability, and pricing depend on seasonal market offers and verified supplier
            documentation. We do not assume a fixed origin country without confirmed shipment details.
          </p>
        </div>
      </section>

      {/* Import Sourcing & Coordination Process */}
      <section className="border-t border-[#E3E7EC] bg-[#F5F7F9] py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-[12.5px] font-medium text-[#C7A45D]">Import Coordination</p>
            <h2 className="mt-1.5 font-[Poppins] text-[26px] font-semibold tracking-tight text-[#102B46]">
              Import Sourcing &amp; Supply Process
            </h2>
            <p className="mt-2 text-[14.5px] text-[#5A6572]">
              A disciplined ten-step import framework aligning international spice supply with Pakistan customs and
              food quarantine compliance.
            </p>
          </div>

          <ol className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {PAKISTAN_IMPORT_PROCESS.map((stage) => (
              <li key={stage.step} className="border border-[#E3E7EC] bg-white p-5">
                <span className="font-[IBM_Plex_Mono] text-[12px] text-[#C7A45D]">
                  {stage.step}
                </span>
                <h3 className="mt-2 font-[Poppins] text-[14.5px] font-semibold text-[#102B46]">
                  {stage.title}
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#5A6572]">
                  {stage.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
