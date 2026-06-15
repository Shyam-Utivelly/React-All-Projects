import React from 'react'
import { laptopData} from '../stores/data/laptop'
import { useParams } from 'react-router-dom'


const LaptopSingle = () => {

 const {id} = useParams()
    const product = laptopData.find((item) =>item.id === Number(id))
    
   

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
        <h2>{product.name},({product.ram},{product.storage})</h2>
    </div>
    <div className="indPrice">
        <h2>Display:{product.display}</h2>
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

export default LaptopSingle