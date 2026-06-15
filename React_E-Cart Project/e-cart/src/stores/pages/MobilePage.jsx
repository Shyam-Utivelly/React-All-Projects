import React from 'react'
import { mobileData } from '../data/mobile'
import Navbar from '../components/Navbar'
import { Link } from 'react-router-dom'
const MobilePage = () => {

  return (
    <>
    <Navbar />
    <div className="pageSection">
        {mobileData.map((item)=>{
            return(
<div key={item.id}>
                    <Link to={`/mobiles/${item.id}`}>
                    <div className="pageImg">
                    <img src={item.image} alt=''></img>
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

export default MobilePage