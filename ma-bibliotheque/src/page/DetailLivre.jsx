
import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { getBooks } from '../api'
import { Link } from 'react-router-dom'

function DetailLivre() {
  const { id } = useParams()
  const [book, setBook] = useState(null)

  useEffect(() => {
    getBooks().then((data) => {
      const foundBook = data.find((b) => String(b.id) === id)
      setBook(foundBook)
    })
  }, [id])

  if (!book) {
    return <div>Livre non trouvé</div>
  }

  return (
    <div>
    <h1>Détails du livre</h1>
    <h2>{book.title}</h2>
    <p>Auteur : {book.author}</p>
    
    <Link to="/">Retour à la bibliothèque</Link>
  </div>
  )
}

export default DetailLivre
