
import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getBooks } from '../api'

function DetailLivre() {
  const { id } = useParams()

  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const chargerLivre = async () => {
      try {
        const data = await getBooks()
        const foundBook = data.find((b) => String(b.id) === id)
        setBook(foundBook)
      } catch (error) {
        setError('Impossible de charger les détails du livre.')
      } finally {
        setLoading(false)
      }
    }

    chargerLivre()
  }, [id])

  if (loading) {
    return <div>Chargement...</div>
  }

  if (error) {
    return <div style={{ color: 'red' }}>{error}</div>
  }

  if (!book) {
    return <div>Livre non trouvé</div>
  }

  return (
    <div>
      <h1>Détails du livre</h1>

      <h2>{book.title}</h2>

      <p><strong>Auteur :</strong> {book.author}</p>
      <p><strong>Année de publication :</strong> {book.year || 'Non renseignée'}</p>
      <p><strong>Résumé :</strong> {book.summary || 'Aucun résumé disponible.'}</p>

      <Link to="/">Retour à la bibliothèque</Link>
    </div>
  )
}

export default DetailLivre
