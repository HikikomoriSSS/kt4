    import { Link } from 'react-router-dom';
import Stars from './Stars';

const ProductItem = ({ product, onDelete }) => {
  const handleDoubleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onDelete(product.id);
  };

  return (
    <div className="product-card-wrapper">
      <div className="product-card" onDoubleClick={handleDoubleClick}>
        <Link to={`/product/${product.id}`} className="product-link">
          <div className="product-image-container">
            <img 
              src={product.thumbnail} 
              alt={product.title}
              className="product-image"
            />
            <div className="product-overlay">
              <span className="view-details">Подробнее</span>
            </div>
          </div>
        </Link>
        
        <div className="product-info">
          <h3 className="product-title">{product.title}</h3>
          <p className="product-category">{product.category}</p>
          
          <div className="product-meta">
            <div className="price-section">
              <span className="price">${product.price}</span>
              {product.discountPercentage > 0 && (
                <span className="discount">-{product.discountPercentage}%</span>
              )}
            </div>
            
            <div className="rating-section">
              <Stars rating={product.rating} />
            </div>
          </div>
          
          <p className="product-description">{product.description}</p>
        </div>
      </div>
    </div>
  );
};

export default ProductItem;