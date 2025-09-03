import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const Navbar = () => {
  return (
  <>
  
    <div className="navSection">
      <div className="logo">
        <img src='./assets/images/click-new-removebg-preview.png'alt='ClickMart' height='90px'/>
      </div>
      <div className="Searchbar">
        <label>Search</label>
        <input type='search'size='30' placeholder='Branded products....'/>
        <button>Go</button>
      </div>
      <div className="user">
        <i className="fa-solid fa-user"></i>
        <h3>User</h3>
      </div>
    <Link to= '/Cart'> 
      <div className="cart">
        <i className="fa-solid fa-cart-shopping"></i>
        <h3>Cart</h3>
      </div>
    </Link>
    
    </div>

    <div className="subMenu">
      <ul>
        <Link to ='/Ac'>
          <li>AC</li>
        </Link>
        <Link to='/Clock'>
          <li>Clock</li>
        </Link>
        <Link to ='/Fridge'>
          <li>Fridge</li>
        </Link>
        <Link to ='/Grocery'>
          <li>Grocery</li>
        </Link>
        <Link to ='/Tv'>
          <li>Tv</li>
        </Link>
        <Link to ='/WashingMachine'>
          <li>WashingMachine</li>
        </Link>
      </ul>
    </div>
    
  </>
  )
}

export default Navbar