import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
// import axios from 'axios'; // Kept for future backend integration

// --- Helper Icons ---
const EditIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z" /></svg>;
const DeleteIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>;

// --- Reusable Purchase Modal Component ---
const PurchaseModal = ({ item, onClose, onConfirmPurchase }) => {
    const [quantity, setQuantity] = useState(1);
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');

    const totalBill = (item.price * quantity).toLocaleString('en-IN');

    const handleSubmit = (e) => {
        e.preventDefault();
        const purchaseDetails = {
            itemName: item.title,
            quantity,
            totalBill: `₹${totalBill}`,
            buyerName: name,
            buyerPhone: phone,
        };
        onConfirmPurchase(purchaseDetails);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 p-4">
            <div className="bg-white p-6 rounded-lg shadow-xl max-w-md w-full animate-fade-in-up">
                <h2 className="text-2xl font-bold mb-4 text-gray-800 border-b pb-2">Complete Your Purchase</h2>
                <div className="flex items-center mb-4">
                    <img src={item.image} alt={item.title} className="w-20 h-20 rounded-lg object-cover mr-4" />
                    <div>
                        <h3 className="text-lg font-semibold">{item.title}</h3>
                        <p className="text-green-600 font-bold text-xl">₹{item.price.toLocaleString('en-IN')} / {item.unit}</p>
                    </div>
                </div>
                
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label htmlFor="quantity" className="block text-sm font-medium text-gray-700">Quantity ({item.unit})</label>
                        <input type="number" id="quantity" value={quantity} onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))} min="1" required className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"/>
                    </div>
                     <div className="mb-4">
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                        <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} required className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"/>
                    </div>
                     <div className="mb-4">
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number</label>
                        <input type="tel" id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} required className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"/>
                    </div>
                    <div className="bg-gray-100 p-4 rounded-lg my-4">
                        <h4 className="text-lg font-bold text-center text-gray-800">Total Bill: <span className="text-green-700">₹{totalBill}</span></h4>
                    </div>
                    <div className="flex justify-end space-x-4">
                        <button type="button" onClick={onClose} className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors">Cancel</button>
                        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors font-semibold">Confirm Purchase</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

// --- Reusable Success Modal Component ---
const SuccessModal = ({ details, onClose }) => (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 p-4">
        <div className="bg-white p-8 rounded-lg shadow-xl max-w-md w-full text-center animate-fade-in-up">
            <div className="mx-auto bg-green-100 rounded-full h-16 w-16 flex items-center justify-center">
                <svg className="h-10 w-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
            </div>
            <h2 className="text-2xl font-bold my-4 text-gray-800">Transaction Successful!</h2>
            <div className="text-left bg-gray-50 p-4 rounded-lg space-y-2">
                <p><strong>Item:</strong> {details.itemName}</p>
                <p><strong>Quantity:</strong> {details.quantity}</p>
                <p><strong>Total Bill:</strong> <span className="font-bold">{details.totalBill}</span></p>
                <p>A confirmation has been sent to <strong>{details.buyerName}</strong> at <strong>{details.buyerPhone}</strong>.</p>
            </div>
            <button onClick={onClose} className="mt-6 w-full bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors font-semibold">Done</button>
        </div>
    </div>
);

