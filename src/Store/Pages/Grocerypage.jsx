import React, { useState } from 'react'
import { grocerysData } from '../data/grocerys'
import Navbar from '../Components/Navbar'
import { Link } from 'react-router-dom'

const Grocerypage = () => {
    const [selectedproduct,setselectedproduct]=useState([]);
    const brandHandler=(brand)=>{
    setselectedproduct((prevSelected)=>
      prevSelected.includes(brand)?filter((b)=>b!==brand):[...prevSelected,brand]
      )
    }
  const filteredProducts=grocerysData.filter((item)=>selectedproduct.includes(item.brand))
  return (
    <>
          <Navbar/>
            <div className="proTitle1">
              <h2>Grocery's</h2>
            </div>

            <div className="full-page">
                      <div className="pro-selected">
                        {
                          grocerysData.map((Gadget)=>{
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
            




              <div className="pageSection4">
                {
                  grocerysData.map((item)=>{
                    return(
                      <div>
                        <Link to={`/Grocery/${item.id}`}>
                          <div className="pageBox4">
                            <img src={item.image} alt="Image Not Found" className='pageImg4' />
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

export default Grocerypage