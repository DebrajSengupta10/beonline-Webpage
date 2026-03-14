import React, { useState } from 'react'
import './Header.css'

const Header = () => {
    const [open, setOpen] = useState(false)
    const handleclick = () => {
        setOpen(!open)
    }
    return (
        <header className='bo-header'>
            <div className='bo-container'>
                <div className="bo-logo">BeOnline</div>
                <nav className={open ? "bo-nav active" : "bo-nav"}>
                    <a href="#">Home</a>
                    <a href="#">About Us</a>
                    <a href="#">Services</a>
                    <a href="#">Cyber Security</a>
                    <a href="#">Career</a>
                    <a href="#">Blog</a>
                    <a href="#">Contact</a>
                </nav>
                <div className='bo-hamburger' onClick={handleclick}>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
                <button className="bo-cta">Contact Us</button>
            </div>

        </header>
    )
}

export default Header

