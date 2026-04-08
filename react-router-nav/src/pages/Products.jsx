import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { products } from '../data/products'
import './Products.css'

const categories = ['All', 'Wearables', 'Displays', 'Peripherals', 'Audio', 'Security']

export default function Products() {
  const navigate = useNavigate()
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = activeCategory === 'All'
    ? products
    : products.filter(p => p.category === activeCategory)

  const stockBadge = (stock) => {
    if (stock === 'In Stock') return 'badge-green'
    if (stock === 'Low Stock') return 'badge-purple'
    return 'badge-red'
  }

  return (
    <div className="page">
      <div className="fade-up">
        <span className="tag">Product Catalog</span>
        <h1>Our Products</h1>
        <p style={{ color: 'var(--text-muted)', margin: '12px 0 32px' }}>
          Click any product to see its detail page — powered by dynamic routing with <code style={{ color: 'var(--accent)' }}>:id</code> param.
        </p>
      </div>

      {/* Category Filter */}
      <div className="cat-filter fade-up delay-1">
        {categories.map(cat => (
          <button
            key={cat}
            className={`cat-btn ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="products-grid">
        {filtered.map((product, i) => (
          <div
            key={product.id}
            className={`product-card card fade-up delay-${(i % 3) + 1}`}
            onClick={() => navigate(`/products/${product.id}`)}  // programmatic nav
          >
            <div className="product-emoji">{product.image}</div>
            <div className="product-info">
              <div className="product-meta">
                <span className="product-category">{product.category}</span>
                <span className={`badge ${stockBadge(product.stock)}`}>{product.stock}</span>
              </div>
              <h3 className="product-name">{product.name}</h3>
              <p className="product-desc">{product.description.slice(0, 80)}…</p>
              <div className="product-footer">
                <span className="product-price">${product.price}</span>
                <span className="product-rating">⭐ {product.rating}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-muted)' }}>
          No products in this category yet.
        </div>
      )}
    </div>
  )
}
