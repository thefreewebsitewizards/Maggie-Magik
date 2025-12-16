import { Link } from 'react-router-dom';
import { useState } from 'react';

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState('All Albums');

  const filters = ['All Albums', 'Premium', 'New Arrivals', 'Trending'];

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
                Midnight <span className="text-primary">Muse</span>
              </h1>
              <p className="mb-8 text-lg font-light leading-relaxed text-gray-300 lg:text-xl">
                Unlock my most intimate collection yet. Uncensored, raw, and exclusively for my premium subscribers.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/album-details" className="flex items-center gap-2 rounded-lg bg-primary px-8 py-3.5 text-sm font-bold tracking-wide text-white transition-transform hover:scale-105 hover:bg-red-700 shadow-lg shadow-primary/25">
                  <span className="material-symbols-outlined text-[20px]">lock_open</span>
                  Unlock Album
                </Link>
                <button className="flex items-center gap-2 rounded-lg border border-gray-600 bg-[#38292b] px-8 py-3.5 text-sm font-bold tracking-wide text-white backdrop-blur-sm transition-colors hover:bg-[#4d3a3d]">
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
                      : 'bg-surface-dark-gallery text-gray-300 hover:bg-[#4a3639]'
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
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {/* Card 1 */}
            <Link to="/album-details" className="group relative aspect-[3/4] cursor-pointer overflow-hidden rounded-xl bg-gray-900 shadow-md transition-all hover:shadow-xl hover:shadow-primary/10">
              <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-110 bg-cover bg-center" data-alt="Close up of model face" style={{ backgroundImage: 'url("/WhatsApp Image 2025-12-16 at 19.42.27.jpeg")' }}></div>
              <div className="absolute inset-0 bg-gradient-overlay opacity-80 transition-opacity duration-300 group-hover:opacity-100"></div>
              <div className="absolute right-3 top-3 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <button className="rounded-full bg-black/50 p-2 text-white hover:bg-primary hover:text-white backdrop-blur-md">
                  <span className="material-symbols-outlined text-[20px]">favorite_border</span>
                </button>
              </div>
              <div className="absolute bottom-0 left-0 w-full p-5 text-white">
                <div className="mb-1 flex items-center gap-2">
                  <span className="rounded bg-primary px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">New</span>
                  <span className="text-xs font-medium text-gray-300">45 Photos</span>
                </div>
                <h3 className="mb-1 text-xl font-bold leading-tight tracking-tight">Morning Glow</h3>
                <p className="h-0 overflow-hidden text-sm text-gray-300 opacity-0 transition-all duration-300 group-hover:h-auto group-hover:opacity-100">
                  Waking up with me. Personal, intimate, and unfiltered.
                </p>
              </div>
            </Link>
            {/* Card 2 */}
            <Link to="/album-details" className="group relative aspect-[3/4] cursor-pointer overflow-hidden rounded-xl bg-gray-900 shadow-md transition-all hover:shadow-xl hover:shadow-primary/10">
              <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-110 bg-cover bg-center" data-alt="Fashion glamour shot" style={{ backgroundImage: 'url("/WhatsApp Image 2025-12-16 at 19.42.28.jpeg")' }}></div>
              <div className="absolute inset-0 bg-gradient-overlay opacity-80 transition-opacity duration-300 group-hover:opacity-100"></div>
              <div className="absolute right-3 top-3 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <button className="rounded-full bg-black/50 p-2 text-white hover:bg-primary hover:text-white backdrop-blur-md">
                  <span className="material-symbols-outlined text-[20px]">favorite_border</span>
                </button>
              </div>
              <div className="absolute bottom-0 left-0 w-full p-5 text-white">
                <div className="mb-1 flex items-center gap-2">
                  <span className="text-xs font-medium text-gray-300">55 Photos</span>
                </div>
                <h3 className="mb-1 text-xl font-bold leading-tight tracking-tight">High Fashion</h3>
                <p className="h-0 overflow-hidden text-sm text-gray-300 opacity-0 transition-all duration-300 group-hover:h-auto group-hover:opacity-100">
                  Bold looks, daring poses, and pure confidence.
                </p>
              </div>
            </Link>
            {/* Card 3 */}
            <Link to="/album-details" className="group relative aspect-[3/4] cursor-pointer overflow-hidden rounded-xl bg-gray-900 shadow-md transition-all hover:shadow-xl hover:shadow-primary/10">
              <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-110 bg-cover bg-center grayscale" data-alt="Portrait photography" style={{ backgroundImage: 'url("/WhatsApp Image 2025-12-16 at 19.42.46.jpeg")' }}></div>
              <div className="absolute inset-0 bg-gradient-overlay opacity-80 transition-opacity duration-300 group-hover:opacity-100"></div>
              <div className="absolute right-3 top-3 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <button className="rounded-full bg-black/50 p-2 text-white hover:bg-primary hover:text-white backdrop-blur-md">
                  <span className="material-symbols-outlined text-[20px]">favorite_border</span>
                </button>
              </div>
              <div className="absolute bottom-0 left-0 w-full p-5 text-white">
                <div className="mb-1 flex items-center gap-2">
                  <span className="rounded bg-gray-700 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">B&amp;W</span>
                  <span className="text-xs font-medium text-gray-300">20 Photos</span>
                </div>
                <h3 className="mb-1 text-xl font-bold leading-tight tracking-tight">Noir Confessions</h3>
                <p className="h-0 overflow-hidden text-sm text-gray-300 opacity-0 transition-all duration-300 group-hover:h-auto group-hover:opacity-100">
                  Strip it back to black and white. Raw emotion.
                </p>
              </div>
            </Link>
            {/* Card 4 */}
            <Link to="/album-details" className="group relative aspect-[3/4] cursor-pointer overflow-hidden rounded-xl bg-gray-900 shadow-md transition-all hover:shadow-xl hover:shadow-primary/10">
              <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-110 bg-cover bg-center" data-alt="Sensual pose" style={{ backgroundImage: 'url("/WhatsApp Image 2025-12-16 at 19.43.22.jpeg")' }}></div>
              <div className="absolute inset-0 bg-gradient-overlay opacity-80 transition-opacity duration-300 group-hover:opacity-100"></div>
              <div className="absolute right-3 top-3 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <button className="rounded-full bg-black/50 p-2 text-white hover:bg-primary hover:text-white backdrop-blur-md">
                  <span className="material-symbols-outlined text-[20px]">favorite_border</span>
                </button>
              </div>
              <div className="absolute bottom-0 left-0 w-full p-5 text-white">
                <div className="mb-1 flex items-center gap-2">
                  <span className="text-xs font-medium text-gray-300">32 Photos</span>
                </div>
                <h3 className="mb-1 text-xl font-bold leading-tight tracking-tight">Private Moments</h3>
                <p className="h-0 overflow-hidden text-sm text-gray-300 opacity-0 transition-all duration-300 group-hover:h-auto group-hover:opacity-100">
                  Behind closed doors. Just you and me.
                </p>
              </div>
            </Link>
            {/* Card 5 */}
            <Link to="/album-details" className="group relative aspect-[3/4] cursor-pointer overflow-hidden rounded-xl bg-gray-900 shadow-md transition-all hover:shadow-xl hover:shadow-primary/10">
              <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-110 bg-cover bg-center" data-alt="Elegant dress" style={{ backgroundImage: 'url("/WhatsApp Image 2025-12-16 at 19.43.38.jpeg")' }}></div>
              <div className="absolute inset-0 bg-gradient-overlay opacity-80 transition-opacity duration-300 group-hover:opacity-100"></div>
              <div className="absolute right-3 top-3 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <button className="rounded-full bg-black/50 p-2 text-white hover:bg-primary hover:text-white backdrop-blur-md">
                  <span className="material-symbols-outlined text-[20px]">favorite_border</span>
                </button>
              </div>
              <div className="absolute bottom-0 left-0 w-full p-5 text-white">
                <div className="mb-1 flex items-center gap-2">
                  <span className="text-xs font-medium text-gray-300">48 Photos</span>
                </div>
                <h3 className="mb-1 text-xl font-bold leading-tight tracking-tight">Evening Elegance</h3>
                <p className="h-0 overflow-hidden text-sm text-gray-300 opacity-0 transition-all duration-300 group-hover:h-auto group-hover:opacity-100">
                  Dressed to impress, but waiting to undress.
                </p>
              </div>
            </Link>
            {/* Card 6 */}
            <Link to="/album-details" className="group relative aspect-[3/4] cursor-pointer overflow-hidden rounded-xl bg-gray-900 shadow-md transition-all hover:shadow-xl hover:shadow-primary/10">
              <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-110 bg-cover bg-center" data-alt="Boudoir lighting" style={{ backgroundImage: 'url("/WhatsApp Image 2025-12-16 at 19.44.08.jpeg")' }}></div>
              <div className="absolute inset-0 bg-gradient-overlay opacity-80 transition-opacity duration-300 group-hover:opacity-100"></div>
              <div className="absolute right-3 top-3 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <button className="rounded-full bg-black/50 p-2 text-white hover:bg-primary hover:text-white backdrop-blur-md">
                  <span className="material-symbols-outlined text-[20px]">favorite_border</span>
                </button>
              </div>
              <div className="absolute bottom-0 left-0 w-full p-5 text-white">
                <div className="mb-1 flex items-center gap-2">
                  <span className="rounded bg-amber-600 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">VIP</span>
                  <span className="text-xs font-medium text-gray-300">60 Photos</span>
                </div>
                <h3 className="mb-1 text-xl font-bold leading-tight tracking-tight">Golden Hour</h3>
                <p className="h-0 overflow-hidden text-sm text-gray-300 opacity-0 transition-all duration-300 group-hover:h-auto group-hover:opacity-100">
                  The warmth of the setting sun on my skin.
                </p>
              </div>
            </Link>
            {/* Card 7 */}
            <Link to="/album-details" className="group relative aspect-[3/4] cursor-pointer overflow-hidden rounded-xl bg-gray-900 shadow-md transition-all hover:shadow-xl hover:shadow-primary/10">
              <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-110 bg-cover bg-center" data-alt="Model silhouette" style={{ backgroundImage: 'url("/WhatsApp Image 2025-12-16 at 19.44.15.jpeg")' }}></div>
              <div className="absolute inset-0 bg-gradient-overlay opacity-80 transition-opacity duration-300 group-hover:opacity-100"></div>
              <div className="absolute right-3 top-3 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <button className="rounded-full bg-black/50 p-2 text-white hover:bg-primary hover:text-white backdrop-blur-md">
                  <span className="material-symbols-outlined text-[20px]">favorite_border</span>
                </button>
              </div>
              <div className="absolute bottom-0 left-0 w-full p-5 text-white">
                <div className="mb-1 flex items-center gap-2">
                  <span className="text-xs font-medium text-gray-300">28 Photos</span>
                </div>
                <h3 className="mb-1 text-xl font-bold leading-tight tracking-tight">Silhouette</h3>
                <p className="h-0 overflow-hidden text-sm text-gray-300 opacity-0 transition-all duration-300 group-hover:h-auto group-hover:opacity-100">
                  Teasing with shadows.
                </p>
              </div>
            </Link>
            {/* Card 8 */}
            <Link to="/album-details" className="group relative aspect-[3/4] cursor-pointer overflow-hidden rounded-xl bg-gray-900 shadow-md transition-all hover:shadow-xl hover:shadow-primary/10">
              <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-110 bg-cover bg-center" data-alt="Model posing" style={{ backgroundImage: 'url("/WhatsApp Image 2025-12-16 at 19.44.21.jpeg")' }}></div>
              <div className="absolute inset-0 bg-gradient-overlay opacity-80 transition-opacity duration-300 group-hover:opacity-100"></div>
              <div className="absolute right-3 top-3 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <button className="rounded-full bg-black/50 p-2 text-white hover:bg-primary hover:text-white backdrop-blur-md">
                  <span className="material-symbols-outlined text-[20px]">favorite_border</span>
                </button>
              </div>
              <div className="absolute bottom-0 left-0 w-full p-5 text-white">
                <div className="mb-1 flex items-center gap-2">
                  <span className="text-xs font-medium text-gray-300">40 Photos</span>
                </div>
                <h3 className="mb-1 text-xl font-bold leading-tight tracking-tight">Studio Session</h3>
                <p className="h-0 overflow-hidden text-sm text-gray-300 opacity-0 transition-all duration-300 group-hover:h-auto group-hover:opacity-100">
                  Professional shots with a personal touch.
                </p>
              </div>
            </Link>
          </div>
          {/* Pagination */}
          <div className="mt-16 flex items-center justify-center gap-4">
            <button className="flex size-10 items-center justify-center rounded-lg border border-surface-dark-gallery bg-surface-dark-gallery text-gray-300 hover:bg-[#4a3639] disabled:opacity-50">
              <span className="material-symbols-outlined text-[20px]">chevron_left</span>
            </button>
            <button className="flex size-10 items-center justify-center rounded-lg bg-primary text-sm font-bold text-white shadow-lg shadow-primary/20">1</button>
            <button className="flex size-10 items-center justify-center rounded-lg border border-surface-dark-gallery bg-transparent text-sm font-medium text-gray-300 hover:bg-surface-dark-gallery">2</button>
            <button className="flex size-10 items-center justify-center rounded-lg border border-surface-dark-gallery bg-transparent text-sm font-medium text-gray-300 hover:bg-surface-dark-gallery">3</button>
            <span className="flex size-10 items-center justify-center text-gray-400">...</span>
            <button className="flex size-10 items-center justify-center rounded-lg border border-surface-dark-gallery bg-transparent text-sm font-medium text-gray-300 hover:bg-surface-dark-gallery">12</button>
            <button className="flex size-10 items-center justify-center rounded-lg border border-surface-dark-gallery bg-surface-dark-gallery text-gray-300 hover:bg-[#4a3639]">
              <span className="material-symbols-outlined text-[20px]">chevron_right</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Gallery;
