import React from 'react'
import { mobileData } from '../stores/data/mobile'
import { useParams } from 'react-router-dom'

import { useCart } from '../stores/context/CartContext'
const MobileSingle = () => {

    const {id} = useParams()

const {addToCart,cartItems} = useCart()


    const product = mobileData.find((item) =>item.id === Number(id))
        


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
        <h2>{product.name},<br></br></h2>
    </div>
    <div className="indStorage">
        <h2>{product.ram} RAM,{product.storage}</h2>
        <h2>Processor:{product.processor},({product.display})</h2>
    </div>
    <div className="indPrice">       

        <h2>Rating:★★★★☆</h2>

        <h2>₹{product.price}/-</h2>
         <div className="indBtn">
        { <button onClick={()=>addToCart(product)}>Add to Cart</button> }
    </div>
    </div>
    </div>
    
</div>
  
        
)
}

export default MobileSingle