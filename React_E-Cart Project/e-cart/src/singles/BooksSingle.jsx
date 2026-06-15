import React from 'react'
import { booksData } from '../stores/data/books'
import { useParams } from 'react-router-dom'
const BooksSingle = () => {
    
     const {id} = useParams()
        const product = booksData.find((item) =>item.id === Number(id))
  return (


<div className="indPage">
    <div className="indImage">
        <img src={product.image} alt=''></img>
    </div>
    <div className="indDetails">
        
    <div className="indModel">
        <h3>{product.title}</h3>
    </div>
    <div className="indName">
       <h2>{product.author}</h2>
       <h2>Category:{product.category},({product.language})</h2>
    </div>
    <div className="indPrice">
        <h2>Rating:★★★★☆</h2>
        <h2>₹{product.price}/-</h2>
         <div className="indBtn">
        <button>Add to Cart</button>
    </div>
    </div>
    </div>
</div>
  )
}

export default BooksSingle