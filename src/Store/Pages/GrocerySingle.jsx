import React from 'react'
import { useParams } from 'react-router-dom';
import Navbar from '../Components/Navbar';
import { grocerysData } from '../data/grocerys';

const GrocerySingle = () => {
    const {id}=useParams();
    const product=grocerysData.find((item)=>item.id===id)
  return (
<>
  <Navbar/>
        <div className="proTitle1">
          <h2>Grocery</h2>
        </div>
        <div className="ind-section">
          <div className="ind-image4">
            <img src={product.image} alt="item not found" />
          </div>
          <div className="ind-details">
            <div className="ind-company">
              <h2>{product.warranty}</h2>
            </div>
            <div className="ind-model">
              <h3>{product.grams}</h3>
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

export default GrocerySingle