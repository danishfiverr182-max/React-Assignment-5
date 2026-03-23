// ============================================================
//  FILE: src/App.jsx
//  Assignment #5 – Main Entry Point
// ============================================================

import Counter from "./components/Counter";
import ProductLike from "./components/ProductLike";
import "./styles/App.css";

// Task 5: Array of 3 products – each gets its own state via ProductLike
const products = [
  {
    id: 1,
    name: "Laptop Pro",
    category: "Electronics",
    image: "https://images.pexels.com/photos/6612382/pexels-photo-6612382.jpeg",
    description: "High-performance laptop for professionals",
  },
  {
    id: 2,
    name: "Smartphone X",
    category: "Mobile",
    image: "https://images.pexels.com/photos/5083212/pexels-photo-5083212.jpeg",
    description: "Next-gen smartphone with stunning display",
  },
  {
    id: 3,
    name: "Wireless Headphones",
    category: "Audio",
    image: "https://images.pexels.com/photos/3756775/pexels-photo-3756775.jpeg",
    description: "Premium sound quality, noise-cancelling",
  },
];

export default function App() {
  return (
    <div className="app-wrapper">
      {/* Facebook-style Top Navigation */}
      <nav className="fb-navbar">
        <div className="fb-navbar-left">
          <div className="fb-logo">F</div>
          <div className="fb-search-bar">
            <span className="search-icon">🔍</span>
            <input type="text" placeholder="Search FaceLook" readOnly />
          </div>
        </div>
        <div className="fb-navbar-center">
          <button className="nav-tab active">🏠</button>
          <button className="nav-tab">👥</button>
          <button className="nav-tab">📺</button>
          <button className="nav-tab">🛍️</button>
        </div>
        <div className="fb-navbar-right">
          <button className="fb-profile-btn">
            <span>👤</span> Danish Khan
          </button>
        </div>
      </nav>

      <div className="fb-feed-layout">
        {/* Left Sidebar */}
        <aside className="fb-sidebar-left">
          <div className="sidebar-item active"><span>🏠</span> Home</div>
          <div className="sidebar-item"><span>👤</span> Profile</div>
          <div className="sidebar-item"><span>👥</span> Friends</div>
          <div className="sidebar-item"><span>📺</span> Watch</div>
          <div className="sidebar-item"><span>🛍️</span> Marketplace</div>
          <hr className="sidebar-divider" />
          <p className="sidebar-label">Your Shortcuts</p>
          <div className="sidebar-item"><span>📌</span> React Assignment #5</div>
        </aside>

        {/* Main Feed */}
        <main className="fb-feed-main">
          <div className="section-header-card">
            <div className="section-header-icon">⚛️</div>
            <div>
              <h2 className="section-title">React Assignment #5</h2>
              <p className="section-subtitle">useState – Interactive Counter & Product Likes</p>
            </div>
          </div>

          {/* Counter Section – Tasks 1, 2, 3, 6 */}
          <div className="feed-section-label">
            <span className="label-badge">Task 1–3 & 6</span>
            <span className="label-text">Counter Component</span>
          </div>
          <Counter />

          {/* Product Likes Section – Tasks 4, 5 */}
          <div className="feed-section-label" style={{ marginTop: "20px" }}>
            <span className="label-badge">Task 4–5</span>
            <span className="label-text">Product Like System</span>
          </div>
          <div className="products-grid">
            {products.map((product) => (
              <ProductLike key={product.id} product={product} />
            ))}
          </div>
        </main>

        {/* Right Sidebar */}
        <aside className="fb-sidebar-right">
          <p className="sidebar-label">Concepts Used</p>
          {[
            { icon: "🪝", label: "useState Hook" },
            { icon: "🔄", label: "Functional Updates" },
            { icon: "🖱️", label: "onClick Events" },
            { icon: "📦", label: "Component State" },
            { icon: "🛡️", label: "Negative Guard" },
          ].map((c) => (
            <div className="concept-pill" key={c.label}>
              <span>{c.icon}</span>
              <span>{c.label}</span>
            </div>
          ))}
          <hr className="sidebar-divider" />
          <p className="sidebar-label">Assignment Info</p>
          <div className="info-card">
            <p>📘 React Assignment #5</p>
            <p>🎯 useState Hook</p>
            <p>⚙️ Functional Updates</p>
          </div>
        </aside>
      </div>
      <div className="footer" >
        <h3>Add friends to see more</h3>
        <button>Find friends</button>
      </div>
    </div>
  );
}
