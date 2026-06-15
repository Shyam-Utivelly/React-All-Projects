import React from 'react'
import { womenData } from '../data/women'
import Navbar from '../components/Navbar'
import { Link } from 'react-router-dom'
const WomensPage = () => {
  return (
<>
 <Navbar />
    <div className="pageSection">
        {womenData.map((item)=>{
            return(
                <div>
                    <Link to={`/womens/${item.id}`}>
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

export default WomensPage
