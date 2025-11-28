import React from 'react';

const ProductCard = ({ product }) => {
  const { name, description, price, category, imageUrl, inStock } = product;

  return (
    <div className="product-card">
      <div className="product-image-wrapper">
        <img src={imageUrl} alt={name} className="product-image" />
        {!inStock && <span className="badge badge-out">Out of stock</span>}
      </div>
      <div className="product-body">
        <div className="product-category">{category}</div>
        <h3 className="product-title">{name}</h3>
        <p className="product-description">
          {description?.length > 80
            ? description.slice(0, 80) + '...'
            : description}
        </p>
        <div className="product-footer">
          <span className="product-price">₹{price}</span>
          <button className="btn-primary" disabled={!inStock}>
            {inStock ? 'Add to Cart' : 'Unavailable'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
