import React from 'react'

export default function Hero({ data}) {
  return (
    <div style={{backgroundImage: data.img}} className='flex items-center w-full h-screen bg-no-repeat bg-center bg-fixed top-0 left-0'>
      <div className='flex flex-col gap-y-8 lg:px-30 px-20'>  
        <p className='text-4xl tracking-widest text-white font-serif'>{data.title}</p>
        <p className='text-xl tracking-widest text-white font-serif max-w-2xl '>{data.description}</p>
        <p className='text-xl text-white tracking-widest font-serif'>{data.money}</p>
          <div className='flex lg:flex-row flex-col items-center gap-6'>  
            <input
                type="email"
                placeholder='Email Address'
                className="py-3 px-8 rounded-4xl border-2 border-white focus:outline-none w-72 text-white text-xl bg-transparent"
            />
            <button className='px-8 w-72 py-4 bg-red-800 text-white rounded-4xl cursor-pointer hover:border-black border-2 border-transparent hover:bg-white hover:text-red-800 transition-all duration-150'>JOIN NOW</button>
          </div>
       </div>
    </div>
  )
}
