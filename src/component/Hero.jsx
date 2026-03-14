import React from 'react'
import './Hero.css'

const Hero = () => {
    return (
        <section className='bo-hero'>
            <div className='bo-hero-overlayer'>
                <div className='bo-hero-contant'>
                    <h4>Your Vision, Our Expertise!</h4>
                    <h1>
                        Award‑Winning Digital <br /> Marketing Agency for <br /> High‑Growth Brands
                    </h1>
                    <p>
                        We help brands in speeding up their growth through strategic marketing,
                        brand experiences that are powerful and focused on performance execution.
                        Our solutions are designed to deliver real, measurable ROI so you scale
                        while driving traffic, improving conversions and creating digital assets.
                    </p>
                    <button className="bo-hero-btn">Get A Free Quote →</button>
                </div>
            </div>
        </section>
    )
}

export default Hero