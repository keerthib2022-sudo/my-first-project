import React from 'react'
import { televisionsData } from '../data/tv';
import { useParams } from 'react-router-dom';
import Navbar from '../Components/Navbar';

const TvSingle = () => {
    const {id}=useParams();
    const product=televisionsData.find((item)=>item.id===id)
  return (
    <>
    <Navbar/>
        <div className="proTitle1">
          <h2>Tv</h2>
        </div>
        <div className="ind-section">
          <div className="ind-image5">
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
            <button>Add to Cart</button>
        </div>
        </div>

    </>
  )
}

export default TvSingle