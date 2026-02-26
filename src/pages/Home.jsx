import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import AiTools from '../components/AiTools'
import Testimonial from '../components/Testimonial'
import Pricing from '../components/Pricing'
import Footer from '../components/Footer'

const Home = () => {
  return (
    <div className='min-h-screen w-full bg-[#f9fafb] relative'>
      <div
    className="absolute inset-0 z-0"
    style={{
      background: "#ffffff",
      backgroundImage: "radial-gradient(circle at 1px 1px, rgba(0, 0, 0, 0.35) 1px, transparent 0)",
      backgroundSize: "25px 25px",
    }}
  />
      <div className='relative z-10'>
        <Navbar/>
        <Hero/>
        <AiTools/>
        <Testimonial/>
        <Pricing/>
        <Footer/>
      </div>
    </div>
  )
}

export default Home

