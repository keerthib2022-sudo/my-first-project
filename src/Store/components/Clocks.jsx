import React from 'react'
import { clocksData } from '../data/clock'
const Clocks = () => {
     const firstfiveClocks=clocksData.slice(0,5);
  return (
<>
    <div className="proTitle2">
        <h2>Clock's</h2>
    </div>
     <div className="proSection2">
        {
            firstfiveClocks.map((item)=>{
                return(
                    <div className="proBox2">
                        <img src={item.image}alt='image not found'className='proImage2'/>
                    </div>
                )
            })
        }
    </div>
</>
  )
}

export default Clocks