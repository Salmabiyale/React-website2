import React from 'react'
import Image from '../images/main_header.png'
import {Link} from 'react-router-dom'
const MainHeader = () => {
  return (
    <header className="main__header">
       <div className="container main__header-container">
        <div className="main__header-left">
          <h4>#100DaysofWorkOut</h4>
          <h1>Join the Legends Of Fitness World</h1>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi laboriosam soluta iure ipsa quis!</p>
          <Link to="/plans" className='btn lg'>Get Started</Link>
        </div>
        <div className="main__header-right">
          <div className="main__header-circle"></div>
          <div className="main__header-image">
            <img src={Image} alt="Main HeaderImage" />
          </div>
        </div>
       </div>
      </header>

  )
}

export default MainHeader