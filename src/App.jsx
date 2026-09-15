import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <>
        <div className='w-full bg-red-500'>
          <h1>hello world</h1>
        </div>
    </>
  )
}

