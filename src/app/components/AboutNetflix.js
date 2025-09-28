import React from 'react'

export default function AboutNetflix({ data }) {
  return (
      <div className='bg-no-repeat bg-cover w-11/12 lg:h-50 h-full rounded-lg mx-auto flex lg:flex-row flex-col lg:justify-between justify-center items-center lg:px-20 px-4 p-8 lg:p-0' style={{backgroundImage: data.img}}>
            <p className='text-white text-2xl font-bold pb-8 lg:pb-0'>{data.description}</p>
            <p className='text-white text-xl p-1 px-4 border hover:border-2 cursor-pointer rounded-lg font-serif'>{data.title}</p>
    </div>
  )
}
