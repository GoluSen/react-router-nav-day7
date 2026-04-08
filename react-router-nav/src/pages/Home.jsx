import { useNavigate, Link } from 'react-router-dom'
import './Home.css'

const features = [
  { icon: '🚀', title: 'React Router v6', desc: 'BrowserRouter, Routes, Route — the modern way to navigate.' },
  { icon: '🔗', title: 'Dynamic Routes', desc: 'URL params with :id and useParams hook for data-driven pages.' },
  { icon: '🔒', title: 'Protected Routes', desc: 'Auth-gated routes with ProtectedRoute wrapper pattern.' },
  { icon: '⚡', title: 'Programmatic Nav', desc: 'useNavigate for event-driven navigation without Link tags.' },
]

export default function Home() {
  const navigate = useNavigate()

  // Programmatic navigation example
  const goToProducts = () => navigate('/products')

  return (
    <div className="page home-page">
      <div className="hero fade-up">
        <span className="tag">React Router v6 Demo</span>
        <h1>Navigate the<br /><span className="gradient-text">modern web</span></h1>
        <p className="hero-sub">
          A fully-wired multi-page React app demonstrating routing patterns — dynamic routes, protected routes, programmatic navigation and more.
        </p>
        <div className="hero-btns">
          {/* Programmatic navigation */}
          <button className="btn btn-primary" onClick={goToProducts}>
            Browse Products →
          </button>
          {/* Link-based navigation */}
          <Link to="/about" className="btn btn-outline">
            Learn More
          </Link>
        </div>
      </div>

      <div className="features-grid">
        {features.map((f, i) => (
          <div key={i} className={`card feature-card fade-up delay-${i + 1}`}>
            <div className="feature-icon">{f.icon}</div>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>

      <div className="cta-strip fade-up">
        <div>
          <h3>Try the protected route</h3>
          <p>Login to unlock the Dashboard — see how route guards work.</p>
        </div>
        <Link to="/login" className="btn btn-primary">Go to Login →</Link>
      </div>
    </div>
  )
}
