import React, { useState } from 'react'
import { washingMachinesData } from '../data/washingMachine'
import Navbar from '../Components/Navbar'
import { Link } from 'react-router-dom'

const Washingpage = () => {
  const [selectedproduct,setselectedproduct]=useState([]);
        const brandHandler=(brand)=>{
        setselectedproduct((prevSelected)=>
          prevSelected.includes(brand)?filter((b)=>b!==brand):[...prevSelected,brand]
          )
        }
      const filteredProducts=washingMachinesData.filter((item)=>selectedproduct.includes(item.brand))
  return (
    <>
                  <Navbar/>
                  <div className="proTitle1">
                    <h2>WashingMachine's</h2>
                  </div>

                  <div className="full-page">
                                  <div className="pro-selected">
                                    {
                                      washingMachinesData.map((Gadget)=>{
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
                  

                  <div className="pageSection6">
                    {
                      washingMachinesData.map((item)=>{
                        return(
                          <div>
                            <Link to={`/Washing/${item.id}`}>
                              <div className="pageBox6">
                                <img src={item.image} alt="Image Not Found" className='pageImg6' />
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

export default Washingpage