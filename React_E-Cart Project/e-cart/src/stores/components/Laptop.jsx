import React from 'react'
import { laptopData } from '../data/laptop'
const Computer = () => {

              const fiveImages = laptopData.slice(0,5)
    

  return (

 <>
<div className="proTitle">
 <h2>Laptops</h2>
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

export default Computer