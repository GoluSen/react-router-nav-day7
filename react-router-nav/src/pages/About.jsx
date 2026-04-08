import { useNavigate } from 'react-router-dom'
import './About.css'

const concepts = [
  {
    term: 'BrowserRouter',
    color: 'purple',
    desc: 'Top-level wrapper that enables client-side routing using the HTML5 History API. Wrap your entire app in this.',
    code: '<BrowserRouter>\n  <App />\n</BrowserRouter>',
  },
  {
    term: 'Routes + Route',
    color: 'green',
    desc: 'Routes is the container that renders the first matching route. Route maps a URL path to a component.',
    code: '<Routes>\n  <Route path="/about" element={<About />} />\n</Routes>',
  },
  {
    term: 'Link & NavLink',
    color: 'pink',
    desc: 'Link replaces <a> tags. NavLink adds active class styling based on current URL — perfect for navbars.',
    code: '<NavLink to="/about"\n  className={({ isActive }) =>\n    isActive ? "active" : ""\n  }\n/>',
  },
  {
    term: 'useParams',
    color: 'purple',
    desc: 'Hook to read dynamic URL segments. If route is /products/:id, useParams returns { id: "3" }.',
    code: 'const { id } = useParams()\n// URL: /products/3  →  id = "3"',
  },
  {
    term: 'useNavigate',
    color: 'green',
    desc: 'Hook for programmatic navigation. Navigate on button clicks, form submits, or any event.',
    code: 'const navigate = useNavigate()\nnavigate("/products")     // push\nnavigate(-1)              // go back',
  },
  {
    term: 'Navigate Component',
    color: 'pink',
    desc: 'Renders a redirect. Used in protected routes to redirect unauthenticated users to login.',
    code: 'if (!user) {\n  return <Navigate to="/login" replace />\n}',
  },
]

export default function About() {
  const navigate = useNavigate()

  return (
    <div className="page about-page">
      <div className="fade-up">
        <span className="tag">React Router Concepts</span>
        <h1>How routing works</h1>
        <p className="about-intro">
          React Router v6 makes client-side routing declarative and intuitive. Here's every key concept used in this project.
        </p>
      </div>

      <div className="concepts-grid">
        {concepts.map((c, i) => (
          <div key={i} className={`concept-card fade-up delay-${(i % 4) + 1}`}>
            <div className={`concept-header bg-${c.color}`}>
              <span className="concept-term">{c.term}</span>
            </div>
            <p className="concept-desc">{c.desc}</p>
            <pre className="concept-code"><code>{c.code}</code></pre>
          </div>
        ))}
      </div>

      <div className="about-footer fade-up">
        <button className="btn btn-primary" onClick={() => navigate(-1)}>
          ← Go Back
        </button>
        <button className="btn btn-outline" onClick={() => navigate('/products')}>
          See It in Action →
        </button>
      </div>
    </div>
  )
}
