import React from 'react'
import { fridgesData } from '../data/fridges'
const Fridge = () => {

          const fiveImages = fridgesData.slice(0,5)
    
  return (

     <>
      <div className="proTitle">
 <h2>Fridges</h2>
</div>
   <div className="proSection">
{
           fiveImages.map((item)=>{
                return(
                    <div className='imgBox'>
                        <img className="proImage"src ={item.image} alt=""/>
                    </div>

                )
            })

}    </div>
 </>
  )
}

export default Fridge