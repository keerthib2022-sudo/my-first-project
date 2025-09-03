import React from 'react'
import { refridgeratorsData } from '../data/fridge';
import { useParams } from 'react-router-dom';
import Navbar from '../Components/Navbar';

const FridgeSingle = () => {
     const {id}=useParams();
    const product=refridgeratorsData.find((item)=>item.id===id)
  return (
    <>
        <Navbar/>
        <div className="proTitle1">
          <h2>Refridgerators</h2>
        </div>
        <div className="ind-section">
          <div className="ind-image3">
            <img src={product.image} alt="item not found" />
          </div>
          <div className="ind-details">
            <div className="ind-company">
              <h2>{product.brand}</h2>
            </div>
            <div className="ind-model">
              <h3>{product.rating}</h3>
            </div>
            <div className="ind-price">
              <h3>{product.price}</h3>
            </div>
            <div className="ind-descr">
              <p>{product.description}</p>
            </div>
            <button>Add to Cart</button>
        </div>
        </div>


    </>
    
  )
}

export default FridgeSingle