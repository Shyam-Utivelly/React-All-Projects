import React from 'react'
import { acData } from '../data/Ac'
const Ac = () => {
                  const fiveImages = acData.slice(0,5)
    
  return (
            <>
            <div className="proTitle">
 <h2>AC</h2>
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

export default Ac