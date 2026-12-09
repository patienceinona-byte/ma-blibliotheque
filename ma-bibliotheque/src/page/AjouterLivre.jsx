import { useState } from 'react'
import { addBook } from '../api'
import { useNavigate } from 'react-router-dom'
function AjouterLivre() {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const navigate = useNavigate()
  const handleSubmit = async (e) => {
  e.preventDefault()

  const newBook = {
    title: title,
    author: author,
  }

  try {
    await addBook(newBook)
    setTitle('')
    setAuthor('')
    navigate('/')
  } catch (error) {
    console.error('Erreur lors de l’ajout du livre :', error)
  }
}


  return (
    <div>
      <h1>Ajouter un livre</h1>

      <form onSubmit={handleSubmit}>
        <label>Titre du livre</label>
        <input
  type="text"
  placeholder="Entrez le titre"
  value={title}
  onChange={(e) => setTitle(e.target.value)}
/>

        <label>Auteur</label>
        <input
  type="text"
  placeholder="Entrez le nom de l'auteur"
  value={author}
  onChange={(e) => setAuthor(e.target.value)}
/>
        <button type="submit">Ajouter</button>
      </form>
    </div>
  )
}

export default AjouterLivre