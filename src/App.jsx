import React from 'react'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import ArtSection from './components/ArtSection/ArtSection'
import CreateSell from './components/CreateSell/CreateSell'
import Trending from './components/Trending/Trending'
import Popular from './components/Popular/Popular'



const App = () => {
    return (
        <>
            <Navbar />
            <Hero />
            <ArtSection />
            <CreateSell />
            <Trending />
            <Popular />
            
        </>
    )
}

export default App
