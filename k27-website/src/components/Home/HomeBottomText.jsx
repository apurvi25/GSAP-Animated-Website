import React from 'react'
import { Link } from 'react-router-dom'

const HomeBottomText = () => {
  return (
    <div className='font-[Font1] flex items-center justify-center gap-2 text-white'>

      <div className='border-3 hover:border-yellow-200 hover:text-yellow-200 flex items-center px-10 border-white rounded-full uppercase leading-[6vw]'>
        <Link className='text-[6vw] mt-2' to='/project'>Project</Link>
      </div>

      <div className='border-3 flex items-center px-10 border-white rounded-full uppercase leading-[6vw]  hover:border-yellow-200 hover:text-yellow-200'>
        <Link className='text-[6vw] mt-2' to='/agence'>Agence</Link>
      </div>
    </div>
  )
}

export default HomeBottomText