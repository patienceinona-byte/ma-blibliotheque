import { useState, useEffect } from 'react'
import { getBooks } from "../api";
import { Link } from 'react-router-dom'

function Accueil() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getBooks().then((data) => {
      setBooks(data)
      setLoading(false)
    })
  }, [])

  if (loading) {
    return <div>Chargement...</div>
  }

  return (
    <div className="Accueil">
      <h1>Bienvenue sur ma bibliothèque</h1>
      <p>Découvrez une sélection de livres passionnants et enrichissants.</p>
      <Link to="/ajouter">Ajouter un livre</Link>
      <Link to="/contact">Contact</Link>

      <div className="liste-livres">
        {books.map((book) => (
          <div key={book.id}>
            <h3>
  <Link to={`/livre/${book.id}`}>
    {book.title}
  </Link>
</h3>
            <p>{book.author}</p>
            <p>{book.year}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Accueil



