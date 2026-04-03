import React from 'react'
import './Hero.css'



const Hero = () => {
    return (
        <section className='hero'>
            <div className='container '>
                {/* left side */}
                <div className='hero-left'>
                    <h1>Discover rare digital art and collect NFT’s</h1>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum.</p>
                    
                    <img src="./src/assets/second-logo.png" alt="second-logo" />
                </div>
            </div>

            <div className='hero-watch'></div>

            {/* right side */}
            <div className='hero-wrapper'>
                <img src="./src/assets/hero-bg.png" alt="hero-bg" />
            </div>
        </section>
    )
}

export default Hero
