import Navbar from './components/layout/Navbar.jsx'
import Footer from './components/layout/Footer.jsx'
import Background from './components/Background.jsx'

export default function App() {
    return (
    <div className='w-full min-h-screen bg-[#1B1D1C]'>
        <Navbar /> 
        <Background />
        <Footer />
    </div>
  )
}

