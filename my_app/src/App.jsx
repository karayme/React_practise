//import './header.css'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import Products from './pages/Products.jsx'
import About from './pages/about'
import Services from './pages/Services'
import {BrowserRouter, Routes, Route} from "react-router"


function App() {
  return (
  <BrowserRouter>
  < Header/>
  <Routes>
    <Route path="/" element = {<Hero />}/>
    <Route path='/About' element = {<About />}/>
    <Route path='/Services' element = {<Services />}/>
    <Route path='/Products' element = {<Products />}/>

  </Routes>
  <Footer />
    </BrowserRouter>
  )
}

export default App
