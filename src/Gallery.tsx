import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { collection, onSnapshot, query } from 'firebase/firestore';
import { db } from './firebaseConfig';
import { STORE_ID } from './constants';
import { useAuth } from './context/useAuth';

interface Product {
  id: string;
  name: string;
  price: number;
  description?: string;
  imageUrl?: string;
  category?: string;
  collections?: string[];
}

const Gallery = () => {
  const { user, loading: authLoading, membershipLoading, hasAccess } = useAuth();
  const isAdmin = user?.email === 'maggie@admin.com';
  const [activeFilter, setActiveFilter] = useState('All Albums');
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const filters = ['All Albums', 'Premium', 'New Arrivals', 'Trending'];

  useEffect(() => {
    if (authLoading || membershipLoading) {
      return;
    }
    if (!user || (!isAdmin && !hasAccess)) {
      return;
    }
    const q = query(collection(db, `stores/${STORE_ID}/products`));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const items: Product[] = [];
      snapshot.forEach((doc) => {
        items.push({ id: doc.id, ...doc.data() } as Product);
      });
      setProducts(items);
      setLoading(false);
    });
    return () => unsubscribe();
  }, [authLoading, membershipLoading, user, isAdmin, hasAccess]);

  // Filter logic
  const filteredProducts = products.filter(product => {
    if (activeFilter === 'All Albums') return true;
    if (activeFilter === 'Premium') return product.collections?.includes('Premium');
    if (activeFilter === 'New Arrivals') return product.collections?.includes('New Arrivals');
    if (activeFilter === 'Trending') return product.collections?.includes('Trending');
    return true;
  });

  if (authLoading || membershipLoading) {
    return (
      <div className="relative flex min-h-screen w-full items-center justify-center bg-background-dark font-display text-white antialiased selection:bg-primary selection:text-white">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="relative flex min-h-screen w-full flex-col items-center justify-center bg-background-dark px-6 text-center font-display text-white antialiased selection:bg-primary selection:text-white">
        <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary border border-primary/30">
          Locked Content
        </span>
        <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-white">Members Only</h1>
        <p className="mb-8 max-w-xl text-base text-gray-300">
          Unlock the gallery by purchasing a subscription.
        </p>
        <Link to="/#plans" className="rounded-lg bg-primary px-8 py-3.5 text-sm font-bold tracking-wide text-white transition-transform hover:scale-105 hover:bg-primary/90 shadow-lg shadow-primary/25">
          View Plans
        </Link>
      </div>
    );
  }

  if (!isAdmin && !hasAccess) {
    return (
      <div className="relative flex min-h-screen w-full flex-col items-center justify-center bg-background-dark px-6 text-center font-display text-white antialiased selection:bg-primary selection:text-white">
        <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary border border-primary/30">
          Locked Content
        </span>
        <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-white">Subscription Required</h1>
        <p className="mb-8 max-w-xl text-base text-gray-300">
          Unlock the gallery by purchasing a subscription.
        </p>
        <Link to="/#plans" className="rounded-lg bg-primary px-8 py-3.5 text-sm font-bold tracking-wide text-white transition-transform hover:scale-105 hover:bg-primary/90 shadow-lg shadow-primary/25">
          View Plans
        </Link>
      </div>
    );
  }

  return (
    <div className="relative flex w-full flex-col overflow-x-hidden bg-background-dark font-display text-white antialiased selection:bg-primary selection:text-white">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[60vh] min-h-[500px] w-full overflow-hidden">
          <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" data-alt="Sensual dark boudoir photography background" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=2000&auto=format&fit=crop")' }}>
            <div className="absolute inset-0 bg-gradient-to-r from-background-dark/90 via-background-dark/50 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent"></div>
          </div>
          <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-center px-6 lg:px-10">
            <div className="max-w-2xl animate-fade-in-up">
              <span className="mb-4 inline-block rounded-full bg-primary/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary border border-primary/30">
                Exclusive Access
              </span>
              <h1 className="mb-4 text-5xl font-extrabold tracking-tight text-white lg:text-7xl">
                MagiK <span className="text-primary">Maggie</span>
              </h1>
              <p className="mb-8 text-lg font-light leading-relaxed text-gray-300 lg:text-xl">
                Unlock my most intimate collection yet. Uncensored, raw, and exclusively for my premium subscribers.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/album-details" className="flex items-center gap-2 rounded-lg bg-primary px-8 py-3.5 text-sm font-bold tracking-wide text-white transition-transform hover:scale-105 hover:bg-primary/90 shadow-lg shadow-primary/25">
                  <span className="material-symbols-outlined text-[20px]">lock_open</span>
                  Unlock Album
                </Link>
                <button className="flex items-center gap-2 rounded-lg border border-border-dark bg-surface-dark-gallery px-8 py-3.5 text-sm font-bold tracking-wide text-white backdrop-blur-sm transition-colors hover:bg-surface-dark-gallery/80">
                  <span className="material-symbols-outlined text-[20px]">favorite</span>
                  Add to Favorites
                </button>
              </div>
            </div>
          </div>
        </section>
        <div className="mx-auto max-w-[1400px] px-6 py-12 lg:px-10">
          {/* Filters & Controls */}
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="flex flex-wrap gap-2">
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`group flex h-9 items-center gap-2 rounded-lg px-4 text-sm font-medium transition-all border border-transparent ${
                    activeFilter === filter
                      ? 'bg-primary text-white'
                      : 'bg-surface-dark-gallery text-gray-300 hover:bg-surface-dark'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">
                    {filter === 'All Albums' ? 'grid_view' : 
                     filter === 'Premium' ? 'diamond' : 
                     filter === 'New Arrivals' ? 'schedule' : 'trending_up'}
                  </span>
                  {filter}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm text-text-muted">Sort by:</span>
              <div className="relative">
                <select className="cursor-pointer appearance-none rounded-lg border-none bg-transparent py-2 pl-2 pr-8 text-sm font-bold text-white focus:ring-0">
                  <option className="bg-surface-dark-gallery text-white">Newest First</option>
                  <option className="bg-surface-dark-gallery text-white">Most Popular</option>
                  <option className="bg-surface-dark-gallery text-white">Alphabetical</option>
                </select>
                <span className="material-symbols-outlined absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-text-muted text-[20px]">expand_more</span>
              </div>
            </div>
          </div>
          
          {/* Gallery Grid */}
          {loading ? (
             <div className="flex justify-center py-20">
               <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
             </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {filteredProducts.map((product) => (
                <Link key={product.id} to="/album-details" state={{ product }} className="group relative aspect-[3/4] cursor-pointer overflow-hidden rounded-xl bg-gray-900 shadow-md transition-all hover:shadow-xl hover:shadow-primary/10">
                  <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-110 bg-cover bg-center" 
                       style={{ backgroundImage: `url("${product.imageUrl || '/vite.svg'}")` }}></div>
                  <div className="absolute inset-0 bg-gradient-overlay opacity-80 transition-opacity duration-300 group-hover:opacity-100"></div>
                  <div className="absolute right-3 top-3 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <button className="rounded-full bg-black/50 p-2 text-white hover:bg-primary hover:text-white backdrop-blur-md">
                      <span className="material-symbols-outlined text-[20px]">favorite_border</span>
                    </button>
                  </div>
                  <div className="absolute bottom-0 left-0 w-full p-5 text-white">
                    <div className="mb-1 flex items-center gap-2">
                      <span className="rounded bg-primary px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">New</span>
                    </div>
                    <h3 className="mb-1 text-xl font-bold leading-tight tracking-tight">{product.name}</h3>
                    <p className="h-0 overflow-hidden text-sm text-gray-300 opacity-0 transition-all duration-300 group-hover:h-auto group-hover:opacity-100">
                      {product.description || 'Exclusive content.'}
                    </p>
                    <p className="mt-2 font-bold text-primary">${product.price}</p>
                  </div>
                </Link>
              ))}
              
              {filteredProducts.length === 0 && (
                <div className="col-span-full text-center py-20 text-gray-500">
                  <p>No albums found.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Gallery;
