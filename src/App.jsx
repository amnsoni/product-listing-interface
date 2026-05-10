import { useState, useEffect } from 'react'
import Product from './components/Product'
import './App.css'
import fetchProducts from './utils/fetchProducts';

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const data = await fetchProducts();
      setProducts(data);
    }
    fetchData();
  }, [])
 
  console.log(products)
  return (
    <div>
      <Product products={products} />
    </div>
  )
}

export default App
