import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

// 1. Create the context
const ProductContext = createContext();

const BASE_URL = "https://dummyjson.com/products";
// Paste this ABOVE your ProductProvider component
const mockProducts = Array.from({ length: 30 }, (_, i) => ({
  id: i + 1,
  title: `Product ${i + 1}`,
  price: Math.floor(Math.random() * 900) + 100,
  description: "This is a sample product description for demonstration purposes.",
  category: ["smartphones", "laptops", "fragrances", "skincare"][i % 4],
  brand: ["Apple", "Samsung", "Nike", "Sony"][i % 4],
  stock: Math.floor(Math.random() * 100) + 1,
  discountPercentage: Math.floor(Math.random() * 20) + 1,
  rating: (Math.random() * 2 + 3).toFixed(1),
  thumbnail: `https://picsum.photos/seed/${i + 1}/300/200`,
  images: [
    `https://picsum.photos/seed/${i + 1}/400/300`,
    `https://picsum.photos/seed/${i + 10}/400/300`,
    `https://picsum.photos/seed/${i + 20}/400/300`,
  ],
}));

// 2. Create the Provider component
export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  // Fetch all products
 const fetchProducts = async () => {
  setLoading(true);
  try {
    const res = await axios.get(`${BASE_URL}?limit=100`);
    setProducts(res.data.products);
  } catch (err) {
    console.log("API blocked, using mock data...");
    setProducts(mockProducts); // ✅ Use mock data if API fails
  } finally {
    setLoading(false);
  }
};
  // Add a product
  const addProduct = async (productData) => {
  try {
    const res = await axios.post(`${BASE_URL}/add`, productData);
    setProducts((prev) => [res.data, ...prev]);
  } catch (err) {
    // API blocked — add locally
    const newProduct = {
      ...productData,
      id: Date.now(),
      thumbnail: `https://picsum.photos/seed/${Date.now()}/300/200`,
      images: [`https://picsum.photos/seed/${Date.now()}/400/300`],
      rating: 4.0,
    };
    setProducts((prev) => [newProduct, ...prev]);
  }
};
  // Update a product
  const updateProduct = async (id, productData) => {
  try {
    const res = await axios.put(`${BASE_URL}/${id}`, productData);
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? res.data : p))
    );
  } catch (err) {
    // API blocked — update locally
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, ...productData } : p
      )
    );
  }
};
  // Delete a product
  const deleteProduct = async (id) => {
  try {
    await axios.delete(`${BASE_URL}/${id}`);
    setProducts((prev) => prev.filter((p) => p.id !== id));
  } catch (err) {
    // API blocked — delete locally
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }
};

  // Filter products by search term
  const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Fetch products when app loads
  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <ProductContext.Provider
      value={{
        products: filteredProducts,
        loading,
        error,
        searchTerm,
        setSearchTerm,
        addProduct,
        updateProduct,
        deleteProduct,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

// 3. Custom hook to use context easily
export const useProducts = () => useContext(ProductContext);