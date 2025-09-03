import React from 'react'
import { washingMachinesData } from '../data/washingMachine'

const Washing = () => {
    const firstfiveWashing=washingMachinesData.slice(0,5);
  return (
<>
    
    <div className="proTitle6">
      <h2>WashingMachine's</h2>
    </div>
    <div className="proSection6">
        {
            firstfiveWashing.map((item)=>{
                return(
                   <div className="proBox6">
                    <img src={item.image} alt="" className="proImage" />
                   </div>
                )
            })
        }
    </div>
</>
  )
}

export default Washing