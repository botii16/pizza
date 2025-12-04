import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { PizzaList } from './pages/PizzaList'
import { PizzaDetail } from './pages/PizzaDetail'
import './App.css'

export const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<PizzaList />} />
        <Route path="/pizza/:id" element={<PizzaDetail />} />
      </Routes>
    </Router>
  )
}

export default App
