import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ConsentManager from '@/components/ConsentManager';

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="astra bg-white text-brand-dark flex flex-col min-h-screen selection:bg-brand-orange selection:text-brand-dark">
      <a
        href="#inhalt"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:font-bold focus:text-brand-dark focus:shadow-lg"
      >
        Zum Inhalt springen
      </a>
      <Header />
      <main id="inhalt" className="flex-1 relative z-10">{children}</main>
      <Footer showBrandLinks />
      <ConsentManager />
    </div>
  );
}
