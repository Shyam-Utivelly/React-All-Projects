import React from 'react'
import { acData } from '../data/Ac'
import Navbar from '../components/Navbar'
import { Link } from 'react-router-dom'
const AcPage = () => {
  return (
<>
    <Navbar />
    <div className="pageSection">
        {acData.map((item)=>{
            return(
                <div>
                    <Link to={`/ac/${item.id}`}>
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

export default AcPage