import React from 'react'
import './Navbar.css'
import ButtonMain from '../ButtonMain/ButtonMain'

const Navbar = () => {
    return (
        <section className='navbar'>
            <div className='container'>
                <div className='navbar-wrapper'>
                    {/* left side */}
                    <div className='navbar-menu'>
                        <a href="/"><img src="./src/assets/logo.png" alt="logo" /></a>
                        <ul>
                            <li>Marketplace</li>
                            <li>Artists</li>
                            <li>Contact</li>
                        </ul>
                    </div>

                    {/* right side */}
                    <ButtonMain text="Buy Template" />
                </div>
            </div>
        </section>
    )
}

export default Navbar
