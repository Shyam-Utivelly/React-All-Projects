import React from 'react'
import { laptopData } from '../data/laptop'
import Navbar from '../components/Navbar'
import { Link } from 'react-router-dom'
const LaptopPage = () => {
  return (
    <>
    <Navbar />
    <div className="pageSection">
        {laptopData.map((item)=>{
            return(
                <div>
                    <Link to={`/laptops/${item.id}`}>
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

export default LaptopPage