import React from 'react'
import { acsData } from '../data/ac'


const Acs = () => {
    const firstfiveAcs=acsData.slice(0,5);
  return (
<>
    <div className="proTitle1">
        <h2>Ac's</h2>
    </div>
    <div className="proSection1">
        {
            firstfiveAcs.map((item)=>{
                return(
                    <div className="proBox1">
                        <img src={item.image}alt='image not found'className='proImage1'/>
                    </div>
                )
            })
        }
    </div>
</>
  )
}

export default Acs