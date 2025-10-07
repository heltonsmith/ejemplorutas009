import React from 'react'
import { Link } from 'react-router-dom'

export const Menu = () => {
  return (
    <div> 
        <Link to='/'>Home</Link> <br />
        <Link to='/nosotros'>Nosotros</Link>
    </div>
  )
}
