import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

const API_URL = 'https://pizza.sulla.hu/pizza'

export const PizzaDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [pizza, setPizza] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch(`${API_URL}/${id}`)
      .then(response => {
        if (!response.ok) {
          throw new Error('Hiba történt a pizza lekérésekor')
        }
        return response.json()
      })
      .then(data => {
        setPizza(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [id])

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
        <button className="btn btn-primary" onClick={() => navigate('/')}>
          Vissza a listához
        </button>
      </div>
    )
  }

  if (!pizza) {
    return (
      <div className="container mt-5">
        <div className="alert alert-warning" role="alert">
          A pizza nem található
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/')}>
          Vissza a listához
        </button>
      </div>
    )
  }

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card shadow-lg">
            <img 
              src={pizza.image_url} 
              className="card-img-top" 
              alt={pizza.name}
              style={{ maxHeight: '500px', objectFit: 'cover' }}
            />
            <div className="card-body">
              <h2 className="card-title mb-3">{pizza.name}</h2>
              <p className="card-text">
                <strong>Pizza ID:</strong> {pizza.id}
              </p>
              <p className="card-text">
                <strong>Név:</strong> {pizza.name}
              </p>
              <div className="mt-4">
                <button 
                  className="btn btn-primary"
                  onClick={() => navigate('/')}
                >
                  ← Vissza a listához
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
