import { useState } from 'react'
import Header from './components/Header'
import ProductList from './components/ProductList'
import './App.css'


function App() {

  const [cartItems,setCartItems]=useState([])
  function addToCart(product){
    setCartItems((prev)=>{
      return [...prev,product]
    })
  }
  return (
    <>
    <Header cartItems={cartItems} />
    <main>
    <ProductList addToCart={addToCart} />
    </main>
      
    </>
  )
}

export default App
