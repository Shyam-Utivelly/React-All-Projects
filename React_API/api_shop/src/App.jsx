import React, { useState,useEffect } from 'react'
import "./App.css"
import axios, { Axios } from 'axios'

const App = () => {

const [product,setProducts]=useState([])
const[visibleCount,setVisibleCount]=useState(10)
const[error,setError]=useState("")

useEffect(() =>{
  const fetchProducts = async() => {
try{
   const res= await axios.get('https://fakestoreapi.com/products')
setProducts(res.data);
}
 catch (err){
  setError("Failed to load")
}
}
fetchProducts()
},[])

const showMore = () =>{
  setVisibleCount((prev) =>prev+10)
}
const visibleProducts = product.slice(0,visibleCount)
console.log(visibleProducts)

  return (

    <div className="main">
      <h1 claccName="shop-title">React Shop</h1>
      {error && <p>{error}</p>}
      <div className="product-container">
        {visibleProducts.map((product)=>(
          <div key={product.id} className="product-card">
            <img src={product.image} alt="" />
            <h3>{product.title}</h3>
            <p className='category'>{product.category}</p>
            <p className='price'>{product.price}</p>
          </div>
        ))}
      </div>
      {visibleCount < product.length && (<button onClick={showMore} className='showMore-btn'>Show More</button>)}
      </div>
  )
}

export default App