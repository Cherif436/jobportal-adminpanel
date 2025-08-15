import React from 'react'
import { howWorks } from '../assets/assets.js'

const HowWorks = () => {
  return (
    <div className="py-16 bg-[#F1F2F4]">
      <h1 className="text-2xl font-semibold text-center text-gray-800 md:text-5xl">How jobPilot works</h1>
      <div className="grid items-center justify-center grid-cols-1 gap-4 mt-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {
          howWorks.map((item, index) => (
            <div key={index} className="flex flex-col items-center justify-center gap-4">
              <img src={item.icon} alt="" />
              <div className='flex flex-col items-center justify-center text-gray-800'>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default HowWorks
