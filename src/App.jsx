import React from 'react'
import './App.css'
import Landingpage from './Store/Pages/Landingpage'
import { Route, Routes } from 'react-router-dom'
import Acpage from './Store/Pages/AcPage'
import Clockpage from './Store/Pages/Clockpage'
import Fridgepage from './Store/Pages/Fridgepage'
import Grocerypage from './Store/Pages/Grocerypage'
import Tvpage from './Store/Pages/Tvpage'
import Washingpage from './Store/Pages/Washingpage'
import AcSingle from './Store/Pages/AcSingle'
import ClockSingle from './Store/Pages/ClockSingle'
import FridgeSingle from './Store/Pages/FridgeSingle'
import GrocerySingle from './Store/Pages/GrocerySingle'
import TvSingle from './Store/Pages/TvSingle'
import WashingSingle from './Store/Pages/WashingSingle'



const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Landingpage/>} />
        <Route path='/Ac' element={<Acpage/>} />
        <Route path='/Clock' element={<Clockpage/>} />
        <Route path='/Fridge' element={<Fridgepage/>} />
        <Route path='/Grocery' element={<Grocerypage/>} />
        <Route path='/Tv' element={<Tvpage/>} />
        <Route path='/WashingMachine' element={<Washingpage/>} />
        <Route path='/Ac/:id' element={<AcSingle/>}/>
        <Route path='/Clock/:id' element={<ClockSingle/>}/>
        <Route path='/Fridge/:id' element={<FridgeSingle/>}/>
        <Route path='/Grocery/:id' element={<GrocerySingle/>}/>
        <Route path='/Tv/:id' element={<TvSingle/>}/>
        <Route path='/Washing/:id' element={<WashingSingle/>}/>
        
      </Routes> 
    </div>
  )
}

export default App
