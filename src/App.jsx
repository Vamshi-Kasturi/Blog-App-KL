import { useState } from 'react'
import './App.css'
import NavBar from './Components/NavBar/NavBar'
import About from './pages/About/About'
import Home from './pages/Home/Home'
import ContactUs from './pages/ContactUs/ContactUs'
import PostDetail from './pages/PostDetail/PostDetail'

import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'


function App() {

  return (
    <>
    <Router>
      <NavBar />
      <Routes>
        <Route exact path='/' element={<Home />} />
        <Route exact path='/about' element={<About />} />
        <Route exact path='/contact-us' element={<ContactUs/>} />
        <Route exact path='/post/:id' element={<PostDetail/>} />

      </Routes>
    </Router>
      
    </>
  )
}
export default App
