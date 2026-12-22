import React from 'react'
import { Route, Routes } from 'react-router-dom'
import HomeTemp from './pages/HomeTemp'
import Agence from './pages/Agence'
import Project from './pages/Project'
import Navbar from './components/Navigation/Navbar'
import FullScreenNav from './components/Navigation/FullScreenNav'

const App = () => {
  return (
    <div>
      <Navbar />
      <FullScreenNav />
       <Routes>
        <Route path='/' element={<HomeTemp />} />
        <Route path='/agence' element={<Agence />} />
        <Route path='/project' element={<Project />} />
      </Routes>
    </div>
  )
}

export default App