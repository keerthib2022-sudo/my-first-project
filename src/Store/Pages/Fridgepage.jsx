import React, { useState } from 'react'
import { refridgeratorsData } from '../data/fridge'
import Navbar from '../Components/Navbar'
import { Link } from 'react-router-dom'

const Fridgepage = () => {
  const [selectedproduct,setselectedproduct]=useState([]);
  const brandHandler=(brand)=>{
  setselectedproduct((prevSelected)=>
    prevSelected.includes(brand)?filter((b)=>b!==brand):[...prevSelected,brand]
    )
  }
const filteredProducts=refridgeratorsData.filter((item)=>selectedproduct.includes(item.brand))
  return (
     <>
        <Navbar/>
        <div className="proTitle1">
          <h2>Fridge's</h2>
        </div>

        <div className="full-page">
          <div className="pro-selected">
            {
              refridgeratorsData.map((Gadget)=>{
                return(
                  <div>
                    <label>
                      <input type="checkbox" checked={selectedproduct.includes(Gadget.brand)} onChange={()=>brandHandler(Gadget.brand)} />
                    </label>
                    {Gadget.brand}
                  </div>
                )
              })
            }
          </div>
        </div>






          <div className="pageSection3">
            {
              refridgeratorsData.map((item)=>{
                return(
                  <div>
                    <Link to={`/Fridge/${item.id}`}>
                      <div className="pageBox3">
                        <img src={item.image} alt="Image Not Found" className='pageImg3' />
                      </div>
                    </Link>
          
                      <div className="proDetails">
                        {item.product},{item.brand}
                      </div>
                  </div>
                )
              })
            }
          </div>
      </>
  )
}

export default Fridgepage