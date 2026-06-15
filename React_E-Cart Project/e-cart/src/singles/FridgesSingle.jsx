import React from 'react'
import { fridgesData } from '../stores/data/fridges'
import { useParams } from 'react-router-dom'
const FridgesSingle = () => {

 const {id} = useParams()
    const product = fridgesData.find((item) =>item.id === Number(id))

  return (

<div className="indPage">
    <div className="indImage">
        <img src={product.image} alt=''></img>
    </div>
    
    <div className="indDetails">
        <div className="indModel">
        <h3>{product.brand},{product.category}</h3>
    </div>
    <div className="indName">
        <h2>{product.name}</h2>
        <h2>{product.capacity},{product.type}</h2>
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

export default FridgesSingle