import React from 'react'
import { acData } from '../stores/data/Ac'
import { useParams } from 'react-router-dom'
import Navbar from '../stores/components/Navbar'
const AcSingle = () => {
    
     const {id} = useParams()
        const product = acData.find((item) =>item.id === Number(id))
  return (
    <>
<Navbar />
<div className="indPage">
    <div className="indImage">
        <img src={product.image} alt=''></img>
    </div>
    
    <div className="indDetails">
        <div className="indModel">
        <h3>{product.brand}</h3>
    </div>
    <div className="indName">
       <h2>{product.name}</h2>
       <h2>(Features:{product.features})</h2>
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
</>
)
}

export default AcSingle