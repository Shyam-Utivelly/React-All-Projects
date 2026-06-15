import React from 'react'
import { booksData } from '../data/books'
import Navbar from '../components/Navbar'
import { Link } from 'react-router-dom'
const BooksPage = () => {
  return (
<>
    <Navbar />
    <div className="pageSection">
        {booksData.map((item)=>{
            return(
                <div>
                    <Link to={`/books/${item.id}`}>
                      <div className="pageImg">
                    <img src={item.image}alt=''></img>
                </div>
                    </Link>
              
                <div className="proModel">
                    {item.title},{item.author}
                </div>
                </div>
            )
        })}
    </div>
    
    </>
)
}

export default BooksPage