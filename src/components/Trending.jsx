import React from 'react'
import "./button.css"
import Button from './data/button';

const categories = ["Sports","Politics","Health","Entertainment","Technology"];
const Trending = ({fetchData}) => {
  return (
    <div className='bt-container'>
        <h2 className='trending'>Seach Trending News Here</h2>
        <div className='btn'>
            {categories.map((category,index)=>(
              <Button key={index} label={category} fetchData={fetchData}/>
            ))}
        </div>
    </div>
  )
}

export default Trending;