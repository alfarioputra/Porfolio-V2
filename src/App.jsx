import { useState } from 'react'
import Navbar from './components/Navbar.jsx'

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <>
        <Navbar />
        <div className='w-full bg-red-500'>
          <h1>hello world</h1>
        </div>
    </>
  )
}

