import React, { useState } from 'react'
import { televisionsData } from '../data/tv'
import Navbar from '../Components/Navbar'
import { Link } from 'react-router-dom'

const Tvpage = () => {
  const [selectedproduct,setselectedproduct]=useState([]);
      const brandHandler=(brand)=>{
      setselectedproduct((prevSelected)=>
        prevSelected.includes(brand)?filter((b)=>b!==brand):[...prevSelected,brand]
        )
      }
    const filteredProducts=televisionsData.filter((item)=>selectedproduct.includes(item.brand))
  return (
    <>
            <Navbar/>
              <div className="proTitle1">
                <h2>Tv's</h2>
              </div>

            <div className="full-page">
                <div className="pro-selected">
                  {
                    televisionsData.map((Gadget)=>{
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


              <div className="pageSection5">
                {
                  televisionsData.map((item)=>{
                    return(
                      <div>
                        <Link to={`/Tv/${item.id}`}>
                          <div className="pageBox5">
                            <img src={item.image} alt="Image Not Found" className='pageImg5' />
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

export default Tvpage