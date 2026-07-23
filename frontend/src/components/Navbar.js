import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => (
  <header className="site-header">
    <div className="site-header__inner">
      <Link to="/" className="brand" aria-label="SupportDesk home">
        <span className="brand-mark" aria-hidden="true">S</span>
        <span>SupportDesk</span>
      </Link>
      <Link to="/" className="header-home-link">Home</Link>
    </div>
  </header>
)

export default Navbar
