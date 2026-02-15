import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useState, useEffect, useMemo, useCallback } from 'react';
import { collection, onSnapshot, query, limit } from 'firebase/firestore';
import { db, callFunction } from './firebaseConfig';
import { STORE_ID, STRIPE_PRICE_FAN_MONTHLY, STRIPE_PRICE_VIP_YEARLY, STRIPE_PRICE_LIFETIME } from './constants';
import { useAuth } from './context/useAuth';

interface Product {
  id: string;
  name: string;
  price: number;
  description?: string;
  imageUrl?: string;
  category?: string;
}

const LandingPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [checkoutPlan, setCheckoutPlan] = useState<string | null>(null);
  const { user, hasAccess, membershipLoading } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const checkoutStatus = useMemo(() => new URLSearchParams(location.search).get('checkout'), [location.search]);
  const isAdmin = user?.email === 'maggie@admin.com';
  const canViewContent = !!user && (isAdmin || hasAccess);
  const plansHref = '/#plans';
  const scrollToPlans = useCallback(() => {
    const section = document.getElementById('subscription-plans');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handlePlansClick = useCallback((event?: React.MouseEvent) => {
    if (location.pathname === '/') {
      event?.preventDefault();
      scrollToPlans();
    }
  }, [location.pathname, scrollToPlans]);

  useEffect(() => {
    if (location.hash === '#plans') {
      scrollToPlans();
    }
  }, [location.hash, scrollToPlans]);

  useEffect(() => {
    if (!user || membershipLoading || !hasAccess) {
      setProducts([]);
      setLoading(false);
      return;
    }
    const q = query(collection(db, `stores/${STORE_ID}/products`), limit(4));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const items: Product[] = [];
      snapshot.forEach((doc) => {
        items.push({ id: doc.id, ...doc.data() } as Product);
      });
      setProducts(items);
      setLoading(false);
    });
    return () => unsubscribe();
  }, [user, membershipLoading, hasAccess]);

  const startCheckout = async (planType: string) => {
    try {
      if (!user) {
        navigate('/signup-login', { state: { mode: 'login' } });
        return;
      }
      setCheckoutPlan(planType);
      const successUrl = `${window.location.origin}/?checkout=success`;
      const cancelUrl = `${window.location.origin}/?checkout=cancel`;
      const priceIds = {
        fanMonthly: STRIPE_PRICE_FAN_MONTHLY,
        vipYearly: STRIPE_PRICE_VIP_YEARLY,
        lifetimeOnce: STRIPE_PRICE_LIFETIME
      };
      const result = await callFunction('createCheckoutSession', STORE_ID, {
        planType,
        successUrl,
        cancelUrl,
        priceIds
      });
      const url = (result as { url?: string })?.url;
      if (!url) {
        throw new Error('Checkout URL missing');
      }
      window.location.href = url;
    } catch (error) {
      console.error(error);
      window.alert('Checkout could not be started. Please try again.');
    } finally {
      setCheckoutPlan(null);
    }
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col group/design-root font-display text-white antialiased overflow-x-hidden bg-background-dark">

      
      {/* Hero Section */}
      <section className="flex flex-col w-full relative overflow-hidden">
        {/* Background Gradient/Image layer */}
        <div className="absolute inset-0 z-0 bg-cover bg-center" style={{ backgroundImage: "url('/WhatsApp Image 2025-12-16 at 19.45.34.jpeg')" }}>
          <div className="absolute inset-0 bg-gradient-to-r from-background-dark via-background-dark/95 to-background-dark/40"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent"></div>
        </div>
        <div className="layout-container z-10 flex grow flex-col justify-center px-6 py-20 lg:px-20 lg:py-32">
          <div className="flex flex-col max-w-[1280px] w-full gap-12 lg:gap-24 md:flex-row md:items-center justify-between">
            <div className="flex flex-col gap-6 md:w-1/2 lg:w-5/12">
              <div className="flex flex-col gap-4 text-left">
                <div className="inline-flex items-center gap-2 rounded-full border border-border-dark bg-surface-dark/50 px-3 py-1 w-fit backdrop-blur-sm">
                  <span className="material-symbols-outlined text-primary text-sm">lock</span>
                  <span className="text-xs font-bold uppercase tracking-wider text-white">Members Only</span>
                </div>
                <h1 className="text-white text-5xl font-black leading-[1.1] tracking-tighter md:text-6xl lg:text-7xl">
                  Unlock My <span className="text-primary">Private World</span>
                </h1>
                <h2 className="text-gray-300 text-lg font-medium leading-relaxed max-w-lg">
                  Get access to my most intimate moments, daily uploads, and exclusive uncensored content. You've never seen me like this before.
                </h2>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <Link to={plansHref} onClick={handlePlansClick} className="flex h-12 min-w-[160px] cursor-pointer items-center justify-center rounded-lg bg-primary px-6 text-white text-base font-bold shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:shadow-[0_0_30px_rgba(59,130,246,0.6)] transition-all">
                  <span>Become a VIP</span>
                </Link>
                <Link to={canViewContent ? '/gallery' : plansHref} onClick={!canViewContent ? handlePlansClick : undefined} className="flex h-12 min-w-[160px] cursor-pointer items-center justify-center rounded-lg border border-border-dark bg-transparent px-6 text-white text-base font-bold hover:bg-white/5 transition-all">
                  <span>View Free Previews</span>
                </Link>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <div className="flex -space-x-2">
                  <div className="size-6 rounded-full bg-gray-600 border border-background-dark"></div>
                  <div className="size-6 rounded-full bg-gray-500 border border-background-dark"></div>
                  <div className="size-6 rounded-full bg-gray-400 border border-background-dark"></div>
                </div>
                <span>Join 15,000+ members today</span>
              </div>
            </div>
            <div className="md:w-1/2 flex justify-center md:justify-end mt-10 md:mt-0 relative">
              {/* Decorative abstract image card */}
              <Link to={plansHref} onClick={handlePlansClick} className="relative w-full max-w-md aspect-[3/4] rounded-2xl overflow-hidden border border-border-dark shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500 group cursor-pointer">
                <div className="absolute inset-0 bg-cover bg-center transition-all duration-700 blur-[8px] group-hover:blur-[4px]" style={{ backgroundImage: "url('/WhatsApp Image 2025-12-16 at 19.48.54.jpeg')" }}></div>
                <div className="absolute inset-0 bg-black/40"></div>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                  <div className="size-16 rounded-full bg-background-dark/80 backdrop-blur-md flex items-center justify-center text-primary mb-4 border border-border-dark shadow-lg">
                    <span className="material-symbols-outlined text-3xl">lock</span>
                  </div>
                  <p className="text-white font-bold text-xl uppercase tracking-widest">Premium Content</p>
                  <p className="text-gray-300 text-sm mt-2">Sign up to reveal</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {checkoutStatus === 'success' && (
        <section className="border-y border-border-dark bg-surface-dark/30">
          <div className="layout-container flex justify-center py-6 px-6 lg:px-40">
            <div className="text-sm text-gray-300">
              Payment received. Access will unlock shortly after confirmation.
            </div>
          </div>
        </section>
      )}

      {/* Stats Section */}
      <section className="border-y border-border-dark bg-surface-dark/30">
        <div className="layout-container flex justify-center py-10 px-6 lg:px-40">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-[960px]">
            <div className="flex flex-col items-center md:items-start gap-1 p-4">
              <span className="material-symbols-outlined text-primary text-4xl mb-2">photo_library</span>
              <p className="text-white text-3xl font-bold leading-tight">5,000+</p>
              <p className="text-gray-400 text-sm font-medium uppercase tracking-wide">Exclusive Photos</p>
            </div>
            <div className="flex flex-col items-center md:items-start gap-1 p-4 border-t md:border-t-0 md:border-l border-border-dark/50">
              <span className="material-symbols-outlined text-primary text-4xl mb-2">update</span>
              <p className="text-white text-3xl font-bold leading-tight">Daily</p>
              <p className="text-gray-400 text-sm font-medium uppercase tracking-wide">Content Updates</p>
            </div>
            <div className="flex flex-col items-center md:items-start gap-1 p-4 border-t md:border-t-0 md:border-l border-border-dark/50">
              <span className="material-symbols-outlined text-primary text-4xl mb-2">groups</span>
              <p className="text-white text-3xl font-bold leading-tight">10k+</p>
              <p className="text-gray-400 text-sm font-medium uppercase tracking-wide">Active Members</p>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Updates (Teaser Grid) */}
      <section className="flex flex-col w-full py-16 lg:py-24">
        <div className="layout-container flex justify-center px-6 lg:px-40">
          <div className="flex flex-col max-w-[960px] w-full gap-10">
            <div className="flex items-end justify-between border-b border-border-dark pb-6">
              <div>
                <h2 className="text-white text-3xl font-bold leading-tight tracking-tight">Latest Collections</h2>
                <p className="text-gray-400 mt-2">Fresh exclusive content added daily.</p>
              </div>
              <Link className="hidden sm:flex items-center gap-1 text-primary hover:text-white transition-colors text-sm font-bold uppercase tracking-wider" to={canViewContent ? '/gallery' : plansHref} onClick={!canViewContent ? handlePlansClick : undefined}>
                View All <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {loading ? (
                <div className="col-span-full text-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
                </div>
              ) : products.length > 0 ? (
                products.map((product) => (
                  <Link key={product.id} to="/album-details" state={{ product }} className="group relative aspect-[3/4] overflow-hidden rounded-xl bg-surface-dark border border-border-dark cursor-pointer">
                    <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105 blur-[0px]" style={{ backgroundImage: `url("${product.imageUrl || '/vite.svg'}")` }}></div>
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors"></div>
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="material-symbols-outlined text-primary text-4xl mb-3 transform scale-110">lock_open</span>
                      <span className="text-xs font-bold uppercase tracking-widest text-white/90">View Album</span>
                    </div>
                    <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black to-transparent p-4 pt-12">
                      <h3 className="text-white font-bold text-lg">{product.name}</h3>
                      <div className="flex items-center gap-3 mt-1 text-xs text-gray-300">
                         {/* Dynamic content if available, otherwise generic */}
                        <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">photo_camera</span> Gallery</span>
                        <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">attach_money</span> {product.price}</span>
                      </div>
                    </div>
                    {/* Badge */}
                    <div className="absolute top-3 right-3 bg-primary text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">New</div>
                  </Link>
                ))
              ) : (
                 <div className="col-span-full text-center py-12 text-gray-500">
                   <p>{user ? 'Unlock access to view collections.' : 'Create an account to unlock access.'}</p>
                 </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing / Access Tiers */}
      <section id="subscription-plans" className="flex flex-col w-full py-16 bg-surface-dark/20 border-t border-border-dark">
        <div className="layout-container flex justify-center px-6 lg:px-40">
          <div className="flex flex-col max-w-[960px] w-full items-center">
            <div className="text-center mb-12">
              <h2 className="text-white text-3xl md:text-4xl font-bold leading-tight tracking-tight">Choose Your Access</h2>
              <p className="text-gray-400 mt-4 max-w-lg mx-auto">Cancel anytime. All plans include full 4K access and unlimited downloads.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
              {/* Basic Tier */}
              <div className="flex flex-col rounded-2xl border border-border-dark bg-background-dark p-6 lg:p-8 hover:border-gray-600 transition-colors">
                <h3 className="text-white text-xl font-bold">Fan Access</h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-white">$29</span>
                  <span className="text-gray-400">/mo</span>
                </div>
                <p className="mt-4 text-sm text-gray-400">Join my personal feed.</p>
                <ul className="mt-8 flex flex-col gap-3 flex-1">
                  <li className="flex items-center gap-3 text-sm text-gray-300">
                    <span className="material-symbols-outlined text-primary text-lg">check</span>
                    Full HD Photo Access
                  </li>
                  <li className="flex items-center gap-3 text-sm text-gray-300">
                    <span className="material-symbols-outlined text-primary text-lg">check</span>
                    Daily Uploads
                  </li>
                  <li className="flex items-center gap-3 text-sm text-gray-300">
                    <span className="material-symbols-outlined text-primary text-lg">check</span>
                    Direct Messaging
                  </li>
                </ul>
                <button type="button" onClick={() => startCheckout('fan_monthly')} disabled={checkoutPlan !== null} className="mt-8 w-full flex items-center justify-center gap-2 rounded-lg border border-border-dark bg-transparent py-3 text-sm font-bold text-white hover:bg-surface-dark transition-colors cursor-pointer">
                  {checkoutPlan === 'fan_monthly' ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-b-2 border-white"></span>
                      Processing
                    </>
                  ) : (
                    'Join Now'
                  )}
                </button>
              </div>
              {/* Recommended Tier */}
              <div className="relative flex flex-col rounded-2xl border-2 border-primary bg-surface-dark p-6 lg:p-8 shadow-2xl shadow-primary/10 scale-105 z-10">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                  Best Value
                </div>
                <h3 className="text-white text-xl font-bold">VIP Status</h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-white">$149</span>
                  <span className="text-gray-400">/yr</span>
                </div>
                <p className="mt-4 text-sm text-gray-300">Save 50% & get VIP treatment.</p>
                <ul className="mt-8 flex flex-col gap-3 flex-1">
                  <li className="flex items-center gap-3 text-sm text-white">
                    <span className="material-symbols-outlined text-primary text-lg">check</span>
                    <strong>4K Ultra HD Downloads</strong>
                  </li>
                  <li className="flex items-center gap-3 text-sm text-white">
                    <span className="material-symbols-outlined text-primary text-lg">check</span>
                    <strong>Priority Messaging</strong>
                  </li>
                  <li className="flex items-center gap-3 text-sm text-white">
                    <span className="material-symbols-outlined text-primary text-lg">check</span>
                    Full Video Archive
                  </li>
                  <li className="flex items-center gap-3 text-sm text-white">
                    <span className="material-symbols-outlined text-primary text-lg">check</span>
                    Custom Content Requests
                  </li>
                </ul>
                <button type="button" onClick={() => startCheckout('vip_yearly')} disabled={checkoutPlan !== null} className="mt-8 w-full flex items-center justify-center gap-2 rounded-lg bg-primary py-3 text-sm font-bold text-white hover:bg-primary/90 transition-colors shadow-lg cursor-pointer">
                  {checkoutPlan === 'vip_yearly' ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-b-2 border-white"></span>
                      Processing
                    </>
                  ) : (
                    'Become VIP'
                  )}
                </button>
              </div>
              {/* Lifetime Tier */}
              <div className="flex flex-col rounded-2xl border border-border-dark bg-background-dark p-6 lg:p-8 hover:border-gray-600 transition-colors">
                <h3 className="text-white text-xl font-bold">Lifetime Fan</h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-white">$499</span>
                  <span className="text-gray-400">/once</span>
                </div>
                <p className="mt-4 text-sm text-gray-400">Pay once, own it forever.</p>
                <ul className="mt-8 flex flex-col gap-3 flex-1">
                  <li className="flex items-center gap-3 text-sm text-gray-300">
                    <span className="material-symbols-outlined text-primary text-lg">check</span>
                    All VIP Benefits Forever
                  </li>
                  <li className="flex items-center gap-3 text-sm text-gray-300">
                    <span className="material-symbols-outlined text-primary text-lg">check</span>
                    Lifetime Badge
                  </li>
                  <li className="flex items-center gap-3 text-sm text-gray-300">
                    <span className="material-symbols-outlined text-primary text-lg">check</span>
                    No Recurring Fees
                  </li>
                </ul>
                <button type="button" onClick={() => startCheckout('lifetime_once')} disabled={checkoutPlan !== null} className="mt-8 w-full flex items-center justify-center gap-2 rounded-lg border border-border-dark bg-transparent py-3 text-sm font-bold text-white hover:bg-surface-dark transition-colors cursor-pointer">
                  {checkoutPlan === 'lifetime_once' ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-b-2 border-white"></span>
                      Processing
                    </>
                  ) : (
                    'Get Lifetime'
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="flex flex-col w-full py-20 relative overflow-hidden bg-surface-dark">
        <div className="absolute inset-0 bg-cover bg-center opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-surface-dark/50 to-transparent"></div>
        <div className="layout-container relative z-10 flex flex-col items-center justify-center px-6 lg:px-40 text-center">
          <h2 className="text-white text-3xl md:text-5xl font-bold mb-6">Ready to enter?</h2>
          <p className="text-gray-300 text-lg mb-8 max-w-xl">Join thousands of members enjoying the highest quality exclusive content available on the web.</p>
          <Link to={plansHref} onClick={handlePlansClick} className="flex h-12 min-w-[200px] cursor-pointer items-center justify-center rounded-lg bg-primary px-8 text-white text-base font-bold shadow-xl hover:scale-105 transition-transform">
            <span>Create Free Account</span>
          </Link>
        </div>
      </section>


    </div>
  );
};

export default LandingPage;
