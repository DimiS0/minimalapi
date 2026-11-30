import { useState } from 'react'
import { Routes, Route } from 'react-router'
import Homepage1 from './Pages/Homepage'
import Navigatie from "./Pages/Navigatie"

function App() {

  return (
    <>
    <Navigatie/>

    <Routes>
    <Route path = "/" element = {<Homepage1/>}/>
    </Routes>
    </>
  )
}

export default App
