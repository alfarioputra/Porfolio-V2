import Navbar from './components/layout/Navbar.jsx'
import Footer from './components/layout/Footer.jsx'
import Home from './pages/Home.jsx'
import Background from './components/Background.jsx'
import About from './pages/About.jsx'
import Portfolio from './pages/Portfolio.jsx'
import Login from './pages/Login.jsx'

export default function App() {
    return (
        <>
        <div className='relative isolate min-h-screen w-full bg-[#101010]'>
            <Background />
            {/* <div className='relative z-10'>
                <Navbar />
                <main className='space-y-30 w-full'>
                    <Home />
                    <About />
                    <Portfolio />
                </main>
            </div> */}
            <Login />
        </div>
        {/* <Footer /> */}
        </>
  )
}

