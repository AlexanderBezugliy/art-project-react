import React from 'react'
import './CreateSell.css'


const CreateSell = () => {
    return (
        <section className='create-sell'>
            <h2>Create and sell NFTs</h2>

            <div className='create-sell-content container'>
                <div className='create-sell-content--inner'>
                    <div className='border'/> 

                    <img src="./src/assets/circle.png" alt="user-img" />
                    <h4>Connect your wallet</h4>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit</p>
                </div>

                <div className='create-sell-content--inner'>
                    <div className='border'/> 

                    <img src="./src/assets/circle.png" alt="user-img" />
                    <h4>Explore our marketplace</h4>
                    <p>Lorem ipsum dolor sit amet, consectetur</p>
                </div>

                <div className='create-sell-content--inner'>
                    <div className='border'/> 
                    
                    <img src="./src/assets/circle.png" alt="user-img" />
                    <h4>Create your collection</h4>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing</p>
                </div>
            </div>

        </section>
    )
}

export default CreateSell
