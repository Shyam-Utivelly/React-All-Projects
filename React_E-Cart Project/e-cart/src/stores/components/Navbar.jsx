import React from 'react'
import { Link } from 'react-router-dom'
const Navbar = () => {

  return (
<>
<div className="navSection">
    <div className="title">
        <h2>E-CART</h2>
    </div>
    <div className="search">
        <input type='text'placeholder='Search...' />
    </div>
    <div className="user">
        <div className="user-detail">
            SignIn/SignUp
        </div>

        <Link to="/cart">
                <div className="cart">Cart</div>

        </Link>
    </div>
</div> 
<div className="subMenu">
    <ul>
        <Link to="/mobiles">
                <li>Mobiles</li>
        </Link>

        <Link to="/laptops">
        <li>laptops</li>
        </Link>

        <Link to="/mens">
         <li>Mens Wear</li>
        </Link>

       <Link to="/womens">
        <li>Womens Wear</li>
       </Link>

<Link to="/furniture">
        <li>Furniture</li>

</Link>

<Link to="/tv">
  <li>Tv's</li>
</Link>

<Link to="/watches">
<li>Watches</li>
</Link>

<Link to="/fridges">
        <li>Fridges</li>

</Link>

<Link to="/kitchen">
        <li>Kitchen</li>

</Link>

<Link to="/books">
        <li>Books</li>

</Link>

<Link to="/ac">
        <li>AC</li>

</Link>

    </ul>
</div>
</>
   

)
}

export default Navbar