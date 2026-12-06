import { useState } from 'react'
import { Routes, Route } from 'react-router'
import Homepage1 from './Pages/Homepage'
import Projectenpage from './Pages/projectenpage'
import BlogPage from './Pages/Blogpage'
import Navigatie from "./Componenten/Navigatie"


function App() {

  return (
    <>
    <Navigatie/>

    <Routes>
    <Route path = "/" element = {<Homepage1/>}/>
    <Route path ="/projecten" element = {<Projectenpage/>}/>
    <Route path = "/blogs" element = {<BlogPage/>}/>
    </Routes>
    </>
  )
}

export default App
