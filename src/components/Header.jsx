import React from 'react'
const links=["home","menu","contact"]


const header = () => {
         
  return (
    
    <header className='bg-red-600'>
    {links.map(function link(e){
return e
    })}  
    </header>
    )
}

export default header