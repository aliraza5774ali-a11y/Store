import { useEffect, useState } from "react"


const App = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/get_products")
    .then((res) => {
      if(!res.ok) throw new Error("Products don't fetch properly");
      return res.json()
    })
    .then((data) => {
      setProducts(data.Products)
      setLoading(false)
    })
    .catch((error)=> {
      setError(error.message)
      setLoading(false)
    })
  }, [])

  if (loading) return <p>Products loading...</p>
  if(error) return <p>Error : {error}</p>
  return (
    <div className="bg-white/90 rounded-lg px-2 py-1 flex items-center justify-center">
      <h1>Shopsphere Products</h1>
      <ul>
        {products.map((e) => (
          <li key={e.id}>
            {e.name} - {e.price}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App