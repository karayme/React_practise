//import './header.css'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './pages/About'
import {BrowserRouter, Routes, Route} from "react-router"


function App() {
  return (
  <BrowserRouter>
  < Header/>
  <Routes>
    <Route path="/" element = {<Hero />}/>
    <Route path='/About' element = {<About />}/>
  </Routes>
  <Footer />
    </BrowserRouter>
  )
}

export default App
