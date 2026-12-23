import { useState, useEffect } from 'react'
import MenuItem from '../components/MenuItem.jsx'
import { getErrorMessage, NETWORK_ERROR } from '../utils/errorMessage.js'

function MenuPage() {
  const [menu, setMenu] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')

  // polja forme
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [category, setCategory] = useState('')
  const [message, setMessage] = useState('')

  // učitaj jela sa servera
  const fetchMenu = async () => {
    try {
      const res = await fetch('/api/menu')
      const data = await res.json().catch(() => ({}))

      if (res.ok) {
        setMenu(data)
        setLoadError('')
      } else {
        setLoadError(getErrorMessage(res.status, data.message))
      }
    } catch (error) {
      setLoadError(NETWORK_ERROR)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchMenu()
  }, [])

  // pošalji novo jelo serveru
  const submitForm = async (e) => {
    e.preventDefault()

    const newItem = {
      name,
      price: Number(price),
      category,
    }

    try {
      const res = await fetch('/api/menu', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newItem),
      })
      const data = await res.json().catch(() => ({}))

      if (res.ok) {
        setMessage('✅ Jelo je dodato')
        setName('')
        setPrice('')
        setCategory('')
        fetchMenu()
      } else {
        setMessage('❌ ' + getErrorMessage(res.status, data.message))
      }
    } catch (error) {
      setMessage('❌ ' + NETWORK_ERROR)
    }
  }

  // izmeni jelo na serveru
  const updateItem = async (id, updatedItem) => {
    try {
      const res = await fetch(`/api/menu/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedItem),
      })
      const data = await res.json().catch(() => ({}))

      if (res.ok) {
        setMessage('✏️ Jelo je izmenjeno')
        fetchMenu()
      } else {
        setMessage('❌ ' + getErrorMessage(res.status, data.message))
      }
    } catch (error) {
      setMessage('❌ ' + NETWORK_ERROR)
    }
  }

  // obriši jelo na serveru
  const deleteItem = async (id) => {
    try {
      const res = await fetch(`/api/menu/${id}`, {
        method: 'DELETE',
      })
      const data = await res.json().catch(() => ({}))

      if (res.ok) {
        setMessage('🗑️ Jelo je obrisano')
        fetchMenu()
      } else {
        setMessage('❌ ' + getErrorMessage(res.status, data.message))
      }
    } catch (error) {
      setMessage('❌ ' + NETWORK_ERROR)
    }
  }

  return (
    <div>
      <h1>🍽️ Moj jelovnik</h1>

      {loading ? (
        <p>Učitavanje...</p>
      ) : loadError ? (
        <p>❌ {loadError}</p>
      ) : (
        <>
          <p>Broj jela: {menu.length}</p>
          <ul>
            {menu.map((item) => (
              <MenuItem
                key={item.id}
                id={item.id}
                name={item.name}
                price={item.price}
                category={item.category}
                onDelete={deleteItem}
                onUpdate={updateItem}
              />
            ))}
          </ul>
        </>
      )}

      <h2>Dodaj novo jelo</h2>
      <form onSubmit={submitForm}>
        <p>
          <label htmlFor="name">Naziv: </label>
          <input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </p>
        <p>
          <label htmlFor="price">Cena: </label>
          <input
            id="price"
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
        </p>
        <p>
          <label htmlFor="category">Kategorija: </label>
          <input
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
        </p>
        <button type="submit">Dodaj jelo</button>
      </form>

      {message && <p>{message}</p>}
    </div>
  )
}

export default MenuPage