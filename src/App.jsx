import { useState, useEffect } from 'react'
import './App.css'

const API_URL = 'https://pizza.sulla.hu/pizza'

export const App = () => {
  const [pizzas, setPizzas] = useState([])
  const [selectedPizza, setSelectedPizza] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch(API_URL)
      .then(response => {
        if (!response.ok) {
          throw new Error('Hiba történt az adatok lekérésekor')
        }
        return response.json()
      })
      .then(data => {
        setPizzas(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  const fetchPizzaById = (id) => {
    setLoading(true)
    fetch(`${API_URL}/${id}`)
      .then(response => {
        if (!response.ok) {
          throw new Error('Hiba történt a pizza lekérésekor')
        }
        return response.json()
      })
      .then(data => {
        setSelectedPizza(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }

  const closeModal = () => {
    setSelectedPizza(null)
  }

  if (loading && pizzas.length === 0) {
    return (
      <div className="container mt-5">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Betöltés...</span>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      </div>
    )
  }

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">🍕 Pizza Menü</h1>
      
      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        {pizzas.map(pizza => (
          <div key={pizza.id} className="col">
            <div className="card h-100 shadow-sm">
              <img 
                src={pizza.image_url} 
                className="card-img-top" 
                alt={pizza.name}
                style={{ height: '250px', objectFit: 'cover' }}
              />
              <div className="card-body">
                <h5 className="card-title">{pizza.name}</h5>
                <p className="card-text text-muted">Pizza ID: {pizza.id}</p>
                <button 
                  className="btn btn-primary w-100"
                  onClick={() => fetchPizzaById(pizza.id)}
                >
                  Részletek
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedPizza && (
        <div 
          className="modal d-block" 
          style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
          onClick={closeModal}
        >
          <div className="modal-dialog modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">{selectedPizza.name}</h5>
                <button 
                  type="button" 
                  className="btn-close" 
                  onClick={closeModal}
                ></button>
              </div>
              <div className="modal-body">
                <img 
                  src={selectedPizza.image_url} 
                  className="img-fluid rounded" 
                  alt={selectedPizza.name}
                />
                <p className="mt-3"><strong>Pizza ID:</strong> {selectedPizza.id}</p>
                <p><strong>Név:</strong> {selectedPizza.name}</p>
              </div>
              <div className="modal-footer">
                <button 
                  type="button" 
                  className="btn btn-secondary" 
                  onClick={closeModal}
                >
                  Bezárás
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
