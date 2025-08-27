import React, { useState, useEffect } from 'react';
const App = () => {
  const [currentView, setCurrentView] = useState('list'); 
  const [selectedProductId, setSelectedProductId] = useState(null);

  
  const navigateToDetail = (productId) => {
    setSelectedProductId(productId);
    setCurrentView('detail');
  };


  const navigateToList = () => {
    setCurrentView('list');
    setSelectedProductId(null);
  };

  return (
    <div className="app">
      <header className="header">
        <h1>Online Store</h1>
        {currentView === 'detail' && (
          <button className="home-link" onClick={navigateToList}>
            ← Back to Products
          </button>
        )}
      </header>
      
      
      {currentView === 'list' ? (
        <ProductList onProductClick={navigateToDetail} />
      ) : (
        <ProductDetail productId={selectedProductId} onBack={navigateToList} />
      )}
    </div>
  );
};
const ProductList = ({ onProductClick }) => {
  const [products, setProducts] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
      
        const response = await fetch('https://fakestoreapi.com/products');
        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }
        const data = await response.json();
        setProducts(data); 
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <div className="loading">Loading products...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <div className="product-list">
      <h2>Our Products ({products.length} items)</h2>
      <div className="products-grid">
        
        {products.map(product => (
          <ProductCard 
            key={product.id} 
            product={product} 
            onProductClick={onProductClick}
          />
        ))}
      </div>
    </div>
  );
};


const ProductCard = ({ product, onProductClick }) => {
  const handleCardClick = () => {
    
    onProductClick(product.id);
  };

  return (
    <div className="product-card" onClick={handleCardClick}>
      <div className="product-image-container">
        <img 
          src={product.image} 
          alt={product.title}
          className="product-image"
        />
      </div>
      <div className="product-info">
        <h3 className="product-title">{product.title}</h3>
        <p className="product-price">${product.price}</p>
        <div className="product-category">{product.category}</div>
        <div className="product-rating">
          ⭐ {product.rating?.rate}/5 ({product.rating?.count})
        </div>
      </div>
    </div>
  );
};


