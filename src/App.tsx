import { CartDrawer } from './components/CartDrawer';
import { CartPageView } from './components/CartPageView';
import { CollectionView } from './components/CollectionView';
import { ContactView } from './components/ContactView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { HousesView } from './components/HousesView';
import { ProductDetailView } from './components/ProductDetailView';
import { QuickAddModal } from './components/QuickAddModal';
import { SearchModal } from './components/SearchModal';
import { SearchResultsView } from './components/SearchResultsView';
import { StoreProvider, useStore } from './context/StoreContext';

function StorefrontShell() {
  const { route } = useStore();

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#141210]">
      <Header />

      <main id="MainContent" className="flex-1" role="main">
        {route.page === 'home' && <HomeView />}
        {route.page === 'houses' && <HousesView />}
        {route.page === 'collections' && <CollectionView mode="collections" />}
        {route.page === 'collection' && (
          <CollectionView mode="collection" handle={route.handle} />
        )}
        {route.page === 'product' && <ProductDetailView handle={route.handle} />}
        {route.page === 'cart' && <CartPageView />}
        {route.page === 'search' && <SearchResultsView initialQuery={route.query} />}
        {route.page === 'contact' && <ContactView />}
      </main>

      <Footer />

      <CartDrawer />
      <SearchModal />
      <QuickAddModal />
    </div>
  );
}

export function App() {
  return (
    <StoreProvider>
      <StorefrontShell />
    </StoreProvider>
  );
}

export default App;
