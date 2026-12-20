import { useState, useEffect } from 'react';
import {
  EXPORT_DOCUMENTATION,
  IMPORT_DOCUMENTATION,
  INCOTERMS_2020,
  QUALITY_STANDARDS,
  PAKISTAN_EXPORT_PROCESS,
  PAKISTAN_IMPORT_PROCESS,
} from '../catalog/tradeKnowledge';
import { useRouter } from '../components/RouterContext';

type TradeTab = 'export-docs' | 'import-docs' | 'incoterms' | 'standards' | 'processes';

const TABS: Array<{ id: TradeTab; label: string }> = [
  { id: 'export-docs', label: 'Export Documentation' },
  { id: 'import-docs', label: 'Import Documentation' },
  { id: 'incoterms', label: 'Incoterms 2020' },
  { id: 'standards', label: 'Quality & Standards' },
  { id: 'processes', label: 'Import & Export Process' },
];

export function TradeDocumentationPage() {
  const { navigate, setPageMeta } = useRouter();
  const [activeTab, setActiveTab] = useState<TradeTab>('export-docs');

  useEffect(() => {
    setPageMeta(
      'International Trade & Documentation – Globe Meld Enterprises',
      'Concise guide to export documentation, import documentation, Incoterms 2020 responsibilities, quality certifications, and Pakistani import/export procedures.'
    );
  }, [setPageMeta]);

  return (
    <div>
      {/* Header */}
      <section className="border-b border-[#E3E7EC] bg-[#F5F7F9] py-14 lg:py-18">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <p className="text-[12.5px] font-medium text-[#C7A45D]">Reference Guide</p>
          <h1 className="mt-2 font-[Poppins] text-[clamp(2rem,3.4vw,2.85rem)] font-semibold tracking-tight text-[#102B46]">
            International Trade &amp; Documentation
          </h1>
          <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-[#5A6572]">
            Clear, practical guidance covering export and import documentation, Incoterms 2020 responsibilities,
            recognized quality frameworks, and shipment workflows.
          </p>

          <div
            role="tablist"
            aria-label="Trade documentation sections"
            className="mt-8 flex flex-wrap items-center gap-2"
          >
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 text-[13px] font-medium whitespace-nowrap transition-colors ${
                  activeTab === tab.id
                    ? 'bg-[#102B46] text-white'
                    : 'border border-[#E3E7EC] bg-white text-[#5A6572] hover:text-[#102B46]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-18">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          {/* A. Export Documentation */}
          {activeTab === 'export-docs' && (
            <div>
              <h2 className="font-[Poppins] text-[24px] font-semibold text-[#102B46]">
                A. Export Documentation
              </h2>
              <p className="mt-2 max-w-2xl text-[14.5px] text-[#5A6572]">
                Core shipping, origin, quality, and compliance documents typically prepared for international exports
                from Pakistan.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {EXPORT_DOCUMENTATION.map((doc) => (
                  <div key={doc.number} className="border border-[#E3E7EC] bg-white p-5">
                    <div className="flex items-center justify-between gap-2 text-[12px]">
                      <span className="font-[IBM_Plex_Mono] text-[#C7A45D]">{doc.number}</span>
                      {doc.note && <span className="text-[#5A6572]">{doc.note}</span>}
                    </div>
                    <h3 className="mt-2 font-[Poppins] text-[16px] font-semibold text-[#102B46]">
                      {doc.name}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#5A6572]">
                      {doc.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* B. Import Documentation */}
          {activeTab === 'import-docs' && (
            <div>
              <h2 className="font-[Poppins] text-[24px] font-semibold text-[#102B46]">
                B. Import Documentation
              </h2>
              <p className="mt-2 max-w-2xl text-[14.5px] text-[#5A6572]">
                Key commercial, quarantine, and customs documents generally required when importing spices and
                commodities into Pakistan.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {IMPORT_DOCUMENTATION.map((doc) => (
                  <div key={doc.number} className="border border-[#E3E7EC] bg-white p-5">
                    <div className="flex items-center justify-between gap-2 text-[12px]">
                      <span className="font-[IBM_Plex_Mono] text-[#C7A45D]">{doc.number}</span>
                      {doc.note && <span className="text-[#5A6572]">{doc.note}</span>}
                    </div>
                    <h3 className="mt-2 font-[Poppins] text-[16px] font-semibold text-[#102B46]">
                      {doc.name}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#5A6572]">
                      {doc.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* C. Incoterms 2020 */}
          {activeTab === 'incoterms' && (
            <div>
              <h2 className="font-[Poppins] text-[24px] font-semibold text-[#102B46]">
                C. International Trade Terms — Incoterms® 2020
              </h2>
              <p className="mt-2 max-w-3xl text-[14.5px] text-[#5A6572]">
                Summary of buyer and seller responsibilities for export customs, main freight, marine insurance, import
                customs, and point of risk transfer under the Incoterms 2020 framework.
              </p>

              <div className="mt-8 overflow-x-auto border border-[#E3E7EC]">
                <table className="w-full min-w-[880px] border-collapse text-left text-[13.5px]">
                  <thead>
                    <tr className="border-b border-[#E3E7EC] bg-[#F5F7F9] text-[12px] font-semibold text-[#102B46]">
                      <th className="px-4 py-3">Term</th>
                      <th className="px-4 py-3">Mode</th>
                      <th className="px-4 py-3">Export Customs</th>
                      <th className="px-4 py-3">Main Freight</th>
                      <th className="px-4 py-3">Insurance</th>
                      <th className="px-4 py-3">Import Customs</th>
                      <th className="px-4 py-3">Risk Transfer Point</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E3E7EC]">
                    {INCOTERMS_2020.map((term) => (
                      <tr key={term.code} className="align-top hover:bg-[#F5F7F9]/60">
                        <td className="px-4 py-3.5">
                          <span className="font-[IBM_Plex_Mono] font-semibold text-[#102B46]">
                            {term.code}
                          </span>
                          <span className="block text-[12px] text-[#5A6572]">{term.name}</span>
                        </td>
                        <td className="px-4 py-3.5 text-[#5A6572] whitespace-nowrap">{term.transportMode}</td>
                        <td className="px-4 py-3.5 font-medium text-[#252B32]">{term.exportCustoms}</td>
                        <td className="px-4 py-3.5 font-medium text-[#252B32]">{term.mainFreight}</td>
                        <td className="px-4 py-3.5 text-[#252B32]">{term.insurance}</td>
                        <td className="px-4 py-3.5 font-medium text-[#252B32]">{term.importCustoms}</td>
                        <td className="px-4 py-3.5 text-[#5A6572]">
                          <p className="text-[#252B32]">{term.riskTransfer}</p>
                          <p className="mt-0.5 text-[12.5px]">{term.summary}</p>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* D. Quality Certifications & Standards */}
          {activeTab === 'standards' && (
            <div>
              <h2 className="font-[Poppins] text-[24px] font-semibold text-[#102B46]">
                D. Quality Certifications &amp; Standards
              </h2>
              <p className="mt-2 max-w-3xl text-[14.5px] text-[#5A6572]">
                Applicable food safety, organic, and inspection frameworks vary depending on the product category,
                destination country regulations, and buyer requirements.
              </p>

              <div className="mt-6 border border-[#C7A45D]/50 bg-[#FBF8F1] p-4 text-[13.5px] text-[#524322]">
                Important Notice: The standards listed below are provided strictly for buyer reference. Globe Meld
                Enterprises does not claim to hold any certification unless formally confirmed in writing with
                supporting certificate numbers for the specific product or supplier lot.
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {QUALITY_STANDARDS.map((std) => (
                  <div key={std.code} className="border border-[#E3E7EC] bg-white p-5">
                    <p className="font-[IBM_Plex_Mono] text-[12.5px] font-medium text-[#C7A45D]">
                      {std.code}
                    </p>
                    <h3 className="mt-1.5 font-[Poppins] text-[16px] font-semibold text-[#102B46]">
                      {std.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-[#5A6572]">
                      {std.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* E & F. Pakistani Export & Import Processes */}
          {activeTab === 'processes' && (
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              <div>
                <h2 className="font-[Poppins] text-[22px] font-semibold text-[#102B46]">
                  E. Pakistani Export Process
                </h2>
                <p className="mt-1.5 text-[14px] text-[#5A6572]">
                  Typical 11-step sequence from initial buyer inquiry through shipment and delivery follow-up.
                </p>
                <ol className="mt-6 divide-y divide-[#E3E7EC] border border-[#E3E7EC]">
                  {PAKISTAN_EXPORT_PROCESS.map((s) => (
                    <li key={s.step} className="flex gap-4 p-4">
                      <span className="font-[IBM_Plex_Mono] text-[12.5px] font-medium text-[#C7A45D] shrink-0">
                        {s.step}
                      </span>
                      <div>
                        <h3 className="text-[14.5px] font-semibold text-[#102B46]">{s.title}</h3>
                        <p className="mt-0.5 text-[13px] text-[#5A6572]">{s.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div>
                <h2 className="font-[Poppins] text-[22px] font-semibold text-[#102B46]">
                  F. Pakistani Import Process
                </h2>
                <p className="mt-1.5 text-[14px] text-[#5A6572]">
                  General 10-step framework for sourcing, importing, clearing, and delivering commodities in Pakistan.
                </p>
                <ol className="mt-6 divide-y divide-[#E3E7EC] border border-[#E3E7EC]">
                  {PAKISTAN_IMPORT_PROCESS.map((s) => (
                    <li key={s.step} className="flex gap-4 p-4">
                      <span className="font-[IBM_Plex_Mono] text-[12.5px] font-medium text-[#C7A45D] shrink-0">
                        {s.step}
                      </span>
                      <div>
                        <h3 className="text-[14.5px] font-semibold text-[#102B46]">{s.title}</h3>
                        <p className="mt-0.5 text-[13px] text-[#5A6572]">{s.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          )}

          {/* Mandatory Regulatory Disclaimer & Intelligence Link */}
          <div className="mt-14 border-t border-[#E3E7EC] pt-8">
            <div className="flex flex-col items-start justify-between gap-6 border border-[#E3E7EC] bg-[#F5F7F9] p-6 lg:flex-row lg:items-center">
              <p className="max-w-3xl text-[13px] leading-relaxed text-[#5A6572]">
                <strong className="font-semibold text-[#102B46]">Disclaimer:</strong> Import and export requirements
                vary by product category, HS code, origin, and destination country. Always verify current customs
                regulations, quarantine rules, tariffs, and documentation requirements with relevant authorities and
                licensed customs professionals.
              </p>
              <button
                type="button"
                onClick={() => navigate('/trade-intelligence')}
                className="border border-[#102B46] bg-white px-4 py-2 text-[13px] font-medium text-[#102B46] whitespace-nowrap shrink-0 hover:bg-[#102B46] hover:text-white"
              >
                Visit Trade Intelligence Hub
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
