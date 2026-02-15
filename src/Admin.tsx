import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { auth, db, callFunction, storage } from './firebaseConfig';
import { STORE_ID } from './constants';
import { useAuth } from './context/useAuth';
import Toast from './components/Toast';
import ConfirmationModal from './components/ConfirmationModal';

interface Product {
  id: string;
  name: string;
  price: number;
  description?: string;
  imageUrl?: string;
  category?: string;
  collections?: string[]; // 'Premium', 'New Arrivals', 'Trending'
  tags?: string[];
  visibility?: string;
  galleryImages?: string[];
  [key: string]: unknown;
}

const Admin = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  // State
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [adminLoading, setAdminLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [toast, setToast] = useState<{message: string, subMessage?: string, type: 'success' | 'loading' | 'error'} | null>(null);
  const [deleteModal, setDeleteModal] = useState<{isOpen: boolean, productId: string, imageUrl?: string} | null>(null);
  const [activeTab, setActiveTab] = useState('create'); // 'create' or 'list'
  
  // Form State
  const [formData, setFormData] = useState({ 
    name: '', 
    price: '', 
    description: '',
    category: 'Album',
    tags: '',
    visibility: 'public',
    collections: [] as string[],
    galleryImages: [] as string[]
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [galleryFiles, setGalleryFiles] = useState<File[]>([]);
  const [galleryPreviews, setGalleryPreviews] = useState<string[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);

  const ADMIN_EMAIL = 'maggie@admin.com';

  // Auth Redirect
  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      navigate('/signup-login');
      return;
    }

    const isAllowedAdmin = user.email === ADMIN_EMAIL;
    if (!isAllowedAdmin) {
      navigate('/', { replace: true });
      setAdminLoading(false);
      return;
    }
    const ensureAdminClaims = async () => {
      try {
        const tokenResult = await auth.currentUser?.getIdTokenResult();
        const claims = tokenResult?.claims as { storeId?: string; role?: string } | undefined;
        if (claims?.storeId !== STORE_ID || claims?.role !== 'admin') {
          await callFunction('bootstrapAdminClaims', STORE_ID, {});
          await auth.currentUser?.getIdToken(true);
        }
        setIsAdmin(true);
      } catch (error: unknown) {
        const message = error instanceof Error ? error.message : 'Unknown error';
        setToast({ message: 'Admin access error', subMessage: message, type: 'error' });
        setIsAdmin(false);
      } finally {
        setAdminLoading(false);
      }
    };
    ensureAdminClaims();
  }, [user, authLoading, navigate]);

  // Fetch Products
  useEffect(() => {
    if (!isAdmin) return;
    const q = query(collection(db, `stores/${STORE_ID}/products`), orderBy('updatedAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const items: Product[] = [];
      snapshot.forEach((doc) => {
        items.push({ id: doc.id, ...doc.data() } as Product);
      });
      setProducts(items);
      setLoading(false);
    });
    return () => unsubscribe();
  }, [isAdmin]);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleGallerySelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      const newPreviews = files.map(file => URL.createObjectURL(file));
      setGalleryFiles(prev => [...prev, ...files]);
      setGalleryPreviews(prev => [...prev, ...newPreviews]);
    }
  };

  const removeGalleryImage = (index: number, isExisting: boolean) => {
    if (isExisting) {
      const newImages = [...formData.galleryImages];
      newImages.splice(index, 1);
      setFormData({ ...formData, galleryImages: newImages });
    } else {
      const newFiles = [...galleryFiles];
      const newPreviews = [...galleryPreviews];
      newFiles.splice(index, 1);
      newPreviews.splice(index, 1);
      setGalleryFiles(newFiles);
      setGalleryPreviews(newPreviews);
    }
  };

  const handleImageUpload = async (file: File): Promise<string> => {
    const storageRef = ref(storage, `stores/${STORE_ID}/uploads/${Date.now()}_${file.name}`);
    await uploadBytes(storageRef, file);
    return await getDownloadURL(storageRef);
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.price) {
      setToast({ message: 'Name and Price are required', type: 'error' });
      return;
    }

    try {
      setUploading(true);
      setToast({ message: 'Processing...', subMessage: 'Please wait', type: 'loading' });
      let imageUrl = imagePreview;

      // Upload Cover Image if changed
      if (imageFile) {
        imageUrl = await handleImageUpload(imageFile);
      }

      // Upload Gallery Images
      const newGalleryUrls = await Promise.all(
        galleryFiles.map(file => handleImageUpload(file))
      );
      
      const finalGalleryImages = [...formData.galleryImages, ...newGalleryUrls];

      const productData = {
        name: formData.name,
        price: Number(formData.price),
        description: formData.description,
        category: formData.category,
        imageUrl: imageUrl,
        galleryImages: finalGalleryImages,
        tags: formData.tags.split(',').map(t => t.trim()),
        visibility: formData.visibility,
        collections: formData.collections,
        updatedAt: new Date().toISOString()
      };

      if (editingId) {
        await callFunction('updateProduct', STORE_ID, {
          productId: editingId,
          updates: productData
        });
        setToast({ message: 'Album updated successfully', type: 'success' });
        setEditingId(null);
      } else {
        await callFunction('addProduct', STORE_ID, {
          productData: {
            ...productData,
            createdAt: new Date().toISOString()
          }
        });
        setToast({ message: 'Album published successfully', type: 'success' });
      }

      // Reset form
      setFormData({ name: '', price: '', description: '', category: 'Album', tags: '', visibility: 'public', collections: [], galleryImages: [] });
      setImageFile(null);
      setImagePreview(null);
      setGalleryFiles([]);
      setGalleryPreviews([]);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Unknown error';
      console.error(error);
      setToast({ message: 'Error saving album', subMessage: message, type: 'error' });
    } finally {
      setUploading(false);
    }
  };

  const handleEdit = (product: Product) => {
    setFormData({
      name: product.name,
      price: product.price.toString(),
      description: product.description || '',
      category: product.category || 'Album',
      tags: product.tags ? product.tags.join(', ') : '',
      visibility: product.visibility || 'public',
      collections: product.collections || [],
      galleryImages: product.galleryImages || []
    });
    setImagePreview(product.imageUrl || null);
    setGalleryFiles([]);
    setGalleryPreviews([]);
    setEditingId(product.id);
    setActiveTab('create');
  };

  const handleDelete = (productId: string, imageUrl?: string) => {
    setDeleteModal({ isOpen: true, productId, imageUrl });
  };

  const confirmDelete = async () => {
    if (!deleteModal) return;
    
    const { productId, imageUrl } = deleteModal;
    setDeleteModal(null); // Close modal immediately

    try {
      setToast({ message: 'Deleting album...', type: 'loading' });
      
      await callFunction('deleteProduct', STORE_ID, { productId });
      if (imageUrl && imageUrl.includes('firebase')) {
         try {
           const imageRef = ref(storage, imageUrl);
           await deleteObject(imageRef);
         } catch (err) {
           console.log('Error deleting image:', err);
         }
      }
      setToast({ message: 'Album deleted successfully', type: 'success' });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Unknown error';
      console.error('Error deleting album:', error);
      setToast({ message: 'Error deleting album', subMessage: message, type: 'error' });
    }
  };

  if (authLoading || adminLoading) return <div className="flex h-screen w-full items-center justify-center bg-background-dark text-white">Loading...</div>;
  if (!user || !isAdmin) return null;

  return (
    <div className="flex h-screen w-full bg-background-dark text-white antialiased selection:bg-primary selection:text-white overflow-hidden font-display">
      {/* Sidebar */}
      <aside className="hidden w-64 flex-col border-r border-border-dark bg-background-dark md:flex">
        <div className="flex h-20 items-center gap-3 px-6 border-b border-border-dark">
          <div 
            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 ring-2 ring-primary/20" 
            data-alt="User profile avatar abstract gradient" 
            style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCvTQgBM4VHSXlCPGnw_eXbiw0fwVDRm0OZ_cXGP_LK4SOZkruG97NovSvVS1PNE-_bq5jrAqB7K2rgC4pWATul8wiwOp8cI_5vYFWVkl_t7WjPTu8JDUQ-Zvu9fp7FOutNH2LfYEOVEykJYBdVBH3NLrCIVDg8u51HzOKfJ0tYIcR_T6-zx1FIriBREnsXahQjQYSeKMWNcTKoUa0DReajEztU7jznpmYQSQCA7XTrLu75Rh0RoGFqa3Q9ihaJrZeCd_ET80d_zVI")'}}
          ></div>
          <div className="flex flex-col">
            <h1 className="text-white text-base font-semibold leading-tight">Admin Panel</h1>
            <p className="text-text-muted text-xs font-normal">Manage Content</p>
          </div>
        </div>
        <nav className="flex-1 overflow-y-auto px-3 py-6 space-y-2">
          <button 
            onClick={() => setActiveTab('list')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group ${activeTab === 'list' ? 'bg-surface-dark-gallery text-white' : 'text-text-muted hover:bg-surface-dark-gallery hover:text-white'}`}
          >
            <span className={`material-symbols-outlined transition-colors ${activeTab === 'list' ? 'text-primary' : 'group-hover:text-primary'}`}>dashboard</span>
            <span className="text-sm font-medium">Dashboard</span>
          </button>
          <button 
            onClick={() => { setActiveTab('create'); setEditingId(null); setFormData({ name: '', price: '', description: '', category: 'Album', tags: '', visibility: 'public', collections: [], galleryImages: [] }); setImagePreview(null); }}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group ${activeTab === 'create' ? 'bg-surface-dark-gallery text-white' : 'text-text-muted hover:bg-surface-dark-gallery hover:text-white'}`}
          >
            <span className={`material-symbols-outlined transition-colors ${activeTab === 'create' ? 'text-primary' : 'group-hover:text-primary'}`}>photo_library</span>
            <span className="text-sm font-medium">New Album</span>
          </button>
          <Link className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-text-muted hover:bg-surface-dark-gallery hover:text-white transition-colors group" to="/">
            <span className="material-symbols-outlined group-hover:text-primary transition-colors">home</span>
            <span className="text-sm font-medium">View Site</span>
          </Link>
        </nav>
        <div className="p-4 border-t border-border-dark">
          <div className="flex items-center justify-between px-3 py-2">
            <span className="text-xs font-medium text-text-muted uppercase tracking-wider">Privacy Mode</span>
            <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-surface-dark-gallery transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background-dark">
              <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-1"></span>
            </button>
          </div>
          <p className="px-3 text-[10px] text-text-muted mt-1">Blur thumbnails for safety</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex flex-1 flex-col h-full overflow-hidden relative">
        {/* Top Bar */}
        <header className="h-20 flex items-center justify-between px-8 border-b border-border-dark bg-background-dark/95 backdrop-blur z-10 shrink-0">
          <div className="flex flex-col">
            <h2 className="text-2xl font-bold tracking-tight text-white">{activeTab === 'create' ? (editingId ? 'Edit Album' : 'Create New Album') : 'Dashboard'}</h2>
            <p className="text-text-muted text-sm">{activeTab === 'create' ? 'Add details and upload high-resolution media' : 'Manage your albums and inventory'}</p>
          </div>
          {activeTab === 'create' && (
            <div className="flex items-center gap-4">
              <button 
                onClick={handleSubmit}
                disabled={uploading}
                className="px-6 py-2 rounded-lg text-sm font-bold text-white bg-primary hover:bg-primary/90 transition-colors shadow-[0_0_15px_rgba(59,130,246,0.3)] flex items-center gap-2 disabled:opacity-50"
              >
                <span>{uploading ? 'Publishing...' : (editingId ? 'Update Album' : 'Publish Album')}</span>
                <span className="material-symbols-outlined text-[18px]">publish</span>
              </button>
            </div>
          )}
        </header>

        {/* Scrollable Area */}
        <div className="flex-1 overflow-y-auto p-8 scrollbar-hide">
          <div className="mx-auto max-w-6xl">
            
            {activeTab === 'list' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <div key={product.id} className="bg-surface-dark rounded-xl border border-border-dark overflow-hidden group hover:border-primary/50 transition-colors">
                    <div className="relative aspect-video bg-background-dark">
                      {product.imageUrl ? (
                        <div className="absolute inset-0 bg-cover bg-center" style={{backgroundImage: `url('${product.imageUrl}')`}}></div>
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center text-text-muted">No Image</div>
                      )}
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                        <button onClick={() => handleEdit(product)} className="p-2 rounded-full bg-primary text-white hover:bg-primary/80 transition-colors">
                          <span className="material-symbols-outlined">edit</span>
                        </button>
                        <button onClick={() => handleDelete(product.id, product.imageUrl)} className="p-2 rounded-full bg-white text-black hover:bg-gray-200 transition-colors">
                          <span className="material-symbols-outlined">delete</span>
                        </button>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-white font-semibold truncate flex-1 pr-2">{product.name}</h3>
                        <span className="text-primary font-bold">${product.price}</span>
                      </div>
                      <p className="text-text-muted text-sm line-clamp-2 mb-3">{product.description}</p>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-text-muted">
                        <span className="px-2 py-1 rounded-md bg-surface-dark-gallery text-text-muted">{product.category}</span>
                        {product.visibility && <span className="px-2 py-1 rounded-md bg-surface-dark-gallery text-text-muted capitalize">{product.visibility}</span>}
                        {product.collections?.map(col => (
                          <span key={col} className="px-2 py-1 rounded-md bg-primary/20 text-primary border border-primary/20">{col}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
                {products.length === 0 && !loading && (
                  <div className="col-span-full text-center py-12 text-text-muted">
                    No albums found. Create one to get started.
                  </div>
                )}
              </div>
            )}

            {activeTab === 'create' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Left Column: Album Details */}
                <div className="lg:col-span-4 space-y-6">
                  {/* Details Card */}
                  <div className="bg-surface-dark rounded-xl p-6 border border-border-dark">
                    <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary">edit_document</span>
                      Album Details
                    </h3>
                    <div className="space-y-5">
                      <label className="block">
                        <span className="text-text-muted text-sm font-medium mb-1.5 block">Album Title</span>
                        <input 
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          className="w-full rounded-lg bg-input-bg border border-border-dark text-white px-4 py-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary placeholder-text-muted/50 transition-colors" 
                          placeholder="e.g. Noir Silhouette Series" 
                          type="text" 
                        />
                      </label>
                      <label className="block">
                        <span className="text-text-muted text-sm font-medium mb-1.5 block">Price ($)</span>
                        <input 
                          value={formData.price}
                          onChange={(e) => setFormData({...formData, price: e.target.value})}
                          className="w-full rounded-lg bg-input-bg border border-border-dark text-white px-4 py-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary placeholder-text-muted/50 transition-colors" 
                          placeholder="0.00" 
                          type="number" 
                        />
                      </label>
                      <label className="block">
                        <span className="text-text-muted text-sm font-medium mb-1.5 block">Category</span>
                        <select 
                          value={formData.category}
                          onChange={(e) => setFormData({...formData, category: e.target.value})}
                          className="w-full rounded-lg bg-input-bg border border-border-dark text-white px-4 py-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary placeholder-text-muted/50 transition-colors"
                        >
                          <option value="Album">Album</option>
                          <option value="Single">Single Photo</option>
                          <option value="Subscription">Subscription Tier</option>
                          <option value="Merch">Merchandise</option>
                        </select>
                      </label>
                      <label className="block">
                        <span className="text-text-muted text-sm font-medium mb-1.5 block">Description</span>
                        <textarea 
                          value={formData.description}
                          onChange={(e) => setFormData({...formData, description: e.target.value})}
                          className="w-full rounded-lg bg-input-bg border border-border-dark text-white px-4 py-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary placeholder-text-muted/50 min-h-[140px] resize-none transition-colors" 
                          placeholder="Describe the concept and mood..."
                        ></textarea>
                      </label>
                      <div>
                        <span className="text-text-muted text-sm font-medium mb-2.5 block">Visibility</span>
                        <div className="grid grid-cols-3 gap-2">
                          {['public', 'members', 'private'].map((vis) => (
                            <label key={vis} className="cursor-pointer relative">
                              <input 
                                type="radio" 
                                name="visibility" 
                                className="peer sr-only" 
                                checked={formData.visibility === vis}
                                onChange={() => setFormData({...formData, visibility: vis})}
                              />
                              <div className="rounded-lg border border-border-dark bg-input-bg p-3 text-center transition-all peer-checked:border-primary peer-checked:bg-primary/10 peer-checked:text-white text-text-muted hover:border-primary/50">
                                <span className="block text-xs font-semibold capitalize">{vis}</span>
                              </div>
                            </label>
                          ))}
                        </div>
                      </div>

                      <div>
                        <span className="text-text-muted text-sm font-medium mb-2.5 block">Showcase Categories</span>
                        <div className="flex flex-wrap gap-3">
                          {['Premium', 'New Arrivals', 'Trending'].map((col) => (
                            <label key={col} className="inline-flex items-center gap-2 cursor-pointer group">
                              <div className="relative flex items-center">
                                <input 
                                  type="checkbox" 
                                  className="peer sr-only" 
                                  checked={formData.collections.includes(col)}
                                  onChange={(e) => {
                                    if (e.target.checked) {
                                      setFormData({...formData, collections: [...formData.collections, col]});
                                    } else {
                                      setFormData({...formData, collections: formData.collections.filter(c => c !== col)});
                                    }
                                  }}
                                />
                                <div className="w-5 h-5 rounded border border-border-dark bg-input-bg peer-checked:bg-primary peer-checked:border-primary transition-colors flex items-center justify-center">
                                  <span className="material-symbols-outlined text-[14px] text-white opacity-0 peer-checked:opacity-100 transition-opacity">check</span>
                                </div>
                              </div>
                              <span className="text-sm text-text-muted group-hover:text-white transition-colors">{col}</span>
                            </label>
                          ))}
                        </div>
                      </div>

                      <label className="block">
                        <span className="text-text-muted text-sm font-medium mb-1.5 block">Tags</span>
                        <input 
                          value={formData.tags}
                          onChange={(e) => setFormData({...formData, tags: e.target.value})}
                          className="w-full rounded-lg bg-input-bg border border-border-dark text-white px-4 py-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary placeholder-text-muted/50 transition-colors" 
                          placeholder="Separate tags with commas" 
                          type="text" 
                        />
                      </label>
                    </div>
                  </div>

                  {/* Quick Stats */}
                  <div className="bg-surface-dark rounded-xl p-6 border border-border-dark flex justify-between items-center">
                    <div>
                      <p className="text-text-muted text-xs font-medium uppercase tracking-wider">Total Size</p>
                      <p className="text-white text-xl font-bold mt-1">--</p>
                    </div>
                    <div className="h-8 w-[1px] bg-border-dark"></div>
                    <div>
                      <p className="text-text-muted text-xs font-medium uppercase tracking-wider">Est. Time</p>
                      <p className="text-white text-xl font-bold mt-1">--</p>
                    </div>
                  </div>
                </div>

                  {/* Right Column: Media Upload */}
                <div className="lg:col-span-8 flex flex-col gap-6">
                  {/* Cover Image Upload Zone */}
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary">image</span>
                      Cover Image
                    </h3>
                    <label className="relative group cursor-pointer border-2 border-dashed border-border-dark hover:border-primary/50 bg-input-bg rounded-xl p-8 transition-all duration-300 flex flex-col items-center justify-center text-center gap-4">
                      <input type="file" className="hidden" accept="image/*" onChange={handleImageSelect} />
                      <div className="size-16 rounded-full bg-surface-dark flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <span className="material-symbols-outlined text-3xl text-primary">cloud_upload</span>
                      </div>
                      <div>
                        <p className="text-white font-semibold text-lg">Click to upload cover photo</p>
                        <p className="text-text-muted text-sm mt-1">or <span className="text-primary underline decoration-primary/30 underline-offset-4">drag & drop</span></p>
                      </div>
                      <p className="text-text-muted text-xs">Supports JPG, PNG, WEBP up to 50MB</p>
                    </label>

                    {/* Cover Image Preview */}
                    {imagePreview && (
                      <div className="mt-4 group relative bg-surface-dark rounded-xl border border-border-dark p-3 flex gap-4 hover:border-primary/30 transition-colors">
                        <div className="relative aspect-[4/3] w-32 shrink-0 rounded-lg overflow-hidden bg-background-dark">
                          <div className="absolute inset-0 bg-cover bg-center" style={{backgroundImage: `url('${imagePreview}')`}}></div>
                        </div>
                        <div className="flex flex-col flex-1 min-w-0 justify-between py-1">
                          <div className="space-y-1">
                            <div className="flex items-start justify-between">
                              <p className="text-white text-sm font-medium truncate pr-2">{imageFile ? imageFile.name : 'Current Image'}</p>
                              <button onClick={() => { setImagePreview(null); setImageFile(null); }} className="text-text-muted hover:text-primary transition-colors">
                                <span className="material-symbols-outlined text-lg">close</span>
                              </button>
                            </div>
                            <p className="text-text-muted text-xs">{imageFile ? (imageFile.size / 1024 / 1024).toFixed(2) + ' MB' : 'Existing'}</p>
                          </div>
                          <div className="text-xs text-primary font-medium">Ready to upload</div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Gallery Images Upload Zone */}
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary">photo_library</span>
                      Album Gallery
                    </h3>
                    <label className="relative group cursor-pointer border-2 border-dashed border-border-dark hover:border-primary/50 bg-input-bg rounded-xl p-8 transition-all duration-300 flex flex-col items-center justify-center text-center gap-4">
                      <input type="file" className="hidden" accept="image/*" multiple onChange={handleGallerySelect} />
                      <div className="size-16 rounded-full bg-surface-dark flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <span className="material-symbols-outlined text-3xl text-primary">add_photo_alternate</span>
                      </div>
                      <div>
                        <p className="text-white font-semibold text-lg">Add photos to album</p>
                        <p className="text-text-muted text-sm mt-1">Select multiple files</p>
                      </div>
                    </label>

                    {/* Gallery Grid */}
                    {(formData.galleryImages.length > 0 || galleryPreviews.length > 0) && (
                      <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                        {/* Existing Images */}
                        {formData.galleryImages.map((url, index) => (
                          <div key={`existing-${index}`} className="relative group aspect-square rounded-lg overflow-hidden bg-background-dark border border-border-dark">
                            <div className="absolute inset-0 bg-cover bg-center" style={{backgroundImage: `url('${url}')`}}></div>
                            <button 
                              onClick={() => removeGalleryImage(index, true)}
                              className="absolute top-2 right-2 bg-black/60 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-primary"
                            >
                              <span className="material-symbols-outlined text-sm">close</span>
                            </button>
                            <span className="absolute bottom-2 left-2 text-[10px] bg-black/60 text-white px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">Saved</span>
                          </div>
                        ))}
                        {/* New Previews */}
                        {galleryPreviews.map((url, index) => (
                          <div key={`new-${index}`} className="relative group aspect-square rounded-lg overflow-hidden bg-background-dark border border-primary/50">
                            <div className="absolute inset-0 bg-cover bg-center" style={{backgroundImage: `url('${url}')`}}></div>
                            <button 
                              onClick={() => removeGalleryImage(index, false)}
                              className="absolute top-2 right-2 bg-black/60 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-primary"
                            >
                              <span className="material-symbols-outlined text-sm">close</span>
                            </button>
                            <span className="absolute bottom-2 left-2 text-[10px] bg-primary text-white px-1.5 py-0.5 rounded">New</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Toast / Status (Fixed Bottom Right) */}
        {toast && (
          <Toast 
            message={toast.message} 
            subMessage={toast.subMessage} 
            type={toast.type} 
            onClose={() => setToast(null)} 
          />
        )}

        {/* Delete Confirmation Modal */}
        <ConfirmationModal
          isOpen={!!deleteModal?.isOpen}
          title="Delete Album"
          message="Are you sure you want to delete this album? This action cannot be undone and will permanently remove all associated images and data."
          onConfirm={confirmDelete}
          onCancel={() => setDeleteModal(null)}
          confirmText="Delete Album"
          type="danger"
        />
      </main>
    </div>
  );
};

export default Admin;
