import Link from 'next/link'
import React from 'react'

export default function Footer({ data }) {
  return (
    <div className='w-11/12 h-full my-20 mx-auto overflow-hidden'>
        <p className='text-4xl text-white pb-8 tracking-wide font-serif'>{data.name}</p>
        <div className='w-full grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1'>
            {data.list.map((elem,index)=>(
                <div key={index} className=''>
                     {elem.titles.map((item,idx)=>(
                        <div key={idx} className='grid grid-cols-1 my-4 '>
                            <Link className='text-white underline font-mono' key={idx} href={"/"} >{item}</Link>
                        </div>
                     ))}
                </div>
            ))}
        </div>
    </div>
  )
}
