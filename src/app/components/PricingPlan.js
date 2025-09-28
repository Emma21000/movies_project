import React from 'react'
import { PiCaretLineDown } from "react-icons/pi";

export default function PricingPlan({ data }) {
  return (
    <div className='flex flex-col justify-center my-20 w-11/12 mx-auto'> 
        <p className='text-4xl tracking-widest font-light text-white'>{data.title}</p>
        <div className='grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 w-full gap-10 my-10'>
            {data.list.map((elem,index)=>(
                <div key={index} className='grid grid-cols-1 p-8 w-full bg-gradient-to-tl from-[#6055b5f5]/60 to-[#1c01ea]/90 rounded-lg text-white'>                     
                    <p className='text-4xl py-3 font-serif tracking-widest'>{elem.title}</p>
                    <p className='text-2xl font-mono' >{elem.size}</p>
                    <p className='text-xl py-4 flex items-center gap-4 font-light'><PiCaretLineDown /> {elem.description}</p>
                    <p className='text-xl flex items-center gap-4 font-light'> <PiCaretLineDown /> {elem.for}</p>
                    <p className='pt-8 text-xl font-mono'>{elem.money}</p> 
                </div>
            ))}
        </div> 
    </div>
  )
}
