import React from 'react'
import "./Home.css"
import Header from '../component/Header'
import Hero from '../component/Hero'
import Services from '../component/Services'
import Impact from '../component/Impact'
import Partners from '../component/Partners'
import Testimonials from '../component/Testimonials'
import BlogSection from '../component/BlogSection'
import Footer from '../component/Footer'

const Home=()=> {
  return (
    <div className='beeonline'>
        <Header/>
        <Hero/>
        <Services/>
        <Impact/>
        <Partners/>
        <Testimonials/>
        <BlogSection/>
        <Footer/>
    </div>
  )
}

export default Home