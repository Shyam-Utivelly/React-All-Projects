import React from 'react'
import { menData } from '../stores/data/men'
import { useParams } from 'react-router-dom'

const MenSingle = () => {
 const {id} = useParams()
    const product = menData.find((item) =>item.id === Number(id))

  return (


<div className="indPage">
    <div className="indImage">
        <img src={product.image} alt=''></img>
    </div>
    
    <div className="indDetails">
        <div className="indModel">
        <h3>{product.brand}</h3>
    </div>
    <div className="indName">
        <h2>{product.name},({product.color}  color)  </h2>
    </div>
    <div className="indPrice">
        <h2>{product.category}</h2>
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

export default MenSingle
