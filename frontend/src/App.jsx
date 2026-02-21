import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cart, setCart] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  // Modal states
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [checkoutData, setCheckoutData] = useState({ name: '', phone: '', address: '' });
  const [brokenImages, setBrokenImages] = useState(new Set());

  const handleImageError = (productId) => {
    setBrokenImages(prev => new Set(prev).add(productId));
  };

  useEffect(() => {
    fetch('http://localhost:5000/api/products')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch data');
        return res.json();
      })
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching products:', err);
        setError('Failed to load products. Please try again later.');
        setLoading(false);
      });
  }, []);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const handleShopNow = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setIsCheckoutOpen(false);
    setOrderPlaced(true);
    setCart([]);
    setCheckoutData({ name: '', phone: '', address: '' });

    setTimeout(() => {
      setOrderPlaced(false);
    }, 3000);
  };

  const cartTotal = cart.reduce((total, item) => total + item.price, 0);

  const filteredProducts = products.filter(product =>
    !brokenImages.has(product._id || product.id) &&
    product.image && product.image.trim() !== '' &&
    (product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="app-container">
      <header className="header">
        <div className="logo">Aura.</div>

        <div className="search-container">
          <input
            type="text"
            placeholder="Search premium products..."
            className="search-bar"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <nav className="nav-links">
          <button className="nav-btn profile-btn">Profile</button>
          <button className="nav-btn cart-btn" onClick={() => setIsCartOpen(true)}>
            Cart ({cart.length})
          </button>
        </nav>
      </header>

      <main className="main-content">
        <div className="hero">
          <h1>E-Commerce Platform</h1>
          <p>Discover our exclusive collection of premium lifestyle essentials designed to elevate your everyday experience.</p>
        </div>

        {loading ? (
          <div className="loading-container">
            <div>
              <div className="spinner"></div>
              <span>Loading premium products...</span>
            </div>
          </div>
        ) : error ? (
          <div className="error-container">
            <p>{error}</p>
          </div>
        ) : (
          <div className="products-grid">
            {filteredProducts.map(product => (
              <article key={product._id || product.id} className="product-card">
                <div className="product-image-container">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="product-image"
                    loading="lazy"
                    onError={() => handleImageError(product._id || product.id)}
                  />
                </div>
                <div className="product-info">
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-description">{product.description}</p>
                  <div className="product-footer">
                    <span className="product-price">₹{product.price.toLocaleString('en-IN')}</span>
                    <button className="add-to-cart-btn" onClick={() => addToCart(product)}>Add to Cart</button>
                  </div>
                </div>
              </article>
            ))}

            {filteredProducts.length === 0 && (
              <div className="no-results">
                <h3>No products found matching "{searchQuery}"</h3>
              </div>
            )}
          </div>
        )}
      </main>

      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Aura E-Commerce. All rights reserved.</p>
      </footer>

      {/* Cart Modal */}
      {isCartOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Your Cart</h2>
              <button className="close-btn" onClick={() => setIsCartOpen(false)}>&times;</button>
            </div>
            <div className="cart-items">
              {cart.length === 0 ? (
                <p>Your cart is empty.</p>
              ) : (
                cart.map((item, index) => (
                  <div key={index} className="cart-item">
                    <img src={item.image} alt={item.name} />
                    <div className="cart-item-details">
                      <h4>{item.name}</h4>
                      <p>₹{item.price.toLocaleString('en-IN')}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
            {cart.length > 0 && (
              <div className="cart-footer">
                <h3>Total: ₹{cartTotal.toLocaleString('en-IN')}</h3>
                <button className="shop-now-btn" onClick={handleShopNow}>Shop Now</button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Checkout Modal */}
      {isCheckoutOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Checkout</h2>
              <button className="close-btn" onClick={() => setIsCheckoutOpen(false)}>&times;</button>
            </div>
            <form onSubmit={handlePlaceOrder} className="checkout-form">
              <div className="form-group">
                <label>Full Name</label>
                <input
                  required
                  type="text"
                  value={checkoutData.name}
                  onChange={e => setCheckoutData({ ...checkoutData, name: e.target.value })}
                  placeholder="Enter your full name"
                />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input
                  required
                  type="tel"
                  value={checkoutData.phone}
                  onChange={e => setCheckoutData({ ...checkoutData, phone: e.target.value })}
                  placeholder="Enter your phone number"
                />
              </div>
              <div className="form-group">
                <label>Delivery Address</label>
                <textarea
                  required
                  value={checkoutData.address}
                  onChange={e => setCheckoutData({ ...checkoutData, address: e.target.value })}
                  placeholder="Enter your full delivery address"
                ></textarea>
              </div>
              <button type="submit" className="place-order-btn">Place Order (₹{cartTotal.toLocaleString('en-IN')})</button>
            </form>
          </div>
        </div>
      )}

      {/* Order Placed Success Popup */}
      {orderPlaced && (
        <div className="popup-overlay">
          <div className="success-popup">
            <div className="success-icon">✓</div>
            <h3>Order Placed Successfully!</h3>
            <p>Thank you for shopping with Aura. Your premium products are on their way!</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
