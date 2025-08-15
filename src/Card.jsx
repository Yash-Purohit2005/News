import React from 'react'
import "./card.css"

const Card = ({ news }) => {
    return (
        <div className='card-container'>
            {news.map((item, index) => (
                item.urlToImage && item.title && item.description ? (
                    <div className='card' key={index}>
                        <div className='card-img'>
                            <img src={item.urlToImage} alt="News" />
                        </div>

                        <div className='content'>
                            <h2>{item.title}</h2>
                            <h3>
                                {item.description.length > 150 
                                    ? item.description.substring(0, 150) + "..."
                                    : item.description}
                            </h3>
                        </div>

                        <div className='card-btn'>
                            <a href={item.url} target="_blank" rel="noopener noreferrer">
                                <button>Read More</button>
                            </a>
                        </div>
                    </div>
                ) : null 
            ))}
        </div>
    );
};

export default Card;
