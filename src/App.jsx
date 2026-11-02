import Navbar from './components/layout/Navbar.jsx'
import Footer from './components/layout/Footer.jsx'
import Home from './pages/Home.jsx'
import Background from './components/Background.jsx'

export default function App() {
    return (
        <>
        <div className='relative isolate min-h-screen w-full bg-[#101010]'>
            <Background />
            <div className='relative z-10'>
                <Navbar />
                <Home />
            </div>
        </div>
        <Footer />
        </>
  )
}

