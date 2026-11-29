import React from 'react'
import Create from './Create'
import Read from './Read'
import Update from './Update'
import { useState } from 'react'
import {BrowserRouter,Routes,Route, Link} from "react-router-dom"
import Pagenotfound from './Pagenotfound'

const App = () => {
  return (
    <div>
     
      
      <BrowserRouter>
      <Link to={"/"}>home</Link>
      <br />
      <Link to={"/about"}>about data</Link>
      <br />
      <Link to={"/update"}>update</Link>
      <br />

      <Routes>
        <Route path="/" element={<Create />} />
        <Route path='/about' element={<Read />} />
        <Route path='/update' element={<Update />}/>
        <Route path='*' element={<Pagenotfound /> }/>
      </Routes>
      </BrowserRouter>
      
    </div>
  )
}

export default App