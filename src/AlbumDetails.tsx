import { Link } from 'react-router-dom';
import { useState } from 'react';

const PHOTOS = [
  {
    id: 1,
    url: '/WhatsApp Image 2025-12-16 at 19.42.27.jpeg',
    alt: "Abstract artistic nude photography with shadows",
    title: "Shadow Play"
  },
  {
    id: 2,
    url: '/WhatsApp Image 2025-12-16 at 19.42.28.jpeg',
    alt: "Artistic silhouette of a woman against a window",
    title: "Morning Light"
  },
  {
    id: 3,
    url: '/WhatsApp Image 2025-12-16 at 19.42.46.jpeg',
    alt: "Close up of a model's face",
    title: "Intimate Portrait"
  },
  {
    id: 4,
    url: '/WhatsApp Image 2025-12-16 at 19.43.22.jpeg',
    alt: "High contrast portrait",
    title: "Raw Emotion"
  },
  {
    id: 5,
    url: '/WhatsApp Image 2025-12-16 at 19.43.38.jpeg',
    alt: "Fashion glamour shot",
    title: "Vogue Style"
  },
  {
    id: 6,
    url: '/WhatsApp Image 2025-12-16 at 19.44.08.jpeg',
    alt: "Sensual pose",
    title: "Private Moment"
  },
  {
    id: 7,
    url: '/WhatsApp Image 2025-12-16 at 19.44.15.jpeg',
    alt: "Elegant dress",
    title: "Evening Wear"
  },
  {
    id: 8,
    url: '/WhatsApp Image 2025-12-16 at 19.44.21.jpeg',
    alt: "Boudoir lighting",
    title: "Soft Glow"
  }
];

