import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { COMPANY } from '../catalog/company';
import { useRouter } from '../components/RouterContext';

export function ServicesPage() {
  const { navigate, setPageMeta } = useRouter();

  useEffect(() => {
    setPageMeta(
      'Services & Business Model – Globe Meld Enterprises',
      'Product sourcing, bulk wholesale supply, private labeling, customized packaging, quality coordination, and international trade logistics from Pakistan.'
    );
  }, [setPageMeta]);

  return (
    <div>
      <section className="border-b border-[#E3E7EC] bg-[#F5F7F9] py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <p className="text-[12.5px] font-medium text-[#C7A45D]">How We Operate</p>
          <h1 className="mt-2 font-[Poppins] text-[clamp(2rem,3.4vw,2.85rem)] font-semibold tracking-tight text-[#102B46]">
            Our Business Model &amp; Services
          </h1>
          <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-[#5A6572]">
            A structured B2B trading framework focused on reliable sourcing, flexible packaging, and clear export/import
            documentation for wholesale buyers worldwide.
          </p>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {COMPANY.services.map((service) => (
              <article key={service.index} className="flex flex-col border border-[#E3E7EC] bg-white p-7">
                <span className="font-[IBM_Plex_Mono] text-[12px] font-medium text-[#C7A45D]">
                  {service.index}
                </span>
                <h2 className="mt-3 font-[Poppins] text-[19px] font-semibold text-[#102B46]">
                  {service.title}
                </h2>
                <p className="mt-2.5 text-[14.5px] font-medium leading-relaxed text-[#252B32]">
                  {service.description}
                </p>
                <p className="mt-3 text-[14px] leading-relaxed text-[#5A6572]">
                  {service.details}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-16 border-t border-[#E3E7EC] pt-14">
            <h2 className="font-[Poppins] text-[24px] font-semibold text-[#102B46]">
              End-to-End Trade Workflow
            </h2>
            <ol className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-5">
              {COMPANY.businessProcess.map((stage) => (
                <li key={stage.step} className="border-t border-[#102B46]/25 pt-4">
                  <span className="font-[IBM_Plex_Mono] text-[12px] text-[#C7A45D]">Step {stage.step}</span>
                  <h3 className="mt-2 font-[Poppins] text-[15px] font-semibold text-[#102B46]">
                    {stage.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#5A6572]">
                    {stage.description}
                  </p>
                </li>
              ))}
            </ol>

            <div className="mt-12 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => navigate('/request-quote')}
                className="inline-flex items-center gap-2 bg-[#102B46] px-6 py-3 text-[14px] font-medium text-white transition-colors hover:bg-[#173D5B]"
              >
                <span>Request a Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/trade-documentation')}
                className="border border-[#102B46] px-6 py-3 text-[14px] font-medium text-[#102B46] transition-colors hover:bg-[#F5F7F9]"
              >
                Review Trade Documentation
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