const ProductDetail = ({ productId, onBack }) => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  
  useEffect(() => {
    const fetchProductDetail = async () => {
      try {
        setLoading(true);
        
        const response = await fetch(`https://fakestoreapi.com/products/${productId}`);
        if (!response.ok) {
          throw new Error('Failed to fetch product details');
        }
        const data = await response.json();
        setProduct(data); 
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (productId) {
      fetchProductDetail();
    }
  }, [productId]); 

  if (loading) return <div className="loading">Loading product details...</div>;
  if (error) return <div className="error">Error: {error}</div>;
  if (!product) return <div className="error">Product not found</div>;

  return (
    <div className="product-detail">
      <div className="detail-content">
        <div className="detail-image-container">
          <img 
            src={product.image} 
            alt={product.title}
            className="detail-image"
          />
        </div>
        <div className="detail-info">
          <h1 className="detail-title">{product.title}</h1>
          <p className="detail-category">
            <span className="category-label">Category:</span> {product.category}
          </p>
          <p className="detail-price">${product.price}</p>
          <div className="detail-rating">
            <span className="rating-stars">⭐⭐⭐⭐⭐</span>
            <span className="rating-text">
              {product.rating?.rate}/5.0 ({product.rating?.count} reviews)
            </span>
          </div>
          <div className="detail-description">
            <h3>Product Description:</h3>
            <p>{product.description}</p>
          </div>
          <div className="detail-actions">
            <button className="add-to-cart-btn">Add to Cart</button>
            <button className="buy-now-btn">Buy Now</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;

const styles = `
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  line-height: 1.6;
}

.app {
  min-height: 100vh;
  background-color: #f8f9fa;
}

.header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 1.5rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.header h1 {
  font-size: 1.8rem;
  font-weight: 600;
}

.home-link {
  color: white;
  background: rgba(255,255,255,0.2);
  border: none;
  padding: 0.6rem 1.2rem;
  border-radius: 25px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
}

.home-link:hover {
  background: rgba(255,255,255,0.3);
  transform: translateY(-1px);
}

.product-list {
  padding: 2rem;
  max-width: 1400px;
  margin: 0 auto;
}

.product-list h2 {
  color: #2c3e50;
  margin-bottom: 2rem;
  text-align: center;
  font-size: 2rem;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
}

.product-card {
  background: white;
  border-radius: 16px;
  padding: 1.5rem;
  box-shadow: 0 8px 25px rgba(0,0,0,0.08);
  cursor: pointer;
  transition: all 0.3s ease;
  border: 1px solid rgba(0,0,0,0.05);
  position: relative;
  overflow: hidden;
}

.product-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #667eea, #764ba2);
  transform: scaleX(0);
  transition: transform 0.3s ease;
}

.product-card:hover::before {
  transform: scaleX(1);
}

.product-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 15px 35px rgba(0,0,0,0.15);
}

.product-image-container {
  height: 220px;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 1.5rem;
  background: linear-gradient(145deg, #f8f9fa, #e9ecef);
  border-radius: 12px;
  padding: 1rem;
}

.product-image {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  border-radius: 8px;
}

.product-info {
  text-align: center;
}

.product-title {
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 0.8rem;
  height: 3.2rem;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  color: #2c3e50;
  line-height: 1.4;
}

.product-price {
  font-size: 1.4rem;
  font-weight: 700;
  color: #27ae60;
  margin-bottom: 0.5rem;
}

.product-category {
  background: linear-gradient(45deg, #667eea, #764ba2);
  color: white;
  padding: 0.3rem 0.8rem;
  border-radius: 15px;
  font-size: 0.8rem;
  display: inline-block;
  margin-bottom: 0.5rem;
  text-transform: capitalize;
}

.product-rating {
  font-size: 0.9rem;
  color: #7f8c8d;
}

.product-detail {
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.detail-content {
  background: white;
  border-radius: 20px;
  padding: 3rem;
  box-shadow: 0 10px 40px rgba(0,0,0,0.1);
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
}

.detail-image-container {
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(145deg, #f8f9fa, #e9ecef);
  border-radius: 16px;
  padding: 2rem;
  min-height: 400px;
}

.detail-image {
  max-width: 100%;
  max-height: 400px;
  object-fit: contain;
  border-radius: 12px;
}

.detail-info {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.detail-title {
  font-size: 1.8rem;
  margin-bottom: 1rem;
  color: #2c3e50;
  font-weight: 700;
  line-height: 1.3;
}

.detail-category {
  margin-bottom: 1rem;
}

.category-label {
  font-weight: 600;
  color: #7f8c8d;
}

.detail-price {
  font-size: 2rem;
  font-weight: 800;
  color: #27ae60;
  margin-bottom: 1rem;
}

.detail-rating {
  margin-bottom: 2rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.rating-stars {
  color: #f39c12;
}

.rating-text {
  color: #7f8c8d;
  font-size: 0.9rem;
}

.detail-description {
  margin-bottom: 2rem;
}

.detail-description h3 {
  margin-bottom: 1rem;
  color: #2c3e50;
  font-size: 1.2rem;
}

.detail-description p {
  color: #34495e;
  line-height: 1.6;
  text-align: justify;
}

.detail-actions {
  display: flex;
  gap: 1rem;
  margin-top: auto;
}

.add-to-cart-btn, .buy-now-btn {
  padding: 1rem 2rem;
  border: none;
  border-radius: 25px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  flex: 1;
}

.add-to-cart-btn {
  background: linear-gradient(45deg, #667eea, #764ba2);
  color: white;
}

.buy-now-btn {
  background: linear-gradient(45deg, #27ae60, #2ecc71);
  color: white;
}

.add-to-cart-btn:hover, .buy-now-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(0,0,0,0.2);
}

.loading, .error {
  text-align: center;
  padding: 3rem;
  font-size: 1.2rem;
  min-height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.loading {
  color: #667eea;
}

.error {
  color: #e74c3c;
}

@media (max-width: 768px) {
  .header {
    padding: 1rem;
    flex-direction: column;
    gap: 1rem;
  }
  
  .products-grid {
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 1.5rem;
    padding: 0 1rem;
  }
  
  .detail-content {
    grid-template-columns: 1fr;
    padding: 2rem;
    gap: 2rem;
    text-align: center;
  }
  
  .product-detail {
    padding: 1rem;
  }
  
  .detail-actions {
    flex-direction: column;
  }
  
  .detail-title {
    font-size: 1.5rem;
  }
  
  .detail-price {
    font-size: 1.6rem;
  }
}

@media (max-width: 480px) {
  .products-grid {
    grid-template-columns: 1fr;
  }
  
  .product-card {
    padding: 1rem;
  }
  
  .product-image-container {
    height: 180px;
  }
}
`;
const styleSheet = document.createElement("style");
styleSheet.innerText = styles;
document.head.appendChild(styleSheet);