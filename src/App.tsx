import { RouterProvider, useRouter } from './components/RouterContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ExportCataloguePage } from './pages/ExportCataloguePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ImportBusinessPage } from './pages/ImportBusinessPage';
import { TradeDocumentationPage } from './pages/TradeDocumentationPage';
import { TradeIntelligencePage } from './pages/TradeIntelligencePage';
import { ContactPage } from './pages/ContactPage';
import { RequestQuotePage } from './pages/RequestQuotePage';
import { EXPORT_CATEGORIES, ExportCategoryId } from './catalog/products';

function PageSwitch() {
  const { pathname } = useRouter();
  const cleanPath = pathname !== '/' && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;

  if (cleanPath === '/' || cleanPath === '') {
    return <HomePage />;
  }
  if (cleanPath === '/about') {
    return <AboutPage />;
  }
  if (cleanPath === '/services') {
    return <ServicesPage />;
  }
  if (cleanPath === '/export-products') {
    return <ExportCataloguePage initialCategory="all" />;
  }
  if (cleanPath.startsWith('/export-products/')) {
    const catSlug = cleanPath.replace('/export-products/', '') as ExportCategoryId;
    const valid = EXPORT_CATEGORIES.some((c) => c.id === catSlug);
    return <ExportCataloguePage initialCategory={valid ? catSlug : 'all'} />;
  }
  if (cleanPath.startsWith('/products/')) {
    const slug = cleanPath.replace('/products/', '');
    return <ProductDetailPage slug={slug} />;
  }
  if (cleanPath === '/import-business') {
    return <ImportBusinessPage />;
  }
  if (cleanPath === '/trade-documentation') {
    return <TradeDocumentationPage />;
  }
  if (cleanPath === '/trade-intelligence') {
    return <TradeIntelligencePage />;
  }
  if (cleanPath === '/contact') {
    return <ContactPage />;
  }
  if (cleanPath === '/request-quote') {
    return <RequestQuotePage />;
  }

  return <HomePage />;
}

export default function App() {
  return (
    <RouterProvider>
      <div className="flex min-h-screen flex-col bg-white text-[#252B32]">
        <Header />
        <main className="flex-1">
          <PageSwitch />
        </main>
        <Footer />
      </div>
    </RouterProvider>
  );
}
