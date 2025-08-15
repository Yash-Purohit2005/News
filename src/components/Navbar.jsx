import React from 'react'
import "./navbar.css"

const Navbar = ({input,setInput,fetch}) => {
    return (
        <div className='navbar'>

            <div >
            <h2 class="logo">News <span>Dekho</span></h2>
            </div>

            <div className='input'>
                <input type="text" value={input} placeholder='Enter here to search' onChange={(e)=>setInput(e.target.value)}/>
                <button onClick={()=>fetch(input)}>Search</button>
            </div>
        </div>
    )
}

export default Navbar;