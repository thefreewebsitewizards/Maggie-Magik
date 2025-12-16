
import { Link } from 'react-router-dom';

const Admin = () => {
  return (
    <div className="flex h-screen w-full bg-background-dark text-white antialiased selection:bg-primary selection:text-white overflow-hidden font-display">
      {/* Sidebar */}
      <aside className="hidden w-64 flex-col border-r border-[#3d2428] bg-[#181112] md:flex">
        <div className="flex h-20 items-center gap-3 px-6 border-b border-[#3d2428]">
          <div 
            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 ring-2 ring-primary/20" 
            data-alt="User profile avatar abstract gradient" 
            style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCvTQgBM4VHSXlCPGnw_eXbiw0fwVDRm0OZ_cXGP_LK4SOZkruG97NovSvVS1PNE-_bq5jrAqB7K2rgC4pWATul8wiwOp8cI_5vYFWVkl_t7WjPTu8JDUQ-Zvu9fp7FOutNH2LfYEOVEykJYBdVBH3NLrCIVDg8u51HzOKfJ0tYIcR_T6-zx1FIriBREnsXahQjQYSeKMWNcTKoUa0DReajEztU7jznpmYQSQCA7XTrLu75Rh0RoGFqa3Q9ihaJrZeCd_ET80d_zVI")'}}
          ></div>
          <div className="flex flex-col">
            <h1 className="text-white text-base font-semibold leading-tight">Admin Panel</h1>
            <p className="text-[#b89da2] text-xs font-normal">Manage Content</p>
          </div>
        </div>
        <nav className="flex-1 overflow-y-auto px-3 py-6 space-y-2">
          <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#b89da2] hover:bg-[#3d2428] hover:text-white transition-colors group" to="/admin">
            <span className="material-symbols-outlined group-hover:text-primary transition-colors">dashboard</span>
            <span className="text-sm font-medium">Dashboard</span>
          </Link>
          <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-[#3d2428] text-white transition-colors" to="/admin">
            <span className="material-symbols-outlined text-primary">photo_library</span>
            <span className="text-sm font-medium">Albums</span>
          </Link>
          <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#b89da2] hover:bg-[#3d2428] hover:text-white transition-colors group" to="/admin">
            <span className="material-symbols-outlined group-hover:text-primary transition-colors">group</span>
            <span className="text-sm font-medium">Users</span>
          </Link>
          <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#b89da2] hover:bg-[#3d2428] hover:text-white transition-colors group" to="/admin">
            <span className="material-symbols-outlined group-hover:text-primary transition-colors">analytics</span>
            <span className="text-sm font-medium">Analytics</span>
          </Link>
          <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#b89da2] hover:bg-[#3d2428] hover:text-white transition-colors group" to="/admin">
            <span className="material-symbols-outlined group-hover:text-primary transition-colors">settings</span>
            <span className="text-sm font-medium">Settings</span>
          </Link>
        </nav>
        <div className="p-4 border-t border-[#3d2428]">
          <div className="flex items-center justify-between px-3 py-2">
            <span className="text-xs font-medium text-[#b89da2] uppercase tracking-wider">Privacy Mode</span>
            <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-[#3d2428] transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-[#181112]">
              <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-1"></span>
            </button>
          </div>
          <p className="px-3 text-[10px] text-[#7a6468] mt-1">Blur thumbnails for safety</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex flex-1 flex-col h-full overflow-hidden relative">
        {/* Top Bar */}
        <header className="h-20 flex items-center justify-between px-8 border-b border-[#3d2428] bg-[#181112]/95 backdrop-blur z-10 shrink-0">
          <div className="flex flex-col">
            <h2 className="text-2xl font-bold tracking-tight text-white">Create New Album</h2>
            <p className="text-[#b89da2] text-sm">Add details and upload high-resolution media</p>
          </div>
          <div className="flex items-center gap-4">
            <button className="px-4 py-2 rounded-lg text-sm font-medium text-[#b89da2] hover:text-white hover:bg-[#3d2428] transition-colors">
              Save Draft
            </button>
            <button className="px-6 py-2 rounded-lg text-sm font-bold text-white bg-primary hover:bg-primary/90 transition-colors shadow-[0_0_15px_rgba(207,23,54,0.3)] flex items-center gap-2">
              <span>Publish Album</span>
              <span className="material-symbols-outlined text-[18px]">publish</span>
            </button>
          </div>
        </header>

        {/* Scrollable Area */}
        <div className="flex-1 overflow-y-auto p-8 scrollbar-hide">
          <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Album Details */}
            <div className="lg:col-span-4 space-y-6">
              {/* Details Card */}
              <div className="bg-surface-dark rounded-xl p-6 border border-[#3d2428]">
                <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">edit_document</span>
                  Album Details
                </h3>
                <div className="space-y-5">
                  <label className="block">
                    <span className="text-[#b89da2] text-sm font-medium mb-1.5 block">Album Title</span>
                    <input className="w-full rounded-lg bg-[#181112] border border-[#3d2428] text-white px-4 py-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary placeholder-[#533c40] transition-colors" placeholder="e.g. Noir Silhouette Series" type="text" />
                  </label>
                  <label className="block">
                    <span className="text-[#b89da2] text-sm font-medium mb-1.5 block">Description</span>
                    <textarea className="w-full rounded-lg bg-[#181112] border border-[#3d2428] text-white px-4 py-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary placeholder-[#533c40] min-h-[140px] resize-none transition-colors" placeholder="Describe the concept and mood..."></textarea>
                  </label>
                  <div>
                    <span className="text-[#b89da2] text-sm font-medium mb-2.5 block">Visibility</span>
                    <div className="grid grid-cols-3 gap-2">
                      <label className="cursor-pointer relative">
                        <input className="peer sr-only" name="visibility" type="radio" />
                        <div className="rounded-lg border border-[#3d2428] bg-[#181112] p-3 text-center transition-all peer-checked:border-primary peer-checked:bg-primary/10 peer-checked:text-white text-[#7a6468] hover:border-[#533c40]">
                          <span className="block text-xs font-semibold">Public</span>
                        </div>
                      </label>
                      <label className="cursor-pointer relative">
                        <input defaultChecked className="peer sr-only" name="visibility" type="radio" />
                        <div className="rounded-lg border border-[#3d2428] bg-[#181112] p-3 text-center transition-all peer-checked:border-primary peer-checked:bg-primary/10 peer-checked:text-white text-[#7a6468] hover:border-[#533c40]">
                          <span className="block text-xs font-semibold">Members</span>
                        </div>
                      </label>
                      <label className="cursor-pointer relative">
                        <input className="peer sr-only" name="visibility" type="radio" />
                        <div className="rounded-lg border border-[#3d2428] bg-[#181112] p-3 text-center transition-all peer-checked:border-primary peer-checked:bg-primary/10 peer-checked:text-white text-[#7a6468] hover:border-[#533c40]">
                          <span className="block text-xs font-semibold">Private</span>
                        </div>
                      </label>
                    </div>
                  </div>
                  <label className="block">
                    <span className="text-[#b89da2] text-sm font-medium mb-1.5 block">Tags</span>
                    <input className="w-full rounded-lg bg-[#181112] border border-[#3d2428] text-white px-4 py-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary placeholder-[#533c40] transition-colors" placeholder="Separate tags with commas" type="text" />
                  </label>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="bg-surface-dark rounded-xl p-6 border border-[#3d2428] flex justify-between items-center">
                <div>
                  <p className="text-[#b89da2] text-xs font-medium uppercase tracking-wider">Total Size</p>
                  <p className="text-white text-xl font-bold mt-1">48.2 MB</p>
                </div>
                <div className="h-8 w-[1px] bg-[#3d2428]"></div>
                <div>
                  <p className="text-[#b89da2] text-xs font-medium uppercase tracking-wider">Est. Time</p>
                  <p className="text-white text-xl font-bold mt-1">12s</p>
                </div>
              </div>
            </div>

            {/* Right Column: Media Upload */}
            <div className="lg:col-span-8 flex flex-col gap-6">
              {/* Upload Zone */}
              <div className="relative group cursor-pointer border-2 border-dashed border-[#3d2428] hover:border-primary/50 bg-[#181112] rounded-xl p-10 transition-all duration-300 flex flex-col items-center justify-center text-center gap-4">
                <div className="size-16 rounded-full bg-surface-dark flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <span className="material-symbols-outlined text-3xl text-primary">cloud_upload</span>
                </div>
                <div>
                  <p className="text-white font-semibold text-lg">Drag & drop photos here</p>
                  <p className="text-[#7a6468] text-sm mt-1">or <span className="text-primary underline decoration-primary/30 underline-offset-4">browse files</span> from your computer</p>
                </div>
                <p className="text-[#533c40] text-xs">Supports JPG, PNG, WEBP up to 50MB</p>
              </div>

              {/* Uploaded List Header */}
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">image</span>
                  Uploaded Media <span className="text-[#533c40] ml-2 text-sm font-normal">(4 Files)</span>
                </h3>
                <button className="text-xs font-medium text-primary hover:text-white transition-colors">Clear All</button>
              </div>

              {/* Media Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Media Item 1 */}
                <div className="group relative bg-surface-dark rounded-xl border border-[#3d2428] p-3 flex gap-4 hover:border-primary/30 transition-colors">
                  <div className="relative aspect-[4/3] w-32 shrink-0 rounded-lg overflow-hidden bg-[#181112]">
                    <div className="absolute inset-0 bg-cover bg-center" data-alt="Artistic nude silhouette in dark lighting" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDMbodhqUii4rUtW-jQVUB3fzfnBAAhMSw3_Xv-ZHwoL7doNmQiq--B53dIifSSUnnYYYhh8-wN4OGaVvbzJP2F55YBZecJTU4JkWgithdNx3JrKRm6923tn85dffmscyYhtOgOcFDIIedKG-dEvgnVVY9RSMHHRQViDu053kaJuJfyCqQm2XadqIsbQWEtbAW9arPZJasM0ilz3q1lYzR4W83KbJ91yB1caT2AJxJtskzxAtCoim8vyO99pgZQZ3hmnwEllAx0Omo')"}}></div>
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                      <button className="size-8 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                        <span className="material-symbols-outlined text-sm">visibility</span>
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-col flex-1 min-w-0 justify-between py-1">
                    <div className="space-y-1">
                      <div className="flex items-start justify-between">
                        <p className="text-white text-sm font-medium truncate pr-2">IMG_8821_edit.jpg</p>
                        <button className="text-[#7a6468] hover:text-primary transition-colors">
                          <span className="material-symbols-outlined text-lg">close</span>
                        </button>
                      </div>
                      <p className="text-[#533c40] text-xs">2.4 MB • 1200x1600</p>
                    </div>
                    <input className="w-full bg-transparent border-0 border-b border-[#3d2428] px-0 py-1 text-xs text-white placeholder-[#533c40] focus:ring-0 focus:border-primary transition-colors" placeholder="Add a caption..." type="text" />
                  </div>
                </div>

                {/* Media Item 2 */}
                <div className="group relative bg-surface-dark rounded-xl border border-[#3d2428] p-3 flex gap-4 hover:border-primary/30 transition-colors">
                  <div className="relative aspect-[4/3] w-32 shrink-0 rounded-lg overflow-hidden bg-[#181112]">
                    <div className="absolute inset-0 bg-cover bg-center" data-alt="Abstract body curves in monochrome" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDGC7d_zMcHCXkYcCILJ6ctF3f9kByFIHkS4eiRvWAhZ-IXnnQAyTeOdGWt9W4c3lZk_QSkXY2itbDouK1BmcI1AWMNFhh4AWiezd8ppAER5aXa319SmLGdn014J19iRKwebiKEKw9cMsVsTbXgOX_oZla3P3m0UFQmti4iuls6Y3guvM8RwXvQDPFyPVPYHLCWUSEK6lNtmkD7P5VkdoTxHmdtHD2wN7pRYYks-q2I1mIJsjh_jo_nPDddPs9c3p5lA3Zw8Arljrk')"}}></div>
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                      <button className="size-8 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                        <span className="material-symbols-outlined text-sm">visibility</span>
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-col flex-1 min-w-0 justify-between py-1">
                    <div className="space-y-1">
                      <div className="flex items-start justify-between">
                        <p className="text-white text-sm font-medium truncate pr-2">IMG_8822_raw.jpg</p>
                        <button className="text-[#7a6468] hover:text-primary transition-colors">
                          <span className="material-symbols-outlined text-lg">close</span>
                        </button>
                      </div>
                      <p className="text-[#533c40] text-xs">3.1 MB • 1200x1600</p>
                    </div>
                    <input className="w-full bg-transparent border-0 border-b border-[#3d2428] px-0 py-1 text-xs text-white placeholder-[#533c40] focus:ring-0 focus:border-primary transition-colors" placeholder="Add a caption..." type="text" />
                  </div>
                </div>

                {/* Media Item 3 */}
                <div className="group relative bg-surface-dark rounded-xl border border-[#3d2428] p-3 flex gap-4 hover:border-primary/30 transition-colors">
                  <div className="relative aspect-[4/3] w-32 shrink-0 rounded-lg overflow-hidden bg-[#181112]">
                    <div className="absolute inset-0 bg-cover bg-center" data-alt="Close up skin texture artistic shot" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCb6cdDCUu2PWy9E_vF9YzyCv7OGGoFD4IWEr5lfgwMesmhidtUHPKsu3Ca1xqXCXblq76qk6LsrBN6dnxf9lFmAM-LUcQRCBslP8gLGiXWyCqT5mqTJ4dZwNTLgaBISU8Scr4Gd-te2enpCMycHkBj7-zhlkrZsu942d_rARIXe8laJO4GADav6Ubq1eX-3_J0EMQhV-z6wZZ8R1q-uR0ys5uQ9jZtwCbNPtH957u78FIePbLuoTIgchV9BlfveRHNED6pMJDpcH4')"}}></div>
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                      <button className="size-8 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                        <span className="material-symbols-outlined text-sm">visibility</span>
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-col flex-1 min-w-0 justify-between py-1">
                    <div className="space-y-1">
                      <div className="flex items-start justify-between">
                        <p className="text-white text-sm font-medium truncate pr-2">IMG_8824_bw.jpg</p>
                        <button className="text-[#7a6468] hover:text-primary transition-colors">
                          <span className="material-symbols-outlined text-lg">close</span>
                        </button>
                      </div>
                      <p className="text-[#533c40] text-xs">1.8 MB • 1200x1600</p>
                    </div>
                    <input className="w-full bg-transparent border-0 border-b border-[#3d2428] px-0 py-1 text-xs text-white placeholder-[#533c40] focus:ring-0 focus:border-primary transition-colors" placeholder="Add a caption..." type="text" />
                  </div>
                </div>

                {/* Media Item 4 (Uploading state) */}
                <div className="group relative bg-surface-dark rounded-xl border border-[#3d2428] p-3 flex gap-4 hover:border-primary/30 transition-colors opacity-75">
                  <div className="relative aspect-[4/3] w-32 shrink-0 rounded-lg overflow-hidden bg-[#181112] flex items-center justify-center">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
                  </div>
                  <div className="flex flex-col flex-1 min-w-0 justify-center py-1">
                    <div className="space-y-2">
                      <div className="flex items-start justify-between">
                        <p className="text-white text-sm font-medium truncate pr-2">IMG_8829_final.jpg</p>
                        <button className="text-[#7a6468] hover:text-primary transition-colors">
                          <span className="material-symbols-outlined text-lg">close</span>
                        </button>
                      </div>
                      <div className="w-full bg-[#181112] rounded-full h-1.5 overflow-hidden">
                        <div className="bg-primary h-1.5 rounded-full" style={{width: "65%"}}></div>
                      </div>
                      <p className="text-[#b89da2] text-[10px] text-right">Uploading... 65%</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Toast / Status (Fixed Bottom Right) */}
        <div className="absolute bottom-6 right-8 flex flex-col gap-2 pointer-events-none">
          <div className="bg-surface-dark border-l-4 border-primary text-white p-4 rounded-lg shadow-2xl flex items-center gap-3 transform translate-y-0 transition-transform pointer-events-auto">
            <span className="material-symbols-outlined text-primary">check_circle</span>
            <div>
              <p className="text-sm font-medium">3 images processed</p>
              <p className="text-xs text-[#b89da2]">Ready for publication</p>
            </div>
            <button className="text-[#533c40] hover:text-white ml-2">
              <span className="material-symbols-outlined text-sm">close</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Admin;