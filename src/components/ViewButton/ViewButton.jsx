import React from 'react'
import './ViewButton.css';


const ViewButton = ({ text }) => {
    return (
        <div className='view-wrapper'>
            <img src="./src/assets/frame.png" alt="frame" />
            <p>{text}</p>
        </div>
    )
}

export default ViewButton