// --- Reusable Product Form Modal for Add/Edit ---
const ProductFormModal = ({ item, onClose, onSave, categories }) => {
    const [formData, setFormData] = useState({
        title: '', description: '', price: '', unit: '', image: '', category: ''
    });
    const isEditMode = !!item;

    useEffect(() => {
        if (isEditMode) {
            setFormData(item);
        }
    }, [item, isEditMode]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 p-4">
            <div className="bg-white p-6 rounded-lg shadow-xl max-w-lg w-full animate-fade-in-up">
                <h2 className="text-2xl font-bold mb-4 text-gray-800 border-b pb-2">{isEditMode ? 'Edit Product' : 'Add New Product'}</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input name="title" value={formData.title} onChange={handleChange} placeholder="Product Title" required className="w-full p-2 border rounded"/>
                    <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Product Description" required className="w-full p-2 border rounded"/>
                    <div className="flex space-x-2">
                        <input name="price" type="number" value={formData.price} onChange={handleChange} placeholder="Price (₹)" required className="w-1/2 p-2 border rounded"/>
                        <input name="unit" value={formData.unit} onChange={handleChange} placeholder="Unit (e.g., kg, bag)" required className="w-1/2 p-2 border rounded"/>
                    </div>
                    <input name="image" value={formData.image} onChange={handleChange} placeholder="Image URL (e.g., from placehold.co)" required className="w-full p-2 border rounded"/>
                    <select name="category" value={formData.category} onChange={handleChange} required className="w-full p-2 border rounded">
                        <option value="">Select Category</option>
                        {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                    </select>
                    <div className="flex justify-end space-x-4 pt-4">
                        <button type="button" onClick={onClose} className="bg-gray-200 px-4 py-2 rounded-lg">Cancel</button>
                        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold">Save Product</button>
                    </div>
                </form>
            </div>
        </div>
    );
};


const Marketplace = () => {
    const [products, setProducts] = useState({});
    const [loading, setLoading] = useState(true);
    const [showPurchaseModal, setShowPurchaseModal] = useState(false);
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const [showProductModal, setShowProductModal] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [selectedItem, setSelectedItem] = useState(null);
    const [transactionDetails, setTransactionDetails] = useState(null);
    const [isShopkeeperMode, setIsShopkeeperMode] = useState(false);
    
    const shopkeeperId = 'shop123';

    // Load products from localStorage or use initial mock data
    useEffect(() => {
        const savedProducts = localStorage.getItem('agroscopeProducts');
        if (savedProducts) {
            setProducts(JSON.parse(savedProducts));
        } else {
            const mockData = {
                "Fertilizers & Soil": [
                    { id: 'f1', title: 'Urea Fertilizer', description: 'High-nitrogen fertilizer for lush green growth.', price: 500, unit: 'bag (45kg)', image: 'https://placehold.co/600x400/a7f3d0/166534?text=Urea', userId: null, category: 'Fertilizers & Soil' },
                    { id: 'f2', title: 'Organic Compost', description: 'Rich, nutrient-dense compost to improve soil health.', price: 800, unit: 'bag (50kg)', image: 'https://placehold.co/600x400/c4a883/ffffff?text=Compost', userId: null, category: 'Fertilizers & Soil' },
                    { id: 'f3', title: 'DAP Fertilizer', description: 'Di-ammonium Phosphate for root development.', price: 1350, unit: 'bag (50kg)', image: 'https://placehold.co/600x400/d1d5db/000000?text=DAP', userId: shopkeeperId, category: 'Fertilizers & Soil' },
                ],
                "High-Quality Seeds": [
                     { id: 's1', title: 'Hybrid Maize Seeds', description: 'High-yield, disease-resistant maize seeds.', price: 1200, unit: 'kg', image: 'https://placehold.co/600x400/facc15/000000?text=Maize+Seeds', userId: null, category: 'High-Quality Seeds' },
                     { id: 's2', title: 'Basmati Rice Seeds', description: 'Premium quality Basmati seeds for aromatic rice.', price: 150, unit: 'kg', image: 'https://placehold.co/600x400/e5e7eb/000000?text=Rice+Seeds', userId: shopkeeperId, category: 'High-Quality Seeds' },
                     { id: 's3', title: 'Cotton Seeds (BT)', description: 'Genetically modified cotton seeds for pest resistance.', price: 950, unit: 'packet', image: 'https://placehold.co/600x400/f9fafb/000000?text=Cotton+Seeds', userId: null, category: 'High-Quality Seeds' },
                ],
                "Farming Equipment": [
                    { id: 'e1', title: 'Power Sprayer', description: 'Efficient power sprayer for pesticides and fertilizers.', price: 4500, unit: 'piece', image: 'https://placehold.co/600x400/3b82f6/ffffff?text=Sprayer', userId: shopkeeperId, category: 'Farming Equipment' },
                    { id: 'e2', title: 'Modern Plough', description: 'Advanced plough for effective soil preparation.', price: 15000, unit: 'piece', image: 'https://placehold.co/600x400/9ca3af/ffffff?text=Plough', userId: null, category: 'Farming Equipment' },
                    { id: 'e3', title: 'Drip Irrigation Kit', description: 'Water-saving drip irrigation system for 1-acre farm.', price: 25000, unit: 'kit', image: 'https://placehold.co/600x400/60a5fa/ffffff?text=Drip+Kit', userId: null, category: 'Farming Equipment' },
                ]
            };
            setProducts(mockData);
        }
        setLoading(false);
    }, []);

    // Save products to localStorage whenever they change
    useEffect(() => {
        // We don't want to save the initial empty state before data is loaded
        if (!loading && Object.keys(products).length > 0) {
            localStorage.setItem('agroscopeProducts', JSON.stringify(products));
        }
    }, [products, loading]);

    const handleBuyNow = (item) => { setSelectedItem(item); setShowPurchaseModal(true); };
    const handleConfirmPurchase = (details) => { setTransactionDetails(details); setShowPurchaseModal(false); setShowSuccessModal(true); };
    const closeSuccessModal = () => { setShowSuccessModal(false); setTransactionDetails(null); };

    const handleSaveProduct = (productData) => {
        setProducts(prevProducts => {
            const updatedProducts = { ...prevProducts };
            const newCategory = productData.category;
            const oldCategory = editingItem ? editingItem.category : null;
    
            if (editingItem && oldCategory !== newCategory) {
                updatedProducts[oldCategory] = updatedProducts[oldCategory].filter(p => p.id !== editingItem.id);
            }
    
            if (!updatedProducts[newCategory]) {
                updatedProducts[newCategory] = [];
            }
    
            if (editingItem) {
                const itemIndex = updatedProducts[newCategory]?.findIndex(p => p.id === editingItem.id);
                if (itemIndex > -1) {
                    updatedProducts[newCategory][itemIndex] = { ...editingItem, ...productData };
                } else {
                    updatedProducts[newCategory].push({ ...editingItem, ...productData });
                }
            } else {
                const newItem = { ...productData, id: `prod_${Date.now()}`, userId: shopkeeperId, category: newCategory };
                updatedProducts[newCategory].push(newItem);
            }
            return updatedProducts;
        });
    
        setShowProductModal(false);
        setEditingItem(null);
    };

    const handleDeleteProduct = (itemToDelete) => {
        if (window.confirm(`Are you sure you want to delete "${itemToDelete.title}"?`)) {
            setProducts(prevProducts => {
                const updatedProducts = { ...prevProducts };
                const category = itemToDelete.category;
                if (updatedProducts[category]) {
                    updatedProducts[category] = updatedProducts[category].filter(p => p.id !== itemToDelete.id);
                }
                return updatedProducts;
            });
        }
    };

    if (loading) return <div className="text-center p-8">Loading Marketplace...</div>;

    const allMyProducts = Object.values(products).flat().filter(p => p.userId === shopkeeperId);

    return (
        <div className="space-y-8">
            {showPurchaseModal && <PurchaseModal item={selectedItem} onClose={() => setShowPurchaseModal(false)} onConfirmPurchase={handleConfirmPurchase} />}
            {showSuccessModal && <SuccessModal details={transactionDetails} onClose={closeSuccessModal} />}
            {showProductModal && <ProductFormModal item={editingItem} onClose={() => { setShowProductModal(false); setEditingItem(null); }} onSave={handleSaveProduct} categories={Object.keys(products)} />}
            
            <div className="text-center">
                <h1 className="text-4xl font-extrabold text-gray-800">Agricultural Marketplace</h1>
                <p className="mt-2 text-lg text-gray-600">Your one-stop shop for quality farming supplies.</p>
            </div>

            <div className="flex justify-center items-center space-x-3 bg-gray-100 p-3 rounded-full max-w-sm mx-auto">
                <span className={`font-semibold ${!isShopkeeperMode ? 'text-green-700' : 'text-gray-500'}`}>Buyer View</span>
                <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" checked={isShopkeeperMode} onChange={() => setIsShopkeeperMode(!isShopkeeperMode)} className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-300 rounded-full peer peer-focus:ring-4 peer-focus:ring-green-300 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                </label>
                <span className={`font-semibold ${isShopkeeperMode ? 'text-green-700' : 'text-gray-500'}`}>Shopkeeper Mode</span>
            </div>

            {isShopkeeperMode ? (
                <div className="bg-white p-6 rounded-lg shadow-md animate-fade-in-up">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-2xl font-bold text-gray-800">My Product Listings</h2>
                        <button onClick={() => { setEditingItem(null); setShowProductModal(true); }} className="bg-green-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-700">+ Add Product</button>
                    </div>
                    {allMyProducts.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {allMyProducts.map(item => (
                                <div key={item.id} className="bg-gray-50 rounded-lg border p-4 flex flex-col">
                                    <img src={item.image} alt={item.title} className="w-full h-40 object-cover rounded-md"/>
                                    <div className="pt-4 flex flex-col flex-grow">
                                        <h3 className="font-bold text-lg">{item.title}</h3>
                                        <p className="text-sm text-gray-600 mt-1 flex-grow">{item.description}</p>
                                        <p className="text-green-600 font-bold text-lg mt-2">₹{item.price.toLocaleString('en-IN')} / {item.unit}</p>
                                        <div className="mt-4 flex space-x-2">
                                            <button onClick={() => { setEditingItem(item); setShowProductModal(true); }} className="w-full flex items-center justify-center bg-blue-500 text-white text-sm py-2 px-3 rounded-lg hover:bg-blue-600"><EditIcon /> Edit</button>
                                            <button onClick={() => handleDeleteProduct(item)} className="w-full flex items-center justify-center bg-red-500 text-white text-sm py-2 px-3 rounded-lg hover:bg-red-600"><DeleteIcon /> Delete</button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-10 border-2 border-dashed rounded-lg">
                            <p className="text-gray-500">You haven't listed any products yet.</p>
                            <button onClick={() => { setEditingItem(null); setShowProductModal(true); }} className="mt-4 bg-green-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-700">+ Add Your First Product</button>
                        </div>
                    )}
                </div>
            ) : (
                Object.entries(products).map(([category, items]) => (
                    items.length > 0 && <div key={category} className="animate-fade-in-up">
                        <h2 className="text-2xl font-bold mb-4 text-green-800 border-b-2 border-green-200 pb-2">{category}</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {items.map(item => (
                                <div key={item.id} className="bg-white rounded-lg shadow-md overflow-hidden transition-transform hover:scale-105 duration-300 flex flex-col">
                                    <img src={item.image} alt={item.title} className="w-full h-48 object-cover"/>
                                    <div className="p-4 flex flex-col flex-grow">
                                        <h3 className="font-bold text-lg text-gray-800">{item.title}</h3>
                                        <p className="text-sm text-gray-600 mt-1 flex-grow">{item.description}</p>
                                        <div className="mt-4 flex justify-between items-center">
                                            <p className="text-green-600 font-extrabold text-xl">₹{item.price.toLocaleString('en-IN')}<span className="text-sm font-medium text-gray-500"> / {item.unit}</span></p>
                                            <button onClick={() => handleBuyNow(item)} className="bg-green-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-700 transition-colors">Buy Now</button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))
            )}
        </div>
    );
};

export default Marketplace;
