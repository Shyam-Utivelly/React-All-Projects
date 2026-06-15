import React from 'react'
import { fridgesData } from '../data/fridges'
import Navbar from '../components/Navbar'
import { Link } from 'react-router-dom'
const FridgesPage = () => {

  return (

  <>
     <Navbar />
    <div className="pageSection">
        {fridgesData.map((item)=>{
            return(

                <div key={item.id}>
                
                    <Link to={`/fridges/${item.id}`}>
                      <div className="pageImg">
                    <img src={item.image}alt=''></img>
                </div>

                    </Link>
               
                <div className="proModel">
                    {item.brand},{item.name}
                </div>
                </div>
                
            )
        })}
    </div>
    
    </>
)
}

export default FridgesPage