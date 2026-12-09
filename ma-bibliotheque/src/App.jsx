import './App.css'
import { Routes, Route } from 'react-router-dom'
import Accueil from './page/Accueil'
import DetailLivre from './page/DetailLivre'
import AjouterLivre from './page/AjouterLivre'
import Contact from './page/Contact'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Accueil />} />
      <Route path="/ajouter" element={<AjouterLivre />} />
      <Route path="/livre/:id" element={<DetailLivre />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  )
}

export default App
