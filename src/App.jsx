import React from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import About from './pages/about'
import Product from './pages/Product'
import Home from './pages/Home'
import { Route, Routes } from 'react-router-dom'
import Notfound from './pages/Notfound'
import Men from './pages/Men'
import Wonen from './pages/Wonen'
import Kids from './pages/kids'
import Course from './pages/Course'
import CoureseDetail from './pages/CoureseDetail'
import Navbar2 from './components/Navbar2'




const App = () => {
  return (
    <div className='h-screen bg-black  text-white'>
      <Navbar />
      <Navbar2/>
      <Routes>
        <Route path='/' element={< Home />} />
        <Route path='/about' element={< About />} />
        <Route path='/course' element={< Course />} />
        <Route path='/course/:courseid' element={< CoureseDetail />} />
        <Route path='/product' element={< Product />} />
        <Route path='Men' element={< Men />} />
        <Route path='Women' element={< Wonen />} />
        <Route path='kids' element={< Kids />} />

        <Route />
        <Route path='*' element={<Notfound />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
