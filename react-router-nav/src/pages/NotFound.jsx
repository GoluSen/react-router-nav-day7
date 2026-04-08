import { useNavigate, Link, useLocation } from 'react-router-dom'
import './NotFound.css'

export default function NotFound() {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <div className="notfound-wrapper">
      <div className="notfound-content fade-up">
        <div className="error-code">404</div>
        <h2>Page not found</h2>
        <p className="notfound-desc">
          The route <code>{location.pathname}</code> doesn't match any defined routes.
          This is the catch-all <code>path="*"</code> route.
        </p>

        <div className="notfound-actions">
          <button className="btn btn-primary" onClick={() => navigate('/')}>
            Go Home
          </button>
          <button className="btn btn-outline" onClick={() => navigate(-1)}>
            ← Go Back
          </button>
        </div>

        <div className="quick-links">
          <p>Or jump to:</p>
          <div className="link-chips">
            <Link to="/products" className="chip">Products</Link>
            <Link to="/about" className="chip">About</Link>
            <Link to="/contact" className="chip">Contact</Link>
            <Link to="/dashboard" className="chip">Dashboard</Link>
          </div>
        </div>

        <div className="route-note">
          <code>{'<Route path="*" element={<NotFound />} />'}</code>
          <p>This Route with <code>path="*"</code> catches all unmatched URLs.</p>
        </div>
      </div>
    </div>
  )
}
