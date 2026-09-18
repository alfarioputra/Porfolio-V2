import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <>
        <div className='w-full h-full bg-linear-to-r from-blue-400 to-emerald-400'>
          <Navbar />
          <h1>hello world</h1>
        </div>
          <Footer />
    </>
  )
}

