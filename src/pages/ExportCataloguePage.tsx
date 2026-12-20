import { useState, useMemo, useEffect } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import {
  EXPORT_CATEGORIES,
  EXPORT_PRODUCTS,
  ExportCategoryId,
  RICE_PROCESSING_OPTIONS,
  RICE_SUPPLY_STEPS,
  SESAME_COMPARISON,
} from '../catalog/products';
import { useRouter } from '../components/RouterContext';
import { SafeImage } from '../components/SafeImage';

interface ExportCataloguePageProps {
  initialCategory?: ExportCategoryId | 'all';
}

export function ExportCataloguePage({ initialCategory = 'all' }: ExportCataloguePageProps) {
  const { navigate, setPageMeta } = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<ExportCategoryId | 'all'>(initialCategory);
  const [query, setQuery] = useState('');

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    const activeCat = EXPORT_CATEGORIES.find((c) => c.id === selectedCategory);
    setPageMeta(
      activeCat
        ? `${activeCat.name} Exporter – Globe Meld Enterprises`
        : 'Export Products Catalogue – Globe Meld Enterprises',
      activeCat
        ? activeCat.summary
        : 'Complete Pakistani export catalogue: Himalayan pink salt, Basmati & non-Basmati rice, sesame seeds, dehydrated onion ingredients, and moringa products.'
    );
  }, [selectedCategory, setPageMeta]);

  const trimmedQuery = query.trim().toLowerCase();

  const visibleCategories = useMemo(() => {
    return EXPORT_CATEGORIES.filter((cat) => selectedCategory === 'all' || cat.id === selectedCategory)
      .map((cat) => {
        const items = EXPORT_PRODUCTS.filter((p) => {
          if (p.categoryId !== cat.id) return false;
          if (!trimmedQuery) return true;
          return (
            p.name.toLowerCase().includes(trimmedQuery) ||
            p.shortDescription.toLowerCase().includes(trimmedQuery) ||
            (p.subGroup && p.subGroup.toLowerCase().includes(trimmedQuery)) ||
            (p.availableOptions && p.availableOptions.some((o) => o.toLowerCase().includes(trimmedQuery)))
          );
        });
        return { category: cat, items };
      })
      .filter((group) => group.items.length > 0 || !trimmedQuery);
  }, [selectedCategory, trimmedQuery]);

  const totalMatches = visibleCategories.reduce((sum, g) => sum + g.items.length, 0);

  return (
    <div>
      {/* Header */}
      <section className="border-b border-[#E3E7EC] bg-[#F5F7F9] py-14 lg:py-18">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <p className="text-[12.5px] font-medium text-[#C7A45D]">Export Business · Complete Catalogue</p>
          <h1 className="mt-2 font-[Poppins] text-[clamp(2rem,3.4vw,2.85rem)] font-semibold tracking-tight text-[#102B46]">
            Pakistani Export Products
          </h1>
          <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-[#5A6572]">
            Explore all five export categories and individual product varieties. Select any product for technical
            specifications, packaging options, and direct quotation requests.
          </p>

          {/* Filter & Search Toolbar */}
          <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filter export categories">
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === 'all'}
                onClick={() => navigate('/export-products')}
                className={`px-3.5 py-2 text-[13px] font-medium whitespace-nowrap transition-colors ${
                  selectedCategory === 'all'
                    ? 'bg-[#102B46] text-white'
                    : 'border border-[#E3E7EC] bg-white text-[#5A6572] hover:text-[#102B46]'
                }`}
              >
                All Categories
              </button>
              {EXPORT_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat.id}
                  onClick={() => navigate(`/export-products/${cat.id}`)}
                  className={`px-3.5 py-2 text-[13px] font-medium whitespace-nowrap transition-colors ${
                    selectedCategory === cat.id
                      ? 'bg-[#102B46] text-white'
                      : 'border border-[#E3E7EC] bg-white text-[#5A6572] hover:text-[#102B46]'
                  }`}
                >
                  {cat.shortName}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-[280px]">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5A6572]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search varieties (e.g., 1121, flakes)..."
                aria-label="Search export product catalogue"
                className="w-full border border-[#CBD3DC] bg-white py-2 pl-9 pr-9 text-[13.5px] text-[#102B46] placeholder:text-[#86929F] focus:border-[#102B46] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#5A6572] hover:text-[#102B46]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Catalogue Sections */}
      <div className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] space-y-20 px-5 lg:px-8">
          {totalMatches === 0 && (
            <div className="border border-[#E3E7EC] bg-[#F5F7F9] px-6 py-12 text-center">
              <p className="font-[Poppins] text-[17px] font-semibold text-[#102B46]">
                No matching products found
              </p>
              <p className="mt-1.5 text-[14px] text-[#5A6572]">
                Try another search term or view all export categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  navigate('/export-products');
                }}
                className="mt-5 border border-[#102B46] bg-white px-5 py-2 text-[13.5px] font-medium text-[#102B46] hover:bg-[#102B46] hover:text-white"
              >
                Reset Catalogue Filter
              </button>
            </div>
          )}

          {visibleCategories.map(({ category, items }, catIndex) => (
            <section
              key={category.id}
              id={category.id}
              className={catIndex > 0 ? 'border-t border-[#E3E7EC] pt-16' : ''}
            >
              {/* Category Intro */}
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <div className="aspect-[4/3] overflow-hidden border border-[#E3E7EC] bg-[#F5F7F9]">
                    <SafeImage
                      src={category.image}
                      alt={category.imageAlt}
                      fallbackLabel={category.name}
                    />
                  </div>
                </div>
                <div className="lg:col-span-7">
                  <p className="text-[12px] font-medium text-[#C7A45D]">
                    Category {String(EXPORT_CATEGORIES.findIndex((c) => c.id === category.id) + 1).padStart(2, '0')} · Origin: {category.origin}
                  </p>
                  <h2 className="mt-1.5 font-[Poppins] text-[26px] font-semibold tracking-tight text-[#102B46] sm:text-[30px]">
                    {category.heading}
                  </h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#5A6572]">
                    {category.intro}
                  </p>

                  {category.id === 'pakistani-rice' && (
                    <div className="mt-5 border-t border-[#E3E7EC] pt-4">
                      <p className="text-[12.5px] font-semibold text-[#102B46]">
                        Processing Options (subject to variety &amp; availability)
                      </p>
                      <p className="mt-1 text-[13.5px] text-[#5A6572]">
                        {RICE_PROCESSING_OPTIONS.join(' · ')}
                      </p>
                    </div>
                  )}

                  {category.extraSectionTitle && category.extraSectionBody && (
                    <div className="mt-5 border border-[#E3E7EC] bg-[#F5F7F9] p-4">
                      <p className="text-[13px] font-semibold text-[#102B46]">
                        {category.extraSectionTitle}
                      </p>
                      <p className="mt-1 text-[13px] leading-relaxed text-[#5A6572]">
                        {category.extraSectionBody}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Varieties Grid */}
              <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((product) => (
                  <article
                    key={product.slug}
                    className="flex flex-col justify-between border border-[#E3E7EC] bg-white p-6 transition-colors hover:border-[#102B46]/50"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[12px] text-[#5A6572]">
                        <span>{product.subGroup || category.shortName}</span>
                      </div>
                      <h3 className="mt-2 font-[Poppins] text-[17.5px] font-semibold leading-snug text-[#102B46]">
                        {product.name}
                      </h3>
                      <p className="mt-2 text-[13.5px] leading-relaxed text-[#5A6572]">
                        {product.shortDescription}
                      </p>

                      {product.availableOptions && product.availableOptions.length > 0 && (
                        <ul className="mt-3.5 space-y-1 border-t border-[#E3E7EC] pt-3 text-[12.5px] text-[#252B32]">
                          {product.availableOptions.slice(0, 4).map((opt) => (
                            <li key={opt} className="truncate">
                              · {opt}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-[#E3E7EC] pt-4">
                      <button
                        type="button"
                        onClick={() => navigate(`/products/${product.slug}`)}
                        className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#102B46] hover:text-[#C7A45D]"
                      >
                        <span>View Specs</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          navigate('/request-quote', {
                            quotePrefill: {
                              product: product.categoryName,
                              varietyOrGrade: product.name,
                              inquiryContext: 'Export',
                            },
                          })
                        }
                        className="text-[12.5px] font-medium text-[#5A6572] hover:text-[#102B46]"
                      >
                        Request Quote
                      </button>
                    </div>
                  </article>
                ))}
              </div>

              {/* Category-Specific Reference Blocks */}
              {category.id === 'pakistani-rice' && (
                <div className="mt-10 border border-[#E3E7EC] bg-[#F5F7F9] p-6">
                  <h3 className="font-[Poppins] text-[16px] font-semibold text-[#102B46]">
                    Rice Supply Process
                  </h3>
                  <ol className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-[13.5px] text-[#252B32]">
                    {RICE_SUPPLY_STEPS.map((step, i) => (
                      <li key={step} className="flex items-center gap-2">
                        <span className="font-[IBM_Plex_Mono] text-[12px] text-[#C7A45D]">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                  {category.highlights && (
                    <p className="mt-4 border-t border-[#E3E7EC] pt-3 text-[12.5px] text-[#5A6572]">
                      Key Sourcing Regions: {category.highlights.join(' · ')}
                    </p>
                  )}
                </div>
              )}

              {category.id === 'sesame-seeds' && (
                <div className="mt-10 border border-[#E3E7EC] bg-white">
                  <div className="border-b border-[#E3E7EC] bg-[#F5F7F9] px-5 py-3.5">
                    <h3 className="font-[Poppins] text-[15.5px] font-semibold text-[#102B46]">
                      Processing Comparison: Natural vs Machine-Cleaned vs Sortex vs Hulled
                    </h3>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[640px] border-collapse text-left text-[13.5px]">
                      <thead>
                        <tr className="border-b border-[#E3E7EC] text-[12px] font-medium text-[#5A6572]">
                          <th className="px-5 py-3">Grade Type</th>
                          <th className="px-5 py-3">Seed Appearance</th>
                          <th className="px-5 py-3">Cleaning / Processing</th>
                          <th className="px-5 py-3">Typical Applications</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E3E7EC]">
                        {SESAME_COMPARISON.map((row) => (
                          <tr key={row.type}>
                            <td className="px-5 py-3 font-medium text-[#102B46]">{row.type}</td>
                            <td className="px-5 py-3 text-[#252B32]">{row.appearance}</td>
                            <td className="px-5 py-3 text-[#5A6572]">{row.cleaning}</td>
                            <td className="px-5 py-3 text-[#5A6572]">{row.bestFor}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
