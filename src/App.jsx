import { Routes, Route, Link } from 'react-router-dom'
import './App.css'
import MenuPage from './pages/MenuPage.jsx'
import MenuItemPage from './pages/MenuItemPage.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<MenuPage />} />
      <Route path="/jelo/:id" element={<MenuItemPage />} />
      <Route
        path="*"
        element={
          <div>
            <h1>404</h1>
            <p>Ova stranica ne postoji.</p>
            <Link to="/">← Nazad na jelovnik</Link>
          </div>
        }
      />
    </Routes>
  )
}

export default App