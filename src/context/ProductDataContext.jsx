import { createContext, useContext, useState, useEffect } from 'react';

const ProductDataContext = createContext();

export const useProductData = () => useContext(ProductDataContext);

export const ProductDataProvider = ({ children }) => {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    Promise.all([
      fetch('https://asian-traders-backend.onrender.com/category').then(res => res.json()),
      fetch('https://asian-traders-backend.onrender.com/product').then(res => res.json())
    ])
      .then(([catData, prodData]) => {
        if (catData.success && prodData.success) {
          setCategories([{ _id: 'all', name: 'All' }, ...catData.data]);
          setProducts(prodData.data);
        } else {
          setError('Failed to load categories or products.');
        }
      })
      .catch(() => setError('Failed to load data from server.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <ProductDataContext.Provider value={{ categories, products, loading, error }}>
      {children}
    </ProductDataContext.Provider>
  );
}; 