import { useState } from 'react'
import { Link } from 'react-router-dom'

function MenuItem({ id, name, price, category, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false)

  // polja za izmenu – počinju sa trenutnim vrednostima
  const [editName, setEditName] = useState(name)
  const [editPrice, setEditPrice] = useState(price)
  const [editCategory, setEditCategory] = useState(category)

  const saveChanges = () => {
    onUpdate(id, {
      name: editName,
      price: Number(editPrice),
      category: editCategory,
    })
    setIsEditing(false)
  }

  const cancelEdit = () => {
    setEditName(name)
    setEditPrice(price)
    setEditCategory(category)
    setIsEditing(false)
  }

  // režim izmene
  if (isEditing) {
    return (
      <li>
        <input
          value={editName}
          onChange={(e) => setEditName(e.target.value)}
        />{' '}
        <input
          type="number"
          value={editPrice}
          onChange={(e) => setEditPrice(e.target.value)}
        />{' '}
        <input
          value={editCategory}
          onChange={(e) => setEditCategory(e.target.value)}
        />{' '}
        <button onClick={saveChanges}>💾 Sačuvaj</button>{' '}
        <button onClick={cancelEdit}>✖ Otkaži</button>
      </li>
    )
  }

  // običan prikaz
  return (
    <li>
      <Link to={`/jelo/${id}`}>{name}</Link> – {price} din ({category}){' '}
      <button onClick={() => setIsEditing(true)}>✏️ Izmeni</button>{' '}
      <button onClick={() => onDelete(id)}>🗑️ Obriši</button>
    </li>
  )
}

export default MenuItem