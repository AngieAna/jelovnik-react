import { useState, useEffect } from 'react'
import './App.css'
import MenuItem from './components/MenuItem.jsx'

function App() {
  const [menu, setMenu] = useState([])
  const [loading, setLoading] = useState(true)

  // polja forme
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [category, setCategory] = useState('')
  const [message, setMessage] = useState('')

  // učitaj jela sa servera
  const fetchMenu = async () => {
    try {
      const res = await fetch('/api/menu')
      const data = await res.json()
      setMenu(data)
    } catch (error) {
      console.log('Greška pri učitavanju jelovnika', error)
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

    const res = await fetch('/api/menu', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newItem),
    })
    const data = await res.json()

    if (res.ok) {
      setMessage('✅ Jelo je dodato')
      setName('')
      setPrice('')
      setCategory('')
      fetchMenu()
    } else {
      setMessage('❌ ' + data.message)
    }
  }

  // izmeni jelo na serveru
  const updateItem = async (id, updatedItem) => {
    const res = await fetch(`/api/menu/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedItem),
    })
    const data = await res.json()

    if (res.ok) {
      setMessage('✏️ Jelo je izmenjeno')
      fetchMenu()
    } else {
      setMessage('❌ ' + data.message)
    }
  }

  // obriši jelo na serveru
  const deleteItem = async (id) => {
    const res = await fetch(`/api/menu/${id}`, {
      method: 'DELETE',
    })
    const data = await res.json()

    if (res.ok) {
      setMessage('🗑️ Jelo je obrisano')
      fetchMenu()
    } else {
      setMessage('❌ ' + data.message)
    }
  }

  return (
    <div>
      <h1>🍽️ Moj jelovnik</h1>

      {loading ? (
        <p>Učitavanje...</p>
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

export default App