import { useParams, useNavigate, Link } from 'react-router-dom'
import { products } from '../data/products'
import './ProductDetail.css'

export default function ProductDetail() {
  // useParams — reads :id from URL /products/:id
  const { id } = useParams()
  const navigate = useNavigate()

  const product = products.find(p => p.id === parseInt(id))

  // If product not found with this id, show error
  if (!product) {
    return (
      <div className="page" style={{ textAlign: 'center', paddingTop: '100px' }}>
        <div style={{ fontSize: 64, marginBottom: 16 }}>🔍</div>
        <h2>Product not found</h2>
        <p style={{ color: 'var(--text-muted)', margin: '12px 0 28px' }}>
          No product exists with id <code style={{ color: 'var(--accent)' }}>{id}</code>
        </p>
        <Link to="/products" className="btn btn-primary">← Back to Products</Link>
      </div>
    )
  }

  const stockBadge = (stock) => {
    if (stock === 'In Stock') return 'badge-green'
    if (stock === 'Low Stock') return 'badge-purple'
    return 'badge-red'
  }

  return (
    <div className="page detail-page">
      {/* Breadcrumb */}
      <div className="breadcrumb fade-up">
        <Link to="/products">Products</Link>
        <span>›</span>
        <span>{product.name}</span>
      </div>

      <div className="detail-layout fade-up delay-1">
        <div className="detail-visual">
          <div className="detail-emoji">{product.image}</div>
          <div className="detail-meta-grid">
            <div className="meta-item">
              <span className="meta-label">Category</span>
              <span className="meta-val">{product.category}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Rating</span>
              <span className="meta-val">⭐ {product.rating} / 5</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Stock</span>
              <span className={`badge ${stockBadge(product.stock)}`}>{product.stock}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Product ID</span>
              <span className="meta-val" style={{ color: 'var(--accent)', fontFamily: 'monospace' }}>#{id}</span>
            </div>
          </div>
        </div>

        <div className="detail-content">
          <h1>{product.name}</h1>
          <div className="detail-price">${product.price}</div>
          <p className="detail-desc">{product.description}</p>

          <div className="features-section">
            <h3>Key Features</h3>
            <ul className="feature-list">
              {product.features.map((f, i) => (
                <li key={i}>
                  <span className="feature-dot">◆</span>
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div className="detail-actions">
            <button className="btn btn-primary" style={{ flex: 1 }}>
              Add to Cart
            </button>
            {/* useNavigate(-1) to go back */}
            <button className="btn btn-outline" onClick={() => navigate(-1)}>
              ← Back
            </button>
          </div>

          {/* Navigate between products */}
          <div className="product-nav">
            {product.id > 1 && (
              <button className="btn btn-outline" onClick={() => navigate(`/products/${product.id - 1}`)}>
                ‹ Prev Product
              </button>
            )}
            {product.id < products.length && (
              <button className="btn btn-outline" onClick={() => navigate(`/products/${product.id + 1}`)}>
                Next Product ›
              </button>
            )}
          </div>
        </div>
      </div>

      {/* useParams info box */}
      <div className="params-box fade-up delay-2">
        <span style={{ color: 'var(--accent)', fontWeight: 600 }}>🔗 Dynamic Route Demo</span>
        <p>
          Current URL: <code>/products/<strong>{id}</strong></code> — the{' '}
          <code>useParams()</code> hook extracted <code>id = "{id}"</code> from the URL,
          which was used to fetch this product's data.
        </p>
      </div>
    </div>
  )
}
