import React from 'react';
import ProductItem from './ProductItem';

const ProductList = ({ products, loading, onDeleteProduct }) => {
  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Загружаем крутые товары...</p>
      </div>
    );
  }

  return (
    <div className="product-list-container">
      <div className="products-header">
        <h2>Наша коллекция</h2>
        <p>Найдено {products.length} товаров</p>
      </div>
      
      <div className="product-list">
        {products.map(product => (
          <ProductItem
            key={product.id}
            product={product}
            onDelete={onDeleteProduct}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductList;