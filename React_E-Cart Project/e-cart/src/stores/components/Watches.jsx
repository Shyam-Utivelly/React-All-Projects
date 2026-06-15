import React from 'react'
import { watchesData } from '../data/watches'
import Navbar from './Navbar'
const Watches = () => {
          const fiveImages = watchesData.slice(0,5)

  return (
<>
  <div className="proTitle">
 <h2>Watches</h2>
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

export default Watches