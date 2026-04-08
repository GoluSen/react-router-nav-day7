# react-router-nav — Day 7: React Router & Navigation

A fully-featured multi-page React application demonstrating every core React Router v6 concept.

## 🚀 Getting Started

```bash
npm install
npm run dev
```

## 📁 Project Structure

```
src/
├── App.jsx                  # Router config — all routes defined here
├── main.jsx                 # Entry point
├── index.css                # Global design system
├── context/
│   └── AuthContext.jsx      # Auth state (login/logout)
├── components/
│   ├── Navbar.jsx           # NavLink with active styling
│   └── ProtectedRoute.jsx   # Route guard component
├── data/
│   └── products.js          # Mock product data
└── pages/
    ├── Home.jsx             # useNavigate for programmatic nav
    ├── About.jsx            # Routing concepts reference
    ├── Products.jsx         # Product listing + navigate to detail
    ├── ProductDetail.jsx    # useParams() — dynamic routing
    ├── Contact.jsx          # Form submit → navigate('/')
    ├── Login.jsx            # useLocation + redirect after login
    ├── Dashboard.jsx        # Protected route (auth required)
    └── NotFound.jsx         # 404 catch-all route
```

## 🧭 Key Routing Concepts

### BrowserRouter vs HashRouter
- **BrowserRouter** — uses HTML5 History API, clean URLs (`/about`)
- **HashRouter** — uses URL hash (`/#/about`), works without server config

### Routes + Route
`Routes` renders only the **first matching** route:
```jsx
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/products/:id" element={<ProductDetail />} />
  <Route path="*" element={<NotFound />} />
</Routes>
```

### Link vs NavLink
```jsx
<Link to="/about">About</Link>

<NavLink to="/about" className={({ isActive }) => isActive ? 'active' : ''}>
  About
</NavLink>
```

### Dynamic Routing — useParams
```jsx
// Route: /products/:id
const { id } = useParams()  // URL /products/3 → id = "3"
```

### useNavigate
```jsx
const navigate = useNavigate()
navigate('/products')              // push
navigate(-1)                       // go back
navigate('/', { replace: true })   // replace history entry
```

### Navigate Component
```jsx
<Route path="/home" element={<Navigate to="/" replace />} />
if (!user) return <Navigate to="/login" replace />
```

### Protected Routes
```jsx
function ProtectedRoute({ children }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  return children
}
```

### 404 Not Found — path="*"
```jsx
<Route path="*" element={<NotFound />} />  // Must be LAST
```

## 📄 All Routes

| Path | Component | Concept |
|------|-----------|---------|
| `/` | Home | useNavigate |
| `/about` | About | Concepts reference |
| `/products` | Products | List + navigate |
| `/products/:id` | ProductDetail | useParams |
| `/contact` | Contact | navigate on submit |
| `/login` | Login | useLocation redirect |
| `/dashboard` | Dashboard | Protected route |
| `/home` | — | Navigate redirect |
| `*` | NotFound | 404 catch-all |

## 🛠 Tech Stack
React 18 + Vite + React Router DOM v6 + Context API
