import React from 'react'
import { refridgeratorsData } from '../data/fridge'

const Fridge = () => {
    const firstfiveFridge=refridgeratorsData.slice(0,5)
  return (
<>
    <div className="proTitle3">
        <h2>Refridgerator's</h2>
    </div>
    <div className="proSection3">
        {
            firstfiveFridge.map((item)=>{
                return(
                    <div className="proBox3">
                        <img src={item.image} alt="image not found"className="proImage3"/>
                    </div>
                )
            })
        }
    </div>
</>
  )
}

export default Fridge