import React from 'react'
import { televisionsData } from '../data/tv'

const Tv = () => {
    const firstfiveTv=televisionsData.slice(0,5);
  return (
<>
    <div className="proTitle5">
        <h2>Tv's</h2>
    </div>
    <div className="proSection5">
        {
            firstfiveTv.map((item)=>{
                return(
                    <div className="proBox5">
                        <img src={item.image} alt="" className="proImage5" />
                    </div>
                )
            })
        }
    </div>
</>
  )
}

export default Tv