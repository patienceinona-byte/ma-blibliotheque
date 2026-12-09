
import { useState, useEffect } from 'react'
import { getBooks } from '../api'
import { Link } from 'react-router-dom'

function Accueil() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const chargerLivres = async () => {
      try {
        const data = await getBooks()
        setBooks(data)
      } catch (error) {
        setError('Impossible de charger les livres.')
      } finally {
        setLoading(false)
      }
    }

    chargerLivres()
  }, [])

  if (loading) {
    return <div>Chargement...</div>
  }

  if (error) {
    return <div style={{ color: 'red' }}>{error}</div>
  }

  return (
    <div className="Accueil">
      <h1>Bienvenue sur ma bibliothèque</h1>

      <p>
        Découvrez une sélection de livres passionnants et enrichissants.
      </p>

      <Link to="/ajouter">Ajouter un livre</Link>
      <Link to="/contact">Contact</Link>

      <div className="liste-livres">
        {books.length === 0 ? (
          <p>Aucun livre enregistré pour le moment.</p>
        ) : (
          books.map((book) => (
            <div key={book.id}>
              <h3>
                <Link to={`/livre/${book.id}`}>
                  {book.title}
                </Link>
              </h3>

              <p><strong>Auteur :</strong> {book.author}</p>
              <p><strong>Année :</strong> {book.year || 'Non renseignée'}</p>
              <p><strong>Résumé :</strong> {book.summary || 'Aucun résumé disponible.'}</p>
              {book.cover && (
                <img
                  src={book.cover}
                  alt={`Couverture de ${book.title}`}
                  className="couverture-livre"
                />
              )}
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Accueil


