import React, { useState } from 'react';

const Filters = ({ categories, filters, onChange }) => {
  const [localSearch, setLocalSearch] = useState(filters.search || '');

  const handleCategoryChange = (e) => {
    onChange({ category: e.target.value });
  };

  const handleMinPriceChange = (e) => {
    onChange({ minPrice: e.target.value });
  };

  const handleMaxPriceChange = (e) => {
    onChange({ maxPrice: e.target.value });
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    onChange({ search: localSearch });
  };

  const handleClear = () => {
    setLocalSearch('');
    onChange({
      category: 'all',
      minPrice: '',
      maxPrice: '',
      search: ''
    });
  };

  return (
    <div className="filters-bar">
      <div className="filters-left">
        <div className="filter-group">
          <label>Category</label>
          <select value={filters.category} onChange={handleCategoryChange}>
            <option value="all">All</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group price-group">
          <label>Price</label>
          <div className="price-inputs">
            <input
              type="number"
              placeholder="Min"
              value={filters.minPrice}
              onChange={handleMinPriceChange}
            />
            <span>-</span>
            <input
              type="number"
              placeholder="Max"
              value={filters.maxPrice}
              onChange={handleMaxPriceChange}
            />
          </div>
        </div>
      </div>

      <div className="filters-right">
        <form onSubmit={handleSearchSubmit} className="search-form">
          <input
            type="text"
            placeholder="Search products..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>
        <button className="clear-btn" onClick={handleClear}>
          Clear
        </button>
      </div>
    </div>
  );
};

export default Filters;
