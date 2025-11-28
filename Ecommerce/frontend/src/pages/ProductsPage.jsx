import React, { useEffect, useState } from 'react';
import { fetchProducts, fetchCategories } from '../api';
import Filters from '../components/Filters';
import ProductCard from '../components/ProductCard';
import Pagination from '../components/Pagination';

const DEFAULT_LIMIT = 20;

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    totalPages: 1,
    total: 0
  });
  const [filters, setFilters] = useState({
    category: 'all',
    minPrice: '',
    maxPrice: '',
    search: ''
  });
  const [loading, setLoading] = useState(false);

  const loadCategories = async () => {
    try {
      const data = await fetchCategories();
      setCategories(data.categories || []);
    } catch (err) {
      console.error('Error loading categories', err);
    }
  };

  const loadProducts = async (page = 1) => {
    setLoading(true);
    try {
      const params = {
        page,
        limit: DEFAULT_LIMIT
      };

      if (filters.category && filters.category !== 'all') {
        params.category = filters.category;
      }
      if (filters.minPrice) params.minPrice = filters.minPrice;
      if (filters.maxPrice) params.maxPrice = filters.maxPrice;
      if (filters.search) params.search = filters.search;

      const data = await fetchProducts(params);
      setProducts(data.products || []);
      setPagination(data.pagination || { page: 1, totalPages: 1, total: 0 });
    } catch (err) {
      console.error('Error loading products', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  // Reload when filters change
  useEffect(() => {
    loadProducts(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters]);

  const handlePageChange = (page) => {
    loadProducts(page);
  };

  const handleFilterChange = (updatedFilters) => {
    setFilters((prev) => ({
      ...prev,
      ...updatedFilters
    }));
  };

  return (
    <div className="page-container">
      <Filters
        categories={categories}
        filters={filters}
        onChange={handleFilterChange}
      />

      {loading ? (
        <div className="loader">Loading products...</div>
      ) : (
        <>
          <div className="products-grid">
            {products.length === 0 && (
              <div className="no-results">
                No products found. Try changing filters.
              </div>
            )}
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>

          {products.length > 0 && (
            <Pagination
              page={pagination.page}
              totalPages={pagination.totalPages}
              onPageChange={handlePageChange}
            />
          )}
        </>
      )}
    </div>
  );
};

export default ProductsPage;
