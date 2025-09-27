import React from 'react'

export default function Navbar({ data }) {
  return (
    <div className='px-10 w-full py-6 bg-[#08BDBD] flex items-center justify-between top-0 left-0 fixed'>
      <h1 className="text-4xl font-light tracking-widest cursor-pointer">🎬  NETFLIX</h1>
      <button className='px-6 py-2 bg-[#F9F9F9] tracking-widest font-light text-xl cursor-pointer rounded-lg hover:border-black border-2 border-transparent hover:text-[#08BDBD]'>{data.singButton}</button>    
    </div>
  )
}