const AlbumDetails = () => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [favorites, setFavorites] = useState<Set<number>>(new Set());

  const toggleFavorite = (id: number) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(id)) {
      newFavorites.delete(id);
    } else {
      newFavorites.add(id);
    }
    setFavorites(newFavorites);
  };

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const nextImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % PHOTOS.length);
    }
  };

  const prevImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + PHOTOS.length) % PHOTOS.length);
    }
  };

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden bg-background-dark font-display text-white antialiased selection:bg-primary selection:text-white">
      
      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center py-6 px-4 md:px-10 lg:px-40">
        <div className="flex flex-col w-full max-w-[1200px] flex-1">
          {/* Breadcrumbs */}
          <div className="flex flex-wrap gap-2 px-4 pb-4">
            <Link className="text-text-muted hover:text-primary transition-colors text-sm font-medium leading-normal" to="/">Home</Link>
            <span className="text-text-muted text-sm font-medium leading-normal">/</span>
            <Link className="text-text-muted hover:text-primary transition-colors text-sm font-medium leading-normal" to="/gallery">Albums</Link>
            <span className="text-text-muted text-sm font-medium leading-normal">/</span>
            <span className="text-white text-sm font-medium leading-normal">Midnight Magik</span>
          </div>
          
          {/* Page Header */}
          <div className="flex flex-wrap justify-between items-end gap-6 px-4 pb-10">
            <div className="flex min-w-72 flex-col gap-3">
              <h1 className="text-white text-4xl md:text-5xl font-black leading-tight tracking-[-0.033em]">Midnight Magik</h1>
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center rounded-full bg-surface-dark border border-[#38292b] px-3 py-1 text-xs font-medium text-text-muted ring-1 ring-inset ring-gray-500/10">
                  Model: Anya
                </span>
                <span className="text-text-muted text-sm font-normal leading-normal">{PHOTOS.length} Photos • Updated 2 days ago</span>
              </div>
            </div>
            <button 
              onClick={() => openLightbox(0)}
              className="group flex items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-primary hover:bg-red-700 text-white gap-2 text-sm font-bold leading-normal tracking-[0.015em] transition-all shadow-[0_0_15px_rgba(207,23,54,0.3)] hover:shadow-[0_0_25px_rgba(207,23,54,0.5)]"
            >
              <span className="material-symbols-outlined">play_arrow</span>
              <span className="truncate">Play Slideshow</span>
            </button>
          </div>
          
          {/* Photo Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-4">
            {PHOTOS.map((photo, index) => (
              <div key={photo.id} className="group relative flex flex-col gap-3 pb-3">
                <div className="relative w-full overflow-hidden rounded-lg bg-surface-dark">
                  <div 
                    className="w-full bg-center bg-no-repeat aspect-[3/4] bg-cover rounded-lg transition-transform duration-700 group-hover:scale-105 cursor-pointer" 
                    data-alt={photo.alt} 
                    style={{ backgroundImage: `url("${photo.url}")` }}
                    onClick={() => openLightbox(index)}
                  >
                  </div>
                  {/* Overlay */}
                  <div className="overlay-actions absolute inset-0 bg-black/40 opacity-0 transition-opacity duration-300 flex items-center justify-center gap-4 backdrop-blur-[2px] pointer-events-none group-hover:pointer-events-auto">
                    <button 
                      onClick={(e) => { e.stopPropagation(); toggleFavorite(photo.id); }}
                      className={`rounded-full p-3 hover:bg-primary hover:text-white backdrop-blur-md transition-colors ${favorites.has(photo.id) ? 'bg-primary text-white' : 'bg-white/10 text-white'}`}
                    >
                      <span className="material-symbols-outlined block">{favorites.has(photo.id) ? 'favorite' : 'favorite_border'}</span>
                    </button>
                    <button 
                      onClick={(e) => { e.stopPropagation(); openLightbox(index); }}
                      className="rounded-full bg-white/10 p-3 hover:bg-primary hover:text-white text-white backdrop-blur-md transition-colors"
                    >
                      <span className="material-symbols-outlined block">zoom_in</span>
                    </button>
                  </div>
                </div>
                <div className="flex justify-between items-start">
                  <p className="text-text-muted text-sm font-normal leading-normal">{photo.title}</p>
                  <button className="text-text-muted hover:text-white transition-colors">
                    <span className="material-symbols-outlined text-[16px] opacity-0 group-hover:opacity-100 transition-opacity">more_vert</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          {/* Load More */}
          <div className="flex px-4 py-12 justify-center">
            <button 
              onClick={() => alert("All photos loaded for this preview.")}
              className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-8 border border-[#38292b] bg-transparent hover:bg-[#38292b] text-text-muted hover:text-white text-sm font-bold leading-normal tracking-[0.015em] transition-colors"
            >
              <span className="truncate">Load More Photos</span>
            </button>
          </div>
        </div>
      </main>

      {/* Lightbox Overlay */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm animate-fade-in">
          {/* Close Button */}
          <button 
            onClick={closeLightbox}
            className="absolute top-4 right-4 z-50 rounded-full bg-white/10 p-3 text-white hover:bg-primary transition-colors"
          >
            <span className="material-symbols-outlined">close</span>
          </button>

          {/* Nav Buttons */}
          <button 
            onClick={prevImage}
            className="absolute left-4 z-50 rounded-full bg-white/10 p-3 text-white hover:bg-primary transition-colors hidden md:block"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <button 
            onClick={nextImage}
            className="absolute right-4 z-50 rounded-full bg-white/10 p-3 text-white hover:bg-primary transition-colors hidden md:block"
          >
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>

          {/* Main Image */}
          <div className="relative max-h-screen w-full max-w-7xl p-4 flex flex-col items-center justify-center" onClick={(e) => e.stopPropagation()}>
             <img 
               src={PHOTOS[lightboxIndex].url} 
               alt={PHOTOS[lightboxIndex].alt} 
               className="max-h-[85vh] max-w-full object-contain rounded-lg shadow-2xl"
             />
             <div className="mt-4 text-center">
                <h3 className="text-xl font-bold text-white">{PHOTOS[lightboxIndex].title}</h3>
                <p className="text-text-muted text-sm">{lightboxIndex + 1} / {PHOTOS.length}</p>
             </div>
          </div>
          
          {/* Click outside to close */}
          <div className="absolute inset-0 -z-10" onClick={closeLightbox}></div>
        </div>
      )}
    </div>
  );
};

export default AlbumDetails;
