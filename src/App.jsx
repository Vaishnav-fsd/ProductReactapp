import React from 'react'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './components/Home'
import Addproduct from './components/Addproduct'

const App = () => {
  return (
    
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/addpro'element={<Addproduct/>}></Route>
        </Routes>
    </div>
  )
}

export default App