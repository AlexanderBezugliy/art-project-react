import React from 'react';
import './Trending.css';
import ViewButton from '../ViewButton/ViewButton';



const Trending = () => {

    const cardsData = [
        { id: 1, title: 'Jason Riley', tag: 'Miricale Culture', tagRight: '3.24 ETH', img: './src/assets/trending-img/1.png' },
        { id: 2, title: 'Mandy Ross', tag: 'Miricale Culture', tagRight: '3.24 ETH', img: './src/assets/trending-img/2.png' },
        { id: 3, title: 'Lewis Lowie', tag: 'Miricale Culture', tagRight: '3.24 ETH', img: './src/assets/trending-img/3.png' },
        { id: 4, title: 'Dan Gatty', tag: 'Miricale Culture', tagRight: '3.24 ETH', img: './src/assets/trending-img/4.png' },
        { id: 5, title: 'Mandy Ross', tag: 'Miricale Culture', tagRight: '3.24 ETH', img: './src/assets/trending-img/5.png' },
        { id: 6, title: 'Mandy Ross', tag: 'Miricale Culture', tagRight: '3.24 ETH', img: './src/assets/trending-img/6.png' }
    ];
    const leftColumnCards = [cardsData[1], cardsData[3], cardsData[5]];
    const rightColumnCards = [cardsData[0], cardsData[2], cardsData[4]];
      
    return (
        <section className='trending'>
            <div className='container'>
                <h2 className='trending-title'>Trending this week</h2>

                <div className="trending-grid">
                    {/* ЛЕВАЯ КОЛОНКА */}
                    <div className="trending-col left-col">
                        <div className="trending-header-block">
                            <p>Lorem ipsum dolor sit amet, consectetur dolore adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                        </div>

                        {leftColumnCards.map((card) => (
                            <div key={card.id} className="card">
                                <div className="card-info">
                                    <h3>{card.title}</h3>
                                    <div className='card-descr'>
                                        <span>{card.tag}</span>
                                        <span>{card.tagRight}</span>
                                    </div>
                                </div>
                                <img src={card.img} alt={card.title} />
                                <img src="./src/assets/second-logo.png" alt="second" className='card-relative' />
                            </div>
                        ))}
                    </div>

                    {/* ПРАВАЯ КОЛОНКА */}
                    <div className="trending-col right-col">
                        {rightColumnCards.map((card) => (
                            <div key={card.id} className="card">
                                <div className="card-info">
                                    <h3>{card.title}</h3>
                                    <div className='card-descr'>
                                        <span>{card.tag}</span>
                                        <span>{card.tagRight}</span>
                                    </div>
                                </div>
                                <img src={card.img} alt={card.title} />
                                <img src="./src/assets/second-logo.png" alt="second" className='card-relative' />
                            </div>
                        ))}
  
                        <div className="trending-lastblock">
                            <ViewButton text="View marketplace" />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}

export default Trending;