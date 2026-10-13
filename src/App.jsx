import { useState } from 'react'
import Navbar from './components/layout/Navbar.jsx'
import Footer from './components/layout/Footer.jsx'

export default function App() {
    return (
    <>
    <Navbar /> 
        <div className='w-full h-full bg-linear-to-r from-blue-800 to-cyan-700 pt-20'>
            <h1>hello world</h1>
        </div>
    <Footer />
    </>
  )
}

