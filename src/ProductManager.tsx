import { useState, useEffect } from 'react';
import { collection, onSnapshot, query } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { db, callFunction, storage } from './firebaseConfig';
import { STORE_ID } from './constants';

interface Product {
  id: string;
  name: string;
  price: number;
  description?: string;
  imageUrl?: string;
  category?: string;
  [key: string]: unknown;
}

const ProductManager = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [formData, setFormData] = useState({ 
    name: '', 
    price: '', 
    description: '',
    category: 'Album',
    imageUrl: ''
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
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
  }, []);

  const handleImageUpload = async (file: File): Promise<string> => {
    const storageRef = ref(storage, `stores/${STORE_ID}/uploads/${Date.now()}_${file.name}`);
    await uploadBytes(storageRef, file);
    return await getDownloadURL(storageRef);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.price) {
      alert('Name and Price are required');
      return;
    }

    try {
      setUploading(true);
      let imageUrl = formData.imageUrl;

      if (imageFile) {
        imageUrl = await handleImageUpload(imageFile);
      }

      const productData = {
        name: formData.name,
        price: Number(formData.price),
        description: formData.description,
        category: formData.category,
        imageUrl: imageUrl
      };

      if (editingId) {
        await callFunction('updateProduct', STORE_ID, {
          productId: editingId,
          updates: productData
        });
        alert('Product updated successfully');
        setEditingId(null);
      } else {
        await callFunction('addProduct', STORE_ID, {
          productData: productData
        });
        alert('Product added successfully');
      }

      setFormData({ name: '', price: '', description: '', category: 'Album', imageUrl: '' });
      setImageFile(null);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Unknown error';
      console.error(error);
      alert('Error saving product: ' + message);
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
      imageUrl: product.imageUrl || ''
    });
    setEditingId(product.id);
    setImageFile(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (productId: string, imageUrl?: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return;
    try {
      await callFunction('deleteProduct', STORE_ID, { productId });
      
      // Optional: Delete image from storage if exists
      // Note: This requires the path to be known or stored. 
      // If imageUrl is a full URL, we can try to create a ref from it.
      if (imageUrl) {
         try {
           const imageRef = ref(storage, imageUrl);
           await deleteObject(imageRef);
         } catch (err) {
           console.log('Error deleting image (might be shared or already deleted):', err);
         }
      }
      
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Unknown error';
      console.error(error);
      alert('Error deleting product: ' + message);
    }
  };

  const handleCancelEdit = () => {
    setFormData({ name: '', price: '', description: '', category: 'Album', imageUrl: '' });
    setEditingId(null);
    setImageFile(null);
  };

  return (
    <div className="p-6 bg-surface-dark rounded-xl border border-border-dark text-white">
      <h2 className="text-xl font-bold mb-6">{editingId ? 'Edit Product' : 'Add New Product'}</h2>
      
      {/* Product Form */}
      <form onSubmit={handleSubmit} className="mb-12 space-y-6 max-w-2xl bg-surface-dark p-6 rounded-lg">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-text-muted mb-1">Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full bg-input-bg border border-border-dark rounded-md px-4 py-2 text-white focus:outline-none focus:border-primary"
              placeholder="Product Name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-muted mb-1">Price ($)</label>
            <input
              type="number"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              className="w-full bg-input-bg border border-border-dark rounded-md px-4 py-2 text-white focus:outline-none focus:border-primary"
              placeholder="0.00"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-text-muted mb-1">Category</label>
          <select
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            className="w-full bg-input-bg border border-border-dark rounded-md px-4 py-2 text-white focus:outline-none focus:border-primary"
          >
            <option value="Album">Album</option>
            <option value="Single">Single Photo</option>
            <option value="Subscription">Subscription Tier</option>
            <option value="Merch">Merchandise</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-text-muted mb-1">Description</label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full bg-input-bg border border-border-dark rounded-md px-4 py-2 text-white h-24 focus:outline-none focus:border-primary"
            placeholder="Product description..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-text-muted mb-1">Image</label>
          <div className="flex items-center space-x-4">
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImageFile(e.target.files ? e.target.files[0] : null)}
              className="block w-full text-sm text-text-muted file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-white hover:file:bg-primary/80"
            />
            {formData.imageUrl && !imageFile && (
              <img src={formData.imageUrl} alt="Current" className="h-12 w-12 object-cover rounded" />
            )}
          </div>
        </div>

        <div className="flex gap-4">
          <button
            type="submit"
            disabled={uploading}
            className="flex-1 bg-primary text-white py-2 px-4 rounded-md hover:bg-primary/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {uploading ? 'Processing...' : (editingId ? 'Update Product' : 'Add Product')}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={handleCancelEdit}
              className="px-4 py-2 bg-surface-dark-gallery text-white rounded-md hover:bg-surface-dark-gallery/80 transition-colors"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Product List */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-white">Inventory ({products.length})</h3>
        {loading ? (
          <p className="text-text-muted">Loading products...</p>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {products.map((product) => (
              <div key={product.id} className="flex items-center justify-between p-4 bg-surface-dark rounded-lg border border-border-dark">
                <div className="flex items-center space-x-4">
                  <div className="h-16 w-16 bg-surface-dark-gallery rounded overflow-hidden flex-shrink-0">
                    {product.imageUrl ? (
                      <img src={product.imageUrl} alt={product.name} className="h-full w-full object-cover" />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center text-text-muted text-xs">No Img</div>
                    )}
                  </div>
                  <div>
                    <h4 className="font-medium text-white">{product.name}</h4>
                    <p className="text-sm text-text-muted">${product.price} • {product.category}</p>
                    <p className="text-xs text-text-muted truncate max-w-xs">{product.description}</p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEdit(product)}
                    className="p-2 text-primary hover:text-primary/80 transition-colors"
                    title="Edit"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => handleDelete(product.id, product.imageUrl)}
                    className="p-2 text-text-muted hover:text-primary transition-colors"
                    title="Delete"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
            {products.length === 0 && (
              <p className="text-gray-500 text-center py-8">No products found. Add one above!</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductManager;
