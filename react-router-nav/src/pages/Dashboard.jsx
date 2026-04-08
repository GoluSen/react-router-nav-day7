import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Dashboard.css'

const stats = [
  { label: 'Orders Placed', value: '12', icon: '📦', color: 'purple' },
  { label: 'Wishlist Items', value: '5', icon: '❤️', color: 'pink' },
  { label: 'Reward Points', value: '840', icon: '⭐', color: 'green' },
  { label: 'Reviews Given', value: '3', icon: '✍️', color: 'purple' },
]

const recentOrders = [
  { id: '#NX-1041', product: 'Neural Headset Pro', date: '2 Apr 2026', status: 'Delivered', statusClass: 'badge-green' },
  { id: '#NX-1039', product: 'SynthPen X', date: '28 Mar 2026', status: 'In Transit', statusClass: 'badge-purple' },
  { id: '#NX-1031', product: 'QuantumPod 3', date: '15 Mar 2026', status: 'Delivered', statusClass: 'badge-green' },
]

export default function Dashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/', { replace: true })
  }

  return (
    <div className="page dashboard-page">
      <div className="dash-header fade-up">
        <div>
          <span className="tag">Protected Route ✅</span>
          <h1>Welcome, {user?.name}!</h1>
          <p style={{ color: 'var(--text-muted)', marginTop: 8 }}>
            You're viewing a protected route — only accessible when logged in.
          </p>
        </div>
        <button className="btn btn-outline" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {/* Stats */}
      <div className="stats-grid fade-up delay-1">
        {stats.map((s, i) => (
          <div key={i} className={`stat-card card stat-${s.color}`}>
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="dash-section fade-up delay-2">
        <div className="section-header">
          <h2>Recent Orders</h2>
          <button className="btn btn-outline" style={{ padding: '6px 14px', fontSize: '13px' }}
            onClick={() => navigate('/products')}>
            Shop More
          </button>
        </div>
        <div className="orders-table">
          <div className="table-header">
            <span>Order ID</span>
            <span>Product</span>
            <span>Date</span>
            <span>Status</span>
          </div>
          {recentOrders.map((o, i) => (
            <div key={i} className="table-row">
              <span className="order-id">{o.id}</span>
              <span>{o.product}</span>
              <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>{o.date}</span>
              <span><span className={`badge ${o.statusClass}`}>{o.status}</span></span>
            </div>
          ))}
        </div>
      </div>

      {/* Protected route info box */}
      <div className="protect-box fade-up delay-3">
        <h4>🔒 How ProtectedRoute works</h4>
        <div className="protect-flow">
          <div className="flow-step">
            <div className="flow-num">1</div>
            <p>User visits <code>/dashboard</code></p>
          </div>
          <div className="flow-arrow">→</div>
          <div className="flow-step">
            <div className="flow-num">2</div>
            <p><code>ProtectedRoute</code> checks <code>useAuth()</code></p>
          </div>
          <div className="flow-arrow">→</div>
          <div className="flow-step">
            <div className="flow-num">3</div>
            <p>Not logged in? <code>{'<Navigate to="/login" />'}</code></p>
          </div>
          <div className="flow-arrow">→</div>
          <div className="flow-step">
            <div className="flow-num">4</div>
            <p>Logged in? Render <code>{'<Dashboard />'}</code> ✅</p>
          </div>
        </div>
      </div>
    </div>
  )
}
