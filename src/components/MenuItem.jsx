function MenuItem({ id, name, price, category, onDelete }) {
  return (
    <li>
      {name} – {price} din ({category}){' '}
      <button onClick={() => onDelete(id)}>🗑️ Obriši</button>
    </li>
  )
}

export default MenuItem