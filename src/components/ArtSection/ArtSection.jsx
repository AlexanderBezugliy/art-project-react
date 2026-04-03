import React from 'react'
import './ArtSection.css'


const ArtSection = () => {
    return (
        <section>
            <div className='art'>
                <p>Watch video</p>
            </div>
            
            <div className='art-wrapper'>
                <div className='container'>
                    <div className='art-content'>
                        <div className='art-content-text'>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat.</p>
                        </div>

                        <div className='art-content-value'>
                            <ul>
                                <li>17K <span>Artwork</span></li>
                                <li>4.5K <span>Auctions</span></li>
                                <li>23 <span>Artists</span></li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className='art-img container-second'>
                    <div className='art-img-start'>
                        <img src="./src/assets/section-img/1.png" alt="art-img" />
                        <img src="./src/assets/section-img/2.png" alt="art-img" />
                        <img src="./src/assets/section-img/3.png" alt="art-img" />
                    </div>

                    <div className='art-img-end'>
                        <img src="./src/assets/section-img/4.png" alt="art-img" />
                        <img src="./src/assets/section-img/5.png" alt="art-img" />
                        <img src="./src/assets/section-img/6.png" alt="art-img" />
                    </div>
                </div>
            </div>

            


        </section>
    )
}

export default ArtSection
