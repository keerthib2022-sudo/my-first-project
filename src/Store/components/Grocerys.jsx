import React from 'react'
import { grocerysData } from '../data/grocerys'

const Grocerys = () => {
    const firstfiveGrocerys=grocerysData.slice(0,5);
  return (
<>
    <div className="proTitle4">
        <h2>Grocery's</h2>
    </div>
     <div className="proSection4">
        {
            firstfiveGrocerys.map((item)=>{
                return(
                    <div className="proBox4">
                        <img src={item.image}alt='image not found'className='proImage4'/>
                    </div>
                )
            })
        }
    </div>
</>
  )
}

export default Grocerys