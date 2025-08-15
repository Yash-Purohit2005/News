import React from 'react'
import "./btn.css"

const Button= ({label,fetchData}) => {
  return (
    <div>
       <button className='btn-button' onClick={()=>fetchData(label)}>{label}</button>
    </div>
  )
}

export default Button;