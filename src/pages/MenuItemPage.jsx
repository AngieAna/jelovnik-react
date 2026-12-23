import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'

function MenuItemPage() {
  const { id } = useParams()

  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const res = await fetch(`/api/menu/${id}`)
        const data = await res.json()

        if (res.ok) {
          setItem(data)
        } else {
          setError(data.message)
        }
      } catch (error) {
        setError('Greška pri učitavanju jela')
      } finally {
        setLoading(false)
      }
    }

    fetchItem()
  }, [id])

  if (loading) {
    return <p>Učitavanje...</p>
  }

  if (error) {
    return (
      <div>
        <p>❌ {error}</p>
        <Link to="/">← Nazad na jelovnik</Link>
      </div>
    )
  }

  return (
    <div>
      <Link to="/">← Nazad na jelovnik</Link>

      <h1>{item.name}</h1>

      <ul>
        <li>💰 Cena: {item.price} din</li>
        <li>🏷️ Kategorija: {item.category}</li>
        <li>🔢 Broj jela (id): {item.id}</li>
      </ul>
    </div>
  )
}

export default MenuItemPage