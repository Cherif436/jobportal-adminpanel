import React from 'react'
import { assets } from '../assets/assets.js'
import { heroData } from '../assets/assets.js'

const Hero = () => {
  return (
    <div className="py-16 bg-[#F1F2F4]">
      <div className="flex flex-col items-center justify-between gap-5 md:flex-row">
        {/* { left section } */}
        <div className="max-w-[450px] w-full flex flex-col px-4 gap-5">
          <h1 className="text-2xl font-semibold text-gray-800 md:text-5xl">Find a job that suits your interest & skills</h1>
          <p className="text-sm text-gray-700">Find your dream job or hire top talent effortlessly with our modern job portal platform.</p>
        </div>

        {/* { right section } */}
        <div>
          <img src={assets.hero_img} alt="" />
        </div>
      </div>

      {/* hero data section */}
      <div className="flex flex-wrap items-center justify-center gap-2 mt-10">
        {
          heroData.map((item) => (
            <div key={item._id} className="bg-white w-[270px] h-[112px] flex items-center gap-4 justify-center">
              <img src={item.icon} alt="" />
              <div className="flex flex-col gap-1">
                <p>{item.count}</p>
                <p>{item.title}</p>
              </div>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default Hero
