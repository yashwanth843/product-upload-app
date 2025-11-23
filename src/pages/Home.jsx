import { Link } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useState } from 'react';
import Toast from '../components/Toast';
import './Home.css';

const Home = () => {
  const { addToCart } = useCart();
  const [toast, setToast] = useState(null);
  const featuredProducts = products.slice(0, 4);

  const handleAddToCart = (product) => {
    addToCart(product);
    setToast('Item added to cart!');
  };

  return (
    <div className="home">
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
      
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Welcome to ShopHub</h1>
          <p className="hero-subtitle">
            Discover premium products with unbeatable quality and service
          </p>
          <Link to="/products" className="btn btn-accent hero-cta">
            Shop Now
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-section">
        <div className="container">
          <h2 className="section-title">Featured Products</h2>
          <div className="products-grid">
            {featuredProducts.map((product) => (
              <div key={product.id} className="product-card">
                <Link to={`/products/${product.id}`} className="product-link">
                  <div className="product-image-wrapper">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="product-image"
                    />
                  </div>
                  <div className="product-info">
                    <h3 className="product-name">{product.name}</h3>
                    <p className="product-category">{product.category}</p>
                    <div className="product-rating">
                      <span className="stars">
                        {'★'.repeat(Math.floor(product.rating))}
                        {'☆'.repeat(5 - Math.floor(product.rating))}
                      </span>
                      <span className="rating-text">
                        {product.rating} ({product.reviews})
                      </span>
                    </div>
                    <p className="product-price">${product.price.toFixed(2)}</p>
                  </div>
                </Link>
                <button
                  className="btn btn-primary product-add-btn"
                  onClick={() => handleAddToCart(product)}
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
          <div className="view-all">
            <Link to="/products" className="btn btn-outline">
              View All Products
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

