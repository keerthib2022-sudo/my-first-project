import React from 'react'
import { useParams } from 'react-router-dom'
import { acsData } from '../data/ac';
import Navbar from '../Components/Navbar';
import { useCart } from '../context/CartContext';

const AcSingle = () => {
    const {id}=useParams();
    const product=acsData.find((item)=>item.id===id)
    const {addToCart}=useCart()
  return (
    <>
        <Navbar/>
        <div className="proTitle1">
          <h2>Ac</h2>
        </div>
        <div className="ind-section">
          <div className="ind-image1">
            <img src={product.image} alt="item not found" />
          </div>
          <div className="ind-details">
            <div className="ind-company">
              <h2>{product.brand}</h2>
            </div>
            <div className="ind-model">
              <h3>{product.warranty}</h3>
            </div>
            <div className="ind-price">
              <h3>{product.price}</h3>
            </div>
            <div className="ind-descr">
              <p>{product.description}</p>
            </div>
            <button onClick={()=>addToCart(product)}>Add to Cart</button>
        </div>
        </div>
        
    </>
  )
}

export default AcSingle