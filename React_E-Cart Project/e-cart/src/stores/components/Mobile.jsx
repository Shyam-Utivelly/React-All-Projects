import React from 'react'
import { mobileData } from '../data/mobile'
const Mobile = () => {
    const fiveImages = mobileData.slice(0,5)
  return (

   <>
     <div className="proTitle">
 <h2>Mobiles</h2>
</div>
   <div className="proSection">
{
           fiveImages.map((item)=>{
                return(
                    <div key={item.id}className='imgBox'>
                        <img className="proImage"src ={item.image} alt=""/>
                    </div>

                )
            })

}    </div>
 </>

  )
}

export default Mobile