
import { useState } from 'react'
import { addBook } from '../api'
import { useNavigate } from 'react-router-dom'

function AjouterLivre() {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [year, setYear] = useState('')
  const [summary, setSummary] = useState('')
  const [cover, setCover] = useState('')
  const [error, setError] = useState('')

  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (
      title.trim() === '' ||
      author.trim() === '' ||
      year.trim() === '' ||
      summary.trim() === ''
    ) {
      setError('Veuillez remplir tous les champs obligatoires.')
      return
    }

    try {
      await addBook({
        title,
        author,
        year: Number(year),
        summary,
        cover
      })

      setTitle('')
      setAuthor('')
      setYear('')
      setSummary('')
      setCover('')

      navigate('/')
    } catch (error) {
      console.error('Erreur lors de l’ajout du livre :', error)
      setError('Erreur lors de l’ajout du livre.')
    }
  }

  return (
    <div>
      <h1>Ajouter un livre</h1>
      

      {error && <p style={{ color: 'red' }}>{error}</p>}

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
          placeholder="Nom de l'auteur"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />

        <label>Année de publication</label>
        <input
          type="number"
          placeholder="Exemple : 2020"
          value={year}
          onChange={(e) => setYear(e.target.value)}
        />

        <label>Résumé du livre</label>
        <textarea
          placeholder="Racontez brièvement l'histoire du livre..."
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          rows="5"
        />

        <label>Couverture du livre (lien de l'image)</label>
        <input
          type="url"
          placeholder="Collez le lien de l'image ici"
          value={cover}
          onChange={(e) => setCover(e.target.value)}
        />

        <button type="submit">Ajouter le livre</button>
      </form>
    </div>
  )
}

export default AjouterLivre
