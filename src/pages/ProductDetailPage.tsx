import { useEffect } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ALL_PRODUCTS, getProductBySlug } from '../catalog/products';
import { useRouter } from '../components/RouterContext';
import { SafeImage } from '../components/SafeImage';
import { SpiceArtwork } from '../components/SpiceArtwork';
import { EditableSpecTable } from '../components/EditableSpecTable';

interface ProductDetailPageProps {
  slug: string;
}

export function ProductDetailPage({ slug }: ProductDetailPageProps) {
  const { navigate, setPageMeta } = useRouter();
  const product = getProductBySlug(slug);

  useEffect(() => {
    if (product) {
      setPageMeta(
        `${product.name} – Globe Meld Enterprises`,
        product.shortDescription
      );
    } else {
      setPageMeta('Product Not Found – Globe Meld Enterprises', 'Requested commodity page not found.');
    }
  }, [product, setPageMeta]);

  if (!product) {
    return (
      <div className="mx-auto max-w-[900px] px-5 py-24 text-center">
        <h1 className="font-[Poppins] text-[28px] font-semibold text-[#102B46]">
          Product Not Found
        </h1>
        <p className="mt-3 text-[15px] text-[#5A6572]">
          The requested product listing could not be found in our catalogue.
        </p>
        <button
          type="button"
          onClick={() => navigate('/export-products')}
          className="mt-6 bg-[#102B46] px-6 py-2.5 text-[14px] font-medium text-white"
        >
          Browse Export Catalogue
        </button>
      </div>
    );
  }

  const backPath =
    product.tradeType === 'import'
      ? '/import-business'
      : `/export-products/${product.categoryId}`;

  const related = ALL_PRODUCTS.filter(
    (p) => p.categoryId === product.categoryId && p.slug !== product.slug
  ).slice(0, 3);

  const triggerQuote = (customSpecs?: Array<{ label: string; value: string }>) => {
    navigate('/request-quote', {
      quotePrefill: {
        product: product.categoryName,
        varietyOrGrade: product.name,
        inquiryContext: product.tradeType === 'import' ? 'Import' : 'Export',
        customSpecs,
      },
    });
  };

  return (
    <div className="bg-white">
      {/* Breadcrumb Bar */}
      <div className="border-b border-[#E3E7EC] bg-[#F5F7F9]">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-3 px-5 py-4 lg:px-8">
          <button
            type="button"
            onClick={() => navigate(backPath)}
            className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#5A6572] hover:text-[#102B46]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to {product.tradeType === 'import' ? 'Import Business' : product.categoryName}</span>
          </button>
          <span className="text-[12.5px] text-[#5A6572]">
            {product.tradeType === 'import' ? 'Import Commodity' : 'Export Product'} · {product.subGroup || product.categoryName}
          </span>
        </div>
      </div>

      {/* Main Detail Layout */}
      <section className="mx-auto max-w-[1280px] px-5 py-12 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Media */}
          <div className="lg:col-span-5">
            {product.tradeType === 'import' ? (
              <div className="border border-[#E3E7EC]">
                <SpiceArtwork slug={product.slug} title={product.name} />
              </div>
            ) : (
              <div className="aspect-[4/3] overflow-hidden border border-[#E3E7EC] bg-[#F5F7F9]">
                <SafeImage
                  src={product.image}
                  alt={product.imageAlt}
                  fallbackLabel={product.name}
                  loading="eager"
                />
              </div>
            )}

            <div className="mt-5 border border-[#E3E7EC] bg-[#F5F7F9] p-5">
              <p className="text-[12px] font-medium text-[#5A6572]">Origin / Supply Base</p>
              <p className="mt-1 font-[Poppins] text-[14.5px] font-medium text-[#102B46]">
                {product.origin}
              </p>
              {product.shelfLifeNote && (
                <div className="mt-4 border-t border-[#E3E7EC] pt-3">
                  <p className="text-[12px] font-medium text-[#5A6572]">Shelf Life Note</p>
                  <p className="mt-1 text-[13px] text-[#252B32]">{product.shelfLifeNote}</p>
                </div>
              )}
              {product.storageInfo && (
                <div className="mt-4 border-t border-[#E3E7EC] pt-3">
                  <p className="text-[12px] font-medium text-[#5A6572]">Storage</p>
                  <p className="mt-1 text-[13px] text-[#252B32]">{product.storageInfo}</p>
                </div>
              )}
            </div>
          </div>

          {/* Info & Specs */}
          <div className="lg:col-span-7">
            <p className="text-[12.5px] font-medium text-[#C7A45D]">
              {product.categoryName}
            </p>
            <h1 className="mt-1.5 font-[Poppins] text-[28px] font-semibold leading-tight tracking-tight text-[#102B46] sm:text-[34px]">
              {product.name}
            </h1>
            <p className="mt-4 text-[15.5px] leading-[1.7] text-[#252B32]">
              {product.longDescription}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => triggerQuote()}
                className="inline-flex items-center gap-2 bg-[#102B46] px-6 py-3 text-[14px] font-medium text-white transition-colors hover:bg-[#173D5B]"
              >
                <span>Request a Quote for {product.name}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href="https://wa.me/923166239144"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-[#E3E7EC] px-5 py-3 text-[14px] font-medium text-[#102B46] transition-colors hover:border-[#102B46]"
              >
                Discuss on WhatsApp
              </a>
            </div>

            {product.disclaimer && (
              <div className="mt-6 border border-[#C7A45D]/50 bg-[#FBF8F1] p-4 text-[13px] leading-relaxed text-[#524322]">
                {product.disclaimer}
              </div>
            )}

            {/* Editable Specification Table */}
            <div className="mt-9">
              <EditableSpecTable
                specs={product.specs}
                productName={product.name}
                onRequestQuoteWithSpecs={triggerQuote}
              />
            </div>

            {/* Structured Option Lists */}
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {product.availableOptions && product.availableOptions.length > 0 && (
                <div className="border border-[#E3E7EC] p-5">
                  <h2 className="font-[Poppins] text-[15px] font-semibold text-[#102B46]">
                    Available Variants / Formats
                  </h2>
                  <ul className="mt-3 space-y-1.5 text-[13.5px] text-[#5A6572]">
                    {product.availableOptions.map((opt) => (
                      <li key={opt}>· {opt}</li>
                    ))}
                  </ul>
                </div>
              )}

              {product.packagingOptions && product.packagingOptions.length > 0 && (
                <div className="border border-[#E3E7EC] p-5">
                  <h2 className="font-[Poppins] text-[15px] font-semibold text-[#102B46]">
                    Packaging &amp; Private Label
                  </h2>
                  <ul className="mt-3 space-y-1.5 text-[13.5px] text-[#5A6572]">
                    {product.packagingOptions.map((pkg) => (
                      <li key={pkg}>· {pkg}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {product.applications && product.applications.length > 0 && (
              <div className="mt-6 border border-[#E3E7EC] bg-[#F5F7F9] p-5">
                <h2 className="font-[Poppins] text-[15px] font-semibold text-[#102B46]">
                  Industry Applications
                </h2>
                <p className="mt-2 text-[14px] text-[#5A6572]">
                  {product.applications.join(' · ')}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Related Listings */}
        {related.length > 0 && (
          <div className="mt-16 border-t border-[#E3E7EC] pt-12">
            <h2 className="font-[Poppins] text-[22px] font-semibold text-[#102B46]">
              More in {product.categoryName}
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {related.map((item) => (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => navigate(`/products/${item.slug}`)}
                  className="flex flex-col border border-[#E3E7EC] bg-white p-5 text-left transition-colors hover:border-[#102B46]/50"
                >
                  <span className="text-[12px] text-[#5A6572]">{item.subGroup || item.categoryName}</span>
                  <span className="mt-1.5 font-[Poppins] text-[16px] font-semibold text-[#102B46]">
                    {item.name}
                  </span>
                  <span className="mt-2 text-[13px] leading-relaxed text-[#5A6572]">
                    {item.shortDescription}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
