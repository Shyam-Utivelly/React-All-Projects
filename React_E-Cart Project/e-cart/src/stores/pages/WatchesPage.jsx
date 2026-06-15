import React from 'react'
import { watchesData } from '../data/watches'
import Navbar from '../components/Navbar'
import { Link } from 'react-router-dom'
const WatchesPage = () => {


  return (
 <>
    <Navbar />
    <div className="pageSection">
        {watchesData.map((item)=>{
            return(
                <div>
                    <Link to={`/watches/${item.id}`}>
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

export default WatchesPage