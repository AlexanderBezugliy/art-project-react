import React from 'react'
import './Popular.css';
import ViewButton from '../ViewButton/ViewButton';
import ButtonMain from '../ButtonMain/ButtonMain';



const Popular = () => {
    return (
        <section className='popular'>
            <div className='popular-wrapper'>
                <div className='popular-left'>
                    <div className='popular-view-wrap'>
                        <ViewButton text="View all artists" />
                    </div>
                    
                    <p className='popular-left-descr'>Lorem ipsum dolor sit amet</p>
                </div>
                <div className='popular-right'>
                    <h2 className='popular-right-title'>Popular artists</h2>
                </div>
            </div>

            <div className='popular-cards-wrapper'>
                <div className='popular-cards container'>
                    <div className='popular-card'>
                        <img src="./src/assets/popular-img/1.png" alt="popular" />
                        <img src="./src/assets/popular-img/1-1.png" alt="popular-user" className='popular-card-img' />
                        <div className='popular-card-descr'>
                            <h4>Jason Santigo</h4>
                            <ButtonMain text="Follow" />
                        </div>
                    </div>
                    <div className='popular-card'>
                        <img src="./src/assets/popular-img/2.png" alt="popular" />
                        <img src="./src/assets/popular-img/1-2.png" alt="popular-user" className='popular-card-img' />
                        <div className='popular-card-descr'>
                            <h4>Dan Rogan</h4>
                            <ButtonMain text="Follow" />
                        </div>
                    </div>
                    <div className='popular-card'>
                        <img src="./src/assets/popular-img/3.png" alt="popular" />
                        <img src="./src/assets/popular-img/1-3.png" alt="popular-user" className='popular-card-img' />
                        <div className='popular-card-descr'>
                            <h4>Rachel Mason</h4>
                            <ButtonMain text="Follow" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Popular
