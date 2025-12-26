import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Stars from './Stars';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await fetch(`https://dummyjson.com/products/${id}`);
      const data = await response.json();
      

      let reviews = data.reviews;
      if (reviews && !Array.isArray(reviews)) {
        reviews = Object.values(reviews);
      }
      
      setProduct({
        ...data,
        reviews: reviews || []
      });
      setLoading(false);
    } catch (error) {
      console.error('Error fetching product:', error);
      setLoading(false);
    }
  };

  const handleBack = () => {
    navigate(-1);
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Загружаем информацию о товаре...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Товар не найден</h2>
        <button onClick={() => navigate('/')} className="back-button">
          Вернуться на главную
        </button>
      </div>
    );
  }

 
  const renderReviewsCount = () => {
    if (!product.reviews) return '(0 отзывов)';
    
    if (Array.isArray(product.reviews)) {
      return `(${product.reviews.length} отзывов)`;
    }
    
    if (typeof product.reviews === 'object') {
      const count = Object.keys(product.reviews).length;
      return `(${count} отзывов)`;
    }
    
    return '(0 отзывов)';
  };

  return (
    <div className="product-detail">
      <button onClick={handleBack} className="back-button">
        ← Назад
      </button>
      
      <div className="product-detail-content">
        {/* картинки */}
        <div className="product-gallery">
          <div className="main-image">
            <img 
              src={product.images?.[selectedImage] || product.thumbnail} 
              alt={product.title}
            />
          </div>
          <div className="image-thumbnails">
            {(product.images || [product.thumbnail]).map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`${product.title} ${index + 1}`}
                className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                onClick={() => setSelectedImage(index)}
              />
            ))}
          </div>
        </div>

        {/* инфа о товаре */}
        <div className="product-info-detail">
          <h1 className="product-title-detail">{product.title}</h1>
          <p className="product-category-detail">{product.category}</p>
          
          <div className="rating-section-detail">
            <Stars rating={product.rating} />
            <span className="reviews-count">{renderReviewsCount()}</span>
          </div>

          <div className="price-section-detail">
            <span className="price-detail">${product.price}</span>
            {product.discountPercentage > 0 && (
              <div className="discount-info">
                <span className="original-price">
                  ${(product.price / (1 - product.discountPercentage / 100)).toFixed(2)}
                </span>
                <span className="discount-badge">-{product.discountPercentage}%</span>
              </div>
            )}
          </div>

          <div className="stock-info">
            <span className={`stock-status ${product.stock > 0 ? 'in-stock' : 'out-of-stock'}`}>
              {product.stock > 0 ? `В наличии: ${product.stock} шт.` : 'Нет в наличии'}
            </span>
            <span className="brand">Бренд: {product.brand || 'Не указан'}</span>
          </div>

          <div className="product-description-detail">
            <h3>Описание</h3>
            <p>{product.description}</p>
          </div>

          <div className="product-specs">
            <h3>Характеристики</h3>
            <div className="specs-grid">
              <div className="spec-item">
                <span className="spec-label">Категория:</span>
                <span className="spec-value">{product.category}</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Бренд:</span>
                <span className="spec-value">{product.brand || 'Не указан'}</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Рейтинг:</span>
                <span className="spec-value">{product.rating}/5</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">На складе:</span>
                <span className="spec-value">{product.stock} шт.</span>
              </div>
            </div>
          </div>

          {/* {отзывы} */}
          {product.reviews && Array.isArray(product.reviews) && product.reviews.length > 0 && (
            <div className="reviews-section">
              <h3>Отзывы</h3>
              <div className="reviews-list">
                {product.reviews.map((review, index) => (
                  <div key={index} className="review-item">
                    <div className="review-header">
                      <Stars rating={review.rating} />
                      <span className="reviewer-name">{review.reviewerName || 'Аноним'}</span>
                    </div>
                    <p className="review-comment">{review.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;