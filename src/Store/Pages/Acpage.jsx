import React, { useState } from 'react'
import { acsData } from '../data/ac'
import Navbar from '../Components/Navbar'
import { Link } from 'react-router-dom'

const Acpage = () => {
  const[selectedproduct,setselectedproduct]=useState([]);

  const brandHandler=(brand)=>{
      if(selectedproduct.includes(brand)){
        setselectedproduct(selectedproduct.filter(item=>item!==brand))
      }
      else{
          setselectedproduct([...selectedproduct,brand])
      }
    
  }
  const filteredProducts=selectedproduct.length===0?
  acsData:acsData.filter((xyz)=>selectedproduct.includes(xyz.brand)
)
  return (
<>
<Navbar/>
<div className="proTitle1">
  <h2>Ac's</h2>
</div>


<div className="full-page">
  <div className="pro-selected">
    {
      acsData.map((Gadget)=>{
        
        return(
          <div>
            <label>
              <input type="checkbox" checked={selectedproduct.includes(Gadget.brand)} onChange={()=>brandHandler(Gadget.brand)}/>
            </label>
            {Gadget.brand}
          </div>
        )
      })
    }
  </div>
</div>



<div className="pageSection1">
  {
      filteredProducts.map((item)=>(
        <div key={item.id}>
          <Link to ={`/Ac/${item.id}`}>
            <div className="pageBox1">
              <img src={item.image} alt="Image Not Found" className='pageImg1' />
            </div>
            </Link>

            <div className="proDetails">
              {item.product},{item.brand}
            </div>
        </div>
        
      ))
    
  
  }
</div>
</>
    
  )
}

export default Acpage