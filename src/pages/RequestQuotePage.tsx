import { useState, useEffect, FormEvent } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { COMPANY } from '../catalog/company';
import { EXPORT_CATEGORIES } from '../catalog/products';
import { INCOTERMS_2020 } from '../catalog/tradeKnowledge';
import { useRouter } from '../components/RouterContext';

interface QuoteOutcome {
  ok: boolean;
  referenceId?: string;
  emailRelayDispatched?: boolean;
  error?: string;
}

const PRODUCT_OPTIONS = [
  ...EXPORT_CATEGORIES.map((c) => c.name),
  'Imported Spices',
  'Other Commodity',
];

export function RequestQuotePage() {
  const { quotePrefill, clearQuotePrefill, setPageMeta } = useRouter();
  const [customSpecs, setCustomSpecs] = useState<Array<{ label: string; value: string }>>([]);
  const [submitting, setSubmitting] = useState(false);
  const [outcome, setOutcome] = useState<QuoteOutcome | null>(null);

  const [form, setForm] = useState({
    buyerName: '',
    companyName: '',
    country: '',
    email: '',
    phone: '',
    product: EXPORT_CATEGORIES[0].name,
    varietyOrGrade: '',
    requiredQuantity: '',
    packagingRequirements: '',
    destinationPort: '',
    preferredIncoterm: 'FOB',
    additionalRequirements: '',
  });

  useEffect(() => {
    setPageMeta(
      'Request a Quotation – Globe Meld Enterprises',
      'Request a B2B export or import quotation for Himalayan pink salt, Pakistani rice, sesame seeds, dehydrated onions, moringa products, or imported spices.'
    );
  }, [setPageMeta]);

  useEffect(() => {
    if (quotePrefill) {
      setForm((prev) => ({
        ...prev,
        product: quotePrefill.product || prev.product,
        varietyOrGrade: quotePrefill.varietyOrGrade || '',
        additionalRequirements: quotePrefill.note || prev.additionalRequirements,
      }));
      setCustomSpecs(quotePrefill.customSpecs || []);
      clearQuotePrefill();
    }
  }, [quotePrefill, clearQuotePrefill]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setOutcome(null);
    setSubmitting(true);
    try {
      const response = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          customSpecs: customSpecs.length > 0 ? customSpecs : undefined,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        setOutcome({
          ok: false,
          error: data?.error || 'Please complete all required fields with a valid email address.',
        });
      } else {
        setOutcome({
          ok: true,
          referenceId: data.referenceId,
          emailRelayDispatched: Boolean(data.emailRelayDispatched),
        });
      }
    } catch {
      setOutcome({
        ok: false,
        error: 'Unable to reach the quotation server right now. Please contact us directly via email or WhatsApp.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'mt-1.5 w-full border border-[#CBD3DC] bg-white px-3.5 py-2.5 text-[14px] text-[#102B46] placeholder:text-[#8A95A2] focus:border-[#102B46] focus:outline-none';

  return (
    <div>
      <section className="border-b border-[#E3E7EC] bg-[#F5F7F9] py-14 lg:py-18">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <p className="text-[12.5px] font-medium text-[#C7A45D]">B2B Quotation Desk</p>
          <h1 className="mt-2 font-[Poppins] text-[clamp(2rem,3.4vw,2.85rem)] font-semibold tracking-tight text-[#102B46]">
            Request a Quotation
          </h1>
          <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-[#5A6572]">
            Provide your target product, grade, volume, packaging, and preferred Incoterms 2020 basis. Product details
            are populated automatically when initiated from any product page.
          </p>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-5 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-8">
            <div className="border border-[#E3E7EC] bg-white p-6 sm:p-8">
              {outcome?.ok && (
                <div className="mb-7 border border-[#2C6E49]/40 bg-[#F3F8F5] p-5 text-[#1B4332]">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                    <div className="text-[14px]">
                      <p className="font-semibold">
                        Quotation Request Logged — Reference ID:{' '}
                        <span className="font-[IBM_Plex_Mono]">{outcome.referenceId}</span>
                      </p>
                      <p className="mt-1.5 leading-relaxed">
                        {outcome.emailRelayDispatched
                          ? 'Your quotation request has been saved and forwarded to our notification endpoint.'
                          : 'Your request is saved on this server. Because automated email forwarding is not yet configured here, please also share your reference ID via email or WhatsApp for prompt commercial follow-up.'}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-4">
                        <a
                          href={`mailto:${COMPANY.emailPrimary}?subject=RFQ%20${encodeURIComponent(outcome.referenceId || '')}%20-%20${encodeURIComponent(form.product)}`}
                          className="font-medium underline underline-offset-4"
                        >
                          Email {COMPANY.emailPrimary}
                        </a>
                        <a
                          href={`${COMPANY.whatsappHref}?text=${encodeURIComponent(`Hello Globe Meld Enterprises, following up on RFQ ${outcome.referenceId} for ${form.varietyOrGrade || form.product}.`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium underline underline-offset-4"
                        >
                          Send via WhatsApp
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {outcome && !outcome.ok && (
                <div className="mb-7 flex items-start gap-3 border border-[#A63D40]/40 bg-[#FDF3F3] p-4 text-[14px] text-[#7A2326]">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                  <p>{outcome.error}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="rfq-name" className="block text-[13px] font-medium text-[#102B46]">
                    Buyer Name *
                  </label>
                  <input
                    id="rfq-name"
                    type="text"
                    required
                    value={form.buyerName}
                    onChange={(e) => setForm({ ...form, buyerName: e.target.value })}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="rfq-company" className="block text-[13px] font-medium text-[#102B46]">
                    Company Name
                  </label>
                  <input
                    id="rfq-company"
                    type="text"
                    value={form.companyName}
                    onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="rfq-country" className="block text-[13px] font-medium text-[#102B46]">
                    Country *
                  </label>
                  <input
                    id="rfq-country"
                    type="text"
                    required
                    value={form.country}
                    onChange={(e) => setForm({ ...form, country: e.target.value })}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="rfq-email" className="block text-[13px] font-medium text-[#102B46]">
                    Business Email *
                  </label>
                  <input
                    id="rfq-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="rfq-phone" className="block text-[13px] font-medium text-[#102B46]">
                    Phone / WhatsApp
                  </label>
                  <input
                    id="rfq-phone"
                    type="tel"
                    placeholder="+..."
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="rfq-product" className="block text-[13px] font-medium text-[#102B46]">
                    Product *
                  </label>
                  <select
                    id="rfq-product"
                    required
                    value={form.product}
                    onChange={(e) => setForm({ ...form, product: e.target.value })}
                    className={inputClass}
                  >
                    {PRODUCT_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="rfq-variety" className="block text-[13px] font-medium text-[#102B46]">
                    Product Variety / Grade
                  </label>
                  <input
                    id="rfq-variety"
                    type="text"
                    placeholder="e.g., 1121 Basmati Steam / Sortex White"
                    value={form.varietyOrGrade}
                    onChange={(e) => setForm({ ...form, varietyOrGrade: e.target.value })}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="rfq-quantity" className="block text-[13px] font-medium text-[#102B46]">
                    Required Quantity *
                  </label>
                  <input
                    id="rfq-quantity"
                    type="text"
                    required
                    placeholder="e.g., 25 MT / 1 × 20ft FCL"
                    value={form.requiredQuantity}
                    onChange={(e) => setForm({ ...form, requiredQuantity: e.target.value })}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="rfq-packaging" className="block text-[13px] font-medium text-[#102B46]">
                    Packaging Requirements
                  </label>
                  <input
                    id="rfq-packaging"
                    type="text"
                    placeholder="e.g., 25 kg PP bags / Private label 5 kg"
                    value={form.packagingRequirements}
                    onChange={(e) => setForm({ ...form, packagingRequirements: e.target.value })}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="rfq-port" className="block text-[13px] font-medium text-[#102B46]">
                    Destination Port
                  </label>
                  <input
                    id="rfq-port"
                    type="text"
                    placeholder="e.g., Jebel Ali, Rotterdam, Mombasa"
                    value={form.destinationPort}
                    onChange={(e) => setForm({ ...form, destinationPort: e.target.value })}
                    className={inputClass}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="rfq-incoterm" className="block text-[13px] font-medium text-[#102B46]">
                    Preferred Incoterm (2020)
                  </label>
                  <select
                    id="rfq-incoterm"
                    value={form.preferredIncoterm}
                    onChange={(e) => setForm({ ...form, preferredIncoterm: e.target.value })}
                    className={inputClass}
                  >
                    {INCOTERMS_2020.map((term) => (
                      <option key={term.code} value={term.code}>
                        {term.code} — {term.name}
                      </option>
                    ))}
                  </select>
                </div>

                {customSpecs.length > 0 && (
                  <div className="sm:col-span-2 border border-[#E3E7EC] bg-[#F5F7F9] p-4">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[13px] font-semibold text-[#102B46]">
                        Attached Product Specifications
                      </p>
                      <button
                        type="button"
                        onClick={() => setCustomSpecs([])}
                        className="text-[12px] text-[#5A6572] hover:text-[#102B46]"
                      >
                        Remove
                      </button>
                    </div>
                    <ul className="mt-2.5 grid grid-cols-1 gap-x-6 gap-y-1 text-[12.5px] text-[#252B32] sm:grid-cols-2">
                      {customSpecs.map((spec) => (
                        <li key={spec.label} className="tabular-nums">
                          <span className="font-medium text-[#102B46]">{spec.label}:</span> {spec.value}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="sm:col-span-2">
                  <label htmlFor="rfq-notes" className="block text-[13px] font-medium text-[#102B46]">
                    Additional Requirements
                  </label>
                  <textarea
                    id="rfq-notes"
                    rows={4}
                    placeholder="Inspection requests (SGS/BV), certification inquiries, target shipment window, or private-label notes..."
                    value={form.additionalRequirements}
                    onChange={(e) => setForm({ ...form, additionalRequirements: e.target.value })}
                    className={inputClass}
                  />
                </div>

                <div className="sm:col-span-2 pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="bg-[#102B46] px-7 py-3 text-[14px] font-medium text-white transition-colors hover:bg-[#173D5B] disabled:opacity-60"
                  >
                    {submitting ? 'Submitting Request...' : 'Submit Quotation Request'}
                  </button>
                </div>
              </form>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="border border-[#E3E7EC] bg-[#F5F7F9] p-6">
              <h2 className="font-[Poppins] text-[16px] font-semibold text-[#102B46]">
                Quotation Checklist
              </h2>
              <ul className="mt-4 space-y-2.5 text-[13.5px] leading-relaxed text-[#5A6572]">
                <li>· Confirm exact variety, mesh, grain size, or grade.</li>
                <li>· Specify bulk bag vs. retail private-label packing.</li>
                <li>· Note destination port and preferred Incoterms 2020.</li>
                <li>· Mention any lab testing or pre-shipment inspection needs.</li>
              </ul>
            </div>

            <div className="border border-[#E3E7EC] bg-white p-6">
              <h2 className="font-[Poppins] text-[16px] font-semibold text-[#102B46]">
                Direct Trade Channels
              </h2>
              <p className="mt-2 text-[13.5px] text-[#5A6572]">
                For time-sensitive inquiries, contact us directly:
              </p>
              <div className="mt-4 space-y-2 text-[13.5px]">
                <a
                  href={`mailto:${COMPANY.emailPrimary}`}
                  className="block font-medium text-[#102B46] hover:text-[#C7A45D]"
                >
                  {COMPANY.emailPrimary}
                </a>
                <a
                  href={COMPANY.phoneHref}
                  className="block tabular-nums font-medium text-[#102B46] hover:text-[#C7A45D]"
                >
                  +923166239144
                </a>
                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block border border-[#102B46] px-4 py-2 text-[13px] font-medium text-[#102B46] hover:bg-[#102B46] hover:text-white"
                >
                  WhatsApp Direct
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
