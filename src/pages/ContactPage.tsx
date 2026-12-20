import { useState, useEffect, FormEvent } from 'react';
import { Mail, MapPin, MessageCircle, Phone, CheckCircle2, AlertCircle } from 'lucide-react';
import { COMPANY } from '../catalog/company';
import { useRouter } from '../components/RouterContext';

interface SubmitOutcome {
  ok: boolean;
  referenceId?: string;
  emailRelayDispatched?: boolean;
  error?: string;
}

export function ContactPage() {
  const { setPageMeta } = useRouter();
  const [backendStatus, setBackendStatus] = useState<{ backendReady: boolean; emailRelayConfigured: boolean } | null>(null);

  const [form, setForm] = useState({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    country: '',
    inquiryType: 'Export',
    product: '',
    requiredQuantity: '',
    destinationCountry: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [outcome, setOutcome] = useState<SubmitOutcome | null>(null);

  useEffect(() => {
    setPageMeta(
      'Contact Us – Globe Meld Enterprises',
      'Contact Globe Meld Enterprises in Rahim Yar Khan, Punjab, Pakistan for import, export, wholesale supply, and private-label inquiries.'
    );

    fetch('/api/status')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) setBackendStatus(data);
      })
      .catch(() => setBackendStatus(null));
  }, [setPageMeta]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setOutcome(null);
    setSubmitting(true);
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok) {
        setOutcome({ ok: false, error: data?.error || 'Could not submit inquiry. Please verify your entries.' });
      } else {
        setOutcome({
          ok: true,
          referenceId: data.referenceId,
          emailRelayDispatched: Boolean(data.emailRelayDispatched),
        });
        setForm({
          fullName: '',
          companyName: '',
          email: '',
          phone: '',
          country: '',
          inquiryType: 'Export',
          product: '',
          requiredQuantity: '',
          destinationCountry: '',
          message: '',
        });
      }
    } catch {
      setOutcome({
        ok: false,
        error: 'Unable to reach the inquiry server. Please contact us directly by email or WhatsApp below.',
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
          <p className="text-[12.5px] font-medium text-[#C7A45D]">Direct Trade Desk</p>
          <h1 className="mt-2 font-[Poppins] text-[clamp(2rem,3.4vw,2.85rem)] font-semibold tracking-tight text-[#102B46]">
            Contact Us
          </h1>
          <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-[#5A6572]">
            Reach Globe Meld Enterprises for product sourcing, wholesale supply inquiries, customized packaging, or
            international trade partnerships.
          </p>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-12 px-5 lg:grid-cols-12 lg:px-8">
          {/* Contact Details */}
          <div className="lg:col-span-4 space-y-6">
            <div className="border border-[#E3E7EC] bg-[#F5F7F9] p-6">
              <h2 className="font-[Poppins] text-[18px] font-semibold text-[#102B46]">
                {COMPANY.name}
              </h2>
              <div className="mt-5 space-y-4 text-[14px] text-[#252B32]">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C7A45D]" aria-hidden="true" />
                  <div>
                    <p className="text-[12px] font-medium text-[#5A6572]">Location</p>
                    <p className="mt-0.5">{COMPANY.location}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C7A45D]" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-[12px] font-medium text-[#5A6572]">Business Email</p>
                    <a
                      href={`mailto:${COMPANY.emailPrimary}`}
                      className="mt-0.5 block break-all font-medium text-[#102B46] hover:text-[#C7A45D]"
                    >
                      {COMPANY.emailPrimary}
                    </a>
                    <a
                      href={`mailto:${COMPANY.emailSecondary}`}
                      className="mt-1 block break-all text-[13px] text-[#5A6572] hover:text-[#102B46]"
                    >
                      {COMPANY.emailSecondary}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C7A45D]" aria-hidden="true" />
                  <div>
                    <p className="text-[12px] font-medium text-[#5A6572]">Phone / Call</p>
                    <a
                      href={COMPANY.phoneHref}
                      className="mt-0.5 block tabular-nums font-medium text-[#102B46] hover:text-[#C7A45D]"
                    >
                      +923166239144
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2.5 border-t border-[#E3E7EC] pt-5">
                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#102B46] px-4 py-2.5 text-[13.5px] font-medium text-white transition-colors hover:bg-[#173D5B]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
                <a
                  href={`mailto:${COMPANY.emailPrimary}`}
                  className="inline-flex items-center justify-center gap-2 border border-[#102B46] bg-white px-4 py-2.5 text-[13.5px] font-medium text-[#102B46] transition-colors hover:bg-[#EAEFF4]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Send Direct Email</span>
                </a>
              </div>
            </div>

            {backendStatus && !backendStatus.emailRelayConfigured && (
              <div className="border border-[#E3E7EC] bg-white p-4 text-[12.5px] leading-relaxed text-[#5A6572]">
                Submissions are logged securely with a reference ID on this server. Outbound email forwarding is not
                yet connected — for urgent trade inquiries, also message us directly via WhatsApp or Email.
              </div>
            )}
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-8">
            <div className="border border-[#E3E7EC] bg-white p-6 sm:p-8">
              <h2 className="font-[Poppins] text-[22px] font-semibold text-[#102B46]">
                General Trade Inquiry
              </h2>
              <p className="mt-1.5 text-[14px] text-[#5A6572]">
                Share your sourcing or supply requirements below. Fields marked * are required.
              </p>

              {outcome?.ok && (
                <div className="mt-6 border border-[#2C6E49]/40 bg-[#F3F8F5] p-5 text-[#1B4332]">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                    <div className="text-[14px]">
                      <p className="font-semibold">
                        Inquiry Recorded — Reference ID:{' '}
                        <span className="font-[IBM_Plex_Mono]">{outcome.referenceId}</span>
                      </p>
                      <p className="mt-1.5 leading-relaxed">
                        {outcome.emailRelayDispatched
                          ? 'Your inquiry has been saved and forwarded to our notification endpoint.'
                          : 'Your inquiry has been saved on the server. Because automated email dispatch is not yet configured on this server, please also reach us directly via email or WhatsApp with your reference ID for immediate response.'}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-3">
                        <a
                          href={`mailto:${COMPANY.emailPrimary}?subject=Inquiry%20${encodeURIComponent(outcome.referenceId || '')}`}
                          className="font-medium underline underline-offset-4"
                        >
                          Email {COMPANY.emailPrimary}
                        </a>
                        <a
                          href={`${COMPANY.whatsappHref}?text=${encodeURIComponent(`Hello Globe Meld Enterprises, referencing inquiry ${outcome.referenceId}.`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium underline underline-offset-4"
                        >
                          Message on WhatsApp
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {outcome && !outcome.ok && (
                <div className="mt-6 flex items-start gap-3 border border-[#A63D40]/40 bg-[#FDF3F3] p-4 text-[14px] text-[#7A2326]">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                  <p>{outcome.error}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="inq-name" className="block text-[13px] font-medium text-[#102B46]">
                    Full Name *
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="inq-company" className="block text-[13px] font-medium text-[#102B46]">
                    Company Name
                  </label>
                  <input
                    id="inq-company"
                    type="text"
                    value={form.companyName}
                    onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="inq-email" className="block text-[13px] font-medium text-[#102B46]">
                    Email Address *
                  </label>
                  <input
                    id="inq-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="inq-phone" className="block text-[13px] font-medium text-[#102B46]">
                    Phone Number
                  </label>
                  <input
                    id="inq-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="inq-country" className="block text-[13px] font-medium text-[#102B46]">
                    Country *
                  </label>
                  <input
                    id="inq-country"
                    type="text"
                    required
                    value={form.country}
                    onChange={(e) => setForm({ ...form, country: e.target.value })}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="inq-type" className="block text-[13px] font-medium text-[#102B46]">
                    Inquiry Type *
                  </label>
                  <select
                    id="inq-type"
                    value={form.inquiryType}
                    onChange={(e) => setForm({ ...form, inquiryType: e.target.value })}
                    className={inputClass}
                  >
                    <option value="Export">Export (Buying from Pakistan)</option>
                    <option value="Import">Import (Supplying into Pakistan)</option>
                    <option value="Both">Both Import &amp; Export</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="inq-product" className="block text-[13px] font-medium text-[#102B46]">
                    Product Interested In *
                  </label>
                  <input
                    id="inq-product"
                    type="text"
                    required
                    placeholder="e.g., 1121 Basmati Rice, Pink Salt"
                    value={form.product}
                    onChange={(e) => setForm({ ...form, product: e.target.value })}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="inq-qty" className="block text-[13px] font-medium text-[#102B46]">
                    Required Quantity
                  </label>
                  <input
                    id="inq-qty"
                    type="text"
                    placeholder="e.g., 1 x 20ft container / 25 MT"
                    value={form.requiredQuantity}
                    onChange={(e) => setForm({ ...form, requiredQuantity: e.target.value })}
                    className={inputClass}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="inq-dest" className="block text-[13px] font-medium text-[#102B46]">
                    Destination Country
                  </label>
                  <input
                    id="inq-dest"
                    type="text"
                    value={form.destinationCountry}
                    onChange={(e) => setForm({ ...form, destinationCountry: e.target.value })}
                    className={inputClass}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="inq-msg" className="block text-[13px] font-medium text-[#102B46]">
                    Additional Message
                  </label>
                  <textarea
                    id="inq-msg"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className={inputClass}
                    placeholder="Packaging, specifications, shipment schedule, or questions..."
                  />
                </div>

                <div className="sm:col-span-2 pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center bg-[#102B46] px-7 py-3 text-[14px] font-medium text-white transition-colors hover:bg-[#173D5B] disabled:opacity-60"
                  >
                    {submitting ? 'Submitting...' : 'Submit Inquiry'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
