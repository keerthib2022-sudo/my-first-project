import React, { useState } from 'react'
import { clocksData } from '../data/clock'
import Navbar from '../Components/Navbar'
import { Link } from 'react-router-dom'


const Clockpage = () => {
  const[selectedproduct,setselectedproduct]=useState([]);

  const materialHandler=(material)=>{
      setselectedproduct((prevSelected)=>
      prevSelected.includes(material)?prevSelected.filter((m)=> m !== material):[...prevSelected,material]
      );
    }
    const filteredProducts=clocksData.filter((item)=>selectedproduct.includes(item.material));
  return (
    <>
      <Navbar/>
      <div className="proTitle1">
        <h2>Clock's</h2>
      </div>

      <div className="full-page">
        <div className="pro-selected">
          {
            clocksData.map((Gadget)=>{
              
              return(
                <div>
                  <label>
                    <input type="checkbox" checked={selectedproduct.includes(Gadget.material)} onChange={()=>materialHandler(Gadget.material)}/>
                  </label>
                  {Gadget.material}
                </div>
              )
            })
          }
        </div>
      </div>

      <div className="pageSection2">
        {
          clocksData.map((item)=>{
            return(
              <div>
                  <Link to={`/Clock/${item.id}`}>
                  <div className="pageBox2">
                    <img src={item.image} alt="Image Not Found" className='pageImg2' />
                  </div>
                  </Link>
      
                  <div className="proDetails">
                    {item.product},{item.material}
                  </div>
              </div>
            )
          })
        }
      </div>
    </>
  )
}

export default Clockpage