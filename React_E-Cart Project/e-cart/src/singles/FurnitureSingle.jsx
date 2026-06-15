import React from 'react'
import { furnitureData } from '../stores/data/furniture'
import { useParams } from 'react-router-dom'
const FurnitureSingle = () => {
    
 const {id} = useParams()
    const product = furnitureData.find((item) =>item.id === Number(id))
  return (

<div className="indPage">
    <div className="indImage">
        <img src={product.image} alt=''></img>
    </div>
     <div className="indDetails">
        <div className="indModel">
        <h3>{product.brand},{product.material}({product.color})</h3>
    </div>
    <div className="indName">
        <h2>{product.name}</h2>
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

export default FurnitureSingle