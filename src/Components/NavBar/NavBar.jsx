import React from 'react'

import {Link} from 'react-router-dom'
import './NavBar.css'

function NavBar() {
  return (
    <div className='main-nav'>
       <nav className="nav-items">
        <ul className="list-items">
            <li className="item"><Link to='/' > Home </Link></li>
            <li className="item"><Link to='/about' >About Us </Link> </li>
            <li className="item"><Link to='/contact-us' > Contact Us </Link> </li>
        </ul>
       </nav>
       <h1 className="title">
        Mini Blog App
       </h1>
    </div>
  )
}

export default NavBar
