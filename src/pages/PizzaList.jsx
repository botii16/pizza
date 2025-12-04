import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const API_URL = 'https://pizza.sulla.hu/pizza'

export const PizzaList = () => {
  const [pizzas, setPizzas] = useState([])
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

  if (loading) {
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
            <Link to={`/pizza/${pizza.id}`} className="text-decoration-none">
              <div className="card h-100 shadow-sm hover-shadow">
                <img 
                  src={pizza.image_url} 
                  className="card-img-top" 
                  alt={pizza.name}
                  style={{ height: '250px', objectFit: 'cover' }}
                />
                <div className="card-body">
                  <h5 className="card-title text-dark">{pizza.name}</h5>
                  <p className="card-text text-muted">Pizza ID: {pizza.id}</p>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}
