import { useState } from 'react'
import './App.css'
import Navbar from './components/navbar';
import Header  from './components/Header';
import About from './components/About';
import Service from './components/Service';
import OtherService from './components/OtherService';
import OurPartners from './components/OurPartners';
import Emergency from './components/Emergency';
import Testimonial from './components/Testimonial';
import Footer from './components/Footer';





function App() {
  const [count, setCount] = useState(0)
 

  return (
    <>
      <Navbar/>
      <Header/>
      <About/>
      <Service/>
      <OtherService/>
      <Emergency/>
      <OurPartners/>
      <Testimonial/>
      <Footer/>
    </>
  )
}

export default App
