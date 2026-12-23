import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex flex-row justify-center h-15 w-full text-white '>
      <div className='flex flex-row justify-between items-center w-[80%] '>
                <div className='text-2xl font-bold'>
            My website
        </div>
        <div className='flex flex-row gap-10'>
            <p className='hover:underline cursor-pointer'>Home</p>
            <p className='hover:underline cursor-pointer'>About</p>
            <p className='hover:underline cursor-pointer'>Blog</p>

        </div>
      </div>

    </nav>
  )
}

export default Navbar
